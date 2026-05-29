export const BRAND = {
  name: 'CV KART',
  tagline: 'Build resumes that get interviews',
  author: 'Vikas Mehta',
  email: 'vikasmehta777777@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vikas-mehta07',
  github: 'https://github.com/Vikas07115',
  year: new Date().getFullYear(),
};

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: BRAND.linkedin },
  { label: 'GitHub', href: BRAND.github },
  { label: 'Email', href: `mailto:${BRAND.email}` },
];
