import { useState } from "react";
import Image from "next/image";
import { Save, Loader2, ArrowLeft, Trash2, Plus } from "lucide-react";
import { SectionCard } from "@/components/admin/ui/Card";
import { InputGroup, TextAreaGroup, TagInput } from "@/components/admin/ui/Input";
import { ImageUploader } from "@/components/admin/ui/ImageUploader";

interface ProjectEditorProps {
    project: any;
    onChange: (field: string, value: any) => void;
    onSave: () => void;
    onBack: () => void;
    onDelete: () => void;
    isSaving: boolean;
}

export function ProjectEditor({ project, onChange, onSave, onBack, onDelete, isSaving }: ProjectEditorProps) {
    const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number } | null>(null);
    return (
        <div className="space-y-6 anim-fade-in">
            <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to List
                </button>
                <h3 className="text-xl font-bold text-white">Editing: {project.title}</h3>
                <button
                    onClick={onSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-sm transition-all"
                >
                    {isSaving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <SectionCard title="Project Details">
                        <InputGroup label="Title" value={project.title} onChange={(v) => onChange("title", v)} />
                        <TextAreaGroup label="Description" value={project.description} onChange={(v) => onChange("description", v)} />
                        <InputGroup label="Live Link" value={project.link} onChange={(v) => onChange("link", v)} placeholder="https://..." />
                        <TagInput label="Technologies" value={project.tags || []} onChange={(v) => onChange("tags", v)} />
                    </SectionCard>
                </div>

                <div className="space-y-8">
                    <SectionCard title="Cover Image">
                        <ImageUploader
                            label="Main Thumbnail"
                            value={project.image || (project.images?.[0]) || ""}
                            onChange={(v) => {
                                onChange("image", v);
                                // Ensure cover is in gallery
                                if (v && !(project.images || []).includes(v)) {
                                    onChange("images", [v, ...(project.images || [])]);
                                }
                            }}
                        />
                    </SectionCard>

                    <SectionCard title="Gallery">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
                            {(project.images || []).map((img: string, idx: number) => (
                                <div key={idx} className="relative group aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gray-900 ring-1 ring-white/10">
                                    <Image
                                        src={img}
                                        alt={`Gallery ${idx}`}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        unoptimized
                                    />

                                    {/* Elegant Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Glassmorphic Delete Button */}
                                    <button
                                        onClick={() => {
                                            const newImages = [...(project.images || [])];
                                            newImages.splice(idx, 1);
                                            onChange("images", newImages);
                                        }}
                                        className="absolute top-2 right-2 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-red-500 hover:border-red-500 shadow-xl"
                                        title="Remove Image"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <label className={`flex-1 py-3 border border-dashed rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer
                                ${uploadProgress
                                    ? "border-blue-500/50 bg-blue-500/10 text-blue-400"
                                    : "border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 text-blue-400 hover:text-blue-300"
                                }`}>

                                {uploadProgress ? (
                                    <>
                                        <Loader2 className="h-3 w-3 animate-spin" />
                                        Uploading {uploadProgress.current}/{uploadProgress.total}...
                                    </>
                                ) : (
                                    <>
                                        <Plus className="h-3 w-3" /> Add Images
                                    </>
                                )}

                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="hidden"
                                    disabled={!!uploadProgress}
                                    onChange={async (e) => {
                                        const files = Array.from(e.target.files || []);
                                        if (files.length === 0) return;

                                        setUploadProgress({ current: 0, total: files.length });
                                        const newUrls: string[] = [];
                                        const chunkSize = 5;

                                        // Process in chunks to avoid overwhelming the network/browser
                                        for (let i = 0; i < files.length; i += chunkSize) {
                                            const chunk = files.slice(i, i + chunkSize);
                                            await Promise.all(chunk.map(async (file) => {
                                                const formData = new FormData();
                                                formData.append("file", file);
                                                try {
                                                    const res = await fetch("/api/upload", { method: "POST", body: formData });
                                                    if (res.ok) {
                                                        const data = await res.json();
                                                        if (data.url) newUrls.push(data.url);
                                                    }
                                                } catch (err) {
                                                    console.error("Bulk upload error:", err);
                                                } finally {
                                                    setUploadProgress(prev => prev ? { ...prev, current: Math.min(prev.current + 1, prev.total) } : null);
                                                }
                                            }));
                                        }

                                        onChange("images", [...(project.images || []), ...newUrls]);
                                        setUploadProgress(null);
                                        e.target.value = ""; // Reset input
                                    }}
                                />
                            </label>
                            <button
                                onClick={() => onChange("images", [...(project.images || []), ""])}
                                className="px-4 py-3 border border-dashed border-white/20 rounded-xl text-xs text-gray-400 hover:text-white hover:border-white/40 transition-all flex items-center justify-center gap-2"
                                title="Add Image via URL"
                            >
                                <Plus className="h-3 w-3" /> URL
                            </button>
                        </div>
                    </SectionCard>

                    <div className="pt-4">
                        <DeleteButton onDelete={onDelete} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function DeleteButton({ onDelete }: { onDelete: () => void }) {
    const [isConfirming, setIsConfirming] = useState(false);

    if (isConfirming) {
        return (
            <div className="flex items-center gap-2 bg-red-500/10 p-2 rounded-xl border border-red-500/20">
                <button
                    onClick={() => setIsConfirming(false)}
                    className="flex-1 py-2 text-sm bg-transparent hover:bg-white/5 text-gray-400 hover:text-white rounded-lg font-medium transition-all"
                >
                    Cancel
                </button>
                <button
                    onClick={onDelete}
                    className="flex-1 py-2 text-sm bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold shadow-lg shadow-red-900/20 transition-all flex items-center justify-center gap-2"
                >
                    <Trash2 className="h-4 w-4" /> Confirm
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={() => setIsConfirming(true)}
            className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:text-red-400 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
        >
            <Trash2 className="h-4 w-4" /> Move to Archive
        </button>
    );
}

