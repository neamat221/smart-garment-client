import { useState } from 'react';
import ImageUploader from '../components/ImageUploader';
import PredictionCard from '../components/PredictionCard';
import Loading from '../components/Loading';
import { uploadInspection, analyzeInspection } from '../services/api';

export default function Inspection() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | uploading | analyzing | done | error
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelect = (f) => {
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
    setResult(null);
    setStatus('idle');
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setErrorMsg('');
    try {
      setStatus('uploading');
      const formData = new FormData();
      formData.append('fabric', file);
      const { data: uploaded } = await uploadInspection(formData);

      setStatus('analyzing');
      const { data: analyzed } = await analyzeInspection(uploaded.id);
      setResult(analyzed);
      setStatus('done');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Analysis failed. Is the backend running?');
      setStatus('error');
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--thread)]">TH-02 · Live scan</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">Smart Inspection</h1>
      <p className="mt-2 text-[var(--muted)]">Upload a fabric image to run defect detection.</p>

      <div className="mt-8">
        <ImageUploader onSelect={handleSelect} previewUrl={previewUrl} />
      </div>

      {file && status !== 'analyzing' && status !== 'uploading' && (
        <button
          onClick={handleAnalyze}
          className="mt-6 w-full rounded-full bg-[var(--thread)] py-3 text-sm font-semibold text-white hover:bg-[var(--thread-dark)]"
        >
          Analyze
        </button>
      )}

      {(status === 'uploading' || status === 'analyzing') && (
        <Loading label={status === 'uploading' ? 'Uploading image' : 'AI processing…'} />
      )}

      {errorMsg && (
        <p className="mt-4 rounded-lg bg-[var(--rust)]/10 px-4 py-3 text-sm text-[var(--rust)]">{errorMsg}</p>
      )}

      {status === 'done' && result && (
        <div className="mt-6">
          <PredictionCard result={result} />
        </div>
      )}
    </div>
  );
}
