import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Clock, Globe, Calendar, PlaySquare, Ticket, Star, ChevronLeft, MapPin } from 'lucide-react';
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
        enabled: !!movie
    });

    if (movieLoading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a]">
                <div className="relative w-24 h-24">
                    <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="mt-6 text-gray-500 font-bold tracking-widest animate-pulse">LOADING CINEMA...</p>
            </div>
        );
    }

    if (!movie) {
        return <div className="min-h-screen flex items-center justify-center text-white bg-[#0a0a0a]">Movie not found</div>;
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            {/* Backdrop Hero */}
            <div className="relative h-[70vh] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent z-10" />
                <motion.img 
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.4 }}
                    transition={{ duration: 1.5 }}
                    src={movie.posterUrl !== 'no-photo.jpg' ? movie.posterUrl : `https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1920&h=800&auto=format&fit=crop`} 
                    alt={movie.title}
                    className="w-full h-full object-cover"
                />
                
                <div className="absolute inset-0 z-20 flex items-end">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
                        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors group">
                            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back to Movies
                        </Link>
                        
                        <div className="flex flex-col md:flex-row gap-12 items-end">
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="hidden md:block"
                            >
                                <img 
                                    src={movie.posterUrl !== 'no-photo.jpg' ? movie.posterUrl : `https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&h=600&auto=format&fit=crop`}
                                    alt={movie.title}
                                    className="w-72 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 aspect-[2/3] object-cover"
                                />
                            </motion.div>
                            
                            <div className="flex-1">
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-purple-600 px-3 py-1 rounded-lg text-xs font-black">PREMIUM</div>
                                        <div className="flex items-center gap-1 text-yellow-500">
                                            <Star className="w-4 h-4 fill-current" />
                                            <span className="font-bold">{movie.rating || '8.5'}</span>
                                        </div>
                                    </div>
                                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-none">
                                        {movie.title}
                                    </h1>
                                    
                                    <div className="flex flex-wrap items-center gap-8 text-sm font-bold text-gray-300 mb-8">
                                        <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-purple-500" /> {movie.duration} MIN</div>
                                        <div className="flex items-center gap-2"><Globe className="w-5 h-5 text-purple-500" /> {movie.language}</div>
                                        <div className="flex items-center gap-2"><Calendar className="w-5 h-5 text-purple-500" /> {new Date(movie.releaseDate).getFullYear()}</div>
                                    </div>
                                    
                                    <div className="flex gap-3">
                                        {movie.genre?.map(g => (
                                            <span key={g} className="px-5 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-xs font-bold uppercase tracking-widest">
                                                {g}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-3 gap-20">
                <div className="lg:col-span-2">
                    <section className="mb-16">
                        <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                            <div className="w-2 h-8 bg-purple-600 rounded-full"></div>
                            STORYLINE
                        </h2>
                        <p className="text-gray-400 text-xl leading-relaxed font-medium">
                            {movie.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
                            <div className="w-2 h-8 bg-purple-600 rounded-full"></div>
                            SELECT SHOWTIME
                        </h2>
                        
                        {showtimesLoading ? (
                            <div className="space-y-4">
                                {[1, 2].map(i => <div key={i} className="h-24 bg-white/5 rounded-3xl animate-pulse"></div>)}
                            </div>
                        ) : showtimes && showtimes.length > 0 ? (
                            <div className="grid gap-6">
                                {showtimes.map((show, idx) => (
                                    <motion.div 
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        key={show._id} 
                                        className="glass border border-white/5 p-8 rounded-[2.5rem] flex flex-col sm:flex-row gap-8 justify-between items-center group hover:bg-white/5 hover:border-purple-500/30 transition-all duration-500"
                                    >
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-purple-600/10 rounded-2xl flex items-center justify-center border border-purple-500/20">
                                                <MapPin className="w-8 h-8 text-purple-500" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black text-white group-hover:text-purple-400 transition-colors">{show.theatreId?.name || 'Grand Cinema'}</h3>
                                                <p className="text-gray-500 font-bold mt-1 uppercase tracking-widest text-xs">{show.screenName} • ${show.price}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-3xl font-black text-white">
                                                {new Date(show.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                            </div>
                                            <Link 
                                                to={`/book/${show._id}`}
                                                className="bg-white text-black hover:bg-purple-600 hover:text-white px-10 py-4 rounded-2xl font-black transition-all active:scale-95 shadow-xl"
                                            >
                                                BOOK NOW
                                            </Link>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white/5 p-12 rounded-[2.5rem] border border-white/5 text-center">
                                <p className="text-gray-500 font-bold text-lg italic">No showtimes available for this masterpiece yet.</p>
                            </div>
                        )}
                    </section>
                </div>
                
                <aside>
                    <div className="sticky top-28">
                        <h2 className="text-xl font-black mb-6 uppercase tracking-tighter">Official Trailer</h2>
                        <div className="aspect-video bg-white/5 rounded-[2rem] overflow-hidden relative group cursor-pointer border border-white/5">
                            <img 
                                src={movie.posterUrl} 
                                className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700" 
                                alt="trailer thumbnail"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-purple-600 p-6 rounded-full shadow-[0_0_40px_rgba(147,51,234,0.4)] group-hover:scale-125 transition-transform duration-500">
                                    <PlaySquare className="w-8 h-8 text-white fill-current" />
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-12 bg-gradient-to-br from-purple-900/20 to-indigo-900/20 p-8 rounded-[2rem] border border-purple-500/10">
                            <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                                WHY WATCH THIS?
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed font-medium">
                                This film offers a groundbreaking cinematic experience with stunning visuals and a deep, emotional narrative that resonates long after the credits roll.
                            </p>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default MovieDetails;
