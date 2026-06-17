
/**
 * aimlService.ts (formerly geminiService.ts)
 *
 * Local AIML (rule-based / keyword-matching) replacements for all
 * AI features. No API key or network requests needed.
 */

import { Job } from '../types';

// ─────────────────────────────────────────────
//  Shared utilities
// ─────────────────────────────────────────────

/** Tokenise text into lowercase words (strip punctuation). */
const tokenise = (text: string): string[] =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s+#]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

/** Return the number of tokens from `needles` found in `haystack` tokens. */
const countMatches = (haystackTokens: string[], needles: string[]): number => {
  const haySet = new Set(haystackTokens);
  return needles.filter(n => haySet.has(n)).length;
};

// ─────────────────────────────────────────────
//  1. analyzeResumeMatch  (used on job application)
// ─────────────────────────────────────────────

export interface MatchResult {
  score: number;
  missingSkills: string[];
  analysis: string;
  pros: string[];
  cons: string[];
  improvements: string[];
}

export const analyzeResumeMatch = async (
  resumeText: string,
  jobDescription: string,
  jobRequirements: string[] = []
): Promise<MatchResult> => {
  const lowerResume = resumeText.toLowerCase();

  let matched: string[] = [];
  let missing: string[] = [];
  let uniqueJobKeywords: string[] = [];

  // Use explicit requirements if provided (the accurate way)
  if (jobRequirements && jobRequirements.length > 0) {
    uniqueJobKeywords = [...new Set(jobRequirements.map(req => req.trim()))];
    matched = uniqueJobKeywords.filter(kw => lowerResume.includes(kw.toLowerCase()));
    missing = uniqueJobKeywords.filter(kw => !lowerResume.includes(kw.toLowerCase()));
  } else {
    // Fallback to tokenizing the description (less accurate)
    const STOP_WORDS = new Set([
      'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
      'is', 'are', 'be', 'was', 'were', 'been', 'have', 'has', 'had', 'will', 'would',
      'do', 'does', 'did', 'can', 'could', 'should', 'may', 'might', 'must', 'shall',
      'we', 'our', 'you', 'your', 'they', 'their', 'this', 'that', 'these', 'those',
      'it', 'its', 'as', 'by', 'from', 'about', 'into', 'through', 'during', 'before',
      'after', 'above', 'below', 'between', 'out', 'off', 'over', 'under', 'again',
    ]);
    const jobTokens = tokenise(jobDescription).filter(w => !STOP_WORDS.has(w) && w.length > 2);
    const resumeTokens = new Set(tokenise(resumeText));
    uniqueJobKeywords = [...new Set(jobTokens)];

    if (uniqueJobKeywords.length === 0) {
      return { score: 0, missingSkills: [], analysis: 'Job description appears empty.', pros: [], cons: [], improvements: [] };
    }

    matched = uniqueJobKeywords.filter(kw => resumeTokens.has(kw));
    missing = uniqueJobKeywords.filter(kw => !resumeTokens.has(kw));
  }

  const rawScore = Math.round((matched.length / Math.max(uniqueJobKeywords.length, 1)) * 100);
  const score = Math.min(rawScore, 95); // Cap to avoid misleading 100%

  // Top missing skills
  let missingSkills = [];
  if (jobRequirements && jobRequirements.length > 0) {
    missingSkills = missing.slice(0, 6);
  } else {
    missingSkills = missing
      .filter(w => w.length >= 4)
      .slice(0, 6)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1));
  }

  let analysis: string;
  if (score >= 75) {
    analysis = 'Strong match – the resume covers most of the job requirements.';
  } else if (score >= 50) {
    analysis = 'Moderate match – the candidate meets several key requirements but some gaps exist.';
  } else if (score >= 25) {
    analysis = 'Partial match – the resume covers some areas but is missing several important skills.';
  } else {
    analysis = 'Low match – the resume differs significantly from the job requirements.';
  }

  // ── WHY THIS JOB IS GOOD / BAD + HOW TO IMPROVE ──
  const pros: string[] = [];
  const cons: string[] = [];
  const improvements: string[] = [];
  const total = uniqueJobKeywords.length;

  // Pros
  if (matched.length > 0) {
    pros.push(`Your resume already covers ${matched.length} of ${total} required skills: ${matched.slice(0, 3).join(', ')}${matched.length > 3 ? '…' : ''}.`);
  }
  if (score >= 75) {
    pros.push('You meet the majority of qualifications — you are a strong, competitive applicant.');
  } else if (score >= 50) {
    pros.push('You have a solid foundation and partially meet the hiring bar for this role.');
  }
  const expMatch = resumeText.match(/(\d+)\+?\s*(years|yrs)/i);
  if (expMatch) {
    pros.push(`Your ~${expMatch[1]} year(s) of experience listed in your resume is a positive signal.`);
  }
  if (pros.length === 0) {
    pros.push('The role could still be a learning opportunity to grow into if you are motivated.');
  }

  // Cons
  if (missing.length > 0) {
    cons.push(`You are missing ${missing.length} required skill${missing.length > 1 ? 's' : ''}: ${missing.slice(0, 3).join(', ')}${missing.length > 3 ? '…' : ''}.`);
  }
  if (score < 50) {
    cons.push('A match below 50% may not pass automated resume screening (ATS) systems.');
  }
  if (!expMatch && (jobDescription.toLowerCase().includes('year') || jobDescription.toLowerCase().includes('experience'))) {
    cons.push('The job likely expects specific years of experience – ensure yours is clearly stated in your resume.');
  }
  if (cons.length === 0) {
    cons.push('No critical gaps found. Ensure your resume formatting and language are polished.');
  }

  // Improvements
  if (missing.length > 0) {
    improvements.push(`If you have these skills, add them to your resume: ${missing.slice(0, 4).join(', ')}.`);
  }
  improvements.push('Write a tailored professional summary at the top of your resume that mirrors the job title and key requirements.');
  if (missing.length > 2) {
    improvements.push('Build a small project or take a short course to fill the skill gaps before applying.');
  } else {
    improvements.push('Quantify your achievements with numbers (e.g. “Improved performance by 35%”) to stand out.');
  }

  return { score, missingSkills, analysis, pros, cons, improvements: improvements.slice(0, 3) };
};

