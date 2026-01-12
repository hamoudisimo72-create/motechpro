"use client";

import { Sparkles, Save, Loader2, Edit2, Plus, Users, LayoutDashboard, User, Briefcase, FolderOpen, Share2, Mail, MessageSquare, UserCircle, Trash2, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ContentEditorProps {
    activeTab: string;
    content: any;
    messages: any[];
    isSaving: boolean;
    handleSave: () => void;
    handleChange: (section: string, field: string, value: any, index?: number) => void;
    handleAddItem: (section: string, item: any) => void;
    children: React.ReactNode;
}

export function AdminContentEditor({
    activeTab,
    isSaving,
    handleSave,
    children,
    cloudStatus
}: {
    activeTab: string,
    isSaving: boolean,
    handleSave: () => void,
    children: React.ReactNode,
    cloudStatus?: 'loading' | 'connected' | 'local' | 'error'
}) {
    return (
        <main className="flex-1 overflow-y-auto relative z-10 custom-scrollbar scroll-smooth bg-[#020617] pl-20 lg:pl-0">
            {/* Sticky Header */}
            <header className="sticky top-0 z-30 bg-[#020617]/80 backdrop-blur-md border-b border-white/5 px-4 lg:px-8 py-4 lg:py-5 flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <div>
                        <h2 className="text-xl lg:text-2xl font-bold text-white capitalize tracking-tight flex items-center gap-2">
                            {activeTab}
                            <Sparkles className="h-4 w-4 text-purple-400 opacity-50" />
                        </h2>
                        <p className="text-xs lg:text-sm text-gray-500 hidden md:block">Manage your portfolio content</p>
                    </div>

                    {/* Cloud Status Badge */}
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
                        <div className={`h-2 w-2 rounded-full ${cloudStatus === 'connected' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' :
                            cloudStatus === 'local' ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]' :
                                cloudStatus === 'error' ? 'bg-red-500' : 'bg-gray-500 animate-pulse'
                            }`} />
                        <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">
                            {cloudStatus === 'connected' ? 'Cloud Sync On' :
                                cloudStatus === 'local' ? 'Local Fallback' :
                                    cloudStatus === 'error' ? 'DB Error' : 'Checking...'}
                        </span>
                    </div>
                </div>

                {activeTab !== 'messages' && (
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="group relative flex items-center gap-2 lg:gap-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-4 lg:px-8 py-2 lg:py-3 rounded-xl font-bold shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden border border-white/20 text-sm lg:text-base"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 blur-sm" />
                        {isSaving ? <Loader2 className="h-4 w-4 lg:h-5 lg:w-5 animate-spin" /> : <Save className="h-4 w-4 lg:h-5 lg:w-5" />}
                        {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                )}
            </header>

            <div className="p-4 lg:p-8 max-w-5xl mx-auto pb-40">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6 lg:space-y-8"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>
        </main>
    );
}
