import resume1 from '../assets/resume_template1.jpg';
import resume2 from '../assets/resume_template2.jpg';
import resume3 from '../assets/resume3.png';
import resume4 from '../assets/resume4.png';
import resume5 from '../assets/resume5.png';

/** Single source of truth for all resume templates */
export const RESUME_TEMPLATES = [
  {
    id: 1,
    name: 'Professional Classic',
    desc: 'Clean two-column layout for tech and business roles.',
    preview: resume1,
    layout: 1,
  },
  {
    id: 2,
    name: 'Modern Minimal',
    desc: 'Spacious design with strong typography hierarchy.',
    preview: resume2,
    layout: 2,
  },
  {
    id: 3,
    name: 'Executive Edge',
    desc: 'Bold header and refined sections for senior roles.',
    preview: resume3,
    layout: 1,
    theme: 3,
  },
  {
    id: 4,
    name: 'Creative Sidebar',
    desc: 'Accent sidebar layout ideal for design and product roles.',
    preview: resume4,
    layout: 2,
    theme: 4,
  },
  {
    id: 5,
    name: 'Clean Impact',
    desc: 'High-contrast structure optimized for ATS and recruiters.',
    preview: resume5,
    layout: 1,
    theme: 5,
  },
];

export const TEMPLATE_COUNT = RESUME_TEMPLATES.length;

export function getTemplateById(id) {
  const numericId = Number(id);
  return RESUME_TEMPLATES.find((t) => t.id === numericId) ?? RESUME_TEMPLATES[0];
}

export function getTemplateRoute(id) {
  return `/resume/template=${id}`;
}

export function parseTemplateIdFromParam(templateParam) {
  if (!templateParam) return 1;
  const match = templateParam.match(/=(\d+)/);
  const id = match ? Number(match[1]) : Number(templateParam);
  return Number.isFinite(id) && id >= 1 && id <= TEMPLATE_COUNT ? id : 1;
}
