import fs from 'node:fs';
import path from 'node:path';
import { PROJECTS } from '../src/data/portfolio.js';

const publicDir = path.resolve(process.cwd(), 'public');
const errors = [];

// 1. Check resume PDF blocker
const resumePath = path.join(publicDir, 'K-INISH-KUMAR-RESUME.pdf');
if (!fs.existsSync(resumePath)) {
  errors.push('Missing launch blocker: public/K-INISH-KUMAR-RESUME.pdf');
}

// 2. Check featured project screenshots
for (const project of PROJECTS) {
  const hasSlides = Array.isArray(project.slides) && project.slides.length > 0;
  if (!project.image && !hasSlides) {
    errors.push(`Missing screenshot for project "${project.title}" (set image or slides in src/data/portfolio.js)`);
  } else if (project.image) {
    const imgPath = path.join(publicDir, project.image.replace(/^\//, ''));
    if (!fs.existsSync(imgPath)) {
      errors.push(`Referenced screenshot does not exist: public/${project.image.replace(/^\//, '')}`);
    }
  }
}

// 3. Check OG image
const ogPath = path.join(publicDir, 'og-image.png');
if (!fs.existsSync(ogPath)) {
  errors.push('Missing Open Graph preview image: public/og-image.png (1200x630)');
}

if (errors.length > 0) {
  console.error('\nLaunch readiness check failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('Launch readiness check passed!');
