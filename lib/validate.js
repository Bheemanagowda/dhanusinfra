export function validateEnquiry(v) {
  const e = {};
  if ((v.name || '').trim().length < 2) e.name = 'Please enter your name';
  if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test((v.phone || '').replace(/[\s-]/g, ''))) e.phone = 'Enter a valid 10-digit mobile number';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email';
  return e;
}

export async function sendEnquiry(payload) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Request failed');
  return res.json();
}
