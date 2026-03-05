import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, AlertTriangle, Shield, CheckCircle, XCircle, Trash2, Edit } from 'lucide-react';

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [flaggedMessages, setFlaggedMessages] = useState([]);
    const [activeTab, setActiveTab] = useState('users');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const config = {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            };
            if (activeTab === 'users') {
                const res = await axios.get('http://localhost:5000/api/admin/users', config);
                setUsers(res.data);
            } else {
                const res = await axios.get('http://localhost:5000/api/admin/flagged-messages', config);
                setFlaggedMessages(res.data);
            }
        } catch (err) {
            console.error('Fetch admin data error:', err);
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = async (user) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/users/${user.id}/status`, { is_active: !user.is_active }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            fetchData();
        } catch (err) { alert('Action failed'); }
    };

    const updateRole = async (userId, newRole) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/users/${userId}/role`, { role: newRole }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            fetchData();
        } catch (err) { alert('Action failed'); }
    };

    const handleClearFlag = async (msgId) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/messages/${msgId}/clear-flag`, {}, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            fetchData();
        } catch (err) { alert('Action failed'); }
    };

    const handleDeleteMessage = async (msgId) => {
        if (!window.confirm('Delete this offensive message?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/admin/messages/${msgId}`, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            fetchData();
        } catch (err) { alert('Action failed'); }
    };

    return (
        <div className="space-y-10 p-1">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black text-white">Admin Command Center</h1>
                    <p className="text-slate-500 font-bold mt-2 uppercase tracking-widest text-xs">Manage your organization's digital workspace</p>
                </div>
                <div className="flex bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700/50 backdrop-blur-xl">
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-3 ${activeTab === 'users' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Users size={18} />
                        <span>Users</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('moderation')}
                        className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-3 ${activeTab === 'moderation' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        <AlertTriangle size={18} />
                        <span>Moderation</span>
                    </button>
                </div>
            </header>

            <div className="bg-slate-800/30 border-2 border-slate-700/30 rounded-[3rem] overflow-hidden backdrop-blur-3xl shadow-2xl relative">
                <div className="p-10">
                    {activeTab === 'users' ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-700/50">
                                    <tr>
                                        <th className="px-6 py-4">User</th>
                                        <th className="px-6 py-4">Role</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700/30">
                                    {users.map(u => (
                                        <tr key={u.id} className="group hover:bg-slate-700/10 transition-colors">
                                            <td className="px-6 py-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-slate-800 rounded-2xl border border-slate-700 flex items-center justify-center font-black text-slate-300">
                                                        {u.username.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-white text-lg">{u.username}</p>
                                                        <p className="text-xs text-slate-500 font-bold">{u.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-8">
                                                <select
                                                    value={u.role}
                                                    onChange={(e) => updateRole(u.id, e.target.value)}
                                                    className="bg-slate-800 text-white border border-slate-700 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 ring-blue-500/20"
                                                >
                                                    <option value="employee">Employee</option>
                                                    <option value="manager">Manager</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                            </td>
                                            <td className="px-6 py-8">
                                                <div className={`flex items-center gap-2 px-3 py-1 rounded-full w-fit ${u.is_active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                                                    <div className={`w-2 h-2 rounded-full ${u.is_active ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`}></div>
                                                    <span className="text-[10px] font-black uppercase tracking-widest">{u.is_active ? 'Active' : 'Banned'}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-8 text-right">
                                                <button
                                                    onClick={() => toggleStatus(u)}
                                                    className={`px-6 py-3 rounded-[1.2rem] font-bold text-sm transition-all shadow-xl active:scale-95 ${u.is_active ? 'bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white' : 'bg-emerald-600/10 text-emerald-500 hover:bg-emerald-600 hover:text-white'}`}
                                                >
                                                    {u.is_active ? 'Deactivate' : 'Activate User'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {flaggedMessages.map(m => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    key={m.id}
                                    className="bg-slate-900/50 border-l-4 border-red-500 p-8 rounded-3xl relative overflow-hidden group shadow-xl"
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-4 mb-4">
                                                <span className="text-sm font-black text-white uppercase tracking-widest bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700">{m.sender_name}</span>
                                                <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest bg-red-500/10 px-4 py-1.5 rounded-full border border-red-500/20">Flag: {m.flag_reason}</span>
                                            </div>
                                            <p className="text-xl text-slate-200 font-bold leading-relaxed pr-20 italic">"{m.message_content}"</p>
                                        </div>
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => handleClearFlag(m.id)}
                                                className="p-5 bg-emerald-600/10 text-emerald-500 hover:bg-emerald-600 hover:text-white rounded-[1.5rem] transition-all shadow-lg active:scale-95"
                                                title="Safe Message"
                                            >
                                                <Shield size={24} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteMessage(m.id)}
                                                className="p-5 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white rounded-[1.5rem] transition-all shadow-lg active:scale-95"
                                                title="Delete Message"
                                            >
                                                <Trash2 size={24} />
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-600 mt-6 uppercase tracking-widest">{new Date(m.created_at).toLocaleString()}</p>
                                </motion.div>
                            ))}
                            {flaggedMessages.length === 0 && (
                                <div className="text-center py-20 opacity-20">
                                    <Shield size={100} className="mx-auto mb-6" />
                                    <p className="text-2xl font-black">All Clean. No flags currenty.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
