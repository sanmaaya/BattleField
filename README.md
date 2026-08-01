# ⚔️ Battlefield: HackVerse Platform

Welcome to **Battlefield (HackVerse)**—the premium, high-fidelity developer tournament arena. This platform is designed to make organizing, participating in, and managing hackathons seamless and visually stunning. 

Whether you are a developer looking to form a squad, an organizer hosting the next big tech tournament, or someone exploring active projects, this guide explains everything you need to know about the platform.

---

## 🎨 Visual Preview (Theme & Aesthetic)

The Battlefield platform has been upgraded with a premium, high-fidelity developer tournament aesthetic. Our design system features:
- **Clean SaaS Typography**: A modern, high-contrast sans-serif type system (Outfit) replaces retro fonts for a professional tournament environment.
- **Deep Slate-Emerald Palette**: A custom, extremely dark green-gray slate background (#04070a) coupled with vibrant neon emerald (#00df82) accents and soft green glassmorphism radial glows.
- **Dynamic Micro-Interactions**: Smooth hover transitions, floating 3D dashboard visualizers, and polished outline interfaces.

### 1. The Arena (Premium Landing Page)
The front lobby of the platform where visitors can see live tournament statuses, prize pools, active creator stats, and browse featured hackathons—all styled with a clean neon-green accent glow and a dark grid pattern.
![Premium Landing Page](./screenshots/landing.png)

### 2. High-Tech Split Screen Login (Desktop View)
Redesigned login and signup page containing a premium cybernetic agent avatar illustration on the left panel, and a clean, user-friendly form on the right.
![Desktop Login Split](./screenshots/login_split.png)

### 3. Fully Responsive Mobile Login
On smaller screens/mobile devices, the artwork side is hidden, and the form dynamically adapts to fit full-width.
![Mobile Login Responsive](./screenshots/login_mobile.png)

### 4. Digital Passport (Dashboard HUD)
Once authenticated, each user receives a custom digital **Access Pass** showing their role classification, secure agent ID, coordinates, and system state, fully aligned with the dark-green theme.
![Dashboard Pass](./screenshots/dashboard_pass.png)

### 5. Squad Workspace (Coordination Panel)
Teammates can view their active squads, monitor member approvals, and copy the squad decrypt key to invite others.
![Squad Workspace](./screenshots/squad_workspace.png)

### 6. Smart Validation (Squad Full Handling)
The platform enforces strict safety rules: for example, if a team has reached its capacity, other users are blocked from joining to ensure fair play.
![Squad Capacity Blocked](./screenshots/squad_full_error.png)

---

## 👥 User Roles

Battlefield supports four dedicated classifications:
1. **Participant (Hacker)**: Browse events, create new squads, invite teammates, or join existing teams using secure 6-character decrypt keys.
2. **Organizer (Host)**: Configure new hackathons (theme, deadlines, team limits, judging criteria), toggle registrations, and approve/reject squad entry statuses.
3. **Judge (Reviewer)**: Assigned to evaluate submissions based on set criteria (e.g., complexity, UI/UX, scalability).
4. **Admin**: Super-user terminal containing access to all platform parameters.

---

## ⚙️ Workflows & User Flows

Here is how different users interact with the website:

### 1. Participant (Hacker) Flow
```
[ Land on Homepage ] ➔ [ Access Terminal (Login/Signup) ] ➔ [ Receive Access Pass ]
                                                                       │
                                                                       ▼
[ Access Team Workspace ] ◀── [ Register: Create Squad OR Input Invite Code ] ◀── [ Browse Arena Catalog ]
```
* **Step A**: Sign up/Log in to receive your digital identification pass.
* **Step B**: Browse active tournaments in the **Arena**.
* **Step C**: Create your own squad (as the Leader) or enter an invite code (e.g. `F17D9A`) to join your teammate's squad.
* **Step D**: Manage your team members in the **Squad Coordination** panel.

### 2. Organizer Flow
```
[ Create Account (Organizer) ] ➔ [ Access Organizer Console ]
                                         │
                                         ▼
[ Approve/Reject Registered Teams ] ◀── [ Create & Configure Hackathon Event ] ➔ [ Toggle Registration ON/OFF ]
```
* **Step A**: Log in and enter the **Organizer Console**.
* **Step B**: Click **Create Hackathon** and fill in key details (theme, timeline, max squad size, venue, and criteria).
* **Step C**: Open/Close registration with a single click.
* **Step D**: Monitor incoming squads and change their registration state to **Approved** or **Rejected**.

---

## 🚀 Running Battlefield Locally

To start the platform on your own computer:

### Prerequisites
- Install **Node.js** (v18 or above)
- Install **MongoDB** (Ensure local MongoDB is running on port `27017`)

### Simple Startup Steps

1. **Install Dependencies**:
   Open a terminal in the project root folder and run:
   ```bash
   npm run install:all
   ```
   *(This automatically downloads all required files for both the frontend website and backend server).*

2. **Seed Sample Data**:
   To populate the system with preconfigured hackathons and test users, run:
   ```bash
   cd backend
   node seedTestDB.js
   cd ..
   ```

3. **Start Development Terminal**:
   From the main folder, run:
   ```bash
   npm run dev
   ```
   - Your web page will launch on: **`http://localhost:5173`**
   - The backend database connector will launch on: **`http://localhost:5000`**

### Test Accounts
You can log in immediately using these pre-seeded credentials:
- **Alice Participant (Hacker)**: `alice@example.com` // `password123`
- **Bob Participant (Hacker)**: `bob@example.com` // `password123`
- **Organizer**: `organizer@example.com` // `password123`