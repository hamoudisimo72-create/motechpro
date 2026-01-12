"use client";

import { SectionCard } from "@/components/admin/ui/Card";
import { InputGroup, TextAreaGroup } from "@/components/admin/ui/Input";
import { ImageUploader } from "@/components/admin/ui/ImageUploader";
import { Save, Loader2 } from "lucide-react";

interface HeroEditorProps {
    data: any;
    onChange: (field: string, value: any) => void;
    onSave: () => void;
    isSaving: boolean;
}

export function HeroEditor({ data, onChange, onSave, isSaving }: HeroEditorProps) {
    if (!data) return null;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Hero Section</h2>
                    <p className="text-gray-400 text-sm">Customize the landing page introduction.</p>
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

            <SectionCard title="Content Configuration">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <InputGroup
                            label="Main Headline"
                            value={data.title || ""}
                            onChange={(v) => onChange("title", v)}
                        />
                        <InputGroup
                            label="Subtitle / Role"
                            value={data.subtitle || ""}
                            onChange={(v) => onChange("subtitle", v)}
                        />
                        <TextAreaGroup
                            label="Brief Description"
                            value={data.description || ""}
                            onChange={(v) => onChange("description", v)}
                            rows={4}
                        />
                    </div>
                    <div>
                        <ImageUploader
                            label="Hero Image"
                            value={data.image || ""}
                            onChange={(v) => onChange("image", v)}
                        />
                    </div>
                </div>
            </SectionCard>
        </div>
    );
}
