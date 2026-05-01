// All templates are ATS-optimized: single column, clean HTML, no tables/graphics

const ContactLine = ({ resume }) => {
  const parts = [resume.email, resume.phone, resume.location, resume.linkedin, resume.website].filter(Boolean);
  return (
    <div className="text-xs text-gray-500 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
      {parts.map((p, i) => <span key={i}>{p}</span>)}
    </div>
  );
};

const SectionHeader = ({ title, color = '#7C3AED' }) => (
  <div className="mt-5 mb-2">
    <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color }}>{title}</h2>
    <div className="h-px mt-1" style={{ backgroundColor: color, opacity: 0.3 }} />
  </div>
);

const BulletText = ({ text }) => {
  if (!text) return null;
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  return (
    <ul className="mt-1 space-y-0.5 pl-3">
      {lines.map((line, i) => (
        <li key={i} className="text-xs text-gray-600 leading-relaxed list-disc">{line.replace(/^[•\-]\s*/, '')}</li>
      ))}
    </ul>
  );
};

// ── CLASSIC TEMPLATE ───────────────────────────────────────────────────────────
export const ClassicTemplate = ({ resume }) => {
  const color = resume.accentColor || '#7C3AED';
  return (
    <div className="bg-white p-8 font-sans text-gray-900" style={{ fontFamily: 'Arial, sans-serif', fontSize: '13px', lineHeight: '1.5' }}>
      {/* Header */}
      <div className="border-b-2 pb-4" style={{ borderColor: color }}>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#111827' }}>{resume.fullName || 'Your Name'}</h1>
        <ContactLine resume={resume} />
      </div>

      {/* Summary */}
      {resume.summary && (
        <>
          <SectionHeader title="Professional Summary" color={color} />
          <p className="text-xs text-gray-700 leading-relaxed">{resume.summary}</p>
        </>
      )}

      {/* Experience */}
      {resume.experiences?.length > 0 && (
        <>
          <SectionHeader title="Work Experience" color={color} />
          {resume.experiences.map((exp, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-sm font-semibold text-gray-900">{exp.jobTitle}</span>
                  {exp.company && <span className="text-xs text-gray-500"> · {exp.company}</span>}
                  {exp.location && <span className="text-xs text-gray-400"> · {exp.location}</span>}
                </div>
                <span className="text-xs text-gray-400 shrink-0 ml-2">{exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ''}</span>
              </div>
              <BulletText text={exp.description} />
            </div>
          ))}
        </>
      )}

      {/* Education */}
      {resume.educations?.length > 0 && (
        <>
          <SectionHeader title="Education" color={color} />
          {resume.educations.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-sm font-semibold text-gray-900">{edu.degree}</span>
                  {edu.institution && <span className="text-xs text-gray-500"> · {edu.institution}</span>}
                </div>
                <span className="text-xs text-gray-400 shrink-0 ml-2">{edu.startDate}{edu.endDate ? ` – ${edu.endDate}` : ''}</span>
              </div>
              {edu.grade && <p className="text-xs text-gray-500 mt-0.5">Grade: {edu.grade}</p>}
              {edu.description && <p className="text-xs text-gray-500 mt-0.5">{edu.description}</p>}
            </div>
          ))}
        </>
      )}

      {/* Skills */}
      {resume.skills?.length > 0 && (
        <>
          <SectionHeader title="Skills" color={color} />
          <div className="flex flex-wrap gap-1.5">
            {resume.skills.map((skill, i) => (
              <span key={i} className="text-xs px-2 py-0.5 rounded border" style={{ borderColor: color, color: color, backgroundColor: `${color}10` }}>
                {skill.name}
              </span>
            ))}
          </div>
        </>
      )}

      {/* Projects */}
      {resume.projects?.length > 0 && (
        <>
          <SectionHeader title="Projects" color={color} />
          {resume.projects.map((proj, i) => (
            <div key={i} className="mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-900">{proj.name}</span>
                {proj.techStack && <span className="text-xs text-gray-400">· {proj.techStack}</span>}
              </div>
              {proj.description && <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{proj.description}</p>}
              {proj.url && <a href={proj.url} className="text-xs" style={{ color }}>{proj.url}</a>}
            </div>
          ))}
        </>
      )}

      {/* Certifications */}
      {resume.certifications?.length > 0 && (
        <>
          <SectionHeader title="Certifications" color={color} />
          {resume.certifications.map((cert, i) => (
            <div key={i} className="flex justify-between items-center mb-1">
              <div>
                <span className="text-xs font-semibold text-gray-900">{cert.name}</span>
                {cert.issuer && <span className="text-xs text-gray-500"> · {cert.issuer}</span>}
              </div>
              {cert.date && <span className="text-xs text-gray-400">{cert.date}</span>}
            </div>
          ))}
        </>
      )}
    </div>
  );
};

