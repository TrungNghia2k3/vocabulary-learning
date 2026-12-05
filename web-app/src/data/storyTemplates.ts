import {
  STORY_GENRES,
  type RawStoryEntry,
  type StoryBridge,
  type StoryGenreId,
  type StoryTemplate,
} from './stories/types';
import { BATCH1_BRIDGES, BATCH1_STORIES } from './stories/batch1';
import { BATCH2_BRIDGES, BATCH2_STORIES } from './stories/batch2';
import { BATCH3_BRIDGES, BATCH3_STORIES } from './stories/batch3';
import { BATCH4_BRIDGES, BATCH4_STORIES } from './stories/batch4';
import { BATCH5_BRIDGES, BATCH5_STORIES } from './stories/batch5';

export { STORY_GENRES };
export type { StoryBridge, StoryGenreId, StoryTemplate };

const BRIDGES_BY_GENRE: Record<StoryGenreId, StoryBridge[]> = {
  ...BATCH1_BRIDGES,
  ...BATCH2_BRIDGES,
  ...BATCH3_BRIDGES,
  ...BATCH4_BRIDGES,
  ...BATCH5_BRIDGES,
};

const ALL_RAW_STORIES: RawStoryEntry[] = [
  ...BATCH1_STORIES,
  ...BATCH2_STORIES,
  ...BATCH3_STORIES,
  ...BATCH4_STORIES,
  ...BATCH5_STORIES,
];

function pickStoryBridges(genre: StoryGenreId, storyIndexWithinGenre: number): StoryBridge[] {
  const pool = BRIDGES_BY_GENRE[genre] || [];
  if (pool.length === 0) return [];
  const count = Math.min(8, pool.length);
  // Deterministic coprime stride rotation so every story gets a fresh bridge sequence
  const start = (storyIndexWithinGenre * 5) % pool.length;
  const stride = storyIndexWithinGenre % 2 === 0 ? 1 : 3;
  const result: StoryBridge[] = [];
  for (let i = 0; i < count; i++) {
    result.push(pool[(start + i * stride) % pool.length]);
  }
  return result;
}

const genreCounters: Record<string, number> = {};

export const STORY_TEMPLATES: StoryTemplate[] = ALL_RAW_STORIES.map((raw, idx) => {
  const num = idx + 1;
  const gIdx = genreCounters[raw.genre] || 0;
  genreCounters[raw.genre] = gIdx + 1;
  return {
    ...raw,
    id: `st-${String(num).padStart(3, '0')}`,
    number: num,
    bridges: pickStoryBridges(raw.genre, gIdx),
  };
});

export const STORY_GENRE_COUNTS: Record<StoryGenreId, number> = STORY_TEMPLATES.reduce(
  (acc, st) => {
    acc[st.genre] = (acc[st.genre] || 0) + 1;
    return acc;
  },
  {} as Record<StoryGenreId, number>
);
