"use client";

import { X } from "lucide-react";
import { useState } from "react";

interface InputGroupProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
    type?: string;
    icon?: React.ReactNode;
    helperText?: string;
}

export function InputGroup({ label, value, onChange, placeholder, type = "text", icon, helperText }: InputGroupProps) {
    return (
        <div className="space-y-2 group">
            <div className="flex justify-between">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-blue-400 transition-colors">
                    {icon}
                    {label}
                </label>
                {helperText && <span className="text-[10px] text-gray-600 italic">{helperText}</span>}
            </div>
            <div className="relative">
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-3 py-2 rounded-lg bg-black/20 border border-white/10 text-white text-xs placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 hover:border-white/20 transition-all font-light"
                />
            </div>
        </div>
    );
}

interface TextAreaGroupProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    rows?: number;
    placeholder?: string;
}

export function TextAreaGroup({ label, value, onChange, rows = 4, placeholder }: TextAreaGroupProps) {
    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">
                {label}
            </label>
            <textarea
                rows={rows}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-3 py-2 rounded-lg bg-black/20 border border-white/10 text-white text-xs placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 hover:border-white/20 transition-all resize-none font-light leading-relaxed custom-scrollbar"
            />
        </div>
    );
}

interface TagInputProps {
    label: string;
    value: string[];
    onChange: (val: string[]) => void;
    placeholder?: string;
}

export function TagInput({ label, value, onChange, placeholder }: TagInputProps) {
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && inputValue.trim()) {
            e.preventDefault();
            const newTag = inputValue.trim();
            if (!value.includes(newTag)) {
                onChange([...value, newTag]);
            }
            setInputValue("");
        }
    };

    const removeTag = (index: number) => {
        onChange(value.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-2 group">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">
                {label}
            </label>
            <div className="w-full px-4 py-2.5 rounded-xl bg-black/20 border border-white/10 flex flex-wrap gap-2 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500/50 transition-all min-h-[52px] items-center">
                {value.map((tag, index) => (
                    <span
                        key={index}
                        className={`text-[11px] pl-2.5 pr-1 py-1 rounded-lg font-bold border border-white/5 flex items-center gap-1 shadow-sm ${index % 3 === 0 ? 'bg-blue-500/10 text-blue-300' :
                            index % 3 === 1 ? 'bg-emerald-500/10 text-emerald-300' :
                                'bg-purple-500/10 text-purple-300'
                            }`}
                    >
                        {tag}
                        <button onClick={() => removeTag(index)} className="p-1 hover:bg-white/10 rounded-full text-current opacity-60 hover:opacity-100 transition-opacity">
                            <X className="h-3 w-3" />
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={value.length === 0 ? (placeholder || "Type and press Enter...") : ""}
                    className="bg-transparent border-none outline-none text-white text-sm placeholder-gray-600 flex-1 min-w-[120px] py-1"
                />
            </div>
        </div>
    );
}
