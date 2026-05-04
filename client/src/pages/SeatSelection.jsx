import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Armchair, CreditCard, ChevronRight, Info } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';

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
            return data.data;
        },
        refetchInterval: 5000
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
            if (selectedSeats.length >= 8) {
                toast.error("Maximum 8 seats allowed per booking");
                return;
            }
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
            const formattedSeats = selectedSeats.map(s => ({ row: s.row, column: s.col }));

            const { data } = await api.post('/bookings', {
                showtimeId: showtime._id,
                seats: formattedSeats,
                totalAmount
            });

            if (data.success) {
                toast.success('Tickets Booked Successfully!', { icon: '🎟️' });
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
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a]">
                <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-500 font-bold uppercase tracking-widest text-xs">Preparing your seats...</p>
            </div>
        );
    }

    const rows = 8;
    const cols = 12;
    const totalPrice = selectedSeats.length * (showtime?.price || 0);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-28 pb-20">
            <Toaster position="top-center" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="mb-10 flex items-center gap-2 text-sm font-bold text-gray-500 uppercase tracking-widest">
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate(-1)}>Movie Details</span>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-purple-500">Seat Selection</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Left: Seat Map */}
                    <div className="lg:col-span-2">
                        <div className="glass border border-white/5 rounded-[3rem] p-12 mb-8 relative overflow-hidden">
                            {/* Screen graphic */}
                            <div className="w-full mb-24 relative">
                                <div className="w-[80%] h-2 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full shadow-[0_10px_30px_rgba(147,51,234,0.8)]"></div>
                                <p className="text-center text-[10px] font-black tracking-[0.5em] uppercase text-purple-400/50 mt-4">Cinematic Screen This Way</p>
                            </div>
                            
                            {/* Seat Grid */}
                            <div className="flex flex-col gap-4 items-center">
                                {Array.from({ length: rows }).map((_, r) => (
                                    <div key={`row-${r}`} className="flex gap-4 items-center">
                                        <div className="w-8 text-center text-xs font-black text-gray-700">{String.fromCharCode(65 + r)}</div>
                                        <div className="flex gap-3">
                                            {Array.from({ length: cols }).map((__, c) => {
                                                const row = r + 1;
                                                const col = c + 1;
                                                const isBooked = isSeatBooked(row, col);
                                                const isSelected = isSeatSelected(row, col);
                                                
                                                // Create a gap in the middle
                                                const isAisle = col === 6 || col === 7;
                                                
                                                return (
                                                    <React.Fragment key={`seat-${r}-${c}`}>
                                                        <motion.button
                                                            whileHover={{ scale: isBooked ? 1 : 1.2 }}
                                                            whileTap={{ scale: isBooked ? 1 : 0.9 }}
                                                            onClick={() => toggleSeat(row, col)}
                                                            disabled={isBooked}
                                                            className={`
                                                                w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all duration-300
                                                                ${isBooked ? 'bg-zinc-900 text-zinc-800 cursor-not-allowed border border-transparent' : 
                                                                  isSelected ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.6)] border border-purple-400' : 
                                                                  'bg-zinc-800/50 text-zinc-500 hover:bg-zinc-700 border border-white/5 hover:border-white/10'}
                                                            `}
                                                        >
                                                            <Armchair className={`w-4 h-4 sm:w-5 h-5 ${isSelected ? 'fill-current' : ''}`} />
                                                        </motion.button>
                                                        {col === 6 && <div className="w-8"></div>}
                                                    </React.Fragment>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Legend */}
                            <div className="flex flex-wrap justify-center gap-10 mt-16 pt-10 border-t border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-lg bg-zinc-800/50 border border-white/5"></div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Available</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-lg bg-purple-600 shadow-[0_0_10px_rgba(147,51,234,0.5)]"></div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Selected</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-lg bg-zinc-900"></div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Reserved</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 flex gap-3 items-center">
                            <Info className="w-5 h-5 text-blue-400 shrink-0" />
                            <p className="text-xs text-blue-300 font-medium leading-relaxed">
                                Tip: You can book up to 8 seats at once. Selection is held for 10 minutes. For group bookings larger than 8, please contact our support.
                            </p>
                        </div>
                    </div>

                    {/* Right: Summary panel */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="glass border border-white/10 rounded-[2.5rem] p-8 sticky top-28 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            
                            <h2 className="text-2xl font-black mb-8 tracking-tight">BOOKING SUMMARY</h2>
                            
                            <div className="space-y-6 mb-10">
                                <div>
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">Movie</p>
                                    <p className="text-xl font-black text-white leading-none">{showtime?.movieId?.title || 'Dune: Part Two'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">Cinema & Hall</p>
                                    <p className="text-gray-200 font-bold">{showtime?.theatreId?.name}</p>
                                    <p className="text-xs text-purple-400 font-black mt-1 uppercase tracking-widest">{showtime?.screenName}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">Date & Time</p>
                                    <p className="text-gray-200 font-bold">{new Date(showtime?.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                                </div>
                            </div>

                            <div className="border-t border-white/5 pt-8 mb-10">
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Selected Seats</p>
                                    <span className="bg-purple-600/20 text-purple-400 text-[10px] px-2 py-0.5 rounded-full font-black border border-purple-500/20">
                                        {selectedSeats.length} TOTAL
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-6 min-h-[40px]">
                                    {selectedSeats.length === 0 ? (
                                        <span className="text-sm text-gray-600 italic font-medium">No seats selected yet...</span>
                                    ) : (
                                        selectedSeats.map((seat, i) => (
                                            <motion.span 
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                key={i} 
                                                className="text-xs font-black bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-purple-300"
                                            >
                                                {String.fromCharCode(64 + seat.row)}{seat.col}
                                            </motion.span>
                                        ))
                                    )}
                                </div>
                                <div className="flex justify-between items-center text-sm font-bold">
                                    <span className="text-gray-500">Price per seat</span>
                                    <span className="text-white">${showtime?.price?.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="pt-6 mb-10 flex justify-between items-end border-t border-purple-500/20">
                                <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Total Amount</span>
                                <span className="text-4xl font-black text-white tracking-tighter">${totalPrice.toFixed(2)}</span>
                            </div>

                            <button 
                                onClick={handleCheckout}
                                disabled={selectedSeats.length === 0 || isBooking}
                                className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed text-white py-5 rounded-2xl font-black text-lg transition-all shadow-[0_10px_30px_rgba(147,51,234,0.4)] flex justify-center items-center gap-3 active:scale-95 group"
                            >
                                <CreditCard className={`w-6 h-6 ${isBooking ? 'animate-pulse' : 'group-hover:rotate-12 transition-transform'}`} />
                                {isBooking ? 'PROCESSING...' : 'PROCEED TO PAY'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default SeatSelection;
