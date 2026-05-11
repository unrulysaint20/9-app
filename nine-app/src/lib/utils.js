/**
 * utils.js
 *
 * Shared pure utility functions used across the app.
 */

/**
 * Detect a human-readable source name from a URL.
 * Used for link badges and "Open in …" CTAs.
 *
 * @param {string} url
 * @returns {string}  e.g. "Pinterest", "X", "Behance"
 */
export function detectSource(url) {
  try {
    const hostname = new URL(url).hostname.replace('www.', '');

    if (hostname.includes('pinterest')) return 'Pinterest';
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) return 'X';
    if (hostname.includes('behance'))    return 'Behance';
    if (hostname.includes('dribbble'))   return 'Dribbble';
    if (hostname.includes('instagram'))  return 'Instagram';
    if (hostname.includes('unsplash'))   return 'Unsplash';
    if (hostname.includes('figma'))      return 'Figma';

    // Capitalise the first segment of the hostname as a fallback
    const segment = hostname.split('.')[0];
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  } catch {
    return 'Web';
  }
}

/**
 * Fetch an Open Graph / Twitter Card preview for any URL using the
 * free Microlink API (https://microlink.io).
 *
 * @param {string} url
 * @returns {Promise<{ title, description, image, url }>}
 */
export async function fetchLinkPreview(url) {
  const endpoint = `https://api.microlink.io/?url=${encodeURIComponent(url)}`;
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`Microlink returned ${response.status}`);
  }

  const json = await response.json();

  if (json.status !== 'success') {
    throw new Error('Preview not available for this URL');
  }

  return {
    title:       json.data.title       || '',
    description: json.data.description || '',
    image:       json.data.image?.url  || null,
    url:         json.data.url         || url,
  };
}

/**
 * Compute a dynamic aspect ratio for text cards based on content length.
 * Returns height/width (e.g. 1.2 = slightly taller than wide).
 *
 * @param {string} text
 * @returns {number}
 */
export function textAspectRatio(text = '') {
  const lines = Math.ceil(text.length / 26);
  return Math.min(Math.max(lines * 0.2 + 0.75, 0.9), 1.65);
}

/**
 * Simple date formatter — returns a short relative string.
 * @param {number} timestamp — ms since epoch
 * @returns {string}
 */
export function relativeDate(timestamp) {
  const diff = Date.now() - timestamp;
  const mins  = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days  = Math.floor(diff / 86_400_000);

  if (mins  <  1) return 'just now';
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  <  7) return `${days}d ago`;

  return new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
