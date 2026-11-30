# Abdalla Mahmoud (Sakr) – Portfolio Website

Welcome to my personal portfolio website ([sakr-portfolio.vercel.app](https://sakr-portfolio.vercel.app/)), showcasing my experience, technical stack, and projects as a **Software Engineer specializing in MERN Stack & Java Spring Boot**.

---

## Sections & Highlights

- **Hero Section** – Animated dark-mode introduction, quick links (GitHub, LinkedIn, YouTube, Email), and direct [CV download](https://drive.google.com/file/d/1QrsBhc1Wcdjj1pXFzHsF_6vWNArhO2mW/view?usp=sharing).
- **About Me** – Engineering background (B.Sc. in Systems & Computer Engineering, Al-Azhar University, Ranked 6th with Honors), current full-time and mentorship roles, and 4 core highlight cards.
- **Professional Experience** – Structured career timeline covering:
  - **Full-Stack Engineer** at **EPS (Electric Power Systems)** *(Apr 2026 – Present)*
  - **Teaching Assistant (Software Track)** at **Digilians (MCIT)** *(Sep 2025 – Present)*
  - **MERN Stack Instructor** at **TCSC – Arab Open University** *(Dec 2025 – Sep 2026)*
- **Skills & Technologies** – 6 progress-bar categories (*Backend & Architecture*, *Frontend*, *Database & Caching*, *DevOps & AI Tooling*, *Programming Languages*, *Computer Science*) plus 23 stack chips.
- **Featured & Other Projects** – Showcasing full-stack and backend projects including **Daf3a**, **SakrRestaurant**, **GameHaven – Game Store REST API**, **SocialApp**, and more.
- **Get In Touch** – Interactive contact form powered by EmailJS with toast notifications and direct contact links.

---

## Tech Stack

- **Framework & Language:** React 18, TypeScript, Vite 6
- **Styling & UI:** Tailwind CSS v4, Radix UI / shadcn/ui, Lucide React, Font Awesome
- **Animations:** Motion (`motion/react`)
- **Contact Form:** EmailJS (`@emailjs/browser`) & `react-hot-toast`
- **Deployment:** Vercel

---

## Project Structure

```text
Sakr/
├── index.html
├── public/
│   ├── pro.jpg
│   ├── Daf3a.jpg
│   ├── Resturnt.jpg
│   ├── GameHaven.jpg
│   ├── SocialApp.jpg
│   └── ...
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    └── components/
        ├── Navigation.tsx
        ├── HeroSection.tsx
        ├── AboutSection.tsx
        ├── ExperienceSection.tsx
        ├── SkillsSection.tsx
        ├── ProjectsSection.tsx
        ├── ContactSection.tsx
        └── ui/
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/abdallaskar/Sakr.git
cd Sakr
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables (optional, for the contact form)

Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Run locally or build for production

```bash
npm run dev
npm run build
```

---

## Connect

- **Email:** [abdalla.sakr.me@gmail.com](mailto:abdalla.sakr.me@gmail.com)
- **LinkedIn:** [linkedin.com/in/abdalla-mahmoud-sakr](https://www.linkedin.com/in/abdalla-mahmoud-sakr)
- **GitHub:** [github.com/abdallaskar](https://github.com/abdallaskar)
- **YouTube:** [youtube.com/@Abdalla_Sakr](https://www.youtube.com/@Abdalla_Sakr)
- **CV:** [View Resume on Google Drive](https://drive.google.com/file/d/1QrsBhc1Wcdjj1pXFzHsF_6vWNArhO2mW/view?usp=sharing)
