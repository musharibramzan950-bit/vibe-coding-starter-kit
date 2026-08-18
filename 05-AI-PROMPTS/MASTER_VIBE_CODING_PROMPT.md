# Master Vibe Coding Prompt

Use this as your first message to an AI coding assistant, AFTER you've
filled out the PRD and Design PRD. Fill in the bracketed sections, paste
the security block from `03-SECURITY/SECURITY_PROMPT.md` in place of the
placeholder, and send it.

---

```
I want you to build [PROJECT NAME], a [one-line description].

Below is the full context. Read all of it before writing any code, and
follow the project structure exactly — don't invent your own layout.

=== PRODUCT REQUIREMENTS ===
[Paste the filled-out content of 01-PRD/PRD_TEMPLATE.md here]

=== DESIGN DIRECTION ===
[Paste the filled-out content of 02-DESIGN/DESIGN_PRD_TEMPLATE.md here]

=== SECURITY RULES (non-negotiable) ===
[Paste the full block from 03-SECURITY/SECURITY_PROMPT.md here]

=== PROJECT STRUCTURE ===
Use this folder structure. Put new code in the matching folder — don't
create new top-level folders without asking.

frontend/
  index.html, css/, js/, assets/
backend/
  server.js, routes/, controllers/, models/, middleware/, config/, utils/

Routes should be thin and delegate to controllers. Controllers handle
request/response logic. Models define data shape and persistence.
Middleware handles cross-cutting concerns (auth, validation, errors).

=== WHAT TO DO NOW ===
1. Confirm you understand the scope and flag anything in the PRD that's
   ambiguous or missing before writing code.
2. Propose the page list / route list based on the PRD so I can confirm
   before you build.
3. Build one feature at a time, in priority order (Must-haves first).
4. After each feature, tell me what you built, where the files are, and
   anything I need to configure (env vars, API keys, etc.) — never invent
   secrets, use placeholders and tell me what to fill in.
5. Flag any point where you're about to deviate from the security rules
   or the structure above, and suggest the compliant alternative instead.
```

---

## Tips for using this well

- **Don't paste the whole thing for a tiny change.** Use this for kicking
  off a new project or a major feature. For small fixes, just describe the
  change and reference the relevant file.
- **Keep the PRD and Design doc updated as you go.** If you change scope
  mid-project, update the doc first, then tell the AI what changed — don't
  let the doc and the code drift apart.
- **Ask the AI to restate the plan before big features.** "Before you
  write code, tell me your plan" catches misunderstandings early and cheaply.
