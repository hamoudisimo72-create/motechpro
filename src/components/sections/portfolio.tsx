"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Github, Globe, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export function PortfolioSection({ data }: { data: any[] }) {
    const [selectedProject, setSelectedProject] = useState<any | null>(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // If no data or empty array, don't render section
    if (!data || data.length === 0) return null;

    return (
        <section id="portfolio" className="py-24 bg-[#050505] relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl lg:blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl lg:blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
                    >
                        Featured Projects
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 max-w-2xl mx-auto"
                    >
                        Explore some of my recent work and digital creations.
                    </motion.p>
                </div>

                <div className="relative">
                    {/* Carousel Navigation - Only show if > 4 items */}
                    {data.length > 4 && (
                        <>
                            <button
                                onClick={() => setActiveImageIndex(prev => Math.max(0, prev - 1))}
                                disabled={activeImageIndex === 0}
                                className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:scale-110 active:scale-95 transition-all disabled:opacity-30 disabled:cursor-not-allowed z-20 hidden md:flex items-center justify-center backdrop-blur-sm"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                            <button
                                onClick={() => setActiveImageIndex(prev => Math.min(data.length - 4, prev + 1))}
                                disabled={activeImageIndex >= data.length - 4}
                                className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:scale-110 active:scale-95 transition-all disabled:opacity-30 disabled:cursor-not-allowed z-20 hidden md:flex items-center justify-center backdrop-blur-sm"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        </>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {data.slice(data.length > 4 ? activeImageIndex : 0, data.length > 4 ? activeImageIndex + 4 : undefined).map((project, i) => {
                            // Calculate actual index in the original data array for correct layoutId and selection
                            const actualIndex = data.length > 4 ? activeImageIndex + i : i;

                            return (
                                <motion.div
                                    key={actualIndex}
                                    layoutId={`project-card-${actualIndex}`}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                    onClick={() => { setSelectedProject({ ...project, id: actualIndex }); setActiveImageIndex(0); }}
                                    className="group cursor-pointer bg-[#0A0F1C] border border-white/5 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-900/10 hover:border-blue-500/30 hover:-translate-y-1 transition-all duration-300 relative"
                                >
                                    {/* Glass sheen effect */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                                    <div className="aspect-video relative overflow-hidden bg-black/40">
                                        {(project.image || project.images?.[0]) ? (
                                            <Image
                                                key={project.image || project.images?.[0]}
                                                src={project.image || project.images?.[0]}
                                                alt={project.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                                                unoptimized
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-700 bg-white/5">
                                                <div className="flex flex-col items-center gap-2">
                                                    <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center">
                                                        <ExternalLink className="h-5 w-5 opacity-20" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                            <span className="text-white font-medium px-6 py-2 rounded-full border border-white/20 bg-black/40 backdrop-blur-md transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-xl">
                                                View Project
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-5 relative">
                                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-1">{project.title}</h3>
                                        <p className="text-gray-400 text-sm line-clamp-2 mb-4 font-light leading-relaxed">{project.description}</p>

                                        {project.tags && (
                                            <div className="flex flex-wrap gap-2">
                                                {project.tags.slice(0, 3).map((tag: string, tagIndex: number) => (
                                                    <span
                                                        key={tagIndex}
                                                        className={`text-[10px] px-2.5 py-1 rounded-md font-medium border border-white/5 ${tagIndex % 3 === 0 ? 'bg-blue-500/10 text-blue-400' :
                                                            tagIndex % 3 === 1 ? 'bg-emerald-500/10 text-emerald-400' :
                                                                'bg-purple-500/10 text-purple-400'
                                                            }`}
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                                {project.tags.length > 3 && (
                                                    <span className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-gray-500 border border-white/5">+{project.tags.length - 3}</span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Mobile/Tablet Swipe Hint (if > 4 items) */}
                    {data.length > 4 && (
                        <div className="mt-6 flex justify-center gap-2 xl:hidden">
                            <div className="text-gray-500 text-sm animate-pulse">Swipe to see more</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Project Overlay */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                            onClick={() => setSelectedProject(null)}
                        />
                        <motion.div
                            layoutId={`project-card-${selectedProject.id}`}
                            className="w-full max-w-7xl bg-[#0a0a0a] border border-white/10 rounded-[2rem] overflow-hidden shadow-[0_0_50px_-12px_rgba(100,100,255,0.15)] relative max-h-[90vh] flex flex-col pointer-events-auto z-10"
                        >
                            {/* Close Button */}
                            <button
                                onClick={(e) => { e.stopPropagation(); setSelectedProject(null); }}
                                className="absolute top-5 right-5 p-2 bg-black/40 hover:bg-white/10 text-white/70 hover:text-white rounded-full backdrop-blur-md z-50 transition-all border border-white/5 hover:scale-105"
                            >
                                <X className="h-4 w-4" />
                            </button>

                            <div className="flex flex-col lg:grid lg:grid-cols-12 h-full">
                                {/* Left Side - Image Gallery (8 cols) - Wider allocation */}
                                <div className="lg:col-span-8 relative h-[50vh] lg:h-auto min-h-[500px] bg-gradient-to-b from-[#111] to-[#0a0a0a] group/carousel">
                                    {selectedProject.images && selectedProject.images.length > 0 ? (
                                        <>
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={activeImageIndex}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.4 }}
                                                    className="absolute inset-0 flex items-center justify-center p-0 lg:p-0"
                                                >
                                                    <div className="relative w-full h-full overflow-hidden">
                                                        <Image
                                                            key={selectedProject.images[activeImageIndex]}
                                                            src={selectedProject.images[activeImageIndex]}
                                                            alt={`${selectedProject.title} ${activeImageIndex + 1}`}
                                                            fill
                                                            className="object-cover"
                                                            quality={100}
                                                            priority
                                                            unoptimized
                                                        />
                                                    </div>
                                                </motion.div>
                                            </AnimatePresence>

                                            {/* Navigation Arrows */}
                                            {selectedProject.images.length > 1 && (
                                                <>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setActiveImageIndex((prev) => (prev === 0 ? selectedProject.images.length - 1 : prev - 1));
                                                        }}
                                                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/40 text-white/50 hover:text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-all hover:bg-black/80 backdrop-blur-sm z-10 hover:scale-110"
                                                    >
                                                        <ChevronLeft className="h-6 w-6" />
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setActiveImageIndex((prev) => (prev === selectedProject.images.length - 1 ? 0 : prev + 1));
                                                        }}
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/40 text-white/50 hover:text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-all hover:bg-black/80 backdrop-blur-sm z-10 hover:scale-110"
                                                    >
                                                        <ChevronRight className="h-6 w-6" />
                                                    </button>

                                                    {/* Dots Indicator */}
                                                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm border border-white/5">
                                                        {selectedProject.images.map((_: any, idx: number) => (
                                                            <button
                                                                key={idx}
                                                                onClick={(e) => { e.stopPropagation(); setActiveImageIndex(idx); }}
                                                                className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeImageIndex ? "bg-white w-6" : "bg-white/30 hover:bg-white/50 w-1.5"
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        (selectedProject.image) && (
                                            <div className="absolute inset-0 flex items-center justify-center p-0 lg:p-0">
                                                <div className="relative w-full h-full overflow-hidden">
                                                    <Image
                                                        src={selectedProject.image}
                                                        alt={selectedProject.title}
                                                        fill
                                                        className="object-cover"
                                                        quality={100}
                                                        priority
                                                        unoptimized
                                                    />
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>

                                {/* Right Side - Content (4 cols) - Slightly narrower for content */}
                                <div className="lg:col-span-4 p-8 flex flex-col h-full bg-[#0a0a0a] overflow-y-auto custom-scrollbar border-l border-white/[0.03] relative">
                                    {/* Decorative gradient blob */}
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />

                                    <div className="flex-1 relative z-10">
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 }}
                                        >
                                            <h2 className="text-xl font-bold text-white mb-4 leading-tight tracking-tight">
                                                {selectedProject.title}
                                            </h2>

                                            {selectedProject.tags && (
                                                <div className="flex flex-wrap gap-2 mb-8">
                                                    {selectedProject.tags.map((tag: string, tagIndex: number) => (
                                                        <span
                                                            key={tagIndex}
                                                            className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md font-semibold ${tagIndex % 3 === 0 ? 'bg-gradient-to-r from-blue-500/20 to-blue-600/20 text-blue-300' :
                                                                tagIndex % 3 === 1 ? 'bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-300' :
                                                                    'bg-gradient-to-r from-purple-500/20 to-purple-600/20 text-purple-300'
                                                                }`}
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mb-6 rounded-full" />

                                            <p className="text-gray-400 leading-6 text-sm whitespace-pre-wrap font-normal">
                                                {selectedProject.description}
                                            </p>
                                        </motion.div>
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="pt-8 mt-auto relative z-10"
                                    >
                                        {selectedProject.link && (
                                            <a
                                                href={selectedProject.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group w-full flex items-center justify-center gap-2 bg-white text-black hover:bg-gray-100 px-6 py-2 rounded-lg text-sm font-bold transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_-5px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5"
                                            >
                                                Visit Project
                                                <ExternalLink className="h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                                            </a>
                                        )}
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
