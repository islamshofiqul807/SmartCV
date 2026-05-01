const express = require('express');
const prisma = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

// ── LIST ALL RESUMES ────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const resumes = await prisma.resume.findMany({
      where: { userId: req.user.id },
      include: { experiences: true, educations: true, skills: true, projects: true, certifications: true },
      orderBy: { updatedAt: 'desc' },
    });
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch resumes' });
  }
});

// ── GET SINGLE RESUME ───────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const resume = await prisma.resume.findFirst({
      where: { id: req.params.id, userId: req.user.id },
      include: { experiences: { orderBy: { order: 'asc' } }, educations: { orderBy: { order: 'asc' } }, skills: true, projects: { orderBy: { order: 'asc' } }, certifications: true },
    });
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch resume' });
  }
});

// ── CREATE RESUME ───────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { title, templateId, accentColor, fullName, email, phone, location, linkedin, website, summary, experiences, educations, skills, projects, certifications } = req.body;

    const resume = await prisma.resume.create({
      data: {
        userId: req.user.id,
        title: title || 'My CV',
        templateId: templateId || 'classic',
        accentColor: accentColor || '#7C3AED',
        fullName: fullName || req.user.name,
        email: email || req.user.email,
        phone: phone || '',
        location: location || '',
        linkedin: linkedin || '',
        website: website || '',
        summary: summary || '',
        experiences: experiences?.length ? {
          create: experiences.map((e, i) => ({ ...e, order: i }))
        } : undefined,
        educations: educations?.length ? {
          create: educations.map((e, i) => ({ ...e, order: i }))
        } : undefined,
        skills: skills?.length ? {
          create: skills
        } : undefined,
        projects: projects?.length ? {
          create: projects.map((p, i) => ({ ...p, order: i }))
        } : undefined,
        certifications: certifications?.length ? {
          create: certifications
        } : undefined,
      },
      include: { experiences: true, educations: true, skills: true, projects: true, certifications: true },
    });
    res.status(201).json(resume);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create resume' });
  }
});

// ── UPDATE RESUME ───────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const existing = await prisma.resume.findFirst({ where: { id: req.params.id, userId: req.user.id } });
    if (!existing) return res.status(404).json({ error: 'Resume not found' });

    const { title, templateId, accentColor, fullName, email, phone, location, linkedin, website, summary, isAiEnhanced, score, experiences, educations, skills, projects, certifications } = req.body;

    // Delete existing nested records and recreate
    await prisma.$transaction([
      prisma.experience.deleteMany({ where: { resumeId: req.params.id } }),
      prisma.education.deleteMany({ where: { resumeId: req.params.id } }),
      prisma.skill.deleteMany({ where: { resumeId: req.params.id } }),
      prisma.project.deleteMany({ where: { resumeId: req.params.id } }),
      prisma.certification.deleteMany({ where: { resumeId: req.params.id } }),
    ]);

    const resume = await prisma.resume.update({
      where: { id: req.params.id },
      data: {
        title, templateId, accentColor, fullName, email, phone, location, linkedin, website, summary,
        ...(typeof isAiEnhanced === 'boolean' && { isAiEnhanced }),
        ...(typeof score === 'number' && { score }),
        experiences: experiences?.length ? { create: experiences.map((e, i) => ({ ...e, id: undefined, resumeId: undefined, order: i })) } : undefined,
        educations: educations?.length ? { create: educations.map((e, i) => ({ ...e, id: undefined, resumeId: undefined, order: i })) } : undefined,
        skills: skills?.length ? { create: skills.map(s => ({ ...s, id: undefined, resumeId: undefined })) } : undefined,
        projects: projects?.length ? { create: projects.map((p, i) => ({ ...p, id: undefined, resumeId: undefined, order: i })) } : undefined,
        certifications: certifications?.length ? { create: certifications.map(c => ({ ...c, id: undefined, resumeId: undefined })) } : undefined,
      },
      include: { experiences: true, educations: true, skills: true, projects: true, certifications: true },
    });
    res.json(resume);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update resume' });
  }
});

// ── DELETE RESUME ───────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const existing = await prisma.resume.findFirst({ where: { id: req.params.id, userId: req.user.id } });
    if (!existing) return res.status(404).json({ error: 'Resume not found' });
    await prisma.resume.delete({ where: { id: req.params.id } });
    res.json({ message: 'Resume deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete resume' });
  }
});

// ── DUPLICATE RESUME ────────────────────────────────────
router.post('/:id/duplicate', async (req, res) => {
  try {
    const source = await prisma.resume.findFirst({
      where: { id: req.params.id, userId: req.user.id },
      include: { experiences: true, educations: true, skills: true, projects: true, certifications: true },
    });
    if (!source) return res.status(404).json({ error: 'Resume not found' });

    const { id, userId, createdAt, updatedAt, experiences, educations, skills, projects, certifications, ...data } = source;

    const copy = await prisma.resume.create({
      data: {
        ...data,
        userId: req.user.id,
        title: `${data.title} (Copy)`,
        experiences: { create: experiences.map(({ id, resumeId, ...e }) => e) },
        educations: { create: educations.map(({ id, resumeId, ...e }) => e) },
        skills: { create: skills.map(({ id, resumeId, ...s }) => s) },
        projects: { create: projects.map(({ id, resumeId, ...p }) => p) },
        certifications: { create: certifications.map(({ id, resumeId, ...c }) => c) },
      },
      include: { experiences: true, educations: true, skills: true, projects: true, certifications: true },
    });
    res.status(201).json(copy);
  } catch (err) {
    res.status(500).json({ error: 'Failed to duplicate resume' });
  }
});

module.exports = router;
