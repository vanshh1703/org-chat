import jwt from 'jsonwebtoken';
import pool from '../database/db.js';

const authMiddleware = async (req, res, next) => {
    // Get token from header
    const token = req.header('x-auth-token');

    // Check if no token
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // Verify token
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

        // Fetch latest role, status, and org
        const userRes = await pool.query('SELECT role, is_active, organization_id FROM users WHERE id = $1', [decoded.user.id]);
        if (userRes.rows.length === 0 || !userRes.rows[0].is_active) {
            return res.status(401).json({ msg: 'User account is inactive or not found' });
        }

        req.user = {
            ...decoded.user,
            role: userRes.rows[0].role,
            organization_id: userRes.rows[0].organization_id
        };
        next();
    } catch (err) {
        res.status(411).json({ msg: 'Token is not valid' });
    }
};

export default authMiddleware;
