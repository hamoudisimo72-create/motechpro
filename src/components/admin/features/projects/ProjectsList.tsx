"use client";

import { Plus } from "lucide-react";
import { ListItem } from "@/components/admin/ui/Card";

interface ProjectsListProps {
    projects: any[];
    onAdd: () => void;
    onEdit: (index: number) => void;
}

export function ProjectsList({ projects, onAdd, onEdit }: ProjectsListProps) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/5">
                <div>
                    <h2 className="text-2xl font-bold text-white">Projects Portfolio</h2>
                    <p className="text-gray-400 text-sm">Manage your case studies and work.</p>
                </div>
                <button
                    onClick={onAdd}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg transition-all"
                >
                    <Plus className="h-4 w-4" /> Add Project
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {projects.map((p, index) => (
                    <ListItem
                        key={index}
                        title={p.title || "Untitled Project"}
                        subtitle={p.description?.substring(0, 60) + "..."}
                        onClick={() => onEdit(index)}
                    />
                ))}
                {projects.length === 0 && (
                    <div className="text-center py-20 text-gray-500 italic">No projects found. Create one!</div>
                )}
            </div>
        </div>
    );
}
