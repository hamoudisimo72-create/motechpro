"use client";

import { SectionCard } from "@/components/admin/ui/Card";
import { InputGroup } from "@/components/admin/ui/Input";
import { Save, Loader2 } from "lucide-react";

interface ContactEditorProps {
    contact: any;
    onChange: (field: string, val: any) => void;
    onSave: () => void;
    isSaving: boolean;
}

export function ContactEditor({ contact, onChange, onSave, isSaving }: ContactEditorProps) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Contact Info</h2>
                    <p className="text-gray-400 text-sm">How people can reach you.</p>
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

            <SectionCard title="Contact Details">
                <InputGroup label="Email Address" value={contact?.email || ""} onChange={(v) => onChange("email", v)} />
                <InputGroup label="Phone Number" value={contact?.phone || ""} onChange={(v) => onChange("phone", v)} />
                <InputGroup label="Location / Address" value={contact?.address || ""} onChange={(v) => onChange("address", v)} />
            </SectionCard>
        </div>
    );
}