// ─────────────────────────────────────────────
//  2. reviewResumeQuality  (used in ResumeUpload)
// ─────────────────────────────────────────────

export interface ResumeReviewResult {
  rating: number; // 1–10
  summary: string;
  strengths: string[];
  improvements: string[];
}

export const reviewResumeQuality = async (
  resumeText: string
): Promise<ResumeReviewResult> => {
  const lower = resumeText.toLowerCase();
  const words = tokenise(resumeText);
  const wordCount = words.length;

  // ── Section detection ──
  const sections = {
    contact: /email|phone|linkedin|github|address|contact/i.test(resumeText),
    summary: /summary|objective|profile|about me/i.test(resumeText),
    skills: /skills|technologies|tech stack|proficiencies|expertise/i.test(resumeText),
    experience: /experience|work history|employment|intern|position/i.test(resumeText),
    education: /education|university|college|degree|bachelor|master|b\.sc|m\.sc|b\.tech|m\.tech/i.test(resumeText),
    projects: /projects|portfolio|built|developed|created/i.test(resumeText),
    achievements: /achievement|award|honor|certification|certif|prize/i.test(resumeText),
  };

  // ── Action-verb density ──
  const ACTION_VERBS = [
    'led', 'managed', 'built', 'developed', 'designed', 'implemented', 'created',
    'improved', 'increased', 'reduced', 'delivered', 'launched', 'architected',
    'optimised', 'optimized', 'analysed', 'analyzed', 'collaborated', 'mentored',
    'spearheaded', 'coordinated', 'authored', 'resolved', 'automated', 'deployed',
  ];
  const actionVerbCount = ACTION_VERBS.filter(v => lower.includes(v)).length;

  // ── Quantification detection ──
  const hasQuantification = /\d+[\%x\+]|\$\d+|\d+ (users|clients|projects|apps|systems|teams)/i.test(resumeText);

  // ── Length check ──
  const goodLength = wordCount >= 200 && wordCount <= 1000;

  // ── Scoring ──
  let score = 0;
  if (sections.contact) score += 1;
  if (sections.summary) score += 1;
  if (sections.skills) score += 1.5;
  if (sections.experience) score += 2;
  if (sections.education) score += 1;
  if (sections.projects) score += 1;
  if (sections.achievements) score += 0.5;
  if (actionVerbCount >= 5) score += 1;
  else if (actionVerbCount >= 2) score += 0.5;
  if (hasQuantification) score += 0.5;
  if (goodLength) score += 0.5;

  const rating = Math.min(10, Math.max(1, Math.round(score)));

  // ── Strengths ──
  const strengths: string[] = [];
  if (sections.experience) strengths.push('Work experience section is clearly present.');
  if (sections.skills) strengths.push('Dedicated skills / technologies section found.');
  if (sections.projects) strengths.push('Projects section showcases practical work.');
  if (actionVerbCount >= 4) strengths.push(`Strong use of action verbs (${actionVerbCount} detected).`);
  if (hasQuantification) strengths.push('Quantified achievements add credibility.');
  if (sections.education) strengths.push('Education background is included.');
  if (strengths.length === 0) strengths.push('Resume contains some content to work with.');

  // ── Improvements ──
  const improvements: string[] = [];
  if (!sections.summary) improvements.push('Add a professional summary or objective at the top.');
  if (!sections.skills) improvements.push('Include a dedicated Skills / Tech Stack section.');
  if (!sections.projects) improvements.push('Add a Projects section to highlight hands-on work.');
  if (!hasQuantification) improvements.push('Quantify your achievements (e.g. "Reduced load time by 40 %").');
  if (actionVerbCount < 3) improvements.push('Use more action verbs (led, built, improved, deployed…).');
  if (!goodLength && wordCount < 200)
    improvements.push(`Resume seems too short (${wordCount} words). Add more detail.`);
  if (!sections.contact) improvements.push('Ensure your contact details (email, LinkedIn) are visible.');
  if (improvements.length === 0) improvements.push('Great resume! Consider tailoring it for each specific role.');

  // ── Summary blurb ──
  const sectionList = Object.entries(sections)
    .filter(([, present]) => present)
    .map(([name]) => name)
    .join(', ');

  const summary =
    rating >= 8
      ? `Well-structured resume with ${wordCount} words covering: ${sectionList}.`
      : rating >= 6
        ? `Solid resume (${wordCount} words). Covers: ${sectionList}. A few areas can be strengthened.`
        : `Resume needs improvement. Sections found: ${sectionList || 'few'}. See improvements below.`;

  return { rating, summary, strengths: strengths.slice(0, 3), improvements: improvements.slice(0, 3) };
};

// ─────────────────────────────────────────────
//  3. recommendJobsBasedOnResume  (used in DashboardPage)
// ─────────────────────────────────────────────

export const recommendJobsBasedOnResume = async (
  resumeText: string,
  availableJobs: Job[]
): Promise<string[]> => {
  if (!resumeText || resumeText.trim().length < 20) return [];

  const resumeTokens = tokenise(resumeText);

  // Score each job by how many of its requirement keywords appear in the resume
  const scored = availableJobs.map(job => {
    const reqTokens = tokenise(job.requirements.join(' '));
    const matchCount = countMatches(resumeTokens, [...new Set(reqTokens)]);
    // Also give a small bonus if job title words appear in resume
    const titleTokens = tokenise(job.title);
    const titleBonus = countMatches(resumeTokens, titleTokens) * 2;
    return { id: job.id, score: matchCount + titleBonus };
  });

  // Sort descending by score and return top-3 IDs (only jobs with at least 1 match)
  const top = scored
    .filter(j => j.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(j => j.id);

  return top;
};
