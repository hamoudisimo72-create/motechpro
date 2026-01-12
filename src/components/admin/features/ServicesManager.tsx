"use client";

import { useState } from "react";
import { Plus, Save, Loader2, ArrowLeft, Trash2, Briefcase } from "lucide-react";
import { SectionCard, ListItem } from "@/components/admin/ui/Card";
import { InputGroup, TextAreaGroup } from "@/components/admin/ui/Input";

interface ServicesManagerProps {
    services: any[];
    onUpdate: (services: any[]) => void;
    onSave: () => void;
    isSaving: boolean;
    onArchive?: (service: any, index: number) => void;
}

export function ServicesManager({ services = [], onUpdate, onSave, isSaving, onArchive }: ServicesManagerProps) {
    const [editingIndex, setEditingIndex] = useState<number | null>(null);

    const handleAdd = () => {
        const newService = {
            title: "New Service",
            description: "Service Details...",
            icon: "Code"
        };
        onUpdate([...services, newService]);
        setEditingIndex(services.length);
    };

    const handleDelete = (index: number) => {
        if (onArchive) {
            onArchive(services[index], index);
        } else {
            const updated = services.filter((_, i) => i !== index);
            onUpdate(updated);
        }
        if (editingIndex === index) setEditingIndex(null);
    };

    const handleFieldChange = (field: string, val: any) => {
        if (editingIndex === null) return;
        const updated = [...services];
        updated[editingIndex] = { ...updated[editingIndex], [field]: val };
        onUpdate(updated);
    };

    if (editingIndex !== null) {
        const service = services[editingIndex];
        return (
            <div className="space-y-6 anim-fade-in">
                <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5">
                    <button onClick={() => setEditingIndex(null)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    <h3 className="text-xl font-bold text-white">Edit Service</h3>
                    <button
                        onClick={onSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-sm transition-all"
                    >
                        {isSaving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                        Save
                    </button>
                </div>

                <SectionCard title="Service Details">
                    <InputGroup label="Title" value={service.title} onChange={(v) => handleFieldChange("title", v)} />
                    <InputGroup label="Icon Name (Lucide)" value={service.icon} onChange={(v) => handleFieldChange("icon", v)} helperText="e.g. Code, PenTool, Database" />
                    <TextAreaGroup label="Description" value={service.description} onChange={(v) => handleFieldChange("description", v)} />

                    <div className="pt-4 border-t border-white/5 mt-4">
                        <DeleteButton onDelete={() => handleDelete(editingIndex!)} />
                    </div>
                </SectionCard>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/5">
                <div>
                    <h2 className="text-2xl font-bold text-white">Services</h2>
                    <p className="text-gray-400 text-sm">Services you offer to clients.</p>
                </div>
                <button onClick={handleAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg transition-all">
                    <Plus className="h-4 w-4" /> Add Service
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((s, index) => (
                    <ListItem
                        key={index}
                        title={s.title}
                        subtitle={s.description?.substring(0, 40) + "..."}
                        icon={<Briefcase className="h-4 w-4" />}
                        onClick={() => setEditingIndex(index)}
                    />
                ))}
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
            className="text-red-400 hover:text-red-300 text-sm flex items-center gap-2 px-3 py-2 hover:bg-red-500/10 rounded-lg transition-all"
        >
            <Trash2 className="h-4 w-4" /> Move to Archive
        </button>
    );
}
