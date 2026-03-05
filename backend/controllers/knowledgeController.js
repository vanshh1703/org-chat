import pool from '../database/db.js';
import axios from 'axios';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Upload/Add document to knowledge base
export const addDocument = async (req, res) => {
    const { title, content, file_path, doc_type } = req.body;
    const orgId = req.user.organization_id;

    try {
        const result = await pool.query(
            'INSERT INTO knowledge_documents (organization_id, title, content, file_path, doc_type) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [orgId, title, content, file_path, doc_type]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Search across all organization documents via AI
export const searchKnowledge = async (req, res) => {
    const { query } = req.body;
    const orgId = req.user.organization_id;

    try {
        // 1. Fetch relevant documents first (simple text match for simulation)
        const docs = await pool.query(
            'SELECT title, content FROM knowledge_documents WHERE organization_id = $1',
            [orgId]
        );

        // 2. Call AI Service for RAG-like response
        const aiRes = await axios.post(`${AI_SERVICE_URL}/ai/knowledge-query`, {
            query,
            documents: docs.rows
        });

        res.json(aiRes.data);
    } catch (err) {
        console.error('KB Search error:', err);
        res.status(500).send('AI Node Retrieval Error');
    }
};

// Get all documents for the organization
export const getDocuments = async (req, res) => {
    const orgId = req.user.organization_id;
    try {
        const result = await pool.query(
            'SELECT * FROM knowledge_documents WHERE organization_id = $1 ORDER BY created_at DESC',
            [orgId]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Process an uploaded file (PDF/Docx/Txt)
export const processDocument = async (req, res) => {
    // In a real app, multer would have saved the file. 
    // We send content to AI for summarization.
    const { title, raw_content, type } = req.body;
    const orgId = req.user.organization_id;

    try {
        const aiRes = await axios.post(`${AI_SERVICE_URL}/ai/process-document`, {
            content: raw_content,
            doc_type: type
        });

        // Store summary/processed version
        const result = await pool.query(
            'INSERT INTO knowledge_documents (organization_id, title, content, doc_type) VALUES ($1, $2, $3, $4) RETURNING *',
            [orgId, title, aiRes.data.summary, type]
        );

        res.json({ ...result.rows[0], insights: aiRes.data.insights });
    } catch (err) {
        res.status(500).send('Document Processing Failed');
    }
};
