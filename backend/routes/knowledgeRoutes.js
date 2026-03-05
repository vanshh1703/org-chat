import express from 'express';
import { addDocument, searchKnowledge, getDocuments, processDocument } from '../controllers/knowledgeController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// GET api/knowledge
router.get('/', authMiddleware, getDocuments);

// POST api/knowledge/add
router.post('/add', authMiddleware, addDocument);

// POST api/knowledge/search
router.post('/search', authMiddleware, searchKnowledge);

// POST api/knowledge/process
router.post('/process', authMiddleware, processDocument);

export default router;
