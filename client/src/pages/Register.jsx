import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import { Film, Mail, Lock, User, ArrowRight } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

const Register = () => {
    const navigate = useNavigate();
    const { login } = useAuthStore();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.post('/users/', formData);
            if (data.success) {
                login(data.user, data.token);
                toast.success('Account created! Welcome aboard.', {
                    icon: '🚀',
                    style: { borderRadius: '15px', background: '#333', color: '#fff' }
                });
                setTimeout(() => navigate('/'), 1000);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed. Try a different email.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
            
            <Toaster position="top-center" />
            
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[500px] z-10"
            >
                <div className="text-center mb-10">
                    <div className="inline-flex p-4 bg-purple-600 rounded-[2rem] shadow-[0_0_40px_rgba(147,51,234,0.4)] mb-6">
                        <Film className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2">JOIN THE CLUB</h1>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Start your premium cinematic experience today</p>
                </div>

                <div className="glass p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-600/50 focus:border-purple-600 transition-all font-medium"
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    placeholder="john@example.com"
                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-600/50 focus:border-purple-600 transition-all font-medium"
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-600/50 focus:border-purple-600 transition-all font-medium"
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                />
                            </div>
                            <p className="mt-2 ml-1 text-[10px] text-gray-600 font-bold uppercase tracking-wider">Must be at least 6 characters</p>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white py-4 rounded-2xl font-black text-lg transition-all shadow-[0_10px_30px_rgba(147,51,234,0.3)] flex items-center justify-center gap-2 group"
                        >
                            {loading ? 'CREATING ACCOUNT...' : (
                                <>
                                    GET STARTED <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-white/5 text-center">
                        <p className="text-gray-500 font-bold text-sm">
                            ALREADY HAVE AN ACCOUNT?{' '}
                            <Link to="/login" className="text-purple-500 hover:text-purple-400 ml-1 transition-colors underline underline-offset-4 decoration-2">
                                SIGN IN
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
