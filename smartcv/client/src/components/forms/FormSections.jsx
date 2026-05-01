import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, Sparkles, Loader2 } from 'lucide-react';
import { useResume } from '../../hooks/useResume';
import api from '../../utils/api';

// ── REUSABLE FIELD ────────────────────────────────────────────────────────────
export const Field = ({ label, id, type = 'text', placeholder, value, onChange, rows }) => (
  <div>
    <label htmlFor={id} className="label">{label}</label>
    {rows ? (
      <textarea id={id} rows={rows} className="input" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
    ) : (
      <input id={id} type={type} className="input" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
    )}
  </div>
);

// ── COLLAPSIBLE CARD ──────────────────────────────────────────────────────────
const Card = ({ title, subtitle, onRemove, children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 cursor-pointer" onClick={() => setOpen(!open)}>
        <div>
          <p className="text-sm font-semibold text-gray-800">{title || 'New Entry'}</p>
          {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={e => { e.stopPropagation(); onRemove(); }} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
            <Trash2 size={14} />
          </button>
          {open ? <ChevronUp size={15} className="text-gray-400" /> : <ChevronDown size={15} className="text-gray-400" />}
        </div>
      </div>
      {open && <div className="p-4 space-y-3">{children}</div>}
    </div>
  );
};

// ── PERSONAL SECTION ──────────────────────────────────────────────────────────
export const PersonalSection = () => {
  const { resume, updateField } = useResume();
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Full Name *" id="fullName" placeholder="e.g. Rahim Uddin" value={resume.fullName} onChange={v => updateField('fullName', v)} />
        <Field label="Email *" id="email" type="email" placeholder="rahim@gmail.com" value={resume.email} onChange={v => updateField('email', v)} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Phone" id="phone" placeholder="+880 1700 000000" value={resume.phone} onChange={v => updateField('phone', v)} />
        <Field label="Location" id="location" placeholder="Dhaka, Bangladesh" value={resume.location} onChange={v => updateField('location', v)} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="LinkedIn" id="linkedin" placeholder="linkedin.com/in/rahim" value={resume.linkedin} onChange={v => updateField('linkedin', v)} />
        <Field label="Website / Portfolio" id="website" placeholder="rahimuddin.dev" value={resume.website} onChange={v => updateField('website', v)} />
      </div>
      <Field label="Professional Summary" id="summary" placeholder="Write 2-3 sentences about your expertise, key achievements, and career goals..." value={resume.summary} onChange={v => updateField('summary', v)} rows={4} />
    </div>
  );
};

// ── EXPERIENCE SECTION ────────────────────────────────────────────────────────
export const ExperienceSection = () => {
  const { resume, addExperience, updateExperience, removeExperience } = useResume();
  const [improvingId, setImprovingId] = useState(null);

  const improveDescription = async (exp) => {
    if (!exp.description) return;
    setImprovingId(exp.id);
    try {
      const res = await api.post('/ai/improve-bullet', { bullet: exp.description, jobTitle: exp.jobTitle, company: exp.company });
      updateExperience(exp.id, { description: res.data.improved });
    } catch (e) { alert('AI improvement failed. Please try again.'); }
    finally { setImprovingId(null); }
  };

  return (
    <div className="space-y-3">
      {resume.experiences.map(exp => (
        <Card key={exp.id} title={exp.jobTitle || 'Job Title'} subtitle={exp.company} onRemove={() => removeExperience(exp.id)}>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Job Title *" value={exp.jobTitle} onChange={v => updateExperience(exp.id, { jobTitle: v })} placeholder="Software Engineer" />
            <Field label="Company *" value={exp.company} onChange={v => updateExperience(exp.id, { company: v })} placeholder="Google Bangladesh" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Start Date" value={exp.startDate} onChange={v => updateExperience(exp.id, { startDate: v })} placeholder="Jan 2022" />
            <Field label="End Date" value={exp.endDate} onChange={v => updateExperience(exp.id, { endDate: v })} placeholder="Present" />
          </div>
          <Field label="Location" value={exp.location} onChange={v => updateExperience(exp.id, { location: v })} placeholder="Dhaka, Bangladesh" />
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="label">Responsibilities & Achievements</span>
              <button onClick={() => improveDescription(exp)} disabled={improvingId === exp.id} className="flex items-center gap-1 text-xs text-violet-600 hover:text-violet-700 font-medium disabled:opacity-50">
                {improvingId === exp.id ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />}
                AI Improve
              </button>
            </div>
            <textarea className="input" rows={4} placeholder={"• Led development of payment gateway processing 50K+ transactions/day\n• Reduced API response time by 40% through caching optimization\n• Managed team of 5 engineers across 3 product sprints"} value={exp.description} onChange={e => updateExperience(exp.id, { description: e.target.value })} />
            <p className="text-xs text-gray-400 mt-1">Each line = one bullet point. Start with action verbs.</p>
          </div>
        </Card>
      ))}
      <button onClick={addExperience} className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-violet-300 hover:text-violet-600 transition-all flex items-center justify-center gap-2">
        <Plus size={15} /> Add Work Experience
      </button>
    </div>
  );
};

