import { Loader2 } from "lucide-react";

export default function AdminLoading() {
    return (
        <div className="flex h-screen items-center justify-center bg-[#020617]">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                <p className="text-blue-500/50 font-medium tracking-widest text-sm uppercase">Loading Admin...</p>
            </div>
        </div>
    );
}
