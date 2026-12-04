import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const SAMPLE_ROLES = [
  {
    id: 'frontend',
    label: 'Frontend Engineer',
    company: 'Linear Systems',
    score: 86,
    matched: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    missing: ['GraphQL', 'Playwright'],
    roadmap: [
      'Build a typed GraphQL query client in a sample React app.',
      'Add end-to-end Playwright smoke tests for core user flows.',
      'Highlight design-system accessibility metrics in your top bullet.',
    ],
  },
  {
    id: 'product',
    label: 'Product Designer',
    company: 'Northstar Studio',
    score: 74,
    matched: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
    missing: ['Motion Specs', 'SQL Analytics'],
    roadmap: [
      'Document interactive micro-transition timings in your Figma handoff.',
      'Run a funnel query in SQL to pair qualitative findings with conversion data.',
      'Reframe case studies around measurable retention outcomes.',
    ],
  },
  {
    id: 'data',
    label: 'Data Analyst',
    company: 'Meridian Health',
    score: 91,
    matched: ['SQL', 'Python', 'Pandas', 'Tableau'],
    missing: ['dbt', 'Airflow'],
    roadmap: [
      'Convert one ad-hoc SQL report into a tested dbt model.',
      'Schedule a lightweight Airflow DAG to automate daily metric refreshes.',
      'Quantify dashboard adoption across stakeholder teams.',
    ],
  },
];

const Landing = () => {
  const [selectedRoleId, setSelectedRoleId] = useState('frontend');
  const activeRole = SAMPLE_ROLES.find((r) => r.id === selectedRoleId) || SAMPLE_ROLES[0];

  return (
    <div className="min-h-screen bg-paper-100 text-ink-900">
      <header className="w-full">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-paper-200 border border-paper-300 rounded-lg flex items-center justify-center">
              <span className="text-ink-900 font-display font-bold text-base">J</span>
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight text-ink-900">
              JobFit
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link to="/register">
              <Button>Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1
              className="font-display font-extrabold text-ink-900 tracking-[-0.03em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 4.75rem)' }}
            >
              Know your exact fit before you apply
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ink-500 max-w-xl mx-auto leading-relaxed">
              Compare your PDF resume against any job description to uncover skill gaps, focus your prep, and write stronger outreach.
            </p>
            <div className="mt-8 flex justify-center">
              <Link to="/register">
                <Button className="px-7 py-3.5 text-base">
                  Start analyzing
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-14 sm:mt-16 bg-paper-50 border border-paper-300 rounded-2xl shadow-sm overflow-hidden animate-slide-up">
            <div className="px-5 py-4 sm:px-8 border-b border-paper-300 bg-paper-200/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-ink-900">Sample match workbench</span>
                <span className="text-sm text-ink-500">{activeRole.company}</span>
              </div>

              <div
                role="tablist"
                aria-label="Sample target roles"
                className="inline-flex p-1 rounded-lg bg-paper-200 border border-paper-300 self-start sm:self-auto"
              >
                {SAMPLE_ROLES.map((role) => {
                  const isSelected = role.id === selectedRoleId;
                  return (
                    <button
                      key={role.id}
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedRoleId(role.id)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-[background-color,color,box-shadow] duration-150 ease-crisp ${
                        isSelected
                          ? 'bg-paper-50 text-ink-900 shadow-sm'
                          : 'text-ink-500 hover:text-ink-900'
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-paper-300 pb-6 lg:pb-0 lg:pr-8">
                <div>
                  <p className="text-sm font-medium text-ink-500">Match score</p>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-display text-5xl sm:text-6xl font-extrabold text-ink-900 tabular-nums tracking-tight">
                      {activeRole.score}
                    </span>
                    <span className="text-2xl font-bold text-ink-400">%</span>
                  </div>
                  <div className="mt-4 w-full h-2 rounded-full bg-paper-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-cobalt-600 transition-[width] duration-300 ease-crisp"
                      style={{ width: `${activeRole.score}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-sm font-medium text-ink-700 mb-2">Matched skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeRole.matched.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md text-sm font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/25"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-700 mb-2">Missing skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeRole.missing.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md text-sm font-medium bg-amber-500/15 text-amber-300 border border-amber-500/25"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <h2 className="font-display text-xl font-bold text-ink-900">
                  Focused preparation plan
                </h2>
                <p className="mt-1 text-base text-ink-500 max-w-[65ch]">
                  Targeted actions generated from the gap between your resume and the role requirements.
                </p>

                <ol className="mt-6 divide-y divide-paper-300 border-t border-b border-paper-300">
                  {activeRole.roadmap.map((step, index) => (
                    <li key={step} className="py-4 flex items-start gap-4">
                      <span className="w-7 h-7 rounded-full bg-paper-200 text-ink-900 text-sm font-semibold flex items-center justify-center shrink-0 tabular-nums">
                        {index + 1}
                      </span>
                      <span className="text-base text-ink-700 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-paper-300 bg-paper-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-900 tracking-tight">
                  Built for deliberate job searches
                </h2>
                <p className="mt-3 text-base text-ink-500 max-w-[65ch]">
                  Stop guessing why an application stalled. See the exact skills an employer screens for and close the highest-impact gaps first.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-paper-300 border-t border-b border-paper-300">
                <div className="py-6">
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    Direct PDF resume parsing
                  </h3>
                  <p className="mt-1.5 text-base text-ink-500 max-w-[65ch]">
                    Upload your resume once to extract technical skills, project experience, and role alignment without manual reformatting.
                  </p>
                </div>
                <div className="py-6">
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    Week-by-week skill roadmaps
                  </h3>
                  <p className="mt-1.5 text-base text-ink-500 max-w-[65ch]">
                    Turn missing requirements into concrete portfolio projects and study milestones ordered by hiring impact.
                  </p>
                </div>
                <div className="py-6">
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    Role-specific outreach drafts
                  </h3>
                  <p className="mt-1.5 text-base text-ink-500 max-w-[65ch]">
                    Generate LinkedIn notes, cold emails, and tailored cover letters grounded in your actual strengths for each position.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-paper-300 bg-paper-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display font-bold text-base text-ink-900">JobFit</span>
          <p className="text-sm text-ink-500">Career intelligence for focused applications</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
