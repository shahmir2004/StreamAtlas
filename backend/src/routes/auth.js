/**
 * Authentication Routes
 */

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { executeQuery } = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// POST /api/auth/register - Register new user
router.post('/register', async (req, res, next) => {
    try {
        const { email, password, firstName, lastName, dateOfBirth, phoneNumber } = req.body;

        // Validate required fields
        if (!email || !password || !firstName || !lastName) {
            return res.status(400).json({
                success: false,
                message: 'Email, password, first name, and last name are required'
            });
        }

        // Check if user already exists
        const existingUser = await executeQuery(
            'SELECT UserID FROM Users WHERE Email = @email',
            { email }
        );

        if (existingUser.recordset.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Insert new user
        const result = await executeQuery(`
            INSERT INTO Users (Email, PasswordHash, FirstName, LastName, DateOfBirth, PhoneNumber)
            OUTPUT INSERTED.UserID
            VALUES (@email, @passwordHash, @firstName, @lastName, @dateOfBirth, @phoneNumber)
        `, {
            email,
            passwordHash,
            firstName,
            lastName,
            dateOfBirth: dateOfBirth || null,
            phoneNumber: phoneNumber || null
        });

        const userId = result.recordset[0].UserID;

        // Generate JWT token
        const token = jwt.sign(
            { userId, email },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                userId,
                email,
                firstName,
                lastName,
                token
            }
        });
    } catch (error) {
        next(error);
    }
});

// POST /api/auth/login - Login user
router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Find user
        const result = await executeQuery(`
            SELECT UserID, Email, PasswordHash, FirstName, LastName, IsActive, IsAdmin
            FROM Users
            WHERE Email = @email
        `, { email });

        if (result.recordset.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const user = result.recordset[0];

        // Check if user is active
        if (!user.IsActive) {
            return res.status(403).json({
                success: false,
                message: 'Account is deactivated'
            });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.PasswordHash);

        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { 
                userId: user.UserID, 
                email: user.Email,
                isAdmin: user.IsAdmin 
            },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                userId: user.UserID,
                email: user.Email,
                firstName: user.FirstName,
                lastName: user.LastName,
                isAdmin: user.IsAdmin,
                token
            }
        });
    } catch (error) {
        next(error);
    }
});

// POST /api/auth/change-password - Change password
router.post('/change-password', async (req, res, next) => {
    try {
        const { email, currentPassword, newPassword } = req.body;

        // Validate required fields
        if (!email || !currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Email, current password, and new password are required'
            });
        }

        // Find user
        const result = await executeQuery(
            'SELECT UserID, PasswordHash FROM Users WHERE Email = @email AND IsActive = 1',
            { email }
        );

        if (result.recordset.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const user = result.recordset[0];

        // Verify current password
        const isValidPassword = await bcrypt.compare(currentPassword, user.PasswordHash);

        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: 'Current password is incorrect'
            });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const newPasswordHash = await bcrypt.hash(newPassword, salt);

        // Update password
        await executeQuery(`
            UPDATE Users 
            SET PasswordHash = @newPasswordHash, UpdatedAt = GETDATE()
            WHERE UserID = @userId
        `, { newPasswordHash, userId: user.UserID });

        res.json({
            success: true,
            message: 'Password changed successfully'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
