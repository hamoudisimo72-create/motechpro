"use client";

import { useState } from "react";
import { ProjectEditor } from "./projects/ProjectEditor";
import { ProjectsList } from "./projects/ProjectsList";

interface ProjectsManagerProps {
    projects: any[];
    onUpdate: (projects: any[]) => void;
    onSave: () => void;
    isSaving: boolean;
    onArchive?: (project: any, index: number) => void;
}

export function ProjectsManager({ projects = [], onUpdate, onSave, isSaving, onArchive }: ProjectsManagerProps) {
    const [editingIndex, setEditingIndex] = useState<number | null>(null);

    const handleAdd = () => {
        const newProject = {
            title: "New Project",
            description: "",
            images: [],
            image: "",
            tags: [],
            link: ""
        };
        onUpdate([...projects, newProject]);
        setEditingIndex(projects.length);
    };

    const handleDelete = (index: number) => {
        if (onArchive) {
            onArchive(projects[index], index);
        } else {
            const updated = projects.filter((_, i) => i !== index);
            onUpdate(updated);
        }
        if (editingIndex === index) setEditingIndex(null);
    };

    const handleFieldChange = (field: string, val: any) => {
        if (editingIndex === null) return;
        const updated = [...projects];
        updated[editingIndex] = { ...updated[editingIndex], [field]: val };
        onUpdate(updated);
    };

    if (editingIndex !== null) {
        const project = projects[editingIndex];
        if (!project) return null;

        return (
            <ProjectEditor
                project={project}
                onChange={handleFieldChange}
                onSave={onSave}
                onBack={() => setEditingIndex(null)}
                onDelete={() => handleDelete(editingIndex)}
                isSaving={isSaving}
            />
        );
    }

    return (
        <ProjectsList
            projects={projects}
            onAdd={handleAdd}
            onEdit={setEditingIndex}
        />
    );
}