// ── EDUCATION SECTION ─────────────────────────────────────────────────────────
export const EducationSection = () => {
  const { resume, addEducation, updateEducation, removeEducation } = useResume();
  return (
    <div className="space-y-3">
      {resume.educations.map(edu => (
        <Card key={edu.id} title={edu.degree || 'Degree'} subtitle={edu.institution} onRemove={() => removeEducation(edu.id)}>
          <Field label="Degree / Course *" value={edu.degree} onChange={v => updateEducation(edu.id, { degree: v })} placeholder="BSc Computer Science & Engineering" />
          <Field label="Institution *" value={edu.institution} onChange={v => updateEducation(edu.id, { institution: v })} placeholder="BUET / BRAC / DU" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Start Year" value={edu.startDate} onChange={v => updateEducation(edu.id, { startDate: v })} placeholder="2018" />
            <Field label="End Year" value={edu.endDate} onChange={v => updateEducation(edu.id, { endDate: v })} placeholder="2022" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Result / GPA / CGPA" value={edu.grade} onChange={v => updateEducation(edu.id, { grade: v })} placeholder="CGPA 3.8 / 4.0" />
            <Field label="Location" value={edu.location} onChange={v => updateEducation(edu.id, { location: v })} placeholder="Dhaka" />
          </div>
        </Card>
      ))}
      <button onClick={addEducation} className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-violet-300 hover:text-violet-600 transition-all flex items-center justify-center gap-2">
        <Plus size={15} /> Add Education
      </button>
    </div>
  );
};

