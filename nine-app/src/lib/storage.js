/**
 * storage.js
 *
 * Thin wrapper around localStorage for persisting board items.
 * Falls back gracefully if localStorage is unavailable (e.g. private mode quirks).
 *
 * Data schema — each item is an object with at minimum:
 *   { id, type, at, col? }
 *   type = "image" | "video" | "link" | "text"
 */

const STORAGE_KEY = 'nine_board_v1';

/**
 * Load all board items from localStorage.
 * Returns an empty array if nothing is stored or on parse error.
 */
export function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.warn('[9] Failed to load items from storage:', err);
    return [];
  }
}

/**
 * Persist the full items array to localStorage.
 * @param {Array} items — the complete current board state
 */
export function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    // QuotaExceededError — storage is full (common with many base64 images)
    console.warn('[9] Failed to save items to storage:', err);
    throw new Error('Storage full. Try removing some items first.');
  }
}

/**
 * Generate a unique ID for a new board item.
 * Uses timestamp + random suffix for collision resistance.
 */
export function generateId() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
