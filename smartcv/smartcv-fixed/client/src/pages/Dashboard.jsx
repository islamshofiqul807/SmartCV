import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, FileText, Trash2, Copy, Edit2, Clock, ChevronRight, Loader2, Download } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/layout/Navbar';
import api from '../utils/api';

const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const ScoreBadge = ({ score }) => {
  if (!score) return null;
  const color = score >= 80 ? 'bg-green-100 text-green-700' : score >= 60 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700';
  return <span className={`badge ${color} font-semibold`}>{score}/100</span>;
};

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/resumes').then(r => setResumes(r.data)).catch(() => setError('Failed to load CVs')).finally(() => setLoading(false));
  }, []);

  const createNew = async () => {
    navigate('/builder/new');
  };

  const duplicate = async (id) => {
    try {
      const res = await api.post(`/resumes/${id}/duplicate`);
      setResumes(prev => [res.data, ...prev]);
    } catch { setError('Duplicate failed. Please try again.'); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this CV permanently?')) return;
    setDeleting(id);
    try {
      await api.delete(`/resumes/${id}`);
      setResumes(prev => prev.filter(r => r.id !== id));
    } catch { setError('Delete failed. Please try again.'); }
    finally { setDeleting(null); }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8 pt-24">
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-center justify-between">
            {error}
            <button onClick={() => setError('')} className="ml-4 text-red-400 hover:text-red-600 font-bold">✕</button>
          </div>
        )}
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My CVs</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back, {user?.name?.split(' ')[0]} 👋</p>
          </div>
          <button onClick={createNew} className="btn-primary">
            <Plus size={16} /> Create New CV
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total CVs', value: resumes.length, icon: FileText, color: 'text-violet-600 bg-violet-50' },
            { label: 'Best Score', value: resumes.length ? Math.max(...resumes.map(r => r.score || 0)) || '–' : '–', icon: ChevronRight, color: 'text-green-600 bg-green-50' },
            { label: 'Last Updated', value: resumes[0] ? formatDate(resumes[0].updatedAt) : '–', icon: Clock, color: 'text-blue-600 bg-blue-50' },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card p-4 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">{stat.label}</p>
                  <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CV List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={28} className="animate-spin text-violet-500" />
          </div>
        ) : resumes.length === 0 ? (
          <div className="card p-16 text-center">
            <FileText size={48} className="text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No CVs yet</h3>
            <p className="text-gray-400 text-sm mb-6">Create your first professional CV in minutes</p>
            <button onClick={createNew} className="btn-primary mx-auto">
              <Plus size={15} /> Create My First CV
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* New CV Card */}
            <button onClick={createNew} className="card border-2 border-dashed border-gray-200 hover:border-violet-300 hover:bg-violet-50/30 transition-all p-8 flex flex-col items-center justify-center gap-3 text-gray-400 hover:text-violet-600 group">
              <div className="w-12 h-12 rounded-full bg-gray-100 group-hover:bg-violet-100 flex items-center justify-center transition-colors">
                <Plus size={20} />
              </div>
              <span className="text-sm font-medium">New CV</span>
            </button>

            {resumes.map(resume => (
              <div key={resume.id} className="card p-5 hover:shadow-md transition-all group">
                {/* Preview snippet */}
                <div className="h-28 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-gray-100">
                  <div className="text-center px-4">
                    <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <FileText size={16} className="text-violet-600" />
                    </div>
                    <p className="text-xs font-semibold text-gray-700 truncate max-w-full">{resume.fullName || 'Untitled'}</p>
                    <p className="text-xs text-gray-400">{resume.templateId} template</p>
                  </div>
                </div>

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{resume.title}</h3>
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <Clock size={10} /> {formatDate(resume.updatedAt)}
                    </p>
                  </div>
                  <ScoreBadge score={resume.score} />
                </div>

                {/* Info pills */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {resume.experiences?.length > 0 && <span className="badge bg-blue-50 text-blue-600">{resume.experiences.length} exp</span>}
                  {resume.skills?.length > 0 && <span className="badge bg-green-50 text-green-600">{resume.skills.length} skills</span>}
                  {resume.isAiEnhanced && <span className="badge bg-violet-50 text-violet-600">✨ AI</span>}
                </div>

                <div className="flex items-center gap-1">
                  <Link to={`/builder/${resume.id}`} className="flex-1 btn-primary text-xs py-1.5 justify-center">
                    <Edit2 size={12} /> Edit
                  </Link>
                  <button onClick={() => duplicate(resume.id)} title="Duplicate" className="btn-secondary text-xs py-1.5 px-2.5">
                    <Copy size={12} />
                  </button>
                  <button onClick={() => remove(resume.id)} disabled={deleting === resume.id} title="Delete" className="btn-ghost text-xs py-1.5 px-2.5 text-red-400 hover:text-red-600">
                    {deleting === resume.id ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BD Jobs Resources */}
        <div className="mt-10 card p-6">
          <h3 className="font-semibold text-gray-900 mb-1">🇧🇩 Bangladesh Job Boards</h3>
          <p className="text-xs text-gray-400 mb-4">Apply to your top jobs directly from these platforms</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { name: 'Bdjobs', url: 'https://www.bdjobs.com', desc: "BD's #1 job board" },
              { name: 'LinkedIn', url: 'https://linkedin.com/jobs', desc: 'Global + BD jobs' },
              { name: 'Chakri', url: 'https://www.chakri.com.bd', desc: 'Bangladesh careers' },
              { name: 'BDJobs24', url: 'https://bdjobs24.com', desc: 'Fresh opportunities' },
            ].map(j => (
              <a key={j.name} href={j.url} target="_blank" rel="noreferrer" className="p-3 rounded-xl border border-gray-200 hover:border-violet-300 hover:bg-violet-50 transition-all group">
                <p className="font-semibold text-sm text-gray-800 group-hover:text-violet-700">{j.name}</p>
                <p className="text-xs text-gray-400">{j.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
