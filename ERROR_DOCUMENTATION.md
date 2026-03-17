# Error Documentation — Research Viewer (SvelteKit)

This document records every bug encountered while getting the `research-viewer` application running, including the error output, root cause, file/line reference, and the fix applied.

---

## Bug 1 — Docker build fails: ESM module resolution error

### Error encountered

Running `docker-compose up --build` fails at Dockerfile step 6 (`RUN npm run build`):

```
✘ [ERROR] Failed to resolve "@sveltejs/kit/vite".
  This package is ESM only but it was tried to load by `require`.
```

### Root cause

`package.json` is missing the `"type": "module"` field. Without it, Node.js treats all `.js` files as CommonJS and uses `require()` to load dependencies. SvelteKit and Vite are ESM-only packages, so `require()` cannot resolve them — the build crashes before it even starts.

### Location

- **File:** `package.json` (line 2, after `"name"`)

### Fix

Added `"type": "module"` to `package.json`:

```jsonc
{
  "name": "research-viewer",
  "type": "module",       // ← added this line
  ...
}
```

### Branch

`fix/bug-1-esm-module-type`

---

## Bug 2 — (To be documented after reproducing)

_Placeholder — will be filled in after the next error is encountered._

---

## Bug 3 — (To be documented after reproducing)

_Placeholder — will be filled in after the next error is encountered._
