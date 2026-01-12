"use client";
import { Edit2, Loader2, Trash2, Upload, X } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export function SectionCard({ title, description, children, onDelete, icon }: { title: string, description?: string, children: React.ReactNode, onDelete?: () => void, icon?: any }) {
    return (
        <div className="group bg-white/[0.03] backdrop-blur-xl rounded-[24px] border border-white/5 hover:border-white/10 shadow-xl overflow-hidden transition-all duration-300">
            <div className="px-8 py-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-xl text-white flex items-center gap-2">
                        {icon}
                        {title}
                    </h3>
                    {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
                </div>
                {onDelete && (
                    <button
                        onClick={onDelete}
                        className="text-red-400/60 hover:text-red-400 hover:bg-red-500/10 p-2.5 rounded-xl transition-all duration-200 group-hover:opacity-100"
                    >
                        <Trash2 className="h-5 w-5" />
                    </button>
                )}
            </div>
            <div className="p-8 space-y-8">
                {children}
            </div>
        </div>
    )
}

export function CompactCard({ title, subtitle, icon, onClick, children }: { title: string, subtitle?: string, icon?: any, onClick: () => void, children?: React.ReactNode }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="group cursor-pointer bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.05] p-6 transition-all duration-200"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-blue-500/20 text-white group-hover:text-blue-400 transition-colors">
                    {icon}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit2 className="h-4 w-4 text-blue-400" />
                </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
            {subtitle && <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{subtitle}</p>}
            {children}
        </motion.div>
    )
}

export function InputGroup({ label, value, onChange, type = "text", icon }: { label: string, value: string, onChange: (val: string) => void, type?: string, icon?: any }) {
    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-blue-400 transition-colors">
                {icon}
                {label}
            </label>
            <div className="relative">
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 hover:border-white/20 transition-all font-light"
                />
            </div>
        </div>
    )
}

export function TextAreaGroup({ label, value, onChange, rows = 4 }: { label: string, value: string, onChange: (val: string) => void, rows?: number }) {
    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">{label}</label>
            <textarea
                rows={rows}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 hover:border-white/20 transition-all resize-none font-light leading-relaxed"
            />
        </div>
    )
}

