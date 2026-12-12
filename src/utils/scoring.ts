import type { QuizQuestion, UserAnswerValue } from '../types';

export function isQuestionAnswered(
  q: QuizQuestion,
  answer: UserAnswerValue | undefined
): boolean {
  if (answer === undefined || answer === null) return false;
  if (q.kind === 'pg' || q.kind === 'sebab-akibat') {
    return typeof answer === 'string' && answer.length > 0;
  }
  if (q.kind === 'mcma') {
    return Array.isArray(answer) && answer.length > 0;
  }
  if (q.kind === 'kategori') {
    if (typeof answer !== 'object' || Array.isArray(answer)) return false;
    const totalRows = q.categoryRows?.length ?? 0;
    return Object.keys(answer).length === totalRows && totalRows > 0;
  }
  return false;
}

export function isQuestionCorrect(
  q: QuizQuestion,
  answer: UserAnswerValue | undefined
): boolean {
  if (!isQuestionAnswered(q, answer)) return false;
  if (q.kind === 'pg' || q.kind === 'sebab-akibat') {
    return answer === q.correctKey;
  }
  if (q.kind === 'mcma') {
    const selected = [...(answer as string[])].sort();
    const expected = [...(q.correctKeys ?? [])].sort();
    if (selected.length !== expected.length) return false;
    return selected.every((v, idx) => v === expected[idx]);
  }
  if (q.kind === 'kategori') {
    const map = answer as Record<number, string>;
    const rows = q.categoryRows ?? [];
    return rows.every((row, idx) => map[idx] === row.correctOption);
  }
  return false;
}

export function formatUserAnswerLabel(
  q: QuizQuestion,
  answer: UserAnswerValue | undefined
): string {
  if (!isQuestionAnswered(q, answer)) return 'Belum dijawab';
  if (q.kind === 'pg' || q.kind === 'sebab-akibat') {
    return `Opsi ${answer}`;
  }
  if (q.kind === 'mcma') {
    return `Opsi ${(answer as string[]).slice().sort().join(', ')}`;
  }
  if (q.kind === 'kategori') {
    const map = answer as Record<number, string>;
    const rows = q.categoryRows ?? [];
    return rows.map((_r, i) => `${i + 1}: ${map[i] ?? '-'}`).join(' | ');
  }
  return '-';
}

export function formatCorrectAnswerLabel(q: QuizQuestion): string {
  if (q.kind === 'pg' || q.kind === 'sebab-akibat') {
    return `Opsi ${q.correctKey}`;
  }
  if (q.kind === 'mcma') {
    return `Opsi ${(q.correctKeys ?? []).slice().sort().join(', ')}`;
  }
  if (q.kind === 'kategori') {
    return (q.categoryRows ?? [])
      .map((r, i) => `${i + 1}: ${r.correctOption}`)
      .join(' | ');
  }
  return '-';
}

export function formatDurationMMSS(totalSeconds: number): string {
  const m = Math.floor(Math.max(0, totalSeconds) / 60);
  const s = Math.floor(Math.max(0, totalSeconds) % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
