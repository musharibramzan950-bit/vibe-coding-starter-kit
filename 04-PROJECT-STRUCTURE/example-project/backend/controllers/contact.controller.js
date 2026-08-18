// Controllers hold request/response logic. Input already validated
// by middleware before it gets here.

const ContactMessage = require('../models/contactMessage.model');

async function submitContact(req, res, next) {
  try {
    const { email, message } = req.body;

    const saved = await ContactMessage.create({ email, message });

    // Never echo back more than the client needs.
    res.status(201).json({ success: true, id: saved.id });
  } catch (err) {
    next(err); // hands off to the central error handler
  }
}

module.exports = { submitContact };
