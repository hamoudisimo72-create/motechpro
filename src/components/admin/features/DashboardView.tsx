import { motion } from "framer-motion";
import { Briefcase, Code, MessageSquare, Trash2, TrendingUp, Users } from "lucide-react";

interface DashboardViewProps {
    stats: {
        projects: number;
        services: number;
        messages: number;
        archived: number;
    };
}

export function DashboardView({ stats }: DashboardViewProps) {
    return (
        <div className="space-y-8">
            <header>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Dashboard Overview</h2>
                <p className="text-gray-400 mt-2">Welcome back to your control center.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Projects"
                    value={stats.projects}
                    icon={Briefcase}
                    color="text-blue-400"
                    bg="bg-blue-500/10"
                    border="border-blue-500/20"
                />
                <StatCard
                    title="Active Services"
                    value={stats.services}
                    icon={Code}
                    color="text-purple-400"
                    bg="bg-purple-500/10"
                    border="border-purple-500/20"
                />
                <StatCard
                    title="Unread Messages"
                    value={stats.messages}
                    icon={MessageSquare}
                    color="text-emerald-400"
                    bg="bg-emerald-500/10"
                    border="border-emerald-500/20"
                />
                <StatCard
                    title="Archived Items"
                    value={stats.archived}
                    icon={Trash2}
                    color="text-rose-400"
                    bg="bg-rose-500/10"
                    border="border-rose-500/20"
                />
            </div>

            {/* Placeholder for future Charts or Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-lg text-white">Recent Activity</h3>
                        <TrendingUp className="h-5 w-5 text-gray-500" />
                    </div>
                    <div className="h-[200px] flex items-center justify-center border-2 border-dashed border-white/10 rounded-xl text-gray-500">
                        Activity Chart Coming Soon
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-lg text-white">Quick Actions</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="p-3 bg-white/5 rounded-lg flex items-center gap-3 text-sm text-gray-300">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            System Online
                        </div>
                        <div className="p-3 bg-white/5 rounded-lg flex items-center gap-3 text-sm text-gray-300">
                            <div className="h-2 w-2 rounded-full bg-blue-500" />
                            Database Connected
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon: Icon, color, bg, border }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-2xl border ${border} ${bg} relative overflow-hidden group hover:scale-[1.02] transition-transform`}
        >
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
                    <div className="text-3xl font-bold text-white">{value}</div>
                </div>
                <div className={`p-3 rounded-xl bg-white/5 ${color}`}>
                    <Icon className="h-6 w-6" />
                </div>
            </div>

            {/* Glossy Effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full -mr-8 -mt-8 pointer-events-none" />
        </motion.div>
    );
}
