-- Extension for full text search (optional but good for future)
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Messages Table
CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    sender_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    receiver_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    message_content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for efficient message fetching between two users
CREATE INDEX IF NOT EXISTS idx_messages_conversation 
ON messages (sender_id, receiver_id, created_at);

-- GIN index for keyword search on messages
CREATE INDEX IF NOT EXISTS idx_messages_content 
ON messages USING gin (message_content gin_trgm_ops);
