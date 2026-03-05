import pool from '../database/db.js';

// Aggregated Stats for Admin Panel within user organization
export const getStats = async (req, res) => {
    const orgId = req.user.organization_id;
    try {
        // 1. Total Messages in Org
        const msgRes = await pool.query('SELECT COUNT(*) as total FROM messages WHERE organization_id = $1', [orgId]);

        // 2. Daily Activity (last 7 days in Org)
        const activityRes = await pool.query(
            `SELECT DATE(m.created_at) as date, COUNT(m.id) as count 
             FROM messages m
             WHERE m.organization_id = $1 AND m.created_at > now() - interval '7 days'
             GROUP BY DATE(m.created_at) 
             ORDER BY DATE(m.created_at) ASC`,
            [orgId]
        );

        // 3. User distribution (Active vs Inactive in Org)
        const userRes = await pool.query(
            `SELECT is_active, COUNT(*) as count 
             FROM users 
             WHERE organization_id = $1
             GROUP BY is_active`,
            [orgId]
        );

        // 4. Most active channels in Org
        const channelRes = await pool.query(
            `SELECT c.name, COUNT(m.id) as msg_count 
             FROM channels c
             LEFT JOIN messages m ON c.id = m.channel_id
             WHERE c.organization_id = $1
             GROUP BY c.id
             ORDER BY msg_count DESC
             LIMIT 5`,
            [orgId]
        );

        res.json({
            total_messages: msgRes.rows[0].total,
            daily_activity: activityRes.rows,
            user_dist: userRes.rows,
            popular_channels: channelRes.rows
        });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
