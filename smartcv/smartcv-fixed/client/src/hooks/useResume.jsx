import { createContext, useContext, useState, useCallback } from 'react';

const ResumeContext = createContext(null);

export const emptyResume = () => ({
  title: 'My CV',
  templateId: 'classic',
  accentColor: '#7C3AED',
  fullName: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  website: '',
  summary: '',
  experiences: [],
  educations: [],
  skills: [],
  projects: [],
  certifications: [],
});

export const ResumeProvider = ({ children }) => {
  const [resume, setResume] = useState(emptyResume());
  const [isDirty, setIsDirty] = useState(false);

  const update = useCallback((patch) => {
    setResume(prev => ({ ...prev, ...patch }));
    setIsDirty(true);
  }, []);

  const updateField = useCallback((field, value) => {
    setResume(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
  }, []);

  // Experience helpers
  const addExperience = () => {
    const entry = { id: Date.now().toString(), jobTitle: '', company: '', location: '', startDate: '', endDate: 'Present', isCurrent: false, description: '' };
    setResume(prev => ({ ...prev, experiences: [...prev.experiences, entry] }));
    setIsDirty(true);
  };
  const updateExperience = (id, patch) => {
    setResume(prev => ({ ...prev, experiences: prev.experiences.map(e => e.id === id ? { ...e, ...patch } : e) }));
    setIsDirty(true);
  };
  const removeExperience = (id) => {
    setResume(prev => ({ ...prev, experiences: prev.experiences.filter(e => e.id !== id) }));
    setIsDirty(true);
  };

  // Education helpers
  const addEducation = () => {
    const entry = { id: Date.now().toString(), degree: '', institution: '', location: '', startDate: '', endDate: '', grade: '', description: '' };
    setResume(prev => ({ ...prev, educations: [...prev.educations, entry] }));
    setIsDirty(true);
  };
  const updateEducation = (id, patch) => {
    setResume(prev => ({ ...prev, educations: prev.educations.map(e => e.id === id ? { ...e, ...patch } : e) }));
    setIsDirty(true);
  };
  const removeEducation = (id) => {
    setResume(prev => ({ ...prev, educations: prev.educations.filter(e => e.id !== id) }));
    setIsDirty(true);
  };

  // Skill helpers
  const addSkill = (skill) => {
    if (resume.skills.find(s => s.name.toLowerCase() === skill.name.toLowerCase())) return;
    setResume(prev => ({ ...prev, skills: [...prev.skills, { id: Date.now().toString(), level: 'Intermediate', category: 'Technical', ...skill }] }));
    setIsDirty(true);
  };
  const removeSkill = (id) => {
    setResume(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
    setIsDirty(true);
  };

  // Project helpers
  const addProject = () => {
    const entry = { id: Date.now().toString(), name: '', description: '', techStack: '', url: '', github: '' };
    setResume(prev => ({ ...prev, projects: [...prev.projects, entry] }));
    setIsDirty(true);
  };
  const updateProject = (id, patch) => {
    setResume(prev => ({ ...prev, projects: prev.projects.map(p => p.id === id ? { ...p, ...patch } : p) }));
    setIsDirty(true);
  };
  const removeProject = (id) => {
    setResume(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
    setIsDirty(true);
  };

  // Certification helpers
  const addCertification = () => {
    const entry = { id: Date.now().toString(), name: '', issuer: '', date: '', url: '' };
    setResume(prev => ({ ...prev, certifications: [...prev.certifications, entry] }));
    setIsDirty(true);
  };
  const updateCertification = (id, patch) => {
    setResume(prev => ({ ...prev, certifications: prev.certifications.map(c => c.id === id ? { ...c, ...patch } : c) }));
    setIsDirty(true);
  };
  const removeCertification = (id) => {
    setResume(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) }));
    setIsDirty(true);
  };

  const loadResume = useCallback((data) => {
    setResume(data);
    setIsDirty(false);
  }, []);

  return (
    <ResumeContext.Provider value={{
      resume, isDirty, update, updateField, loadResume,
      addExperience, updateExperience, removeExperience,
      addEducation, updateEducation, removeEducation,
      addSkill, removeSkill,
      addProject, updateProject, removeProject,
      addCertification, updateCertification, removeCertification,
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
