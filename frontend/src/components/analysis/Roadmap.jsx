import Card from '../common/Card';

const Roadmap = ({ roadmap }) => {
  if (!roadmap || roadmap.length === 0) {
    return null;
  }

  return (
    <Card>
      <div className="space-y-6">
        <h3 className="font-display text-lg font-semibold text-ink-900">
          Learning roadmap
        </h3>

        <ol className="divide-y divide-paper-300 border-t border-b border-paper-300">
          {roadmap.map((item, index) => (
            <li key={index} className="py-4 flex items-start gap-4">
              <span className="w-7 h-7 rounded-full bg-paper-200 text-ink-900 text-sm font-semibold flex items-center justify-center shrink-0 tabular-nums">
                {index + 1}
              </span>
              <p className="text-ink-700 text-base leading-relaxed">{item}</p>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
};

export default Roadmap;
