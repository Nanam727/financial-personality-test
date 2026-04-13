import type { PersonalityResult } from '../types';
import { PERSONALITY_STORAGE_KEY } from '../types';

export function saveResult(result: PersonalityResult): void {
  try {
    localStorage.setItem(PERSONALITY_STORAGE_KEY, JSON.stringify(result));
  } catch (e) {
    console.error('Failed to save result:', e);
  }
}

export function loadResult(): PersonalityResult | null {
  try {
    const data = localStorage.getItem(PERSONALITY_STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as PersonalityResult;
    }
  } catch (e) {
    console.error('Failed to load result:', e);
  }
  return null;
}

export function clearResult(): void {
  try {
    localStorage.removeItem(PERSONALITY_STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear result:', e);
  }
}
