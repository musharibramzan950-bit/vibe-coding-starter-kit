# Prompt Library — Smaller, Task-Specific Prompts

Use these for individual steps instead of the full master prompt.

## Turning an idea into a PRD
```
Interview me to fill out this PRD template for my project idea: [describe
idea in a sentence or two]. Ask me one question at a time, in the order
the template is laid out, and fill in the template as we go. Push back if
my answers are vague — ask me to be specific about scope and non-goals.

[paste PRD_TEMPLATE.md]
```

## Turning design direction into a design PRD
```
Help me fill out this design PRD for [project]. I'll describe the vibe I
want in plain language and you translate it into the specific fields
(colors, type, spacing, etc.), then ask me to confirm or adjust.

Vibe: [e.g. "confident and minimal, like a premium developer tool, dark
mode by default, lots of whitespace"]

[paste DESIGN_PRD_TEMPLATE.md]
```

## Reviewing existing code for security holes
```
Review this code against the security checklist below. For each issue
found, tell me: what's wrong, why it's a risk, and the specific fix.
Don't just say "looks fine" — check every item explicitly.

[paste SECURITY_PROMPT.md checklist]

Code to review:
[paste code or reference files]
```

## Auditing an existing project's structure
```
Here's my current project structure: [paste `tree` output or file list].
Compare it against this recommended structure and tell me what's
misplaced, what's missing, and give me the exact steps to reorganize it
without breaking anything.

[paste STRUCTURE_GUIDE.md]
```

## Pre-launch review
```
I'm about to launch [project]. Go through this checklist item by item and
tell me, based on the code you can see, whether each one is handled,
not handled, or you can't tell and need to check a specific file.

[paste the pre-launch checklist from SECURITY_PROMPT.md]
```

## Keeping scope honest mid-project
```
Here's my original PRD non-goals section: [paste]. I'm now considering
adding: [new feature]. Tell me honestly whether this is scope creep,
what it would displace or delay, and whether it should wait for v2.
```
