import type { Metadata } from 'next';
import './globals.css';
import BackgroundSpotlight from '@/components/BackgroundSpotlight';

export const metadata: Metadata = {
  title: 'Tharun Vijay L | Full-Stack & AI Systems Engineer',
  description: 'Executive Portfolio of Tharun Vijay L — Full-Stack Engineer building AI chatbot agent platforms, MCP toolchains, RAG models, and scalable microservices across Meta ecosystems.',
  keywords: [
    'Tharun Vijay L',
    'Full-Stack Engineer',
    'AI Engineer',
    'MCP Tools',
    'Model Context Protocol',
    'RAG Architecture',
    'Django',
    'FastAPI',
    'Next.js',
    'React',
    'Docker',
    'GCP',
    'Episyche Technologies',
  ],
  authors: [{ name: 'Tharun Vijay L' }],
  openGraph: {
    title: 'Tharun Vijay L | Full-Stack & AI Systems Engineer',
    description: 'Executive Portfolio — Full-Stack Engineer specializing in Agentic AI Systems, MCP Toolchains & Scalable SaaS Platforms.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Tharun Vijay L Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tharun Vijay L | Full-Stack & AI Systems Engineer',
    description: 'Executive Portfolio — Full-Stack Engineer building AI chatbot agent platforms, MCP toolchains & RAG systems.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-obsidian text-slate-100 antialiased font-sans min-h-screen selection:bg-indigo-500/30 selection:text-white">
        <BackgroundSpotlight />
        {children}
      </body>
    </html>
  );
}
