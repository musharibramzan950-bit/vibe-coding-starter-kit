// Data shape lives here. Swap the internals for your real DB/ORM
// (Postgres + Prisma, MongoDB + Mongoose, etc.) without touching
// controllers or routes.

// Example shape:
// {
//   id: string,
//   email: string,
//   message: string,
//   createdAt: Date,
// }

// Placeholder in-memory implementation — replace with real persistence.
const messages = [];

async function create({ email, message }) {
  const record = {
    id: String(messages.length + 1),
    email,
    message,
    createdAt: new Date(),
  };
  messages.push(record);
  return record;
}

module.exports = { create };
