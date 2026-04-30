import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Armchair, CreditCard, ChevronRight } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

const SeatSelection = () => {
    const { id } = useParams(); // showtimeId
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();
    
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [isBooking, setIsBooking] = useState(false);

    // Fetch Showtime details
    const { data: showtime, isLoading: showtimeLoading } = useQuery({
        queryKey: ['showtime', id],
        queryFn: async () => {
            const { data } = await api.get(`/showtimes/${id}`);
            return data.data;
        }
    });

    // Fetch already booked seats
    const { data: bookedSeats, isLoading: seatsLoading } = useQuery({
        queryKey: ['booked-seats', id],
        queryFn: async () => {
            const { data } = await api.get(`/bookings/showtime/${id}/seats`);
            return data.data; // array of { row, column }
        },
        refetchInterval: 5000 // Poll every 5s for updates
    });

    const isSeatBooked = (row, col) => {
        if (!bookedSeats) return false;
        return bookedSeats.some(seat => seat.row === row && seat.column === col);
    };

    const isSeatSelected = (row, col) => {
        return selectedSeats.some(seat => seat.row === row && seat.column === col);
    };

    const toggleSeat = (row, col) => {
        if (isSeatBooked(row, col)) return;
        
        if (isSeatSelected(row, col)) {
            setSelectedSeats(selectedSeats.filter(seat => !(seat.row === row && seat.column === col)));
        } else {
            setSelectedSeats([...selectedSeats, { row, col }]);
        }
    };

    const handleCheckout = async () => {
        if (!isAuthenticated) {
            toast.error('Please login to book tickets');
            navigate('/login');
            return;
        }

        if (selectedSeats.length === 0) return;

        setIsBooking(true);
        try {
            const totalAmount = selectedSeats.length * showtime.price;
            
            // Reformat seat selection array for backend
            const formattedSeats = selectedSeats.map(s => ({ row: s.row, column: s.col }));

            const { data } = await api.post('/bookings', {
                showtimeId: showtime._id,
                seats: formattedSeats,
                totalAmount
            });

            if (data.success) {
                toast.success('Tickets Booked Successfully!');
                // Navigate to success/ticket page
                setTimeout(() => {
                    navigate(`/ticket/${data.data._id}`);
                }, 1500);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Booking failed');
        } finally {
            setIsBooking(false);
        }
    };

    if (showtimeLoading || seatsLoading) {
        return <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div></div>;
    }

    const rows = 10;
    const cols = 15;
    const totalPrice = selectedSeats.length * (showtime?.price || 0);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-12">
            <Toaster position="top-center" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="mb-8 flex items-center text-sm text-gray-400">
                    <span className="hover:text-white cursor-pointer" onClick={() => navigate(-1)}>Movie</span>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <span className="text-white">Seat Selection</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left: Seat Map */}
                    <div className="lg:col-span-2">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
                            <div className="w-full max-w-2xl mx-auto mb-16 relative perspective-[800px]">
                                {/* Screen graphic */}
                                <div className="w-full h-24 border-t-4 border-purple-500 rounded-[50%] shadow-[0_-20px_40px_rgba(147,51,234,0.3)] rotate-x-[60deg] bg-gradient-to-t from-white/10 to-transparent flex items-center justify-center text-gray-400 font-mono tracking-widest uppercase">
                                    Screen
                                </div>
                            </div>
                            
                            {/* Seat Grid */}
                            <div className="flex flex-col gap-3 items-center overflow-x-auto pb-4">
                                {Array.from({ length: rows }).map((_, r) => (
                                    <div key={`row-${r}`} className="flex gap-2 sm:gap-3 items-center">
                                        <div className="w-6 text-center text-xs font-mono text-gray-500">{String.fromCharCode(65 + r)}</div>
                                        <div className="flex gap-2 sm:gap-3">
                                            {Array.from({ length: cols }).map((__, c) => {
                                                const row = r + 1;
                                                const col = c + 1;
                                                const isBooked = isSeatBooked(row, col);
                                                const isSelected = isSeatSelected(row, col);
                                                
                                                return (
                                                    <button
                                                        key={`seat-${r}-${c}`}
                                                        onClick={() => toggleSeat(row, col)}
                                                        disabled={isBooked}
                                                        className={`
                                                            w-6 h-6 sm:w-8 sm:h-8 rounded-t-lg rounded-b-sm flex items-center justify-center transition-all
                                                            ${isBooked ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed shadow-none' : 
                                                              isSelected ? 'bg-purple-500 text-white shadow-[0_0_10px_rgba(147,51,234,0.5)] scale-110' : 
                                                              'bg-zinc-300 text-zinc-800 hover:bg-purple-300 cursor-pointer'}
                                                        `}
                                                    >
                                                        <Armchair className="w-4 h-4 sm:w-5 sm:h-5" />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Legend */}
                            <div className="flex justify-center gap-8 mt-12 pt-6 border-t border-white/10">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-t-sm bg-zinc-300"></div>
                                    <span className="text-sm text-gray-400">Available</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-t-sm bg-purple-500 shadow-[0_0_8px_rgba(147,51,234,0.5)]"></div>
                                    <span className="text-sm text-gray-400">Selected</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-t-sm bg-zinc-800"></div>
                                    <span className="text-sm text-gray-400">Sold</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Summary panel */}
                    <div>
                        <div className="bg-white/5 border border-white/10 border-t-purple-500 border-t-4 rounded-2xl p-6 sticky top-24 shadow-xl">
                            <h2 className="text-xl font-bold mb-6">Booking Summary</h2>
                            
                            <div className="space-y-4 mb-6">
                                <div>
                                    <p className="text-sm text-gray-400">Movie</p>
                                    <p className="font-semibold text-white">{showtime?.movieId?.title || 'Selected Movie'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Theatre</p>
                                    <p className="text-white">{showtime?.theatreId?.name}</p>
                                    <p className="text-xs text-gray-400 mt-1">{showtime?.screenName}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Date & Time</p>
                                    <p className="text-white">{new Date(showtime?.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                                </div>
                            </div>

                            <div className="border-t border-white/10 pt-4 mb-6">
                                <div className="mb-2">
                                    <p className="text-sm text-gray-400 mb-1">Selected Seats ({selectedSeats.length})</p>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedSeats.length === 0 ? (
                                            <span className="text-xs text-gray-600">No seats selected</span>
                                        ) : (
                                            selectedSeats.map((seat, i) => (
                                                <span key={i} className="text-xs font-mono bg-white/10 px-2 py-1 rounded">
                                                    {String.fromCharCode(64 + seat.row)}{seat.col}
                                                </span>
                                            ))
                                        )}
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-4 text-purple-300">
                                    <span>Ticket Price</span>
                                    <span>${showtime?.price?.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="border-t border-white/10 pt-4 mb-8 flex justify-between items-end">
                                <span className="text-gray-300">Total</span>
                                <span className="text-3xl font-black text-white">${totalPrice.toFixed(2)}</span>
                            </div>

                            <button 
                                onClick={handleCheckout}
                                disabled={selectedSeats.length === 0 || isBooking}
                                className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] flex justify-center items-center gap-2"
                            >
                                <CreditCard className="w-5 h-5" />
                                {isBooking ? 'Processing...' : 'Pay Securely'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SeatSelection;
