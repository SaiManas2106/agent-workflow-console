from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
import json
app=FastAPI()
DOCS=[{"id":"access","text":"Access changes require an owner approval and an audit record."},{"id":"incident","text":"Report incidents with reproduction steps and observed impact."}]
class Query(BaseModel):
    question:str=Field(min_length=1,max_length=1000)
def retrieve(question):
    words=set(question.lower().split())
    return [d for d in DOCS if words & set(d['text'].lower().split())]
def events(question):
    sources=retrieve(question)
    yield {"type":"RUN_STARTED","threadId":"demo","runId":"local"}
    yield {"type":"TEXT_MESSAGE_START","messageId":"answer","role":"assistant"}
    answer=" ".join(d['text'] for d in sources) if sources else "No matching source. Ask a person to review this request."
    yield {"type":"TEXT_MESSAGE_CONTENT","messageId":"answer","delta":answer}
    yield {"type":"TEXT_MESSAGE_END","messageId":"answer"}
    yield {"type":"CUSTOM","name":"sources","value":sources}
    yield {"type":"RUN_FINISHED","threadId":"demo","runId":"local"}
@app.post('/api/chat')
def chat(q:Query):
    return StreamingResponse(('data: '+json.dumps(e)+'\n\n' for e in events(q.question)),media_type='text/event-stream')
