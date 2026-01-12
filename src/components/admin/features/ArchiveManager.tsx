"use client";

import { useEffect, useState } from "react";
import { Trash2, RotateCcw, Loader2, AlertTriangle, MessageSquare, Briefcase, Code, Share2, Search, Filter } from "lucide-react";

interface ArchiveManagerProps {
    archiveContent?: {
        projects: any[];
        services: any[];
        messages: any[];
        socialMedia: any[];
    };
    onRestoreContent: (section: string, item: any) => void;
    onDeleteContent: (section: string, index: number) => void;
}

type Tab = "messages" | "projects" | "services" | "social";

export function ArchiveManager({ archiveContent, onRestoreContent, onDeleteContent }: ArchiveManagerProps) {
    const [activeTab, setActiveTab] = useState<Tab>("messages");
    const [messages, setMessages] = useState<any[]>([]);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [actionId, setActionId] = useState<number | null>(null);

    // Simplified: No internal fetch for messages anymore, specific logic handled by parent via props

    // Remove complex message fetch logic
    // Messages now come from archiveContent.messages (JSON)

    // Unused internal handlers removed


    // Render Helpers
    const getTabContent = () => {
        switch (activeTab) {
            case "messages": return archiveContent?.messages || []; // Now from JSON
            case "projects": return archiveContent?.projects || [];
            case "services": return archiveContent?.services || [];
            case "social": return archiveContent?.socialMedia || [];
            default: return [];
        }
    };

    const items = getTabContent();

    return (
        <div className="space-y-6">
            <header className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Deleted Items</h2>
                    <p className="text-gray-400 text-sm">Manage removed content before permanent deletion.</p>
                </div>
                <div className="flex gap-2">
                    {/* Tabs as Pills */}
                    {(["messages", "projects", "services", "social"] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                                : "bg-white/5 text-gray-400 hover:bg-white/10"
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>
            </header>

            <div className="bg-[#0A0F1C] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                {/* Table Header */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">
                                    {activeTab === "messages" ? "Request By" : "Title / Name"}
                                </th>
                                <th className="px-6 py-4">
                                    {activeTab === "messages" ? "Subject" : "Description / URL"}
                                </th>
                                <th className="px-6 py-4">Deleted Date</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-300 text-sm">
                            {activeTab === "messages" && loadingMessages ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                                        Loading...
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        <Trash2 className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                        No archived items in this section.
                                    </td>
                                </tr>
                            ) : (
                                items.map((item: any, idx) => (
                                    <tr key={item.id || idx} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                                            #{item.id ? item.id.toString().slice(-4) : (idx + 1).toString().padStart(4, '0')}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                                            {/* Avatar / Icon Placeholder */}
                                            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center text-xs font-bold text-white uppercase">
                                                {(activeTab === "messages" ? item.name : activeTab === "projects" ? item.title : activeTab === "services" ? item.title : item.platform)?.[0] || "?"}
                                            </div>
                                            {activeTab === "messages" ? item.name :
                                                activeTab === "projects" ? item.title :
                                                    activeTab === "services" ? item.title :
                                                        item.platform}
                                        </td>
                                        <td className="px-6 py-4 max-w-[200px] truncate text-gray-400">
                                            {activeTab === "messages" ? item.subject :
                                                activeTab === "projects" ? item.description :
                                                    activeTab === "services" ? item.description :
                                                        item.url}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.archivedAt || item.deleted_at ? (
                                                <span className="px-2 py-1 rounded-full bg-red-500/10 text-red-400 text-xs border border-red-500/20">
                                                    {new Date(item.archivedAt || item.deleted_at).toLocaleDateString()}
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 rounded-full bg-gray-500/10 text-gray-400 text-xs">Unknown</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => {
                                                        onRestoreContent(activeTab === "social" ? "socialMedia" : activeTab, item);
                                                    }}
                                                    disabled={actionId === item.id}
                                                    className="p-1.5 hover:bg-green-500/20 text-gray-500 hover:text-green-400 rounded-lg transition-colors"
                                                    title="Restore"
                                                >
                                                    <RotateCcw className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        onDeleteContent(activeTab === "social" ? "socialMedia" : activeTab, idx);
                                                    }}
                                                    disabled={actionId === item.id}
                                                    className="p-1.5 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded-lg transition-colors"
                                                    title="Delete Forever"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
