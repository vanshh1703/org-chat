-- Milestone 6 SQL Schema: Enterprise Multi-Tenancy & Knowledge Base

-- 1. Organizations (Workspaces)
CREATE TABLE IF NOT EXISTS organizations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(255) UNIQUE,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Add organization_id to core tables for strict data isolation
ALTER TABLE users ADD COLUMN IF NOT EXISTS organization_id INTEGER REFERENCES organizations(id);
ALTER TABLE channels ADD COLUMN IF NOT EXISTS organization_id INTEGER REFERENCES organizations(id);
ALTER TABLE messages ADD COLUMN IF NOT EXISTS organization_id INTEGER REFERENCES organizations(id);
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS organization_id INTEGER REFERENCES organizations(id);
ALTER TABLE notifications ADD COLUMN IF NOT EXISTS organization_id INTEGER REFERENCES organizations(id);

-- 3. Knowledge Base Documents
CREATE TABLE IF NOT EXISTS knowledge_documents (
    id SERIAL PRIMARY KEY,
    organization_id INTEGER REFERENCES organizations(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    file_path VARCHAR(255),
    doc_type VARCHAR(50) DEFAULT 'txt', -- txt, pdf, docx, note
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Conversation Memory (Summarized Context)
CREATE TABLE IF NOT EXISTS conversation_memory (
    id SERIAL PRIMARY KEY,
    organization_id INTEGER REFERENCES organizations(id) ON DELETE CASCADE,
    channel_id INTEGER REFERENCES channels(id) ON DELETE SET NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    summary_text TEXT NOT NULL,
    keywords JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Track more activity types
ALTER TABLE activities ADD COLUMN IF NOT EXISTS organization_id INTEGER REFERENCES organizations(id);

-- 6. Initial Seed Data
INSERT INTO organizations (name, domain) VALUES ('OrgChat Headquarters', 'orgchat.ai') ON CONFLICT DO NOTHING;

-- Update existing users and channels to the default organization (assume ID 1 for now)
UPDATE users SET organization_id = 1 WHERE organization_id IS NULL;
UPDATE channels SET organization_id = 1 WHERE organization_id IS NULL;
UPDATE messages SET organization_id = 1 WHERE organization_id IS NULL;
UPDATE tasks SET organization_id = 1 WHERE organization_id IS NULL;
UPDATE notifications SET organization_id = 1 WHERE organization_id IS NULL;
