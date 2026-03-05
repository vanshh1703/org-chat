# OrgChat AI: Enterprise Neural Workspace

**OrgChat AI** is a production-level, AI-powered communication platform designed for modern organizations. Built with a high-performance stack (React, Node.js, PostgreSQL, WebSockets, and FastAPI), it provides a secure, multi-tenant environment for intelligent collaboration.

---

## 🏗️ System Architecture

```mermaid
graph TD
    User((User)) -->|HTTPS/WSS| Frontend[React + Vite + Tailwind]
    Frontend -->|API Requests| Backend[Node.js + Express]
    Frontend <-->|Real-time| Sockets[Socket.IO]
    Backend -->|Queries| DB[(PostgreSQL)]
    Backend -->|Task/NLP| AI[Python FastAPI Service]
    AI -->|RAG| KB[(Knowledge Base)]
    AI -->|Parsing| Docs[PDF/Docx Parser]
```

---

## 🌟 Key Features (Milestone 6)

### 1. Multi-Tenant Workspaces
- **Workspace Isolation**: Strict data separation between organizations.
- **Organization Settings**: Custom domains and organizational scaling.

### 2. AI Knowledge Base & RAG
- **Deep Indexing**: Upload PDF, TXT, and Docx files for organizational intelligence.
- **Neural Search**: Ask natural language questions about organization-specific data.
- **Document Chat**: Engage in real-time Q&A with specific assets.

### 3. Intelligent Collaboration
- **AI Task Boards**: Automated task detection from chat with Kanban integration.
- **Conversation Memory**: AI remembers summarized context from long-term history.
- **Smart Replies**: Context-aware response suggestions for lightning-fast communication.

### 4. Enterprise-Grade Foundation
- **Real-time Engine**: Powered by WebSockets for instant message and event broadcasting.
- **RBAC Security**: Admin, Manager, and Employee roles with specific permissions.
- **Analytics**: Deep visual insights into organization engagement and productivity.

---

## 🚀 Deployment (Docker)

To launch the entire stack in production mode:

```bash
docker-compose up --build
```

The stack includes:
- **Database**: PostgreSQL 15
- **Backend**: Node.js API (Port 5000)
- **AI Node**: Python FastAPI (Port 8000)
- **Frontend**: Nginx + React Build (Port 80)

---

## 📁 Technical Roadmap

| Milestone | Status | Focus |
| :--- | :--- | :--- |
| **M1** | ✅ | Base Infrastructure & Env Setup |
| **M2** | ✅ | Auth & CRUD Operations |
| **M3** | ✅ | Real-time Chat & AI Assistant |
| **M4** | ✅ | Admin Panel & Security |
| **M5** | ✅ | Kanban & Analytics |
| **M6** | 🚀 | **Knowledge Base & Workspaces** |

---

## 🛠️ Performance & Scalability
- **Pagination**: Optimized history retrieval using LIMIT/OFFSET.
- **Caching**: Intelligent message buffering in the active workspace.
- **Isolation**: Tenant-level query optimization for PostgreSQL.

---

## 📞 Support & Documentation
For full API documentation or specialized AI node configuration, please refer to the `/docs` folder or contact the system administrator.
