import { QUANTIFIERS_BATCH_1 } from './batch1_food_drinks';
import { QUANTIFIERS_BATCH_2 } from './batch2_containers_objects';
import { QUANTIFIERS_BATCH_3 } from './batch3_nature_animals';
import { QUANTIFIERS_BATCH_4 } from './batch4_people_abstract_grammar';
import {
  QUANTIFIER_CATEGORIES,
  type QuantifierCategoryId,
  type QuantifierCategoryMeta,
  type QuantifierEntry,
} from './types';

export { QUANTIFIER_CATEGORIES, type QuantifierCategoryId, type QuantifierCategoryMeta, type QuantifierEntry };

export const ALL_QUANTIFIERS: QuantifierEntry[] = [
  ...QUANTIFIERS_BATCH_1,
  ...QUANTIFIERS_BATCH_2,
  ...QUANTIFIERS_BATCH_3,
  ...QUANTIFIERS_BATCH_4,
];

export const QUANTIFIER_CATEGORY_MAP = new Map<QuantifierCategoryId, QuantifierCategoryMeta>(
  QUANTIFIER_CATEGORIES.map((c) => [c.id, c])
);
