import { motion } from 'framer-motion';

export const PageWrapper = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`min-h-screen pb-safe-bottom pt-6 px-4 ${className}`}
    >
      {children}
    </motion.div>
  );
};
