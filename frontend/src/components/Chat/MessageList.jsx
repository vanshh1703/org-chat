import React, { useEffect, useRef, useContext } from 'react';
import { format } from 'date-fns';
import { AuthContext } from '../../context/AuthContext';
import { SocketContext } from '../../context/SocketContext';
import { motion, AnimatePresence } from 'framer-motion';
import { File as FileIcon, ExternalLink, AlertTriangle } from 'lucide-react';

const MessageList = ({ messages, currentChatUserId }) => {
    const { user } = useContext(AuthContext);
    const { typingUsers } = useContext(SocketContext);
    const scrollRef = useRef();

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, typingUsers]);

    const isTyping = typingUsers[currentChatUserId];

    return (
        <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-10 py-10 space-y-6 bg-slate-900/40 relative"
            style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 0.4) 0%, transparent 100%)' }}
        >
            <AnimatePresence mode="popLayout" initial={false}>
                {messages.map((msg, index) => {
                    const isMe = msg.sender_id === user.id;
                    const showTime = index === 0 ||
                        new Date(msg.created_at).getTime() - new Date(messages[index - 1].created_at).getTime() > 300000;

                    return (
                        <div key={msg.id || index} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                            {showTime && (
                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 mx-auto p-2 bg-slate-800/20 rounded-lg">
                                    {format(new Date(msg.created_at), 'h:mm aa · MMM d')}
                                </div>
                            )}
                            <motion.div
                                initial={{ opacity: 0, x: isMe ? 20 : -20, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                className={`group relative max-w-[70%] px-6 py-4 rounded-[1.8rem] shadow-xl ${isMe
                                    ? 'bg-gradient-to-tr from-blue-700 to-blue-500 text-white rounded-br-md border-b-2 border-r-2 border-blue-400/20'
                                    : 'bg-slate-800 text-slate-200 rounded-bl-md border-b-2 border-l-2 border-slate-700/50'
                                    } ${msg.is_flagged ? 'ring-2 ring-red-500/50' : ''}`}
                            >
                                {msg.is_flagged && (
                                    <div className="flex items-center gap-2 mb-2 text-[10px] font-black uppercase text-red-500 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20 w-fit">
                                        <AlertTriangle size={12} />
                                        <span>Potentially Inappropriate</span>
                                    </div>
                                )}

                                {msg.file_url && (
                                    <div className="mb-3 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40">
                                        {msg.file_type?.startsWith('image/') ? (
                                            <img src={`http://localhost:5000${msg.file_url}`} alt="sent" className="w-full max-h-60 object-cover hover:scale-105 transition-transform" />
                                        ) : (
                                            <a
                                                href={`http://localhost:5000${msg.file_url}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-4 p-4 hover:bg-slate-900/80 transition-all text-blue-400"
                                            >
                                                <div className="p-3 bg-blue-600/10 rounded-xl">
                                                    <FileIcon size={20} />
                                                </div>
                                                <div className="flex-1 truncate">
                                                    <p className="text-xs truncate text-white font-bold">{msg.file_name}</p>
                                                    <p className="text-[10px] opacity-50 uppercase tracking-widest">{msg.file_type?.split('/')?.[1]}</p>
                                                </div>
                                                <ExternalLink size={14} className="opacity-40" />
                                            </a>
                                        )}
                                    </div>
                                )}

                                <p className={`text-sm font-semibold leading-relaxed tracking-wide text-pretty ${msg.is_flagged ? 'blur-[4px] select-none' : ''}`}>
                                    {msg.message_content}
                                </p>
                                <div className={`absolute -bottom-1 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap px-2 pb-5 ${isMe ? 'right-0 text-blue-300' : 'left-0 text-slate-500'
                                    }`}>
                                    {format(new Date(msg.created_at), 'HH:mm')}
                                </div>
                            </motion.div>
                        </div>
                    );
                })}

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center gap-3 bg-slate-800/40 p-3 rounded-2xl w-fit border border-slate-700/20"
                    >
                        <div className="flex gap-1.5 px-1">
                            <span className="w-1.5 h-1.5 bg-blue-500/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                            <span className="w-1.5 h-1.5 bg-blue-500/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                            <span className="w-1.5 h-1.5 bg-blue-500/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                        </div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Typing...</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-30 select-none">
                    <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 ring-4 ring-slate-800/50">
                        <svg className="w-10 h-10 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </div>
                    <p className="text-xl font-black text-white mb-2">Start the conversation</p>
                    <p className="text-sm font-bold text-slate-400">Say hello to get things moving!</p>
                </div>
            )}
        </div>
    );
};

export default MessageList;
