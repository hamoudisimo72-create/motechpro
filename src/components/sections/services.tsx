"use client";

import { motion } from "framer-motion";
import { getIcon } from "@/components/icon-map";

export function ServicesSection({ data }: { data: any[] }) {
    if (!data) return null;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                        My Services
                    </h2>
                    <div className="mx-auto mt-4 h-1 w-20 rounded bg-blue-600" />
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
                >
                    {data.map((service: any, index: number) => {
                        const Icon = getIcon(service.icon);
                        return (
                            <motion.div
                                key={index}
                                variants={item}
                                className="group rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800"
                            >
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-gray-700 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
                                    <Icon className="h-7 w-7" />
                                </div>
                                <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">{service.title}</h3>
                                <p className="leading-relaxed text-gray-600 dark:text-gray-400">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
