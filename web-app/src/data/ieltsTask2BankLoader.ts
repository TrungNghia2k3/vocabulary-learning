import type { IeltsTask2Prompt } from '../types';

type CompactBankTuple = [
  id: string,
  title: string,
  prompt: string,
  theme: string,
  sections: [string, string, string, string],
  expressions: Array<[string, string, string]>,
];

interface CompactBankFile {
  questionType: string;
  items: CompactBankTuple[];
}

const SECTION_PARTS = ['Introduction', 'Body 1', 'Body 2', 'Conclusion'] as const;

let cachedBankPrompts: IeltsTask2Prompt[] | null = null;
let inflightPromise: Promise<IeltsTask2Prompt[]> | null = null;

function hydrateBankFile(file: CompactBankFile): IeltsTask2Prompt[] {
  return file.items.map(([id, title, prompt, theme, secTexts, exprs]) => {
    const sampleSections = SECTION_PARTS.map((part, idx) => ({
      part,
      text: secTexts[idx] || '',
    }));
    return {
      id,
      title,
      prompt,
      questionType: file.questionType,
      theme,
      expressions: exprs.map(([phrase, meaning, part], idx) => ({
        id: `${id}::e${idx + 1}`,
        phrase,
        meaning,
        part,
      })),
      sampleSections,
      sampleEssays: [
        {
          id: `${id}::band5`,
          label: 'Bài mẫu Band 5.0',
          sections: sampleSections,
        },
      ],
    };
  });
}

/**
 * Lazy-loads the 600-essay Band 5.0 IELTS Writing Task 2 Bank (100 essays per question type x 6 types)
 * via code-split JSON chunks so the initial app bundle stays fast.
 */
export async function loadIeltsTask2Band5Bank(): Promise<IeltsTask2Prompt[]> {
  if (cachedBankPrompts) return cachedBankPrompts;
  if (inflightPromise) return inflightPromise;

  inflightPromise = Promise.all([
    import('./ieltsTask2Bank/opinion.json'),
    import('./ieltsTask2Bank/discussion.json'),
    import('./ieltsTask2Bank/adv_disadv.json'),
    import('./ieltsTask2Bank/pos_neg.json'),
    import('./ieltsTask2Bank/prob_sol.json'),
    import('./ieltsTask2Bank/two_part.json'),
  ]).then((modules) => {
    const all = modules.flatMap((mod) =>
      hydrateBankFile((mod.default || mod) as unknown as CompactBankFile)
    );
    cachedBankPrompts = all;
    return all;
  });

  return inflightPromise;
}
