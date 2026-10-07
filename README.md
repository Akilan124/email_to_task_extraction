# email_to_task_extraction
# AI Task Manager (Email-to-Task Extraction)

AI Task Manager is a high-performance web platform designed to streamline task management by aggregating manual entries with AI-extracted email tasks. The app features secure SMS/WhatsApp OTP authentication via Twilio and integrates seamlessly with workflow automation tools like n8n through a built-in Express webhook API.

---

## 🚀 Key Features

*   **Intelligent Dashboard:** View, filter, and track tasks (All, Pending, Completed, From Email, Manual) with interactive state counters.
*   **Secure Twilio OTP Authentication:** Step-by-step account onboarding and security via WhatsApp / SMS verification.
*   **n8n Webhook Integration:** Directly receive and parse tasks extracted from emails via an automated endpoint (`POST /api/tasks`).
*   **Modern Premium UI:** Built with React 18, Tailwind CSS, Vite, and React Router Dom featuring sleek dark-mode aesthetics, custom CSS transitions, and glassmorphic card overlays.
*   **Dual Mode Storage:** Real-time API backend synchronization with local storage fallback routines for offline usability.

---

## 📁 Project Structure

```text
auto_task_extraction/
├── server.js               # Express API backend server (Twilio & Task endpoints)
├── vite.config.js          # Vite config with dev-server proxy setup
├── package.json            # Scripts & dependencies
├── postcss.config.js       # PostCSS config for Tailwind CSS
├── tailwind.config.js      # Tailwind theme adjustments
├── index.html              # App entry document
├── src/
│   ├── main.jsx            # React root injection point
│   ├── App.jsx             # Route definitions & layout wrapper
│   ├── index.css           # Global typography & design system tokens
│   ├── api/
│   │   └── taskApi.js      # Axios client, request/response interceptors & API wrapper
│   ├── components/
│   │   ├── ConfirmModal.jsx # Reusable delete prompt modal
│   │   ├── Navbar.jsx      # Sticky responsive navigation bar
│   │   ├── StatusBadge.jsx # Task status (Pending/Completed) & source tag badges
│   │   ├── TaskCard.jsx    # Visual wrapper for tasks with hover action controls
│   │   └── TaskForm.jsx    # Form component used for creating and editing tasks
│   ├── hooks/
│   │   └── useTasks.js     # State sync hook for fetching, updating, and deleting tasks
│   ├── pages/
│   │   ├── Setup.jsx       # Initial profile creation & verification screen
│   │   ├── Dashboard.jsx   # Core task directory, stats overview, and filters
│   │   ├── AddEditTask.jsx # Task creation & mutation coordinator page
│   │   └── Settings.jsx    # Account details manager & local data eraser
│   └── utils/
│       └── storage.js      # LocalStorage configuration keys & accessors
```

---

## 🛠️ Tech Stack

*   **Frontend:** React 18, React Router v6, Tailwind CSS, Axios, Vite
*   **Backend:** Node.js, Express, CORS
*   **Communication / Security:** Twilio SMS and Verification Services
*   **Target Automation / AI Integration:** n8n Workflow Automation

---

## ⚙️ Setup & Installation

### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm (v9 or higher)
*   A active [Twilio Account](https://www.twilio.com) with a Messaging Service SID / Verify Service SID.

### 1. Clone the repository
```bash
git clone <repository-url>
cd auto_task_extraction
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file at the root of the project with the following configuration details:

```env
# Twilio Configuration
TWILIO_ACCOUNT_SID="your_twilio_account_sid"
TWILIO_AUTH_TOKEN="your_twilio_auth_token"
TWILIO_VERIFY_SERVICE_SID="your_twilio_messaging_service_or_verify_sid"

# Express Server Configuration
PORT=3001
```

---

## 🏃 Running the Application

### Running Both Client and Server Concurrently (Recommended)
You can launch both the React/Vite development server and the Express API server with a single command:
```bash
npm run dev:all
```
*   **Web App URL:** `http://localhost:5173`
*   **API Server URL:** `http://localhost:3001`

### Running Individually
To run the Vite client application alone:
```bash
npm run dev
```

To run the Express backend server alone:
```bash
npm run server
```

---

## 🔌 API Documentation & Webhooks

The backend Express application (`server.js`) operates on port `3001` and handles task modifications and authentication routines.

### Tasks Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/tasks` | Retrieves all tasks. |
| **GET** | `/api/tasks/:id` | Retrieves a single task by its unique ID. |
| **POST** | `/api/tasks` | Creates a new task (Webhook endpoint). |
| **PUT** | `/api/tasks/:id` | Updates task parameters (Name, Description, Status, etc.). |
| **DELETE** | `/api/tasks/:id` | Deletes a task. |

#### Webhook Endpoint for n8n: `POST /api/tasks`
For automated email-to-task pipelines (like an n8n workflow listening for incoming emails, processing them with AI/LLMs to extract actions, deadlines, and descriptions), forward a JSON payload to this endpoint:

```json
{
  "name": "Review Q2 Budget Report",
  "description": "Analyze financial sheets attached in yesterday's mail and draft feedback.",
  "deadline": "2026-06-15",
  "source": "email",
  "status": "pending"
}
```

### Authentication Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/auth/send-otp` | Generates a 6-digit OTP code and triggers SMS/WhatsApp dispatch via Twilio. |
| **POST** | `/api/auth/verify-otp` | Verifies the user-entered 6-digit OTP code against the active record. |

---

## 🔄 n8n Automation Guide

To extract tasks from emails using n8n, follow these steps:

**Email Trigger:** Set up a Gmail or IMAP Email trigger node in n8n to ingest incoming emails.

**AI Task Processing:** Send the email's subject and body to an LLM node (such as OpenAI GPT-4 or Anthropic Claude) with a prompt to structure tasks into JSON format containing name, description, and deadline.

**API Dispatch:** Use an HTTP Request node to POST the generated JSON data to http://localhost:3001/api/tasks.

**Dashboard Integration:** Extracted tasks will instantly appear on your AI Task Manager Dashboard, tagged with a From Email badge.