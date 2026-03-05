import axios from 'axios';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

export const callAI = async (endpoint, data) => {
    try {
        const response = await axios.post(`${AI_SERVICE_URL}${endpoint}`, data);
        return response.data;
    } catch (err) {
        console.error(`AI service call failed on ${endpoint}:`, err.message);
        throw new Error('AI service unreachable');
    }
};

export const chatWithAI = async (req, res) => {
    const { history, action, question } = req.body;

    try {
        let endpoint = '';
        const data = { history };

        if (action === 'summarize') endpoint = '/ai/summarize';
        else if (action === 'suggest') endpoint = '/ai/suggest-reply';
        else if (action === 'moderate') endpoint = '/ai/moderate';
        else if (action === 'actions') endpoint = '/ai/action-items';
        else if (action === 'minutes') endpoint = '/ai/meeting-minutes';
        else if (action === 'detect-tasks') endpoint = '/ai/detect-tasks';
        else if (action === 'smart-search') {
            endpoint = '/ai/smart-search';
            data.query = question;
        } else if (action === 'ask') {
            endpoint = '/ai/ask-question';
            data.question = question;
        } else if (action === 'search') {
            endpoint = '/ai/query-messages';
            data.query = question;
        } else if (action === 'knowledge') {
            endpoint = '/ai/knowledge-query';
            data.query = question;
        } else if (action === 'process-doc') {
            endpoint = '/ai/process-document';
            data.content = question;
        } else if (action === 'transcribe') {
            endpoint = '/ai/transcribe';
        } else if (action === 'memory') {
            endpoint = '/ai/context-memory';
        }

        if (!endpoint) endpoint = '/ai/summarize';

        const result = await callAI(endpoint, data);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'AI processing failed' });
    }
};
