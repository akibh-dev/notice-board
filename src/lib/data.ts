import type { Category, Dataset, Field, Notice } from './types';
import { sources } from '../sources';

const files = import.meta.glob<Dataset>('../../data/notices.json', { eager: true, import: 'default' });

export const dataset: Dataset =
  Object.values(files)[0] ?? { generatedAt: new Date(0).toISOString(), sources: [], notices: [] };

export const sourceMeta = (id: string) => sources.find((s) => s.id === id);

export const categoryLabels: Record<Category, string> = {
  job: 'Job',
  'admit-card': 'Admit card',
  result: 'Result',
  exam: 'Exam',
  other: 'Other',
};

export const fieldLabels: Record<Field, string> = {
  cse: 'CSE / IT',
  eee: 'EEE',
  civil: 'Civil',
  mechanical: 'Mechanical',
  general: 'General',
};

// First match wins per title; a title matching none is General.
// "IT" is checked case-sensitively (/\bIT\b/) so the English word "it" doesn't count.
const fieldRules: [Exclude<Field, 'general'>, (t: string) => boolean][] = [
  ['cse', (t) => /\bIT\b/.test(t) || /\b(ict|cse|software|programm(er|ing)|computer (science|engineer|technician)|systems? (analyst|administrator|engineer)|network|database|web|information technology|maintenance engineer|hardware)\b/i.test(t)],
  ['eee', (t) => /\b(eee|electrical|electronics?|power|telecom\w*|telephone engineer|electrician)\b/i.test(t)],
  ['civil', (t) => /\b(civil(?! surgeon)|drafts?man|surveyor|tracer|architect\w*)\b/i.test(t)],
  ['mechanical', (t) => /\b(mechanical|automobile|marine engineer)\b/i.test(t)],
];

export const titleField = (title: string): Field => fieldRules.find(([, match]) => match(title))?.[0] ?? 'general';

/** Every field a notice recruits for: its job titles when the source lists them, else its title. */
export function noticeFields(n: Pick<Notice, 'title' | 'jobTitles'>): Field[] {
  const titles = n.jobTitles?.length ? n.jobTitles : [n.title];
  return [...new Set(titles.map(titleField))];
}

/** Days until deadline (negative = closed); undefined when no deadline. Deadline is end-of-day. */
export function daysLeft(deadline?: string, today = new Date()): number | undefined {
  if (!deadline) return undefined;
  const end = Date.parse(deadline) + 86_400_000;
  return Math.ceil((end - today.getTime()) / 86_400_000) - 1;
}

export function formatDate(iso?: string): string {
  if (!iso) return '';
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
