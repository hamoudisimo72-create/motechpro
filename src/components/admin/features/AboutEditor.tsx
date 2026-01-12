"use client";

import { SectionCard } from "@/components/admin/ui/Card";
import { InputGroup, TextAreaGroup } from "@/components/admin/ui/Input";
import { ImageUploader } from "@/components/admin/ui/ImageUploader";
import { Save, Loader2 } from "lucide-react";

interface AboutEditorProps {
    data: any;
    onChange: (field: string, value: any) => void;
    onSave: () => void;
    isSaving: boolean;
}

export function AboutEditor({ data, onChange, onSave, isSaving }: AboutEditorProps) {
    if (!data) return null;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">About Section</h2>
                    <p className="text-gray-400 text-sm">Manage your biography and profile image.</p>
                </div>
                <button
                    onClick={onSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <SectionCard title="Profile Information" description="Bio details">
                    <InputGroup
                        label="Section Title"
                        value={data.title || ""}
                        onChange={(v) => onChange("title", v)}
                    />
                    <TextAreaGroup
                        label="Biography"
                        value={data.content || data.description || ""}
                        onChange={(v) => onChange("content", v)}
                        rows={12}
                        placeholder="Write your bio here..."
                    />
                </SectionCard>

                <SectionCard title="Visuals" description="Profile Picture">
                    <ImageUploader
                        label="Profile Image (PNG)"
                        value={data.image || ""}
                        onChange={(v) => onChange("image", v)}
                        allowedTypes={['image/png']}
                        errorMessage="Only PNG images are allowed for the profile cutout effect."
                    />

                    <div className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                        <h4 className="text-[11px] font-bold text-blue-400 uppercase tracking-widest mb-2">Design Note</h4>
                        <p className="text-xs text-gray-300 leading-relaxed">
                            For the best "cutout" look, use a high-quality PNG with a transparent background. The image will be positioned within the white circular frame element on the main site.
                        </p>
                    </div>
                </SectionCard>
            </div>
        </div>
    );
}
