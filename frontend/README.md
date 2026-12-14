# MoksZen frontend

React 19 + Vite frontend. In Docker production, Nginx serves `dist` and proxies `/api/*` to the backend container. Keep `VITE_API_BASE_URL` empty for this same-origin setup.
