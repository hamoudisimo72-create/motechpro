import { Github, Linkedin, Twitter, Instagram, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Footer({ appName = "MoTechPro", data }: { appName?: string, data?: any }) {
    if (!data) return null;

    return (
        <footer className="bg-[#0A0F1C] text-gray-400 pt-12 pb-12 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Brand & Description */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            {data.branding?.logo ? (
                                <Link href="/" className="h-48 w-64 relative flex items-center -mt-20 -mb-20 -ml-2 group/footer-logo">
                                    <Image
                                        src={data.branding.logo}
                                        alt={appName}
                                        fill
                                        className="object-contain drop-shadow-md group-hover/footer-logo:scale-105 transition-transform duration-300"
                                        unoptimized
                                    />
                                </Link>
                            ) : (
                                <>
                                    <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">M</div>
                                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{appName}</span>
                                </>
                            )}
                        </div>
                        <p className="text-xs leading-relaxed max-w-xs">
                            {data.hero?.description || "Professional developer and designer creating unique digital solutions."}
                        </p>
                        <div className="flex gap-4">
                            {data.socialMedia?.map((social: any, index: number) => {
                                const IconComponent =
                                    social.icon === 'Github' ? Github :
                                        social.icon === 'Linkedin' ? Linkedin :
                                            social.icon === 'Twitter' ? Twitter :
                                                social.icon === 'Instagram' ? Instagram :
                                                    Share2; // Fallback
                                return (
                                    <a key={index} href={social.url} target="_blank" rel="noopener noreferrer">
                                        <FooterSocial Icon={IconComponent} />
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-base mb-2">Quick Links</h3>
                        <ul className="space-y-2 text-xs">
                            <li><a href="/" className="hover:text-blue-400 transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-blue-400 transition-colors">About</a></li>
                            <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
                            <li><a href="#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a></li>
                            <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-bold text-base mb-2">Services</h3>
                        <ul className="space-y-2 text-xs">
                            {data.services?.slice(0, 5).map((service: any, index: number) => (
                                <li key={index} className="hover:text-blue-400 transition-colors cursor-pointer">{service.title}</li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div className="mt-2 pt-2 border-t border-gray-800 flex flex-col md:flex-row justify-center gap-6 items-center text-[10px] uppercase tracking-wider">
                    <p>© {new Date().getFullYear()} {appName}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

function FooterSocial({ Icon }: { Icon: any }) {
    return (
        <div className="h-8 w-8 bg-gray-800/50 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer border border-gray-700">
            <Icon className="h-4 w-4" />
        </div>
    )
}
