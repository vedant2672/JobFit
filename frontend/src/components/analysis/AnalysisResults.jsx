import ScoreCircle from './ScoreCircle';
import SkillsList from './SkillsList';
import StrengthsWeaknesses from './StrengthsWeaknesses';
import Roadmap from './Roadmap';
import OutreachMessages from './OutreachMessages';
import Card from '../common/Card';

const AnalysisResults = ({ analysis }) => {
  if (!analysis) {
    return null;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center border-b border-paper-300 pb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
          {analysis.jobTitle}
          {analysis.companyName && <span className="text-ink-500 font-normal"> at {analysis.companyName}</span>}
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

      <OutreachMessages analysisId={analysis._id} />
    </div>
  );
};

export default AnalysisResults;
