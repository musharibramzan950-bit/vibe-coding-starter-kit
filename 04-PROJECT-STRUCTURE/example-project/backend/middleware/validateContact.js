// Server-side validation — the real security boundary.
// Never trust that the frontend already checked this.

function validateContact(req, res, next) {
  const { email, message } = req.body || {};

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (typeof email !== 'string' || !emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email.' });
  }

  if (typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
    return res.status(400).json({ success: false, error: 'Invalid message.' });
  }

  // Strip anything not expected on the body to avoid mass-assignment issues.
  req.body = { email: email.trim(), message: message.trim() };

  next();
}

module.exports = validateContact;
