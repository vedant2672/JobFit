const ScoreCircle = ({ score, size = 192 }) => {
  const radius = (size - 20) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (value) => {
    if (value >= 80) return '#30D158';
    if (value >= 60) return '#FF9F0A';
    if (value >= 40) return '#FF6961';
    return '#FF453A';
  };

  const stroke = getColor(score);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2C2C2E"
          strokeWidth="10"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-700 ease-crisp"
        />
      </svg>
      <div className="absolute text-center">
        <span className="font-display text-5xl font-extrabold text-ink-900 tabular-nums">
          {score}
        </span>
        <span className="font-display text-2xl font-bold text-ink-400">%</span>
        <p className="text-ink-500 text-sm mt-1 font-medium">Job fit</p>
      </div>
    </div>
  );
};

export default ScoreCircle;
