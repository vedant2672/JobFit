const Button = ({ children, variant = 'primary', className = '', disabled = false, ...props }) => {
  const baseStyles =
    'inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-crisp focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-paper-100 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100';

  const variants = {
    primary: 'bg-ink-900 text-paper-100 hover:bg-[#E5E5EA] shadow-sm focus:ring-ink-400',
    secondary: 'bg-paper-200 text-ink-900 border border-paper-300 hover:bg-[#2C2C2E] focus:ring-ink-400',
    accent: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 focus:ring-emerald-400',
    outline: 'border border-paper-300 text-ink-900 hover:bg-paper-200 focus:ring-ink-400',
    ghost: 'text-ink-400 hover:text-ink-900 hover:bg-paper-200/80 focus:ring-ink-400',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
