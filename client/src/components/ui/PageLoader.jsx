import { motion } from 'framer-motion';
import { BRAND } from '../../constants/brand';

export default function PageLoader({ label }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <motion.div
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-bg text-xl font-bold text-white shadow-xl"
      >
        CV
      </motion.div>
      <p className="mt-4 text-sm font-medium text-slate-600">
        {label || `Loading ${BRAND.name}…`}
      </p>
    </div>
  );
}
