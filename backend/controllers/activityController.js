import pool from '../database/db.js';

// Get all activities for a user
export const getActivities = async (req, res) => {
    try {
        const activities = await pool.query(
            'SELECT * FROM activities WHERE user_id = $1 ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json(activities.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Add an activity
export const addActivity = async (req, res) => {
    const { title, description, priority, status } = req.body;

    try {
        const newActivity = await pool.query(
            'INSERT INTO activities (user_id, title, description, priority, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [req.user.id, title, description, priority, status]
        );
        res.json(newActivity.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update an activity
export const updateActivity = async (req, res) => {
    const { id } = req.params;
    const { title, description, priority, status } = req.body;

    try {
        // Check if activity belongs to user
        let activity = await pool.query('SELECT * FROM activities WHERE id = $1 AND user_id = $2', [id, req.user.id]);
        if (activity.rows.length === 0) {
            return res.status(404).json({ msg: 'Activity not found' });
        }

        const updatedActivity = await pool.query(
            'UPDATE activities SET title = $1, description = $2, priority = $3, status = $4, updated_at = NOW() WHERE id = $5 AND user_id = $6 RETURNING *',
            [title, description, priority, status, id, req.user.id]
        );
        res.json(updatedActivity.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete an activity
export const deleteActivity = async (req, res) => {
    const { id } = req.params;

    try {
        // Check if activity belongs to user
        let activity = await pool.query('SELECT * FROM activities WHERE id = $1 AND user_id = $2', [id, req.user.id]);
        if (activity.rows.length === 0) {
            return res.status(404).json({ msg: 'Activity not found' });
        }

        await pool.query('DELETE FROM activities WHERE id = $1 AND user_id = $2', [id, req.user.id]);
        res.json({ msg: 'Activity removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
