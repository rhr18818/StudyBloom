export const Badge = ({ children, color = 'bg-rose-soft text-rose-deep', className = '' }) => {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-body ${color} ${className}`}>
      {children}
    </span>
  );
};
