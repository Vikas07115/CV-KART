import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEye, FiArrowRight } from 'react-icons/fi';
import LazyImage from './LazyImage';

export default function TemplateCard({
  template,
  index = 0,
  onPreview,
  onUse,
  useHref,
  showEditLink = false,
  compact = false,
}) {
  const previewHeight = compact ? 'h-44 sm:h-48' : 'h-52 sm:h-56 md:h-64';

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/40"
    >
      <div className={`relative ${previewHeight} shrink-0 bg-gradient-to-b from-slate-50 to-white p-3 sm:p-4`}>
        <LazyImage
          src={template.preview}
          alt={`${template.name} resume template preview`}
          wrapperClassName="h-full w-full rounded-xl"
          className="rounded-xl"
          objectFit="object-contain object-top"
        />
        <button
          type="button"
          onClick={() => onPreview?.(template.preview)}
          className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-md backdrop-blur transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          aria-label={`Preview ${template.name}`}
        >
          <FiEye aria-hidden /> Preview
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{template.name}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
          {template.desc}
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          {useHref ? (
            <Link
              to={useHref}
              className="btn-primary flex-1 py-2.5 text-center text-sm"
            >
              Use template <FiArrowRight className="inline" aria-hidden />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onUse?.(template.id)}
              className="btn-primary flex-1 py-2.5 text-sm"
            >
              Use template <FiArrowRight className="inline" aria-hidden />
            </button>
          )}
          {showEditLink && (
            <Link to="/profile" className="btn-secondary py-2.5 text-center text-sm">
              Edit data
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
