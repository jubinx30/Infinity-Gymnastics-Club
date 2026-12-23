import { CLUB_INFO } from '../utils/constants';

const ENDPOINT = import.meta.env.VITE_ENROLLMENT_API_URL || '';

/**
 * Submits an enrollment inquiry if a backend endpoint is configured.
 * If no backend endpoint is configured, returns { mode: 'external_required' }
 * so the UI never fakes a backend confirmation and instead guides the parent
 * to complete the official Enrollment Card PDF or direct email/phone handoff.
 */
export async function submitEnrollmentInquiry(payload) {
  if (!ENDPOINT) {
    return {
      ok: false,
      mode: 'external_required',
      message:
        'Online form submission requires a configured club backend endpoint. Use the official Enrollment Card PDF or send your inquiry directly via email/phone below.',
      mailtoUrl: buildEnrollmentMailto(payload),
    };
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Unable to submit enrollment inquiry at this time.');
  }

  return { ok: true, data: await response.json() };
}

export async function submitContactInquiry(payload) {
  const contactEndpoint = import.meta.env.VITE_CONTACT_API_URL || '';
  if (!contactEndpoint) {
    return {
      ok: false,
      mode: 'external_required',
      message:
        'Direct web-form delivery is not connected to a live server from this app. Tap "Send via Email App" below to deliver your message straight to Infinity Gymnastics Club.',
      mailtoUrl: `mailto:${CLUB_INFO.email}?subject=${encodeURIComponent(
        `IGC App Inquiry from ${payload.name}`
      )}&body=${encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`
      )}`,
    };
  }

  const response = await fetch(contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Unable to send message right now.');
  }

  return { ok: true, data: await response.json() };
}

function buildEnrollmentMailto(payload) {
  const subject = `Enrollment Inquiry: ${payload.studentName} (${payload.program})`;
  const body = [
    `Student Name: ${payload.studentName}`,
    `Student Age: ${payload.studentAge}`,
    `Program: ${payload.program}`,
    `Parent/Guardian: ${payload.parentName}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    payload.message ? `Notes: ${payload.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `mailto:${CLUB_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
