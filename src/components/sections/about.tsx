"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

interface AboutProps {
    data: {
        title: string;
        content?: string;
        description?: string;
        image: string;
        mission?: {
            title: string;
            description: string;
        };
    };
}

export function AboutSection({ data }: AboutProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

    return (
        <section id="about" className="relative py-12 lg:py-20 overflow-hidden bg-black" ref={containerRef}>

            {/* Left White Semi-Circle Container */}
            <div className="absolute top-0 left-0 w-[85%] sm:w-[60%] lg:w-[45%] h-full z-[5]">

                {/* The White Shape Itself - with overflow hidden for the image */}
                <div className="relative w-full h-full bg-white rounded-r-[999px] overflow-hidden">
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

                    {/* Image Container */}
                    <div className="absolute inset-0 flex items-end justify-center pb-0 pl-0 lg:pl-[10%]">
                        {/* Text Behind Image */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 px-4">
                            <h2 className="text-[50px] sm:text-[70px] lg:text-[85px] leading-[0.9] font-black text-[#E8E8E8] uppercase tracking-tighter mix-blend-multiply opacity-80 select-none">
                                Creative<br />Developer
                            </h2>
                        </div>

                        <Image
                            key={data.image}
                            src={data.image || "/assets/profile.jpg"}
                            alt={data.title}
                            width={600}
                            height={800}
                            className="object-contain object-bottom h-[85%] w-auto relative z-10"
                            priority
                            unoptimized
                        />
                    </div>
                </div>

                {/* Rotating Text Badge - Positioned OUTSIDE the white shape div, but inside the wrapper */}
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
                    <div className="relative w-24 h-24 flex items-center justify-center bg-white rounded-full border border-gray-200 shadow-xl">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 w-full h-full flex items-center justify-center"
                        >
                            <svg viewBox="0 0 100 100" className="w-20 h-20 animate-spin-slow">
                                <path
                                    id="curve"
                                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                                    fill="transparent"
                                />
                                <text className="text-[11px] font-bold uppercase fill-black tracking-widest">
                                    <textPath href="#curve">
                                        • IT 2025 • PORTFOLIO •
                                    </textPath>
                                </text>
                            </svg>
                        </motion.div>
                        {/* Inner Dot */}
                        <div className="w-2 h-2 bg-[#C5A065] rounded-full" />
                    </div>
                </div>

            </div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[400px] lg:min-h-[500px]">

                    {/* Left Column Spacer (Image is behind) */}
                    <div className="hidden lg:block h-full" />

                    {/* Right Column: Content */}
                    <div className="space-y-6 lg:pl-10 text-white mt-[350px] lg:mt-0"> {/* Margin top on mobile to clear image */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >




                            <h3 className="text-4xl md:text-5xl font-black text-[#E8E8E8] mb-6 tracking-tighter uppercase relative lg:-top-32">
                                {data.title || "About Me"}
                            </h3>

                            <p className="text-gray-400 leading-relaxed text-base md:text-lg max-w-lg mb-8 font-light">
                                {data.content || data.description}
                            </p>




                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
