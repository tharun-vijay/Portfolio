const fs = require('fs');
const path = require('path');

// Automatically ensure Tharun_CV.pdf is copied to public directory for resume download
try {
  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  const sourcePdf = path.join(__dirname, 'Tharun_CV.pdf');
  const targetPdf = path.join(publicDir, 'Tharun_CV.pdf');
  if (fs.existsSync(sourcePdf)) {
    fs.copyFileSync(sourcePdf, targetPdf);
    console.log('Successfully synced Tharun_CV.pdf to public directory.');
  }
} catch (e) {
  console.error('Failed to copy resume PDF:', e);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
};

module.exports = nextConfig;
