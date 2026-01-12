"use client";

import { SectionCard } from "@/components/admin/ui/Card";
import { InputGroup } from "@/components/admin/ui/Input";
import { ImageUploader } from "@/components/admin/ui/ImageUploader";
import { Save, Loader2 } from "lucide-react";

interface SettingsManagerProps {
    branding: any;
    settings: any;
    onChangeBranding: (field: string, val: any) => void;
    onChangeSettings: (field: string, val: any) => void;
    onSave: () => void;
    isSaving: boolean;
}

export function SettingsManager({ branding, settings, onChangeBranding, onChangeSettings, onSave, isSaving }: SettingsManagerProps) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Settings</h2>
                    <p className="text-gray-400 text-sm">Configure global application settings.</p>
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

            <SectionCard title="Branding">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InputGroup label="App Name" value={branding?.appName || ""} onChange={(v) => onChangeBranding("appName", v)} />
                    <ImageUploader label="Logo" value={branding?.logo || ""} onChange={(v) => onChangeBranding("logo", v)} />
                </div>
            </SectionCard>

            <SectionCard title="Security">
                <InputGroup
                    label="Admin Access Key (Password)"
                    value={settings?.adminPassword || ""}
                    onChange={(v) => onChangeSettings("adminPassword", v)}
                    type="text"
                    helperText="Password used to access this dashboard."
                />
            </SectionCard>
        </div>
    );
}
