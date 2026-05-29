import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BRAND } from '../constants/brand';

export default function ErrorPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass max-w-md rounded-3xl p-10"
      >
        <p className="text-7xl font-black gradient-text">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-2 text-slate-600">
          The page you are looking for does not exist on {BRAND.name}.
        </p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          Return home
        </Link>
      </motion.div>
    </div>
  );
}
