/* ============================================
   LOCAL STORAGE - History Management
   ============================================ */

import { HistoryEntry, SkillConfidenceMap } from "@/app/types";

const STORAGE_KEY = "placement_readiness_history";

export function getHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored) as HistoryEntry[];
  } catch {
    return [];
  }
}

export function saveHistoryEntry(entry: HistoryEntry): void {
  if (typeof window === "undefined") return;
  const history = getHistory();
  const existingIndex = history.findIndex((h) => h.id === entry.id);
  if (existingIndex >= 0) {
    history[existingIndex] = entry;
  } else {
    history.unshift(entry);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function getHistoryEntryById(id: string): HistoryEntry | null {
  const history = getHistory();
  return history.find((h) => h.id === id) || null;
}

export function updateSkillConfidence(
  entryId: string,
  skillConfidenceMap: SkillConfidenceMap,
  adjustedScore: number
): void {
  if (typeof window === "undefined") return;
  const history = getHistory();
  const entryIndex = history.findIndex((h) => h.id === entryId);
  if (entryIndex >= 0) {
    history[entryIndex].skillConfidenceMap = skillConfidenceMap;
    history[entryIndex].adjustedScore = adjustedScore;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }
}

export function deleteHistoryEntry(id: string): void {
  if (typeof window === "undefined") return;
  const history = getHistory().filter((h) => h.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
