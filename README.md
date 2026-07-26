# Tcongs Infotech Home Page Redesign

Redesigned the Tcongs Infotech home page with a modern, responsive, and animated UI using React, Vite, Tailwind CSS, and Framer Motion.  
This project was built as part of a frontend web development internship assignment to demonstrate UI/UX design, responsiveness, code quality, and deployment skills.

## Live Demo

- Live URL: https://tcongs-home-weld.vercel.app

## Features

- Modern agency-style landing page for Tcongs Infotech
- Responsive layout for mobile, tablet, and desktop
- Smooth entrance animations and hover interactions using Framer Motion
- Clean component-based structure (Navbar, Hero, Services, About, Process, Technologies, Testimonials, Contact, Footer)
- Tailwind CSS-driven design with consistent spacing, colors, and typography
- Built and deployed using a production-ready React + Vite setup

## Tech Stack

- **React** (with Vite)
- **Tailwind CSS**
- **Framer Motion**
- **Vercel** (deployment)

## Project Structure

```bash
src/
├── App.jsx
├── main.jsx
├── index.css
└── components/
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── Services.jsx
    ├── About.jsx
    ├── Process.jsx
    ├── Technologies.jsx
    ├── Testimonials.jsx
    ├── ContactCTA.jsx
    ├── Footer.jsx
    └── AnimatedSection.jsx
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/developer-vishal-web/tcongs-home.git
cd tcongs-home

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:5173` (default Vite dev port) in your browser to view the app in development mode.

### Build

```bash
npm run build
```

This command creates an optimized production build in the `dist` folder.

### Preview

```bash
npm run preview
```

Preview the production build locally before deploying.

## Deployment

This project is deployed on **Vercel**.

Basic steps:

1. Push the project to a GitHub repository.  
2. Log in to Vercel and import the GitHub repo.  
3. Framework preset: `Vite`  
4. Build command: `npm run build`  
5. Output directory: `dist`  
6. Deploy and use the generated URL as the live demo link.

## Assignment Context

This project was created for the **Tcongs Infotech Web Development Internship** assignment:

- Task: Redesign only the home page of [Tcongs Infotech](https://tcongsinfotech.com/).
- Focus: Modern UI/UX, responsiveness, clean design, and deployment.
- Tech: Any frontend stack (React, Next.js, etc.); this implementation uses React + Vite + Tailwind CSS + Framer Motion.
- Hosting: Deployed on Vercel.

## Author

- **Name:** webdev vishal  
- **Role:** BCA student & aspiring Full Stack Web Developer  
- **Location:** Deoria, Uttar Pradesh, India