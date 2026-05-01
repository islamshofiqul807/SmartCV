import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, Download, Sparkles, Loader2, ChevronLeft, FileText, User, Briefcase, GraduationCap, Star, FolderOpen, Award, BarChart2, Palette, Layout } from 'lucide-react';
import { useResume, ResumeProvider, emptyResume } from '../hooks/useResume';
import { useAuth } from '../hooks/useAuth';
import CVPreview from '../components/cv/CVPreview';
import ScoreWidget from '../components/cv/ScoreWidget';
import { PersonalSection, ExperienceSection, EducationSection, SkillsSection, ProjectsSection, CertificationsSection } from '../components/forms/FormSections';
import { TEMPLATES } from '../components/cv/Templates';
import api from '../utils/api';
import { downloadPDF } from '../utils/pdf';

const TABS = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Star },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'certifications', label: 'Certifications', icon: Award },
];

const ACCENT_COLORS = ['#7C3AED', '#2563EB', '#059669', '#DC2626', '#D97706', '#0891B2', '#DB2777', '#374151'];

function BuilderInner() {
  const { resume, update, loadResume, isDirty } = useResume();
  const { user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('personal');
  const [rightPanel, setRightPanel] = useState('preview'); // 'preview' | 'score' | 'design'
  const [saving, setSaving] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState(null);
  const [previewScale, setPreviewScale] = useState(0.55);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Load existing resume
  useEffect(() => {
    if (id && id !== 'new') {
      api.get(`/resumes/${id}`).then(res => loadResume(res.data)).catch(() => showToast('Failed to load resume', 'error'));
    }
  }, [id, loadResume]);

  // Auto-adjust preview scale
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      setPreviewScale(w < 1280 ? 0.45 : w < 1536 ? 0.55 : 0.65);
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (id && id !== 'new') {
        await api.put(`/resumes/${id}`, resume);
        showToast('Saved successfully ✓');
      } else {
        const res = await api.post('/resumes', resume);
        navigate(`/builder/${res.data.id}`, { replace: true });
        showToast('CV created ✓');
      }
    } catch (e) {
      showToast('Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const enhanceWithAI = async () => {
    setAiLoading(true);
    try {
      const res = await api.post('/ai/enhance', { resume });
      const enhanced = res.data;
      update({
        summary: enhanced.summary || resume.summary,
        isAiEnhanced: true,
        experiences: resume.experiences.map(exp => {
          const match = enhanced.experiences?.find(e => e.id === exp.id);
          return match ? { ...exp, description: match.description } : exp;
        }),
        projects: resume.projects.map(proj => {
          const match = enhanced.projects?.find(p => p.id === proj.id);
          return match ? { ...proj, description: match.description } : proj;
        }),
      });
      showToast('✨ AI enhancement complete!');
      setRightPanel('preview');
    } catch (e) {
      showToast('AI enhancement failed. Check API key.', 'error');
    } finally {
      setAiLoading(false);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadPDF('cv-preview-wrapper', resume.fullName || 'my-cv');
      showToast('PDF downloaded ✓');
    } catch (e) {
      showToast('PDF export failed', 'error');
    } finally {
      setDownloading(false);
    }
  };

  const ActiveSection = {
    personal: PersonalSection,
    experience: ExperienceSection,
    education: EducationSection,
    skills: SkillsSection,
    projects: ProjectsSection,
    certifications: CertificationsSection,
  }[activeTab];

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="btn-ghost p-2">
            <ChevronLeft size={18} />
          </button>
          <input
            className="font-semibold text-gray-800 text-sm bg-transparent border-none outline-none focus:bg-gray-50 rounded-lg px-2 py-1 w-48"
            value={resume.title}
            onChange={e => update({ title: e.target.value })}
            placeholder="CV Title"
          />
          {isDirty && <span className="text-xs text-amber-500 font-medium">Unsaved changes</span>}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={enhanceWithAI} disabled={aiLoading} className="btn-secondary text-sm py-2">
            {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
            AI Enhance
          </button>
          <button onClick={save} disabled={saving} className="btn-secondary text-sm py-2">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Save
          </button>
          <button onClick={handleDownload} disabled={downloading} className="btn-primary text-sm py-2">
            {downloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
            Download PDF
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Tabs */}
        <div className="w-14 bg-white border-r border-gray-100 flex flex-col items-center py-4 gap-1 shrink-0">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                title={tab.label}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeTab === tab.id ? 'bg-violet-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-700'}`}
              >
                <Icon size={17} />
              </button>
            );
          })}
        </div>

        {/* Form Panel */}
        <div className="w-80 lg:w-96 bg-white border-r border-gray-100 flex flex-col overflow-hidden shrink-0">
          <div className="px-4 pt-4 pb-2 border-b border-gray-50">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{TABS.find(t => t.id === activeTab)?.label}</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <ActiveSection />
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Panel Tabs */}
          <div className="flex items-center gap-1 px-4 py-2 bg-white border-b border-gray-100 shrink-0">
            {[
              { id: 'preview', label: 'Preview', icon: FileText },
              { id: 'score', label: 'CV Score', icon: BarChart2 },
              { id: 'design', label: 'Design', icon: Palette },
            ].map(p => {
              const Icon = p.icon;
              return (
                <button key={p.id} onClick={() => setRightPanel(p.id)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${rightPanel === p.id ? 'bg-violet-50 text-violet-700' : 'text-gray-500 hover:text-gray-700'}`}>
                  <Icon size={13} /> {p.label}
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-auto bg-gray-100">
            {rightPanel === 'preview' && (
              <div className="flex justify-center p-6" style={{ minHeight: `${1123 * previewScale + 48}px` }}>
                <CVPreview scale={previewScale} />
              </div>
            )}

            {rightPanel === 'score' && (
              <div className="p-6 max-w-md mx-auto">
                <div className="card p-5">
                  <h3 className="font-semibold text-gray-900 mb-1">Resume Strength Analyser</h3>
                  <p className="text-xs text-gray-500 mb-4">AI analyses your CV for ATS compatibility, impact language, and completeness.</p>
                  <ScoreWidget />
                </div>
              </div>
            )}

            {rightPanel === 'design' && (
              <div className="p-6 max-w-sm mx-auto space-y-6">
                <div className="card p-5">
                  <h3 className="font-semibold text-gray-900 mb-3">Template</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.values(TEMPLATES).map(t => (
                      <button key={t.id} onClick={() => update({ templateId: t.id })} className={`p-3 rounded-xl border-2 transition-all text-center ${resume.templateId === t.id ? 'border-violet-500 bg-violet-50' : 'border-gray-200 hover:border-violet-200'}`}>
                        <Layout size={20} className="mx-auto mb-1 text-gray-400" />
                        <p className="text-xs font-medium text-gray-700">{t.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="card p-5">
                  <h3 className="font-semibold text-gray-900 mb-3">Accent Color</h3>
                  <div className="flex flex-wrap gap-2">
                    {ACCENT_COLORS.map(c => (
                      <button key={c} onClick={() => update({ accentColor: c })} className={`w-8 h-8 rounded-full border-2 transition-all ${resume.accentColor === c ? 'border-gray-900 scale-110' : 'border-transparent hover:scale-105'}`} style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2.5 rounded-xl text-sm font-medium shadow-lg animate-slide-up z-50 ${toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-gray-900 text-white'}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

export default function BuilderPage() {
  return (
    <ResumeProvider>
      <BuilderInner />
    </ResumeProvider>
  );
}
