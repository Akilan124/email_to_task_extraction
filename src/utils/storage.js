// src/utils/storage.js

// Centralized keys for localStorage
const STORAGE_KEYS = {
  USER_EMAIL: 'aitm_user_email',
  USER_WHATSAPP: 'aitm_user_whatsapp',
  TASKS: 'aitm_tasks',
  SETUP_COMPLETE: 'aitm_setup_complete',
};

// User info helpers
export const saveUser = ({ email, phone }) => {
  localStorage.setItem(STORAGE_KEYS.USER_EMAIL, email);
  localStorage.setItem(STORAGE_KEYS.USER_WHATSAPP, phone);
};

export const loadUser = () => {
  const email = localStorage.getItem(STORAGE_KEYS.USER_EMAIL) || '';
  const phone = localStorage.getItem(STORAGE_KEYS.USER_WHATSAPP) || '';
  return { email, phone };
};

export const getUserEmail = () => localStorage.getItem(STORAGE_KEYS.USER_EMAIL) || '';
export const setUserEmail = (email) => localStorage.setItem(STORAGE_KEYS.USER_EMAIL, email);
export const getUserWhatsApp = () => localStorage.getItem(STORAGE_KEYS.USER_WHATSAPP) || '';
export const setUserWhatsApp = (phone) => localStorage.setItem(STORAGE_KEYS.USER_WHATSAPP, phone);

// Setup completion flag
export const isSetupComplete = () => localStorage.getItem(STORAGE_KEYS.SETUP_COMPLETE) === 'true';
export const setSetupComplete = (value) => localStorage.setItem(STORAGE_KEYS.SETUP_COMPLETE, String(value));

// Task storage helpers
export const getTasks = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS)) || [];
  } catch {
    return [];
  }
};
export const setTasks = (tasks) => localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));

// Default export for compatibility with existing imports
export default {
  saveUser,
  loadUser,
  getUserEmail,
  setUserEmail,
  getUserWhatsApp,
  setUserWhatsApp,
  isSetupComplete,
  setSetupComplete,
  getTasks,
  setTasks,
};
