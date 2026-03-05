import React, { useState } from 'react';
import { Search, Users, Hash } from 'lucide-react';

const UserList = ({ users, channels, onSelectContact, selectedId, onlineUsers = [], activeTab, setActiveTab }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredUsers = users.filter(user =>
        user.username.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const filteredChannels = channels.filter(channel =>
        channel.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full bg-transparent w-full">
            <div className="p-6 pb-2">
                <div className="flex bg-slate-800/50 p-1 rounded-xl border border-slate-700/50 mb-6">
                    <button
                        onClick={() => setActiveTab('direct')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-xs transition-all ${activeTab === 'direct' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                    >
                        <Users size={14} />
                        <span>Direct</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('channel')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-xs transition-all ${activeTab === 'channel' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                    >
                        <Hash size={14} />
                        <span>Channels</span>
                    </button>
                </div>

                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-blue-400 transition-colors" />
                    <input
                        type="text"
                        placeholder={activeTab === 'direct' ? "Search contacts..." : "Search channels..."}
                        className="w-full bg-slate-800 border border-slate-700/50 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3 space-y-1 py-4">
                {activeTab === 'direct' ? (
                    filteredUsers.map(user => {
                        const isOnline = onlineUsers.includes(user.id);
                        const isSelected = selectedId === user.id;

                        return (
                            <button
                                key={user.id}
                                onClick={() => onSelectContact(user, 'direct')}
                                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group ${isSelected ? 'bg-blue-600' : 'hover:bg-slate-800/50'}`}
                            >
                                <div className="relative">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg border-2 shadow-sm ${isSelected ? 'bg-white/10 border-white/20 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}`}>
                                        {user.username.charAt(0).toUpperCase()}
                                    </div>
                                    {isOnline && (
                                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-[3px] shadow-sm ${isSelected ? 'bg-emerald-400 border-blue-600' : 'bg-emerald-400 border-slate-900'}`}></div>
                                    )}
                                </div>
                                <div className="flex-1 text-left">
                                    <p className={`font-bold transition-colors ${isSelected ? 'text-white' : 'text-slate-200 group-hover:text-blue-400'}`}>{user.username}</p>
                                    <p className={`text-xs truncate ${isSelected ? 'text-white/60' : 'text-slate-500'}`}>{isOnline ? 'Active now' : 'Offline'}</p>
                                </div>
                            </button>
                        );
                    })
                ) : (
                    filteredChannels.map(channel => {
                        const isSelected = selectedId === channel.id;
                        return (
                            <button
                                key={channel.id}
                                onClick={() => onSelectContact(channel, 'channel')}
                                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group ${isSelected ? 'bg-purple-600' : 'hover:bg-slate-800/50'}`}
                            >
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg border-2 shadow-sm ${isSelected ? 'bg-white/10 border-white/20 text-white' : 'bg-slate-800 border-slate-700 text-purple-400'}`}>
                                    <Hash size={20} />
                                </div>
                                <div className="flex-1 text-left">
                                    <p className={`font-bold transition-colors ${isSelected ? 'text-white' : 'text-slate-200 group-hover:text-purple-400'}`}>#{channel.name}</p>
                                    <p className={`text-xs truncate ${isSelected ? 'text-white/60' : 'text-slate-500'}`}>{channel.description || 'Public Channel'}</p>
                                </div>
                            </button>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default UserList;
