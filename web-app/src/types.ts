export type Accent = 'en-GB' | 'en-US';

export type AppMode =
  | 'dashboard'
  | 'browse'
  | 'flashcard'
  | 'games'
  | 'quiz'
  | 'image-quiz'
  | 'syn-ant-quiz'
  | 'spelling'
  | 'today'
  | 'gallery'
  | 'prepositions'
  | 'phrasal-verbs'
  | 'idioms'
  | 'collocations'
  | 'quantifiers'
  | 'ielts-task1'
  | 'ielts-task2'
  | 'ielts-speaking'
  | 'lyrics'
  | 'news'
  | 'books'
  | 'video'
  | 'pinyin'
  | 'chinese-roadmap'
  | 'chinese-radicals'
  | 'chinese-hsk'
  | 'ai-hub'
  | 'ai-engineering'
  | 'pandas-hub'
  | 'python-hub';

export interface WordPair {
  word: string;
  meaning?: string;
}

export interface WordDefinition {
  partOfSpeech?: string;
  definition: string;
  example?: string;
}

export interface VocabItem {
  id: string;
  word: string;
  deck: string;
  section?: string;
  subtopic?: string;
  meaning: string;
  partOfSpeech?: string;
  level?: string;
  phoneticUk?: string;
  phoneticUs?: string;
  imageUrl?: string;
  cambridgeUrl?: string;
  definitions: WordDefinition[];
  examples: string[];
  collocations: string[];
  memoryTip?: string;
  synonyms: WordPair[];
  antonyms: WordPair[];
  wordFamily: Record<string, WordPair[]>;
  paraphrase?: string;
}

export interface PhrasalVerbItem {
  id: string;
  verb: string;
  type: string;
  difficulty: string;
  particles: string[];
  meaningsVi: string[];
  definitions: string[];
  examples: Array<{ sentence: string; translation?: string }>;
  commonForms: Record<string, string>;
  usage?: string;
  synonyms: string[];
  source?: string;
}

export interface PrepositionUse {
  usage: string;
  description: string;
  examples: Array<{ sentence: string; translation?: string }>;
}

export interface PrepositionMistake {
  incorrect: string;
  correct: string;
  explanation: string;
}

export interface PrepositionItem {
  id: string;
  preposition: string;
  meaning: string;
  category: string;
  uses: PrepositionUse[];
  commonMistakes: PrepositionMistake[];
  relatedPrepositions: string[];
}

export interface IdiomItem {
  id: string;
  idiom: string;
  vietnamese: string;
  meaning: string;
  category: string;
  difficulty: string;
  formality: string;
  frequency: string;
  origin?: string;
  examples: Array<{ sentence: string; translation?: string; context?: string }>;
  usage?: string;
  synonyms: string[];
  relatedIdioms: string[];
}

export interface CollocationItem {
  id: string;
  phrase: string;
  meaning: string;
  example?: string;
  exampleTranslation?: string;
  sourceDeck: string;
  topic: string;
  subtopic?: string;
  relatedWord?: string;
}

export interface DeckInfo {
  name: string;
  fileName: string;
  count: number;
  hasImages: boolean;
  kind: 'vocab' | 'special' | 'empty';
}

export interface IeltsTask1Sentence {
  text: string;
  meaning?: string;
}

export interface IeltsTask1Section {
  part: string;
  sentences: IeltsTask1Sentence[];
}

export interface IeltsTask1EssayVariant {
  id: string;
  label: string;
  sections: IeltsTask1Section[];
}

export type Task1VisualSpec =
  | {
      kind: 'line';
      title: string;
      yLabel: string;
      xLabels: string[];
      series: Array<{ name: string; values: number[] }>;
    }
  | {
      kind: 'bar';
      title: string;
      yLabel: string;
      categories: string[];
      series: Array<{ name: string; values: number[] }>;
    }
  | {
      kind: 'pie';
      title: string;
      charts: Array<{
        subtitle: string;
        slices: Array<{ label: string; value: number }>;
      }>;
    }
  | {
      kind: 'table';
      title: string;
      unit?: string;
      headers: string[];
      rows: Array<Array<string | number>>;
    }
  | {
      kind: 'map';
      title: string;
      beforeLabel: string;
      afterLabel: string;
      beforeItems: Array<{
        label: string;
        x: number;
        y: number;
        w: number;
        h: number;
        style: 'road' | 'water' | 'green' | 'building' | 'housing' | 'facility';
      }>;
      afterItems: Array<{
        label: string;
        x: number;
        y: number;
        w: number;
        h: number;
        style: 'road' | 'water' | 'green' | 'building' | 'housing' | 'facility';
      }>;
    }
  | {
      kind: 'process';
      title: string;
      cyclic?: boolean;
      steps: Array<{ step: number; label: string; detail?: string }>;
    };

