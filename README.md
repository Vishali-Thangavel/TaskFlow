Project overview
TaskFlow is a responsive full-stack productivity application developed for the Frigga Cloud Labs Software Developer Intern technical assessment. It enables users to organize daily tasks, manage deadlines, assign priorities and track progress through a database-driven dashboard.
Problem and objectives
Scattered task lists make it difficult to prioritize and monitor progress. TaskFlow centralizes tasks, deadlines, categories and progress with persistent storage and live database statistics.
Key features
- Dashboard with total, pending, in-progress and completed task counts.
- Completion percentage, priority distribution and recent tasks.
- Create, view, edit and delete tasks with deletion confirmation.
- Search by title; filter by status, priority and category.
- Sort by creation date or due date.
- Responsive sidebar, status labels, loading and error states.
- Persistent MongoDB storage, input validation and REST API error handling.
Technology stack
Layer	Technologies
Frontend	React, JavaScript, HTML5, CSS3, Vite, React Router, Axios, Lucide icons
Backend	Node.js, Express.js
Database	MongoDB, Mongoose
Testing	Jest, Supertest
Development	VS Code, Git, GitHub; Code0 evidence to be completed
Architecture
Browser → React pages/components → Axios → Express routes → validation → controllers → Mongoose → MongoDB. Responses are JSON. The workspace context invalidates loaded data after successful mutations. Dashboard aggregation uses MongoDB $facet.
Stage 1: Setup
Install Node.js 22 LTS, Git, VS Code and MongoDB Community Server (or create an Atlas cluster). Clone the repository and open the TaskFlow folder in VS Code:
git clone https://github.com/Vishali-Thangavel/TaskFlow.git
cd TaskFlow
code .
``` Install Code0 from the VS Code extension marketplace using the assessment's official instructions.

## Stage 2: Backend and MongoDB
In a PowerShell terminal:
```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
For local MongoDB, ensure the MongoDB service is running. The example URI uses mongodb://127.0.0.1:27017/taskflow. For Atlas, create a database user, allow your IP in Network Access, copy the connection URI and replace MONGODB_URI in backend/.env (use database name taskflow and URL-encode special password characters). Never commit .env. Open http://localhost:5000/api/health to check connectivity. A failed initial connection exits the server; correct the URI or start MongoDB and retry.
Stage 3–4: Frontend and integration
Open a second terminal from the project root:
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
Open http://localhost:5173. Keep both terminals running. Create a task, refresh, edit its status, check dashboard and delete it. To compile the frontend run npm run build. If the API port changes, update VITE_API_URL; if the frontend origin changes, update CLIENT_ORIGIN and restart both servers.
Environment variables
backend/.env:
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
CLIENT_ORIGIN=http://localhost:5173
frontend/.env:
VITE_API_URL=http://localhost:5000/api
Folder structure
TaskFlow/
  backend/
    config/db.js
    controllers/tasks.js
    middleware/validate.js
    models/Task.js
    routes/tasks.js
    utils/http.js
    tests/tasks.test.js
    app.js
    server.js
    package.json
    .env.example
  frontend/
    src/
      assets/styles.css
      components/Common.jsx
      context/Workspace.jsx
      hooks/useLoad.js
      pages/ (Dashboard, AllTasks, TaskForm, Details)
      services/api.js
      App.jsx
      main.jsx
    index.html
    vite.config.js
    package.json
    .env.example
  screenshots/
  README.md
  .gitignore
API documentation
Base URL: http://localhost:5000/api
Method	Path	Response
GET	/health	200 connected / 503 disconnected
POST	/tasks	201 created task
GET	/tasks	200 array
GET	/tasks/stats	200 total, status, priority, completion, recent
GET	/tasks/:id	200 task
PUT	/tasks/:id	200 updated task
DELETE	/tasks/:id	204 no content
POST and PUT accept JSON (PUT replaces editable fields):
{"title":"Prepare interview","description":"Review REST APIs","dueDate":"2027-01-10","priority":"High","status":"Pending","category":"Career"}
Title, category and due date are required. Description is optional. Priority defaults to Medium and status to Pending on creation. GET /tasks supports search, status, priority, category, sort (createdDesc, createdAsc, dueAsc, dueDesc). Errors return JSON message with 400 invalid input/ID, 404 missing resource, 500 unexpected error or 503 database unavailable where detected.
Stage 5: Testing
From backend run npm test for validation and routing tests. For real MongoDB integration tests, set a dedicated test server URI in PowerShell:
$env:TEST_MONGODB_URI='mongodb://127.0.0.1:27017'
npm test
Remove-Item Env:TEST_MONGODB_URI
WARNING: integration tests clear the taskflow_test tasks collection. Use only a dedicated test database/server. Without this variable integration tests are skipped.

