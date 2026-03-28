# Simple API with Playwright, Docker, and CI

A beginner-friendly project that demonstrates:

- A Node.js API (`GET /hello`, `PUT /hello`)
- Automated API tests with Playwright Test (`APIRequestContext`)
- Docker/Docker Compose test execution
- Playwright HTML reporting (`playwright-report`) and JUnit XML (`results.xml`)

---

## Quick Start (5 Commands)

Run these from the project root:

```bash
docker compose up --build --abort-on-container-exit
docker compose down
cd playwright-report
python -m http.server 8000
# open http://localhost:8000
```

What you get:

- API runs in container
- Playwright API tests execute automatically
- HTML report is generated in `playwright-report/`
- Report is viewable at `http://localhost:8000`

---

## 1) Project Structure

- `my-api/` -> Express API code
- `tests/` -> Playwright API tests
- `docker-compose.yml` -> Runs API + test container together
- `run-tests.sh` -> Installs tools in test container, waits for API, runs tests
- `playwright.config.js` -> Reporter + base URL + runtime config
- `.github/workflows/api-tests.yml` -> GitHub Actions CI job

---

## 2) What Is Used in This Framework

### API Layer
- Node.js + Express
- Swagger UI for API docs (`/api-docs`)

### Test Layer
- Node.js 20+
- Playwright Test (`@playwright/test`)
- Playwright API request context

### Execution Layer
- Docker + Docker Compose

### Reporting Layer
- Playwright HTML report (`playwright-report/`)
- JUnit XML (`results.xml`)

---

## 3) Prerequisites (Beginner Checklist)

Install these before running anything:

1. **Docker Desktop** (must be running)
2. **Git**
3. **Node.js 20+** (for local run without Docker)

Optional but useful:
- VS Code
- Playwright Test extension

---

## 4) Clone and Open the Project

```bash
git clone <your-repo-url>
cd Simple-API-with-Playwright-Docker-CI
```

If using VS Code:

```bash
code .
```

---

## 5) Run API Locally (Without Docker)

### Step 1: Install API dependencies

```bash
cd my-api
npm install
```

### Step 2: Start the API

```bash
npm start
```

API is available at:

- `http://localhost:3000/hello`
- `http://localhost:3000/api-docs`

Expected sample response from GET:

```json
{"message":"Hello World!"}
```

---

## 6) Run Tests Locally (Without Docker)

Open a **new terminal** at the project root.

### Step 1: Install test dependencies

```bash
npm install
```

### Step 2: Point tests to your local API

Windows PowerShell:

```powershell
$env:API_BASE="http://localhost:3000"
```

macOS/Linux:

```bash
export API_BASE="http://localhost:3000"
```

### Step 3: Run tests

```bash
npx playwright test
```

### Optional: open HTML report

```bash
npx playwright show-report
```

---

## 7) Run Tests in Container (Recommended)

From project root:

```bash
docker compose up --build --abort-on-container-exit
```

What this does:

1. Builds API image from `my-api/`
2. Starts API container
3. Starts test container (`node:20-slim`)
4. Test container runs `run-tests.sh`
5. Script installs dependencies and waits for API health
6. Script runs `npx playwright test`
7. Generates reports into `playwright-report/` and `results.xml`

When complete, stop and clean containers:

```bash
docker compose down
```

---

## 8) How to Gather and Read Test Results

After test execution, check these outputs in project root:

### 1. Playwright HTML report
- Folder: `playwright-report/`
- Open with:
  - `npx playwright show-report`
  - or serve folder with local HTTP server

### 2. JUnit XML
- File: `results.xml`
- Useful for CI systems and dashboards

---

## 9) Useful Commands

Run full container flow:

```bash
docker compose up --build --abort-on-container-exit
```

Stop and remove containers:

```bash
docker compose down
```

Re-run tests cleanly:

```bash
rm -rf playwright-report test-results results.xml
docker compose up --build --abort-on-container-exit
```

On Windows PowerShell (clean artifacts):

```powershell
Remove-Item -Recurse -Force playwright-report, test-results
Remove-Item -Force results.xml -ErrorAction SilentlyContinue
docker compose up --build --abort-on-container-exit
```
