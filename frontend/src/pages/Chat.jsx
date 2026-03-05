import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { SocketContext } from '../context/SocketContext';
import UserList from '../components/Chat/UserList';
import MessageList from '../components/Chat/MessageList';
import ChatInput from '../components/Chat/ChatInput';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Sparkles, X, User, Hash, Info, ChevronLeft } from 'lucide-react';

const Chat = () => {
    const { user } = useContext(AuthContext);
    const { socket, onlineUsers } = useContext(SocketContext);
    const [activeTab, setActiveTab] = useState('direct');
    const [users, setUsers] = useState([]);
    const [channels, setChannels] = useState([]);
    const [selectedEntity, setSelectedEntity] = useState(null); // user or channel object
    const [messages, setMessages] = useState([]);
    const [showSidebar, setShowSidebar] = useState(true);
    const [isAIProcessing, setIsAIProcessing] = useState(false);
    const [aiResult, setAIResult] = useState(null);
    const [suggestions, setSuggestions] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        if (selectedEntity && window.innerWidth < 1024) {
            setShowSidebar(false);
        }
    }, [selectedEntity]);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const config = {
                    headers: { 'x-auth-token': localStorage.getItem('token') }
                };
                const [uRes, cRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/messages/users', config),
                    axios.get('http://localhost:5000/api/channels', config)
                ]);
                setUsers(uRes.data);
                setChannels(cRes.data);
            } catch (err) {
                console.error('Fetch data error:', err);
                setError('Failed to load contacts');
            }
        };
        fetchInitialData();
    }, []);

    useEffect(() => {
        if (socket) {
            const handleNewMessage = (message) => {
                const isRelevant = selectedEntity && (
                    (selectedEntity.type === 'direct' && (message.sender_id === selectedEntity.id || message.receiver_id === selectedEntity.id)) ||
                    (selectedEntity.type === 'channel' && message.channel_id === selectedEntity.id)
                );

                if (isRelevant) {
                    setMessages(prev => [...prev, message]);
                    if (message.sender_id !== user.id) {
                        fetchSuggestions([...messages, message]);
                    }
                }
            };

            socket.on('new_message', handleNewMessage);
            socket.on('message_sent', handleNewMessage);

            return () => {
                socket.off('new_message');
                socket.off('message_sent');
            };
        }
    }, [socket, selectedEntity, messages, user.id]);

    const handleSelectContact = async (entity, type) => {
        setSelectedEntity({ ...entity, type });
        setMessages([]);
        setAIResult(null);
        setSuggestions([]);

        try {
            const config = {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            };
            let url = `http://localhost:5000/api/messages/history/${entity.id}`;
            if (type === 'channel') {
                url = `http://localhost:5000/api/channels/${entity.id}/messages`;
                socket.emit('join_channel', entity.id);
            }
            const res = await axios.get(url, config);
            setMessages(res.data);
            if (res.data.length > 0) fetchSuggestions(res.data);
        } catch (err) {
            console.error('Fetch history error:', err);
        }
    };

    const fetchSuggestions = async (history) => {
        try {
            const res = await axios.post('http://localhost:5000/api/messages/ai-chat', {
                history: history.slice(-5),
                action: 'suggest'
            }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setSuggestions(res.data.suggestions || []);
        } catch (err) {
            console.error('AI Suggestions failed');
        }
    };

    const handleSendMessage = (content, fileData = null) => {
        if (socket && selectedEntity) {
            const payload = {
                message_content: content,
                ...fileData
            };
            if (selectedEntity.type === 'channel') {
                payload.channel_id = selectedEntity.id;
            } else {
                payload.receiver_id = selectedEntity.id;
            }
            socket.emit('send_message', payload);
        }
    };

    const handleAIAction = async (action) => {
        setIsAIProcessing(true);
        setAIResult(null);
        try {
            let question = null;
            if (action === 'ask') question = window.prompt("Ask AI a question about this conversation:");
            if (action === 'smart-search') question = window.prompt("Ask AI to find something (natural language):");

            if ((action === 'ask' || action === 'smart-search') && !question) {
                setIsAIProcessing(false);
                return;
            }

            const res = await axios.post('http://localhost:5000/api/messages/ai-chat', {
                history: messages.slice(-50),
                action,
                question
            }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });

            let displayData = res.data;
            if (action === 'actions') displayData = { type: 'Action Items', answer: res.data.action_items?.join('\n') || 'No action items found.' };
            if (action === 'minutes') displayData = { type: 'Minutes', answer: res.data.minutes };

            setAIResult({ type: action, ...displayData });
        } catch (err) {
            setError('AI service failed');
        } finally {
            setIsAIProcessing(false);
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] md:h-[calc(100vh-160px)] flex flex-col md:flex-row bg-slate-900 md:border-2 md:border-slate-800/40 md:rounded-[3rem] overflow-hidden md:shadow-2xl relative">
            <div className={`
                ${showSidebar ? 'flex' : 'hidden'} lg:flex 
                w-full lg:w-96 flex-col border-r border-slate-800/50 bg-slate-900/40 backdrop-blur-xl relative z-30
            `}>
                <UserList
                    users={users}
                    channels={channels}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    onSelectContact={handleSelectContact}
                    selectedId={selectedEntity?.id}
                    onlineUsers={onlineUsers}
                />
            </div>

            <div className={`
                flex-1 flex flex-col bg-slate-900/20 backdrop-blur-3xl 
                ${!showSidebar ? 'flex' : 'hidden lg:flex'}
            `}>
                {selectedEntity ? (
                    <>
                        <header className="h-20 sm:h-24 px-4 sm:px-10 flex items-center justify-between border-b border-slate-800/50 relative z-20 bg-slate-900/40 backdrop-blur-xl">
                            <div className="flex items-center gap-4 sm:gap-6">
                                <button
                                    onClick={() => setShowSidebar(true)}
                                    className="lg:hidden p-2 text-slate-400 hover:text-white"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <div className={`w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-tr ${selectedEntity.type === 'channel' ? 'from-purple-700 to-purple-500 shadow-purple-500/10' : 'from-blue-700 to-blue-500 shadow-blue-500/10'} rounded-2xl flex items-center justify-center font-black text-xl sm:text-2xl text-white shadow-xl border border-white/10`}>
                                    {selectedEntity.type === 'channel' ? <Hash size={18} sm:size={24} /> : selectedEntity.username.charAt(0).toUpperCase()}
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="text-lg sm:text-2xl font-black text-white leading-none mb-1 truncate">
                                        {selectedEntity.type === 'channel' ? `#${selectedEntity.name}` : selectedEntity.username}
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${selectedEntity.type === 'channel' ? 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'} animate-pulse`}></div>
                                        <p className={`text-[8px] sm:text-[10px] font-black uppercase tracking-widest ${selectedEntity.type === 'channel' ? 'text-purple-400' : 'text-emerald-400'}`}>
                                            {selectedEntity.type === 'channel' ? 'Public' : 'Secure'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-3">
                                <button className="p-3 sm:p-4 bg-slate-800/50 text-slate-400 hover:text-white rounded-xl sm:rounded-2xl transition-all border border-slate-700/50">
                                    <Info size={18} sm:size={20} />
                                </button>
                                <button className="p-3 sm:p-4 bg-slate-800/50 text-slate-400 hover:text-white rounded-xl sm:rounded-2xl transition-all border border-slate-700/50 group">
                                    <Sparkles size={18} sm:size={20} className="text-blue-500 group-hover:animate-spin-slow" />
                                </button>
                            </div>
                        </header>

                        <div className="flex-1 overflow-hidden flex flex-col relative">
                            <MessageList messages={messages} currentChatUserId={selectedEntity.id} />

                            {/* AI Suggestions */}
                            <AnimatePresence>
                                {suggestions.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 20 }}
                                        className="absolute bottom-28 sm:bottom-32 left-4 sm:left-8 right-4 sm:right-8 flex flex-wrap gap-2 z-40 bg-slate-900/60 p-3 sm:p-4 rounded-2xl sm:rounded-3xl backdrop-blur-xl border border-slate-700/30 max-h-32 overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex items-center gap-2 mr-4 text-[10px] sm:text-xs font-black text-blue-400 uppercase tracking-widest">
                                            <Sparkles size={12} sm:size={14} />
                                            <span>AI suggested</span>
                                        </div>
                                        {suggestions.map((s, i) => (
                                            <button
                                                key={i}
                                                onClick={() => handleSendMessage(s)}
                                                className="px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl border border-slate-700 transition-all active:scale-95"
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <ChatInput
                                onSendMessage={handleSendMessage}
                                receiverId={selectedEntity?.id}
                                onAIAction={handleAIAction}
                            />
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center space-y-8 sm:space-y-10 p-6 sm:p-10 select-none grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        <div className="w-32 h-32 sm:w-40 sm:h-40 bg-slate-800 rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl flex items-center justify-center rotate-6 border-b-8 border-r-8 border-slate-700 shadow-slate-950/50">
                            <MessageSquare size={48} sm:size={64} className="text-slate-600" />
                        </div>
                        <div className="text-center px-4">
                            <h2 className="text-2xl sm:text-4xl font-black text-white mb-3">Organization Nexus</h2>
                            <p className="text-sm sm:text-lg font-bold text-slate-500 max-w-sm mx-auto">Select a colleague or channel to broadcast your message.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Chat;
