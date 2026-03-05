import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText,
    Search,
    Upload,
    Trash,
    Sparkles,
    BookOpen,
    X,
    FolderSearch,
    BrainCircuit,
    Cpu
} from 'lucide-react';

const KnowledgeBase = () => {
    const [documents, setDocuments] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [aiResponse, setAiResponse] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/knowledge', {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setDocuments(res.data);
        } catch (err) { console.error(err); }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        setIsSearching(true);
        setAiResponse(null);
        try {
            const res = await axios.post('http://localhost:5000/api/knowledge/search', { query: searchQuery }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setAiResponse(res.data.answer);
        } catch (err) {
            setError('AI service failed to search knowledge base.');
        } finally {
            setIsSearching(false);
        }
    };

    const handleUploadSim = async () => {
        const title = window.prompt("Document Title:");
        const content = window.prompt("Paste document content:");
        if (!title || !content) return;

        setIsProcessing(true);
        try {
            await axios.post('http://localhost:5000/api/knowledge/process', {
                title,
                raw_content: content,
                type: 'txt'
            }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            fetchDocuments();
        } catch (err) {
            setError('Failed to process document.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-6 sm:py-10 px-4 sm:px-6">
            <header className="mb-10 sm:mb-16 flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-slate-800 pb-8 sm:pb-12 gap-8">
                <div>
                    <div className="flex items-center gap-2 sm:gap-3 mb-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <BookOpen className="text-white w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight italic">Knowledge <span className="text-blue-500">Nexus</span></h1>
                    </div>
                    <p className="text-sm sm:text-slate-400 font-bold max-w-lg leading-relaxed">The collective intelligence of your organization. Upload documents, meeting notes, and technical guides. AI will index and understand them for you.</p>
                </div>
                <button
                    onClick={handleUploadSim}
                    disabled={isProcessing}
                    className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl sm:rounded-[2rem] font-black transition-all shadow-2xl shadow-blue-500/30 flex items-center justify-center gap-3 sm:gap-4 active:scale-95 disabled:opacity-50"
                >
                    <Upload size={18} sm:size={20} />
                    <span className="text-sm sm:text-base">{isProcessing ? 'AI Processing...' : 'Upload Knowledge'}</span>
                </button>
            </header>

            {/* AI Search Bar */}
            <section className="mb-12 sm:mb-20">
                <form onSubmit={handleSearch} className="relative group flex flex-col sm:block">
                    <div className="absolute inset-0 bg-blue-600/10 blur-3xl opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"></div>
                    <Search className="absolute left-6 sm:left-8 top-12 sm:top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 sm:w-6 sm:h-6 group-focus-within:text-blue-500 transition-colors z-20" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Ask AI anything about your group's knowledge..."
                        className="w-full bg-slate-900/50 border-2 border-slate-800/80 rounded-2xl sm:rounded-[3rem] py-8 sm:py-8 pl-16 sm:pl-20 pr-6 sm:pr-32 outline-none focus:border-blue-500/50 transition-all font-bold text-base sm:text-xl backdrop-blur-md shadow-2xl mb-4 sm:mb-0"
                    />
                    <button
                        type="submit"
                        disabled={isSearching}
                        className="sm:absolute right-4 sm:top-1/2 sm:-translate-y-1/2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-[2rem] font-black text-xs sm:text-sm uppercase tracking-widest transition-all border border-slate-700/50 flex items-center justify-center gap-2"
                    >
                        {isSearching ? <Cpu className="animate-spin text-blue-500" size={16} sm:size={18} /> : <span>Execute Query</span>}
                    </button>
                </form>

                <AnimatePresence>
                    {aiResponse && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98, y: 20 }}
                            className="mt-8 sm:mt-10 p-6 sm:p-10 bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-blue-500/20 rounded-2xl sm:rounded-[3rem] shadow-2xl relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity hidden sm:block">
                                <BrainCircuit size={100} className="text-blue-500" />
                            </div>
                            <div className="flex justify-between items-start mb-6 sm:mb-8 relative z-10">
                                <div className="flex items-center gap-3 sm:gap-4">
                                    <div className="w-12 h-12 sm:w-14 h-14 bg-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20 border border-white/5">
                                        <Sparkles size={20} sm:size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl sm:text-2xl font-black text-white italic">AI Synthesis</h3>
                                        <p className="text-[8px] sm:text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Cross-referencing indexed documents</p>
                                    </div>
                                </div>
                                <button onClick={() => setAiResponse(null)} className="p-2 sm:p-3 bg-slate-800 hover:bg-slate-700 rounded-xl sm:rounded-2xl text-slate-400 group/close transition-all">
                                    <X size={18} sm:size={20} className="group-hover/close:rotate-90 transition-transform" />
                                </button>
                            </div>
                            <div className="bg-slate-950/50 p-6 sm:p-8 rounded-xl sm:rounded-[2rem] border border-white/5 relative z-10">
                                <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-medium italic">"{aiResponse}"</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* Knowledge Document Grid */}
            <section>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-10 gap-4">
                    <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-3 sm:gap-4">
                        <FolderSearch size={22} sm:size={24} className="text-blue-500" />
                        Indexed Assets
                    </h2>
                    <div className="px-5 py-2 bg-slate-800/30 rounded-full border border-slate-800 text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest">
                        Total {documents.length} objects
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {documents.map(doc => (
                        <div key={doc.id} className="p-6 sm:p-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl sm:rounded-[2.5rem] hover:bg-slate-900 hover:border-blue-500/30 transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="w-12 h-12 sm:w-14 h-14 bg-slate-800 rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 border border-slate-700/50 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-500">
                                <FileText size={18} sm:size={20} className="text-slate-400 group-hover:text-white" />
                            </div>
                            <h4 className="text-lg sm:text-xl font-black text-white mb-2 line-clamp-1">{doc.title}</h4>
                            <p className="text-slate-500 font-bold text-[10px] sm:text-xs uppercase tracking-widest mb-6">Type: {doc.doc_type}</p>
                            <div className="flex items-center justify-between">
                                <button className="text-xs sm:text-sm font-black text-blue-500 hover:text-white transition-colors underline decoration-blue-500/30 hover:decoration-white underline-offset-8">Read Full Asset</button>
                                <button className="p-2 text-slate-600 hover:text-red-500 transition-colors">
                                    <Trash size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {documents.length === 0 && (
                        <div className="grid-cols-1 sm:col-span-3 py-16 sm:py-20 bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-2xl sm:rounded-[3rem] text-center opacity-30">
                            <Cpu size={48} sm:size={64} className="mx-auto text-slate-700 mb-6" />
                            <p className="text-xl sm:text-2xl font-black">Memory Empty</p>
                            <p className="text-xs sm:text-sm font-bold mt-2 px-6">Upload your first organization document to begin AI indexing.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default KnowledgeBase;
