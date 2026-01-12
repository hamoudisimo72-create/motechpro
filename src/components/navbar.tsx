"use client"

import * as React from "react"
import Link from "next/link"
import { ModeToggle } from "@/components/mode-toggle"
import { motion } from "framer-motion"
import Image from "next/image"

export function Navbar({ appName = "MoTechPro", logo }: { appName?: string, logo?: string }) {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <motion.header
            className="fixed top-0 z-50 w-full backdrop-blur-md bg-black/5 border-b border-white/10 transition-all duration-300"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
                <Link href="/" className="flex items-center gap-3">
                    {logo ? (
                        <div className="h-48 w-64 relative flex items-center -my-14 -ml-6">
                            <Image
                                src={logo}
                                alt={appName}
                                fill
                                className="object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
                                unoptimized
                                priority
                            />
                        </div>
                    ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/20 text-sm">M</div>
                    )}
                    {!logo && <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${isScrolled ? "from-blue-600 to-purple-600" : "from-white to-gray-200"}`}>{appName}</span>}
                </Link>

                <nav className="hidden items-center gap-6 md:flex">
                    <NavLink href="/" isScrolled={isScrolled}>Home</NavLink>
                    <NavLink href="#about" isScrolled={isScrolled}>About</NavLink>
                    <NavLink href="#services" isScrolled={isScrolled}>Services</NavLink>
                    <NavLink href="#portfolio" isScrolled={isScrolled}>Portfolio</NavLink>
                    <NavLink href="#contact" isScrolled={isScrolled}>Contact</NavLink>
                </nav>

                <div className="flex items-center gap-4">
                    <ModeToggle />
                </div>
            </div>
        </motion.header>
    )
}

function NavLink({ href, children, isScrolled }: { href: string; children: React.ReactNode, isScrolled: boolean }) {
    return (
        <Link
            href={href}
            className={`text-sm font-medium transition-colors ${isScrolled ? "text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" : "text-gray-300 hover:text-white"}`}
        >
            {children}
        </Link>
    )
}
