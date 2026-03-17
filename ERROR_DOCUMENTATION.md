# Error Documentation — Research Viewer (SvelteKit)

A record of each bug I ran into while getting the research-viewer app up and running, what caused it, and how I fixed it.

---

## Bug 1 — Docker build crashes before the app even starts

### What happened

I ran `docker-compose up --build` and the build failed immediately at the `npm run build` step. The error said:

```
✘ [ERROR] Failed to resolve "@sveltejs/kit/vite".
  This package is ESM only but it was tried to load by `require`.
```

The container never even got to start — it blew up during the build process.

### What was wrong

I opened `package.json` and noticed it was missing `"type": "module"`. This is a small but important setting. SvelteKit and Vite (the tools this project uses) only work as ES modules. Without that setting, Node.js assumes everything is the older CommonJS format and tries to load packages using `require()`. That doesn't work with ESM-only packages, so the whole build falls over.

### Where

- **File:** `package.json`, line 3
- **Branch:** `fix/bug-1-esm-module-type`
- **PR:** [#1](https://github.com/Trojan9/research-viewer-sk/pull/1)

### How I fixed it

Added one line to `package.json`:

```jsonc
{
  "name": "research-viewer",
  "type": "module",       // ← added this
  "version": "0.0.1",
  ...
}
```

That tells Node.js to treat the project as an ES module, which is what SvelteKit expects.

### Non-technical explanation

> **"Something was broken — what actually happened and how did you sort it?"**

So the app wouldn't even start up. Think of it like this: the project is written in a newer style of JavaScript, but there was a missing setting in the project's config file that told the computer which style to expect. Without that setting, the computer assumed it was the older style, tried to read everything the old way, and got completely confused — like trying to read a French book with a Spanish dictionary. I just added that one missing setting to the config file so the computer knew which "language" to use, and it started building fine after that.

---

## Bug 2 — Page loads but no studies show up (404 on API call)

### What happened

After fixing Bug 1, the app built and started successfully. I opened `http://localhost:3000` in the browser and saw the page load, but no studies appeared. Checking the container logs I saw:

```
[404] GET /api/studies
```

The frontend was trying to fetch data, but the server was responding with "not found".

### What was wrong

The frontend code in `src/lib/api.ts` (line 4) fetches from `/api/studies` (plural). But the actual API route file lives at `src/routes/api/study/+server.ts` — notice it's `study` (singular). In SvelteKit, the folder name *is* the URL path, so the server only knows about `/api/study`, not `/api/studies`. The names just didn't match.

### Where

- **File:** `src/routes/api/study/+server.ts` — the folder name `study` was wrong
- **Branch:** `fix/bug-2-api-route-mismatch`

### How I fixed it

Renamed the folder from `src/routes/api/study/` to `src/routes/api/studies/` so the route matches what the frontend expects (`/api/studies`).

### Non-technical explanation

> **"Something was broken — what actually happened and how did you sort it?"**

The app has two parts: a frontend (what you see in the browser) and a backend (where the data comes from). The frontend was asking for data at a specific address — like going to Room 205 to pick up a report. But the data was actually in Room 204. The room numbers just didn't match. I renamed the backend's "room" so it matched the address the frontend was looking for, and the data started showing up straight away.
