# Software Engineer – Take-Home Technical Task
## Newcastle University · CNNP Lab

Thank you for applying. This task should take **at most one hour** to complete. 

---

## The application

`research-viewer` is a small internal tool built with **SvelteKit** as a fullstack framework — it serves both the browser UI and the API from a single application. It is containerised and run with Docker Compose.

When working correctly, the application should:
- Start with a single `docker-compose up --build` command
- Display a list of research studies at **http://localhost:3000**
- Show the correct total number of participants across all studies

**The application currently has bugs that prevent it from working correctly.** Your task is to find and fix all three of them.

---

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes Docker Compose)
- A code editor of your choice

No other dependencies need to be installed on your machine — everything else runs inside Docker.

---

## Your task

1. **Get the application running.** Start from `docker-compose up --build` and work through whatever errors you encounter until the application runs correctly end-to-end.

2. **Fix all bugs.** The application contains bugs spanning different parts of the stack. Find and fix every one of them.

3. **Verify the result.** When everything is working, visiting http://localhost:3000 should show a list of studies with a correct total participant count.

---

## What to submit

Record a **short screen-capture video (less than 5 min)** covering the following:

1. **Demo** – Show the working application in your browser (30–60 seconds).

2. **Walkthrough** – For each bug you found, briefly explain:
   - Where it was
   - What it was doing wrong
   - How you fixed it

3. **Non-technical explanation** – Pick **one** of the bugs and explain it as if you were speaking to a researcher colleague who has no software background. Imagine they have asked you: *"Something was broken — what actually happened and how did you sort it?"*

The video does not need to be edited or polished. A screen recording with your voice is fine.

---

## Hints

- `docker-compose logs app` shows the output of a running (or crashed) container.
- The browser developer console (F12) is useful for diagnosing frontend errors.
- `npm run check` will run TypeScript diagnostics.
- You do not need to modify any HTML, CSS, or data — all bugs are in the application logic and configuration.

---

## If Docker won't start on your machine

Docker Desktop can sometimes be tricky to set up (particularly on Windows with WSL2, or on some Linux configurations). If you genuinely cannot get Docker running after a reasonable attempt, you can run the application directly:

```bash
npm install
npm run dev
```

The application will be available at **http://localhost:5173** in dev mode. Note that running without Docker means the Dockerfile is not exercised, so some bugs may not be visible — mention this in your video if it applies.

---

## Submission

Please submit your video according to the instructions received earlier by the deadline. 

Good luck — we look forward to hearing from you.
