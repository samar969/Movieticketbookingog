import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import { Link, Navigate } from 'react-router-dom';
import { Ticket, Film, Calendar, Clock } from 'lucide-react';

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
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Profile Header */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8 flex items-center gap-6">
                    <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center text-3xl font-bold shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">{user?.name}</h1>
                        <p className="text-gray-400">{user?.email}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-6">
                    <Ticket className="w-6 h-6 text-purple-500" />
                    <h2 className="text-xl font-bold">My Bookings</h2>
                </div>

                {isLoading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
                    </div>
                ) : bookings && bookings.length > 0 ? (
                    <div className="space-y-4">
                        {bookings.map(booking => (
                            <Link 
                                to={`/ticket/${booking._id}`} 
                                key={booking._id} 
                                className="block bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors group"
                            >
                                <div className="flex justify-between items-start flex-col sm:flex-row gap-4">
                                    <div>
                                        <p className="text-sm font-mono text-purple-400 mb-1">ID: {booking._id}</p>
                                        <p className="text-gray-300 font-medium text-lg flex items-center gap-2">
                                            <Film className="w-4 h-4 text-gray-400"/> Showtime Reference: {booking.showtimeId}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-gray-400">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4" /> Date Booked: {new Date(booking.createdAt).toLocaleDateString()}
                                            </div>
                                            <div className="flex justify-start gap-1 items-center">
                                                Seats: {booking.seats.length}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sm:text-right">
                                        <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-2">
                                            {booking.paymentStatus.toUpperCase()}
                                        </div>
                                        <p className="text-xl font-bold">${booking.totalAmount.toFixed(2)}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white/5 rounded-2xl p-12 text-center border border-white/10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
                            <Film className="w-8 h-8 text-gray-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">No bookings yet</h3>
                        <p className="text-gray-400 mb-6">Looks like you haven't bought any tickets. Grab some popcorn and find a great movie!</p>
                        <Link to="/" className="inline-flex justify-center py-2 px-6 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 transition-colors">
                            Browse Movies
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
