import pool from '../database/db.js';

// Get all users
export const getUsers = async (req, res) => {
    try {
        const users = await pool.query('SELECT id, username, email, role, is_active, created_at FROM users ORDER BY created_at DESC');
        res.json(users.rows);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Update user status (active/deactive)
export const toggleUserStatus = async (req, res) => {
    const { id } = req.params;
    const { is_active } = req.body;
    try {
        await pool.query('UPDATE users SET is_active = $1 WHERE id = $2', [is_active, id]);
        res.json({ msg: 'User status updated' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Update user role
export const updateUserRole = async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    try {
        await pool.query('UPDATE users SET role = $1 WHERE id = $2', [role, id]);
        res.json({ msg: 'User role updated' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Get flagged messages
export const getFlaggedMessages = async (req, res) => {
    try {
        const messages = await pool.query(
            `SELECT m.*, u.username as sender_name 
             FROM messages m 
             JOIN users u ON m.sender_id = u.id 
             WHERE m.is_flagged = TRUE 
             ORDER BY m.created_at DESC`
        );
        res.json(messages.rows);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Clear flag
export const clearFlag = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('UPDATE messages SET is_flagged = FALSE WHERE id = $1', [id]);
        res.json({ msg: 'Message flag cleared' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Delete flagged message
export const deleteMessage = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM messages WHERE id = $1', [id]);
        res.json({ msg: 'Message deleted' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
