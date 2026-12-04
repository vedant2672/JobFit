import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analysisAPI } from '../services/api';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';

const History = () => {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalyses = async () => {
      try {
        const response = await analysisAPI.getHistory();
        setAnalyses(response.data);
      } catch (error) {
        console.error('Error fetching analyses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyses();
  }, []);

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-300 bg-emerald-500/15 border-emerald-500/25';
    if (score >= 60) return 'text-amber-300 bg-amber-500/15 border-amber-500/25';
    if (score >= 40) return 'text-orange-300 bg-orange-500/15 border-orange-500/25';
    return 'text-red-300 bg-red-500/15 border-red-500/25';
  };

  if (loading) {
    return <Loading className="py-20" />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-paper-300 pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink-900 tracking-tight">
            Analysis history
          </h1>
          <p className="text-ink-500 mt-1 text-base">
            Review all of your previous job fit evaluations
          </p>
        </div>
        <Link to="/analyze">
          <Button>New analysis</Button>
        </Link>
      </div>

      {analyses.length === 0 ? (
        <Card className="p-12 text-center">
          <h3 className="font-display text-lg font-semibold text-ink-900 mb-2">
            No analyses yet
          </h3>
          <p className="text-ink-500 mb-6">Start by analyzing your first job match</p>
          <Link to="/analyze">
            <Button>Create your first analysis</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {analyses.map((analysis) => (
            <Link key={analysis._id} to={`/analysis/${analysis._id}`} className="block">
              <Card hover className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg font-semibold text-ink-900 truncate">
                      {analysis.jobTitle}
                    </h3>
                    {analysis.companyName && (
                      <p className="text-ink-500 text-sm">{analysis.companyName}</p>
                    )}
                    <p className="text-sm text-ink-400 mt-1 tabular-nums">
                      {new Date(analysis.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="hidden md:flex items-center gap-2">
                      {analysis.matchedSkills?.slice(0, 3).map((skill, index) => (
                        <Badge key={index} variant="primary">
                          {skill}
                        </Badge>
                      ))}
                      {analysis.matchedSkills?.length > 3 && (
                        <span className="text-ink-500 text-sm tabular-nums">
                          +{analysis.matchedSkills.length - 3}
                        </span>
                      )}
                    </div>

                    <div
                      className={`px-3.5 py-1.5 rounded-lg font-display font-bold text-lg border tabular-nums ${getScoreColor(
                        analysis.jobFitScore
                      )}`}
                    >
                      {analysis.jobFitScore}%
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
