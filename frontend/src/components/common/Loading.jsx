const Loading = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-5 w-5',
    md: 'h-9 w-9',
    lg: 'h-14 w-14',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizes[size]} rounded-full border-2 border-paper-300 border-t-cobalt-600 animate-spin`}
      ></div>
    </div>
  );
};

export default Loading;
