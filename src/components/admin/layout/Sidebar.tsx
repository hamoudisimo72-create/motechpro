"use client";

import { LayoutDashboard, User, Briefcase, FolderOpen, Share2, Mail, MessageSquare, UserCircle, Trash2, LogOut, PieChart } from "lucide-react";
import Image from "next/image";

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    onLogout: () => void;
    appName?: string;
    logo?: string;
    cloudStatus?: 'loading' | 'connected' | 'local' | 'error';
    unreadMessagesCount?: number;
}

const SECTIONS = [
    { id: "dashboard", label: "Dashboard", icon: PieChart },
    { id: "hero", label: "Hero Section", icon: LayoutDashboard },
    { id: "about", label: "About Section", icon: User },
    { id: "services", label: "Services", icon: Briefcase },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "social", label: "Social Media", icon: Share2 },
    { id: "contact", label: "Contact Info", icon: Mail },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "profile", label: "Settings", icon: UserCircle },
    { id: "archive", label: "Archive", icon: Trash2 },
];

export function Sidebar({ activeTab, setActiveTab, onLogout, appName = "Admin.", logo, cloudStatus, unreadMessagesCount = 0 }: SidebarProps) {
    return (
        <aside className="fixed inset-y-0 left-0 w-20 lg:w-56 bg-[#0A0F1C] border-r border-white/5 flex flex-col z-50 transition-all duration-200">
            {/* Header / Logo Area */}
            {/* Header / Logo Area */}
            <div
                className="h-24 flex items-center justify-center lg:justify-start px-8 border-b border-white/5 relative overflow-visible cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => window.location.reload()}
                title="Refresh Dashboard"
            >
                {logo ? (
                    <>
                        <div className="hidden lg:flex h-40 w-64 relative items-center -my-10 -ml-6">
                            <Image
                                src={logo}
                                alt={appName}
                                fill
                                className="object-contain drop-shadow-md transition-transform duration-300 pointer-events-none"
                                unoptimized
                                priority
                            />
                        </div>
                        <div className="lg:hidden h-12 w-12 relative">
                            <Image
                                src={logo}
                                alt={appName}
                                fill
                                className="object-contain"
                                unoptimized
                            />
                        </div>
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl font-bold text-white tracking-tight hidden lg:block">
                            {appName}
                        </h1>
                        <h1 className="text-xl font-bold text-white lg:hidden">
                            A.
                        </h1>
                    </>
                )}
            </div>

            {/* Cloud Status Indicator */}
            {cloudStatus === 'local' && (
                <div className="px-4 pt-4 hidden lg:block">
                    <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                        <p className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest mb-0.5">Local Mode</p>
                        <p className="text-[10px] text-gray-400">Database unconnected.</p>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
                {SECTIONS.map((section) => {
                    const isActive = activeTab === section.id;
                    return (
                        <button
                            key={section.id}
                            onClick={() => setActiveTab(section.id)}
                            className={`group w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-2 rounded-xl transition-all duration-150 relative
                                ${isActive
                                    ? "bg-blue-600 shadow-lg shadow-blue-900/20 text-white"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            <section.icon className={`h-4 w-4 ${isActive ? "text-white" : "group-hover:text-white transition-colors"}`} />

                            <span className={`text-xs font-medium hidden lg:block`}>
                                {section.label}
                            </span>

                            {section.id === "messages" && unreadMessagesCount > 0 && (
                                <span className={`absolute top-2 right-2 lg:top-1/2 lg:-translate-y-1/2 lg:right-3 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold ring-2 ring-[#0A0F1C] ${isActive ? "bg-white text-blue-600" : "bg-blue-600 text-white"}`}>
                                    {unreadMessagesCount}
                                </span>
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Footer / Logout */}
            <div className="p-4 border-t border-white/5">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center justify-center lg:justify-start gap-3 px-4 py-3 text-red-400/70 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200"
                >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden lg:block text-xs font-medium">Log Out</span>
                </button>
            </div>
        </aside>
    );
}
