import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import { Link, Navigate } from 'react-router-dom';
import { Ticket, Film, Calendar, ArrowRight, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
    const { user, isAuthenticated } = useAuthStore();

    const { data: bookings, isLoading } = useQuery({
        queryKey: ['my-bookings'],
        queryFn: async () => {
            const { data } = await api.get('/bookings');
            return data.data;
        },
        enabled: isAuthenticated
    });

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Profile Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass border border-white/5 rounded-[3rem] p-10 mb-12 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                    
                    <div className="relative">
                        <div className="w-28 h-28 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-[2.5rem] flex items-center justify-center text-4xl font-black shadow-[0_20px_40px_rgba(147,51,234,0.4)] rotate-3">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-[#1a1a1a] flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                        </div>
                    </div>
                    
                    <div className="text-center md:text-left">
                        <p className="text-[10px] font-black text-purple-400 uppercase tracking-[0.4em] mb-2">Member Since 2024</p>
                        <h1 className="text-4xl font-black tracking-tighter mb-2">{user?.name}</h1>
                        <p className="text-gray-500 font-bold flex items-center justify-center md:justify-start gap-2">
                            <UserIcon className="w-4 h-4" /> {user?.email}
                        </p>
                    </div>

                    <div className="md:ml-auto flex gap-4">
                        <div className="bg-white/5 p-6 rounded-3xl border border-white/5 text-center px-8">
                            <p className="text-2xl font-black leading-none mb-1">{bookings?.length || 0}</p>
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Bookings</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-3xl border border-white/5 text-center px-8">
                            <p className="text-2xl font-black leading-none mb-1">VIP</p>
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Status</p>
                        </div>
                    </div>
                </motion.div>

                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-8 bg-purple-600 rounded-full"></div>
                        <h2 className="text-2xl font-black tracking-tighter uppercase">My Ticket History</h2>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex flex-col items-center py-20">
                        <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                    </div>
                ) : bookings && bookings.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {bookings.map((booking, idx) => (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={booking._id}
                            >
                                <Link 
                                    to={`/ticket/${booking._id}`} 
                                    className="block glass border border-white/5 rounded-[2.5rem] p-8 hover:bg-white/5 hover:border-purple-500/30 transition-all duration-500 group relative overflow-hidden"
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="bg-purple-600/10 px-3 py-1 rounded-lg border border-purple-500/20">
                                            <p className="text-[10px] font-black text-purple-400 font-mono">#{booking._id.slice(-8).toUpperCase()}</p>
                                        </div>
                                        <div className="bg-green-500/10 text-green-500 text-[10px] font-black px-3 py-1 rounded-full border border-green-500/20">
                                            {booking.paymentStatus.toUpperCase()}
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-xl font-black text-white mb-4 group-hover:text-purple-400 transition-colors flex items-center justify-between">
                                        Movie Booking
                                        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                    </h3>
                                    
                                    <div className="flex items-center gap-6 text-gray-500 font-bold text-xs">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-purple-500" /> {new Date(booking.createdAt).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Ticket className="w-4 h-4 text-purple-500" /> {booking.seats.length} Seats
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Total Paid</p>
                                        <p className="text-2xl font-black text-white tracking-tighter">${booking.totalAmount.toFixed(2)}</p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="glass border border-white/5 rounded-[3rem] p-20 text-center">
                        <div className="inline-flex p-6 bg-white/5 rounded-full mb-8">
                            <Film className="w-12 h-12 text-gray-700" />
                        </div>
                        <h3 className="text-3xl font-black tracking-tighter mb-4">NO TICKETS YET</h3>
                        <p className="text-gray-500 font-medium mb-10 max-w-sm mx-auto">The spotlight is waiting for you. Grab your popcorn and book your first experience!</p>
                        <Link to="/" className="inline-flex items-center gap-3 bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-[0_10px_30px_rgba(147,51,234,0.3)]">
                            BROWSE MOVIES <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
