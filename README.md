# Agent Workflow Console
AI-assisted portfolio prototype, November 2026. Angular standalone UI and FastAPI SSE API.
Run backend: `pip install -r requirements.txt` then `uvicorn backend:app`.
The Angular CLI application proxies /api to localhost:8000 during development.
Domain policy is isolated in retrieve/events, transport in FastAPI, presentation in Angular.
This is lexical retrieval and deterministic source-grounded response generation, not an LLM deployment.
Events use AG-UI-style names and SSE framing. Full SDK compliance is not verified.
Labelled controls, live status, focus indicators and responsive sizing are implemented. WCAG compliance is not audited.
No Azure deployment, Grafana/Loki/Mimir integration, authentication or production banking data.

Frontend: npm install, npm run build, npm start. Angular production build and three backend policy tests verified locally. Run backend checks with `python -m unittest test_policy.py`. GitHub Actions repeats the build and tests.
