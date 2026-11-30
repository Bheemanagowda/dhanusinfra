// Contact form endpoint.
// Right now it validates and logs the enquiry. To receive emails, plug in
// a provider (e.g. Resend, Nodemailer + SMTP, or your CRM's webhook) where
// marked below and store the keys in .env.local.

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const name = String(data.name || '').trim();
  const phone = String(data.phone || '').replace(/[\s-]/g, '');
  if (name.length < 2 || !/^(\+91)?[6-9]\d{9}$/.test(phone)) {
    return Response.json({ ok: false, error: 'Name and a valid phone number are required' }, { status: 422 });
  }

  const enquiry = {
    name,
    phone,
    email: String(data.email || '').slice(0, 200),
    type: String(data.type || 'contact').slice(0, 20), // contact | service | career
    service: String(data.service || '').slice(0, 100),
    position: String(data.position || '').slice(0, 100),
    message: String(data.message || '').slice(0, 3000),
    receivedAt: new Date().toISOString(),
  };

  // TODO: send the enquiry to email / CRM / WhatsApp here.
  console.log('[contact] new enquiry', enquiry);

  return Response.json({ ok: true });
}
