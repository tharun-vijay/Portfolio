# Tharun Vijay L - Executive Portfolio

An ultra-modern, high-performance executive portfolio built using **Next.js 14**, **Tailwind CSS**, **Framer Motion**, and **TypeScript** for **Tharun Vijay L** (Full-Stack & AI Systems Engineer).

![Portfolio Preview](public/Tharun_CV.pdf)

---

## ⚡ Key Features

- **Executive Obsidian Aesthetic**: Premium dark mode UI (`#080a0f`) with indigo & cyan glowing accents, glassmorphism, and custom ambient spotlight tracking.
- **Section-Wise Animated Navbar**: Real-time scroll position tracking with Framer Motion spring layout animations (`layoutId="active-section-pill"`).
- **Interactive AI Architecture Topology**: Interactive system topology visualizer showcasing Meta Platform Bots, Model Context Protocol (MCP) Toolchains, RAG Pipelines, Django/FastAPI Backends, and Docker/GCP deployments.
- **Brief & Domain-Based Competencies**: Curated tech stack cards covering Back-End, Front-End, AI & LLM Systems, Architecture & DB, Cloud & DevOps, and Tools.
- **Career Trajectory & Case Studies**: Track record highlighting full-stack ownership at Episyche Technologies, Thennai Agri Tech, and Forge Innovation & Ventures.
- **Automated Resume Sync**: Resume download button integrated directly with `Tharun_CV.pdf`.
- **Direct Contact Touchpoints**: Instant copy triggers for email (`tharunvijayln.0403@gmail.com`) and phone (`+91 6384678905`), location details, LinkedIn, and GitHub links.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Utility**: `clsx`, `tailwind-merge`

---

## 📁 Repository Structure

```
├── public/
│   └── Tharun_CV.pdf         # Resume PDF asset
├── src/
│   ├── app/
│   │   ├── globals.css       # Global design tokens & utility classes
│   │   ├── layout.tsx        # Root layout & SEO metadata
│   │   └── page.tsx          # Main page assembler
│   └── components/
│       ├── Navbar.tsx             # Animated section toggle navbar
│       ├── HeroSection.tsx        # Hero banner & key stats
│       ├── AgentVisualizer.tsx    # Interactive AI & MCP architecture topology
│       ├── Competencies.tsx       # Domain skill cards
│       ├── ExperienceTimeline.tsx # Career history timeline
│       ├── ProjectsShowcase.tsx   # Featured deliverables
│       ├── EducationSection.tsx   # Academic background
│       ├── ContactSection.tsx     # Contact information cards
│       ├── Footer.tsx             # Live IST clock & footer
│       └── BackgroundSpotlight.tsx# Ambient cursor lighting
├── package.json
├── tsconfig.json
├── next.config.js             # Includes auto-sync script for Tharun_CV.pdf
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 Getting Started Locally

### Prerequisites

- **Node.js**: `v18.x` or higher
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/tharun-vijay-portfolio.git
   cd tharun-vijay-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to view the live site.

### Building for Production

To create an optimized production build:
```bash
npm run build
npm run start
```

---

## 📄 License & Ownership

Created by **Tharun Vijay L**. All rights reserved.
- **Email**: [tharunvijayln.0403@gmail.com](mailto:tharunvijayln.0403@gmail.com)
- **Phone**: +91 6384678905
- **Location**: Coimbatore, Tamil Nadu, India
