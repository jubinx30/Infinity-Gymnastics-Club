import { AUTH_API_BASE } from '../utils/constants';

export const DEMO_CREDENTIALS = {
  email: 'parent@infinitygym.com',
  password: 'Infinity2026!',
};

const DEMO_USER = {
  id: 'demo-parent-01',
  parentName: 'Maria Martinez',
  email: DEMO_CREDENTIALS.email,
  phone: '(915) 555-0148',
  studentName: 'Sofia Martinez (Age 7)',
  program: 'Recreational Boys/Girls',
  isDemo: true,
};

export function isAuthBackendConfigured() {
  return Boolean(AUTH_API_BASE);
}

export async function loginParent({ email, password }) {
  if (!AUTH_API_BASE) {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === DEMO_CREDENTIALS.email.toLowerCase() &&
      password === DEMO_CREDENTIALS.password
    ) {
      return { user: DEMO_USER };
    }
    const savedDemo = localStorage.getItem('igc_demo_registered_user');
    if (savedDemo) {
      const parsed = JSON.parse(savedDemo);
      if (parsed.email?.toLowerCase() === normalizedEmail && parsed.password === password) {
        return { user: parsed };
      }
    }
    throw new Error(
      `Invalid credentials. Use demo account: ${DEMO_CREDENTIALS.email} / ${DEMO_CREDENTIALS.password}`
    );
  }

  const res = await fetch(`${AUTH_API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Invalid email or password.');
  }
  return res.json();
}

export async function signupParent(payload) {
  if (!AUTH_API_BASE) {
    const newUser = {
      id: `demo-${Date.now()}`,
      parentName: payload.parentName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      password: payload.password,
      studentName: 'Pending Program Placement',
      program: 'Recreational Boys/Girls',
      isDemo: true,
    };
    localStorage.setItem('igc_demo_registered_user', JSON.stringify(newUser));
    return { user: newUser };
  }

  const res = await fetch(`${AUTH_API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Unable to create account.');
  }
  return res.json();
}
