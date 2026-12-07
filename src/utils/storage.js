/**
 * Safely reads and parses JSON data from Local Storage.
 * @param {string} key - Local Storage key
 * @param {*} fallbackValue - Value returned when key is missing or invalid
 * @returns {*} Parsed stored value or fallback
 */
export const loadFromStorage = (key, fallbackValue) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallbackValue;
    return JSON.parse(raw);
  } catch (error) {
    console.error(`Failed to read "${key}" from localStorage:`, error);
    return fallbackValue;
  }
};

/**
 * Safely serializes and saves data to Local Storage.
 * @param {string} key - Local Storage key
 * @param {*} value - Data to serialize
 */
export const saveToStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to save "${key}" to localStorage:`, error);
  }
};
