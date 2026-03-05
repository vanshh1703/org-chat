import pool from '../database/db.js';

// Get all public channels + private ones user belongs to within the current organization
export const getChannels = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT c.* FROM channels c
             LEFT JOIN channel_members cm ON c.id = cm.channel_id AND cm.user_id = $1
             WHERE (c.is_private = FALSE OR cm.user_id = $1) AND c.organization_id = $2
             ORDER BY c.name ASC`,
            [req.user.id, req.user.organization_id]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Create a new channel within the user's organization
export const createChannel = async (req, res) => {
    const { name, description, is_private } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO channels (name, description, is_private, created_by, organization_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [name, description, is_private, req.user.id, req.user.organization_id]
        );
        const channel = result.rows[0];

        // Auto-join creator as admin
        await pool.query(
            'INSERT INTO channel_members (channel_id, user_id, role) VALUES ($1, $2, $3)',
            [channel.id, req.user.id, 'admin']
        );

        res.json(channel);
    } catch (err) {
        if (err.code === '23505') return res.status(400).json({ msg: 'Channel name already exists' });
        res.status(500).send('Server Error');
    }
};

// Join a public channel
export const joinChannel = async (req, res) => {
    const { id } = req.params;
    try {
        // Validation: Verify channel exists and belongs to user organization
        const channelCheck = await pool.query('SELECT organization_id FROM channels WHERE id = $1', [id]);
        if (channelCheck.rows.length === 0 || channelCheck.rows[0].organization_id !== req.user.organization_id) {
            return res.status(404).json({ msg: 'Channel not found in this organization' });
        }

        await pool.query(
            'INSERT INTO channel_members (channel_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [id, req.user.id]
        );
        res.json({ msg: 'Joined channel' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Get channel messages
export const getChannelMessages = async (req, res) => {
    const { id } = req.params;
    try {
        // Validation: Verify channel belongs to user organization
        const channelCheck = await pool.query('SELECT organization_id FROM channels WHERE id = $1', [id]);
        if (channelCheck.rows.length === 0 || channelCheck.rows[0].organization_id !== req.user.organization_id) {
            return res.status(404).json({ msg: 'Channel history restricted' });
        }

        const result = await pool.query(
            `SELECT m.*, u.username as sender_name 
             FROM messages m 
             JOIN users u ON m.sender_id = u.id 
             WHERE m.channel_id = $1 
             ORDER BY m.created_at ASC`,
            [id]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
