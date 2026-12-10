import { QUESTIONS } from "./questions";
import { RESULTS, type Result } from "./results";

/**
 * 총점 비율의 칸 경계. 0순채·99순채는 양 끝 좁은 틈에만, 가운데(3~10)가 넓다.
 * 경계 i 이상이면 RESULTS[i + 1].
 */
const EDGES = [0.06, 0.14, 0.24, 0.34, 0.48, 0.62, 0.76, 0.88, 0.97];

export function maxScore(): number {
  return QUESTIONS.reduce((sum, q) => sum + Math.max(...q.choices.map((c) => c.score)), 0);
}

export function bandFor(total: number): Result {
  const r = total / maxScore();
  let i = 0;
  while (i < EDGES.length && r >= EDGES[i]) i++;
  return RESULTS[i];
}

/** answers[i] = i번째 질문에서 고른 보기 순서. */
export function resultFor(answers: number[]): Result {
  const total = answers.reduce((sum, a, i) => sum + (QUESTIONS[i]?.choices[a]?.score ?? 0), 0);
  return bandFor(total);
}
