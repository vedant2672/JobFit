import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`w-full px-3.5 py-2.5 rounded-lg bg-paper-50 border border-paper-300 text-ink-900 placeholder-ink-400 text-base focus:outline-none focus:ring-2 focus:ring-cobalt-600/20 focus:border-cobalt-600 transition-[border-color,box-shadow] duration-200 ease-crisp ${
          error ? 'border-red-600 focus:ring-red-600/20 focus:border-red-600' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
