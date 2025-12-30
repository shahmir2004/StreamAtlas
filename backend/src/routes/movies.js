/**
 * Movies Routes
 */

const express = require('express');
const router = express.Router();
const { executeQuery, executeStoredProcedure, sql } = require('../config/database');

// GET /api/movies - Get all movies with pagination
router.get('/', async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const offset = (page - 1) * limit;

        const result = await executeQuery(`
            SELECT 
                m.MovieID,
                m.Title,
                m.Description,
                m.ReleaseYear,
                m.Duration,
                m.Rating,
                m.PosterUrl,
                m.AgeRating,
                m.IsFeatured,
                m.ViewCount,
                d.Name AS DirectorName
            FROM Movies m
            LEFT JOIN Directors d ON m.DirectorID = d.DirectorID
            WHERE m.IsActive = 1
            ORDER BY m.Rating DESC
            OFFSET @offset ROWS
            FETCH NEXT @limit ROWS ONLY
        `, { offset, limit });

        // Get total count
        const countResult = await executeQuery(
            'SELECT COUNT(*) as total FROM Movies WHERE IsActive = 1'
        );

        res.json({
            success: true,
            data: result.recordset,
            pagination: {
                page,
                limit,
                total: countResult.recordset[0].total,
                totalPages: Math.ceil(countResult.recordset[0].total / limit)
            }
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/movies/featured - Get featured movies
router.get('/featured', async (req, res, next) => {
    try {
        const result = await executeQuery(`
            SELECT 
                m.MovieID,
                m.Title,
                m.Description,
                m.ReleaseYear,
                m.Duration,
                m.Rating,
                m.PosterUrl,
                m.TrailerUrl,
                m.AgeRating,
                d.Name AS DirectorName
            FROM Movies m
            LEFT JOIN Directors d ON m.DirectorID = d.DirectorID
            WHERE m.IsActive = 1 AND m.IsFeatured = 1
            ORDER BY m.Rating DESC
        `);

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/movies/search - Search movies
router.get('/search', async (req, res, next) => {
    try {
        const { q, genre, year, rating, page = 1, limit = 20 } = req.query;

        const result = await executeStoredProcedure('sp_SearchMovies', {
            SearchTerm: q || null,
            GenreID: genre ? parseInt(genre) : null,
            Year: year ? parseInt(year) : null,
            MinRating: rating ? parseFloat(rating) : null,
            PageNumber: parseInt(page),
            PageSize: parseInt(limit)
        });

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/movies/:id - Get movie details
router.get('/:id', async (req, res, next) => {
    try {
        const movieId = parseInt(req.params.id);

        const result = await executeStoredProcedure('sp_GetMovieDetails', {
            MovieID: movieId
        });

        if (result.recordsets[0].length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Movie not found'
            });
        }

        res.json({
            success: true,
            data: {
                movie: result.recordsets[0][0],
                genres: result.recordsets[1],
                actors: result.recordsets[2]
            }
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/movies/:id/reviews - Get movie reviews
router.get('/:id/reviews', async (req, res, next) => {
    try {
        const movieId = parseInt(req.params.id);

        const result = await executeQuery(`
            SELECT 
                r.ReviewID,
                r.Rating,
                r.ReviewText,
                r.HelpfulCount,
                r.CreatedAt,
                u.FirstName,
                u.LastName
            FROM Reviews r
            INNER JOIN Users u ON r.UserID = u.UserID
            WHERE r.MovieID = @movieId AND r.IsApproved = 1
            ORDER BY r.HelpfulCount DESC, r.CreatedAt DESC
        `, { movieId });

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/movies/genre/:genreId - Get movies by genre
router.get('/genre/:genreId', async (req, res, next) => {
    try {
        const genreId = parseInt(req.params.genreId);
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const offset = (page - 1) * limit;

        const result = await executeQuery(`
            SELECT DISTINCT
                m.MovieID,
                m.Title,
                m.Description,
                m.ReleaseYear,
                m.Duration,
                m.Rating,
                m.PosterUrl,
                m.AgeRating
            FROM Movies m
            INNER JOIN MovieGenres mg ON m.MovieID = mg.MovieID
            WHERE mg.GenreID = @genreId AND m.IsActive = 1
            ORDER BY m.Rating DESC
            OFFSET @offset ROWS
            FETCH NEXT @limit ROWS ONLY
        `, { genreId, offset, limit });

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
