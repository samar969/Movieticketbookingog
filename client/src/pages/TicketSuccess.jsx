import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle, Calendar, Clock, MapPin, Download, Share2, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const TicketSuccess = () => {
    const { id } = useParams();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const { data } = await api.get(`/bookings/${id}`);
                const showReq = await api.get(`/showtimes/${data.data.showtimeId}`);
                
                setBooking({
                    ...data.data,
                    showtime: showReq.data.data
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchBooking();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a]">
                <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-500 font-bold uppercase tracking-widest text-xs">Generating your ticket...</p>
            </div>
        );
    }

    if (!booking) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-white bg-[#0a0a0a] p-4">
                <div className="bg-red-500/10 border border-red-500/20 p-10 rounded-[2rem] text-center max-w-md">
                    <p className="text-xl font-bold mb-4">Ticket Not Found</p>
                    <p className="text-gray-400 mb-8 font-medium">We couldn't find the ticket you're looking for. It might have been canceled or the ID is incorrect.</p>
                    <Link to="/" className="inline-block bg-white text-black px-8 py-3 rounded-xl font-bold">Go to Home</Link>
                </div>
            </div>
        );
    }

    const qrData = JSON.stringify({
        bookingId: booking._id,
        showtimeId: booking.showtimeId,
        seats: booking.seats
    });

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-20 flex flex-col items-center px-4">
            <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center mb-12"
            >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/50 shadow-[0_0_40px_rgba(34,197,94,0.2)]">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-center tracking-tighter mb-2">BOOKING CONFIRMED!</h1>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Your cinematic adventure starts here</p>
            </motion.div>

            <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-[500px] relative group"
            >
                {/* Main Ticket Body */}
                <div className="bg-[#1a1a1a] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
                    
                    {/* Top Section with Movie Image */}
                    <div className="h-48 relative overflow-hidden">
                        <img 
                            src={booking.showtime?.movieId?.posterUrl || "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1000&auto=format&fit=crop"} 
                            className="w-full h-full object-cover opacity-50"
                            alt="movie backdrop"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent"></div>
                        <div className="absolute bottom-6 left-8">
                            <p className="text-[10px] font-black text-purple-400 uppercase tracking-[0.3em] mb-1">CINESTREAM SELECT</p>
                            <h2 className="text-2xl font-black tracking-tighter text-white uppercase">{booking.showtime?.movieId?.title || 'Movie Title'}</h2>
                        </div>
                    </div>

                    {/* Middle Section with Details */}
                    <div className="p-8 pb-4">
                        <div className="grid grid-cols-2 gap-8 mb-10">
                            <div>
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Calendar className="w-3 h-3 text-purple-500"/> Date</p>
                                <p className="text-lg font-black text-white">{new Date(booking.showtime?.startTime).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Clock className="w-3 h-3 text-purple-500"/> Showtime</p>
                                <p className="text-lg font-black text-white">{new Date(booking.showtime?.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                            </div>
                            <div className="col-span-2 pt-6 border-t border-white/5">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1.5"><MapPin className="w-3 h-3 text-purple-500"/> Cinema Hall</p>
                                <p className="text-lg font-black text-white">{booking.showtime?.theatreId?.name || 'Grand Cinema IMAX'}</p>
                                <p className="text-xs text-gray-500 font-bold mt-1 uppercase tracking-widest">{booking.showtime?.screenName || 'Hall 4'}</p>
                            </div>
                        </div>

                        <div className="mb-10">
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Your Seats ({booking.seats.length})</p>
                            <div className="flex flex-wrap gap-2">
                                {booking.seats.map((seat, i) => (
                                    <span key={i} className="bg-purple-600/10 text-purple-400 text-sm font-black px-4 py-2 rounded-xl border border-purple-500/20">
                                        {String.fromCharCode(64 + seat.row)}{seat.column}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Dotted separator */}
                    <div className="relative h-px w-full my-4 flex items-center justify-center">
                        <div className="absolute left-0 -translate-x-1/2 w-8 h-8 bg-[#0a0a0a] rounded-full border border-white/5"></div>
                        <div className="w-[85%] border-t-2 border-dashed border-white/10"></div>
                        <div className="absolute right-0 translate-x-1/2 w-8 h-8 bg-[#0a0a0a] rounded-full border border-white/5"></div>
                    </div>

                    {/* Bottom Section with QR */}
                    <div className="p-8 pt-6 flex flex-col items-center">
                        <div className="p-4 bg-white rounded-[2rem] shadow-2xl mb-6 group-hover:scale-105 transition-transform duration-500">
                            <QRCodeSVG value={qrData} size={160} level={"H"} fgColor="#000" />
                        </div>
                        <p className="text-center text-[10px] text-gray-500 font-black tracking-[0.4em] uppercase mb-4">Admit One • SCAN AT GATE</p>
                        <p className="text-[10px] text-zinc-700 font-mono">TICKET ID: {booking._id}</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-10 flex gap-4 w-full">
                    <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl font-bold text-sm transition-all border border-white/10 flex items-center justify-center gap-2">
                        <Download className="w-4 h-4" /> Download PDF
                    </button>
                    <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl font-bold text-sm transition-all border border-white/10 flex items-center justify-center gap-2">
                        <Share2 className="w-4 h-4" /> Share Ticket
                    </button>
                </div>
            </motion.div>

            <Link to="/" className="mt-12 text-purple-500 hover:text-purple-400 font-black text-sm tracking-widest uppercase flex items-center gap-2 group">
                Return to Cinema Lobby <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>
    );
};

const ArrowRight = ({className}) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>;

export default TicketSuccess;
