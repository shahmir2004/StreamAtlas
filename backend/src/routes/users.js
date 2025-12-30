/**
 * Users Routes
 */

const express = require('express');
const router = express.Router();
const { executeQuery, executeStoredProcedure } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

// GET /api/users/profile - Get current user profile (protected)
router.get('/profile', authenticateToken, async (req, res, next) => {
    try {
        const userId = req.user.userId;

        const result = await executeQuery(`
            SELECT 
                UserID,
                Email,
                FirstName,
                LastName,
                DateOfBirth,
                ProfilePicture,
                PhoneNumber,
                CreatedAt
            FROM Users
            WHERE UserID = @userId AND IsActive = 1
        `, { userId });

        if (result.recordset.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            data: result.recordset[0]
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/users/subscription - Get user subscription status
router.get('/subscription', authenticateToken, async (req, res, next) => {
    try {
        const userId = req.user.userId;

        const result = await executeQuery(`
            SELECT 
                s.SubscriptionID,
                s.StartDate,
                s.EndDate,
                s.PaymentStatus,
                s.IsActive,
                s.AutoRenew,
                sp.PlanName,
                sp.Price,
                sp.MaxDevices,
                sp.VideoQuality
            FROM Subscriptions s
            INNER JOIN SubscriptionPlans sp ON s.PlanID = sp.PlanID
            WHERE s.UserID = @userId AND s.IsActive = 1
            ORDER BY s.EndDate DESC
        `, { userId });

        res.json({
            success: true,
            data: result.recordset[0] || null,
            hasActiveSubscription: result.recordset.length > 0
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/users/favorites - Get user favorites
router.get('/favorites', authenticateToken, async (req, res, next) => {
    try {
        const userId = req.user.userId;

        const result = await executeQuery(`
            SELECT 
                f.FavoriteID,
                f.AddedAt,
                m.MovieID,
                m.Title,
                m.PosterUrl,
                m.Rating,
                m.ReleaseYear,
                m.Duration
            FROM Favorites f
            INNER JOIN Movies m ON f.MovieID = m.MovieID
            WHERE f.UserID = @userId AND m.IsActive = 1
            ORDER BY f.AddedAt DESC
        `, { userId });

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        next(error);
    }
});

// POST /api/users/favorites/:movieId - Add to favorites
router.post('/favorites/:movieId', authenticateToken, async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const movieId = parseInt(req.params.movieId);

        await executeQuery(`
            IF NOT EXISTS (SELECT 1 FROM Favorites WHERE UserID = @userId AND MovieID = @movieId)
            BEGIN
                INSERT INTO Favorites (UserID, MovieID) VALUES (@userId, @movieId)
            END
        `, { userId, movieId });

        res.json({
            success: true,
            message: 'Added to favorites'
        });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/users/favorites/:movieId - Remove from favorites
router.delete('/favorites/:movieId', authenticateToken, async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const movieId = parseInt(req.params.movieId);

        await executeQuery(`
            DELETE FROM Favorites WHERE UserID = @userId AND MovieID = @movieId
        `, { userId, movieId });

        res.json({
            success: true,
            message: 'Removed from favorites'
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/users/history - Get watch history
router.get('/history', authenticateToken, async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;

        const result = await executeStoredProcedure('sp_GetUserWatchHistory', {
            UserID: userId,
            PageNumber: page,
            PageSize: limit
        });

        res.json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        next(error);
    }
});

// POST /api/users/history - Add/Update watch history
router.post('/history', authenticateToken, async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const { movieId, watchDuration, progressPercent, isCompleted, deviceType } = req.body;

        await executeQuery(`
            INSERT INTO WatchHistory (UserID, MovieID, WatchDuration, ProgressPercent, IsCompleted, DeviceType)
            VALUES (@userId, @movieId, @watchDuration, @progressPercent, @isCompleted, @deviceType)
        `, { 
            userId, 
            movieId, 
            watchDuration: watchDuration || 0,
            progressPercent: progressPercent || 0,
            isCompleted: isCompleted || false,
            deviceType: deviceType || 'Desktop'
        });

        // Update movie view count
        await executeQuery(`
            UPDATE Movies SET ViewCount = ViewCount + 1 WHERE MovieID = @movieId
        `, { movieId });

        res.json({
            success: true,
            message: 'Watch history updated'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
