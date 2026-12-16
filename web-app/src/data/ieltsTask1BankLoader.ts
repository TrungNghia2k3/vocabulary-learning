import type { IeltsTask1Item, Task1VisualSpec } from '../types';

type CompactSentenceTuple = [text: string, meaning: string];
type CompactTask1Tuple = [
  id: string,
  title: string,
  promptText: string,
  visual: Task1VisualSpec,
  sections: [
    CompactSentenceTuple[],
    CompactSentenceTuple[],
    CompactSentenceTuple[],
    CompactSentenceTuple[],
  ],
];

interface CompactTask1BankFile {
  taskType: 'chart' | 'map' | 'process';
  chartType: string;
  items: CompactTask1Tuple[];
}

const SECTION_PARTS = ['Introduction', 'Overview', 'Body 1', 'Body 2'] as const;

let cachedTask1Bank: IeltsTask1Item[] | null = null;
let inflightPromise: Promise<IeltsTask1Item[]> | null = null;

function hydrateBankFile(file: CompactTask1BankFile): IeltsTask1Item[] {
  return file.items.map(([id, title, promptText, visual, rawSections]) => {
    const sections = SECTION_PARTS.map((part, idx) => ({
      part,
      sentences: (rawSections[idx] || []).map(([text, meaning]) => ({
        text,
        meaning: meaning || undefined,
      })),
    }));

    return {
      id,
      title,
      promptText,
      sourceSheet: `Kho đề Band 5.0 · ${file.chartType}`,
      taskType: file.taskType,
      chartType: file.chartType,
      visual,
      sections,
      essays: [
        {
          id: `${id}::band5`,
          label: 'Bài mẫu Band 5.0–5.5',
          sections,
        },
      ],
    };
  });
}

/**
 * Lazy-loads the 300-task IELTS Writing Task 1 Bank (50 tasks x 6 visual formats)
 * via Vite code-split JSON chunks so initial app load remains fast.
 */
export async function loadIeltsTask1Band5Bank(): Promise<IeltsTask1Item[]> {
  if (cachedTask1Bank) return cachedTask1Bank;
  if (inflightPromise) return inflightPromise;

  inflightPromise = Promise.all([
    import('./ieltsTask1Bank/line_graph.json'),
    import('./ieltsTask1Bank/bar_chart.json'),
    import('./ieltsTask1Bank/pie_chart.json'),
    import('./ieltsTask1Bank/table.json'),
    import('./ieltsTask1Bank/map.json'),
    import('./ieltsTask1Bank/process.json'),
  ]).then((modules) => {
    const all = modules.flatMap((mod) =>
      hydrateBankFile((mod.default || mod) as unknown as CompactTask1BankFile)
    );
    cachedTask1Bank = all;
    return all;
  });

  return inflightPromise;
}
