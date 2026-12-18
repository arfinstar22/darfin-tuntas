import { shuffleArray } from '../quiz.js';
import { QUESTIONS, getQuestionById } from './index.js';
import { CORE_SEEDS, matchingTemplates } from './generators/index.js';

const ALL = 'ALL';

function normalizeFilter(value) {
  return value && value !== ALL ? value : null;
}

function coreMatchesQuery(question, needle) {
  const fields = [question.stem, question.topic, question.passage, ...(question.options || [])];
  return fields.some((field) => typeof field === 'string' && field.toLowerCase().includes(needle));
}

function lazyQuestionAt(templates, index) {
  let remaining = index;
  for (const template of templates) {
    const lazyCount = template.count - CORE_SEEDS;
    if (remaining < lazyCount) {
      return getQuestionById(`gen-${template.id}-${CORE_SEEDS + 1 + remaining}`);
    }
    remaining -= lazyCount;
  }
  return null;
}

export function bankPage({ exam = ALL, subject = ALL, difficulty = ALL, query = '', limit = 12 } = {}) {
  const examId = normalizeFilter(exam);
  const subjectId = normalizeFilter(subject);
  const difficultyId = normalizeFilter(difficulty);
  const needle = String(query ?? '').trim().toLowerCase();

  const core = QUESTIONS.filter(
    (q) =>
      (!examId || q.exam === examId) &&
      (!subjectId || q.subject === subjectId) &&
      (!difficultyId || q.difficulty === difficultyId) &&
      (!needle || coreMatchesQuery(q, needle)),
  );
  const templates = matchingTemplates({ examId, subjectId, difficulty: difficultyId, query: needle });
  const coreTotal = core.length;
  const lazyTotal = templates.reduce((sum, template) => sum + (template.count - CORE_SEEDS), 0);
  const total = coreTotal + lazyTotal;

  const numericLimit = Number(limit);
  const wanted = Number.isFinite(numericLimit) ? Math.max(0, Math.floor(numericLimit)) : 0;
  const shownCount = Math.min(total, wanted);
  const paired = Math.min(coreTotal, lazyTotal);
  const items = [];
  for (let i = 0; i < shownCount; i++) {
    if (i < 2 * paired) {
      items.push(i % 2 === 0 ? core[i / 2] : lazyQuestionAt(templates, (i - 1) / 2));
    } else {
      const index = paired + (i - 2 * paired);
      items.push(coreTotal > lazyTotal ? core[index] : lazyQuestionAt(templates, index));
    }
  }

  return {
    items,
    total,
    coreTotal,
    lazyTotal,
    shown: items.length,
    hasMore: items.length < total,
  };
}

export function pickCatalogQuestions({ examId = null, subjectId = null, topic = null, count, rng = Math.random } = {}) {
  const target = Number.isFinite(Number(count)) ? Math.max(0, Math.floor(Number(count))) : 0;
  if (target === 0) return [];

  const coreCandidates = shuffleArray(
    QUESTIONS.filter(
      (q) =>
        (!examId || q.exam === examId) &&
        (!subjectId || q.subject === subjectId) &&
        (!topic || q.topic === topic),
    ),
    rng,
  );
  const lazyTemplates = matchingTemplates({ examId, subjectId, topic });

  const selectedIds = new Set();
  const selected = [];
  let coreIndex = 0;
  let templateCursor = 0;
  let lazyExhausted = lazyTemplates.length === 0;

  function nextCore() {
    while (coreIndex < coreCandidates.length) {
      const question = coreCandidates[coreIndex++];
      if (!selectedIds.has(question.id)) {
        selectedIds.add(question.id);
        return question;
      }
    }
    return null;
  }

  function nextLazy() {
    if (lazyExhausted) return null;
    const maxAttempts = lazyTemplates.length * 25;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const template = lazyTemplates[templateCursor % lazyTemplates.length];
      templateCursor++;
      const seed = CORE_SEEDS + 1 + Math.floor(rng() * (template.count - CORE_SEEDS));
      const id = `gen-${template.id}-${seed}`;
      if (selectedIds.has(id)) continue;
      const question = getQuestionById(id);
      if (!question) continue;
      selectedIds.add(id);
      return question;
    }
    lazyExhausted = true;
    return null;
  }

  let coreFirst = true;
  while (selected.length < target) {
    let question;
    if (coreFirst) {
      question = nextCore() || nextLazy();
    } else {
      question = nextLazy() || nextCore();
    }
    if (!question) break;
    selected.push(question);
    coreFirst = !coreFirst;
  }
  return selected;
}
