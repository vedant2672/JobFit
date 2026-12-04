import { useState } from 'react';
import { resumeAPI } from '../../services/api';
import Button from '../common/Button';
import Card from '../common/Card';
import Loading from '../common/Loading';

const ResumeUpload = ({ onResumeUploaded }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError('');
    } else {
      setError('Please select a PDF file');
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const response = await resumeAPI.upload(formData);
      setSuccess('Resume uploaded and parsed successfully.');
      setFile(null);
      if (onResumeUploaded) {
        onResumeUploaded(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading resume');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card>
      <div className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink-900">Upload resume</h2>
          <p className="text-ink-500 text-sm mt-1">Upload your resume in PDF format for parsing</p>
        </div>

        <div className="border-2 border-dashed border-paper-300 rounded-xl p-8 text-center hover:border-cobalt-400/60 transition-colors duration-200 ease-crisp group cursor-pointer bg-paper-200/40 hover:bg-cobalt-50">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
            id="resume-upload"
          />
          <label htmlFor="resume-upload" className="cursor-pointer block">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-cobalt-50 border border-cobalt-100 flex items-center justify-center mx-auto group-hover:scale-105 transition-transform duration-200 ease-crisp">
                <svg className="w-6 h-6 text-cobalt-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <p className="text-ink-900 font-medium text-base">
                  {file ? file.name : 'Click to select a PDF file'}
                </p>
                <p className="text-ink-500 text-sm mt-1">PDF only, max 5MB</p>
              </div>
            </div>
          </label>
        </div>

        {error && (
          <div className="bg-red-500/15 border border-red-500/25 text-red-300 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 p-3 rounded-lg text-sm">
            {success}
          </div>
        )}

        <Button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="w-full"
        >
          {uploading ? (
            <span className="flex items-center justify-center gap-2">
              <Loading size="sm" />
              Processing...
            </span>
          ) : (
            'Upload and parse'
          )}
        </Button>
      </div>
    </Card>
  );
};

export default ResumeUpload;
