"use client";

import { LayoutDashboard, User, Briefcase, FolderOpen, Share2, Mail, MessageSquare, UserCircle, Trash2, LogOut } from "lucide-react";

interface AdminSidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    onLogout: () => void;
    appName: string;
    logo?: string;
    cloudStatus?: 'loading' | 'connected' | 'local' | 'error';
    messages?: any[];
}

const sections = [
    { id: "hero", label: "Hero Section", icon: LayoutDashboard },
    { id: "about", label: "About Section", icon: User },
    { id: "services", label: "Services", icon: Briefcase },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "social", label: "Social Media", icon: Share2 },
    { id: "contact", label: "Contact Info", icon: Mail },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "profile", label: "Profile & Settings", icon: UserCircle },
    { id: "archive", label: "Trash / Archive", icon: Trash2 },
];

export function AdminSidebar({ activeTab, setActiveTab, onLogout, appName, logo, cloudStatus, messages }: AdminSidebarProps) {
    return (
        <aside className="fixed inset-y-0 left-0 w-20 lg:w-72 bg-[#0A0F1C]/90 backdrop-blur-xl border-r border-white/5 flex flex-col z-50 lg:relative transition-all duration-300">
            <div className="p-4 lg:p-6 flex items-center justify-center lg:justify-start gap-4 border-b border-white/5 h-[80px] overflow-visible relative z-50">
                {logo ? (
                    <div className="h-48 w-[300px] relative flex items-center justify-center lg:justify-start -my-16 -ml-4 z-50">
                        {/* Matched dimensions to website Navbar: h-48 w-[300px] negative margins */}
                        <img src={logo} alt={appName} className="object-contain w-full h-full object-left" />
                    </div>
                ) : (
                    <div className="h-10 w-10 min-w-[40px] rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
                        {appName.charAt(0) || 'M'}
                    </div>
                )}
                {/* Text removed as requested */}
            </div>

            {cloudStatus === 'local' && (
                <div className="mx-4 mt-4 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 hidden lg:block">
                    <p className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest mb-1">Database Offline</p>
                    <p className="text-[9px] text-gray-500 leading-tight">Changes will NOT be saved to the live site. Verify SQL setup.</p>
                </div>
            )}

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
                {sections.map((section) => (
                    <button
                        key={section.id}
                        onClick={() => setActiveTab(section.id)}
                        className={`group w-full flex items-center lg:justify-start justify-center gap-4 px-3 lg:px-4 py-3.5 rounded-xl transition-all duration-200 relative overflow-hidden ${activeTab === section.id
                            ? "bg-blue-600/10 text-blue-400 font-semibold"
                            : "text-gray-500 hover:text-gray-200 hover:bg-white/5"
                            }`}
                    >
                        {activeTab === section.id && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full" />
                        )}
                        <section.icon className={`h-5 w-5 ${activeTab === section.id ? "text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" : "group-hover:text-white transition-colors"}`} />
                        <span className="hidden lg:block">{section.label}</span>
                        {section.id === "messages" && messages && messages.length > 0 && (
                            <span className="absolute top-2 right-2 lg:right-4 h-5 min-w-[20px] px-1 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-[#0A0F1C]">
                                {messages.length}
                            </span>
                        )}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-white/5 mx-4 mb-4">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center justify-center lg:justify-start gap-3 text-red-400/80 hover:text-red-400 hover:bg-red-500/10 px-4 py-3 rounded-xl transition-all duration-200"
                >
                    <LogOut className="h-5 w-5" />
                    <span className="hidden lg:block font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
}
