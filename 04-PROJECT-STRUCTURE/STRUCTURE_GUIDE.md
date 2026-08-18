# Project Structure Guide

## Why structure matters in vibe coding

When you ask an AI to "add a feature," it needs to know where things go.
Without a clear structure, AI-generated code tends to sprawl — everything
in one HTML file, one giant `server.js`, styles scattered everywhere. That
works for a demo and collapses the moment you need to change something
without breaking something else.

The `example-project/` folder next to this file is a ready-to-use skeleton.
Copy it as your starting point.

## The structure

```
example-project/
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   └── assets/
│       └── images/
│
└── backend/
    ├── server.js              ← entry point, wires everything together
    ├── routes/                ← defines URL paths, delegates to controllers
    ├── controllers/           ← request/response logic
    ├── models/                ← data shape / database schema
    ├── middleware/             ← auth checks, validation, error handling
    ├── config/                ← env loading, DB connection config
    ├── utils/                 ← shared helper functions
    ├── .env.example
    └── package.json
```

## Why each piece exists

**Frontend**
- `index.html` — one entry page; add more `.html` files (or a router, for
  a JS framework) per page in your PRD's page list.
- `css/` — kept separate from HTML so design changes don't touch markup.
- `js/` — kept separate so behavior changes don't touch markup or styles.
- `assets/` — all static files in one place, easy to cache/optimize.

**Backend — the routes → controllers → models split matters because:**
- `routes/` only maps URLs to a handler. It should contain almost no
  logic — this is what lets you see your whole API surface at a glance.
- `controllers/` hold the actual request-handling logic (validate input,
  call the model, shape the response). This is where most feature code
  lives.
- `models/` define what your data looks like and how it's stored/queried.
  Keeping this separate means you can change your database without
  touching route or controller logic.
- `middleware/` is where cross-cutting concerns live — auth checks, input
  validation, error handling, logging — so you write them once and apply
  them anywhere, instead of repeating checks in every controller.
- `config/` centralizes environment-dependent setup (DB connection, env
  vars) so secrets and environment logic aren't scattered through the
  codebase — directly supports the security rules in `03-SECURITY/`.

## Scaling rule of thumb

- **Static/portfolio site, no backend logic:** you may only need
  `frontend/`. Delete `backend/`.
- **Small app (a few forms, some data):** the structure above as-is.
  One file per route group in `routes/`, matching in `controllers/`.
- **Growing app:** split `models/` and `controllers/` by domain
  (`users/`, `posts/`, `orders/`), not just by type. Add a `tests/`
  folder mirroring the structure.

## What NOT to do

- Don't put business logic directly in `routes/` — it becomes impossible
  to find later.
- Don't mix frontend and backend code in the same folder — deployment,
  security review, and dependency management all get harder.
- Don't create a "misc" or "utils2" folder as a dumping ground — if
  something doesn't fit, that's a signal to name what it actually is.
