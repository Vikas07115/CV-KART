import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RESUME_TEMPLATES, getTemplateRoute } from '../constants/templates';
import { BRAND } from '../constants/brand';
import TemplateCard from '../components/ui/TemplateCard';
import TemplatePreviewModal from '../components/ui/TemplatePreviewModal';

export default function Templates() {
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl"
        >
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Resume templates
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Choose a {BRAND.name} template — your profile data fills in automatically. All{' '}
            {RESUME_TEMPLATES.length} designs support one-click PDF export.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3">
          {RESUME_TEMPLATES.map((template, index) => (
            <TemplateCard
              key={template.id}
              template={template}
              index={index}
              showEditLink
              onPreview={setPreview}
              onUse={(id) => navigate(getTemplateRoute(id))}
            />
          ))}
        </div>
      </div>

      <TemplatePreviewModal src={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
