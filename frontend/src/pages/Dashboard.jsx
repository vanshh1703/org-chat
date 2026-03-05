import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import {
    TrendingUp,
    Users,
    LayoutTemplate,
    Clock,
    CheckCircle2,
    Plus,
    Trash2,
    Edit3,
    MoreVertical,
    AlertCircle,
    MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', priority: 'medium', status: 'pending' });
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchActivities();
    }, []);

    const fetchActivities = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/activities');
            setActivities(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Fetch activities error:', err);
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`http://localhost:5000/api/activities/${editingId}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/activities', formData);
            }
            setIsModalOpen(false);
            setEditingId(null);
            setFormData({ title: '', description: '', priority: 'medium', status: 'pending' });
            fetchActivities();
        } catch (err) {
            setError(err.response?.data?.errors?.[0]?.msg || 'Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this activity?')) {
            try {
                await axios.delete(`http://localhost:5000/api/activities/${id}`);
                fetchActivities();
            } catch (err) {
                console.error('Delete error:', err);
            }
        }
    };

    const openEditModal = (activity) => {
        setEditingId(activity.id);
        setFormData({
            title: activity.title,
            description: activity.description || '',
            priority: activity.priority,
            status: activity.status
        });
        setIsModalOpen(true);
    };

    const StatsCard = ({ title, value, icon: Icon, color }) => (
        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-3xl hover:border-slate-600 transition-all group overflow-hidden relative">
            <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl opacity-10 rounded-full transition-all group-hover:scale-110 ${color}`}></div>
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${color.replace('bg-', 'bg-')}/10 border shadow-sm ring-4 ring-slate-800/50`}>
                    <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
                </div>
                <MoreVertical className="text-slate-600 cursor-pointer" size={18} />
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
            <h4 className="text-3xl font-bold text-white">{value}</h4>
        </div>
    );

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-black text-white leading-tight">Welcome, {user?.username}</h2>
                    <p className="text-slate-400 font-medium text-lg">Here's what's happening in your organization today.</p>
                </div>
                <button
                    onClick={() => { setEditingId(null); setIsModalOpen(true); }}
                    className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group"
                >
                    <div className="bg-blue-500 rounded-lg p-1 group-hover:rotate-90 transition-transform">
                        <Plus size={18} />
                    </div>
                    <span>New Activity</span>
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatsCard title="Total Activities" value={activities.length} icon={LayoutTemplate} color="bg-blue-500" />
                <StatsCard title="Pending tasks" value={activities.filter(a => a.status === 'pending').length} icon={Clock} color="bg-amber-500" />
                <StatsCard title="Completed" value={activities.filter(a => a.status === 'completed').length} icon={CheckCircle2} color="bg-emerald-500" />
                <StatsCard title="Peak Growth" value="+22%" icon={TrendingUp} color="bg-purple-500" />
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md">
                <div className="p-8 border-b border-slate-800/50 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">Recent Activities</h3>
                    <div className="flex gap-2">
                        <button className="px-5 py-2 rounded-xl text-sm font-semibold bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-colors">Export CSV</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-800/50 text-slate-500 text-sm font-semibold uppercase tracking-wider">
                                <th className="px-8 py-6">Activity Title</th>
                                <th className="px-8 py-6">Priority</th>
                                <th className="px-8 py-6">Status</th>
                                <th className="px-8 py-6">Created</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            <AnimatePresence>
                                {activities.map((activity, index) => (
                                    <motion.tr
                                        key={activity.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="group hover:bg-slate-800/20 transition-all duration-300"
                                    >
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 group-hover:text-blue-400 group-hover:border-blue-500/20 transition-all shadow-sm">
                                                    <MessageSquare size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold group-hover:text-blue-400 transition-colors">{activity.title}</p>
                                                    <p className="text-slate-500 text-sm font-medium">{activity.description || 'No description provided'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-4 py-1.5 rounded-full text-xs font-bold ring-1 ring-inset ${activity.priority === 'high' ? 'bg-red-500/10 text-red-500 ring-red-500/20' :
                                                activity.priority === 'medium' ? 'bg-amber-500/10 text-amber-500 ring-amber-500/20' :
                                                    'bg-blue-500/10 text-blue-500 ring-blue-500/20'
                                                }`}>
                                                {activity.priority.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${activity.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]'}`}></div>
                                                <span className="text-sm font-bold text-slate-300 capitalize">{activity.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-slate-500 text-sm font-medium whitespace-nowrap">
                                            {new Date(activity.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </td>
                                        <td className="px-8 py-6 text-right space-x-2">
                                            <button
                                                onClick={() => openEditModal(activity)}
                                                className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-all shadow-sm active:scale-90"
                                            >
                                                <Edit3 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(activity.id)}
                                                className="p-3 bg-slate-800 hover:bg-red-500/10 text-slate-500 hover:text-red-500 rounded-xl transition-all shadow-sm active:scale-90"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                            {activities.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center text-slate-500 font-medium">
                                        <AlertCircle className="mx-auto mb-4 w-12 h-12 opacity-20" />
                                        No activities found. Start by creating one!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-lg">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="bg-slate-800 rounded-[2.5rem] p-10 w-full max-w-xl border border-slate-700 shadow-2xl"
                    >
                        <h3 className="text-3xl font-black text-white mb-8">{editingId ? 'Edit Activity' : 'New Activity'}</h3>
                        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded mb-6 text-sm font-medium">{error}</div>}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-3 ml-1 uppercase tracking-wider">Activity Title</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-2xl p-4 text-white focus:border-blue-500 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
                                    value={formData.title}
                                    placeholder="Enter activity title"
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-3 ml-1 uppercase tracking-wider">Description</label>
                                <textarea
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-2xl p-4 text-white focus:border-blue-500 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
                                    rows="4"
                                    placeholder="Brief description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-400 mb-3 ml-1 uppercase tracking-wider">Priority</label>
                                    <select
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-2xl p-4 text-white focus:border-blue-500 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium appearance-none"
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-400 mb-3 ml-1 uppercase tracking-wider">Status</label>
                                    <select
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-2xl p-4 text-white focus:border-blue-500 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium appearance-none"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-4 mt-10">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-5 rounded-2xl transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                                >
                                    {editingId ? 'Save Changes' : 'Create Activity'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
