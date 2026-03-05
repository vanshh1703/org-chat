import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bell, X, MessageSquare, AtSign, Calendar, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationCenter = ({ isOpen, onClose }) => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        if (isOpen) fetchNotifications();
    }, [isOpen]);

    const fetchNotifications = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/activities/notifications', {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setNotifications(res.data);
        } catch (err) { console.error(err); }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100]"
                    />
                    <motion.div
                        initial={{ x: 400 }}
                        animate={{ x: 0 }}
                        exit={{ x: 400 }}
                        className="fixed top-0 right-0 h-screen w-96 bg-slate-900 border-l border-slate-800 z-[101] shadow-2xl flex flex-col"
                    >
                        <header className="p-8 border-b border-slate-800 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-black text-white">Notifications</h3>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Updates and Mentions</p>
                            </div>
                            <button onClick={onClose} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-slate-400 hover:text-white transition-all">
                                <X size={20} />
                            </button>
                        </header>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                            {notifications.length > 0 ? (
                                notifications.map(n => (
                                    <div key={n.id} className="p-5 bg-slate-800/40 border border-slate-700/50 rounded-3xl hover:border-blue-500/30 transition-all group">
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                                {n.type === 'mention' ? <AtSign size={18} /> : <MessageSquare size={18} />}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-bold text-slate-200 leading-snug">{n.content}</p>
                                                <p className="text-[10px] font-black text-slate-500 mt-2 uppercase">{new Date(n.created_at).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center h-64 opacity-20">
                                    <Bell size={48} className="mb-4" />
                                    <p className="font-bold">No notifications yet</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default NotificationCenter;
