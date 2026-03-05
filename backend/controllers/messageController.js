import pool from '../database/db.js';

// Get messages between two users within the organization (with pagination)
export const getMessageHistory = async (req, res) => {
    const { contactId } = req.params;
    const { limit = 50, offset = 0 } = req.query;
    const userId = req.user.id;
    const orgId = req.user.organization_id;

    try {
        const messages = await pool.query(
            `SELECT * FROM messages 
             WHERE organization_id = $1 AND (
                (sender_id = $2 AND receiver_id = $3) 
                OR (sender_id = $3 AND receiver_id = $2)
             )
             ORDER BY created_at DESC 
             LIMIT $4 OFFSET $5`,
            [orgId, userId, contactId, limit, offset]
        );
        // Reverse for chronological order in frontend
        res.json(messages.rows.reverse());
    } catch (err) {
        console.error('Fetch history error:', err.message);
        res.status(500).send('Server Error');
    }
};

// Search messages in the current organization
export const searchMessages = async (req, res) => {
    const { query } = req.query;
    const orgId = req.user.organization_id;

    try {
        const results = await pool.query(
            `SELECT m.*, u.username as sender_name 
             FROM messages m
             JOIN users u ON m.sender_id = u.id
             WHERE m.organization_id = $1
             AND m.message_content ILIKE $2
             ORDER BY m.created_at DESC`,
            [orgId, `%${query}%`]
        );
        res.json(results.rows);
    } catch (err) {
        console.error('Message search error:', err.message);
        res.status(500).send('Server Error');
    }
};

// Get user list for organization workspace
export const getAllUsers = async (req, res) => {
    const orgId = req.user.organization_id;
    const userId = req.user.id;
    console.log(`[DEBUG] Fetching users for Org: ${orgId}, User: ${userId}`);
    try {
        const users = await pool.query(
            'SELECT id, username, email FROM users WHERE organization_id = $1 AND id != $2',
            [orgId, userId]
        );
        console.log(`[DEBUG] Found ${users.rows.length} users`);
        res.json(users.rows);
    } catch (err) {
        console.error('Fetch users error:', err.message);
        res.status(500).send('Server Error');
    }
};
