import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { analysisAPI } from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import WelcomeModal from '../components/onboarding/WelcomeModal';

const Dashboard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    if (location.state?.justLoggedIn) {
      setShowWelcome(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    const fetchRecentAnalyses = async () => {
      try {
        const response = await analysisAPI.getHistory();
        setRecentAnalyses(response.data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching analyses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentAnalyses();
  }, []);

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-[#30D158]';
    if (score >= 60) return 'text-[#FF9F0A]';
    if (score >= 40) return 'text-orange-400';
    return 'text-[#FF453A]';
  };

  const getScoreBar = (score) => {
    if (score >= 80) return 'bg-[#30D158]';
    if (score >= 60) return 'bg-[#FF9F0A]';
    if (score >= 40) return 'bg-orange-400';
    return 'bg-[#FF453A]';
  };

  const avgScore =
    recentAnalyses.length > 0
      ? `${Math.round(recentAnalyses.reduce((acc, a) => acc + a.jobFitScore, 0) / recentAnalyses.length)}%`
      : 'N/A';

  const bestScore =
    recentAnalyses.length > 0
      ? `${Math.max(...recentAnalyses.map((a) => a.jobFitScore))}%`
      : 'N/A';

  return (
    <div className="space-y-8 animate-fade-in">
      <WelcomeModal
        user={user}
        isOpen={showWelcome}
        onClose={() => setShowWelcome(false)}
      />

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-paper-300 pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink-900 tracking-tight">
            Welcome back, {user?.name}
          </h1>
          <p className="text-ink-500 mt-1 text-base">
            Your recent role matches and readiness metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => setShowWelcome(true)}>
            Guided setup
          </Button>
          <Link to="/analyze">
            <Button>New analysis</Button>
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        {[
          { label: 'Recent analyses', value: recentAnalyses.length },
          { label: 'Average score', value: avgScore },
          { label: 'Best score', value: bestScore },
        ].map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm font-medium text-ink-500">{stat.label}</p>
            <p className="font-display text-3xl font-extrabold text-ink-900 tabular-nums mt-2">
              {stat.value}
            </p>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-ink-900">Recent analyses</h2>
          {recentAnalyses.length > 0 && (
            <Link
              to="/history"
              className="text-sm font-medium text-cobalt-400 hover:text-cobalt-700 transition-colors"
            >
              View all
            </Link>
          )}
        </div>

        {loading ? (
          <Loading className="py-12" />
        ) : recentAnalyses.length === 0 ? (
          <Card className="p-12 text-center">
            <h3 className="font-display text-lg font-semibold text-ink-900 mb-2">
              No analyses yet
            </h3>
            <p className="text-ink-500 mb-6 max-w-md mx-auto">
              Upload your resume and paste a job description to see how closely your profile matches.
            </p>
            <Button onClick={() => setShowWelcome(true)}>Start guided analysis</Button>
          </Card>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {recentAnalyses.map((analysis) => (
              <Link key={analysis._id} to={`/analysis/${analysis._id}`}>
                <Card hover className="h-full flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-ink-900 text-lg truncate">
                      {analysis.jobTitle}
                    </h3>
                    {analysis.companyName && (
                      <p className="text-ink-500 text-sm mt-1 truncate">{analysis.companyName}</p>
                    )}
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-ink-500 tabular-nums">
                        {new Date(analysis.createdAt).toLocaleDateString()}
                      </span>
                      <span
                        className={`font-display text-2xl font-bold tabular-nums ${getScoreColor(
                          analysis.jobFitScore
                        )}`}
                      >
                        {analysis.jobFitScore}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-paper-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${getScoreBar(analysis.jobFitScore)}`}
                        style={{ width: `${analysis.jobFitScore}%` }}
                      />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
