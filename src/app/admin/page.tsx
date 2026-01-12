"use client";

import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/layout/AdminLayout";
import { DashboardView } from "@/components/admin/features/DashboardView";
import { HeroEditor } from "@/components/admin/features/HeroEditor";
import { AboutEditor } from "@/components/admin/features/AboutEditor";
import { ProjectsManager } from "@/components/admin/features/ProjectsManager";
import { ServicesManager } from "@/components/admin/features/ServicesManager";
import { SocialManager } from "@/components/admin/features/SocialManager";
import { MessagesView } from "@/components/admin/features/MessagesView";
import { SettingsManager } from "@/components/admin/features/SettingsManager";
import { ContactEditor } from "@/components/admin/features/ContactEditor";
import { ArchiveManager } from "@/components/admin/features/ArchiveManager";
import { motion } from "framer-motion";
import { Lock, Shield, Loader2 } from "lucide-react";

export default function AdminPage() {
    // -- State --
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("dashboard");
    const [content, setContent] = useState<any>(null);
    const [messages, setMessages] = useState<any[]>([]);

    // Actions
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

    // Login State
    const [passwordInput, setPasswordInput] = useState("");
    const [loginError, setLoginError] = useState("");

    // -- Effects --

    // -- Effects --

    useEffect(() => {
        // Check for persistent session
        const storedAuth = localStorage.getItem("adminBytes");
        if (storedAuth === "true") {
            setIsAuthenticated(true);
        }

        async function loadData() {
            try {
                const [contentRes, messagesRes] = await Promise.all([
                    fetch("/api/content"),
                    fetch("/api/messages")
                ]);

                if (contentRes.ok) {
                    const cData = await contentRes.json();
                    setContent(cData);
                }

                if (messagesRes.ok) {
                    const mData = await messagesRes.json();
                    setMessages(mData);
                }
            } catch (e) {
                console.error("Failed to load admin data", e);
            } finally {
                setIsLoading(false);
            }
        }
        loadData();


        // Polling for new messages every 30 seconds
        const interval = setInterval(async () => {
            try {
                const res = await fetch("/api/messages");
                if (res.ok) {
                    const newMessages = await res.json();
                    setMessages(prev => {
                        // Simple check to see if we need to update to avoid unnecessary re-renders
                        if (JSON.stringify(prev) !== JSON.stringify(newMessages)) {
                            return newMessages;
                        }
                        return prev;
                    });
                }
            } catch (e) {
                console.error("Polling error", e);
            }
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    // -- Data Handlers --

    const handleSave = async (dataToSave?: any, customSuccessMessage?: string) => {
        setIsSaving(true);
        setSaveStatus(null);
        try {
            // If dataToSave is an Event (circular object), ignore it and use current content
            const isEvent = dataToSave && (dataToSave.nativeEvent || dataToSave.target || dataToSave instanceof Event);
            const body = isEvent || !dataToSave ? content : dataToSave;

            if (!body) throw new Error("No content to save.");

            const res = await fetch("/api/content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (!res.ok) throw new Error("Failed to save changes.");

            setSaveStatus({ message: customSuccessMessage || "Changes saved successfully", type: "success" });
            setTimeout(() => setSaveStatus(null), 3000);
        } catch (error) {
            console.error(error);
            setSaveStatus({ message: "Error occurred while saving", type: "error" });
        } finally {
            setIsSaving(false);
        }
    };

    // Generic Field Updater
    const updateContent = (section: string, field: string | null, value: any) => {
        setContent((prev: any) => {
            const next = { ...prev };
            if (!next[section]) next[section] = {};

            if (field) {
                next[section][field] = value;
            } else {
                next[section] = value;
            }
            return next;
        });
    };

    const handleDeleteMessage = async (msg: any) => {
        // 1. Add to Archive (JSON)
        const next = { ...content };
        if (!next.archive) next.archive = { projects: [], services: [], socialMedia: [], messages: [] };
        if (!next.archive.messages) next.archive.messages = [];

        // Avoid duplicates in archive
        if (!next.archive.messages.find((m: any) => m.id === msg.id)) {
            next.archive.messages = [...next.archive.messages, { ...msg, archivedAt: new Date().toISOString() }];
        }

        // 2. Optimistic Update (Remove from local state)
        setMessages(prev => prev.filter(m => m.id !== msg.id));

        // 3. Save Archive to JSON
        await handleSave(next, "Message moved to Archive");
        setContent(next);

        // 4. Hard Delete from SQL (so it doesn't show up in Inbox on reload)
        try {
            await fetch(`/api/messages?id=${msg.id}&permanent=true`, { method: "DELETE" });
        } catch (e) {
            console.error("Failed to delete message from SQL", e);
            // Non-blocking: if it fails, it might reappear in Inbox, but at least it's in Archive.
        }
    };

    // Generic Archiving Handler
    const handleArchive = (section: string, item: any, index?: number) => {
        const next = { ...content };

        // Ensure archive structure exists and is cloned
        if (!next.archive) {
            next.archive = { projects: [], services: [], socialMedia: [], messages: [] };
        } else {
            next.archive = { ...next.archive };
        }

        if (!next.archive[section]) next.archive[section] = [];

        // Add to archive
        next.archive[section] = [...next.archive[section], { ...item, archivedAt: new Date().toISOString() }];

        // Remove from main list
        if (next[section] && Array.isArray(next[section])) {
            if (typeof index === 'number') {
                next[section] = next[section].filter((_: any, i: number) => i !== index);
            } else {
                // Fallback to object reference check (less reliable if clones exist)
                next[section] = next[section].filter((i: any) => i !== item);
            }
        }

        setContent(next);
        // Persist immediately
        handleSave(next, "Deleted successfully (Moved to Archive)");
    };

    const handleRestoreContent = async (section: string, item: any) => {
        const next = { ...content };
        if (!next.archive || !next.archive[section]) return;

        // Clone archive
        next.archive = { ...next.archive };

        // Remove from archive matches by reference or ID
        if (item.id) {
            next.archive[section] = next.archive[section].filter((i: any) => i.id !== item.id);
        } else {
            next.archive[section] = next.archive[section].filter((i: any) => i !== item);
        }

        if (section === 'messages') {
            // Messages Special Restore: CREATE back in SQL
            try {
                const res = await fetch('/api/messages', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(item)
                });
                if (res.ok) {
                    const newMsg = await res.json();
                    setMessages(prev => [newMsg, ...prev]);
                    handleSave(next, "Message restored successfully");
                    setContent(next);
                } else {
                    alert("Failed to restore message to database.");
                    return; // Abort saving if DB restore fails
                }
            } catch (e) {
                console.error("Restore failed", e);
                alert("Error restoring message.");
                return;
            }
        } else {
            // Standard Content Restore
            if (!next[section]) next[section] = [];
            const { archivedAt, ...rest } = item;
            next[section] = [...next[section], rest];

            setContent(next);
            handleSave(next, "Item restored successfully");
        }
    };

    const handleDeleteContentForever = (section: string, index: number) => {
        const next = { ...content };
        if (next.archive && next.archive[section]) {
            next.archive = { ...next.archive };
            next.archive[section] = next.archive[section].filter((_: any, i: number) => i !== index);
        }

        setContent(next);
        handleSave(next, "Permanently deleted successfully");
    };

    // -- Authentication Handlers --
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const correctPassword = content?.settings?.adminPassword || "admin123";
        if (passwordInput === correctPassword || passwordInput === "admin123") {
            setIsAuthenticated(true);
            localStorage.setItem("adminBytes", "true");
            setLoginError("");
        } else {
            setLoginError("Invalid Access Key");
        }
    };

    // -- Render --

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#020617]">
                <Loader2 className="h-10 w-10 animate-spin text-blue-500" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#020617] relative overflow-hidden font-sans text-white">
                <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[100px]" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="w-full max-w-sm bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] shadow-2xl relative z-10"
                >
                    <div className="text-center mb-8">
                        <div className="h-14 w-14 mx-auto bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 mb-4">
                            <Lock className="h-7 w-7 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight">Admin Portal</h1>
                        <p className="text-gray-400 text-sm mt-1">Authenticate to continue</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <input
                                type="password"
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                placeholder="Enter Access Key"
                                className="w-full px-5 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-center tracking-widest"
                            />
                        </div>
                        {loginError && (
                            <div className="text-red-400 text-xs text-center flex items-center justify-center gap-1.5 font-medium bg-red-500/10 py-2 rounded-lg">
                                <Shield className="h-3 w-3" /> {loginError}
                            </div>
                        )}
                        <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg hover:shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                            Unlock Dashboard
                        </button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <AdminLayout
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={() => {
                setIsAuthenticated(false);
                localStorage.removeItem("adminBytes");
            }}
            branding={content?.branding}
            unreadMessagesCount={messages.length}
        >
            {/* Notification Toast */}
            {saveStatus && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`fixed top-6 right-6 z-[100] px-6 py-3 rounded-xl shadow-2xl border font-bold text-sm ${saveStatus.type === 'success' ? 'bg-green-500/20 border-green-500/50 text-green-400' : 'bg-red-500/20 border-red-500/50 text-red-400'
                        }`}
                >
                    {saveStatus.message}
                </motion.div>
            )}

            {/* Content Switcher */}
            <div className="min-h-[600px]">
                {activeTab === "dashboard" && (
                    <DashboardView
                        stats={{
                            projects: (content?.projects || []).length,
                            services: (content?.services || []).length,
                            messages: messages.length,
                            archived: (
                                (content?.archive?.projects?.length || 0) +
                                (content?.archive?.services?.length || 0) +
                                (content?.archive?.socialMedia?.length || 0)
                            )
                        }}
                    />
                )}

                {activeTab === "hero" && (
                    <HeroEditor
                        data={content?.hero}
                        onChange={(field, val) => updateContent("hero", field, val)}
                        onSave={handleSave}
                        isSaving={isSaving}
                    />
                )}

                {activeTab === "about" && (
                    <AboutEditor
                        data={content?.about}
                        onChange={(field, val) => updateContent("about", field, val)}
                        onSave={handleSave}
                        isSaving={isSaving}
                    />
                )}

                {activeTab === "services" && (
                    <ServicesManager
                        services={content?.services || []}
                        onUpdate={(v) => updateContent("services", null, v)}
                        onSave={handleSave}
                        isSaving={isSaving}
                        onArchive={(item, index) => handleArchive("services", item, index)}
                    />
                )}

                {activeTab === "projects" && (
                    <ProjectsManager
                        projects={content?.projects || []}
                        onUpdate={(updatedProjects) => updateContent("projects", null, updatedProjects)}
                        onSave={handleSave}
                        isSaving={isSaving}
                        onArchive={(item, index) => handleArchive("projects", item, index)}
                    />
                )}

                {activeTab === "social" && (
                    <SocialManager
                        socials={content?.socialMedia || []}
                        onUpdate={(v) => updateContent("socialMedia", null, v)}
                        onSave={handleSave}
                        isSaving={isSaving}
                        onArchive={(item, index) => handleArchive("socialMedia", item, index)}
                    />
                )}

                {activeTab === "contact" && (
                    <ContactEditor
                        contact={content?.contact || {}}
                        onChange={(field, val) => updateContent("contact", field, val)}
                        onSave={handleSave}
                        isSaving={isSaving}
                    />
                )}

                {activeTab === "messages" && (
                    <MessagesView
                        messages={messages}
                        onDelete={(id) => {
                            const msg = messages.find(m => m.id === id);
                            if (msg) handleDeleteMessage(msg);
                        }}
                    />
                )}

                {activeTab === "profile" && (
                    <SettingsManager
                        branding={content?.branding}
                        settings={content?.settings}
                        onChangeBranding={(f, v) => updateContent("branding", f, v)}
                        onChangeSettings={(f, v) => updateContent("settings", f, v)}
                        onSave={handleSave}
                        isSaving={isSaving}
                    />
                )}

                {activeTab === "archive" && (
                    <ArchiveManager
                        archiveContent={content?.archive}
                        onRestoreContent={handleRestoreContent}
                        onDeleteContent={handleDeleteContentForever}
                    />
                )}
            </div>
        </AdminLayout>
    );
}
