import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import twilio from 'twilio';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* ─── Twilio client ───────────────────────────────────────────────── */

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);
const VERIFY_SID = process.env.TWILIO_VERIFY_SERVICE_SID;

// In-memory store for OTPs (for development purposes)
const otps = new Map();

// In-memory store for Tasks (for development purposes)
let tasks = [];

/* ─── Task Routes ─────────────────────────────────────────────────── */

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Get a single task
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (task) {
    res.json(task);
  } else {
    res.status(404).json({ success: false, message: 'Task not found' });
  }
});

// Create a task (this is the webhook endpoint for n8n)
app.post('/api/tasks', (req, res) => {
  const newTask = {
    ...req.body,
    id: generateId(),
    createdAt: new Date().toISOString()
  };
  tasks.unshift(newTask); // Add to beginning of list
  console.log(`[Task] Created new task via API: ${newTask.title || 'Untitled'}`);
  res.status(201).json(newTask);
});

// Update a task
app.put('/api/tasks/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === req.params.id);
  if (idx !== -1) {
    tasks[idx] = { ...tasks[idx], ...req.body, updatedAt: new Date().toISOString() };
    res.json(tasks[idx]);
  } else {
    res.status(404).json({ success: false, message: 'Task not found' });
  }
});

// Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== req.params.id);
  if (tasks.length < initialLength) {
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false, message: 'Task not found' });
  }
});

/* ─── OTP Routes ──────────────────────────────────────────────────── */

// Send OTP to WhatsApp
app.post('/api/auth/send-otp', async (req, res) => {
  const { whatsapp } = req.body;

  if (!whatsapp) {
    return res.status(400).json({ success: false, message: 'WhatsApp number is required' });
  }

  // Normalize: strip spaces/dashes, ensure + prefix
  const phone = whatsapp.replace(/[\s-]/g, '').replace(/^(?!\+)/, '+');

  try {
    // Generate a random 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store it in memory for 5 minutes
    otps.set(phone, { code, expires: Date.now() + 5 * 60 * 1000 });

    await twilioClient.messages.create({
      messagingServiceSid: VERIFY_SID, // The user provided an MG... SID
      to: phone,
      body: `Your AI Task Manager verification code is: ${code}`
    });

    console.log(`[OTP] Sent SMS to ${phone} with code ${code}`);
    res.json({ success: true, message: 'Verification code sent via SMS' });
  } catch (err) {
    console.error('[OTP] Send error:', err);
    res.status(500).json({ success: false, message: 'Failed to send OTP. Please try again.', error: err });
  }
});

// Verify OTP
app.post('/api/auth/verify-otp', async (req, res) => {
  const { whatsapp, code } = req.body;

  if (!whatsapp || !code) {
    return res.status(400).json({ success: false, message: 'WhatsApp number and code are required' });
  }

  const phone = whatsapp.replace(/[\s-]/g, '').replace(/^(?!\+)/, '+');

  try {
    const record = otps.get(phone);

    if (!record) {
      return res.status(400).json({ success: false, message: 'OTP not found or expired. Please request a new one.' });
    }

    if (Date.now() > record.expires) {
      otps.delete(phone);
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    if (record.code === code) {
      otps.delete(phone); // successful verification, remove code
      console.log(`[OTP] Verified for ${phone}`);
      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, message: 'Invalid OTP' });
    }
  } catch (err) {
    console.error('[OTP] Verify error:', err);
    res.status(400).json({ success: false, message: 'An error occurred during verification.', error: err });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/* ─── Start ───────────────────────────────────────────────────────── */

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n  🚀 API server running at http://localhost:${PORT}`);
  console.log(`  📧 Twilio Verify SID: ${VERIFY_SID ? '✓ configured' : '✗ missing'}\n`);
});