// ── SKILLS SECTION ────────────────────────────────────────────────────────────
export const SkillsSection = () => {
  const { resume, addSkill, removeSkill, updateField } = useResume();
  const [input, setInput] = useState('');
  const [suggesting, setSuggesting] = useState(false);

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    trimmed.split(',').forEach(s => { if (s.trim()) addSkill({ name: s.trim() }); });
    setInput('');
  };

  const suggestSkills = async () => {
    const jobTitle = resume.experiences?.[0]?.jobTitle || '';
    if (!jobTitle) { alert('Add at least one work experience with a job title first.'); return; }
    setSuggesting(true);
    try {
      const res = await api.post('/ai/suggest-skills', { jobTitle, existingSkills: resume.skills.map(s => s.name) });
      res.data.skills.forEach(name => addSkill({ name }));
    } catch (e) { alert('Failed to suggest skills.'); }
    finally { setSuggesting(false); }
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="flex gap-2">
          <input className="input flex-1" placeholder="e.g. React, Node.js, Python" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAdd()} />
          <button onClick={handleAdd} className="btn-primary px-4">Add</button>
        </div>
        <p className="text-xs text-gray-400 mt-1">Type and press Enter or comma-separate multiple skills</p>
      </div>

      <button onClick={suggestSkills} disabled={suggesting} className="flex items-center gap-2 text-sm text-violet-600 font-medium hover:text-violet-700 disabled:opacity-50">
        {suggesting ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
        AI: Suggest skills for my job
      </button>

      {resume.skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {resume.skills.map(skill => (
            <span key={skill.id} className="flex items-center gap-1.5 bg-violet-50 text-violet-700 text-xs font-medium px-3 py-1.5 rounded-full border border-violet-100">
              {skill.name}
              <button onClick={() => removeSkill(skill.id)} className="hover:text-red-500 transition-colors">×</button>
            </span>
          ))}
        </div>
      )}

      <div className="pt-2 border-t border-gray-100">
        <p className="label mb-2">Popular Skills (click to add)</p>
        <div className="flex flex-wrap gap-1.5">
          {['Microsoft Office', 'Communication', 'Teamwork', 'Problem Solving', 'Leadership', 'Time Management', 'Project Management', 'Data Analysis', 'Customer Service', 'Negotiation'].map(s => (
            <button key={s} onClick={() => addSkill({ name: s })} className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-500 hover:border-violet-300 hover:text-violet-600 transition-all">
              + {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── PROJECTS SECTION ──────────────────────────────────────────────────────────
export const ProjectsSection = () => {
  const { resume, addProject, updateProject, removeProject } = useResume();
  return (
    <div className="space-y-3">
      {resume.projects.map(proj => (
        <Card key={proj.id} title={proj.name || 'Project Name'} subtitle={proj.techStack} onRemove={() => removeProject(proj.id)}>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Project Name *" value={proj.name} onChange={v => updateProject(proj.id, { name: v })} placeholder="E-commerce Platform" />
            <Field label="Tech Stack" value={proj.techStack} onChange={v => updateProject(proj.id, { techStack: v })} placeholder="React, Django, PostgreSQL" />
          </div>
          <Field label="Description" value={proj.description} onChange={v => updateProject(proj.id, { description: v })} placeholder="Describe what the project does, your role, and the impact it made..." rows={3} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Live URL" value={proj.url} onChange={v => updateProject(proj.id, { url: v })} placeholder="https://myproject.com" />
            <Field label="GitHub" value={proj.github} onChange={v => updateProject(proj.id, { github: v })} placeholder="github.com/user/repo" />
          </div>
        </Card>
      ))}
      <button onClick={addProject} className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-violet-300 hover:text-violet-600 transition-all flex items-center justify-center gap-2">
        <Plus size={15} /> Add Project
      </button>
    </div>
  );
};

// ── CERTIFICATIONS SECTION ────────────────────────────────────────────────────
export const CertificationsSection = () => {
  const { resume, addCertification, updateCertification, removeCertification } = useResume();
  return (
    <div className="space-y-3">
      {resume.certifications.map(cert => (
        <Card key={cert.id} title={cert.name || 'Certification'} subtitle={cert.issuer} onRemove={() => removeCertification(cert.id)}>
          <Field label="Certification Name *" value={cert.name} onChange={v => updateCertification(cert.id, { name: v })} placeholder="AWS Solutions Architect" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Issuing Organisation" value={cert.issuer} onChange={v => updateCertification(cert.id, { issuer: v })} placeholder="Amazon Web Services" />
            <Field label="Date" value={cert.date} onChange={v => updateCertification(cert.id, { date: v })} placeholder="June 2024" />
          </div>
          <Field label="Certificate URL" value={cert.url} onChange={v => updateCertification(cert.id, { url: v })} placeholder="https://verify.aws.com/..." />
        </Card>
      ))}
      <button onClick={addCertification} className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-violet-300 hover:text-violet-600 transition-all flex items-center justify-center gap-2">
        <Plus size={15} /> Add Certification
      </button>
    </div>
  );
};
