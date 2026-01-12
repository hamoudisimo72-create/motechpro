"use client";

import { Trash2, Edit2, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface SectionCardProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    icon?: React.ReactNode;
    actions?: React.ReactNode;
}

export function SectionCard({ title, description, children, icon, actions }: SectionCardProps) {
    return (
        <div className="group bg-white/[0.03] backdrop-blur-xl rounded-[24px] border border-white/5 hover:border-white/10 shadow-xl overflow-hidden transition-all duration-300">
            <div className="px-8 py-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-xl text-white flex items-center gap-2">
                        {icon && <span className="text-blue-400">{icon}</span>}
                        {title}
                    </h3>
                    {description && <p className="text-sm text-gray-400 mt-1 font-medium">{description}</p>}
                </div>
                {actions && <div className="flex gap-2">{actions}</div>}
            </div>
            <div className="p-8 space-y-8">
                {children}
            </div>
        </div>
    );
}

interface CompactCardProps {
    title: string;
    subtitle?: string;
    icon?: React.ReactNode;
    onClick?: () => void;
    children?: React.ReactNode;
}

export function CompactCard({ title, subtitle, icon, onClick, children }: CompactCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.01, y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={onClick}
            className={`group cursor-pointer bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.05] p-6 transition-all duration-300 shadow-md ${onClick ? 'hover:shadow-lg hover:shadow-blue-500/5' : ''}`}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-blue-500/20 text-white group-hover:text-blue-400 transition-colors">
                    {icon}
                </div>
                {onClick && (
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/5 rounded-full">
                        <Edit2 className="h-4 w-4 text-blue-400" />
                    </div>
                )}
            </div>
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-100 transition-colors">{title}</h3>
            {subtitle && <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{subtitle}</p>}
            {children}
        </motion.div>
    );
}

// A generic list item for things like Services/Projects list view
export function ListItem({ title, subtitle, icon, onClick, actions }: { title: string, subtitle?: string, icon?: React.ReactNode, onClick?: () => void, actions?: React.ReactNode }) {
    return (
        <div
            onClick={onClick}
            className={`w-full bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-blue-500/20 rounded-xl p-4 flex items-center justify-between transition-all duration-200 group ${onClick ? 'cursor-pointer' : ''}`}
        >
            <div className="flex items-center gap-4">
                {icon && (
                    <div className="p-2.5 rounded-lg bg-white/5 group-hover:bg-blue-500/10 text-gray-400 group-hover:text-blue-400 transition-colors">
                        {icon}
                    </div>
                )}
                <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-blue-200 transition-colors">{title}</h4>
                    {subtitle && <p className="text-xs text-gray-500 font-medium tracking-wide mt-0.5">{subtitle}</p>}
                </div>
            </div>

            <div className="flex items-center gap-3">
                {actions}
                {onClick && <ChevronRight className="h-5 w-5 text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />}
            </div>
        </div>
    )
}
