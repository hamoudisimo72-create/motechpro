"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter, Instagram, Share2, Loader2, CheckCircle, AlertCircle } from "lucide-react";

export function ContactSection({ data }: { data: any }) {
    if (!data) return null;

    return (
        <section id="contact" className="relative py-16 px-4 overflow-hidden bg-gray-50 dark:bg-black">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="container mx-auto max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl text-[#0A0F1C] dark:text-gray-100 md:text-5xl font-extrabold mb-4">{data.contact?.title || "Let's Work Together"}</h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        {data.contact?.cta || "Ready to start your next project? Let's build something amazing together with confidence, security, and innovation."}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                    {/* Left Column: Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-2xl font-bold mb-4 text-[#0A0F1C] dark:text-white">Get In Touch</h3>
                        <p className="text-gray-500 mb-8 leading-relaxed">
                            {data.contact?.description || "I'm always excited to work on new projects and help bring your digital vision to life."}
                        </p>

                        <div className="space-y-6">
                            <ContactItem
                                icon={<Mail className="h-6 w-6 text-blue-600" />}
                                title="Email"
                                detail={data.contact?.email}
                                bgClass="bg-blue-100 dark:bg-blue-900/30"
                            />
                            <ContactItem
                                icon={<Phone className="h-6 w-6 text-green-600" />}
                                title="Phone"
                                detail={data.contact?.phone}
                                bgClass="bg-green-100 dark:bg-green-900/30"
                            />
                            <ContactItem
                                icon={<MapPin className="h-6 w-6 text-purple-600" />}
                                title="Location"
                                detail="Available Worldwide"
                                bgClass="bg-purple-100 dark:bg-purple-900/30"
                            />
                        </div>

                        <div className="mt-12">
                            <h4 className="font-bold text-lg mb-4 text-[#0A0F1C] dark:text-white">Follow Me</h4>
                            <div className="flex gap-4">
                                {data.socialMedia?.map((social: any, index: number) => {
                                    // Dynamic icon mapping could be improved, but for now we fallback or basic mapping
                                    // In a real scenario, we might want a map of string -> Component
                                    // For simplicity, we can reuse the Lucide import if matching name, or default
                                    const IconComponent =
                                        social.icon === 'Github' ? Github :
                                            social.icon === 'Linkedin' ? Linkedin :
                                                social.icon === 'Twitter' ? Twitter :
                                                    social.icon === 'Instagram' ? Instagram :
                                                        Share2; // Fallback

                                    return (
                                        <a key={index} href={social.url} target="_blank" rel="noopener noreferrer">
                                            <SocialIcon Icon={IconComponent} />
                                        </a>
                                    )
                                })}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Form */}
                    <ContactForm />
                </div>
            </div>
        </section>
    );
}

function ContactItem({ icon, title, detail, bgClass }: { icon: any, title: string, detail: string, bgClass: string }) {
    return (
        <div className="flex items-start gap-4 p-2 rounded-xl hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors">
            <div className={`p - 3 rounded - lg ${bgClass} `}>
                {icon}
            </div>
            <div>
                <h4 className="font-bold text-[#0A0F1C] dark:text-white">{title}</h4>
                <p className="text-gray-500 font-medium">{detail}</p>
            </div>
        </div>
    )
}


// ... existing code ...

function ContactForm() {
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", subject: "", message: "" });
                // Reset success message after 3 seconds
                setTimeout(() => setStatus("idle"), 3000);
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white dark:bg-gray-900/50 p-4 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Full Name *</label>
                        <input
                            required
                            type="text"
                            placeholder="Your full name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address *</label>
                        <input
                            required
                            type="email"
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Subject</label>
                    <input
                        type="text"
                        placeholder="Project subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Message * (Max 500 characters)</label>
                    <textarea
                        required
                        placeholder="Tell me about your project..."
                        rows={4}
                        maxLength={500}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                    ></textarea>
                    <div className="text-right text-xs text-gray-400">{formData.message.length}/500</div>
                </div>

                <button
                    disabled={status === "submitting"}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {status === "submitting" ? <Loader2 className="animate-spin h-5 w-5" /> : null}
                    {status === "idle" && "Send Message"}
                    {status === "submitting" && "Sending..."}
                    {status === "success" && <><CheckCircle className="h-5 w-5" /> Sent Successfully</>}
                    {status === "error" && <><AlertCircle className="h-5 w-5" /> Failed to Send</>}
                </button>
            </form>
        </motion.div>
    );
}

function SocialIcon({ Icon }: { Icon: any }) {
    return (
        <div className="h-10 w-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center cursor-pointer hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-600 dark:hover:text-white border border-transparent dark:border-gray-700 hover:border-blue-200 transition-all">
            <Icon className="h-5 w-5" />
        </div>
    )
}


