import { SUBJECT_BY_ID } from '../config.js';
import { utbkQuestions } from './utbk.js';
import { cpnsQuestions } from './cpns.js';
import { tkaQuestions } from './tka.js';
import { smpQuestions } from './smp.js';
import { extraQuestions } from './extra.js';
import {
  CORE_SEEDS,
  GENERATOR_TEMPLATES,
  GENERATED_LAZY_TOTAL,
  parseGeneratedId,
  buildGeneratedQuestion,
  generatedCoreQuestions,
} from './generators/index.js';

export const QUESTIONS = [
  ...utbkQuestions,
  ...cpnsQuestions,
  ...tkaQuestions,
  ...smpQuestions,
  ...extraQuestions,
  ...generatedCoreQuestions(),
];

export const TOTAL_QUESTIONS = QUESTIONS.length + GENERATED_LAZY_TOTAL;

const CORE_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));
const LAZY_CACHE = new Map();
const LAZY_CACHE_LIMIT = 1000;

export function getQuestionById(id) {
  if (typeof id !== 'string') return undefined;
  const core = CORE_MAP.get(id);
  if (core) return core;
  if (LAZY_CACHE.has(id)) return LAZY_CACHE.get(id);
  const parsed = parseGeneratedId(id);
  if (!parsed) return undefined;
  const question = buildGeneratedQuestion(parsed.templateId, parsed.seed);
  if (!question) return undefined;
  if (LAZY_CACHE.size >= LAZY_CACHE_LIMIT) LAZY_CACHE.clear();
  LAZY_CACHE.set(id, question);
  return question;
}

const CORE_OBJECT = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

export const QUESTION_BY_ID = new Proxy(CORE_OBJECT, {
  get(target, prop) {
    if (typeof prop !== 'string') return undefined;
    if (Object.prototype.hasOwnProperty.call(target, prop)) return target[prop];
    return getQuestionById(prop);
  },
});

export function questionsByExam(examId) {
  return QUESTIONS.filter((q) => q.exam === examId);
}

export function questionsBySubject(subjectId) {
  return QUESTIONS.filter((q) => q.subject === subjectId);
}

export function totalCountByExam() {
  const counts = {};
  for (const q of QUESTIONS) counts[q.exam] = (counts[q.exam] || 0) + 1;
  for (const template of GENERATOR_TEMPLATES) {
    const examId = SUBJECT_BY_ID[template.subject]?.examId;
    if (!examId) continue;
    counts[examId] = (counts[examId] || 0) + (template.count - CORE_SEEDS);
  }
  return counts;
}

export function totalCountBySubject() {
  const counts = {};
  for (const q of QUESTIONS) counts[q.subject] = (counts[q.subject] || 0) + 1;
  for (const template of GENERATOR_TEMPLATES) {
    counts[template.subject] = (counts[template.subject] || 0) + (template.count - CORE_SEEDS);
  }
  return counts;
}

export function countBySubject() {
  return totalCountBySubject();
}
