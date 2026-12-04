import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { analysisAPI } from '../services/api';
import ResumeUpload from '../components/resume/ResumeUpload';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';

const Analyze = () => {
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onResumeUploaded = (resumeData) => {
    setResume(resumeData);
  };

  const onSubmit = async (data) => {
    if (!resume) {
      setError('Please upload a resume first');
      return;
    }

    setAnalyzing(true);
    setError('');

    try {
      const response = await analysisAPI.create({
        resumeId: resume._id,
        jobDescription: data.jobDescription,
        jobTitle: data.jobTitle || 'Untitled Position',
        companyName: data.companyName || '',
      });

      navigate(`/analysis/${response.data._id}`, { state: { justAnalyzed: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating analysis');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="border-b border-paper-300 pb-6">
        <h1 className="font-display text-3xl font-bold text-ink-900 tracking-tight">
          Analyze job fit
        </h1>
        <p className="text-ink-500 mt-1 text-base">
          Upload your PDF resume and paste a job description to score your match
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <ResumeUpload onResumeUploaded={onResumeUploaded} />

        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <h2 className="font-display text-xl font-semibold text-ink-900">Job details</h2>

            {error && (
              <div className="bg-red-500/15 border border-red-500/25 text-red-300 p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Input
              label="Job title (optional)"
              placeholder="e.g., Frontend Developer"
              {...register('jobTitle')}
            />

            <Input
              label="Company name (optional)"
              placeholder="e.g., Acme Corp"
              {...register('companyName')}
            />

            <div className="w-full">
              <label className="block text-sm font-medium text-ink-700 mb-1.5">
                Job description *
              </label>
              <textarea
                rows={10}
                placeholder="Paste the job description here..."
                className={`w-full px-3.5 py-2.5 rounded-lg bg-paper-50 border border-paper-300 text-ink-900 placeholder-ink-400 text-base focus:outline-none focus:ring-2 focus:ring-cobalt-600/20 focus:border-cobalt-600 transition-[border-color,box-shadow] duration-200 ease-crisp resize-none ${
                  errors.jobDescription ? 'border-red-600 focus:ring-red-600/20 focus:border-red-600' : ''
                }`}
                {...register('jobDescription', {
                  required: 'Job description is required',
                })}
              />
              {errors.jobDescription && (
                <p className="mt-1.5 text-sm text-red-400">{errors.jobDescription.message}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={analyzing || !resume}
            >
              {analyzing ? (
                <span className="flex items-center justify-center gap-2">
                  <Loading size="sm" />
                  Analyzing...
                </span>
              ) : (
                'Analyze job fit'
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Analyze;
