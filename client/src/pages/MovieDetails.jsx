import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Clock, Globe, Calendar, PlaySquare, Ticket } from 'lucide-react';
import { motion } from 'framer-motion';

const fetchMovie = async (id) => {
    const { data } = await api.get(`/movies/${id}`);
    return data.data;
};

const fetchShowtimes = async (movieId) => {
    const { data } = await api.get(`/showtimes?movieId=${movieId}`);
    return data.data;
};

const MovieDetails = () => {
    const { id } = useParams();

    const { data: movie, isLoading: movieLoading } = useQuery({
        queryKey: ['movie', id],
        queryFn: () => fetchMovie(id)
    });

    const { data: showtimes, isLoading: showtimesLoading } = useQuery({
        queryKey: ['showtimes', id],
        queryFn: () => fetchShowtimes(id),
        enabled: !!movie // Only fetch when movie is loaded
    });

    if (movieLoading) {
        return <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div></div>;
    }

    if (!movie) {
        return <div className="min-h-screen flex items-center justify-center text-white bg-[#0a0a0a]">Movie not found</div>;
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            {/* Backdrop Hero */}
            <div className="relative h-[60vh] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent z-10" />
                <img 
                    src={movie.posterUrl !== 'no-photo.jpg' ? movie.posterUrl : `https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1920&h=800&auto=format&fit=crop`} 
                    alt={movie.title}
                    className="w-full h-full object-cover opacity-30"
                />
                
                <div className="absolute bottom-0 z-20 w-full">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 flex flex-col md:flex-row gap-8 items-end">
                        <motion.img 
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            src={movie.posterUrl !== 'no-photo.jpg' ? movie.posterUrl : `https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&h=600&auto=format&fit=crop`}
                            alt={movie.title}
                            className="w-48 md:w-64 rounded-xl shadow-[0_10px_40px_rgba(147,51,234,0.3)] hidden md:block aspect-[2/3] object-cover"
                        />
                        <div className="flex-1">
                            <motion.h1 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-4xl md:text-6xl font-black mb-4"
                            >
                                {movie.title}
                            </motion.h1>
                            
                            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 mb-6">
                                <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-purple-500" /> {movie.duration} min</div>
                                <div className="flex items-center gap-2"><Globe className="w-4 h-4 text-purple-500" /> {movie.language}</div>
                                <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-purple-500" /> {new Date(movie.releaseDate).getFullYear()}</div>
                            </div>
                            
                            <div className="flex gap-2">
                                {movie.genre?.map(g => (
                                    <span key={g} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium">
                                        {g}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-12">
                        {movie.description}
                    </p>

                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <Ticket className="w-6 h-6 text-purple-500" />
                        Available Showtimes
                    </h2>
                    
                    {showtimesLoading ? (
                        <p className="text-gray-500">Loading showtimes...</p>
                    ) : showtimes && showtimes.length > 0 ? (
                        <div className="space-y-6">
                            {showtimes.map(show => (
                                <div key={show._id} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col sm:flex-row gap-6 justify-between items-center group hover:bg-white/10 transition-colors">
                                    <div>
                                        <h3 className="text-lg font-semibold text-purple-300 mb-1">{show.theatreId?.name || 'Local Theatre'}</h3>
                                        <p className="text-sm text-gray-400">{show.screenName} • ${show.price}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-xl font-mono text-white/90">
                                            {new Date(show.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                        </div>
                                        <Link 
                                            to={`/book/${show._id}`}
                                            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-full font-medium transition-all group-hover:scale-105"
                                        >
                                            Book Seats
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 bg-white/5 p-6 rounded-xl border border-white/10">No showtimes available for this movie currently.</p>
                    )}
                </div>
                
                <div>
                    <h2 className="text-xl font-bold mb-4">Trailer</h2>
                    <div className="aspect-video bg-black/50 rounded-xl flex items-center justify-center border border-white/10 cursor-pointer hover:border-purple-500/50 transition-colors group">
                        <PlaySquare className="w-12 h-12 text-gray-500 group-hover:text-purple-500 transition-colors" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
