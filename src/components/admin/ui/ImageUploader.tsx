"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Upload, Trash2, Loader2, RefreshCw, AlertTriangle, Image as ImageIcon } from "lucide-react";

interface ImageUploadProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    allowedTypes?: string[];
    maxSizeMB?: number; // Default 5MB
    errorMessage?: string;
}

export function ImageUploader({
    label,
    value,
    onChange,
    allowedTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"],
    maxSizeMB = 5
}: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [localPreview, setLocalPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    // Sync preview with value
    useEffect(() => {
        // We generally rely on 'value' for display unless we are actively uploading.
    }, [value]);

    const handleUpload = async (file: File) => {
        setError(null);

        // Client-side Validation
        if (!allowedTypes.includes(file.type)) {
            setError(`Invalid file type. Allowed: ${allowedTypes.map(t => t.split('/')[1].toUpperCase()).join(', ')}`);
            return;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            setError(`File too large. Max size is ${maxSizeMB}MB.`);
            return;
        }

        // Preview
        const objectUrl = URL.createObjectURL(file);
        setLocalPreview(objectUrl);
        setUploading(true);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();

            if (!res.ok) {
                // Parse specific error for user advice
                if (res.status === 404 && data.error?.includes("bucket")) {
                    throw new Error("Missing 'images' bucket in Supabase. Please create it.");
                } else if (res.status === 403) {
                    throw new Error("Permission denied. Check Supabase RLS policies.");
                } else {
                    throw new Error(data.error || "Upload failed");
                }
            }

            if (data.url) {
                onChange(data.url);
            }
        } catch (err: any) {
            console.error("Upload error:", err);
            setError(err.message);
            setLocalPreview(null);
        } finally {
            setUploading(false);
        }
    };

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleUpload(file);
        e.target.value = ""; // Reset
    };

    const handleDrag = (e: React.DragEvent, status: boolean) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(status);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleUpload(file);
    };

    // Determine what to show
    const displaySrc = localPreview || value;

    return (
        <div className="space-y-3 group">
            <div className="flex justify-between items-end">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-blue-400 transition-colors">
                    <ImageIcon className="h-3 w-3" />
                    {label}
                </label>
                {error && (
                    <span className="text-[10px] text-red-400 font-bold bg-red-500/10 px-2 py-0.5 rounded flex items-center gap-1 animate-pulse">
                        <AlertTriangle className="h-3 w-3" />
                        {error}
                    </span>
                )}
            </div>

            <div className="flex gap-4 items-start h-[140px]">
                {/* Visual Preview / Drop Zone */}
                <div className="flex-1 h-full">
                    <label
                        onDragOver={(e) => handleDrag(e, true)}
                        onDragLeave={(e) => handleDrag(e, false)}
                        onDrop={handleDrop}
                        className={`relative h-full w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300
                            ${isDragging
                                ? "border-blue-500 bg-blue-500/10 scale-[1.02]"
                                : error
                                    ? "border-red-500/50 bg-red-500/5 hover:border-red-500"
                                    : "border-white/10 bg-black/20 hover:bg-white/5 hover:border-blue-500/30"
                            }
                        `}
                    >
                        {displaySrc && !error ? (
                            <>
                                <Image
                                    src={displaySrc}
                                    alt="Preview"
                                    fill
                                    className={`object-cover transition-opacity duration-300 ${uploading ? 'opacity-50 blur-sm' : 'opacity-100'}`}
                                    unoptimized
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <span className="bg-white/10 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-bold border border-white/20 flex items-center gap-2">
                                        <RefreshCw className="h-3 w-3" /> Change
                                    </span>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col items-center text-center p-4">
                                {uploading ? (
                                    <>
                                        <Loader2 className="h-8 w-8 text-blue-500 animate-spin mb-3" />
                                        <p className="text-xs font-bold text-blue-400 uppercase tracking-wider">Uploading...</p>
                                    </>
                                ) : (
                                    <>
                                        <div className={`p-3 rounded-full mb-3 ${error ? 'bg-red-500/10 text-red-500' : 'bg-white/5 text-gray-400 group-hover:bg-blue-500/20 group-hover:text-blue-400'} transition-colors`}>
                                            <Upload className="h-6 w-6" />
                                        </div>
                                        <p className="text-xs text-gray-300 font-medium">Click or Drag Image</p>
                                        <p className="text-[10px] text-gray-500 mt-1">PNG, JPG up to {maxSizeMB}MB</p>
                                    </>
                                )}
                            </div>
                        )}
                        <input type="file" className="hidden" accept={allowedTypes.join(',')} onChange={onFileChange} disabled={uploading} />
                    </label>
                </div>

                {/* Info / Fallback Input */}
                {value && (
                    <div className="w-[120px] h-full flex flex-col justify-between">
                        <div className="h-20 w-full relative rounded-xl overflow-hidden border border-white/10 bg-black/40">
                            <Image src={value} alt="Mini" fill className="object-cover" unoptimized />
                        </div>
                        <button
                            onClick={() => { onChange(""); setLocalPreview(null); }}
                            className="w-full py-2 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all"
                        >
                            <Trash2 className="h-3 w-3" /> Remove
                        </button>
                    </div>
                )}
            </div>

            {/* Direct URL Fallback */}
            {!value && (
                <input
                    type="text"
                    placeholder="Or paste direct image URL..."
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full bg-transparent border-b border-white/10 px-2 py-1 text-[10px] text-gray-500 focus:text-blue-400 focus:border-blue-500/50 outline-none transition-colors font-mono"
                />
            )}
        </div>
    );
}
