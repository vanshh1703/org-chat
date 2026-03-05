import React, { useState, useEffect, useContext, useRef } from 'react';
import { Send, Sparkles, Smile, Plus, Search, HelpCircle, FileText, Paperclip, ClipboardList, Target } from 'lucide-react';
import { SocketContext } from '../../context/SocketContext';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const ChatInput = ({ onSendMessage, receiverId, onAIAction }) => {
    const [message, setMessage] = useState('');
    const { sendTypingStatus } = useContext(SocketContext);
    const [isAIOpen, setIsAIOpen] = useState(false);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef();

    useEffect(() => {
        if (message.length > 0) {
            sendTypingStatus(receiverId, true);
            const timeout = setTimeout(() => sendTypingStatus(receiverId, false), 3000);
            return () => clearTimeout(timeout);
        } else {
            sendTypingStatus(receiverId, false);
        }
    }, [message, receiverId]);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await axios.post('http://localhost:5000/api/files/upload', formData, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });

            // Send file as a message
            onSendMessage(`Shared a file: ${file.name}`, res.data);
        } catch (err) {
            alert('File upload failed');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim()) {
            onSendMessage(message);
            setMessage('');
            sendTypingStatus(receiverId, false);
        }
    };

    const aiActions = [
        { id: 'summarize', label: 'Summarize Chat', icon: FileText, color: 'text-blue-400' },
        { id: 'actions', label: 'Action Items', icon: ClipboardList, color: 'text-emerald-400' },
        { id: 'minutes', label: 'Meeting Minutes', icon: Target, color: 'text-purple-400' },
        { id: 'suggest', label: 'Suggested Replies', icon: Smile, color: 'text-teal-400' },
        { id: 'smart-search', label: 'Smart Search', icon: Search, color: 'text-amber-400' },
        { id: 'ask', label: 'Ask AI Bot', icon: HelpCircle, color: 'text-pink-400' }
    ];

    return (
        <div className="p-8 pt-0 relative z-30">
            <AnimatePresence>
                {isAIOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="absolute bottom-full left-8 mb-6 bg-slate-800 border-2 border-slate-700/50 rounded-[2.5rem] p-4 shadow-2xl flex flex-col gap-1 ring-8 ring-slate-900/50 backdrop-blur-xl"
                    >
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2 px-4 py-1">AI Assistant commands</p>
                        {aiActions.map((action) => (
                            <button
                                key={action.id}
                                onClick={() => { onAIAction(action.id); setIsAIOpen(false); }}
                                className="flex items-center gap-4 px-6 py-4 rounded-3xl hover:bg-slate-700/50 transition-all hover:scale-[1.02] text-left group"
                            >
                                <div className={`p-2.5 rounded-2xl bg-slate-900 border border-slate-700 ${action.color} group-hover:scale-110 transition-transform`}>
                                    <action.icon size={18} />
                                </div>
                                <span className="text-sm font-bold text-slate-200 group-hover:text-white">{action.label}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="flex gap-4 items-center bg-slate-800/80 border-2 border-slate-700/50 p-3 rounded-[2.2rem] shadow-xl ring-8 ring-slate-900/40 backdrop-blur-xl">
                <button
                    type="button"
                    onClick={() => setIsAIOpen(!isAIOpen)}
                    className={`p-4 rounded-2xl transition-all relative overflow-hidden group ${isAIOpen ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-900/80 text-blue-400 hover:bg-slate-700'}`}
                >
                    <Sparkles size={22} className={`${isAIOpen ? 'animate-pulse' : 'group-hover:rotate-12 transition-transform'}`} />
                </button>
                <input
                    type="file"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />
                <button
                    type="button"
                    onClick={() => fileInputRef.current.click()}
                    disabled={uploading}
                    className={`p-4 bg-slate-900/40 text-slate-500 hover:text-slate-200 transition-colors rounded-2xl ${uploading ? 'animate-pulse' : ''}`}
                >
                    <Paperclip size={22} />
                </button>
                <input
                    type="text"
                    disabled={!receiverId}
                    placeholder={receiverId ? "Type something secure..." : "Select a user to chat"}
                    className="flex-1 bg-transparent border-none outline-none text-white font-bold placeholder-slate-600 px-4 py-3 placeholder:font-bold"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button
                    type="submit"
                    disabled={!message.trim()}
                    className="p-5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:bg-slate-700 text-white rounded-[1.8rem] transition-all shadow-xl shadow-blue-500/30 active:scale-95 group font-bold"
                >
                    <div className="flex items-center gap-2">
                        <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                </button>
            </form>
        </div>
    );
};

export default ChatInput;
