const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    static async create(email, password, role, firstName, lastName) {
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const [result] = await db.execute(
                'INSERT INTO users (email, password, role, firstName, lastName) VALUES (?, ?, ?, ?, ?)',
                [email, hashedPassword, role, firstName, lastName]
            );
            return result.insertId;
        } catch (error) {
            throw error;
        }
    }

    static async findByEmail(email) {
        try {
            const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
            return users[0];
        } catch (error) {
            throw error;
        }
    }

    static async updateProfile(userId, updates) {
        try {
            const validUpdates = {};
            ['firstName', 'lastName'].forEach(field => {
                if (updates[field]) validUpdates[field] = updates[field];
            });

            if (Object.keys(validUpdates).length === 0) return false;

            const setClause = Object.keys(validUpdates)
                .map(key => `${key} = ?`)
                .join(', ');
            const values = [...Object.values(validUpdates), userId];

            const [result] = await db.execute(
                `UPDATE users SET ${setClause} WHERE id = ?`,
                values
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = User;