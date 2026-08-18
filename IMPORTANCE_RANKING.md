# What Actually Matters (and How Much)

When you're vibe coding, everything feels equally urgent because the AI can
produce all of it in seconds. It isn't equally important. Here's the real
priority order, roughly weighted, with the reasoning so you can adjust it
for your own project.

## The ranking

| # | Area | Weight | Why |
|---|------|--------|-----|
| 1 | **Scope / PRD** | ~25% | If you don't know what you're building, nothing downstream matters. Most "vibe coded" projects die from scope creep, not bad code. |
| 2 | **Security** | ~25% | Invisible until it's a disaster. Leaked API keys, open databases, and unvalidated inputs are the #1 way vibe-coded projects get destroyed publicly. Cheap to prevent, brutal to fix after launch. |
| 3 | **Backend / data structure** | ~20% | Your data model and API shape are the skeleton. Bad structure here means every feature after it fights you. Hard to refactor once the frontend depends on it. |
| 4 | **Project/file structure** | ~10% | Not glamorous, but it's what lets you (or an AI) find and safely change things later without breaking unrelated stuff. |
| 5 | **Design / UX** | ~15% | This is what users and clients actually judge first. Matters a lot for conversion and trust — but it's the cheapest layer to iterate on after launch. |
| 6 | **Polish / animations / micro-interactions** | ~5% | Nice, but it's the first thing to cut under time pressure and the last thing that should block a launch. |

## The rule of thumb

**Fix scope and security before you write a line of UI.** Everything else
can be redesigned in an afternoon. A security hole can end the project.
Bad scope means you build the wrong thing beautifully.

## Common vibe-coding failure modes this prevents

- **"It looks great but does the wrong thing"** → no PRD, AI guessed at
  requirements.
- **"It got hacked / API key leaked on GitHub"** → no security prompt given
  to the AI, secrets hardcoded into frontend code.
- **"I can't add a feature without breaking three others"** → no structure,
  everything in one file or one giant component.
- **"It looks like every other AI-generated site"** → no design PRD, AI
  defaulted to its generic template (centered hero, purple gradient, Inter
  font, three feature cards).
- **"The backend can't handle real users"** → data model and API designed
  as an afterthought instead of up front.
