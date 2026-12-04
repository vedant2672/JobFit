const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-cobalt-50 text-cobalt-400 border-cobalt-100',
    secondary: 'bg-paper-200 text-ink-700 border-paper-300',
    accent: 'bg-teal-50 text-teal-700 border-teal-100',
    success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
    warning: 'bg-amber-500/15 text-amber-300 border-amber-500/25',
    danger: 'bg-red-500/15 text-red-300 border-red-500/25',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
