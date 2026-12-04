import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { resumeAPI, analysisAPI } from '../../services/api';
import Button from '../common/Button';
import Input from '../common/Input';
import Loading from '../common/Loading';

const getTimeGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const WelcomeModal = ({ user, isOpen, onClose }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [existingResumes, setExistingResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setError('');
    const loadResumes = async () => {
      try {
        const res = await resumeAPI.getAll();
        if (Array.isArray(res.data)) {
          setExistingResumes(res.data);
        }
      } catch {
        // Non-blocking: user can still upload a fresh PDF
      }
    };
    loadResumes();
  }, [isOpen]);

  if (!isOpen) return null;

  const firstName = user?.name?.split(' ')[0] || 'there';

  const handleFileChange = (e) => {
    const picked = e.target.files[0];
    if (picked && picked.type === 'application/pdf') {
      setFile(picked);
      setError('');
    } else {
      setError('Please select a PDF file.');
      setFile(null);
    }
  };

  const handleUploadAndContinue = async () => {
    if (!file) {
      setError('Please choose a PDF resume first.');
      return;
    }

    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('resume', file);
      const response = await resumeAPI.upload(formData);
      setSelectedResume(response.data);
      setFile(null);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading resume');
    } finally {
      setUploading(false);
    }
  };

  const handleUseExisting = (resume) => {
    setSelectedResume(resume);
    setError('');
    setStep(2);
  };

  const handleRunAnalysis = async (data) => {
    if (!selectedResume) {
      setStep(1);
      setError('Please upload or select a resume first.');
      return;
    }

    setAnalyzing(true);
    setError('');
    try {
      const response = await analysisAPI.create({
        resumeId: selectedResume._id,
        jobDescription: data.jobDescription,
        jobTitle: data.jobTitle || 'Untitled Position',
        companyName: data.companyName || '',
      });
      onClose();
      navigate(`/analysis/${response.data._id}`, { state: { justAnalyzed: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Error running analysis');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div className="w-full max-w-xl bg-paper-50 border border-paper-300 rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
        <div className="px-6 py-5 border-b border-paper-300 flex items-start justify-between gap-4 bg-paper-200/40">
          <div>
            <h2
              id="welcome-modal-title"
              className="font-display text-2xl font-bold text-ink-900 tracking-tight"
            >
              {getTimeGreeting()}, {firstName}
            </h2>
            <p className="text-sm text-ink-500 mt-1">
              {step === 1
                ? 'Start by uploading your resume so we can evaluate your background.'
                : 'Now paste the job description you want to target.'}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close greeting dialog"
            className="p-1.5 rounded-full text-ink-500 hover:text-ink-900 hover:bg-paper-200 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 pt-4 pb-2 flex items-center gap-3 text-sm">
          <div
            className={`flex items-center gap-2 font-medium ${
              step === 1 ? 'text-ink-900' : 'text-emerald-400'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold tabular-nums ${
                step === 1
                  ? 'bg-ink-900 text-paper-100'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              {step === 1 ? '1' : '✓'}
            </span>
            Upload resume
          </div>
          <div className="flex-1 h-px bg-paper-300" />
          <div
            className={`flex items-center gap-2 font-medium ${
              step === 2 ? 'text-ink-900' : 'text-ink-500'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold tabular-nums ${
                step === 2
                  ? 'bg-ink-900 text-paper-100'
                  : 'bg-paper-200 text-ink-500 border border-paper-300'
              }`}
            >
              2
            </span>
            Paste job description
          </div>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 bg-red-500/15 border border-red-500/25 text-red-300 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {step === 1 ? (
            <div className="space-y-5">
              <div className="border-2 border-dashed border-paper-300 rounded-xl p-7 text-center hover:border-cobalt-400/60 transition-colors duration-200 ease-crisp group cursor-pointer bg-paper-200/40 hover:bg-cobalt-50">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="modal-resume-upload"
                />
                <label htmlFor="modal-resume-upload" className="cursor-pointer block">
                  <div className="w-11 h-11 rounded-xl bg-cobalt-50 border border-cobalt-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform duration-200">
                    <svg className="w-5 h-5 text-cobalt-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="text-ink-900 font-medium text-base">
                    {file ? file.name : 'Click to select your PDF resume'}
                  </p>
                  <p className="text-ink-500 text-sm mt-1">PDF only, max 5MB</p>
                </label>
              </div>

              <Button
                onClick={handleUploadAndContinue}
                disabled={!file || uploading}
                className="w-full"
              >
                {uploading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loading size="sm" />
                    Parsing resume...
                  </span>
                ) : (
                  'Upload and continue to JD'
                )}
              </Button>

              {existingResumes.length > 0 && (
                <div className="pt-4 border-t border-paper-300">
                  <p className="text-sm font-medium text-ink-500 mb-2.5">
                    Or continue with a previously uploaded resume
                  </p>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {existingResumes.slice(0, 3).map((res) => (
                      <button
                        key={res._id}
                        type="button"
                        onClick={() => handleUseExisting(res)}
                        className="w-full text-left px-3.5 py-2.5 rounded-lg bg-paper-200 border border-paper-300 hover:border-ink-400/60 flex items-center justify-between transition-colors"
                      >
                        <span className="text-sm font-medium text-ink-900 truncate">
                          {res.fileName || 'Uploaded Resume'}
                        </span>
                        <span className="text-xs text-cobalt-400 font-medium shrink-0 ml-3">
                          Use this →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm text-ink-500 hover:text-ink-900 transition-colors"
                >
                  Skip for now and go to dashboard
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(handleRunAnalysis)} className="space-y-4">
              <div className="px-3.5 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between gap-3">
                <span className="text-sm text-emerald-300 truncate">
                  Resume ready: {selectedResume?.fileName || 'Uploaded PDF'}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-medium text-ink-400 hover:text-ink-900 shrink-0"
                >
                  Change
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Job title (optional)"
                  placeholder="e.g., Frontend Engineer"
                  {...register('jobTitle')}
                />
                <Input
                  label="Company (optional)"
                  placeholder="e.g., Apple"
                  {...register('companyName')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">
                  Job description *
                </label>
                <textarea
                  rows={6}
                  placeholder="Paste the job description here..."
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-paper-200/60 border border-paper-300 text-ink-900 placeholder-ink-400 text-base focus:outline-none focus:ring-2 focus:ring-cobalt-600/20 focus:border-cobalt-600 transition-[border-color,box-shadow] duration-200 ease-crisp resize-none ${
                    errors.jobDescription ? 'border-red-500' : ''
                  }`}
                  {...register('jobDescription', {
                    required: 'Job description is required',
                  })}
                />
                {errors.jobDescription && (
                  <p className="mt-1.5 text-sm text-red-400">{errors.jobDescription.message}</p>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <Button type="button" variant="ghost" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button type="submit" disabled={analyzing} className="flex-1">
                  {analyzing ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loading size="sm" />
                      Analyzing match...
                    </span>
                  ) : (
                    'Run job fit analysis'
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
