import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Calendar, ShieldCheck } from 'lucide-react';

const Profile = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="max-w-4xl mx-auto py-12">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-[3rem] p-12 backdrop-blur-md relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600"></div>

                <div className="flex flex-col md:flex-row items-center gap-12 relative">
                    <div className="relative group">
                        <div className="w-48 h-48 rounded-[2.5rem] bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center text-6xl font-black text-blue-400 border border-slate-600/50 shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3 ring-8 ring-slate-900/50">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center border-4 border-slate-800 shadow-lg text-white">
                            <ShieldCheck size={24} />
                        </div>
                    </div>

                    <div className="flex-1 space-y-6 text-center md:text-left">
                        <div>
                            <h2 className="text-5xl font-black text-white mb-2 leading-tight">{user?.username}</h2>
                            <span className="px-4 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-black uppercase tracking-widest leading-none block w-fit mx-auto md:mx-0">Verified Member</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                            <div className="flex items-center gap-4 bg-slate-900/40 p-5 rounded-3xl border border-slate-800 hover:border-slate-700 transition-colors group/item">
                                <div className="p-3 bg-slate-800 rounded-2xl text-slate-400 group-hover/item:text-blue-400 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Address</p>
                                    <p className="text-white font-bold">{user?.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 bg-slate-900/40 p-5 rounded-3xl border border-slate-800 hover:border-slate-700 transition-colors group/item">
                                <div className="p-3 bg-slate-800 rounded-2xl text-slate-400 group-hover/item:text-emerald-400 transition-colors">
                                    <Calendar size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Joined On</p>
                                    <p className="text-white font-bold">{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-slate-700/50">
                    <div className="text-center p-6 bg-slate-900/30 rounded-3xl border border-slate-800">
                        <p className="text-4xl font-black text-white mb-1">12</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Projects Created</p>
                    </div>
                    <div className="text-center p-6 bg-slate-900/30 rounded-3xl border border-slate-800">
                        <p className="text-4xl font-black text-blue-500 mb-1">2.4k</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Messages Sent</p>
                    </div>
                    <div className="text-center p-6 bg-slate-900/30 rounded-3xl border border-slate-800">
                        <p className="text-4xl font-black text-emerald-500 mb-1">98%</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Efficiency Rate</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
