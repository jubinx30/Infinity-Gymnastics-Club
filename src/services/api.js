import { WP_API_BASE } from '../utils/constants';

export async function wpFetch(endpoint, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(new Error('Request timed out')), options.timeout || 20000);

  try {
    const url = endpoint.startsWith('http') ? endpoint : `${WP_API_BASE}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
