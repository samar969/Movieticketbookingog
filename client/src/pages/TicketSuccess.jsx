import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle, Calendar, Clock, MapPin, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const TicketSuccess = () => {
    const { id } = useParams();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const { data } = await api.get(`/bookings/${id}`);
                // In a real app we'd populate the showtime details, 
                // for this demo we'll fetch them separately if needed, 
                // or assume backend populated it. 
                // Let's just fetch showtime details since we need them.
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
        return <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div></div>;
    }

    if (!booking) {
        return <div className="min-h-screen flex items-center justify-center text-white bg-[#0a0a0a]">Ticket not found.</div>;
    }

    const qrData = JSON.stringify({
        bookingId: booking._id,
        showtimeId: booking.showtimeId,
        seats: booking.seats
    });

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-12 flex flex-col items-center">
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center mb-8"
            >
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4 border border-green-500/50">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h1 className="text-3xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Booking Confirmed!</h1>
                <p className="text-gray-400 mt-2">Your tickets have been sent to your email.</p>
            </motion.div>

            <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white text-black w-full max-w-md rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(147,51,234,0.15)]"
            >
                {/* Ticket Header Graphic */}
                <div className="bg-gradient-to-br from-purple-900 to-black p-6 text-white text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
                    <h2 className="text-2xl font-black uppercase tracking-wider relative z-10">Movie Ticket</h2>
                    <p className="text-purple-300 font-mono text-xs mt-1 relative z-10">ID: {booking._id}</p>
                </div>

                <div className="p-8">
                    <h3 className="text-2xl font-bold mb-6 text-gray-900">{booking.showtime?.movieId?.title || 'Selected Movie'}</h3>
                    
                    <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold flex items-center gap-1 mb-1"><Calendar className="w-3 h-3"/> Date</p>
                            <p className="font-medium text-gray-900">{new Date(booking.showtime?.startTime).toLocaleDateString()}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold flex items-center gap-1 mb-1"><Clock className="w-3 h-3"/> Time</p>
                            <p className="font-medium text-gray-900">{new Date(booking.showtime?.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        </div>
                        <div className="col-span-2 border-t border-gray-100 pt-4">
                            <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold flex items-center gap-1 mb-1"><MapPin className="w-3 h-3"/> Theatre</p>
                            <p className="font-medium text-gray-900">{booking.showtime?.theatreId?.name || 'CineStream Select'}</p>
                            <p className="text-sm text-gray-600 mt-1">{booking.showtime?.screenName}</p>
                        </div>
                    </div>

                    <div className="mb-8">
                        <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-2">Selected Seats ({booking.seats.length})</p>
                        <div className="flex flex-wrap gap-2">
                            {booking.seats.map((seat, i) => (
                                <span key={i} className="bg-purple-100 text-purple-800 text-sm font-mono px-3 py-1 rounded-md border border-purple-200">
                                    {String.fromCharCode(64 + seat.row)}{seat.column}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Dotted separator */}
                    <div className="relative h-px w-full my-6 bg-transparent before:absolute before:inset-0 before:border-t-2 before:border-dashed before:border-gray-200">
                        <div className="absolute -left-10 top-1/2 -mt-3 w-6 h-6 bg-[#0a0a0a] rounded-full"></div>
                        <div className="absolute -right-10 top-1/2 -mt-3 w-6 h-6 bg-[#0a0a0a] rounded-full"></div>
                    </div>

                    <div className="flex justify-center -mb-2 mt-6">
                        <div className="p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
                            <QRCodeSVG value={qrData} size={150} level={"H"} />
                        </div>
                    </div>
                    <p className="text-center text-xs text-gray-400 mt-4 font-mono">Present code at entrance</p>
                </div>
            </motion.div>

            <Link to="/" className="mt-8 text-purple-400 hover:text-white transition-colors">
                Return to Home
            </Link>
        </div>
    );
};

export default TicketSuccess;
