from fastapi import FastAPI, Body, HTTPException
from typing import List, Dict, Optional
import os
import re

app = FastAPI()

@app.get("/ai/health")
def health_check():
    return {"status": "AI service Milestone 4 ready"}

@app.post("/ai/summarize")
def summarize_conversation(history: List[Dict] = Body(...)):
    """
    Summarizes a conversation based on the provided history.
    """
    if not history:
        return {"summary": "No conversation history found to summarize."}
        
    all_text = " ".join([m['message_content'] for m in history])
    
    # Placeholder: Simple first 200 chars summarization
    summary = f"Discussion about {len(history)} messages. Main focus: {all_text[:200]}..."
    return {"summary": summary}

@app.post("/ai/moderate")
def moderate_message(message_content: str = Body(...)):
    """
    Checks for toxic or inappropriate content.
    """
    # Placeholder: Simple keyword moderation
    toxic_keywords = ['hate', 'abuse', 'stupid', 'idiot', 'spam']
    flagged = any(word in message_content.lower() for word in toxic_keywords)
    
    reason = "Inappropriate content detected" if flagged else "Clear"
    return {"is_flagged": flagged, "reason": reason}

@app.post("/ai/action-items")
def extract_action_items(history: List[Dict] = Body(...)):
    """
    Extracts tasks or action items from the conversation.
    """
    action_keywords = ['do', 'assign', 'task', 'fix', 'finish', 'deadline', 'call', 'meeting', 'send']
    items = []
    
    for m in history:
        content = m['message_content'].lower()
        if any(keyword in content for keyword in action_keywords):
            items.append(m['message_content'])
            
    return {"action_items": items[:5], "count": len(items)}

@app.post("/ai/meeting-minutes")
def generate_minutes(history: List[Dict] = Body(...)):
    """
    Generates structured meeting minutes.
    """
    if not history:
        return {"minutes": "No minutes generated."}

    summary = summarize_conversation(history)['summary']
    actions = extract_action_items(history)['action_items']
    
    minutes = f"""
    ### MEETING MINUTES
    **Summary**: {summary}
    **Action Items**:
    - {" ".join(actions) if actions else "None recorded."}
    **Participants**: {len(set([m['sender_id'] for m in history]))}
    """
    return {"minutes": minutes}

@app.post("/ai/suggest-reply")
def suggest_reply(history: List[Dict] = Body(...)):
    """
    Suggests quick replies based on conversation context.
    """
    if not history:
        return {"suggestions": ["Hello!", "How can I help?", "Hey there."]}
        
    last_msg = history[-1]['message_content'].lower()
    
    # Contextual Logic
    if "deadline" in last_msg or "when" in last_msg:
        replies = ["I'm on it!", "Checking the schedule.", "Let me get back to you soon."]
    elif "thanks" in last_msg or "thank you" in last_msg:
        replies = ["You're welcome!", "Anytime!", "Glad to help."]
    elif "meeting" in last_msg or "call" in last_msg:
        replies = ["I'll be there.", "Can we reschedule?", "Send me the link."]
    elif "?" in last_msg:
        replies = ["Good question.", "Let me investigate.", "I'm not sure yet."]
    else:
        replies = ["Noted.", "Acknowledged.", "Will do."]
        
    return {"suggestions": replies}

@app.post("/ai/detect-tasks")
def detect_tasks(message_content: str = Body(...)):
    """
    Automatically detects tasks in a message.
    Example: 'John please finish the UI by tomorrow'
    """
    # Simple simulation of task extraction
    patterns = [
        r"(?:please )?(\w+) (?:should |must |to )?(\w+ .*)",
        r"(?:task|todo):\s*(.*)",
        r"assign (.*) to (\w+)"
    ]
    
    extracted = []
    for pattern in patterns:
        match = re.search(pattern, message_content, re.IGNORECASE)
        if match:
            extracted.append({
                "title": match.group(0),
                "potential_assignee": match.groups()[0] if len(match.groups()) > 0 else None
            })
            
    return {"tasks": extracted}

@app.post("/ai/smart-search")
def smart_search(query: str = Body(...)):
    """
    Natural language search mapping.
    Maps "messages about deadlines" -> keywords like "deadline", "date", "due".
    """
    mapping = {
        "deadline": ["deadline", "due", "date", "time", "finish"],
        "project": ["project", "work", "task", "progress"],
        "meeting": ["meeting", "call", "zoom", "sync"],
        "bug": ["bug", "fix", "issue", "error", "broken"]
    }
    
    keywords = []
    for key, vals in mapping.items():
        if key in query.lower():
            keywords.extend(vals)
            
    return {"keywords": list(set(keywords)) if keywords else [query]}

@app.post("/ai/knowledge-query")
def knowledge_query(payload: Dict = Body(...)):
    """
    RAG Simulation: Searches documents for an answer to a query.
    """
    query = payload.get('query', '').lower()
    docs = payload.get('documents', [])
    
    # Simple semantic search simulation
    relevant_text = ""
    for doc in docs:
        if any(word in doc['content'].lower() for word in query.split()):
            relevant_text += doc['content'] + "\n"
            
    if not relevant_text:
        return {"answer": "I couldn't find specific information in the organization knowledge base for that query."}
        
    # Generate answer from relevant text
    return {"answer": f"Based on organization records: {relevant_text[:300]}..."}

@app.post("/ai/process-document")
def process_document(payload: Dict = Body(...)):
    """
    Simulates reading and summarizing a document.
    """
    content = payload.get('content', '')
    doc_type = payload.get('doc_type', 'txt')
    
    summary = f"Summary of {doc_type} document: {content[:150]}..."
    insights = [f"Key finding in {doc_type} regarding {content[:20]}", "Action item detected"]
    
    return {"summary": summary, "insights": insights}

@app.post("/ai/transcribe")
def transcribe_voice(payload: Dict = Body(...)):
    """
    Simulates Voice-to-Text conversion.
    """
    # In reality, this would use Whisper on audio bytes.
    return {"text": "Voice transcript: This is a simulated transcription of the audio file."}

@app.post("/ai/context-memory")
def conversation_memory(history: List[Dict] = Body(...)):
    """
    Summarizes long-term context to be stored as 'Memory'.
    """
    summary = summarize_conversation(history)['summary']
    keywords = smart_search(" ".join([m['message_content'] for m in history]))['keywords']
    
    return {"memory_summary": summary, "keywords": keywords}
