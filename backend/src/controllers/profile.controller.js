const User = require('../models/user.model');
const db = require('../config/database');

exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const [user] = await db.execute(
            'SELECT id, email, role, firstName, lastName, createdAt FROM users WHERE id = ?',
            [userId]
        );

        if (!user[0]) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Don't send password in response
        delete user[0].password;
        res.json(user[0]);
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ message: 'Error retrieving profile' });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { firstName, lastName } = req.body;

        // Validate input
        if (!firstName && !lastName) {
            return res.status(400).json({ message: 'No updates provided' });
        }

        const success = await User.updateProfile(userId, { firstName, lastName });
        
        if (!success) {
            return res.status(400).json({ message: 'No changes made to profile' });
        }

        res.json({ 
            message: 'Profile updated successfully',
            updates: { firstName, lastName }
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ message: 'Error updating profile' });
    }
};