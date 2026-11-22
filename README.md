# 🚀 Kyush Kumar — Developer Portfolio

A modern, fast, and interactive personal portfolio web application built with **React 19**, **Vite**, **WebGL Fluid Animations**, and **Vercel Serverless Email API**.

🌐 **Live Demo:** [kyush-portfolio.vercel.app](https://kyush-portfolio.vercel.app/)

---

## ✨ Features

- **🌐 Live Global Visitor Counter**: Real-time session-locked visitor counter powered by CountAPI.
- **🌊 Interactive Fluid Background**: Responsive WebGL particle fluid simulation reacting to cursor movements.
- **🪢 Interactive Rope Intro**: Physics-driven interactive rope animation for welcoming visitors.
- **🧭 Symmetrical Floating & Mobile Grid Navigation**: Clean floating top navbar for desktop + top-right glassmorphism 2-column menu popup for mobile.
- **👤 About & Education Cards**: Highlighted academic background, university CGPA, and personal overview.
- **🏆 Organic Zigzag Achievements Timeline**: Milestone achievements presented in a connected vertical timeline.
- **📜 Certifications Hub**: Interactive showcase of certificates (Oracle Cloud GenAI, IEI Membership, ATF 2025, Energy Literacy Training).
- **⚙️ Dynamic Skills Matrix**: Categorized tech stack badges (Python, C++, HTML, CSS, Git, VS Code).
- **💻 Featured Projects**: Curated project cards with live links and GitHub repository shortcuts (*MineSafe*, *HTML & CSS Projects*).
- **📄 Resume Modal Viewer**: In-app PDF viewer modal with instant one-click downloading and direct PDF opening.
- **📬 Serverless Contact Form**: Direct email delivery to `kyushkumar212@gmail.com` powered by **Resend** and Vercel Serverless Functions with one-click direct email fallback.
- **📊 Vercel Analytics & Speed Insights**: Integrated real-time telemetry and Web Vitals monitoring.

---

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React 19, JavaScript (ES6+), HTML5 Canvas |
| **Styling** | Vanilla CSS3 (Glassmorphism, CSS Grid, Micro-animations) |
| **Graphics** | WebGL (`webgl-fluid`) |
| **Backend & APIs** | Vercel Serverless Functions, Resend API, CountAPI |
| **Analytics** | Vercel Web Analytics, Vercel Speed Insights |
| **Build & Tooling** | Vite 8, Oxlint |

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/kyush02/Portfolioo.git
cd Portfolioo
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 🔑 Environment Variables

To enable email delivery via the contact form, configure the following variables in your local `.env` or in Vercel (**Project Settings → Environment Variables**):

```env
# Resend API Key from https://resend.com/api-keys
RESEND_API_KEY=re_your_resend_api_key_here

# Destination email (Must match your registered Resend account email if using free tier with onboarding@resend.dev)
RECIPIENT_EMAIL=kyushkumar212@gmail.com
```

> **Important**: If `RESEND_API_KEY` is not configured in Vercel, the form gracefully falls back and offers visitors a one-click button to send their message directly to your inbox via their default mail client/Gmail.

---

## 👤 Author

**Kyush Kumar**  
*Computer Science & Engineering Student at Guru Ghasidas Vishwavidyalaya*  
📍 Bilaspur, Chhattisgarh / Patna, Bihar, India

- 🌐 **Portfolio**: [kyush-portfolio.vercel.app](https://kyush-portfolio.vercel.app/)
- 💻 **GitHub**: [@kyush02](https://github.com/kyush02)
- 👔 **LinkedIn**: [kyush-kumar](https://linkedin.com/in/kyush-kumar)
- ✉️ **Email**: kyushkumar212@gmail.com / kyushkumar@gmail.com
