# Vibe Coding Starter Kit

A complete, reusable kit for going from "idea" to a properly structured,
secure website — whether you're building it by hand or "vibe coding" it
with an AI assistant (Claude, ChatGPT, Cursor, etc.).

The core idea: **vibe coding fails when you skip the boring parts.** AI can
write code fast, but it will happily build the wrong thing, leave security
holes, or produce a folder full of spaghetti if you don't hand it structure
first. This kit is that structure.

## What's inside

```
vibe-coding-starter-kit/
├── README.md                      ← you are here
├── IMPORTANCE_RANKING.md          ← what matters most, and why (read this 2nd)
├── 01-PRD/
│   └── PRD_TEMPLATE.md            ← what you're building & why
├── 02-DESIGN/
│   └── DESIGN_PRD_TEMPLATE.md     ← how it should look/feel
├── 03-SECURITY/
│   └── SECURITY_PROMPT.md         ← paste-able security rules for your AI
├── 04-PROJECT-STRUCTURE/
│   ├── STRUCTURE_GUIDE.md         ← why folders are laid out this way
│   └── example-project/           ← real frontend + backend skeleton
└── 05-AI-PROMPTS/
    ├── MASTER_VIBE_CODING_PROMPT.md  ← the one prompt that ties it all together
    └── PROMPT_LIBRARY.md          ← smaller prompts for specific steps
```

## How to use this (recommended order)

1. **Fill out `01-PRD/PRD_TEMPLATE.md` first.** Not code, not design — scope.
   If you don't know what you're building, the AI doesn't either.
2. **Fill out `02-DESIGN/DESIGN_PRD_TEMPLATE.md`.** Colors, fonts, layout,
   tone. This is what stops your site from looking like generic AI slop.
3. **Read `03-SECURITY/SECURITY_PROMPT.md`.** Copy the "paste into your AI"
   block at the top into your assistant's system prompt or first message,
   every single project. Non-negotiable, even for a portfolio site.
4. **Copy `04-PROJECT-STRUCTURE/example-project/`** as your actual project
   folder, or use it as a reference for how to organize what the AI generates.
5. **Use `05-AI-PROMPTS/MASTER_VIBE_CODING_PROMPT.md`** as your actual first
   message to the AI — it references the PRD, design doc, security rules,
   and structure all at once so the AI has full context before writing code.

## Why this order

Structure and requirements are cheap to change on paper and expensive to
change in code. Security is cheap to build in from the start and very
expensive to retrofit. Design polish is what people judge you on, but it's
the last thing that should be locked down, because it's the easiest to
iterate on. See `IMPORTANCE_RANKING.md` for the full breakdown with reasoning.
