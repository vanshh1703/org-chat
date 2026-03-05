import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cpu,
    X,
    Sparkles,
    MessageSquare,
    Search,
    ArrowRight,
    Brain,
    Globe,
    Zap,
    History
} from 'lucide-react';

const AIAssistantPanel = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { role: 'ai', content: 'Neural Assistant Active. How can I assist your organization today?' }
    ]);
    const [isThinking, setIsThinking] = useState(false);

    const askAssistant = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        const userMsg = { role: 'user', content: query };
        setChatHistory(prev => [...prev, userMsg]);
        setQuery('');
        setIsThinking(true);

        try {
            // General AI Assistant query logic
            const res = await axios.post('http://localhost:5000/api/messages/ai-chat', {
                action: 'ask',
                question: query,
                history: [] // Simplified for panel
            }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });

            setChatHistory(prev => [...prev, { role: 'ai', content: res.data.answer || "I couldn't generate a response." }]);
        } catch (err) {
            setChatHistory(prev => [...prev, { role: 'ai', content: 'Neural connection failed. Please check network.' }]);
        } finally {
            setIsThinking(false);
        }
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
                        initial={{ x: 600 }}
                        animate={{ x: 0 }}
                        exit={{ x: 600 }}
                        className="fixed top-0 right-0 h-screen w-[480px] bg-slate-900 border-l border-white/5 z-[101] shadow-[-20px_0_100px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden"
                    >
                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                            <div className="absolute top-[-20%] right-[-20%] w-[100%] h-[100%] bg-blue-600/30 blur-[200px] rounded-full"></div>
                        </div>

                        <header className="p-10 border-b border-white/5 flex justify-between items-center relative z-10 bg-slate-900/40 backdrop-blur-xl">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20 border border-white/10">
                                    <Cpu size={28} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-white italic">AI <span className="text-blue-500 underline decoration-white/10 underline-offset-8">Assistant</span></h3>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Sync Optimized</p>
                                    </div>
                                </div>
                            </div>
                            <button onClick={onClose} className="p-4 bg-slate-800 hover:bg-slate-700/50 rounded-2xl text-slate-400 hover:text-white transition-all border border-transparent hover:border-white/10 group">
                                <X size={24} className="group-hover:rotate-90 transition-transform" />
                            </button>
                        </header>

                        <div className="flex-1 overflow-y-auto p-8 space-y-8 relative z-10 custom-scrollbar scroll-smooth">
                            {chatHistory.map((msg, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={i}
                                    className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}
                                >
                                    {msg.role === 'ai' && (
                                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-blue-500 mr-4 border border-white/5 flex-shrink-0">
                                            <Sparkles size={18} />
                                        </div>
                                    )}
                                    <div className={`
                                        max-w-[80%] p-6 rounded-[2rem] text-sm leading-relaxed font-bold
                                        ${msg.role === 'ai'
                                            ? 'bg-slate-800/40 text-slate-200 border border-white/5 rounded-tl-none italic'
                                            : 'bg-blue-600 text-white shadow-xl shadow-blue-500/10 rounded-tr-none'}
                                    `}>
                                        {msg.content}
                                    </div>
                                    {msg.role === 'user' && (
                                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white ml-4 border border-white/10 flex-shrink-0 shadow-lg shadow-blue-500/20">
                                            <Search size={18} />
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                            {isThinking && (
                                <div className="flex items-center gap-4 text-xs font-black text-blue-400 uppercase tracking-widest animate-pulse">
                                    <History size={14} className="animate-spin-slow" />
                                    Synthesizing response...
                                </div>
                            )}
                        </div>

                        <footer className="p-10 border-t border-white/5 bg-slate-900/60 backdrop-blur-xl relative z-20">
                            <form onSubmit={askAssistant} className="relative group/input">
                                <div className="absolute inset-0 bg-blue-600/5 blur-2xl opacity-0 group-focus-within/input:opacity-100 transition-opacity"></div>
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Query organization history, docs, or tasks..."
                                    className="w-full bg-slate-800/50 border-2 border-slate-700/50 rounded-[2rem] py-6 pl-10 pr-24 outline-none focus:border-blue-500/50 focus:bg-slate-800 transition-all font-bold text-sm"
                                />
                                <button
                                    type="submit"
                                    disabled={isThinking}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-16 h-12 bg-blue-600 hover:bg-blue-500 rounded-2xl flex items-center justify-center text-white transition-all shadow-lg shadow-blue-500/20 active:scale-95 disabled:grayscale"
                                >
                                    <ArrowRight size={20} />
                                </button>
                            </form>
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <PanelQuickAction icon={<Brain size={16} />} label="Summary" />
                                <PanelQuickAction icon={<Globe size={16} />} label="Search Docs" />
                            </div>
                        </footer>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

const PanelQuickAction = ({ icon, label }) => (
    <button className="flex items-center justify-center gap-2 p-4 bg-slate-800/40 hover:bg-slate-700/50 rounded-2xl border border-white/5 text-[10px] font-black text-slate-400 hover:text-blue-400 uppercase tracking-widest transition-all group">
        <span className="group-hover:scale-110 transition-transform">{icon}</span>
        {label}
    </button>
);

export default AIAssistantPanel;
