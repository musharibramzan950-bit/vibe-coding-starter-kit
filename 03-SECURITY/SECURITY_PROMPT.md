# Security Prompt & Checklist

Security is the most skipped step in vibe coding because AI assistants
default to "make it work" over "make it safe" unless told otherwise. Give
the block below to your AI assistant at the START of every project —
before it writes a single file.

---

## 📋 Paste this into your AI assistant (system prompt or first message)

```
You are building this project under the following non-negotiable security
rules. Apply them by default, without being asked again for each feature:

1. SECRETS
   - Never hardcode API keys, database URLs, passwords, or tokens in
     source code, frontend JS, or committed files.
   - All secrets go in environment variables (.env), and .env must be in
     .gitignore. Provide a .env.example with placeholder values only.
   - Never expose backend-only secrets (DB credentials, private API keys)
     to any code that ships to the browser.

2. INPUT VALIDATION
   - Validate and sanitize ALL user input on the server side, even if it's
     already validated on the frontend. Frontend validation is UX only,
     never a security boundary.
   - Use parameterized queries / an ORM for all database access. Never
     build SQL by string concatenation.
   - Reject unexpected fields and types (don't trust the request shape).

3. AUTHENTICATION & AUTHORIZATION
   - Passwords: hash with bcrypt/argon2, never store plaintext or use
     reversible encryption.
   - Every backend route that touches user data must check that the
     requesting user is both authenticated AND authorized for that
     specific resource (not just "logged in").
   - Use short-lived sessions/tokens with proper expiry; don't roll your
     own crypto.

4. WEB BASICS (OWASP-style)
   - Escape all user-generated content before rendering it (prevent XSS).
   - Use CSRF protection on state-changing requests if using cookie-based
     sessions.
   - Set security headers: Content-Security-Policy, X-Content-Type-Options,
     X-Frame-Options, Strict-Transport-Security.
   - Enforce HTTPS in production.
   - Set a sane CORS policy — never `Access-Control-Allow-Origin: *` on
     routes that handle authenticated/sensitive data.

5. FILE UPLOADS (if applicable)
   - Restrict file types and size server-side (not just via frontend
     `accept` attribute).
   - Never execute or serve uploaded files from a path that allows script
     execution. Store outside the web root or use a dedicated storage
     service.

6. RATE LIMITING & ABUSE
   - Rate-limit login, signup, password reset, and any public form or API
     endpoint.
   - Add basic bot protection (honeypot field or captcha) on public forms.

7. ERROR HANDLING & LOGGING
   - Never return stack traces, internal error details, or database errors
     to the client in production.
   - Log security-relevant events (failed logins, permission denials)
     without logging sensitive data itself (passwords, tokens, full card
     numbers).

8. DEPENDENCIES
   - Use well-maintained, popular packages. Flag anything unmaintained or
     with known CVEs.
   - Don't install packages not needed for the stated feature.

If a request conflicts with these rules (e.g. "just hardcode the key for
now"), point out the risk and suggest the safe alternative instead of
silently complying.
```

---

## Pre-launch security checklist

Run through this before any vibe-coded site goes live:

- [ ] No secrets in git history (`git log -p | grep -i key` as a sanity check)
- [ ] `.env` is in `.gitignore`, `.env.example` has placeholders only
- [ ] All forms validate on the server, not just the client
- [ ] All DB queries are parameterized (no raw string-built SQL)
- [ ] Auth routes check both "logged in" AND "allowed to access this
      specific resource"
- [ ] Passwords hashed with bcrypt/argon2
- [ ] HTTPS enforced in production
- [ ] Security headers set (CSP, X-Frame-Options, etc.)
- [ ] CORS scoped to actual allowed origins, not `*`
- [ ] File uploads restricted by type/size and stored safely
- [ ] Rate limiting on login/signup/contact form
- [ ] Error responses don't leak stack traces or internals
- [ ] Dependencies checked for known vulnerabilities (`npm audit` /
      `pip-audit`)
- [ ] Admin/internal routes are not publicly guessable or unauthenticated

## Why this matters more than it feels like it does

A beautiful vibe-coded site with a leaked database is worse than no site
at all — it's a liability, not an asset. This checklist takes minutes to
run through and prevents the failure mode that actually ends projects and
damages reputations: a public breach, not a plain design.
