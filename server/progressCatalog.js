import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const LESSON_XP_REWARDS = parseLessonRewards();
export const QUIZ_QUESTION_REWARDS = parseQuizQuestionRewards();
export const QUIZ_QUESTION_COUNTS = countQuizQuestions(QUIZ_QUESTION_REWARDS);

function parseLessonRewards() {
  const source = readFileSync(resolve('src/data/modules.en.ts'), 'utf8');
  const rewards = new Map();
  for (const match of source.matchAll(/id:\s*'([^']+-lesson\d+)'[\s\S]*?xpReward:\s*(\d+)/g)) {
    rewards.set(match[1], Number(match[2]));
  }
  return rewards;
}

function parseQuizQuestionRewards() {
  const source = readFileSync(resolve('src/data/quizzes.en.ts'), 'utf8');
  const rewards = new Map();
  for (const match of source.matchAll(/id:\s*'(m\d+q\d+)'[\s\S]*?moduleId:\s*'([^']+)'[\s\S]*?xpReward:\s*(\d+)/g)) {
    rewards.set(match[1], { moduleId: match[2], xpReward: Number(match[3]) });
  }
  return rewards;
}

function countQuizQuestions(questionRewards) {
  const counts = new Map();
  for (const { moduleId } of questionRewards.values()) {
    counts.set(moduleId, (counts.get(moduleId) ?? 0) + 1);
  }
  return counts;
}
