import { useState } from 'react';
import { Loader2, CheckCircle, AlertCircle, XCircle, Zap } from 'lucide-react';
import api from '../../utils/api';
import { useResume } from '../../hooks/useResume';

const ScoreRing = ({ score }) => {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 80 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444';
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg width="96" height="96" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="48" cy="48" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle cx="48" cy="48" r={r} fill="none" stroke={color} strokeWidth="8" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div className="absolute text-center">
        <span className="text-2xl font-bold text-gray-900">{score}</span>
        <p className="text-xs text-gray-400">/100</p>
      </div>
    </div>
  );
};

export default function ScoreWidget() {
  const { resume } = useResume();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const score = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/score', { resume });
      setResult(res.data);
    } catch (e) {
      alert('Scoring failed. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!result) return (
    <button onClick={score} disabled={loading} className="btn-primary w-full justify-center">
      {loading ? <><Loader2 size={15} className="animate-spin" /> Analysing CV...</> : <><Zap size={15} /> Check CV Score</>}
    </button>
  );

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center gap-4">
        <ScoreRing score={result.overall} />
        <div>
          <p className="text-sm font-bold text-gray-900">CV Score</p>
          <p className="text-xs text-gray-500 mt-0.5">
            {result.overall >= 80 ? '🎉 Excellent! Ready to apply.' : result.overall >= 60 ? '👍 Good, but can be improved.' : '⚠️ Needs significant improvement.'}
          </p>
          <button onClick={() => setResult(null)} className="text-xs text-violet-600 hover:underline mt-1">Re-score</button>
        </div>
      </div>

      <div className="space-y-1.5">
        {Object.entries(result.breakdown).map(([key, val]) => (
          <div key={key} className="flex items-center gap-2">
            <span className="text-xs text-gray-500 w-32 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-violet-500 transition-all duration-700" style={{ width: `${val}%` }} />
            </div>
            <span className="text-xs font-medium text-gray-700 w-6">{val}</span>
          </div>
        ))}
      </div>

      {result.quickFixes?.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-700 mb-2">Quick Fixes</p>
          {result.quickFixes.map((fix, i) => (
            <div key={i} className="flex items-center gap-2 mb-1.5">
              <span className={`badge ${fix.impact === 'High' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}>{fix.impact}</span>
              <span className="text-xs text-gray-600">{fix.action}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
