import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Sparkles, Copy, Check, ChevronDown } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import { useAuth } from '../hooks/useAuth';
import api from '../utils/api';

export default function CoverLetterPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [form, setForm] = useState({ resumeId: '', jobTitle: '', company: '', jobDescription: '', tone: 'Professional' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/resumes').then(r => {
      setResumes(r.data);
      if (r.data.length) setForm(p => ({ ...p, resumeId: r.data[0].id }));
    });
  }, []);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const generate = async (evt) => {
    evt.preventDefault();
    if (!form.resumeId || !form.jobTitle || !form.company) return;
    setLoading(true);
    setResult('');
    setError('');
    try {
      const resume = resumes.find(r => r.id === form.resumeId);
      const res = await api.post('/ai/cover-letter', { resume, ...form });
      setResult(res.data.coverLetter);
    } catch {
      setError('Generation failed. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8 pt-24">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">AI Cover Letter Generator</h1>
          <p className="text-gray-500 text-sm mt-1">Generate a personalized, professional cover letter in seconds</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Form */}
          <div className="card p-6">
            <form onSubmit={generate} className="space-y-4">
              {error && (
                <div className="px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">{error}</div>
              )}
              <div>
                <label className="label">Select Your CV</label>
                <select className="input" value={form.resumeId} onChange={e => set('resumeId', e.target.value)}>
                  {resumes.map(r => <option key={r.id} value={r.id}>{r.title} — {r.fullName}</option>)}
                </select>
                {!resumes.length && <p className="text-xs text-red-500 mt-1">Please create a CV first in the builder.</p>}
              </div>

              <div>
                <label className="label">Job Title *</label>
                <input className="input" placeholder="e.g. Senior Software Engineer" value={form.jobTitle} onChange={e => set('jobTitle', e.target.value)} required />
              </div>

              <div>
                <label className="label">Company Name *</label>
                <input className="input" placeholder="e.g. Grameenphone" value={form.company} onChange={e => set('company', e.target.value)} required />
              </div>

              <div>
                <label className="label">Job Description (optional but recommended)</label>
                <textarea className="input" rows={4} placeholder="Paste the job description here for a more tailored letter..." value={form.jobDescription} onChange={e => set('jobDescription', e.target.value)} />
              </div>

              <div>
                <label className="label">Tone</label>
                <select className="input" value={form.tone} onChange={e => set('tone', e.target.value)}>
                  {['Professional', 'Enthusiastic', 'Formal', 'Friendly'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>

              <button type="submit" disabled={loading || !resumes.length} className="btn-primary w-full justify-center py-3">
                {loading ? <><Loader2 size={15} className="animate-spin" /> Generating...</> : <><Sparkles size={15} /> Generate Cover Letter</>}
              </button>
            </form>
          </div>

          {/* Result */}
          <div className="card p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Your Cover Letter</h3>
              {result && (
                <button onClick={copy} className="btn-ghost text-xs py-1.5">
                  {copied ? <><Check size={13} className="text-green-500" /> Copied</> : <><Copy size={13} /> Copy</>}
                </button>
              )}
            </div>
            {!result ? (
              <div className="flex-1 flex items-center justify-center text-center text-gray-300">
                <div>
                  <Sparkles size={40} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Your cover letter will appear here</p>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto">
                <pre className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap font-sans">{result}</pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
