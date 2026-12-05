const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger?.addEventListener('click', () => {
  nav.classList.toggle('open');
});

const toast = document.getElementById('toast');
function showToast(msg, type = 'success') {
  if (!toast) return;
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  setTimeout(() => toast.classList.remove('show'), 4500);
}

const form = document.getElementById('estimateForm');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  if (!data.name?.trim() || !data.phone?.trim() || !data.service) {
    showToast('Name, phone, and service are required.', 'error');
    return;
  }
  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    showToast('Enter a valid 10-digit phone number.', 'error');
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = 'Sending…';
  btn.disabled = true;

  try {
    // Replace with your real form endpoint (Formspree, Netlify, API, etc.)
    // const res = await fetch('https://formspree.io/f/YOUR_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    //   body: JSON.stringify(data)
    // });
    await new Promise(r => setTimeout(r, 800));

    showToast('Request received. We\'ll call you shortly.', 'success');
    form.reset();
  } catch {
    showToast('Something went wrong. Please call (214) 875-1574.', 'error');
  } finally {
    btn.textContent = original;
    btn.disabled = false;
  }
});

// Current year in footer
document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

// Close nav on link click
nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});