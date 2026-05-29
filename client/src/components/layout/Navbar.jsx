import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FiLogOut, FiUser, FiLayout, FiEdit3, FiFileText } from 'react-icons/fi';
import { BRAND } from '../../constants/brand';
import { logoutUser } from '../../redux/userSlice';
import { clearProfile } from '../../redux/profileSlice';
import { clearEducation } from '../../redux/educationSlice';
import { clearProjects } from '../../redux/projectSlice';
import { clearExperience } from '../../redux/experienceSlice';
import { clearExtraDetails } from '../../redux/extraDetailsSlice';
import { toast } from 'react-toastify';

const landingLinks = [
  { to: '/#features', label: 'Features', hash: true },
  { to: '/#templates', label: 'Templates', hash: true },
  { to: '/#how-it-works', label: 'How it works', hash: true },
  { to: '/#faq', label: 'FAQ', hash: true },
];

const authNavLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: FiLayout },
  { to: '/profile', label: 'Editor', icon: FiEdit3 },
  { to: '/templates', label: 'Templates', icon: FiFileText },
];

export default function Navbar({ variant = 'default' }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isLanding = location.pathname === '/';
  const isAuthPage = location.pathname === '/sign-in' || location.pathname === '/sign-up';
  const glass = variant === 'glass' || isLanding;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(clearProfile());
    dispatch(clearEducation());
    dispatch(clearProjects());
    dispatch(clearExperience());
    dispatch(clearExtraDetails());
    toast.success('Logged out successfully');
    navigate('/');
    setOpen(false);
  };

  const navClass = glass
    ? 'glass fixed top-0 z-50 w-full border-b border-white/30'
    : 'sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-lg';

  const linkClass =
    'whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-indigo-600 focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500';

  const renderNavLink = (link) =>
    link.hash ? (
      <a key={link.to} href={link.to} className={linkClass}>
        {link.label}
      </a>
    ) : (
      <Link key={link.to} to={link.to} className={linkClass}>
        {link.label}
      </Link>
    );

  return (
    <header className={navClass}>
      <div className="mx-auto flex h-16 min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex min-w-0 shrink-0 items-center gap-2 focus-visible:rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl gradient-bg text-sm font-bold text-white shadow-lg">
            CV
          </span>
          <span className="truncate text-lg font-bold tracking-tight text-slate-900">
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-6 lg:gap-8 md:flex">
          {isLanding && !currentUser && landingLinks.map(renderNavLink)}
          {currentUser && authNavLinks.map((link) => renderNavLink(link))}
          {!currentUser && !isAuthPage && !isLanding && (
            <Link to="/sign-in" className={linkClass}>
              Sign in
            </Link>
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 sm:gap-3 md:flex">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => navigate('/user-profile')}
                className="flex max-w-[180px] items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3 text-sm font-medium shadow-sm transition hover:border-indigo-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
              >
                <img
                  src={currentUser.avatar}
                  alt={`${currentUser.username} profile`}
                  className="h-7 w-7 shrink-0 rounded-full object-cover"
                />
                <span className="truncate">{currentUser.username}</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
                aria-label="Log out"
              >
                <FiLogOut className="h-5 w-5" />
              </button>
            </>
          ) : (
            <>
              <Link to="/sign-in" className="btn-secondary hidden py-2.5 text-sm sm:inline-flex">
                Sign in
              </Link>
              <Link to="/sign-up" className="btn-primary py-2.5 text-sm">
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="shrink-0 rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
          >
            <div className="flex max-h-[min(70vh,480px)] flex-col gap-1 overflow-y-auto p-4">
              {isLanding &&
                !currentUser &&
                landingLinks.map((link) => (
                  <a
                    key={link.to}
                    href={link.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {link.label}
                  </a>
                ))}
              {currentUser &&
                authNavLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <link.icon aria-hidden /> {link.label}
                  </Link>
                ))}
              {currentUser ? (
                <>
                  <Link
                    to="/user-profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <FiUser aria-hidden /> Account
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <FiLogOut aria-hidden /> Logout
                  </button>
                </>
              ) : (
                <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-4">
                  <Link to="/sign-in" onClick={() => setOpen(false)} className="btn-secondary text-center">
                    Sign in
                  </Link>
                  <Link to="/sign-up" onClick={() => setOpen(false)} className="btn-primary text-center">
                    Get started free
                  </Link>
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
