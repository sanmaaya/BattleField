# ⚔️ Battlefield — The Developer Tournament Arena

> **The ultimate battleground for developers.** Organize hackathons, form elite squads, compete, and rise up the leaderboard — all wrapped in a premium, cyberpunk-grade interface.

---

## 🌌 Visual Preview

Battlefield has been redesigned with a full **Electric Cyberpunk** theme — deep space black backgrounds, electric indigo/violet card accents, cyan glows, and a grid overlay that makes every page feel alive.

### 🏠 Landing Page — "We Are Battlefield"
Active tournaments are displayed front and center with rich card layouts, status badges, and smooth hover animations. The featured tournament card uses a deep **indigo-violet** fill for premium contrast.

![Landing Page](./screenshots/landing.png)

### 🔐 Login — Split Screen Terminal
A premium split-screen login with a cyberpunk avatar on the left panel and a clean, animated form on the right. Social auth buttons (Google, Apple, Facebook) are included.

![Desktop Login](./screenshots/login_split.png)

### 📱 Mobile Login
The artwork panel collapses gracefully on mobile — just the form, full-width.

![Mobile Login](./screenshots/login_mobile.png)

### 🎖️ Digital Access Pass (Dashboard)
Once authenticated, your **Digital Passport** shows your role, secure agent ID, coordinates, and system state — styled in the deep indigo palette.

![Dashboard Pass](./screenshots/dashboard_pass.png)

### 🧑‍🤝‍🧑 Squad Workspace (Coordination Panel)
Form a squad, share your 6-character invite key, monitor team member approvals, and manage your team roster in real time.

![Squad Workspace](./screenshots/squad_workspace.png)

### 🚫 Smart Validation — Squad Full Handling
The platform enforces fair-play rules. When a squad is full, new applicants are blocked with a clear error state.

![Squad Full](./screenshots/squad_full_error.png)

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| **Primary Bg** | `#030712` (slate-950) | Page backgrounds |
| **Featured Card** | `#1e1b4b` (indigo-950) | Highlighted tournament card |
| **Accent** | `#6366f1` (indigo-500) | Buttons, borders, glows |
| **Cyber Glow** | `#00f0ff` (electric cyan) | Hover effects, spinners |
| **Text Primary** | `#ffffff` | Headings |
| **Text Muted** | `#64748b` (slate-500) | Subtext, metadata |
| **Font** | `Outfit` (Google Fonts) | All UI text |

---

## 👥 User Roles

| Role | Description |
|---|---|
| **Participant** | Browse events, form squads, join via invite codes, submit projects |
| **Organizer** | Create & configure hackathons, manage registrations, approve squads |
| **Judge** | Evaluate submissions against defined criteria (complexity, UI/UX, impact) |
| **Admin** | Full platform access — manage users, events, and system configuration |

---

## ⚙️ Platform Workflows

### Participant Flow
```
Land on Homepage ➔ Login / Sign Up ➔ Receive Digital Access Pass
                                               │
                                               ▼
  Squad Workspace ◀── Create Squad OR Join via Invite Code ◀── Browse Active Tournaments
```

- Browse active tournaments on the Landing Page
- Register and get your **Digital Passport**
- Create a squad (you become the Leader) or join via a 6-char invite code
- Manage your squad from the Squad Coordination panel
- Submit your project before the deadline

### Organizer Flow
```
Create Organizer Account ➔ Organizer Console
                                    │
                                    ▼
  Approve / Reject Squads ◀── Create & Configure Event ➔ Toggle Registration ON/OFF
```

- Log in → enter the **Organizer Console**
- Create a hackathon with theme, timeline, team limits, venue, and judging criteria
- Open/close registration with one click
- Monitor and approve/reject incoming squads

---

## 🚀 Running Locally

### Prerequisites
- **Node.js** v18+
- **MongoDB** — either local (`mongodb://127.0.0.1:27017`) or MongoDB Atlas (set `MONGO_URI` in `backend/.env`)

### 1. Install All Dependencies
```bash
npm run install:all
```

### 2. Configure Environment
Create or edit `backend/.env`:
```env
PORT=5000
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/battlefield
# OR for Atlas:
# MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/?appName=Cluster0
```

### 3. Seed Sample Data
```bash
cd backend
node seedTestDB.js
cd ..
```

### 4. Start the Dev Server
```bash
npm run dev
```

| Service | URL |
|---|---|
| Frontend (React + Vite) | http://localhost:5173 |
| Backend (Express API) | http://localhost:5000 |

---

## 🧪 Test Accounts

Pre-seeded credentials ready to use immediately:

| Role | Email | Password |
|---|---|---|
| Participant | `alice@example.com` | `password123` |
| Participant | `bob@example.com` | `password123` |
| Organizer | `organizer@example.com` | `password123` |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Auth** | JWT (JSON Web Tokens) |
| **UI Icons** | React Icons |
| **Font** | Outfit (Google Fonts) |

---

## 📁 Project Structure

```
Battlefield/
├── frontend/            # React + Vite app
│   └── src/
│       ├── components/  # Header, Footer, reusable UI
│       ├── pages/       # Landing, Login, Signup, Dashboard, etc.
│       ├── context/     # AuthContext
│       └── services/    # Axios API service
├── backend/             # Express REST API
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API route handlers
│   ├── middleware/       # Auth middleware
│   └── seedTestDB.js    # Database seeder
└── screenshots/         # Platform preview images
```

---

<p align="center">Made with ⚡ by the Battlefield Team</p>