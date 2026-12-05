import {
  STORY_TOPICS,
  type RawStoryEntry,
  type StoryBridge,
  type StoryDeckId,
  type StoryTemplate,
  type StoryTopicId,
  type StoryTopicMeta,
} from './stories/types';
import { BATCH1_BRIDGES, BATCH1_STORIES } from './stories/batch1';
import { BATCH2_BRIDGES, BATCH2_STORIES } from './stories/batch2';
import { BATCH3_BRIDGES, BATCH3_STORIES } from './stories/batch3';
import { BATCH4_BRIDGES, BATCH4_STORIES } from './stories/batch4';
import { BATCH5_BRIDGES, BATCH5_STORIES } from './stories/batch5';
import { BATCH6_BRIDGES, BATCH6_STORIES } from './stories/batch6_verb1';
import { BATCH7_BRIDGES, BATCH7_STORIES } from './stories/batch7_verb2';
import { BATCH8_BRIDGES, BATCH8_STORIES } from './stories/batch8_adj1';
import { BATCH9_BRIDGES, BATCH9_STORIES } from './stories/batch9_adj2';
import { BATCH10_BRIDGES, BATCH10_STORIES } from './stories/batch10_ci_new1';
import { BATCH11_BRIDGES, BATCH11_STORIES } from './stories/batch11_ci_new2';

export { STORY_TOPICS };
export type { StoryBridge, StoryDeckId, StoryTemplate, StoryTopicId, StoryTopicMeta };

const BRIDGES_BY_TOPIC: Record<StoryTopicId, StoryBridge[]> = {
  ...BATCH1_BRIDGES,
  ...BATCH2_BRIDGES,
  ...BATCH3_BRIDGES,
  ...BATCH4_BRIDGES,
  ...BATCH5_BRIDGES,
  ...BATCH6_BRIDGES,
  ...BATCH7_BRIDGES,
  ...BATCH8_BRIDGES,
  ...BATCH9_BRIDGES,
  ...BATCH10_BRIDGES,
  ...BATCH11_BRIDGES,
};

const ALL_RAW_STORIES: RawStoryEntry[] = [
  ...BATCH1_STORIES,
  ...BATCH2_STORIES,
  ...BATCH3_STORIES,
  ...BATCH4_STORIES,
  ...BATCH5_STORIES,
  ...BATCH6_STORIES,
  ...BATCH7_STORIES,
  ...BATCH8_STORIES,
  ...BATCH9_STORIES,
  ...BATCH10_STORIES,
  ...BATCH11_STORIES,
];

const DECK_BY_TOPIC = new Map<StoryTopicId, StoryDeckId>(
  STORY_TOPICS.map((t) => [t.id, t.deck])
);

function pickStoryBridges(topic: StoryTopicId, storyIndexWithinTopic: number): StoryBridge[] {
  const pool = BRIDGES_BY_TOPIC[topic] || [];
  if (pool.length === 0) return [];
  const count = Math.min(8, pool.length);
  const start = (storyIndexWithinTopic * 5) % pool.length;
  const stride = storyIndexWithinTopic % 2 === 0 ? 1 : 5;
  const result: StoryBridge[] = [];
  for (let i = 0; i < count; i++) {
    result.push(pool[(start + i * stride) % pool.length]);
  }
  return result;
}

const topicCounters: Record<string, number> = {};

export const STORY_TEMPLATES: StoryTemplate[] = ALL_RAW_STORIES.map((raw, idx) => {
  const num = idx + 1;
  const tIdx = topicCounters[raw.topic] || 0;
  topicCounters[raw.topic] = tIdx + 1;
  return {
    ...raw,
    id: `st-${String(num).padStart(3, '0')}`,
    number: num,
    deck: DECK_BY_TOPIC.get(raw.topic) || 'Comprehensible Input',
    bridges: pickStoryBridges(raw.topic, tIdx),
  };
});

export const STORY_TOPIC_COUNTS: Record<StoryTopicId, number> = STORY_TEMPLATES.reduce(
  (acc, st) => {
    acc[st.topic] = (acc[st.topic] || 0) + 1;
    return acc;
  },
  {} as Record<StoryTopicId, number>
);

const TOPIC_ID_SET = new Set<string>(STORY_TOPICS.map((t) => t.id));
const TOPIC_BY_LOWER = new Map<string, StoryTopicId>(
  STORY_TOPICS.map((t) => [t.id.trim().toLowerCase(), t.id])
);

/** Match an app topic / vocab item section name to one of the 34 story topics across Comprehensible Input, Verb, and Adjective. */
export function matchStoryTopic(rawTopic?: string | null): StoryTopicId | null {
  if (!rawTopic || rawTopic === 'ALL') return null;
  const trimmed = rawTopic.trim();
  if (TOPIC_ID_SET.has(trimmed)) return trimmed as StoryTopicId;
  return TOPIC_BY_LOWER.get(trimmed.toLowerCase()) || null;
}
