export const Card = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-surface rounded-3xl p-5 shadow-sm border border-surface-2 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
