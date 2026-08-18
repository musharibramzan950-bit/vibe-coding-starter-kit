// Frontend JS entry point.
// Reminder: anything here is a UX nicety, never a security boundary.
// The backend must re-validate everything, regardless of what this file does.

const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!email || !message) {
      alert('Please fill out all fields.');
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, message }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      form.reset();
      alert('Message sent.');
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again.');
    }
  });
}
