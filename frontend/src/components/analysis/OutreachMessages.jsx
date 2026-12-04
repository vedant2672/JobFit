import { useState, useEffect } from 'react';
import { analysisAPI } from '../../services/api';
import Button from '../common/Button';
import Card from '../common/Card';
import Loading from '../common/Loading';

const mainTabs = [
  { id: 'linkedin', label: 'LinkedIn DM' },
  { id: 'email', label: 'Cold email' },
  { id: 'coverLetter', label: 'Cover letter' },
];

const OutreachMessages = ({ analysisId, autoGenerate = false }) => {
  const [activeTab, setActiveTab] = useState('linkedin');
  const [subTab, setSubTab] = useState('professional');
  const [messages, setMessages] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generateMessages = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await analysisAPI.generateOutreach(analysisId);
      setMessages(response.data);
      setSubTab('professional');
    } catch (err) {
      setError(err.response?.data?.message || 'Error generating messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoGenerate && !messages && !loading) {
      generateMessages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoGenerate, analysisId]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getTextForCopy = () => {
    if (!messages) return '';
    if (activeTab === 'linkedin') {
      if (subTab === 'professional') return messages.linkedinProfessional;
      if (subTab === 'casual') return messages.linkedinCasual;
      if (subTab === 'bold') return messages.linkedinBold;
      return messages.linkedinProfessional || '';
    }
    if (activeTab === 'email') {
      return `Subject: ${messages.emailSubject}\n\n${messages.emailBody}`;
    }
    if (activeTab === 'coverLetter') {
      if (subTab === 'ats') return messages.coverLetterAts;
      if (subTab === 'human') return messages.coverLetterHuman;
      return messages.coverLetterAts || '';
    }
    return '';
  };

  const getDisplayText = () => {
    if (!messages) return '';
    if (activeTab === 'linkedin') {
      if (subTab === 'professional') return messages.linkedinProfessional;
      if (subTab === 'casual') return messages.linkedinCasual;
      if (subTab === 'bold') return messages.linkedinBold;
      return '';
    }
    if (activeTab === 'email') {
      return `Subject: ${messages.emailSubject}\n\n${messages.emailBody}`;
    }
    if (activeTab === 'coverLetter') {
      if (subTab === 'ats') return messages.coverLetterAts;
      if (subTab === 'human') return messages.coverLetterHuman;
      return '';
    }
    return '';
  };

  const getLinkedInSubTabs = () => [
    { id: 'professional', label: 'Professional' },
    { id: 'casual', label: 'Casual' },
    { id: 'bold', label: 'Bold' },
  ];

  const getCoverLetterSubTabs = () => [
    { id: 'ats', label: 'ATS-friendly' },
    { id: 'human', label: 'Human-friendly' },
  ];

  if (!messages && !loading) {
    return (
      <Card className="p-8 text-center">
        <h3 className="font-display text-lg font-semibold text-ink-900 mb-2">
          Generate outreach messages
        </h3>
        <p className="text-ink-500 text-base mb-6 max-w-md mx-auto">
          Draft personalized LinkedIn notes, cold emails, and cover letters tailored to this role based on your resume.
        </p>
        {error && <p className="text-red-300 text-sm mb-4">{error}</p>}
        <Button onClick={generateMessages}>Generate messages</Button>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="p-8 text-center">
        <Loading className="mb-4" />
        <p className="text-ink-700 font-medium">Generating personalized messages...</p>
        <p className="text-ink-500 text-sm mt-1">Crafting tailored LinkedIn, email, and cover letter drafts</p>
      </Card>
    );
  }

  return (
    <Card padding={false} className="overflow-hidden">
      <div className="flex border-b border-paper-300 bg-paper-200/40">
        {mainTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSubTab(tab.id === 'linkedin' ? 'professional' : tab.id === 'coverLetter' ? 'ats' : null);
            }}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors duration-150 ${
              activeTab === tab.id
                ? 'text-ink-900 bg-paper-50 border-b-2 border-cobalt-600 font-semibold'
                : 'text-ink-500 hover:text-ink-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'linkedin' && (
        <div className="flex border-b border-paper-300 bg-paper-100">
          {getLinkedInSubTabs().map((st) => (
            <button
              key={st.id}
              onClick={() => setSubTab(st.id)}
              className={`flex-1 px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                subTab === st.id
                  ? 'text-cobalt-400 bg-paper-50 border-b-2 border-cobalt-400'
                  : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'coverLetter' && (
        <div className="flex border-b border-paper-300 bg-paper-100">
          {getCoverLetterSubTabs().map((st) => (
            <button
              key={st.id}
              onClick={() => setSubTab(st.id)}
              className={`flex-1 px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                subTab === st.id
                  ? 'text-cobalt-400 bg-paper-50 border-b-2 border-cobalt-400'
                  : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      )}

      <div className="p-6">
        {activeTab === 'linkedin' && subTab && (
          <div className="bg-paper-100 border border-paper-300 rounded-xl p-5 whitespace-pre-wrap text-base text-ink-700 leading-relaxed max-h-96 overflow-y-auto">
            {getDisplayText()}
          </div>
        )}

        {activeTab === 'email' && (
          <div className="space-y-4">
            <div className="bg-paper-100 border border-paper-300 rounded-xl p-5 whitespace-pre-wrap text-base text-ink-700 leading-relaxed max-h-96 overflow-y-auto">
              {getDisplayText()}
            </div>
            {messages.emailExplanation && (
              <div className="bg-cobalt-50 border border-cobalt-100 rounded-xl p-5">
                <h4 className="text-sm font-semibold text-cobalt-400 mb-1.5">Why this works</h4>
                <p className="text-sm text-ink-700 leading-relaxed whitespace-pre-wrap">
                  {messages.emailExplanation}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'coverLetter' && subTab && (
          <div className="bg-paper-100 border border-paper-300 rounded-xl p-5 whitespace-pre-wrap text-base text-ink-700 leading-relaxed max-h-96 overflow-y-auto">
            {getDisplayText()}
          </div>
        )}

        {((activeTab === 'linkedin' && !subTab) || (activeTab === 'coverLetter' && !subTab)) && (
          <div className="text-center py-8 text-ink-500 text-sm">
            Select a version above to view
          </div>
        )}

        {getDisplayText() && (
          <Button
            variant={copied ? 'accent' : 'secondary'}
            onClick={() => handleCopy(getTextForCopy())}
            className="mt-4 w-full gap-2"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied to clipboard
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                Copy to clipboard
              </>
            )}
          </Button>
        )}
      </div>
    </Card>
  );
};

export default OutreachMessages;
