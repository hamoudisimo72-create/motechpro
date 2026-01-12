"use client";

import { Sidebar } from "./Sidebar";
import { Loader2 } from "lucide-react";

interface AdminLayoutProps {
    children: React.ReactNode;
    activeTab: string;
    setActiveTab: (tab: string) => void;
    onLogout: () => void;
    isLoading?: boolean;
    branding?: { appName?: string; logo?: string };
    cloudStatus?: 'loading' | 'connected' | 'local' | 'error';
    unreadMessagesCount?: number;
}

export function AdminLayout({
    children,
    activeTab,
    setActiveTab,
    onLogout,
    isLoading,
    branding,
    cloudStatus,
    unreadMessagesCount
}: AdminLayoutProps) {
    if (isLoading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-[#020617]">
                <Loader2 className="h-10 w-10 animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-[#0F172A] text-white overflow-hidden font-sans">
            {/* Subtle Gradient Background */}
            <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-br from-[#0F172A] via-[#020617] to-[#0F172A]" />

            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onLogout={onLogout}
                appName={branding?.appName}
                logo={branding?.logo}
                cloudStatus={cloudStatus}
                unreadMessagesCount={unreadMessagesCount}
            />

            <main className="flex-1 relative z-10 overflow-hidden flex flex-col pl-20 lg:pl-64 transition-all duration-300">
                <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar">
                    <div className="max-w-7xl mx-auto space-y-8">
                        {children}
                    </div>
                    {/* Bottom padding for scrolling */}
                    <div className="h-20" />
                </div>
            </main>
        </div>
    );
}
