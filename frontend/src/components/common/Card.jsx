const Card = ({ children, className = '', padding = true, hover = false }) => {
  return (
    <div
      className={`bg-paper-50 border border-paper-300 rounded-xl ${padding ? 'p-6' : ''} ${
        hover
          ? 'hover:border-ink-400/50 hover:shadow-sm transition-[border-color,box-shadow] duration-200 ease-crisp cursor-pointer'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