Manual Postman/Thunder Client checklist (record actual results):
- [ ] POST valid JSON → 201; copy returned _id.
- [ ] GET list and GET by ID → task appears.
- [ ] PUT full JSON with status Completed → 200.
- [ ] GET stats → completion and counts reflect data.
- [ ] GET list with search, category, priority, status and sort → expected results.
- [ ] DELETE by ID → 204; GET same ID → 404.
- [ ] POST blank title or invalid date → 400.
- [ ] GET /tasks/invalid → 400; GET unknown endpoint → 404.
- [ ] Start backend with unreachable MongoDB URI → connection failure and exit.
- [ ] Browser refresh preserves tasks; test mobile layout and deletion confirmation.
Screenshots
The frontend dashboard has been launched locally. Additional screenshots can be added after verifying the task workflows.

Save screenshots in screenshots/ using the following names:
Screen	Filename
Dashboard	dashboard.png
All tasks	all-tasks.png
Add task	add-task.png
Edit task	edit-task.png
Task details	task-details.png
Mobile view	mobile-view.png
After saving the dashboard screenshot, display it here by adding ![Dashboard](screenshots/dashboard.png) to this README. Use actual application screenshots only.
AI Development Experience – Code0
The following are editable evidence templates, not claims of completed Code0 usage. Fill them only after actual interaction and verification.
React component development
- Development task: [record actual task]
- Prompt given to Code0: [paste actual prompt]
- Suggestions received: [record actual suggestions]
- Independently verified: [record checks and evidence]
- Final outcome: [record actual outcome]
Express REST API development
- Development task: [record actual task]
- Prompt given to Code0: [paste actual prompt]
- Suggestions received: [record actual suggestions]
- Independently verified: [record checks and evidence]
- Final outcome: [record actual outcome]
MongoDB schema and database integration
- Development task: [record actual task]
- Prompt given to Code0: [paste actual prompt]
- Suggestions received: [record actual suggestions]
- Independently verified: [record checks and evidence]
- Final outcome: [record actual outcome]
Debugging API and frontend errors
- Development task: [record actual task]
- Prompt given to Code0: [paste actual prompt]
- Suggestions received: [record actual suggestions]
- Independently verified: [record checks and evidence]
- Final outcome: [record actual outcome]
Code review and refactoring
- Development task: [record actual task]
- Prompt given to Code0: [paste actual prompt]
- Suggestions received: [record actual suggestions]
- Independently verified: [record checks and evidence]
- Final outcome: [record actual outcome]
Stage 6: GitHub submission
Create an empty GitHub repository, then from the root:
git init
git add .
git status
git commit -m "Build TaskFlow MERN application"
git branch -M main
git remote add origin https://github.com/Vishali-Thangavel/TaskFlow.git
git push -u origin main
Verify .env and node_modules are absent, commit generated package-lock.json files, record actual tests, add screenshots, complete Code0 evidence, and verify assessment submission requirements.
Known limitations and future enhancements
Single shared workspace; no authentication or per-user authorization. Do not expose publicly as-is. No pagination, reminders, collaboration, offline mode or deployment configuration. Future work: JWT authentication, user ownership, pagination, indexes, reminders and automated UI tests. Dependencies and live MongoDB/browser workflows must be verified locally before submission.
Author
Vishali Thangavel
- GitHub: Vishali-Thangavel
- Repository: TaskFlow
Interview preparation
See INTERVIEW.md for implementation questions and answers.
