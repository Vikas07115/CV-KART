import { FiX } from 'react-icons/fi';
import LazyImage from './LazyImage';

export default function TemplatePreviewModal({ src, alt = 'Template preview', onClose }) {
  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative max-h-[min(90vh,900px)] w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={alt}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -right-1 -top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 sm:-right-2 sm:-top-2"
          aria-label="Close preview"
        >
          <FiX className="h-5 w-5" />
        </button>
        <LazyImage
          src={src}
          alt={alt}
          wrapperClassName="max-h-[min(85vh,860px)] rounded-xl bg-white p-2 shadow-2xl"
          className="max-h-[min(83vh,840px)] rounded-lg"
          objectFit="object-contain"
        />
      </div>
    </div>
  );
}
