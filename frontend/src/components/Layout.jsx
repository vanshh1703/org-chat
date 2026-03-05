import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
    LayoutDashboard,
    User,
    MessageSquare,
    Settings,
    LogOut,
    Search,
    ChevronRight,
    Shield,
    Trello,
    BarChart3,
    Bell,
    BookOpen,
    Sparkles,
    Menu,
    X
} from 'lucide-react';

import NotificationCenter from './NotificationCenter';
import AIAssistantPanel from './AIAssistantPanel';

const Layout = ({ children }) => {
    const { user, logout } = useContext(AuthContext);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Messages', path: '/activities', icon: MessageSquare },
        { name: 'Knowledge', path: '/knowledge', icon: BookOpen },
        { name: 'Tasks', path: '/tasks', icon: Trello },
        { name: 'Profile', path: '/profile', icon: User },
        { name: 'Settings', path: '/settings', icon: Settings },
    ];

    if (user?.role === 'admin' || user?.role === 'manager') {
        navItems.push({ name: 'Analytics', path: '/analytics', icon: BarChart3 });
    }

    if (user?.role === 'admin') {
        navItems.push({ name: 'Admin', path: '/admin', icon: Shield });
    }

    return (
        <div className="flex bg-slate-900 min-h-screen font-sans text-slate-200">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed inset-y-0 left-0 z-[70] w-72 bg-slate-900/50 backdrop-blur-xl border-r border-slate-800 flex flex-col transition-transform duration-300 transform
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                lg:static lg:inset-0
            `}>
                <div className="p-6">
                    <div className="flex items-center justify-between lg:justify-start gap-3 px-2 py-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                                <MessageSquare className="text-white w-6 h-6" />
                            </div>
                            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">OrgChat AI</h1>
                        </div>
                        <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-white">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsSidebarOpen(false)}
                            className={({ isActive }) => `
                                flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group
                                ${isActive
                                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.1)]'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent'}
                            `}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                                <span className="font-medium">{item.name}</span>
                            </div>
                            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <div className="bg-slate-800/50 rounded-2xl p-4 mb-4 flex items-center gap-3 border border-slate-700/50">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-blue-400 ring-2 ring-slate-800">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-semibold truncate text-white">{user?.username}</p>
                            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors font-medium border border-transparent"
                    >
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-h-screen overflow-x-hidden">
                {/* Top Navbar */}
                <header className="h-20 border-b border-slate-800/50 flex items-center justify-between px-4 md:px-8 bg-slate-900/80 backdrop-blur-md sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="relative group hidden sm:block w-64 md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-blue-400 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
                        <button
                            onClick={() => setIsAIPanelOpen(true)}
                            className="px-4 md:px-6 py-2 md:py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-[10px] md:text-sm font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                        >
                            <Sparkles size={16} />
                            <span className="hidden xs:inline">Neural Assist</span>
                            <span className="xs:hidden">Bot</span>
                        </button>
                        <button
                            onClick={() => setIsNotifOpen(true)}
                            className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-slate-700 transition-all relative group"
                        >
                            <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-slate-900 group-hover:scale-125 transition-transform"></div>
                            <Bell size={20} />
                        </button>
                    </div>

                    <NotificationCenter isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
                    <AIAssistantPanel isOpen={isAIPanelOpen} onClose={() => setIsAIPanelOpen(false)} />
                </header>

                <section className="p-4 md:p-8 max-w-7xl mx-auto">
                    {children}
                </section>
            </main>
        </div>
    );
};

export default Layout;
