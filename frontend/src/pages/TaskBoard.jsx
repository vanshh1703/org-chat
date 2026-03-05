import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    MoreVertical,
    Calendar,
    User,
    CheckCircle,
    Circle,
    Clock,
    Filter
} from 'lucide-react';

const TaskBoard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error('Fetch tasks error:', err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (taskId, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/tasks/${taskId}/status`, { status: newStatus });
            fetchTasks();
        } catch (err) { alert('Update failed'); }
    };

    const columns = [
        { id: 'todo', title: 'To Do', color: 'bg-slate-700/50' },
        { id: 'doing', title: 'In Progress', color: 'bg-blue-600/10 border-blue-500/20' },
        { id: 'done', title: 'Completed', color: 'bg-emerald-600/10 border-emerald-500/20' }
    ];

    return (
        <div className="space-y-10">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black text-white">Task Board</h1>
                    <p className="text-slate-500 font-bold mt-2 uppercase tracking-widest text-xs">AI-assisted task management</p>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-3 px-6 py-3 bg-slate-800 border border-slate-700 rounded-2xl text-slate-400 font-bold hover:text-white transition-all">
                        <Filter size={18} />
                        <span>Filter</span>
                    </button>
                    <button className="flex items-center gap-3 px-6 py-3 bg-blue-600 rounded-2xl text-white font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20">
                        <Plus size={18} />
                        <span>New Task</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
                {columns.map(col => (
                    <div key={col.id} className={`flex flex-col gap-6 p-6 rounded-[2.5rem] border-2 ${col.id === 'todo' ? 'border-slate-800' : 'border-current opacity-100'} bg-slate-900/40 backdrop-blur-2xl min-h-[600px] shadow-2xl`}>
                        <div className="flex justify-between items-center px-2">
                            <div className="flex items-center gap-4">
                                <div className={`w-3 h-3 rounded-full ${col.id === 'todo' ? 'bg-slate-500' : col.id === 'doing' ? 'bg-blue-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                                <h2 className="text-lg font-black text-white">{col.title}</h2>
                                <span className="text-[10px] font-black px-2.5 py-1 bg-slate-800 rounded-lg text-slate-400">{tasks.filter(t => t.status === col.id).length}</span>
                            </div>
                            <MoreVertical size={18} className="text-slate-600" />
                        </div>

                        <div className="space-y-6">
                            <AnimatePresence>
                                {tasks.filter(t => t.status === col.id).map(task => (
                                    <TaskCard key={task.id} task={task} onStatusChange={updateStatus} />
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const TaskCard = ({ task, onStatusChange }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6 bg-slate-800/60 border border-slate-700/50 rounded-[1.8rem] group hover:border-blue-500/30 transition-all cursor-grab active:cursor-grabbing shadow-lg"
        >
            <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2">
                    {task.status === 'todo' && <Circle size={16} className="text-slate-500 mt-1" />}
                    {task.status === 'doing' && <Clock size={16} className="text-blue-500 mt-1" />}
                    {task.status === 'done' && <CheckCircle size={16} className="text-emerald-500 mt-1" />}
                    <h4 className="font-bold text-slate-100 leading-snug">{task.title}</h4>
                </div>
            </div>

            <p className="text-xs text-slate-400 font-bold mb-6 line-clamp-2 leading-relaxed">{task.description || 'No description provided.'}</p>

            <div className="flex justify-between items-center pt-4 border-t border-slate-700/30">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase">
                    <Calendar size={12} />
                    <span>{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No Due Date'}</span>
                </div>
                <div className="flex -space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full border-2 border-slate-800 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                        {task.assignee_name?.charAt(0) || <User size={12} />}
                    </div>
                </div>
            </div>

            {/* Quick Actions overlay on hover */}
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {task.status !== 'done' && (
                    <button
                        onClick={() => onStatusChange(task.id, task.status === 'todo' ? 'doing' : 'done')}
                        className="p-2 bg-blue-600 text-white rounded-lg shadow-xl"
                    >
                        <CheckCircle size={14} />
                    </button>
                )}
            </div>
        </motion.div>
    );
};

export default TaskBoard;
