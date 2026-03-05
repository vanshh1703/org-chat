import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';
import Analytics from './pages/Analytics';
import TaskBoard from './pages/TaskBoard';
import Landing from './pages/Landing';
import KnowledgeBase from './pages/KnowledgeBase';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
              <Route path="/activities" element={<Layout><Chat /></Layout>} />
              <Route path="/knowledge" element={<Layout><KnowledgeBase /></Layout>} />
              <Route path="/tasks" element={<Layout><TaskBoard /></Layout>} />
              <Route path="/analytics" element={<Layout><Analytics /></Layout>} />
              <Route path="/profile" element={<Layout><Profile /></Layout>} />
              <Route path="/admin" element={<Layout><AdminPanel /></Layout>} />
              <Route path="/settings" element={<Layout><div className="text-white p-10 font-black"><h2 className="text-4xl italic">Neural <span className="text-blue-500 underline decoration-white/20 underline-offset-8">Settings</span></h2><p className="mt-8 text-slate-500 font-bold uppercase tracking-widest text-xs">Configuration Node Active</p></div></Layout>} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
