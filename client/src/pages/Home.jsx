import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { Play, Star, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const fetchMovies = async () => {
    const { data } = await api.get('/movies');
    return data.data;
};

const Home = () => {
    const { data: movies, isLoading, isError } = useQuery({
        queryKey: ['movies'],
        queryFn: fetchMovies
    });

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            {/* Hero Section */}
            <div className="relative h-[85vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/20 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
                <motion.div 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop')] bg-cover bg-center opacity-60" 
                />
                
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pt-20">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-3xl"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <span className="px-4 py-1.5 bg-purple-600 text-white text-xs font-black tracking-widest uppercase rounded-full shadow-[0_0_20px_rgba(147,51,234,0.5)]">
                                NEW RELEASE
                            </span>
                            <span className="flex items-center gap-1 text-yellow-500 font-bold">
                                <Star className="w-4 h-4 fill-current" /> 4.9 Rating
                            </span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tighter">
                            ULTIMATE <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-400">CINEMATIC</span> <br />
                            EXPERIENCE
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed font-medium">
                            Immerse yourself in the world of high-definition cinema. Book premium seats for the latest blockbusters with just a few clicks.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-[0_10px_30px_rgba(147,51,234,0.4)] flex items-center gap-3 active:scale-95">
                                <Play className="w-6 h-6 fill-current" /> Book Now
                            </button>
                            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all border border-white/10 active:scale-95">
                                View Schedule
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Movies Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-30 pb-32">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight mb-2">TRENDING MOVIES</h2>
                        <div className="h-1.5 w-20 bg-purple-600 rounded-full"></div>
                    </div>
                    <button className="flex items-center gap-2 text-purple-400 font-bold hover:text-purple-300 transition-colors">
                        View All <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
                        {[1, 2, 4, 5].map(i => (
                            <div key={i} className="aspect-[2/3] bg-white/5 rounded-3xl animate-pulse border border-white/5"></div>
                        ))}
                    </div>
                ) : isError ? (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-8 rounded-3xl text-center backdrop-blur-xl">
                        <p className="text-xl font-bold mb-2">Oops! Something went wrong.</p>
                        <p className="opacity-70">Failed to load movies. Please check your connection or try again later.</p>
                        <button onClick={() => window.location.reload()} className="mt-4 bg-red-500 text-white px-6 py-2 rounded-xl font-bold">Retry</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-10">
                        {movies?.map((movie, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={movie._id}
                                className="group"
                            >
                                <Link to={`/movie/${movie._id}`}>
                                    <div className="relative aspect-[2/3] rounded-[2rem] overflow-hidden mb-6 shadow-2xl movie-card border border-white/5">
                                        <img 
                                            src={movie.posterUrl !== 'no-photo.jpg' ? movie.posterUrl : `https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&h=600&auto=format&fit=crop`} 
                                            alt={movie.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />
                                        
                                        {/* Overlay Info */}
                                        <div className="absolute inset-0 bg-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                            <div className="bg-white text-purple-600 p-5 rounded-full shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-500">
                                                <Play className="w-8 h-8 fill-current ml-1" />
                                            </div>
                                        </div>

                                        <div className="absolute top-4 right-4">
                                            <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1">
                                                <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                                                <span className="text-xs font-bold text-white">{movie.rating || '8.5'}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-2">
                                        <h3 className="text-xl font-black text-gray-100 group-hover:text-purple-400 transition-colors line-clamp-1 mb-2">
                                            {movie.title}
                                        </h3>
                                        <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                                            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {movie.duration}m</span>
                                            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                                            <span>{movie.language}</span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
