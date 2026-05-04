const mongoose = require('mongoose');
const { webcrypto } = require('crypto');
if (!global.crypto) global.crypto = webcrypto;
require('dotenv').config();

// Models (Simplified for seeding)
const MovieSchema = new mongoose.Schema({
    title: String,
    description: String,
    genre: [String],
    duration: Number,
    language: String,
    releaseDate: Date,
    posterUrl: String,
    trailerUrl: String,
    rating: Number
});

const TheatreSchema = new mongoose.Schema({
    name: String,
    location: String,
    screens: [String]
});

const ShowtimeSchema = new mongoose.Schema({
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
    theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre' },
    screenName: String,
    startTime: Date,
    endTime: Date,
    price: Number
});

const seed = async () => {
    try {
        console.log('🌱 Seeding database...');

        // Connect to Movie DB
        const movieConn = await mongoose.createConnection(process.env.MONGO_URI_MOVIE || 'mongodb://127.0.0.1:27017/movie_booking_movie').asPromise();
        const Movie = movieConn.model('Movie', MovieSchema);

        // Connect to Showtime DB (contains Theatres and Showtimes)
        const showtimeConn = await mongoose.createConnection(process.env.MONGO_URI_SHOWTIME || 'mongodb://127.0.0.1:27017/movie_booking_showtime').asPromise();
        const Theatre = showtimeConn.model('Theatre', TheatreSchema);
        const Showtime = showtimeConn.model('Showtime', ShowtimeSchema);

        // Clear existing data
        await Movie.deleteMany({});
        await Theatre.deleteMany({});
        await Showtime.deleteMany({});

        // Add Movies
        const movies = await Movie.insertMany([
            {
                title: "Dune: Part Two",
                description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
                genre: ["Sci-Fi", "Adventure"],
                duration: 166,
                language: "English",
                releaseDate: new Date("2024-03-01"),
                posterUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000&auto=format&fit=crop",
                rating: 8.9
            },
            {
                title: "Oppenheimer",
                description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
                genre: ["Biography", "Drama", "History"],
                duration: 180,
                language: "English", releaseDate: new Date("2023-07-21"),
                posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1000&auto=format&fit=crop",
                rating: 8.4
            },
            {
                title: "The Dark Knight",
                description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
                genre: ["Action", "Crime", "Drama"],
                duration: 152,
                language: "English",
                releaseDate: new Date("2008-07-18"),
                posterUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1000&auto=format&fit=crop",
                rating: 9.0
            },
            {
                title: "Interstellar",
                description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
                genre: ["Sci-Fi", "Drama", "Adventure"],
                duration: 169,
                language: "English",
                releaseDate: new Date("2014-11-07"),
                posterUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1000&auto=format&fit=crop",
                rating: 8.7
            }
        ]);

        // Add Theatres
        const theatres = await Theatre.insertMany([
            {
                name: "Grand Cinema IMAX",
                location: "Downtown",
                screens: ["Screen 1", "IMAX Laser"]
            },
            {
                name: "Starlight Multiplex",
                location: "Suburbs",
                screens: ["Gold Class", "Screen 4"]
            }
        ]);

        // Add Showtimes
        const now = new Date();
        const showtimes = [];

        movies.forEach((movie, mIdx) => {
            theatres.forEach((theatre, tIdx) => {
                theatre.screens.forEach((screen, sIdx) => {
                    const startTime = new Date(now);
                    startTime.setHours(18 + mIdx + sIdx, 0, 0, 0); // Evening shows

                    const endTime = new Date(startTime);
                    endTime.setMinutes(startTime.getMinutes() + movie.duration);

                    showtimes.push({
                        movieId: movie._id.toString(),
                        theatreId: theatre._id,
                        screenName: screen,
                        startTime: startTime,
                        endTime: endTime,
                        price: 15 + (sIdx * 5)
                    });
                });
            });
        });

        await Showtime.insertMany(showtimes);

        console.log('✅ Seeding complete!');
        console.log(`- ${movies.length} Movies added`);
        console.log(`- ${theatres.length} Theatres added`);
        console.log(`- ${showtimes.length} Showtimes added`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seed();
