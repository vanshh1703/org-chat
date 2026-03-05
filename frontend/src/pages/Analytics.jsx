import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import {
    TrendingUp,
    MessageCircle,
    Users,
    Layers,
    Activity,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const AnalyticsDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/analytics/stats', {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setStats(res.data);
        } catch (err) {
            console.error('Fetch stats error:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading || !stats) return (
        <div className="flex items-center justify-center h-full">
            <div className="animate-spin text-blue-500"><Activity size={48} /></div>
        </div>
    );

    return (
        <div className="space-y-10 p-2">
            <header>
                <h1 className="text-4xl font-black text-white">Organization Analytics</h1>
                <p className="text-slate-500 font-bold mt-2 uppercase tracking-widest text-xs">Real-time engagement and growth metrics</p>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    label="Total Messages"
                    value={stats.total_messages}
                    icon={MessageCircle}
                    color="text-blue-500"
                    trend="+12%"
                />
                <StatCard
                    label="Active Users"
                    value={stats.user_dist.find(u => u.is_active)?.count || 0}
                    icon={Users}
                    color="text-emerald-500"
                    trend="+5%"
                />
                <StatCard
                    label="Public Channels"
                    value={stats.popular_channels.length}
                    icon={Layers}
                    color="text-amber-500"
                    trend="Stable"
                />
                <StatCard
                    label="Daily Avg"
                    value={Math.round(stats.total_messages / 30)}
                    icon={TrendingUp}
                    color="text-purple-500"
                    trend="-2%"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Daily Activity Chart */}
                <ChartSection title="Messaging Velocity (Last 7 Days)">
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats.daily_activity}>
                                <defs>
                                    <linearGradient id="lineColor" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickFormatter={(str) => new Date(str).toLocaleDateString()} />
                                <YAxis stroke="#94a3b8" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '12px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="count"
                                    stroke="#3b82f6"
                                    strokeWidth={4}
                                    dot={{ fill: '#3b82f6', r: 6 }}
                                    activeDot={{ r: 8, stroke: '#fff', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </ChartSection>

                {/* Popular Channels Bar */}
                <ChartSection title="Engagement by Channel">
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.popular_channels} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                                <XAxis type="number" stroke="#94a3b8" />
                                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} width={100} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '12px' }}
                                />
                                <Bar dataKey="msg_count" radius={[0, 10, 10, 0]}>
                                    {stats.popular_channels.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </ChartSection>
            </div>
        </div>
    );
};

const StatCard = ({ label, value, icon: Icon, color, trend }) => (
    <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-[2rem] backdrop-blur-xl group hover:border-blue-500/30 transition-all duration-500 shadow-xl">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-4 bg-slate-900 rounded-2xl border border-slate-700 ${color} group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
            </div>
            <div className={`flex items-center gap-1 text-[10px] font-black uppercase px-3 py-1 rounded-full ${trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                {trend.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {trend}
            </div>
        </div>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">{label}</h3>
        <p className="text-4xl font-black text-white">{value}</p>
    </div>
);

const ChartSection = ({ title, children }) => (
    <div className="bg-slate-800/20 border border-slate-700/30 p-10 rounded-[3rem] backdrop-blur-3xl shadow-2xl">
        <h4 className="text-xl font-black text-white mb-8 flex items-center gap-4">
            <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
            {title}
        </h4>
        {children}
    </div>
);

export default AnalyticsDashboard;
