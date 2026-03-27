# StudyMind AI — Smart Study Planner + Scheduler

A full-stack AI-powered study planning and scheduling web application.

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | HTML5, CSS3 (custom design system), Vanilla JavaScript |
| Backend   | Node.js 18+, Express.js             |
| Database  | MongoDB + Mongoose ODM              |
| AI        | Anthropic Claude API (optional)     |

---

## Features

- **📚 Subject Management** — Track subjects with emoji, color, deadlines & progress
- **✅ Smart Task Manager** — Priority levels, due dates, duration estimates, filtering
- **📅 Weekly Schedule** — Drag-drop style visual timetable builder
- **🤖 AI Planner** — Auto-generates optimized study plans; AI chat assistant
- **🍅 Pomodoro Timer** — Configurable focus/break timer with session logging
- **📊 Analytics** — Completion rates, heatmap, per-subject hours, weekly trends
- **🔥 Streak Tracker** — Daily study streak calendar (last 28 days)
- **⚙️ Settings** — Profile, learning style, notification preferences

---

## Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env — set MONGO_URI and optionally ANTHROPIC_API_KEY
```

### 3. Seed sample data (optional)
```bash
npm run seed
```

### 4. Start server
```bash
npm run dev        # development (nodemon auto-reload)
npm start          # production
```

Open `http://localhost:5000` in your browser.

> **No backend?** The `index.html` works completely standalone using `localStorage` as its database — just open it in a browser!

---

## API Endpoints

### Subjects
| Method | Endpoint            | Description               |
|--------|---------------------|---------------------------|
| GET    | /api/subjects       | List all subjects         |
| GET    | /api/subjects/:id   | Get one subject           |
| POST   | /api/subjects       | Create subject            |
| PUT    | /api/subjects/:id   | Update subject            |
| DELETE | /api/subjects/:id   | Delete subject + tasks    |

### Tasks
| Method | Endpoint                | Description              |
|--------|-------------------------|--------------------------|
| GET    | /api/tasks              | List tasks (filterable)  |
| GET    | /api/tasks/:id          | Get one task             |
| POST   | /api/tasks              | Create task              |
| PUT    | /api/tasks/:id          | Update / toggle done     |
| DELETE | /api/tasks/:id          | Delete task              |
| POST   | /api/tasks/bulk-complete| Complete multiple tasks  |

### Sessions (Schedule)
| Method | Endpoint                     | Description           |
|--------|------------------------------|-----------------------|
| GET    | /api/sessions                | Weekly sessions       |
| POST   | /api/sessions                | Add session           |
| PUT    | /api/sessions/:id            | Update session        |
| DELETE | /api/sessions/:id            | Remove session        |
| POST   | /api/sessions/pomodoro       | Log Pomodoro session  |
| GET    | /api/sessions/pomodoro/history| Pomodoro history     |

### Analytics
| Method | Endpoint               | Description            |
|--------|------------------------|------------------------|
| GET    | /api/analytics/summary | Overall stats          |
| GET    | /api/analytics/heatmap | 28-day activity data   |
| GET    | /api/analytics/weekly  | Hours per day this week|
| GET    | /api/analytics/subjects| Per-subject analytics  |

### AI
| Method | Endpoint            | Description                     |
|--------|---------------------|---------------------------------|
| POST   | /api/ai/plan        | Generate AI study plan          |
| GET    | /api/ai/suggestions | Smart suggestions                |
| POST   | /api/ai/chat        | Chat with AI assistant           |

---

## Project Structure

```
studymind-ai/
├── server.js               # Express app entry point
├── package.json
├── .env.example
├── models/
│   ├── Subject.js          # Subject schema
│   ├── Task.js             # Task schema
│   └── Session.js          # Session + Pomodoro schemas
├── routes/
│   ├── subjects.js
│   ├── tasks.js
│   ├── sessions.js
│   ├── analytics.js
│   └── ai.js               # AI plan + chat endpoints
├── script/
│   └── seed.js             # Sample data seeder
└── public/
    └── index.html          # Frontend (drop here for serving)
```

---

## Enabling Real AI Chat

1. Get an API key at https://console.anthropic.com
2. Add `ANTHROPIC_API_KEY=sk-ant-...` to your `.env`
3. Restart the server — the `/api/ai/chat` endpoint will now use Claude

---

## Deployment (Railway / Render / Heroku)

1. Push to GitHub
2. Connect repo to Railway / Render
3. Set environment variables: `MONGO_URI`, `ANTHROPIC_API_KEY`, `PORT`
4. Deploy — the server serves the frontend from `public/`

---

## License
MIT — free to use for personal and commercial projects.
