import type { PersonalityDimension, PersonalityType, QuestionConfig } from '../types';

export function computeDimensions(
  questions: QuestionConfig[],
  answers: (number | null)[]
): Record<PersonalityDimension, number> {
  const dims: Record<PersonalityDimension, number> = { RT: 0, TH: 0, AM: 0, GO: 0, DP: 0 };
  questions.forEach((q, i) => {
    const sel = answers[i];
    if (sel === null) return;
    const score = q.scores[sel];
    q.dimensions.forEach((d) => {
      dims[d] += score;
    });
  });
  return dims;
}

interface MatchResult {
  type: PersonalityType;
  score: number;
}

export function classifyPersonality(
  dims: Record<PersonalityDimension, number>,
  answers: (number | null)[]
): { primaryType: PersonalityType; secondaryType?: PersonalityType } {
  const { RT, TH, AM, GO, DP } = dims;
  const matches: MatchResult[] = [];

  if (AM <= 9 && answers[8] === 3 && answers[15] === 3) {
    matches.push({ type: 'follow_trend', score: 100 });
  }

  if (AM <= 7 && RT <= 10 && answers[12] === 0) {
    matches.push({ type: 'passive', score: 99 });
  }

  if (DP >= 16 && RT <= 11) {
    matches.push({ type: 'debt_pressure', score: Math.min(98, DP + (11 - RT)) });
  }

  if (RT <= 8 && DP >= 14 && GO <= 9) {
    matches.push({ type: 'conservative', score: 95 });
  }

  if (RT >= 18 && AM >= 16 && GO === 20) {
    matches.push({ type: 'speculative', score: 94 });
  }

  if (TH >= 16 && GO >= 12 && GO <= 16 && RT <= 12) {
    matches.push({ type: 'retirement', score: 93 });
  }

  if (RT >= 14 && RT <= 17 && TH <= 12 && GO >= 15) {
    matches.push({ type: 'aggressive', score: 92 });
  }

  if (RT >= 9 && RT <= 13 && AM >= 8 && AM <= 14 && GO >= 10 && GO <= 14) {
    matches.push({ type: 'balanced', score: 91 });
  }

  if (GO >= 13 && GO <= 16 && TH >= 10 && TH <= 14 && DP <= 10) {
    matches.push({ type: 'lifestyle', score: 90 });
  }

  if (AM >= 15 && RT >= 10 && RT <= 16) {
    matches.push({ type: 'learning', score: 89 });
  }

  matches.sort((a, b) => b.score - a.score);

  if (matches.length >= 2) {
    return { primaryType: matches[0].type, secondaryType: matches[1].type };
  }

  if (matches.length === 1) {
    return { primaryType: matches[0].type };
  }

  let fallback: PersonalityType;
  if (RT <= 10) {
    fallback = 'conservative';
  } else if (RT >= 18 && GO >= 18) {
    fallback = 'speculative';
  } else if (TH >= 16 && GO <= 16) {
    fallback = 'retirement';
  } else if (AM <= 9) {
    fallback = 'passive';
  } else if (DP >= 14) {
    fallback = 'debt_pressure';
  } else if (RT >= 14 && GO >= 14) {
    fallback = 'aggressive';
  } else {
    fallback = 'balanced';
  }

  return { primaryType: fallback };
}

export function getDimensionPercentage(score: number): number {
  return Math.min(100, Math.round((score / 20) * 100));
}
