import { SUBJECT_BY_ID } from '../../config.js';
import { utbkTemplates } from './utbk.js';
import { cpnsTemplates } from './cpns.js';
import { tkaTemplates } from './tka.js';
import { smpTemplates } from './smp.js';

export const CORE_SEEDS = 75;
export const GENERATOR_TEMPLATES = [...utbkTemplates, ...cpnsTemplates, ...tkaTemplates, ...smpTemplates];
export const GENERATED_TOTAL = GENERATOR_TEMPLATES.reduce((sum, t) => sum + t.count, 0);
export const GENERATED_CORE_TOTAL = CORE_SEEDS * GENERATOR_TEMPLATES.length;
export const GENERATED_LAZY_TOTAL = GENERATED_TOTAL - GENERATED_CORE_TOTAL;

const TEMPLATE_BY_ID = new Map(GENERATOR_TEMPLATES.map((t) => [t.id, t]));

export function parseGeneratedId(id) {
  if (typeof id !== 'string') return null;
  const match = /^gen-([a-z0-9-]+)-(\d+)$/.exec(id);
  if (!match) return null;
  const template = TEMPLATE_BY_ID.get(match[1]);
  if (!template) return null;
  const seed = Number(match[2]);
  if (!Number.isInteger(seed) || seed < 1 || seed > template.count) return null;
  return { templateId: match[1], seed };
}

export function buildGeneratedQuestion(templateId, seed) {
  const template = TEMPLATE_BY_ID.get(templateId);
  if (!template || !Number.isInteger(seed) || seed < 1 || seed > template.count) return null;
  const subject = SUBJECT_BY_ID[template.subject];
  return {
    id: `gen-${template.id}-${seed}`,
    exam: subject.examId,
    subject: template.subject,
    topic: template.topic,
    difficulty: template.difficulty,
    source: 'generator',
    ...template.make(seed),
  };
}

export function generatedCoreQuestions() {
  const out = [];
  for (const template of GENERATOR_TEMPLATES) {
    for (let seed = 1; seed <= CORE_SEEDS; seed++) {
      out.push(buildGeneratedQuestion(template.id, seed));
    }
  }
  return out;
}

export function matchingTemplates({ examId = null, subjectId = null, difficulty = null, topic = null, query = '' } = {}) {
  const q = String(query || '').trim().toLowerCase();
  return GENERATOR_TEMPLATES.filter((template) => {
    const exam = SUBJECT_BY_ID[template.subject]?.examId;
    if (examId && exam !== examId) return false;
    if (subjectId && template.subject !== subjectId) return false;
    if (difficulty && template.difficulty !== difficulty) return false;
    if (topic && template.topic !== topic) return false;
    if (q) {
      const hay = `${template.topic} ${template.keywords.join(' ')} ${template.id}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