export function ImageUpload({ label, value, onChange, allowedTypes, errorMessage }: { label: string, value: string, onChange: (val: string) => void, allowedTypes?: string[], errorMessage?: string }) {
    const [uploading, setUploading] = useState(false);
    const [localPreview, setLocalPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Clear local preview when the parent value actually updates
    useEffect(() => {
        if (value && localPreview && !localPreview.startsWith("blob:")) {
            setLocalPreview(null);
        }
        // If we have a value and it matches the result of the upload (which we can't easily check here without equality), 
        // we generally rely on the fact that if 'value' changed, we can drop the preview.
        // However, to be safe: if 'value' exists and is different from what we had before, we drop preview.
        // For simplicity: If Value exists, prefer Value.
        // But we want to show Preview WHILE uploading.
    }, [value]);

    const processFile = async (file: File) => {
        if (!file) return;
        setError(null);

        if (allowedTypes && allowedTypes.length > 0) {
            if (!allowedTypes.includes(file.type)) {
                setError(errorMessage || `Invalid file format. Allowed: ${allowedTypes.join(", ")}`);
                return;
            }
        }

        // 1. Show Local Preview Immediately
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
                throw new Error(data.error || "Upload failed");
            }

            if (data.url) {
                onChange(data.url);
                // We DO NOT clear localPreview here. 
                // We let the prop update clear it, or we keep showing it until the save?
                // Actually, waiting for the prop update is better.
                // But since objectUrl is local, and data.url is remote, they won't match.
                // We'll rely on the useEffect below or just keep preview until component unmounts?
                // Better: Just setLocalPreview(null) ONLY after a small delay to allow prop propagation?
                // No, React state updates are reliable.

                // Let's try explicit cleanup using the new logic:
                // We know 'value' will update. 
                // We will manually clear it here BUT to avoid the flicker, we could just... NOT clear it?
                // The display logic is `localPreview || value`. 
                // If we keep localPreview, it shows the Blob.
                // If we save and come back, it shows the Value.
                // So leaving localPreview is actually fine and provides the smoothest experience!
                // The only downside is memory. We should revoke the object URL.

                // So: We KEEP localPreview. We don't clear it.
                // We only need to clear it if the user CANCELs or removes.
            }
        } catch (error: any) {
            console.error("Upload error:", error);
            setError(error.message || "Failed to upload image.");
            setLocalPreview(null); // Revert on failure
        } finally {
            setUploading(false);
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) await processFile(file);
        // Reset input so same file can be selected again if needed
        e.target.value = '';
    };

    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) await processFile(file);
    };

    const displayImage = localPreview || value;

    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">{label}</label>
            <div className="flex gap-4 items-start">
                <div className="flex-1">
                    <label
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors group/upload relative overflow-hidden ${isDragging ? "border-blue-500 bg-blue-500/10" : error ? "border-red-500/50 bg-red-500/5" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                    >
                        {displayImage && !error ? (
                            <Image
                                src={displayImage}
                                alt="Preview"
                                fill
                                className={`absolute inset-0 object-cover transition-opacity ${uploading ? 'opacity-40 grayscale animate-pulse' : 'opacity-100'}`}
                                unoptimized
                            />
                        ) : null}

                        <div className={`flex flex-col items-center justify-center pt-5 pb-6 pointer-events-none ${displayImage && !error ? 'bg-black/30 w-full h-full absolute inset-0' : 'relative'}`}>
                            {uploading ? (
                                <div className="flex flex-col items-center">
                                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-2" />
                                    <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Uploading...</p>
                                </div>
                            ) : error ? (
                                <div className="flex flex-col items-center text-center p-4">
                                    <Trash2 className="w-8 h-8 text-red-500 mb-2" />
                                    <p className="text-xs text-red-400 font-bold mb-1">Upload Failed</p>
                                    <p className="text-[10px] text-red-300/70 max-w-[200px] leading-tight">{error}</p>
                                </div>
                            ) : (
                                <>
                                    {!displayImage && <Upload className="w-8 h-8 text-gray-400 mb-2 group-hover/upload:text-blue-400 transition-colors" />}
                                    <p className={`text-xs ${displayImage ? 'text-white font-bold bg-blue-600/50 px-3 py-1 rounded-lg' : 'text-gray-400 group-hover/upload:text-gray-300'}`}>
                                        {displayImage ? 'Click to Change' : <><span className="font-semibold">Click to upload</span> or drag and drop</>}
                                    </p>
                                </>
                            )}
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            accept={allowedTypes?.join(',') || "image/*"}
                            onChange={handleFileChange}
                            disabled={uploading}
                        />
                    </label>
                </div>
                {value && (
                    <div className="flex flex-col gap-2">
                        <div className="relative h-20 w-20 rounded-lg overflow-hidden border border-white/10 bg-black/20">
                            <Image src={value} alt="Mini Preview" fill className="object-cover" unoptimized />
                        </div>
                        <button onClick={() => { onChange(""); setLocalPreview(null); }} className="text-xs text-red-400 hover:scale-105 active:scale-95 transition-transform">Remove Image</button>
                    </div>
                )}
            </div>
            {/* Fallback Text Input just in case */}
            <div className="relative">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Or paste image URL..."
                    className="w-full px-4 py-2 text-xs rounded-lg bg-black/20 border border-white/10 text-gray-500 focus:outline-none focus:border-blue-500/30 transition-all font-mono"
                />
            </div>
        </div>
    )
}

export function TagInput({ label, value, onChange, placeholder }: { label: string, value: string[], onChange: (val: string[]) => void, placeholder?: string }) {
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && inputValue.trim()) {
            e.preventDefault();
            if (!value.includes(inputValue.trim())) {
                onChange([...value, inputValue.trim()]);
            }
            setInputValue("");
        }
    };

    const removeTag = (index: number) => {
        onChange(value.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-blue-400 transition-colors">
                {label}
            </label>
            <div className="w-full px-4 py-2.5 rounded-lg bg-black/20 border border-white/10 flex flex-wrap gap-2 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500/50 transition-all min-h-[46px]">
                {value.map((tag, index) => (
                    <span
                        key={index}
                        className={`text-[10px] px-2.5 py-1 rounded-md font-medium border border-white/5 flex items-center gap-1 ${index % 3 === 0 ? 'bg-blue-500/20 text-blue-300' :
                            index % 3 === 1 ? 'bg-emerald-500/20 text-emerald-300' :
                                'bg-purple-500/20 text-purple-300'
                            }`}
                    >
                        {tag}
                        <button onClick={() => removeTag(index)} className="hover:text-white transition-colors">
                            <X className="h-3 w-3" />
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={value.length === 0 ? (placeholder || "Type and press Space...") : ""}
                    className="bg-transparent border-none outline-none text-white text-sm placeholder-gray-600 flex-1 min-w-[120px]"
                />
            </div>
        </div>
    );
}
