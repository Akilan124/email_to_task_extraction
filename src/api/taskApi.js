import axios from 'axios';
import storage from '../utils/storage';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Request interceptor – attach auth token when available
api.interceptors.request.use((config) => {
  // Future: attach JWT or API key here
  return config;
});

// Response interceptor – normalize errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);

/* ─── Mock fallback using localStorage ────────────────────────────── */

const useMock = false; // Using real backend API now

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

const mock = {
  getTasks: () => Promise.resolve(storage.getTasks()),

  getTask: (id) => {
    const task = storage.getTasks().find((t) => t.id === id);
    return task ? Promise.resolve(task) : Promise.reject(new Error('Task not found'));
  },

  createTask: (data) => {
    const tasks = storage.getTasks();
    const newTask = { ...data, id: generateId(), createdAt: new Date().toISOString() };
    tasks.unshift(newTask);
    storage.setTasks(tasks);
    return Promise.resolve(newTask);
  },

  updateTask: (id, data) => {
    const tasks = storage.getTasks();
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return Promise.reject(new Error('Task not found'));
    tasks[idx] = { ...tasks[idx], ...data, updatedAt: new Date().toISOString() };
    storage.setTasks(tasks);
    return Promise.resolve(tasks[idx]);
  },

  deleteTask: (id) => {
    const tasks = storage.getTasks().filter((t) => t.id !== id);
    storage.setTasks(tasks);
    return Promise.resolve({ success: true });
  },
};

/* ─── Public API ──────────────────────────────────────────────────── */

export const taskApi = {
  getTasks:   ()           => useMock ? mock.getTasks()        : api.get('/tasks'),
  getTask:    (id)         => useMock ? mock.getTask(id)       : api.get(`/tasks/${id}`),
  createTask: (data)       => useMock ? mock.createTask(data)  : api.post('/tasks', data),
  updateTask: (id, data)   => useMock ? mock.updateTask(id, data) : api.put(`/tasks/${id}`, data),
  deleteTask: (id)         => useMock ? mock.deleteTask(id)    : api.delete(`/tasks/${id}`),
};

/* ─── OTP / Auth API (always hits backend – Twilio) ───────────────── */

export const authApi = {
  sendOtp:   (whatsapp)       => api.post('/auth/send-otp', { whatsapp }),
  verifyOtp: (whatsapp, code) => api.post('/auth/verify-otp', { whatsapp, code }),
};

export default taskApi;
