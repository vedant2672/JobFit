import { useState, useEffect } from 'react';
import { analysisAPI } from '../../services/api';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Loading from '../common/Loading';

const InterviewQuestions = ({ analysisId, autoGenerate = false }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await analysisAPI.generateInterviewQuestions(analysisId);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error generating interview questions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoGenerate && !data && !loading) {
      handleGenerate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoGenerate, analysisId]);

  if (!data && !loading) {
    return (
      <Card className="p-8 text-center">
        <h3 className="font-display text-lg font-semibold text-ink-900 mb-2">
          Interview questions to prepare for
        </h3>
        <p className="text-ink-500 text-base mb-6 max-w-md mx-auto">
          Evaluate your resume against this job description to uncover the exact technical, project, and gap-probing questions interviewers are likely to ask.
        </p>
        {error && <p className="text-red-300 text-sm mb-4">{error}</p>}
        <Button onClick={handleGenerate}>Evaluate &amp; generate questions</Button>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="p-8 text-center">
        <Loading className="mb-4" />
        <p className="text-ink-700 font-medium">Evaluating your resume for interview questions...</p>
        <p className="text-ink-500 text-sm mt-1">
          Analyzing your projects, strengths, and skill gaps against the role
        </p>
      </Card>
    );
  }

  return (
    <Card className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-paper-300 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-ink-900">
            Interview preparation
          </h3>
          {data.evaluationSummary && (
            <p className="text-sm text-ink-500 mt-1 max-w-[65ch]">
              {data.evaluationSummary}
            </p>
          )}
        </div>
        <Button variant="secondary" onClick={handleGenerate} className="shrink-0 self-start sm:self-auto">
          Regenerate
        </Button>
      </div>

      <ol className="divide-y divide-paper-300">
        {data.questions?.map((item, index) => (
          <li key={index} className="py-5 first:pt-1 last:pb-1 space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-paper-200 border border-paper-300 text-ink-900 text-sm font-semibold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {index + 1}
                </span>
                <p className="font-display text-base font-semibold text-ink-900 leading-snug">
                  {item.question}
                </p>
              </div>
              {item.category && (
                <Badge variant="primary" className="shrink-0">
                  {item.category}
                </Badge>
              )}
            </div>

            {item.whyAsked && (
              <p className="text-sm text-ink-500 pl-10">
                <span className="font-medium text-ink-700">Why they&apos;ll ask:</span> {item.whyAsked}
              </p>
            )}

            {item.prepTip && (
              <div className="ml-10 p-3 rounded-lg bg-paper-200/60 border border-paper-300 text-sm text-ink-700">
                <span className="font-medium text-ink-900">How to prepare:</span> {item.prepTip}
              </div>
            )}
          </li>
        ))}
      </ol>
    </Card>
  );
};

export default InterviewQuestions;