export interface IeltsTask1Item {
  id: string;
  title: string;
  promptText?: string;
  sourceSheet: string;
  taskType: 'chart' | 'map' | 'process';
  chartType: string;
  imageUrl?: string;
  visual?: Task1VisualSpec;
  sections: IeltsTask1Section[];
  essays: IeltsTask1EssayVariant[];
}

export interface IeltsTask1Example {
  id: string;
  taskType: 'chart' | 'map' | 'process';
  sourceSheet: string;
  part: string;
  basePart: string;
  text: string;
  meaning?: string;
}

export interface IeltsTask2Expression {
  id: string;
  phrase: string;
  meaning: string;
  part?: string;
}

export interface IeltsTask2Section {
  part: string;
  text: string;
}

export interface IeltsTask2EssayVariant {
  id: string;
  label: string;
  sections: IeltsTask2Section[];
}

export interface IeltsTask2Format {
  id: string;
  questionType: string;
  variantLabel: string;
  sections: IeltsTask2Section[];
}

export interface IeltsTask2Prompt {
  id: string;
  title: string;
  prompt: string;
  questionType: string;
  theme?: string;
  expressions: IeltsTask2Expression[];
  sampleSections: IeltsTask2Section[];
  sampleEssays: IeltsTask2EssayVariant[];
}

export type SpeakingPart = 'Part 1' | 'Part 2' | 'Part 3' | 'Chưa gắn Part';

export interface IeltsSpeakingItem {
  id: string;
  question: string;
  questionVi?: string;
  answer: string;
  sentences: string[];
  part: SpeakingPart;
  topic?: string;
}

export interface LyricLine {
  en: string;
  vi?: string;
  note?: string;
}

export interface LyricSection {
  label: string;
  lines: LyricLine[];
}

export interface LyricVocabItem {
  phrase: string;
  register?: string;
  meaning: string;
  usage?: string;
  quote?: string;
}

export interface SongLyricItem {
  id: string;
  youtubeUrl: string;
  videoId?: string;
  title: string;
  artist: string;
  album?: string;
  status: 'Pending' | 'Done';
  genreVibe?: string;
  contextStory?: string;
  sections: LyricSection[];
  vocab: LyricVocabItem[];
  syncedLrc?: string;
  personalNote?: string;
}

export interface NewsParagraph {
  en: string;
  vi?: string;
  note?: string;
}

export interface NewsVocabItem {
  word: string;
  level?: string;
  meaning: string;
  usage?: string;
  quote?: string;
}

export interface NewsQuizQuestion {
  type: 'TFNG' | 'MCQ';
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface NewsArticleItem {
  id: string;
  url: string;
  title: string;
  source: string;
  category: string;
  status: 'Pending' | 'Done';
  publishedDate?: string;
  imageUrl?: string;
  summaryPoints: string[];
  paragraphs: NewsParagraph[];
  vocab: NewsVocabItem[];
  quiz: NewsQuizQuestion[];
}

export interface ParsedLibrary {
  vocab: VocabItem[];
  decks: DeckInfo[];
  phrasalVerbs: PhrasalVerbItem[];
  prepositions: PrepositionItem[];
  idioms: IdiomItem[];
  collocations: CollocationItem[];
  ieltsTask1: IeltsTask1Item[];
  ieltsTask1Examples: IeltsTask1Example[];
  ieltsTask2: IeltsTask2Prompt[];
  ieltsTask2Formats: IeltsTask2Format[];
  ieltsSpeaking: IeltsSpeakingItem[];
  lyrics: SongLyricItem[];
  news: NewsArticleItem[];
  loadedAt: string;
}
