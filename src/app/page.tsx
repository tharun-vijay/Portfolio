'use client';

import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AgentVisualizer from '@/components/AgentVisualizer';
import Competencies from '@/components/Competencies';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import EducationSection from '@/components/EducationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-obsidian text-slate-100 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AgentVisualizer />
      <Competencies />
      <ExperienceTimeline />
      <ProjectsShowcase />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
