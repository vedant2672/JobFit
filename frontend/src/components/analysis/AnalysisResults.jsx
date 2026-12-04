import { useState, useRef, useEffect } from 'react';
import ScoreCircle from './ScoreCircle';
import SkillsList from './SkillsList';
import StrengthsWeaknesses from './StrengthsWeaknesses';
import Roadmap from './Roadmap';
import OutreachMessages from './OutreachMessages';
import InterviewQuestions from './InterviewQuestions';
import Card from '../common/Card';
import Button from '../common/Button';

const AnalysisResults = ({ analysis, justAnalyzed = false }) => {
  const [nextStep, setNextStep] = useState(null); // 'outreach' | 'interview' | null
  const [showNextModal, setShowNextModal] = useState(false);
  const nextStepRef = useRef(null);

  useEffect(() => {
    if (justAnalyzed && analysis?._id) {
      const timer = setTimeout(() => setShowNextModal(true), 600);
      return () => clearTimeout(timer);
    }
  }, [justAnalyzed, analysis?._id]);

  if (!analysis) {
    return null;
  }

  const handleSelectNextStep = (step) => {
    setNextStep(step);
    setShowNextModal(false);
    setTimeout(() => {
      nextStepRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {showNextModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="next-steps-modal-title"
        >
          <div className="w-full max-w-xl bg-paper-50 border border-paper-300 rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
            <div className="px-6 py-5 border-b border-paper-300 flex items-start justify-between gap-4 bg-paper-200/40">
              <div>
                <p className="text-sm font-semibold text-cobalt-400 tabular-nums">
                  {analysis.jobFitScore}% job fit score · {analysis.jobTitle}
                </p>
                <h2
                  id="next-steps-modal-title"
                  className="font-display text-2xl font-bold text-ink-900 mt-1"
                >
                  What would you like to do next?
                </h2>
                <p className="text-sm text-ink-500 mt-1">
                  Turn this evaluation into tailored recruiter outreach or interview preparation.
                </p>
              </div>
              <button
                onClick={() => setShowNextModal(false)}
                aria-label="Close next steps dialog"
                className="p-1.5 rounded-full text-ink-500 hover:text-ink-900 hover:bg-paper-200 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4">
              <button
                type="button"
                onClick={() => handleSelectNextStep('outreach')}
                className="w-full text-left p-5 rounded-xl bg-paper-200/50 border border-paper-300 hover:border-ink-400/70 transition-[background-color,border-color] duration-200 ease-crisp"
              >
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  Prepare messages for the recruiter
                </h3>
                <p className="text-sm text-ink-500 mt-1">
                  Draft LinkedIn DMs, a cold email, and ATS or human-friendly cover letters.
                </p>
                <span className="inline-block mt-3 text-sm font-medium text-cobalt-400">
                  Open outreach studio →
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectNextStep('interview')}
                className="w-full text-left p-5 rounded-xl bg-paper-200/50 border border-paper-300 hover:border-ink-400/70 transition-[background-color,border-color] duration-200 ease-crisp"
              >
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  Interview questions to prepare for
                </h3>
                <p className="text-sm text-ink-500 mt-1">
                  Evaluate your resume against this role and practice likely technical &amp; gap questions.
                </p>
                <span className="inline-block mt-3 text-sm font-medium text-cobalt-400">
                  Generate interview prep →
                </span>
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowNextModal(false)}
                  className="text-sm text-ink-500 hover:text-ink-900 transition-colors"
                >
                  Review full analysis report first
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-center border-b border-paper-300 pb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
          {analysis.jobTitle}
          {analysis.companyName && (
            <span className="text-ink-500 font-normal"> at {analysis.companyName}</span>
          )}
        </h1>
        <p className="text-ink-500 text-sm mt-2 tabular-nums">
          Analysis completed on {new Date(analysis.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="flex justify-center">
        <ScoreCircle score={analysis.jobFitScore} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <SkillsList
            title="Matched skills"
            skills={analysis.matchedSkills}
            variant="success"
          />
        </Card>

        <Card>
          <SkillsList
            title="Missing skills"
            skills={analysis.missingSkills}
            variant="danger"
          />
        </Card>
      </div>

      <StrengthsWeaknesses
        strengths={analysis.strengths}
        weaknesses={analysis.weaknesses}
      />

      {analysis.recommendedProjects?.length > 0 && (
        <Card>
          <SkillsList
            title="Recommended projects"
            skills={analysis.recommendedProjects}
            variant="accent"
          />
        </Card>
      )}

      <Roadmap roadmap={analysis.roadmap} />

      <Card className="p-6 sm:p-8 bg-paper-200/40">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-ink-900">
            What would you like to do next?
          </h2>
          <p className="text-ink-500 text-base mt-1.5">
            Turn this evaluation into tailored recruiter outreach or interview preparation.
          </p>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleSelectNextStep('outreach')}
            className={`text-left p-5 rounded-xl border transition-[background-color,border-color] duration-200 ease-crisp ${
              nextStep === 'outreach'
                ? 'bg-paper-200 border-ink-400'
                : 'bg-paper-50 border-paper-300 hover:border-ink-400/60'
            }`}
          >
            <h3 className="font-display text-lg font-semibold text-ink-900">
              Prepare messages for the recruiter
            </h3>
            <p className="text-sm text-ink-500 mt-1">
              Draft LinkedIn DMs, a cold email, and ATS or human-friendly cover letters.
            </p>
            <span className="inline-block mt-3 text-sm font-medium text-cobalt-400">
              Open outreach studio →
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectNextStep('interview')}
            className={`text-left p-5 rounded-xl border transition-[background-color,border-color] duration-200 ease-crisp ${
              nextStep === 'interview'
                ? 'bg-paper-200 border-ink-400'
                : 'bg-paper-50 border-paper-300 hover:border-ink-400/60'
            }`}
          >
            <h3 className="font-display text-lg font-semibold text-ink-900">
              Interview questions to prepare for
            </h3>
            <p className="text-sm text-ink-500 mt-1">
              Evaluate your resume against this role and practice likely technical &amp; gap questions.
            </p>
            <span className="inline-block mt-3 text-sm font-medium text-cobalt-400">
              Generate interview prep →
            </span>
          </button>
        </div>
      </Card>

      <div ref={nextStepRef} className="space-y-6">
        {nextStep === 'outreach' && <OutreachMessages analysisId={analysis._id} autoGenerate />}
        {nextStep === 'interview' && (
          <InterviewQuestions analysisId={analysis._id} autoGenerate />
        )}
        {nextStep && (
          <div className="flex justify-center">
            <Button
              variant="ghost"
              onClick={() =>
                setNextStep(nextStep === 'outreach' ? 'interview' : 'outreach')
              }
            >
              {nextStep === 'outreach'
                ? 'Switch to Interview questions →'
                : 'Switch to Recruiter outreach →'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisResults;
