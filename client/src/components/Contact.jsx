import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { BRAND, SOCIAL_LINKS } from '../constants/brand';

const icons = {
  LinkedIn: FaLinkedin,
  GitHub: FaGithub,
  Email: FaEnvelope,
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass mx-auto max-w-lg rounded-3xl p-8 shadow-xl sm:p-10"
      >
        <h1 className="text-3xl font-bold text-slate-900">Contact {BRAND.name}</h1>
        <p className="mt-3 text-slate-600">
          Questions, feedback, or partnership inquiries? Reach out to {BRAND.author}.
        </p>

        <div className="mt-8 space-y-4">
          <a
            href={`mailto:${BRAND.email}`}
            className="flex items-center gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <FaEnvelope className="h-5 w-5" />
            </span>
            <div className="text-left">
              <p className="text-sm font-medium text-slate-500">Email</p>
              <p className="font-semibold text-slate-900">{BRAND.email}</p>
            </div>
          </a>

          {SOCIAL_LINKS.map(({ label, href }) => {
            const Icon = icons[label];
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="text-left">
                  <p className="text-sm font-medium text-slate-500">{label}</p>
                  <p className="text-sm font-semibold text-indigo-600 truncate max-w-[240px]">
                    {href.replace('mailto:', '')}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          © {BRAND.year} {BRAND.name} · Crafted by {BRAND.author}
        </p>
      </motion.div>
    </div>
  );
}
