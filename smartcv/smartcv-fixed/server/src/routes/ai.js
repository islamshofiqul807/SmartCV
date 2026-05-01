const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── ENHANCE RESUME WITH AI ──────────────────────────────
router.post('/enhance', async (req, res) => {
  try {
    const { resume } = req.body;
    if (!resume) return res.status(400).json({ error: 'Resume data required' });

    const prompt = `You are a world-class CV writer and career coach specializing in ATS optimization for the Bangladesh job market (Bdjobs, LinkedIn, international companies hiring in BD).

Given this raw resume data, return a JSON object with AI-enhanced content. Keep all facts true — only improve language, clarity, impact, and ATS keyword density.

INPUT:
${JSON.stringify(resume, null, 2)}

Return ONLY valid JSON (no markdown, no explanation) with this exact structure:
{
  "summary": "Enhanced 3-sentence professional summary with strong opening, key value proposition, and career goal",
  "experiences": [
    {
      "id": "original_id",
      "description": "Rewritten with strong action verbs (Led, Developed, Increased, Optimized, Delivered). Each bullet on new line starting with •. Include quantified achievements where possible."
    }
  ],
  "projects": [
    {
      "id": "original_id", 
      "description": "Enhanced project description highlighting impact, tech stack, and outcomes"
    }
  ],
  "suggestedSkills": ["skill1", "skill2"],
  "atsKeywords": ["keyword1", "keyword2"],
  "improvements": ["Specific tip 1", "Specific tip 2", "Specific tip 3"]
}`;

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].text.trim();
    const cleaned = text.replace(/```json|```/g, '').trim();
    const enhanced = JSON.parse(cleaned);
    res.json({ ...enhanced, isAiEnhanced: true });
  } catch (err) {
    console.error('AI enhance error:', err);
    res.status(500).json({ error: 'AI enhancement failed. Please try again.' });
  }
});

// ── SCORE RESUME ────────────────────────────────────────
router.post('/score', async (req, res) => {
  try {
    const { resume } = req.body;

    const prompt = `You are an ATS system and senior recruiter. Score this resume for the Bangladesh job market.

RESUME:
${JSON.stringify(resume, null, 2)}

Return ONLY valid JSON:
{
  "overall": 78,
  "breakdown": {
    "completeness": 85,
    "atsCompatibility": 72,
    "impactLanguage": 68,
    "formatting": 90,
    "keywords": 65
  },
  "strengths": ["Strength 1", "Strength 2", "Strength 3"],
  "weaknesses": ["Issue 1", "Issue 2", "Issue 3"],
  "quickFixes": [
    {"action": "Add LinkedIn URL", "impact": "High"},
    {"action": "Quantify experience bullets", "impact": "High"},
    {"action": "Add 5 more skills", "impact": "Medium"}
  ]
}`;

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].text.trim();
    const cleaned = text.replace(/```json|```/g, '').trim();
    res.json(JSON.parse(cleaned));
  } catch (err) {
    console.error('AI score error:', err);
    res.status(500).json({ error: 'Scoring failed. Please try again.' });
  }
});

// ── GENERATE COVER LETTER ───────────────────────────────
router.post('/cover-letter', async (req, res) => {
  try {
    const { resume, jobTitle, company, jobDescription, tone } = req.body;
    if (!jobTitle || !company) return res.status(400).json({ error: 'Job title and company required' });

    const prompt = `You are an expert career coach writing a professional cover letter for a job seeker in Bangladesh.

APPLICANT INFO:
Name: ${resume.fullName}
Current Role / Background: ${resume.summary}
Key Skills: ${resume.skills?.map(s => s.name).join(', ')}
Experience: ${resume.experiences?.map(e => `${e.jobTitle} at ${e.company}`).join(', ')}

JOB DETAILS:
Position: ${jobTitle}
Company: ${company}
Job Description: ${jobDescription || 'Not provided'}
Tone: ${tone || 'Professional'}

Write a compelling 3-paragraph cover letter:
1. Strong opening that mentions the role and a hook about the candidate
2. Middle paragraph connecting their experience to company needs with 2-3 specific examples
3. Confident closing with call to action

Format as plain text. No placeholders. Real, specific, professional language. Max 350 words.`;

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    });

    res.json({ coverLetter: message.content[0].text.trim() });
  } catch (err) {
    console.error('Cover letter error:', err);
    res.status(500).json({ error: 'Cover letter generation failed.' });
  }
});

// ── IMPROVE SINGLE BULLET POINT ─────────────────────────
router.post('/improve-bullet', async (req, res) => {
  try {
    const { bullet, jobTitle, company } = req.body;
    if (!bullet) return res.status(400).json({ error: 'Bullet text required' });

    const prompt = `Rewrite this resume bullet point to be more impactful, ATS-friendly, and achievement-focused. Use a strong action verb. Add quantification if possible. Keep it under 25 words. Return only the rewritten bullet, nothing else.

Role: ${jobTitle || 'Professional'} at ${company || 'Company'}
Original: ${bullet}`;

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 100,
      messages: [{ role: 'user', content: prompt }],
    });

    res.json({ improved: message.content[0].text.trim() });
  } catch (err) {
    res.status(500).json({ error: 'Failed to improve bullet point.' });
  }
});

// ── SUGGEST SKILLS ──────────────────────────────────────
router.post('/suggest-skills', async (req, res) => {
  try {
    const { jobTitle, existingSkills } = req.body;

    const prompt = `List 10 highly relevant skills for a "${jobTitle}" role in the Bangladesh job market in 2025. Skills that are in high demand on Bdjobs and LinkedIn BD. Avoid skills already listed: ${existingSkills?.join(', ')}.

Return ONLY a JSON array of strings: ["skill1", "skill2", ...]`;

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 300,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].text.trim().replace(/```json|```/g, '').trim();
    res.json({ skills: JSON.parse(text) });
  } catch (err) {
    res.status(500).json({ error: 'Failed to suggest skills.' });
  }
});

module.exports = router;
