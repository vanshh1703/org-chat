import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, Sparkles, Shield, Zap, Globe, Cpu } from 'lucide-react';

const Landing = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-hidden selection:bg-blue-500/30">
            {/* Background Glows */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[100%] sm:w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[100%] sm:w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse delay-700"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 px-6 sm:px-10 py-6 sm:py-8 flex justify-between items-center max-w-7xl mx-auto">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <MessageSquare className="text-white w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <span className="text-xl sm:text-2xl font-black tracking-tighter">OrgChat <span className="text-blue-500">AI</span></span>
                </div>
                <div className="flex items-center gap-4 sm:gap-8">
                    <a href="#features" className="hidden sm:block text-sm font-bold text-slate-400 hover:text-white transition-colors">Features</a>
                    <Link to="/login" className="px-4 sm:px-8 py-2 sm:py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all backdrop-blur-md">Log In</Link>
                    <Link to="/register" className="px-4 sm:px-8 py-2 sm:py-3 bg-blue-600 hover:bg-blue-500 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-xl shadow-blue-500/20">Sign Up</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-10 sm:pt-20 pb-20 sm:pb-40">
                <div className="flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-6 sm:mb-10"
                    >
                        <Sparkles size={14} />
                        <span>Reinventing Communication for the AI Era</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl sm:text-7xl md:text-8xl font-black leading-tight mb-6 sm:mb-8"
                    >
                        The Neural Network for <br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent italic">Your Organization.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-base sm:text-xl text-slate-400 max-w-2xl mb-8 sm:mb-12 font-medium"
                    >
                        Secure, multi-tenant workspace with an integrated AI knowledge base,
                        intelligent task automation, and real-time conversation intelligence.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-6 sm:px-0"
                    >
                        <Link to="/register" className="px-10 py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl sm:rounded-3xl text-base sm:text-lg font-black transition-all shadow-2xl shadow-blue-500/40 flex items-center justify-center gap-3 group">
                            Launch Workspace
                            <Zap size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button className="px-10 py-5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-2xl sm:rounded-3xl text-base sm:text-lg font-black transition-all">
                            View Demo
                        </button>
                    </motion.div>
                </div>

                {/* Dashboard Preview */}
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 1 }}
                    className="mt-20 sm:mt-32 relative group"
                >
                    <div className="absolute inset-0 bg-blue-600/20 blur-[60px] sm:blur-[100px] rounded-[2rem] sm:rounded-[4rem] group-hover:bg-blue-500/30 transition-all duration-1000"></div>
                    <div className="bg-slate-900 border border-white/5 rounded-[2rem] sm:rounded-[3rem] p-2 sm:p-4 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden">
                        <div className="bg-slate-950 rounded-[1.5rem] sm:rounded-[2rem] aspect-video flex flex-col items-center justify-center border border-white/5 overflow-hidden relative">
                            {/* Decorative UI elements */}
                            <div className="absolute top-4 sm:top-8 left-4 sm:left-8 flex gap-1.5 sm:gap-2">
                                <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-red-500/50"></div>
                                <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-yellow-500/50"></div>
                                <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-green-500/50"></div>
                            </div>
                            <div className="w-full h-8 sm:h-12 border-b border-white/5 bg-white/5 mb-10 sm:mb-20 flex items-center px-16 sm:px-24">
                                <div className="w-48 sm:w-96 h-2 sm:h-4 bg-white/10 rounded-full"></div>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full px-10 sm:px-20">
                                <div className="h-32 sm:h-64 bg-white/5 rounded-2xl sm:rounded-3xl border border-white/5 animate-pulse"></div>
                                <div className="h-32 sm:h-64 bg-white/5 rounded-2xl sm:rounded-3xl border border-white/5 col-span-1 sm:col-span-2 relative">
                                    <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 h-6 sm:h-12 bg-blue-600/20 rounded-lg sm:rounded-2xl flex items-center px-2 sm:px-4">
                                        <Sparkles size={12} className="text-blue-500 mr-2" />
                                        <div className="w-20 sm:w-40 h-1 sm:h-2 bg-blue-500/40 rounded-full"></div>
                                    </div>
                                </div>
                                <div className="h-32 sm:h-64 bg-white/5 rounded-2xl sm:rounded-3xl border border-white/5 animate-pulse delay-500"></div>
                            </div>
                            <div className="mt-8 sm:mt-12 text-blue-500/40 font-black text-2xl sm:text-6xl opacity-10 uppercase tracking-[0.5rem] sm:tracking-[1rem]">Enterprise Grade</div>
                        </div>
                    </div>
                </motion.div>
            </main>

            {/* Features Grid */}
            <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-20 sm:py-40 border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
                    <FeatureCard
                        icon={<Globe className="text-blue-500" />}
                        title="Multi-Tenant Spaces"
                        description="Dedicated workspaces for every organization with strict data isolation and custom domains."
                    />
                    <FeatureCard
                        icon={<Cpu className="text-purple-500" />}
                        title="AI Knowledge Base"
                        description="Upload PDF, DOCX, and TXT files. AI indexes everything for instant semantic search and Q&A."
                    />
                    <FeatureCard
                        icon={<Shield className="text-emerald-500" />}
                        title="Conversation Memory"
                        description="AI remembers past decisions and context from conversations to provide smarter future assistance."
                    />
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div className="p-8 sm:p-10 bg-slate-900/50 border border-white/5 rounded-[2rem] sm:rounded-[2.5rem] hover:bg-slate-900 transition-all hover:border-blue-500/30 group">
        <div className="w-14 h-14 sm:w-16 h-16 bg-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 sm:mb-8 border border-white/5 group-hover:scale-110 transition-transform">
            {React.cloneElement(icon, { size: 28 })}
        </div>
        <h3 className="text-xl sm:text-2xl font-black mb-3 sm:mb-4">{title}</h3>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">{description}</p>
    </div>
);

export default Landing;
