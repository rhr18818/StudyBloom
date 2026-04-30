import { motion } from 'framer-motion';

export const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'px-4 py-3 rounded-2xl font-body font-bold transition-colors outline-none focus:ring-2 focus:ring-rose-soft flex items-center justify-center gap-2';
  const variants = {
    primary: 'bg-rose text-white hover:bg-rose-deep shadow-sm',
    secondary: 'bg-surface-2 text-text hover:bg-rose-soft',
    outline: 'border-2 border-rose text-rose hover:bg-rose-soft',
    ghost: 'bg-transparent text-text-soft hover:bg-surface-2',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