// ── MODERN TEMPLATE ────────────────────────────────────────────────────────────
export const ModernTemplate = ({ resume }) => {
  const color = resume.accentColor || '#7C3AED';
  return (
    <div className="bg-white font-sans" style={{ fontFamily: 'Arial, sans-serif', fontSize: '13px' }}>
      {/* Header bar */}
      <div className="p-8 pb-6" style={{ backgroundColor: color }}>
        <h1 className="text-2xl font-bold text-white tracking-tight">{resume.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
          {[resume.email, resume.phone, resume.location, resume.linkedin].filter(Boolean).map((p, i) => (
            <span key={i} className="text-xs text-white/80">{p}</span>
          ))}
        </div>
      </div>

      <div className="p-8 pt-5">
        {resume.summary && (
          <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: `${color}10` }}>
            <p className="text-xs text-gray-700 leading-relaxed italic">{resume.summary}</p>
          </div>
        )}

        {resume.experiences?.length > 0 && (
          <div className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color }}>Experience</h2>
            {resume.experiences.map((exp, i) => (
              <div key={i} className="mb-3 pl-3 border-l-2" style={{ borderColor: `${color}40` }}>
                <div className="flex justify-between">
                  <span className="text-sm font-semibold">{exp.jobTitle} <span className="font-normal text-gray-500">@ {exp.company}</span></span>
                  <span className="text-xs text-gray-400">{exp.startDate} – {exp.endDate}</span>
                </div>
                <BulletText text={exp.description} />
              </div>
            ))}
          </div>
        )}

        {resume.educations?.length > 0 && (
          <div className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color }}>Education</h2>
            {resume.educations.map((edu, i) => (
              <div key={i} className="mb-2 flex justify-between">
                <div>
                  <span className="text-sm font-semibold">{edu.degree}</span>
                  <span className="text-xs text-gray-500"> · {edu.institution}</span>
                  {edu.grade && <span className="text-xs text-gray-400"> · {edu.grade}</span>}
                </div>
                <span className="text-xs text-gray-400">{edu.endDate}</span>
              </div>
            ))}
          </div>
        )}

        {resume.skills?.length > 0 && (
          <div className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color }}>Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {resume.skills.map((s, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>{s.name}</span>
              ))}
            </div>
          </div>
        )}

        {resume.projects?.length > 0 && (
          <div className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color }}>Projects</h2>
            {resume.projects.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-sm font-semibold">{p.name}</span>
                {p.techStack && <span className="text-xs text-gray-400"> · {p.techStack}</span>}
                {p.description && <p className="text-xs text-gray-600 mt-0.5">{p.description}</p>}
              </div>
            ))}
          </div>
        )}

        {resume.certifications?.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color }}>Certifications</h2>
            {resume.certifications.map((c, i) => (
              <div key={i} className="flex justify-between mb-1">
                <span className="text-xs font-semibold">{c.name} <span className="font-normal text-gray-500">· {c.issuer}</span></span>
                <span className="text-xs text-gray-400">{c.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ── MINIMAL TEMPLATE ────────────────────────────────────────────────────────────
export const MinimalTemplate = ({ resume }) => (
  <div className="bg-white p-8 font-sans text-gray-900" style={{ fontFamily: 'Georgia, serif', fontSize: '13px' }}>
    <div className="text-center border-b border-gray-200 pb-5 mb-5">
      <h1 className="text-3xl font-bold tracking-tight mb-1">{resume.fullName || 'Your Name'}</h1>
      <div className="flex flex-wrap justify-center gap-x-4 text-xs text-gray-500">
        {[resume.email, resume.phone, resume.location, resume.linkedin].filter(Boolean).map((p, i) => <span key={i}>{p}</span>)}
      </div>
    </div>

    {resume.summary && <p className="text-xs text-gray-600 leading-relaxed mb-5 text-center italic">{resume.summary}</p>}

    {resume.experiences?.length > 0 && (
      <div className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Experience</h2>
        {resume.experiences.map((exp, i) => (
          <div key={i} className="mb-3">
            <div className="flex justify-between">
              <span className="text-sm font-bold">{exp.jobTitle}, <span className="font-normal">{exp.company}</span></span>
              <span className="text-xs text-gray-400">{exp.startDate} – {exp.endDate}</span>
            </div>
            <BulletText text={exp.description} />
          </div>
        ))}
      </div>
    )}

    {resume.educations?.length > 0 && (
      <div className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Education</h2>
        {resume.educations.map((edu, i) => (
          <div key={i} className="flex justify-between mb-1">
            <span className="text-sm font-bold">{edu.degree}, <span className="font-normal">{edu.institution}</span>{edu.grade && ` · ${edu.grade}`}</span>
            <span className="text-xs text-gray-400">{edu.endDate}</span>
          </div>
        ))}
      </div>
    )}

    {resume.skills?.length > 0 && (
      <div className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Skills</h2>
        <p className="text-xs text-gray-600">{resume.skills.map(s => s.name).join(' · ')}</p>
      </div>
    )}

    {resume.projects?.length > 0 && (
      <div className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Projects</h2>
        {resume.projects.map((p, i) => (
          <div key={i} className="mb-2">
            <span className="text-sm font-bold">{p.name}</span>
            {p.techStack && <span className="text-xs text-gray-400"> · {p.techStack}</span>}
            {p.description && <p className="text-xs text-gray-600 mt-0.5">{p.description}</p>}
          </div>
        ))}
      </div>
    )}

    {resume.certifications?.length > 0 && (
      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Certifications</h2>
        {resume.certifications.map((c, i) => (
          <div key={i} className="flex justify-between mb-1">
            <span className="text-xs">{c.name} · {c.issuer}</span>
            <span className="text-xs text-gray-400">{c.date}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

export const TEMPLATES = {
  classic: { id: 'classic', name: 'Classic Pro', component: ClassicTemplate },
  modern: { id: 'modern', name: 'Modern Bold', component: ModernTemplate },
  minimal: { id: 'minimal', name: 'Minimal Clean', component: MinimalTemplate },
};
