"use client";

import { MessageSquare, Trash2, Mail, RefreshCw, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface MessagesViewProps {
    messages: any[];
    onDelete: (id: number) => Promise<void> | void;
}

export function MessagesView({ messages: initialMessages, onDelete }: MessagesViewProps) {
    const [messages, setMessages] = useState(initialMessages);

    // Sync with parent prop changes
    useEffect(() => {
        setMessages(initialMessages);
    }, [initialMessages]);

    const [loadingId, setLoadingId] = useState<number | null>(null);

    const handleDelete = async (id: number) => {
        setLoadingId(id);
        // Delegate full control to parent (which handles Archive + API)
        await onDelete(id);
        setLoadingId(null);
    };

    if (messages.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[400px] bg-white/5 rounded-3xl border border-white/5">
                <MessageSquare className="h-16 w-16 text-white/10 mb-4" />
                <p className="text-gray-500 font-medium">No messages in your inbox.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white">Inbox</h2>
                    <p className="text-gray-400 text-sm">Messages from your contact form.</p>
                </div>
                <div className="text-xs font-mono text-gray-500 bg-black/20 px-3 py-1 rounded-full">
                    {messages.length} Active
                </div>
            </div>

            <div className="grid gap-4">
                {messages.map((msg, idx) => (
                    <div key={msg.id || idx} className="bg-white/[0.03] p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all flex flex-col md:flex-row gap-6 relative group">
                        <div className="flex items-start gap-4 flex-1">
                            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-lg shadow-blue-500/20">
                                {msg.name?.charAt(0).toUpperCase() || "?"}
                            </div>
                            <div className="space-y-2 w-full">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-bold text-lg text-white">{msg.name}</h3>
                                        {/* Subject Badge */}
                                        {msg.subject && (
                                            <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
                                                {msg.subject}
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-xs text-gray-500 bg-black/40 px-3 py-1 rounded-full border border-white/5 whitespace-nowrap">
                                        {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : 'Just now'}
                                    </span>
                                </div>
                                <a href={`mailto:${msg.email}`} className="text-blue-400 text-sm hover:underline flex items-center gap-1.5 w-fit">
                                    <Mail className="h-3 w-3" /> {msg.email}
                                </a>
                                <div className="p-4 bg-black/20 rounded-xl border border-white/5 text-gray-300 text-sm leading-relaxed mt-2 whitespace-pre-wrap">
                                    {msg.message}
                                </div>
                            </div>
                        </div>
                        <div className="flex md:flex-col justify-start md:justify-center gap-2">
                            <DeleteButton
                                onDelete={() => handleDelete(msg.id)}
                                loading={loadingId === msg.id}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function DeleteButton({ onDelete, loading }: { onDelete: () => void, loading: boolean }) {
    const [isConfirming, setIsConfirming] = useState(false);

    if (isConfirming) {
        return (
            <div className="flex flex-col gap-2 bg-red-500/10 p-2 rounded-xl border border-red-500/20 absolute right-4 top-4 md:static md:w-full z-10 backdrop-blur-md">
                <button
                    onClick={() => setIsConfirming(false)}
                    className="w-full py-1.5 text-xs bg-transparent hover:bg-white/5 text-gray-400 hover:text-white rounded-lg font-medium transition-all"
                >
                    Cancel
                </button>
                <button
                    onClick={onDelete}
                    disabled={loading}
                    className="w-full py-1.5 text-xs bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold shadow-lg shadow-red-900/20 transition-all flex items-center justify-center gap-2"
                >
                    {loading ? <RefreshCw className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
                    Confirm
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={() => setIsConfirming(true)}
            disabled={loading}
            className="p-3 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded-xl transition-colors disabled:opacity-50"
            title="Move to Trash"
        >
            {loading ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Trash2 className="h-5 w-5" />}
        </button>
    );
}
