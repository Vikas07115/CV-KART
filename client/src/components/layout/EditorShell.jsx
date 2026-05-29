import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiUser,
  FiBook,
  FiFolder,
  FiBriefcase,
  FiStar,
  FiChevronRight,
  FiEye,
} from 'react-icons/fi';
import LivePreview from '../resume/LivePreview';
import { useResumeProgress } from '../../hooks/useResumeProgress';
import { useAutoSave } from '../../hooks/useAutoSave';

const SECTIONS = [
  { path: '/profile', label: 'Profile', icon: FiUser },
  { path: '/education', label: 'Education', icon: FiBook },
  { path: '/projects', label: 'Projects', icon: FiFolder },
  { path: '/experience', label: 'Experience', icon: FiBriefcase },
  { path: '/extraDetails', label: 'Skills & More', icon: FiStar },
];

const ORDER_KEY = 'cvkart_section_order';

export default function EditorShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const { percent, sections } = useResumeProgress();
  const { status, lastSaved } = useAutoSave();
  const [showPreview, setShowPreview] = useState(true);
  const [order, setOrder] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDER_KEY);
      return saved ? JSON.parse(saved) : SECTIONS.map((s) => s.path);
    } catch {
      return SECTIONS.map((s) => s.path);
    }
  });
  const [dragIndex, setDragIndex] = useState(null);

  const orderedSections = order
    .map((path) => SECTIONS.find((s) => s.path === path))
    .filter(Boolean);

  const persistOrder = (next) => {
    setOrder(next);
    localStorage.setItem(ORDER_KEY, JSON.stringify(next));
  };

  const onDragStart = (index) => setDragIndex(index);
  const onDragOver = (e) => e.preventDefault();
  const onDrop = (dropIndex) => {
    if (dragIndex === null || dragIndex === dropIndex) return;
    const next = [...order];
    const [removed] = next.splice(dragIndex, 1);
    next.splice(dropIndex, 0, removed);
    persistOrder(next);
    setDragIndex(null);
  };

  const currentIndex = orderedSections.findIndex((s) => s.path === location.pathname);
  const goNext = () => {
    if (currentIndex >= 0 && currentIndex < orderedSections.length - 1) {
      navigate(orderedSections[currentIndex + 1].path);
    }
  };
  const goPrev = () => {
    if (currentIndex > 0) {
      navigate(orderedSections[currentIndex - 1].path);
    }
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)');
    const handler = () => setShowPreview(!mq.matches);
    handler();
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40">
      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Resume Editor</h1>
            <p className="text-sm text-slate-500">
              {status === 'saving' && 'Saving draft…'}
              {status === 'saved' &&
                lastSaved &&
                `Draft saved ${lastSaved.toLocaleTimeString()}`}
              {status === 'error' && 'Could not save draft locally'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full gradient-bg transition-all duration-500"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-sm font-medium text-slate-600">{percent}%</span>
            </div>
            <button
              type="button"
              className="btn-secondary lg:hidden"
              onClick={() => setShowPreview((v) => !v)}
            >
              <FiEye /> {showPreview ? 'Hide' : 'Preview'}
            </button>
            <Link to="/templates" className="btn-primary">
              Choose template
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-2">
            <nav className="glass rounded-2xl p-3">
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Sections · drag to reorder
              </p>
              <ul className="space-y-1">
                {orderedSections.map((section, index) => {
                  const Icon = section.icon;
                  const active = location.pathname === section.path;
                  const done = sections.find((s) => s.id === section.path.slice(1))?.done;
                  return (
                    <li
                      key={section.path}
                      draggable
                      onDragStart={() => onDragStart(index)}
                      onDragOver={onDragOver}
                      onDrop={() => onDrop(index)}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      <Link
                        to={section.path}
                        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                          active
                            ? 'gradient-bg text-white shadow-md'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="flex-1">{section.label}</span>
                        {done && (
                          <span className={`h-2 w-2 rounded-full ${active ? 'bg-white' : 'bg-emerald-500'}`} />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <main className="editor-form lg:col-span-6">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass rounded-2xl p-4 sm:p-6 lg:p-8"
            >
              <Outlet />
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentIndex <= 0}
                  className="btn-secondary disabled:opacity-40"
                >
                  Previous
                </button>
                {location.pathname === '/extraDetails' ? (
                  <Link to="/templates" className="btn-primary">
                    Continue to templates
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={currentIndex >= orderedSections.length - 1}
                    className="btn-primary disabled:opacity-40"
                  >
                    Next <FiChevronRight />
                  </button>
                )}
              </div>
            </motion.div>
          </main>

          {showPreview && (
            <aside className="lg:col-span-4">
              <div className="sticky top-20">
                <LivePreview />
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
