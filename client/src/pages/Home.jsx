import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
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
            <div className="relative h-[70vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/50 to-transparent z-10" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop')] bg-cover bg-center object-cover opacity-50" />
                
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <span className="px-3 py-1 bg-purple-600/30 text-purple-400 text-xs font-bold tracking-wider uppercase rounded-full mb-4 inline-block border border-purple-500/30">
                            Now Showing
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Experience Cinema Like Never Before
                        </h1>
                        <p className="text-lg text-gray-300 mb-8 max-w-xl">
                            Book tickets for the latest blockbusters in premium formats. Interactive seat selection and instant confirmed tickets.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Movies Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-30 pb-24">
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                    <span className="w-1 h-6 bg-purple-500 rounded-full inline-block"></span>
                    Trending Now
                </h2>

                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
                    </div>
                ) : isError ? (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-center">
                        Failed to load movies. Please check your connection.
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {movies?.map((movie, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={movie._id}
                                className="group cursor-pointer"
                            >
                                <Link to={`/movie/${movie._id}`}>
                                    <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3">
                                        {/* Fallback image if posterUrl is missing/default */}
                                        <img 
                                            src={movie.posterUrl !== 'no-photo.jpg' ? movie.posterUrl : `https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&h=600&auto=format&fit=crop`} 
                                            alt={movie.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <div className="bg-purple-600 p-3 rounded-full shadow-[0_0_20px_rgba(147,51,234,0.6)]">
                                                <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-gray-100 truncate group-hover:text-purple-400 transition-colors">
                                        {movie.title}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
                                        <span>{movie.duration}m</span>
                                        <span>•</span>
                                        <span>{movie.language}</span>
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
