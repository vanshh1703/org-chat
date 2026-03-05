import express from 'express';
import { check, validationResult } from 'express-validator';
import pool from '../database/db.js';
import { getActivities, addActivity, updateActivity, deleteActivity } from '../controllers/activityController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

const validateActivity = [
    check('title', 'Title is required').not().isEmpty(),
];

// @route   GET api/activities
// @desc    Get user activities
// @access  Private
router.get('/', authMiddleware, getActivities);

// @route   POST api/activities
// @desc    Create activity
// @access  Private
router.post('/', [authMiddleware, validateActivity], (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}, addActivity);

// @route   PUT api/activities/:id
// @desc    Update activity
// @access  Private
router.put('/:id', [authMiddleware, validateActivity], (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}, updateActivity);

// @route   DELETE api/activities/:id
// @desc    Delete activity
// @access  Private
router.delete('/:id', authMiddleware, deleteActivity);

// @route   GET api/activities/notifications
// @desc    Get user notifications
// @access  Private
router.get('/notifications', authMiddleware, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

export default router;
