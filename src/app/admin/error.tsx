"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function AdminError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Admin Panel Error:", error);
    }, [error]);

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-[#020617] text-white p-6">
            <div className="bg-red-500/10 border border-red-500/20 p-8 rounded-[32px] text-center max-w-md backdrop-blur-xl">
                <div className="h-16 w-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Something went wrong!</h2>
                <p className="text-gray-400 mb-6 text-sm">
                    An unexpected error occurred in the admin panel.
                    <br />
                    <span className="font-mono text-xs text-red-400 mt-2 block bg-black/30 p-2 rounded-lg break-all">
                        {error.message || "Unknown Error"}
                    </span>
                </p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => reset()}
                        className="flex items-center gap-2 bg-white text-black hover:bg-gray-200 px-6 py-3 rounded-xl font-bold transition-all"
                    >
                        <RotateCcw className="h-4 w-4" /> Try Again
                    </button>
                    <button
                        onClick={() => window.location.reload()}
                        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition-all"
                    >
                        Reload Page
                    </button>
                </div>
            </div>
        </div>
    );
}
