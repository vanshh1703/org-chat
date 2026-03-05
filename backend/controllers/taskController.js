import pool from '../database/db.js';

// Get all tasks (optionally filtered by channel) within the organization
export const getTasks = async (req, res) => {
    const { channel_id } = req.query;
    try {
        let query = `SELECT t.*, u.username as assignee_name 
                     FROM tasks t 
                     LEFT JOIN users u ON t.assignee_id = u.id 
                     WHERE t.organization_id = $1`;
        let params = [req.user.organization_id];

        if (channel_id) {
            query += ' AND t.channel_id = $2';
            params.push(channel_id);
        }

        query += ' ORDER BY t.created_at DESC';
        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Create a task manually or from AI within the organization
export const createTask = async (req, res) => {
    const { title, description, assignee_id, channel_id, message_id, deadline } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO tasks (title, description, assignee_id, channel_id, message_id, deadline, organization_id) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [title, description, assignee_id, channel_id, message_id, deadline, req.user.organization_id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Update task status (Kanban movement)
export const updateTaskStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        const result = await pool.query(
            'UPDATE tasks SET status = $1 WHERE id = $2 AND organization_id = $3 RETURNING *',
            [status, id, req.user.organization_id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Delete a task
export const deleteTask = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM tasks WHERE id = $1 AND organization_id = $2', [id, req.user.organization_id]);
        res.json({ msg: 'Task deleted' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
