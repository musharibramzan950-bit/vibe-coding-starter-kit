// Central error handler — never leak stack traces or internals to clients.

function errorHandler(err, req, res, next) {
  console.error(err); // full detail in server logs only

  const status = err.status || 500;
  const message = status === 500 ? 'Internal server error.' : err.message;

  res.status(status).json({ success: false, error: message });
}

module.exports = errorHandler;
