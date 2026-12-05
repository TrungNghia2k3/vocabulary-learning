export type Task1CategoryId = 'chart' | 'mixed' | 'map' | 'process';

export interface Task1VocabItem {
  id: string;
  term: string;
  pos: string;
  band: 'B6.5' | 'B7.0+' | 'B7.5+' | 'B8.0+';
  vi: string;
  example: string;
  note?: string;
}

export interface Task1VocabGroup {
  id: string;
  title: string;
  subtitle: string;
  items: Task1VocabItem[];
}

export interface Task1TemplateItem {
  id: string;
  part: 'Introduction' | 'Overview' | 'Body 1' | 'Body 2' | 'So sánh & Nối ý';
  label: string;
  band: 'B7.0' | 'B7.5+' | 'B8.0+';
  formula: string;
  vi: string;
  sample: string;
  tip?: string;
}

export interface Task1GrammarRule {
  id: string;
  title: string;
  badge: string;
  summary: string;
  rows: Array<{
    left: string;
    right: string;
    example?: string;
  }>;
  warning?: string;
}

export interface Task1Blueprint {
  summary: string;
  wordTarget: string;
  timeBudget: string;
  tenseRule: string;
  paragraphs: Array<{
    part: 'Introduction' | 'Overview' | 'Body 1' | 'Body 2';
    goal: string;
    detail: string;
  }>;
  pitfalls: string[];
}

export interface Task1CategoryGuide {
  id: Task1CategoryId;
  name: string;
  shortName: string;
  subtitle: string;
  accentColor: 'emerald' | 'indigo' | 'amber' | 'rose';
  blueprint: Task1Blueprint;
  vocabGroups: Task1VocabGroup[];
  templates: Task1TemplateItem[];
  grammarRules: Task1GrammarRule[];
}

export interface Task1McqQuestion {
  id: string;
  category: Task1CategoryId;
  skillTag: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationVi: string;
}

export interface Task1FillQuestion {
  id: string;
  category: Task1CategoryId;
  part: string;
  promptVi: string;
  beforeBlank: string;
  afterBlank: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  hint: string;
  explanationVi: string;
}

export interface Task1RewriteQuestion {
  id: string;
  category: Task1CategoryId;
  targetStructure: string;
  sourceSentence: string;
  instructionVi: string;
  requiredKeywords: string[];
  modelAnswer: string;
  explanationVi: string;
}

export const TASK1_CATEGORY_GUIDES: Task1CategoryGuide[] = [
  // =========================================================================
  // 1. CHART (LINE / BAR / PIE / TABLE)
  // =========================================================================
  {
    id: 'chart',
    name: 'Biểu đồ đơn (Chart)',
    shortName: 'Chart',
    subtitle: 'Line Graph · Bar Chart · Pie Chart · Table (có & không có thời gian)',
    accentColor: 'emerald',
    blueprint: {
      summary:
        'Dạng phổ biến nhất trong Task 1. Chia làm 2 nhánh cốt lõi: Biểu đồ có thời gian (Dynamic → tập trung xu hướng + so sánh) và Biểu đồ không có thời gian (Static → tập trung so sánh + xếp hạng + tỷ lệ).',
      wordTarget: '160 – 190 từ',
      timeBudget: '20 phút (3p phân tích · 14p viết · 3p kiểm tra)',
      tenseRule:
        'Có năm quá khứ → Quá khứ đơn · Không có năm → Hiện tại đơn · Có năm tương lai → is projected / forecast / expected to + V.',
      paragraphs: [
        {
          part: 'Introduction',
          goal: '1 câu paraphrase đề bài',
          detail:
            'Đổi động từ (shows → illustrates / compares), đổi chủ ngữ đo lường (the percentage of → the proportion of), đổi cụm thời gian (from 2000 to 2020 → over a 20-year period starting in 2000).',
        },
        {
          part: 'Overview',
          goal: '2 câu nêu 2 đặc điểm lớn nhất (KHÔNG ghi số liệu cụ thể)',
          detail:
            'Câu 1: Xu hướng chung (tăng/giảm/ngược chiều). Câu 2: Đối tượng cao nhất / thấp nhất hoặc sự thay đổi mạnh nhất.',
        },
        {
          part: 'Body 1',
          goal: 'Nhóm 1 (đối tượng tăng / nhóm đứng đầu / nửa đầu giai đoạn)',
          detail:
            'Gom các đối tượng có chung xu hướng hoặc mốc thời gian đầu; luôn gắn số liệu + so sánh với đối tượng khác thay vì liệt kê rời rạc.',
        },
        {
          part: 'Body 2',
          goal: 'Nhóm 2 (đối tượng giảm / nhóm còn lại / nửa sau giai đoạn)',
          detail:
            'Dùng từ nối tương phản (By contrast, Conversely, Turning to...) và đa dạng hóa cấu trúc câu (Verb+Adv ↔ Adj+Noun).',
        },
      ],
      pitfalls: [
        'Đưa số liệu phần trăm chi tiết vào Overview (mất điểm Task Achievement).',
        'Nhầm giới từ tăng ĐẾN mức nào ("increased TO 50%") với tăng THÊM bao nhiêu ("increased BY 20%").',
        'Liệt kê từng năm máy móc ("In 2000 it was X, in 2005 it was Y...") thay vì gộp xu hướng & so sánh.',
        'Lặp lại 1 công thức "X increased slightly" suốt cả bài mà không đổi sang danh từ hóa.',
      ],
    },
    vocabGroups: [
      {
        id: 'chart-intro',
        title: '1. Paraphrase Mở bài & Đơn vị đo',
        subtitle: 'Thay thế các cụm quen thuộc trong đề bài ngay từ câu đầu tiên',
        items: [
          {
            id: 'c-v1',
            term: 'illustrate / depict / compare',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'minh họa / mô tả / so sánh (thay cho "show")',
            example: 'The bar chart compares the proportion of household expenditure across five countries.',
            note: 'Chỉ dùng "compare" khi có từ 2 đối tượng/nhóm trở lên.',
          },
          {
            id: 'c-v2',
            term: 'the proportion of / the share of',
            pos: 'Noun phrase',
            band: 'B7.0+',
            vi: 'tỷ trọng / phần trăm của (thay cho "the percentage of")',
            example: 'The pie chart illustrates the proportion of energy generated from renewable sources.',
            note: 'Đi với cả danh từ đếm được số nhiều và không đếm được.',
          },
          {
            id: 'c-v3',
            term: 'the figure for + N',
            pos: 'Noun phrase',
            band: 'B7.0+',
            vi: 'số liệu của... (cực hữu ích để tránh lặp chủ ngữ dài)',
            example: 'While sales in Japan rose steadily, the figure for South Korea declined slightly.',
            note: 'Số nhiều dùng "the figures for..."',
          },
          {
            id: 'c-v4',
            term: 'over a [10-year] period / between [X] and [Y]',
            pos: 'Time phrase',
            band: 'B7.0+',
            vi: 'trong giai đoạn [10 năm] / giữa năm X và năm Y',
            example: 'The line graph tracks car ownership over a 20-year period from 1995 to 2015.',
            note: 'Chú ý: "10-year" có gạch nối và KHÔNG có "s".',
          },
          {
            id: 'c-v5',
            term: 'the amount of / the volume of',
            pos: 'Noun phrase',
            band: 'B7.0+',
            vi: 'lượng... (chỉ dùng cho danh từ KHÔNG đếm được)',
            example: 'The table details the amount of water consumed by three industrial sectors.',
            note: 'Danh từ đếm được số nhiều phải dùng "the number of".',
          },
        ],
      },
      {
        id: 'chart-up',
        title: '2. Xu hướng Tăng (Upward Trends)',
        subtitle: 'Cả động từ và danh từ để linh hoạt biến đổi cấu trúc',
        items: [
          {
            id: 'c-v6',
            term: 'rise / climb / grow (a rise / growth)',
            pos: 'Verb / Noun',
            band: 'B6.5',
            vi: 'tăng lên, leo lên (mức tăng thông thường)',
            example: 'Internet usage climbed steadily from 15% in 2000 to 62% in 2010.',
            note: '"Rise" là nội động từ (KHÔNG chia bị động "was risen").',
          },
          {
            id: 'c-v7',
            term: 'soar / surge / rocket',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'tăng vọt, tăng phi mã (tự bản thân đã mang nghĩa rất mạnh)',
            example: 'Online retail sales surged to $420 billion in 2021.',
            note: 'KHÔNG thêm "dramatically/sharply" sau soar/surge/rocket vì bị thừa nghĩa.',
          },
          {
            id: 'c-v8',
            term: 'experience an upward trend / trajectory',
            pos: 'Phrase',
            band: 'B7.0+',
            vi: 'trải qua xu hướng tăng trưởng',
            example: 'Overall, all four categories experienced an upward trajectory over the decade.',
            note: 'Rất hay dùng trong Overview.',
          },
          {
            id: 'c-v9',
            term: 'reach a peak of / peak at',
            pos: 'Phrase',
            band: 'B7.0+',
            vi: 'đạt đỉnh tại mức...',
            example: 'Coal consumption peaked at 85 million tonnes in 2008 before falling back.',
            note: 'Nhớ cặp giới từ: "reach a peak OF" vs "peak AT".',
          },
          {
            id: 'c-v10',
            term: 'double / triple / quadruple',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'tăng gấp đôi / gấp ba / gấp bốn',
            example: 'The number of international students more than doubled over the 15-year period.',
            note: 'Có thể ghép với "nearly / almost / more than".',
          },
        ],
      },
      {
        id: 'chart-down',
        title: '3. Xu hướng Giảm (Downward Trends)',
        subtitle: 'Từ giảm nhẹ đến lao dốc và chạm đáy',
        items: [
          {
            id: 'c-v11',
            term: 'decline / fall / drop (a decline / drop)',
            pos: 'Verb / Noun',
            band: 'B6.5',
            vi: 'giảm xuống',
            example: 'Newspaper readership declined gradually throughout the period.',
            note: 'Tránh dùng "reduce" theo nghĩa nội động từ; dùng "decline/fall/drop".',
          },
          {
            id: 'c-v12',
            term: 'plummet / plunge',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'lao dốc, giảm mạnh đột ngột',
            example: 'Air travel demand plummeted from 4.5 billion to 1.8 billion passengers in 2020.',
            note: 'Không cần thêm trạng từ chỉ mức độ mạnh đi kèm.',
          },
          {
            id: 'c-v13',
            term: 'hit a trough / bottom out at',
            pos: 'Phrase',
            band: 'B8.0+',
            vi: 'chạm đáy tại mức...',
            example: 'Unemployment bottomed out at 3.2% in 2019.',
            note: 'Cặp đối xứng hoàn hảo với "peak at".',
          },
          {
            id: 'c-v14',
            term: 'halve',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'giảm một nửa',
            example: 'By 2015, the proportion of manual workers had almost halved to 12%.',
          },
        ],
      },
      {
        id: 'chart-stable',
        title: '4. Ổn định, Chững lại & Dao động',
        subtitle: 'Miêu tả các giai đoạn đi ngang hoặc lên xuống thất thường',
        items: [
          {
            id: 'c-v15',
            term: 'remain stable / steady / unchanged',
            pos: 'Phrase',
            band: 'B7.0+',
            vi: 'duy trì ổn định / không thay đổi',
            example: 'Spending on healthcare remained relatively stable at around 12% until 2010.',
          },
          {
            id: 'c-v16',
            term: 'level off at / plateau at',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'chững lại, đi ngang (sau một giai đoạn tăng hoặc giảm)',
            example: 'After climbing rapidly for five years, car sales plateaued at roughly 2 million units.',
            note: 'Chỉ dùng sau khi đã có xu hướng tăng/giảm trước đó.',
          },
          {
            id: 'c-v17',
            term: 'fluctuate moderately / wildly',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'dao động nhẹ / biến động mạnh',
            example: 'Oil prices fluctuated wildly between $40 and $110 per barrel.',
            note: 'Danh từ: "experience moderate fluctuations".',
          },
        ],
      },
      {
        id: 'chart-degree',
        title: '5. Tính từ & Trạng từ Mức độ – Tốc độ',
        subtitle: 'Cặp Adj (đi với Noun) & Adv (đi với Verb) chuẩn học thuật',
        items: [
          {
            id: 'c-v18',
            term: 'dramatic / sharp / steep (-ly)',
            pos: 'Adj / Adv',
            band: 'B7.0+',
            vi: 'mạnh, đột ngột, dốc đứng',
            example: 'There was a sharp rise in solar power adoption between 2015 and 2020.',
          },
          {
            id: 'c-v19',
            term: 'substantial / considerable / significant (-ly)',
            pos: 'Adj / Adv',
            band: 'B7.0+',
            vi: 'đáng kể, lớn (mức độ)',
            example: 'Exports increased substantially by 35% over the final five years.',
          },
          {
            id: 'c-v20',
            term: 'gradual / steady / moderate (-ly)',
            pos: 'Adj / Adv',
            band: 'B7.0+',
            vi: 'dần dần / đều đặn / vừa phải',
            example: 'The urban population grew steadily at about 2% per annum.',
          },
          {
            id: 'c-v21',
            term: 'slight / marginal / minimal (-ly)',
            pos: 'Adj / Adv',
            band: 'B7.0+',
            vi: 'nhẹ, không đáng kể, rất nhỏ',
            example: 'Household debt rose only marginally from 48% to 50%.',
          },
        ],
      },
      {
        id: 'chart-compare',
        title: '6. Tỷ lệ, Xấp xỉ & So sánh – Xếp hạng',
        subtitle: 'Vũ khí tối thượng cho Pie Chart, Bar Chart và Table',
        items: [
          {
            id: 'c-v22',
            term: 'account for / make up / constitute',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'chiếm (tỷ trọng bao nhiêu phần trăm tổng thể)',
            example: 'Housing accounted for the largest share of monthly spending, at 34%.',
          },
          {
            id: 'c-v23',
            term: 'just over / just under / roughly / approximately',
            pos: 'Adverb',
            band: 'B7.0+',
            vi: 'nhỉnh hơn một chút / dưới một chút / xấp xỉ',
            example: 'Roughly three-quarters of respondents preferred hybrid working.',
            note: 'Dùng khi cột/đường không chạm đúng vạch chia chẵn.',
          },
          {
            id: 'c-v24',
            term: 'twice / three times as high as | a threefold increase',
            pos: 'Comparison',
            band: 'B8.0+',
            vi: 'cao gấp đôi / gấp ba | mức tăng gấp ba lần',
            example: 'The figure for the UK was nearly twice as high as that of Italy.',
            note: 'Dùng "that of / those of" để so sánh đúng đối tượng, tránh lỗi ngữ pháp.',
          },
          {
            id: 'c-v25',
            term: 'outstrip / surpass / overtake',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'vượt qua, vượt mặt (rất đắt giá cho điểm giao nhau trên Line Graph)',
            example: 'In 2012, smartphone traffic overtook desktop traffic for the first time.',
          },
          {
            id: 'c-v26',
            term: 'top the list / rank highest / rank second',
            pos: 'Verb phrase',
            band: 'B7.0+',
            vi: 'đứng đầu danh sách / xếp cao nhất / xếp thứ hai',
            example: 'Norway topped the list with an average score of 8.4, followed closely by Sweden.',
          },
          {
            id: 'c-v27',
            term: 'respectively',
            pos: 'Adverb',
            band: 'B7.0+',
            vi: 'lần lượt là (gộp 2–3 số liệu gọn trong 1 câu)',
            example: 'France and Germany recorded figures of 28% and 24%, respectively.',
          },
        ],
      },
    ],
    templates: [
      {
        id: 'c-t1',
        part: 'Introduction',
        label: 'Paraphrase biểu đồ có thời gian',
        band: 'B7.0',
        formula:
          'The [chart type] illustrates how [subject] changed in [place] over a [X]-year period from [year 1] to [year 2].',
        vi: 'Biểu đồ minh họa cách [đối tượng] thay đổi tại [địa điểm] trong giai đoạn [X] năm từ [năm 1] đến [năm 2].',
        sample:
          'The line graph illustrates how electricity consumption changed in four European nations over a 20-year period from 2000 to 2020.',
      },
      {
        id: 'c-t2',
        part: 'Introduction',
        label: 'Paraphrase biểu đồ không có thời gian (so sánh)',
        band: 'B7.0',
        formula:
          'The [bar chart/table] compares [X categories] in terms of [measurement/metric] in [year/place].',
        vi: 'Biểu đồ so sánh [X nhóm] xét về [chỉ số đo lường] vào [năm/nơi].',
        sample:
          'The bar chart compares five age groups in terms of their weekly participation in leisure activities in 2022.',
      },
      {
        id: 'c-t3',
        part: 'Overview',
        label: 'Overview biểu đồ xu hướng (ngược chiều + dẫn đầu)',
        band: 'B7.5+',
        formula:
          'Overall, while [A] and [B] experienced an upward trend over the period, the opposite was true for [C]. Additionally, [A] consistently recorded the highest figures throughout.',
        vi: 'Nhìn chung, trong khi A và B có xu hướng tăng trong suốt giai đoạn thì điều ngược lại đúng với C. Ngoài ra, A luôn giữ mức cao nhất.',
        sample:
          'Overall, while solar and wind energy experienced an upward trend over the period, the opposite was true for coal. Additionally, natural gas consistently recorded the highest figures throughout.',
      },
      {
        id: 'c-t4',
        part: 'Overview',
        label: 'Overview biểu đồ không có thời gian (Pie / Bar tĩnh)',
        band: 'B7.5+',
        formula:
          'Overall, it is clear that [Category X] accounted for the largest share, whereas [Category Y] represented the smallest proportion. Furthermore, [Group 1] generally outstripped [Group 2] across most categories.',
        vi: 'Nhìn chung, rõ ràng X chiếm tỷ trọng lớn nhất trong khi Y thấp nhất. Hơn nữa, Nhóm 1 nhìn chung vượt trội hơn Nhóm 2 ở hầu hết hạng mục.',
        sample:
          'Overall, it is clear that housing accounted for the largest share of spending, whereas entertainment represented the smallest proportion. Furthermore, urban residents generally outstripped rural ones across most categories.',
      },
      {
        id: 'c-t5',
        part: 'Body 1',
        label: 'Cấu trúc Danh từ hóa (Time + witnessed + Adj + N)',
        band: 'B8.0+',
        formula:
          'The period from [year 1] to [year 2] witnessed a [adj] [rise/decline] of [delta] in [subject], from [X] to [Y].',
        vi: 'Giai đoạn từ [năm 1] đến [năm 2] chứng kiến một mức tăng/giảm [mức độ] là [chênh lệch] ở [đối tượng], từ X đến Y.',
        sample:
          'The period from 2005 to 2015 witnessed a substantial rise of 30% in university enrolment, from 25% to 55%.',
        tip: 'Rất đắt giá để tránh lặp chủ ngữ "The percentage of...".',
      },
      {
        id: 'c-t6',
        part: 'Body 1',
        label: 'Chuỗi 2 giai đoạn dùng "before + V-ing"',
        band: 'B7.5+',
        formula:
          'Starting at [X] in [year 1], the figure for [A] [verb + adv] to [Y] in [year 2], before [V-ing] to [Z] by the end of the period.',
        vi: 'Bắt đầu ở mức X vào năm 1, số liệu của A tăng/giảm đến Y vào năm 2, trước khi tiếp tục biến đổi đến Z vào cuối giai đoạn.',
        sample:
          'Starting at 18% in 1990, the figure for public transport rose moderately to 32% in 2005, before levelling off at roughly 30% by the end of the period.',
      },
      {
        id: 'c-t7',
        part: 'Body 2',
        label: 'So sánh gấp nhiều lần + "that of"',
        band: 'B8.0+',
        formula:
          'In [year], [Subject A] stood at [X], which was [nearly twice / three times] as high as that of [Subject B], at only [Y].',
        vi: 'Vào [năm], A đứng ở mức X, cao gấp gần đôi / gấp ba so với B vốn chỉ ở mức Y.',
        sample:
          'In 2020, oil consumption in the US stood at 19 million barrels per day, which was nearly three times as high as that of Japan, at only 6.5 million.',
      },
      {
        id: 'c-t8',
        part: 'So sánh & Nối ý',
        label: 'Gộp xếp hạng dùng "followed closely by / lagging behind"',
        band: 'B7.5+',
        formula:
          '[A] topped the list at [X%], followed closely by [B] at [Y%], while [C] lagged far behind with a mere [Z%].',
        vi: 'A đứng đầu danh sách với X%, theo sát sau đó là B với Y%, trong khi C tụt lại rất xa với chỉ Z%.',
        sample:
          'Transport topped the list at 38%, followed closely by industry at 34%, while agriculture lagged far behind with a mere 9%.',
      },
      {
        id: 'c-t9',
        part: 'Body 2',
        label: 'Mô tả số liệu Dự đoán Tương lai (Future Projections)',
        band: 'B7.5+',
        formula:
          'Looking ahead to [future year], [subject] is projected / forecast to [verb] to [X], whereas [subject B] is expected to [verb].',
        vi: 'Hướng tới [năm tương lai], [đối tượng] được dự báo sẽ [tăng/giảm] tới X, trong khi B được dự kiến sẽ...',
        sample:
          'Looking ahead to 2040, renewable energy is projected to surge to 65%, whereas coal usage is expected to shrink to under 5%.',
      },
    ],
    grammarRules: [
      {
        id: 'c-g1',
        title: 'Bảng vàng Giới từ Số liệu (Dễ sai nhất Task 1)',
        badge: 'Cực quan trọng',
        summary: 'Sai 1 giới từ làm sai hoàn toàn ý nghĩa con số của biểu đồ.',
        rows: [
          {
            left: 'rise / fall FROM [A] TO [B]',
            right: 'Tăng/giảm TỪ mức A ĐẾN mức B',
            example: 'Sales increased from 20% to 50%.',
          },
          {
            left: 'rise / fall BY [X] (sau Động từ)',
            right: 'Tăng/giảm THÊM một khoảng chênh lệch X (50 − 20 = 30)',
            example: 'Sales increased by 30 percentage points.',
          },
          {
            left: 'a rise / fall OF [X] (sau Danh từ)',
            right: 'Một mức tăng/giảm là X (dùng OF sau danh từ, KHÔNG dùng BY)',
            example: 'There was a rise of 30% in sales.',
          },
          {
            left: 'stand AT / peak AT / remain stable AT [X]',
            right: 'Đứng tại / đạt đỉnh tại / ổn định tại mốc X',
            example: 'Inflation peaked at 9.1% in 2022.',
          },
          {
            left: 'with [X] / at [X]',
            right: 'Đưa số liệu phụ vào cuối mệnh đề cho tự nhiên',
            example: 'Food took the largest share, at 42%.',
          },
        ],
        warning: 'Nhớ nhanh: Verb + BY (mức chênh) ≠ Noun + OF (mức chênh). Ví dụ: "increased BY 10%" ↔ "an increase OF 10%".',
      },
      {
        id: 'c-g2',
        title: '5 Công thức Biến đổi Câu Xu hướng (Ăn điểm GRA Band 8.0)',
        badge: 'Đa dạng cấu trúc',
        summary: 'Cùng 1 dữ liệu (Doanh số tăng mạnh năm 2010–2020), bạn có thể viết theo 5 cách khác nhau:',
        rows: [
          {
            left: '1. S + V + Adv',
            right: 'Sales increased dramatically from 2010 to 2020.',
          },
          {
            left: '2. There + be + a/an + Adj + N + in + S',
            right: 'There was a dramatic increase in sales from 2010 to 2020.',
          },
          {
            left: '3. S + saw / experienced / witnessed + a/an + Adj + N',
            right: 'Sales experienced a dramatic increase between 2010 and 2020.',
          },
          {
            left: '4. Time + saw / witnessed + a/an + Adj + N + in + S',
            right: 'The decade from 2010 to 2020 witnessed a dramatic increase in sales.',
          },
          {
            left: '5. A/An + Adj + N + was seen/recorded in + S',
            right: 'A dramatic increase was recorded in sales between 2010 and 2020.',
          },
        ],
      },
      {
        id: 'c-g3',
        title: 'Quy đổi Phần trăm (%) ↔ Phân số (Fractions)',
        badge: 'Tránh lặp "%"',
        summary: 'Dùng phân số xen kẽ với phần trăm giúp Pie Chart & Table tự nhiên hơn hẳn:',
        rows: [
          { left: '80% / 75% / 67%', right: 'four-fifths / three-quarters / two-thirds' },
          { left: '50% / 33% / 25%', right: 'half / a third (one-third) / a quarter' },
          { left: '20% / 10% / 5%', right: 'a fifth / one in ten / a tiny fraction (one in twenty)' },
          { left: '77% · 48% · 24%', right: 'just over three-quarters · nearly half · just under a quarter' },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. MIXED CHART (MULTIPLE CHARTS / GRAPHS)
  // =========================================================================
  {
    id: 'mixed',
    name: 'Biểu đồ kết hợp (Mixed Chart)',
    shortName: 'Mixed Chart',
    subtitle: '2 biểu đồ cùng lúc (Line + Table, Bar + Pie, 2 Charts có liên hệ)',
    accentColor: 'indigo',
    blueprint: {
      summary:
        'Thực chất là ghép 2 biểu đồ đơn có cùng chủ đề. Bí quyết đạt Band 7.5+ là KHÔNG tham kể hết mọi con số: chọn lọc 3–4 con số đắt nhất mỗi biểu đồ và tạo mạch liên kết giữa 2 biểu đồ.',
      wordTarget: '170 – 200 từ (tránh viết lan man >230 từ)',
      timeBudget: '20 phút (4p chọn lọc số liệu · 13p viết · 3p soát lỗi)',
      tenseRule:
        'Kiểm tra kỹ mốc thời gian của TỪNG biểu đồ! Rất nhiều đề Mixed Chart có Biểu đồ 1 ở Quá khứ nhưng Biểu đồ 2 ở Hiện tại hoặc Tương lai.',
      paragraphs: [
        {
          part: 'Introduction',
          goal: 'Gộp mô tả cả 2 biểu đồ trong 1 câu phức (dùng while / whereas)',
          detail:
            'Đổi động từ cho từng biểu đồ để không lặp (VD: The line graph illustrates..., whereas the pie chart breaks down...).',
        },
        {
          part: 'Overview',
          goal: '2 câu: Ý chính nhất của Biểu đồ 1 + Ý chính nhất của Biểu đồ 2',
          detail:
            'Tuyệt đối KHÔNG bỏ sót tổng quan của 1 trong 2 biểu đồ. Nếu 2 biểu đồ có mối liên hệ rõ (VD: tổng lượng tăng + nguyên nhân chính chiếm đa số), hãy nối bằng "while / moreover".',
        },
        {
          part: 'Body 1',
          goal: 'Phân tích trọn vẹn Biểu đồ 1 (chọn mốc đầu, đỉnh/đáy, mốc cuối)',
          detail:
            'Mở đầu rõ ràng ("According to the first chart / Looking at the line graph,") để giám khảo thấy mạch bố cục sạch sẽ.',
        },
        {
          part: 'Body 2',
          goal: 'Phân tích Biểu đồ 2 + tạo câu nối tương quan với Biểu đồ 1 (nếu có)',
          detail:
            'Mở đầu bằng cụm chuyển đoạn ("Turning to the pie chart / Regarding the table,"). Nhấn mạnh nhóm lớn nhất, nhỏ nhất và sự chênh lệch nổi bật.',
        },
      ],
      pitfalls: [
        'Bỏ quên 1 biểu đồ trong phần Overview (chỉ tổng kết biểu đồ 1 mà quên biểu đồ 2 → kẹt Band 5–6 TA).',
        'Viết quá dài vì cố nhồi nhét từng số liệu nhỏ của cả 2 biểu đồ dẫn đến hết giờ.',
        'Dùng sai thì khi Biểu đồ 1 là chuỗi năm quá khứ còn Biểu đồ 2 là bảng không có năm hoặc năm cụ thể khác.',
        'Tự suy diễn nguyên nhân bên ngoài không có trong biểu đồ (chỉ được nêu sự tương quan hiển thị từ dữ liệu).',
      ],
    },
    vocabGroups: [
      {
        id: 'mixed-link',
        title: '1. Từ nối gộp 2 Biểu đồ (Intro & Overview)',
        subtitle: 'Giúp câu mở bài và tổng quan súc tích, không bị rời rạc',
        items: [
          {
            id: 'm-v1',
            term: 'while / whereas',
            pos: 'Conjunction',
            band: 'B7.0+',
            vi: 'trong khi (nối 2 mệnh đề mô tả 2 biểu đồ ngay trong 1 câu)',
            example: 'The bar chart illustrates total visitor numbers, whereas the table breaks down their spending.',
          },
          {
            id: 'm-v2',
            term: 'provide a breakdown of / break down',
            pos: 'Verb phrase',
            band: 'B7.5+',
            vi: 'phân tách chi tiết cơ cấu của... (rất hợp cho Pie Chart / Table đi kèm)',
            example: 'The pie chart provides a breakdown of the main reasons for international travel.',
          },
          {
            id: 'm-v3',
            term: 'collectively / taken together',
            pos: 'Adverb',
            band: 'B8.0+',
            vi: 'nhìn tổng thể cả hai biểu đồ',
            example: 'Taken together, the two charts reveal rapid growth driven primarily by urban demand.',
          },
          {
            id: 'm-v4',
            term: 'detail / outline / present data on',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'trình bày chi tiết / phác họa / cung cấp dữ liệu về (tránh lặp "illustrate")',
            example: 'The line graph tracks rainfall levels, while the table details average monthly temperatures.',
          },
        ],
      },
      {
        id: 'mixed-transition',
        title: '2. Cụm Chuyển đoạn giữa Body 1 và Body 2',
        subtitle: 'Báo hiệu rõ ràng cho giám khảo khi chuyển từ biểu đồ 1 sang biểu đồ 2',
        items: [
          {
            id: 'm-v5',
            term: 'Looking first at the [line graph / bar chart],',
            pos: 'Signpost',
            band: 'B7.0+',
            vi: 'Nhìn trước tiên vào [biểu đồ 1],',
            example: 'Looking first at the line graph, overseas visits rose steadily from 12 million to 30 million.',
          },
          {
            id: 'm-v6',
            term: 'Turning to the [pie chart / table],',
            pos: 'Signpost',
            band: 'B7.0+',
            vi: 'Chuyển sang [biểu đồ 2],',
            example: 'Turning to the pie chart, leisure trips accounted for more than half of all visits.',
          },
          {
            id: 'm-v7',
            term: 'With respect to / Regarding the second chart,',
            pos: 'Signpost',
            band: 'B7.0+',
            vi: 'Xét về biểu đồ thứ hai,',
            example: 'With respect to the second chart, accommodation represented the single largest expense.',
          },
          {
            id: 'm-v8',
            term: 'As for the breakdown by [category],',
            pos: 'Signpost',
            band: 'B7.5+',
            vi: 'Còn về phân bổ theo [hạng mục],',
            example: 'As for the breakdown by age group, young adults aged 18–24 constituted the majority.',
          },
        ],
      },
      {
        id: 'mixed-correlate',
        title: '3. Từ vựng Nối Tương quan & Nhấn mạnh Trọng tâm',
        subtitle: 'Tạo liên kết chặt chẽ giữa dữ liệu 2 biểu đồ mà không suy diễn chủ quan',
        items: [
          {
            id: 'm-v9',
            term: 'correspond to / align with / mirror',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'tương ứng với / phù hợp với / phản ánh cùng xu hướng với',
            example: 'This sharp increase in attendance mirrors the higher satisfaction ratings shown in the table.',
          },
          {
            id: 'm-v10',
            term: 'dominate / represent the lion’s share of',
            pos: 'Verb phrase',
            band: 'B8.0+',
            vi: 'áp đảo / chiếm phần lớn nhất trong',
            example: 'Full-time employment dominated the pie chart, making up 68% of the total.',
          },
          {
            id: 'm-v11',
            term: 'by a wide margin / by a narrow margin',
            pos: 'Phrase',
            band: 'B7.5+',
            vi: 'với khoảng cách rất lớn / với khoảng cách sít sao',
            example: 'Country A led both metrics by a wide margin.',
          },
          {
            id: 'm-v12',
            term: 'in stark contrast to',
            pos: 'Phrase',
            band: 'B7.5+',
            vi: 'trái ngược hoàn toàn với',
            example: 'In stark contrast to the upward trend in revenue, customer complaints fell to a 5-year low.',
          },
        ],
      },
    ],
    templates: [
      {
        id: 'm-t1',
        part: 'Introduction',
        label: 'Mở bài gộp 2 biểu đồ khác loại',
        band: 'B7.5+',
        formula:
          'The [chart 1] illustrates [topic 1] from [year 1] to [year 2], whereas the [chart 2] provides a breakdown of [topic 2] in [year/place].',
        vi: '[Biểu đồ 1] minh họa [chủ đề 1] từ năm 1 đến năm 2, trong khi [Biểu đồ 2] phân tách chi tiết [chủ đề 2] vào [năm/nơi].',
        sample:
          'The line graph illustrates changes in UK tourist numbers from 1995 to 2015, whereas the pie chart provides a breakdown of the main reasons for travelling in 2015.',
      },
      {
        id: 'm-t2',
        part: 'Overview',
        label: 'Overview 2 câu (Xu hướng Chart 1 + Tỷ trọng lớn nhất Chart 2)',
        band: 'B7.5+',
        formula:
          'Overall, [subject 1] followed a clear [upward/downward] trend over the given period. Meanwhile, the [chart 2] shows that [Category X] accounted for the largest proportion, while [Category Y] represented the smallest share.',
        vi: 'Nhìn chung, [chủ thể 1] có xu hướng tăng/giảm rõ rệt. Trong khi đó, [biểu đồ 2] cho thấy X chiếm tỷ trọng lớn nhất còn Y nhỏ nhất.',
        sample:
          'Overall, total electricity demand followed a clear upward trend over the given period. Meanwhile, the pie chart shows that industrial use accounted for the largest proportion, while agriculture represented the smallest share.',
      },
      {
        id: 'm-t3',
        part: 'Overview',
        label: 'Overview gộp gọn 1 câu phức (khi 2 biểu đồ cùng dẫn đầu 1 đối tượng)',
        band: 'B8.0+',
        formula:
          'Overall, it is evident that [trend in chart 1], with [Category X] consistently dominating both [metric 1] and [metric 2].',
        vi: 'Nhìn chung, rõ ràng là [xu hướng biểu đồ 1], với [Nhóm X] liên tục dẫn đầu ở cả hai chỉ số.',
        sample:
          'Overall, it is evident that global coffee exports rose substantially over the decade, with Brazil consistently dominating both production volume and export revenue.',
      },
      {
        id: 'm-t4',
        part: 'Body 1',
        label: 'Mở đoạn Body 1 (Xử lý biểu đồ xu hướng)',
        band: 'B7.0',
        formula:
          'Looking first at the [chart 1], the figure for [A] began at [X] in [year 1] before [climbing/falling] to [Y] in [year 2].',
        vi: 'Nhìn trước tiên vào [biểu đồ 1], số liệu của A khởi đầu ở mức X vào năm 1 trước khi tăng/giảm tới Y vào năm 2.',
        sample:
          'Looking first at the bar chart, the number of postgraduate students began at 120,000 in 2005 before climbing steadily to 215,000 in 2015.',
      },
      {
        id: 'm-t5',
        part: 'Body 2',
        label: 'Chuyển đoạn Body 2 (Xử lý biểu đồ cơ cấu / bảng số liệu)',
        band: 'B7.5+',
        formula:
          'Turning to the [chart 2], [Category A] constituted the vast majority of [topic] at [X%], roughly [twice/three times] the figure for [Category B] ([Y%]).',
        vi: 'Chuyển sang [biểu đồ 2], A chiếm đại đa số với X%, gấp khoảng [2/3] lần số liệu của B (Y%).',
        sample:
          'Turning to the pie chart, business and engineering constituted the vast majority of enrolments at 54%, roughly three times the figure for humanities (18%).',
      },
      {
        id: 'm-t6',
        part: 'So sánh & Nối ý',
        label: 'Câu nối tương quan giữa Biểu đồ 1 và Biểu đồ 2',
        band: 'B8.0+',
        formula:
          'This [upward trend / leading position] in [chart 1] closely corresponds to the data in the [chart 2], where [highlight from chart 2].',
        vi: 'Xu hướng tăng / vị trí dẫn đầu này ở biểu đồ 1 tương ứng chặt chẽ với dữ liệu ở biểu đồ 2, nơi mà...',
        sample:
          'This leading position in total output closely corresponds to the data in the table, where the same region recorded the highest investment per capita at $4,200.',
      },
    ],
    grammarRules: [
      {
        id: 'm-g1',
        title: 'Chiến thuật Chọn lọc Số liệu (Quy tắc 3–4 điểm vàng / biểu đồ)',
        badge: 'Quản lý 20 phút',
        summary: 'Đừng bao giờ cố báo cáo 100% số liệu của cả 2 biểu đồ. Hãy chỉ chọn:',
        rows: [
          {
            left: 'Biểu đồ có thời gian (Line/Bar)',
            right: 'Mốc bắt đầu · Đỉnh / Đáy hoặc điểm giao nhau · Mốc kết thúc.',
          },
          {
            left: 'Biểu đồ cơ cấu (Pie/Table)',
            right: 'Hạng mục lớn nhất · Hạng mục lớn nhì · Hạng mục nhỏ nhất · Nhóm còn lại gộp chung ("The remaining X% was split between...").',
          },
          {
            left: 'Tỷ lệ độ dài lý tưởng',
            right: 'Intro (~25 từ) · Overview (~40 từ) · Body 1 (~60 từ) · Body 2 (~60 từ) = ~185 từ.',
          },
        ],
      },
      {
        id: 'm-g2',
        title: 'Bẫy Chia thì trong Mixed Chart (Cực hay mất điểm)',
        badge: 'Ngữ pháp',
        summary: 'Hai biểu đồ trong cùng 1 đề thường có mốc thời gian khác nhau:',
        rows: [
          {
            left: 'Chart 1: 1990–2010 · Chart 2: 2010',
            right: 'Cả hai dùng Quá khứ đơn (Past Simple).',
          },
          {
            left: 'Chart 1: 2000–2020 · Chart 2: Không ghi năm',
            right: 'Body 1 dùng Quá khứ đơn · Body 2 dùng Hiện tại đơn (Present Simple).',
          },
          {
            left: 'Chart 1: 2010–2030 · Chart 2: 2030',
            right: 'Giai đoạn quá khứ dùng Past Simple · Mốc 2030 dùng "is projected / forecast to + V".',
          },
        ],
        warning: 'Luôn gạch chân năm trên TIÊU ĐỀ của cả 2 biểu đồ trước khi đặt bút viết.',
      },
    ],
  },

  // =========================================================================
  // 3. MAP (BẢN ĐỒ)
  // =========================================================================
  {
    id: 'map',
    name: 'Bản đồ (Map)',
    shortName: 'Map',
    subtitle: 'Bản đồ biến đổi qua thời gian (Quá khứ · Hiện tại · Kế hoạch tương lai)',
    accentColor: 'amber',
    blueprint: {
      summary:
        'Dạng Map không có số liệu tăng/giảm mà kiểm tra 3 thứ: (1) Từ vựng biến đổi kiến trúc/đô thị, (2) Phương hướng & Giới từ vị trí chính xác, và (3) Thể Bị động chia đúng mốc thời gian.',
      wordTarget: '160 – 190 từ',
      timeBudget: '20 phút (3p khoanh vùng thay đổi · 14p viết · 3p kiểm tra giới từ/thì)',
      tenseRule:
        'Past–Past → Past Simple Passive (was demolished) · Past–Present → Present Perfect Passive (has been replaced) · Present–Future → is planned/scheduled to be + V3.',
      paragraphs: [
        {
          part: 'Introduction',
          goal: '1 câu paraphrase 2 bản đồ',
          detail:
            'Dùng "illustrate the layout of [place] and how it changed / is planned to change between [year 1] and [year 2]".',
        },
        {
          part: 'Overview',
          goal: '2 câu khái quát sự lột xác lớn nhất (KHÔNG kể lẻ từng tòa nhà nhỏ)',
          detail:
            'Nhận diện bức tranh tổng thể: đô thị hóa (urbanization), hiện đại hóa cơ sở vật chất, thương mại hóa, mất mảng xanh/đất nông nghiệp để nhường chỗ cho nhà ở & giao thông.',
        },
        {
          part: 'Body 1',
          goal: 'Chia theo VÙNG KHÔNG GIAN (VD: phía Bắc / phía Tây / khu trung tâm)',
          detail:
            'Mô tả mạch lạc từ Bắc xuống Nam hoặc từ trái sang phải; luôn gắn địa điểm làm mốc (landmark) để người đọc hình dung được bản đồ.',
        },
        {
          part: 'Body 2',
          goal: 'Mô tả nửa bản đồ còn lại + những công trình GIỮ NGUYÊN',
          detail:
            'Luôn nhắc tối thiểu 1–2 yếu tố không đổi (remained intact / untouched) để bài mô tả toàn diện.',
        },
      ],
      pitfalls: [
        'Nhầm giữa "IN the north of the town" (bên trong thị trấn) và "TO the north of the town" (bên ngoài thị trấn).',
        'Dùng sai thì cho Map "Quá khứ → Hiện tại" (phải dùng Present Perfect Passive: "has been converted", không chỉ Past Simple).',
        'Viết theo kiểu mô tả hết Map 1 ở Body 1 rồi mới tả Map 2 ở Body 2 → rất khó theo dõi sự thay đổi trực tiếp. Chia theo khu vực (Bắc/Nam hoặc Đông/Tây) dễ ăn Band 7.5+ hơn nhiều!',
        'Dùng câu chủ động sai ngữ nghĩa như "The school demolished" (phải là "was demolished").',
      ],
    },
    vocabGroups: [
      {
        id: 'map-add',
        title: '1. Xây mới / Xuất hiện thêm (Additions)',
        subtitle: 'Dùng cho công trình, đường xá, cơ sở vật chất mới mọc lên',
        items: [
          {
            id: 'mp-v1',
            term: 'construct / build / erect',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'xây dựng, dựng lên (tòa nhà, cầu, khu phức hợp)',
            example: 'A new multi-storey car park was erected to the east of the main entrance.',
            note: 'Thường dùng dạng bị động: was constructed / has been erected.',
          },
          {
            id: 'mp-v2',
            term: 'establish / set up / introduce',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'thành lập, thiết lập, đưa vào (công viên, khu công nghiệp, tuyến xe buýt)',
            example: 'A pedestrian zone has been introduced in the town centre.',
          },
          {
            id: 'mp-v3',
            term: 'spring up',
            pos: 'Phrasal verb',
            band: 'B8.0+',
            vi: 'mọc lên nhanh chóng (chủ động — dùng cho nhà cửa, quán xá, cửa hàng)',
            example: 'Numerous residential blocks sprang up along the newly paved road.',
            note: 'Nội động từ — KHÔNG chia bị động!',
          },
        ],
      },
      {
        id: 'map-remove',
        title: '2. Phá bỏ / Dọn dẹp / Nhường chỗ (Demolition)',
        subtitle: 'Cực kỳ hay đi kèm cụm "to make way for"',
        items: [
          {
            id: 'mp-v4',
            term: 'demolish / knock down / tear down / pull down',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'phá bỏ, san bằng (tòa nhà, nhà máy, công trình xây dựng)',
            example: 'The old warehouse was demolished to make way for a shopping mall.',
            note: 'Chỉ dùng cho công trình kiến trúc, KHÔNG dùng cho cây cối/rừng.',
          },
          {
            id: 'mp-v5',
            term: 'cut down / chop down / clear',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'chặt hạ, phát quang (cây cối, khu rừng, đất nông nghiệp)',
            example: 'The woodland in the north-west was cleared to create a golf course.',
          },
          {
            id: 'mp-v6',
            term: 'make way for / give way to',
            pos: 'Phrase',
            band: 'B7.5+',
            vi: 'nhường chỗ cho (cụm vàng ăn điểm trong mọi bài Map)',
            example: 'Several rows of terraced houses gave way to a modern apartment complex.',
            note: '"was demolished to make way for B" vs "A gave way to B".',
          },
        ],
      },
      {
        id: 'map-change',
        title: '3. Mở rộng, Nâng cấp & Chuyển đổi (Modification)',
        subtitle: 'Diễn đạt sự thay đổi kích thước, công năng hoặc vị trí',
        items: [
          {
            id: 'mp-v7',
            term: 'expand / enlarge / extend',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'mở rộng diện tích / kéo dài (đường, tuyến tàu, tòa nhà)',
            example: 'The railway line was extended further east to connect with the airport.',
            note: 'Extend dùng cho chiều dài (đường, ray); expand/enlarge cho diện tích.',
          },
          {
            id: 'mp-v8',
            term: 'widen / pedestrianize',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'mở rộng bề ngang đường / chuyển thành phố đi bộ',
            example: 'The main street running through the town was pedestrianized.',
          },
          {
            id: 'mp-v9',
            term: 'convert into / transform into / redevelop into',
            pos: 'Verb phrase',
            band: 'B7.5+',
            vi: 'chuyển đổi công năng thành / cải tạo thành',
            example: 'The disused factory has been converted into a contemporary art museum.',
          },
          {
            id: 'mp-v10',
            term: 'replace A with B / relocate to',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'thay thế A bằng B / di dời đến vị trí mới',
            example: 'The library was relocated to the southern wing of the campus.',
          },
          {
            id: 'mp-v11',
            term: 'modernize / upgrade / renovate',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'hiện đại hóa / nâng cấp / trùng tu',
            example: 'The harbour underwent significant modernization to accommodate larger ferries.',
          },
        ],
      },
      {
        id: 'map-unchanged',
        title: '4. Giữ nguyên hiện trạng (No Change)',
        subtitle: 'Giúp bài viết cân bằng, không bỏ sót các mốc giữ nguyên',
        items: [
          {
            id: 'mp-v12',
            term: 'remain unchanged / untouched / intact',
            pos: 'Phrase',
            band: 'B7.5+',
            vi: 'vẫn giữ nguyên, không bị tác động, còn nguyên vẹn',
            example: 'The historic lighthouse on the eastern cliff remained completely intact.',
          },
          {
            id: 'mp-v13',
            term: 'retain its original location / still stand',
            pos: 'Phrase',
            band: 'B7.5+',
            vi: 'giữ nguyên vị trí ban đầu / vẫn tọa lạc ở đó',
            example: 'The central fountain retained its original location despite the surrounding changes.',
          },
        ],
      },
      {
        id: 'map-direction',
        title: '5. Phương hướng & Giới từ Vị trí (Spatial Language)',
        subtitle: 'Mô tả chính xác tọa độ như đang chỉ tay trên bản đồ',
        items: [
          {
            id: 'mp-v14',
            term: 'in the north/south/east/west of | in the north-west corner',
            pos: 'Preposition',
            band: 'B7.0+',
            vi: 'ở phía Bắc/Nam/Đông/Tây (BÊN TRONG khuôn viên) / ở góc Tây Bắc',
            example: 'A large sports complex was built in the north-west corner of the park.',
          },
          {
            id: 'mp-v15',
            term: 'to the north/south/east/west of',
            pos: 'Preposition',
            band: 'B7.0+',
            vi: 'ở phía Bắc/Nam/Đông/Tây CỦA một vật mốc khác (BÊN NGOÀI vật mốc)',
            example: 'To the south of the river lies a newly constructed housing estate.',
          },
          {
            id: 'mp-v16',
            term: 'adjacent to / opposite / across from',
            pos: 'Preposition',
            band: 'B7.5+',
            vi: 'nằm sát cạnh / đối diện (qua đường, qua sông)',
            example: 'A café was added adjacent to the reception desk, opposite the gift shop.',
          },
          {
            id: 'mp-v17',
            term: 'run through / stretch from A to B / at the intersection of',
            pos: 'Verb / Phrase',
            band: 'B7.5+',
            vi: 'chạy xuyên qua (sông, đường) / trải dài từ A đến B / tại ngã tư của',
            example: 'A roundabout was constructed at the intersection of the main road and Station Lane.',
          },
        ],
      },
    ],
    templates: [
      {
        id: 'mp-t1',
        part: 'Introduction',
        label: 'Mở bài Map (Quá khứ → Quá khứ / Hiện tại)',
        band: 'B7.0',
        formula:
          'The two maps illustrate how [place] changed / has changed between [year 1] and [year 2 / the present day].',
        vi: 'Hai bản đồ minh họa cách [địa điểm] đã thay đổi giữa [năm 1] và [năm 2 / hiện nay].',
        sample:
          'The two maps illustrate how the coastal town of Stokeford changed between 1930 and 2010.',
      },
      {
        id: 'mp-t2',
        part: 'Introduction',
        label: 'Mở bài Map có Kế hoạch Tương lai',
        band: 'B7.5+',
        formula:
          'The diagrams compare the current layout of [place] with the proposed redevelopment plan for [future year].',
        vi: 'Các sơ đồ so sánh bố cục hiện tại của [địa điểm] với kế hoạch tái phát triển dự kiến cho [năm tương lai].',
        sample:
          'The diagrams compare the current layout of an art gallery with the proposed redevelopment plan for 2030.',
      },
      {
        id: 'mp-t3',
        part: 'Overview',
        label: 'Overview Map (Đô thị hóa & Mất mảng xanh)',
        band: 'B8.0+',
        formula:
          'Overall, [place] underwent a dramatic transformation from a [rural/quiet] area into a [modern/commercialized] hub, characterized by the loss of [green space/farmland] to accommodate [housing/infrastructure].',
        vi: 'Nhìn chung, [địa điểm] đã trải qua cuộc lột xác mạnh mẽ từ khu vực [nông thôn] thành trung tâm [hiện đại], nổi bật bởi việc thu hẹp [mảng xanh] để phục vụ [nhà ở/hạ tầng].',
        sample:
          'Overall, the village underwent a dramatic transformation from a quiet agricultural settlement into a bustling residential suburb, characterized by the loss of farmland to accommodate new housing and roads.',
      },
      {
        id: 'mp-t4',
        part: 'Body 1',
        label: 'Phá bỏ A để nhường chỗ cho B',
        band: 'B7.5+',
        formula:
          'In the [direction] part of [place], [Old feature A], which used to sit [location], was demolished / cleared to make way for [New feature B].',
        vi: 'Ở phần phía [hướng] của [địa điểm], [A cũ] vốn từng nằm ở [vị trí] đã bị phá bỏ để nhường chỗ cho [B mới].',
        sample:
          'In the northern part of the town, the farmland, which used to sit along the riverbank, was cleared to make way for a sprawling housing estate.',
      },
      {
        id: 'mp-t5',
        part: 'Body 1',
        label: 'Đảo ngữ vị trí + Mệnh đề rút gọn (Band 8.0+)',
        band: 'B8.0+',
        formula:
          'To the [direction] of [landmark] lies / stands a newly built [Feature B], replacing the old [Feature A].',
        vi: 'Ở phía [hướng] của [mốc] là một [B] mới xây, thay thế cho [A] cũ.',
        sample:
          'To the west of the main road stands a newly built retirement home, replacing the old large house and its gardens.',
      },
      {
        id: 'mp-t6',
        part: 'Body 2',
        label: 'Chuyển đổi công năng + Giữ nguyên yếu tố khác',
        band: 'B7.5+',
        formula:
          'Moving to the [southern/eastern] section, [Feature A] was converted into [Feature B], while [Feature C] remained completely unchanged.',
        vi: 'Di chuyển sang khu vực phía [Nam/Đông], A đã được chuyển đổi thành B, trong khi C vẫn giữ nguyên hoàn toàn.',
        sample:
          'Moving to the southern section, the old post office was converted into a café, while the primary school across the road remained completely unchanged.',
      },
      {
        id: 'mp-t7',
        part: 'Body 2',
        label: 'Mô tả kế hoạch tương lai (Future Map)',
        band: 'B7.5+',
        formula:
          'Under the proposed plan, [Feature A] is scheduled / set to be [relocated / expanded / replaced by B], whereas [Feature C] will be retained.',
        vi: 'Theo kế hoạch đề xuất, A dự kiến sẽ được [di dời / mở rộng / thay thế bằng B], trong khi C sẽ được giữ lại.',
        sample:
          'Under the proposed plan, the outdoor car park is scheduled to be replaced by a landscaped courtyard, whereas the main auditorium will be retained.',
      },
    ],
    grammarRules: [
      {
        id: 'mp-g1',
        title: 'Bảng Thì & Thể Bị động cho 3 dạng Mốc thời gian của Map',
        badge: 'Bắt buộc thuộc',
        summary: 'Chọn đúng thì ngay khi nhìn 2 mốc năm trên đề bài:',
        rows: [
          {
            left: 'Quá khứ → Quá khứ (VD: 1990 → 2010)',
            right: 'Past Simple Passive: was/were + V3',
            example: 'The factory was demolished and replaced with apartments.',
          },
          {
            left: 'Quá khứ → Hiện tại (VD: 2000 → Now)',
            right: 'Present Perfect Passive: has/have been + V3 (cho thay đổi) · Present Simple (cho vị trí hiện tại)',
            example: 'The old bridge has been widened to four lanes.',
          },
          {
            left: 'Hiện tại → Tương lai (VD: Now → 2030 / Plan)',
            right: 'is planned / projected / scheduled to be + V3 · will be + V3',
            example: 'A new metro station is scheduled to be built next to the mall.',
          },
        ],
      },
      {
        id: 'mp-g2',
        title: 'Phân biệt sống còn: IN vs TO vs ON the north of',
        badge: 'Lỗi 90% hay nhầm',
        summary: 'Khác 1 chữ giới từ là đổi hẳn vị trí trên bản đồ:',
        rows: [
          {
            left: 'IN the north of [X]',
            right: 'Nằm ở phía Bắc, BÊN TRONG lãnh thổ/khuôn viên X',
            example: 'The park is in the north of the city. (Công viên thuộc thành phố)',
          },
          {
            left: 'TO the north of [X]',
            right: 'Nằm ở phía Bắc, BÊN NGOÀI vật mốc X',
            example: 'A hotel was built to the north of the river. (Khách sạn nằm bên ngoài/phía trên con sông)',
          },
          {
            left: 'ON the north coast / bank of [X]',
            right: 'Nằm ngay sát bờ biển / bờ sông phía Bắc của X',
            example: 'A marina was added on the southern coast of the island.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. PROCESS (QUY TRÌNH)
  // =========================================================================
  {
    id: 'process',
    name: 'Quy trình (Process)',
    shortName: 'Process',
    subtitle: 'Quy trình Sản xuất (Linear / Man-made) & Vòng đời Tự nhiên (Circular / Natural)',
    accentColor: 'rose',
    blueprint: {
      summary:
        'Dạng Process không có số liệu so sánh. Điểm cao nằm ở: (1) Từ nối trình tự mượt mà, (2) Chọn đúng Thể Bị động (sản xuất) vs Chủ động (tự nhiên), và (3) Biết gộp 2–3 bước liên tiếp thành 1 câu phức.',
      wordTarget: '160 – 190 từ',
      timeBudget: '20 phút (3p đếm bước & chia đôi quy trình · 14p viết · 3p soát bị động)',
      tenseRule:
        'Luôn dùng Hiện tại đơn (Present Simple): Sản xuất / Nhân tạo → Bị động (is/are + V3) · Vòng đời tự nhiên → Chủ động (V-s/es).',
      paragraphs: [
        {
          part: 'Introduction',
          goal: '1 câu paraphrase đề bài',
          detail:
            'Dùng "illustrates the process of [V-ing] / how [product] is manufactured" hoặc "depicts the natural life cycle of [species]".',
        },
        {
          part: 'Overview',
          goal: '1–2 câu nêu: (1) Tổng số bước, (2) Loại tuyến tính hay vòng lặp, (3) Điểm bắt đầu & kết thúc',
          detail:
            'VD: "Overall, this linear process consists of eight main stages, beginning with [A] and culminating in [B]."',
        },
        {
          part: 'Body 1',
          goal: 'Nửa đầu quy trình (từ bước 1 đến bước chuyển giao giữa)',
          detail:
            'Chia đôi quy trình tại 1 mốc hợp lý (VD: hết giai đoạn sơ chế nguyên liệu → chuyển sang chế biến/đóng gói ở Body 2).',
        },
        {
          part: 'Body 2',
          goal: 'Nửa sau quy trình cho đến sản phẩm hoàn chỉnh / khép lại vòng lặp',
          detail:
            'Nếu là Circular Process, câu cuối bắt buộc phải chỉ ra vòng đời lặp lại ("and the cycle repeats itself").',
        },
      ],
      pitfalls: [
        'Bỏ sót 1 bước nhỏ trên sơ đồ (Task Achievement sẽ bị trừ nặng ngay lập tức!).',
        'Viết toàn câu đơn cụt ngủn "First, X is washed. Next, X is cut. Then, X is boiled." → kẹt Band 5.5–6.0 GRA.',
        'Chia bị động sai cho quy trình tự nhiên ("The eggs are hatched" ❌ → "The eggs hatch" ✅).',
        'Chép y nguyên từ đơn rời rạc trong hình mà không chuyển thành cụm động từ/danh từ hoàn chỉnh.',
      ],
    },
    vocabGroups: [
      {
        id: 'proc-seq',
        title: '1. Từ nối Trình tự (Sequencing & Cohesive Devices)',
        subtitle: 'Xương sống giúp bài Process trôi chảy, không bị lặp "Next / Then"',
        items: [
          {
            id: 'p-v1',
            term: 'Initially / To begin with / At the first stage',
            pos: 'Linker',
            band: 'B7.0+',
            vi: 'Ban đầu / Mở đầu / Ở công đoạn đầu tiên',
            example: 'Initially, clay is excavated from the ground using a large digger.',
          },
          {
            id: 'p-v2',
            term: 'Subsequently / Following this / Thereafter',
            pos: 'Linker',
            band: 'B7.5+',
            vi: 'Tiếp theo đó / Sau công đoạn này',
            example: 'Subsequently, the sorted bottles are transported to a recycling plant.',
          },
          {
            id: 'p-v3',
            term: 'Once + S + V / As soon as + S + V',
            pos: 'Conjunction',
            band: 'B7.5+',
            vi: 'Một khi mà / Ngay sau khi (nối 2 bước thành 1 câu phức cực hay)',
            example: 'Once the beans have been dried in the sun, they are packed into sacks.',
          },
          {
            id: 'p-v4',
            term: 'Simultaneously / Meanwhile / At the same time',
            pos: 'Linker',
            band: 'B7.5+',
            vi: 'Đồng thời / Trong lúc đó (khi sơ đồ tách thành 2 nhánh song song)',
            example: 'Meanwhile, the pulp is filtered to remove any remaining seeds.',
          },
          {
            id: 'p-v5',
            term: 'Prior to + V-ing / Before + V-ing',
            pos: 'Preposition',
            band: 'B7.5+',
            vi: 'Trước khi làm gì (giúp câu súc tích và học thuật)',
            example: 'The liquid is cooled prior to being poured into sterilized bottles.',
          },
          {
            id: 'p-v6',
            term: 'Ultimately / In the final stage / Culminating in',
            pos: 'Linker',
            band: 'B7.5+',
            vi: 'Cuối cùng / Ở công đoạn cuối / Khép lại bằng việc...',
            example: 'The process culminates in the distribution of finished goods to retail stores.',
          },
        ],
      },
      {
        id: 'proc-manmade',
        title: '2. Động từ Quy trình Sản xuất (Man-made / Industrial)',
        subtitle: 'Thường chia ở Hiện tại đơn Bị động (is/are + V3)',
        items: [
          {
            id: 'p-v7',
            term: 'extract / excavate / harvest',
            pos: 'Verb',
            band: 'B7.5+',
            vi: 'khai thác / đào xới / thu hoạch (nguyên liệu thô)',
            example: 'Ripe cacao pods are harvested by hand from the trees.',
          },
          {
            id: 'p-v8',
            term: 'sort / grade / crush / grind',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'phân loại / phân hạng / nghiền nát / xay mịn',
            example: 'The limestone and clay are crushed together into a fine powder.',
          },
          {
            id: 'p-v9',
            term: 'filter / strain / purify',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'lọc / lược bỏ tạp chất / tinh lọc',
            example: 'Raw water is passed through a sand filter to purify it.',
          },
          {
            id: 'p-v10',
            term: 'heat / melt / cool / ferment',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'đun nóng / nung chảy / làm nguội / lên men',
            example: 'The mixture is heated in a kiln at temperatures reaching 1,300°C.',
          },
          {
            id: 'p-v11',
            term: 'mold / shape / compress / assemble',
            pos: 'Verb',
            band: 'B7.5+',
            vi: 'đổ khuôn / tạo hình / ép nén / lắp ráp',
            example: 'The softened plastic is molded into bottles of uniform shape.',
          },
          {
            id: 'p-v12',
            term: 'package / seal / label / distribute',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'đóng gói / niêm phong / dán nhãn / phân phối',
            example: 'Finally, the sealed cartons are loaded onto lorries and distributed to supermarkets.',
          },
        ],
      },
      {
        id: 'proc-natural',
        title: '3. Động từ Quy trình Tự nhiên & Vòng đời (Natural / Life Cycle)',
        subtitle: 'Thường chia ở Hiện tại đơn CHỦ ĐỘNG (Active Voice)',
        items: [
          {
            id: 'p-v13',
            term: 'lay eggs / hatch into',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'đẻ trứng / nở thành (ấu trùng, cá con, nòng nọc...)',
            example: 'Adult salmon lay thousands of eggs among small stones, which hatch into fry after several months.',
            note: 'CHỦ ĐỘNG: "The eggs hatch", KHÔNG viết "are hatched".',
          },
          {
            id: 'p-v14',
            term: 'emerge from / shed its skin (molt)',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'chui ra khỏi (kén/trứng) / lột xác',
            example: 'After roughly two weeks, a fully formed butterfly emerges from the chrysalis.',
          },
          {
            id: 'p-v15',
            term: 'grow / develop into / mature into',
            pos: 'Verb',
            band: 'B7.0+',
            vi: 'lớn lên / phát triển thành / trưởng thành thành',
            example: 'Over the next four years, the young fish mature into adult salmon in the open sea.',
          },
          {
            id: 'p-v16',
            term: 'evaporate / condense / precipitate / decompose',
            pos: 'Verb',
            band: 'B8.0+',
            vi: 'bay hơi / ngưng tụ / tạo mưa (kết tủa) / phân hủy',
            example: 'Ocean water evaporates under the heat of the sun and condenses to form clouds.',
          },
          {
            id: 'p-v17',
            term: 'migrate to / repeat the cycle',
            pos: 'Verb phrase',
            band: 'B7.5+',
            vi: 'di cư tới / lặp lại chu kỳ',
            example: 'Adult fish migrate back upstream to spawn, and the life cycle begins anew.',
          },
        ],
      },
      {
        id: 'proc-connect',
        title: '4. Động từ Chuyển giao Thiết bị (Flow & Machinery)',
        subtitle: 'Miêu tả vật liệu đi qua băng chuyền, ống dẫn, máy móc',
        items: [
          {
            id: 'p-v18',
            term: 'be fed into / be pumped into / be transferred to',
            pos: 'Passive verb',
            band: 'B7.5+',
            vi: 'được đưa vào (máy) / được bơm vào / được chuyển sang',
            example: 'The shredded paper is fed into a pulping machine via a conveyor belt.',
          },
          {
            id: 'p-v19',
            term: 'pass through / undergo a process of',
            pos: 'Verb phrase',
            band: 'B7.5+',
            vi: 'đi xuyên qua / trải qua một quá trình...',
            example: 'The raw milk undergoes a process of pasteurization to eliminate bacteria.',
          },
        ],
      },
    ],
    templates: [
      {
        id: 'p-t1',
        part: 'Introduction',
        label: 'Mở bài Quy trình Sản xuất (Man-made)',
        band: 'B7.0',
        formula:
          'The diagram illustrates the various stages involved in manufacturing / producing [product] on a commercial scale.',
        vi: 'Sơ đồ minh họa các công đoạn khác nhau liên quan đến việc sản xuất [sản phẩm] ở quy mô thương mại.',
        sample:
          'The diagram illustrates the various stages involved in manufacturing carbonated beverages on a commercial scale.',
      },
      {
        id: 'p-t2',
        part: 'Introduction',
        label: 'Mở bài Vòng đời Tự nhiên (Natural Cycle)',
        band: 'B7.0',
        formula:
          'The diagram depicts the natural life cycle of [species/phenomenon], from [initial stage] to [final stage].',
        vi: 'Sơ đồ mô tả vòng đời tự nhiên của [loài/hiện tượng], từ [giai đoạn đầu] đến [giai đoạn cuối].',
        sample:
          'The diagram depicts the natural life cycle of the salmon, from tiny eggs laid in upper rivers to mature ocean fish.',
      },
      {
        id: 'p-t3',
        part: 'Overview',
        label: 'Overview Quy trình Tuyến tính (Linear Process)',
        band: 'B7.5+',
        formula:
          'Overall, this linear process consists of [number] main stages, commencing with [V-ing / Noun 1] and culminating in [V-ing / Noun 2].',
        vi: 'Nhìn chung, quy trình tuyến tính này gồm [số] công đoạn chính, bắt đầu bằng [A] và khép lại bằng [B].',
        sample:
          'Overall, this linear process consists of seven main stages, commencing with the excavation of raw clay and culminating in the delivery of finished bricks.',
      },
      {
        id: 'p-t4',
        part: 'Overview',
        label: 'Overview Quy trình Vòng lặp (Circular Process)',
        band: 'B7.5+',
        formula:
          'Overall, the cycle comprises [number] distinct phases taking place over [duration], during which [subject] transforms from [A] into [B] before repeating the cycle.',
        vi: 'Nhìn chung, chu trình gồm [số] giai đoạn rõ rệt diễn ra trong [thời lượng], trong đó [chủ thể] biến đổi từ A sang B trước khi lặp lại vòng đời.',
        sample:
          'Overall, the cycle comprises three distinct phases taking place over nearly a decade, during which the fish transforms from a tiny fry into a mature adult before repeating the cycle.',
      },
      {
        id: 'p-t5',
        part: 'Body 1',
        label: 'Nối 2 bước liên tiếp bằng "Once + Present Perfect/Simple Passive"',
        band: 'B8.0+',
        formula:
          'Once [material] has been [V3 - step 1], it is transferred to [machine/place], where it is [V3 - step 2].',
        vi: 'Một khi [vật liệu] đã được [bước 1], nó được chuyển sang [máy/nơi], nơi nó được [bước 2].',
        sample:
          'Once the glass bottles have been sorted by colour, they are transferred to a treatment plant, where they are washed and crushed into small pieces.',
      },
      {
        id: 'p-t6',
        part: 'Body 1',
        label: 'Nối bước bằng "following which" / "prior to being + V3"',
        band: 'B8.0+',
        formula:
          '[Material] is [V3 - step 1], following which it is [V3 - step 2] prior to being [V3 - step 3].',
        vi: '[Vật liệu] được [bước 1], ngay sau đó được [bước 2] trước khi được [bước 3].',
        sample:
          'The wet bricks are dried in an oven for 24 to 48 hours, following which they are fired in two kilns prior to being cooled in a chamber.',
      },
      {
        id: 'p-t7',
        part: 'Body 2',
        label: 'Bị động kèm mục đích ("in order to / so as to")',
        band: 'B7.5+',
        formula:
          'At the next stage, [material] is [V3] in a [device] in order to [purpose / remove impurities].',
        vi: 'Ở công đoạn tiếp theo, [vật liệu] được [làm gì] trong [thiết bị] nhằm [mục đích].',
        sample:
          'At the next stage, the liquid is heated in a pasteurization unit in order to eliminate harmful bacteria.',
      },
      {
        id: 'p-t8',
        part: 'Body 2',
        label: 'Kết thúc quy trình sản xuất / Khép vòng lặp tự nhiên',
        band: 'B7.5+',
        formula:
          'In the final stage, the finished [products] are packaged and distributed to [destination] ready for consumption. (Tự nhiên: ...at which point the cycle begins again.)',
        vi: 'Ở công đoạn cuối, thành phẩm được đóng gói và phân phối tới [nơi bán] sẵn sàng tiêu thụ.',
        sample:
          'In the final stage, the finished chocolate bars are wrapped, boxed, and distributed to retail outlets ready for sale.',
      },
    ],
    grammarRules: [
      {
        id: 'p-g1',
        title: 'Bị động (Man-made) vs Chủ động (Natural) — Không bao giờ nhầm!',
        badge: 'Quy tắc vàng',
        summary: 'Hãy tự hỏi: "Con người/máy móc tác động lên nó, hay tự nhiên nó tự diễn ra?"',
        rows: [
          {
            left: 'Quy trình Sản xuất / Tái chế (Man-made)',
            right: 'Dùng BỊ ĐỘNG Hiện tại đơn (is / are + V3)',
            example: 'Plastic waste is collected, sorted, and melted into pellets.',
          },
          {
            left: 'Vòng đời Động/Thực vật & Chu trình Nước (Natural)',
            right: 'Dùng CHỦ ĐỘNG Hiện tại đơn (V / V-s/es)',
            example: 'The larvae feed on leaves, grow rapidly, and form a cocoon.',
          },
        ],
        warning: 'Ngoại lệ nhỏ: Ngay cả trong quy trình sản xuất, các động từ chỉ trạng thái tự diễn ra (boil, cool down, flow, pass through) vẫn có thể dùng chủ động.',
      },
      {
        id: 'p-g2',
        title: '4 Kỹ thuật Gộp Bước thành Câu Phức Band 8.0',
        badge: 'Nâng điểm GRA',
        summary: 'Đừng viết 1 bước = 1 câu đơn. Hãy gộp 2–3 bước liên tiếp bằng:',
        rows: [
          {
            left: '1. Once + S + has/have been V3, S + is/are + V3',
            right: 'Once the tea leaves have been dried, they are packed into boxes.',
          },
          {
            left: '2. Before / After + being V3',
            right: 'After being washed thoroughly, the apples are pressed for juice.',
          },
          {
            left: '3. ..., following which + clause',
            right: 'The clay is shaped in molds, following which the bricks are baked.',
          },
          {
            left: '4. ..., where + clause / whereby + clause',
            right: 'The pulp enters a press, whereby excess water is squeezed out.',
          },
        ],
      },
      {
        id: 'p-g3',
        title: 'Bảng Danh từ hóa (Nominalization) cho Overview & Câu nối',
        badge: 'Từ vựng học thuật',
        summary: 'Chuyển động từ trên hình thành danh từ giúp câu Overview cực gọn và sang:',
        rows: [
          { left: 'extract / excavate / collect', right: 'extraction / excavation / collection' },
          { left: 'filter / purify / ferment', right: 'filtration / purification / fermentation' },
          { left: 'package / deliver / distribute', right: 'packaging / delivery / distribution' },
          { left: 'evaporate / condense / consume', right: 'evaporation / condensation / consumption' },
        ],
      },
    ],
  },
];

// =========================================================================
// INTERACTIVE PRACTICE BANK (MCQ · FILL-IN · REWRITE)
// =========================================================================

export const TASK1_MCQ_QUESTIONS: Task1McqQuestion[] = [
  // --- CHART (7) ---
  {
    id: 'mcq-c1',
    category: 'chart',
    skillTag: 'Giới từ số liệu',
    question:
      'Between 2010 and 2020, renewable energy usage rose from 15% to 40%, meaning it increased ____ 25 percentage points.',
    options: ['to', 'by', 'of', 'at'],
    correctIndex: 1,
    explanationVi:
      'Sau ĐỘNG TỪ (increased / fell), dùng "BY" để chỉ khoảng chênh lệch tăng/giảm thêm (40 − 15 = 25). Chỉ dùng "TO" cho mốc đích (40%) và "OF" sau danh từ ("an increase of 25%").',
  },
  {
    id: 'mcq-c2',
    category: 'chart',
    skillTag: 'Danh từ hóa',
    question:
      'There was a substantial decline ____ 18% in print newspaper sales over the decade.',
    options: ['by', 'at', 'of', 'with'],
    correctIndex: 2,
    explanationVi:
      'Sau DANH TỪ chỉ xu hướng (a rise / a decline / a drop), bắt buộc dùng giới từ "OF" để chỉ mức độ chênh lệch.',
  },
  {
    id: 'mcq-c3',
    category: 'chart',
    skillTag: 'Collocation Band 8.0',
    question: 'Which sentence is the most natural and error-free for IELTS Task 1?',
    options: [
      'Online sales rocketed dramatically in 2020.',
      'Online sales surged to a record high of $500 billion in 2020.',
      'Online sales were risen sharply in 2020.',
      'Online sales increased to 20% from 2019 to 2020 (from 40% to 60%).',
    ],
    correctIndex: 1,
    explanationVi:
      '"Surge/rocket" tự mang nghĩa tăng cực mạnh nên KHÔNG thêm "dramatically"; "rise" là nội động từ nên KHÔNG chia bị động "were risen"; câu D phải dùng "by 20%".',
  },
  {
    id: 'mcq-c4',
    category: 'chart',
    skillTag: 'So sánh chuẩn',
    question:
      'In 2022, the proportion of electric cars in Norway was nearly three times as high as ____ in France.',
    options: ['which', 'those', 'that', 'it'],
    correctIndex: 2,
    explanationVi:
      'Chủ ngữ so sánh là danh từ số ít "the proportion" → dùng "that" (= the proportion) để thay thế. Nếu chủ ngữ là số nhiều ("the figures") mới dùng "those".',
  },
  {
    id: 'mcq-c5',
    category: 'chart',
    skillTag: 'Đỉnh & Đáy',
    question: 'Oil consumption ____ 95 million barrels per day in 2018 before declining slightly.',
    options: ['peaked of', 'reached a peak at', 'peaked at', 'bottomed to'],
    correctIndex: 2,
    explanationVi:
      'Cặp chuẩn: "peak AT + số liệu" hoặc "reach a peak OF + số liệu". Không dùng "peaked of" hay "reached a peak at".',
  },
  {
    id: 'mcq-c6',
    category: 'chart',
    skillTag: 'Quy đổi phân số',
    question: 'A pie chart shows that 74% of respondents worked remotely. Which paraphrase is most accurate?',
    options: [
      'just over three-quarters',
      'just under three-quarters',
      'nearly two-thirds',
      'roughly four-fifths',
    ],
    correctIndex: 1,
    explanationVi:
      'Three-quarters = 75%. Vì 74% thấp hơn 75% một chút nên "just under three-quarters" là chính xác tuyệt đối.',
  },
  {
    id: 'mcq-c7',
    category: 'chart',
    skillTag: 'Xu hướng đi ngang',
    question:
      'After climbing steadily for five years, the birth rate ____ at approximately 1.8 children per woman.',
    options: ['plummeted', 'plateaued', 'outstripped', 'soared'],
    correctIndex: 1,
    explanationVi:
      '"Plateau at / level off at" dùng chính xác cho trạng thái chững lại, đi ngang sau một giai đoạn tăng hoặc giảm trước đó.',
  },

  // --- MIXED CHART (7) ---
  {
    id: 'mcq-m1',
    category: 'mixed',
    skillTag: 'Viết Overview',
    question: 'Điều gì BẮT BUỘC phải có trong đoạn Overview của bài Mixed Chart (2 biểu đồ)?',
    options: [
      'Chỉ cần nêu xu hướng của biểu đồ đầu tiên vì nó quan trọng hơn.',
      'Liệt kê đầy đủ số liệu phần trăm cao nhất của cả hai biểu đồ.',
      'Nêu được đặc điểm nổi bật nhất của CẢ HAI biểu đồ mà không đi sâu vào số liệu chi tiết.',
      'Đưa ra nhận định cá nhân giải thích lý do xã hội đằng sau hai biểu đồ.',
    ],
    correctIndex: 2,
    explanationVi:
      'Nếu bỏ sót 1 trong 2 biểu đồ ở Overview, điểm Task Achievement sẽ bị khống chế ở Band 5–6. Overview phải phủ đủ cả hai biểu đồ nhưng không kể số liệu chi tiết.',
  },
  {
    id: 'mcq-m2',
    category: 'mixed',
    skillTag: 'Mở bài Mixed Chart',
    question:
      'The line graph tracks global tourism revenue from 2000 to 2020, ____ the pie chart provides a breakdown of visitor origins in 2020.',
    options: ['however', 'whereas', 'despite', 'therefore'],
    correctIndex: 1,
    explanationVi:
      '"Whereas / while" là liên từ nối 2 mệnh đề ngay trong 1 câu phức. "However" và "therefore" không nối trực tiếp 2 mệnh đề chỉ bằng dấu phẩy (lỗi comma splice).',
  },
  {
    id: 'mcq-m3',
    category: 'mixed',
    skillTag: 'Chuyển đoạn Body 2',
    question: 'Cụm mở đầu Body 2 nào tự nhiên nhất khi chuyển từ Line Graph sang Pie Chart?',
    options: [
      'Turning to the pie chart,',
      'In conclusion, the pie chart shows',
      'On the other side of the pie chart,',
      'Going into the next picture,',
    ],
    correctIndex: 0,
    explanationVi:
      '"Turning to the pie chart," hoặc "With respect to / Regarding the pie chart," là cụm chuyển đoạn chuẩn học thuật nhất. Không bao giờ dùng "In conclusion" ở Body 2.',
  },
  {
    id: 'mcq-m4',
    category: 'mixed',
    skillTag: 'Chia thì Mixed Chart',
    question:
      'Biểu đồ 1 cho dữ liệu giai đoạn 1995–2015. Biểu đồ 2 là bảng so sánh thói quen tiêu dùng KHÔNG ghi năm. Bạn chia thì thế nào?',
    options: [
      'Cả hai đoạn Body đều dùng Quá khứ đơn.',
      'Body 1 dùng Quá khứ đơn; Body 2 dùng Hiện tại đơn.',
      'Cả hai đoạn Body đều dùng Hiện tại hoàn thành.',
      'Body 1 dùng Tương lai đơn; Body 2 dùng Quá khứ đơn.',
    ],
    correctIndex: 1,
    explanationVi:
      'Biểu đồ có năm quá khứ (1995–2015) dùng Past Simple; biểu đồ không ghi mốc thời gian dùng Present Simple để mô tả sự thật/dữ liệu chung.',
  },
  {
    id: 'mcq-m5',
    category: 'mixed',
    skillTag: 'Nối tương quan',
    question:
      'This surge in student numbers closely ____ the higher university funding figures displayed in the table.',
    options: ['corresponds to', 'consists of', 'accounts for', 'makes way for'],
    correctIndex: 0,
    explanationVi:
      '"Correspond to / align with / mirror" diễn đạt sự tương ứng/tương quan giữa dữ liệu của 2 biểu đồ rất tự nhiên.',
  },
  {
    id: 'mcq-m6',
    category: 'mixed',
    skillTag: 'Từ vựng cơ cấu',
    question:
      'In the second chart, housing and food ____ over 60% of total household spending.',
    options: ['took place', 'accounted for', 'resulted in', 'stood at by'],
    correctIndex: 1,
    explanationVi:
      '"Account for / make up / constitute" = chiếm bao nhiêu % trong tổng thể.',
  },
  {
    id: 'mcq-m7',
    category: 'mixed',
    skillTag: 'Quản lý độ dài',
    question: 'Khi biểu đồ Pie Chart có 6 hạng mục trong đó 3 hạng mục rất nhỏ (2%, 3%, 4%), bạn nên xử lý thế nào?',
    options: [
      'Bỏ qua hoàn toàn không nhắc đến 3 hạng mục đó.',
      'Viết riêng 3 câu dài mô tả từng hạng mục nhỏ đó.',
      'Gộp chung chúng lại thành 1 cụm ngắn (VD: "The remaining 9% was split among X, Y, and Z").',
      'Đổi sang đơn vị khác để dễ viết hơn.',
    ],
    correctIndex: 2,
    explanationVi:
      'Gộp nhóm các hạng mục nhỏ giúp bài viết súc tích, không bị quá dài (>200 từ) mà vẫn đảm bảo bao quát đủ dữ liệu chính.',
  },

  // --- MAP (7) ---
  {
    id: 'mcq-mp1',
    category: 'map',
    skillTag: 'Giới từ phương hướng',
    question:
      'A new university campus was constructed ____ the north of the river (nằm ngoài và ở phía trên con sông).',
    options: ['in', 'to', 'at', 'into'],
    correctIndex: 1,
    explanationVi:
      'Dùng "TO the north of [vật mốc]" khi nằm bên ngoài vật mốc (như con sông, con đường). "IN the north of" chỉ dùng khi nằm bên trong ranh giới (VD: in the north of the city).',
  },
  {
    id: 'mcq-mp2',
    category: 'map',
    skillTag: 'Thì Hiện tại Hoàn thành Bị động',
    question:
      'Cho 2 bản đồ: năm 1995 và Hiện tại (Now). Chọn câu đúng ngữ pháp nhất:',
    options: [
      'Since 1995, the old cinema has been converted into a fitness centre.',
      'Since 1995, the old cinema converted into a fitness centre.',
      'Since 1995, the old cinema is demolished to make way for a gym.',
      'Since 1995, the old cinema was being transformed into a gym.',
    ],
    correctIndex: 0,
    explanationVi:
      'Bản đồ "Quá khứ → Hiện tại" đi với "Since 1995" bắt buộc dùng Hiện tại hoàn thành bị động (has/have been + V3).',
  },
  {
    id: 'mcq-mp3',
    category: 'map',
    skillTag: 'Chọn đúng động từ Map',
    question:
      'The dense woodland in the eastern corner was ____ to make way for a residential area.',
    options: ['demolished', 'knocked down', 'cleared', 'pedestrianized'],
    correctIndex: 2,
    explanationVi:
      '"Demolish / knock down" chỉ dùng cho công trình nhân tạo (tòa nhà, nhà máy). Với cây cối / rừng (woodland / trees) phải dùng "clear / cut down / chop down".',
  },
  {
    id: 'mcq-mp4',
    category: 'map',
    skillTag: 'Nội động từ vs Bị động',
    question: 'Chọn câu KHÔNG mắc lỗi ngữ pháp trong bài Map:',
    options: [
      'Several new cafés were sprung up along the coastline.',
      'Several new cafés sprang up along the coastline.',
      'The old bridge was remained unchanged over the 20-year period.',
      'The library relocated to the west wing by the council.',
    ],
    correctIndex: 1,
    explanationVi:
      '"Spring up" và "remain" đều là NỘI ĐỘNG TỪ (không bao giờ chia bị động). Câu D thiếu "was" (was relocated).',
  },
  {
    id: 'mcq-mp5',
    category: 'map',
    skillTag: 'Bản đồ Tương lai',
    question:
      'Under the 2030 redevelopment plan, the outdoor parking lot ____ by a green public square.',
    options: [
      'was replaced',
      'has been replaced',
      'is scheduled to be replaced',
      'replaced',
    ],
    correctIndex: 2,
    explanationVi:
      'Với Map kế hoạch tương lai (proposed plan / 2030), dùng "is planned / scheduled / set to be + V3" hoặc "will be + V3".',
  },
  {
    id: 'mcq-mp6',
    category: 'map',
    skillTag: 'Cụm "nhường chỗ cho"',
    question: 'The disused factory was torn down to ____ a modern shopping complex.',
    options: ['give way for', 'make way for', 'take place of', 'convert way to'],
    correctIndex: 1,
    explanationVi:
      'Cặp giới từ chuẩn: "make way FOR" hoặc "give way TO" (không trộn thành "give way for").',
  },
  {
    id: 'mcq-mp7',
    category: 'map',
    skillTag: 'Đảo ngữ vị trí',
    question:
      'To the south of the main square ____ a newly erected concert hall, replacing the old market.',
    options: ['stand', 'stands', 'standing', 'is stood'],
    correctIndex: 1,
    explanationVi:
      'Cấu trúc đảo ngữ vị trí: "[Direction/Location] + lies/stands + [Singular Subject]". Chủ ngữ "a newly erected concert hall" là số ít nên chia "stands".',
  },

  // --- PROCESS (7) ---
  {
    id: 'mcq-p1',
    category: 'process',
    skillTag: 'Chủ động vs Bị động',
    question: 'Chọn câu đúng cho bài Vòng đời Tự nhiên của cá hồi (Natural Process):',
    options: [
      'After several months, the eggs are hatched into tiny fish called fry.',
      'After several months, the eggs hatch into tiny fish called fry.',
      'After several months, the eggs were hatched into fry.',
      'After several months, the eggs are being hatched into fry.',
    ],
    correctIndex: 1,
    explanationVi:
      'Trứng tự nở trong tự nhiên → dùng CHỦ ĐỘNG Hiện tại đơn ("the eggs hatch into..."), không dùng bị động hay quá khứ.',
  },
  {
    id: 'mcq-p2',
    category: 'process',
    skillTag: 'Gộp bước với Once',
    question:
      '____ the clay bricks have been dried in an oven, they are fired in a kiln at high temperatures.',
    options: ['During', 'Once', 'Following', 'Prior'],
    correctIndex: 1,
    explanationVi:
      '"Once" là liên từ mở đầu mệnh đề (Once + S + V, S + V). "During / Following / Prior to" chỉ đi với cụm danh từ hoặc V-ing.',
  },
  {
    id: 'mcq-p3',
    category: 'process',
    skillTag: 'Cấu trúc Prior to',
    question:
      'The recycled plastic flakes are thoroughly washed prior to ____ into tiny pellets.',
    options: ['melt', 'melted', 'being melted', 'be melting'],
    correctIndex: 2,
    explanationVi:
      '"Prior to" là giới từ → theo sau là V-ing. Vì plastic bị nung chảy (bị động) nên dùng "prior to being melted".',
  },
  {
    id: 'mcq-p4',
    category: 'process',
    skillTag: 'Overview Quy trình',
    question:
      'Overall, this ____ process consists of eight stages, commencing with raw material extraction and culminating in retail distribution.',
    options: ['linear', 'circular', 'static', 'comparative'],
    correctIndex: 0,
    explanationVi:
      'Quy trình có điểm đầu (khai thác nguyên liệu) và điểm cuối (phân phối bán lẻ) không quay vòng lại gọi là "linear process" (tuyến tính).',
  },
  {
    id: 'mcq-p5',
    category: 'process',
    skillTag: 'Hành động song song',
    question:
      'The glass is heated in a furnace. ____, metal lids are stamped and sterilized on a separate production line.',
    options: ['Ultimately', 'Simultaneously', 'Initially', 'Conversely'],
    correctIndex: 1,
    explanationVi:
      'Khi hai công đoạn diễn ra song song trên 2 nhánh khác nhau của sơ đồ, dùng "Simultaneously / Meanwhile / At the same time".',
  },
  {
    id: 'mcq-p6',
    category: 'process',
    skillTag: 'Từ nối Band 8.0',
    question:
      'The raw liquid passes through a fine mesh filter, ____ all solid impurities are removed.',
    options: ['whereby', 'which', 'what', 'because'],
    correctIndex: 0,
    explanationVi:
      '"Whereby" (= by which / nhờ đó mà) cực kỳ học thuật trong bài Process để giải thích cơ chế hoạt động của một công đoạn/thiết bị.',
  },
  {
    id: 'mcq-p7',
    category: 'process',
    skillTag: 'Động từ Sản xuất',
    question: 'Which verb best describes digging clay or coal out of the ground at Stage 1?',
    options: ['ferment', 'excavate', 'condense', 'assemble'],
    correctIndex: 1,
    explanationVi:
      '"Excavate / extract" = đào xới, khai thác nguyên liệu thô từ lòng đất. (ferment = lên men, condense = ngưng tụ, assemble = lắp ráp).',
  },
];

export const TASK1_FILL_QUESTIONS: Task1FillQuestion[] = [
  // --- CHART (5) ---
  {
    id: 'fill-c1',
    category: 'chart',
    part: 'Body 1 · Đạt đỉnh',
    promptVi: 'Mức tiêu thụ điện đạt đỉnh tại mức 450 TWh vào năm 2015.',
    beforeBlank: 'Electricity consumption ',
    afterBlank: ' 450 TWh in 2015.',
    acceptedAnswers: ['peaked at', 'reached a peak of'],
    displayAnswer: 'peaked at',
    hint: 'p _ _ _ _ _  a _  (hoặc reached a peak of)',
    explanationVi: 'Dùng "peaked at + số liệu" hoặc "reached a peak of + số liệu".',
  },
  {
    id: 'fill-c2',
    category: 'chart',
    part: 'Body 1 · Danh từ hóa',
    promptVi: 'Giai đoạn 2010–2020 chứng kiến một sự gia tăng đáng kể về doanh số xe điện.',
    beforeBlank: 'The period from 2010 to 2020 ',
    afterBlank: ' a substantial rise in electric vehicle sales.',
    acceptedAnswers: ['witnessed', 'saw', 'experienced'],
    displayAnswer: 'witnessed',
    hint: 'w _ _ _ _ _ _ _ _  (hoặc saw / experienced)',
    explanationVi: 'Cấu trúc "Time + witnessed / saw / experienced + a/an + Adj + Noun" ăn điểm GRA rất mạnh.',
  },
  {
    id: 'fill-c3',
    category: 'chart',
    part: 'Body 2 · Tỷ trọng Pie Chart',
    promptVi: 'Chi phí nhà ở chiếm tỷ trọng lớn nhất, ở mức 36%.',
    beforeBlank: 'Housing ',
    afterBlank: ' the largest share of household expenditure, at 36%.',
    acceptedAnswers: ['accounted for', 'made up', 'constituted', 'represented'],
    displayAnswer: 'accounted for',
    hint: 'a _ _ _ _ _ _ _ _  f _ _  (hoặc made up / constituted)',
    explanationVi: 'Cụm động từ chuẩn để nói một hạng mục chiếm bao nhiêu % tổng thể.',
  },
  {
    id: 'fill-c4',
    category: 'chart',
    part: 'Overview · Ngược chiều',
    promptVi: 'Trong khi A và B tăng lên, điều ngược lại đúng với C.',
    beforeBlank: 'Overall, while A and B showed an upward trend, ',
    afterBlank: ' was true for C.',
    acceptedAnswers: ['the opposite', 'the reverse'],
    displayAnswer: 'the opposite',
    hint: 't _ _  o _ _ _ _ _ _ _',
    explanationVi: '"the opposite / the reverse was true for [C]" giúp Overview cực kỳ gọn và mượt.',
  },
  {
    id: 'fill-c5',
    category: 'chart',
    part: 'Body 2 · So sánh tránh lặp',
    promptVi: 'Số liệu của Đức cao gần gấp đôi so với số liệu của Tây Ban Nha.',
    beforeBlank: 'The figure for Germany was nearly twice as high as ',
    afterBlank: ' Spain.',
    acceptedAnswers: ['that of', 'that for'],
    displayAnswer: 'that of',
    hint: 't _ _ _  o _',
    explanationVi: 'Dùng "that of" thay thế cho "the figure for" (số ít) để tránh lặp danh từ.',
  },

  // --- MIXED CHART (5) ---
  {
    id: 'fill-m1',
    category: 'mixed',
    part: 'Introduction · Nối 2 biểu đồ',
    promptVi: 'Biểu đồ đường minh họa lượng khách du lịch, trong khi biểu đồ tròn phân tách lý do đi du lịch.',
    beforeBlank: 'The line graph illustrates tourist numbers, ',
    afterBlank: ' the pie chart provides a breakdown of travel reasons.',
    acceptedAnswers: ['whereas', 'while'],
    displayAnswer: 'whereas',
    hint: 'w _ _ _ _ _ _  (hoặc while)',
    explanationVi: '"Whereas / while" nối mượt 2 mệnh đề mô tả 2 biểu đồ ngay trong câu mở bài.',
  },
  {
    id: 'fill-m2',
    category: 'mixed',
    part: 'Body 2 · Chuyển đoạn',
    promptVi: 'Chuyển sang bảng số liệu, giáo dục nhận được mức ngân sách cao nhất.',
    beforeBlank: '',
    afterBlank: ' the table, education received the highest budget allocation.',
    acceptedAnswers: ['Turning to', 'Regarding', 'With respect to'],
    displayAnswer: 'Turning to',
    hint: 'T _ _ _ _ _ _  t _  (hoặc Regarding)',
    explanationVi: 'Cụm chuyển đoạn rõ ràng giúp giám khảo nhận diện ngay điểm bắt đầu phân tích biểu đồ 2.',
  },
  {
    id: 'fill-m3',
    category: 'mixed',
    part: 'Introduction · Cơ cấu',
    promptVi: 'Biểu đồ tròn cung cấp sự phân tách chi tiết về các nguồn năng lượng năm 2020.',
    beforeBlank: 'The pie chart provides ',
    afterBlank: ' energy sources in 2020.',
    acceptedAnswers: ['a breakdown of', 'data on', 'information about', 'information on'],
    displayAnswer: 'a breakdown of',
    hint: 'a  b _ _ _ _ _ _ _ _  o _',
    explanationVi: '"provide a breakdown of" là cụm Band 7.5+ cực hợp cho Pie Chart / Table đi kèm trong Mixed Chart.',
  },
  {
    id: 'fill-m4',
    category: 'mixed',
    part: 'Body 2 · Nối tương quan',
    promptVi: 'Xu hướng tăng ở biểu đồ 1 tương ứng chặt chẽ với dữ liệu trong biểu đồ 2.',
    beforeBlank: 'This upward trend closely ',
    afterBlank: ' the data presented in the second chart.',
    acceptedAnswers: ['corresponds to', 'aligns with', 'mirrors', 'correlates with'],
    displayAnswer: 'corresponds to',
    hint: 'c _ _ _ _ _ _ _ _ _ _  t _  (hoặc mirrors)',
    explanationVi: 'Tạo liên kết giữa 2 biểu đồ giúp điểm Coherence & Cohesion tăng vọt.',
  },
  {
    id: 'fill-m5',
    category: 'mixed',
    part: 'Overview · Dẫn đầu',
    promptVi: 'Rõ ràng là khu vực thành thị áp đảo ở cả hai chỉ số với khoảng cách rất lớn.',
    beforeBlank: 'Urban areas led both metrics ',
    afterBlank: '.',
    acceptedAnswers: ['by a wide margin', 'by a large margin', 'by a significant margin'],
    displayAnswer: 'by a wide margin',
    hint: 'b _  a  w _ _ _  m _ _ _ _ _',
    explanationVi: '"lead/outstrip ... by a wide margin" nhấn mạnh độ chênh lệch lớn rất tự nhiên.',
  },

  // --- MAP (5) ---
  {
    id: 'fill-mp1',
    category: 'map',
    part: 'Body 1 · Nhường chỗ',
    promptVi: 'Nhà máy cũ đã bị phá bỏ để nhường chỗ cho một công viên công cộng.',
    beforeBlank: 'The old factory was demolished to ',
    afterBlank: ' a public park.',
    acceptedAnswers: ['make way for'],
    displayAnswer: 'make way for',
    hint: 'm _ _ _  w _ _  f _ _',
    explanationVi: 'Cụm "was demolished to make way for + [công trình mới]" là cấu trúc xương sống của dạng Map.',
  },
  {
    id: 'fill-mp2',
    category: 'map',
    part: 'Body 2 · Chuyển đổi công năng',
    promptVi: 'Kể từ năm 2000, nhà kho bỏ hoang đã được chuyển đổi thành một thư viện hiện đại.',
    beforeBlank: 'Since 2000, the disused warehouse ',
    afterBlank: ' a modern library.',
    acceptedAnswers: ['has been converted into', 'has been transformed into', 'has been turned into'],
    displayAnswer: 'has been converted into',
    hint: 'h _ _  b _ _ _  c _ _ _ _ _ _ _ _  i _ _ _',
    explanationVi: 'Mốc "Since 2000" (Quá khứ → Hiện tại) yêu cầu Hiện tại hoàn thành bị động: has been converted/transformed into.',
  },
  {
    id: 'fill-mp3',
    category: 'map',
    part: 'Body 2 · Giữ nguyên',
    promptVi: 'Ngọn hải đăng lịch sử ở phía đông vẫn hoàn toàn nguyên vẹn.',
    beforeBlank: 'The historic lighthouse in the east ',
    afterBlank: '.',
    acceptedAnswers: ['remained unchanged', 'remained untouched', 'remained intact', 'stayed unchanged'],
    displayAnswer: 'remained unchanged',
    hint: 'r _ _ _ _ _ _ _  u _ _ _ _ _ _ _ _  (hoặc remained intact)',
    explanationVi: 'Luôn nhắc các yếu tố không đổi bằng "remained unchanged / untouched / intact".',
  },
  {
    id: 'fill-mp4',
    category: 'map',
    part: 'Body 1 · Vị trí sát cạnh',
    promptVi: 'Một bãi đỗ xe mới được xây nằm sát cạnh lối vào chính.',
    beforeBlank: 'A new car park was constructed ',
    afterBlank: ' the main entrance.',
    acceptedAnswers: ['adjacent to', 'next to'],
    displayAnswer: 'adjacent to',
    hint: 'a _ _ _ _ _ _ _  t _',
    explanationVi: '"Adjacent to" là phiên bản Band 7.5+ học thuật hơn của "next to".',
  },
  {
    id: 'fill-mp5',
    category: 'map',
    part: 'Overview · Lột xác',
    promptVi: 'Nhìn chung, thị trấn đã trải qua một cuộc chuyển mình mạnh mẽ thành khu thương mại.',
    beforeBlank: 'Overall, the town ',
    afterBlank: ' a dramatic transformation into a commercial hub.',
    acceptedAnswers: ['underwent', 'experienced', 'saw', 'witnessed'],
    displayAnswer: 'underwent',
    hint: 'u _ _ _ _ _ _ _ _  (quá khứ của undergo)',
    explanationVi: '"undergo a dramatic transformation" là collocation cực chuẩn cho Overview bài Map.',
  },

  // --- PROCESS (5) ---
  {
    id: 'fill-p1',
    category: 'process',
    part: 'Overview · Tuyến tính',
    promptVi: 'Quy trình tuyến tính này gồm 7 bước, bắt đầu bằng việc khai thác đất sét và kết thúc bằng giao hàng.',
    beforeBlank: 'Overall, this linear process consists of seven stages, commencing with clay excavation and ',
    afterBlank: ' final delivery.',
    acceptedAnswers: ['culminating in', 'ending with', 'concluding with'],
    displayAnswer: 'culminating in',
    hint: 'c _ _ _ _ _ _ _ _ _ _  i _  (hoặc ending with)',
    explanationVi: 'Cặp "commencing with ... and culminating in ..." mang sắc thái học thuật Band 8.0.',
  },
  {
    id: 'fill-p2',
    category: 'process',
    part: 'Body 1 · Gộp bước',
    promptVi: 'Một khi chai nhựa đã được phân loại, chúng được ép thành khối.',
    beforeBlank: '',
    afterBlank: ' the plastic bottles have been sorted, they are compressed into blocks.',
    acceptedAnswers: ['Once', 'After', 'As soon as'],
    displayAnswer: 'Once',
    hint: 'O _ _ _  (4 chữ cái)',
    explanationVi: '"Once + S + has/have been V3, S + is/are + V3" giúp gộp 2 bước nối tiếp rất mượt.',
  },
  {
    id: 'fill-p3',
    category: 'process',
    part: 'Body 1 · Nối bước nâng cao',
    promptVi: 'Nguyên liệu được rửa sạch, ngay sau đó chúng được nghiền thành bột mịn.',
    beforeBlank: 'The raw materials are washed thoroughly, ',
    afterBlank: ' they are ground into a fine powder.',
    acceptedAnswers: ['following which', 'after which'],
    displayAnswer: 'following which',
    hint: 'f _ _ _ _ _ _ _ _  w _ _ _ _  (hoặc after which)',
    explanationVi: '", following which / after which + mệnh đề" là cấu trúc mệnh đề quan hệ nâng điểm GRA rất hiệu quả.',
  },
  {
    id: 'fill-p4',
    category: 'process',
    part: 'Body 2 · Mục đích',
    promptVi: 'Nước thô được lọc qua lớp cát nhằm loại bỏ tạp chất.',
    beforeBlank: 'Raw water is passed through a sand filter ',
    afterBlank: ' remove impurities.',
    acceptedAnswers: ['in order to', 'so as to', 'to'],
    displayAnswer: 'in order to',
    hint: 'i _  o _ _ _ _  t _',
    explanationVi: 'Nêu mục đích của 1 bước bằng "in order to / so as to + V" làm câu Process sâu sắc hơn.',
  },
  {
    id: 'fill-p5',
    category: 'process',
    part: 'Body 2 · Vòng đời tự nhiên',
    promptVi: 'Sau khoảng 2 tuần, bướm trưởng thành chui ra khỏi kén.',
    beforeBlank: 'After roughly two weeks, an adult butterfly ',
    afterBlank: ' the chrysalis.',
    acceptedAnswers: ['emerges from', 'comes out of'],
    displayAnswer: 'emerges from',
    hint: 'e _ _ _ _ _ _  f _ _ _',
    explanationVi: '"Emerge from" (chủ động) là động từ Band 8.0 chuẩn xác khi miêu tả sinh vật chui ra từ kén/trứng.',
  },
];

export const TASK1_REWRITE_QUESTIONS: Task1RewriteQuestion[] = [
  // --- CHART (4) ---
  {
    id: 'rw-c1',
    category: 'chart',
    targetStructure: 'Time + witnessed + a/an + Adj + Noun + in...',
    sourceSentence: 'Between 2005 and 2015, solar power usage increased sharply from 5% to 35%.',
    instructionVi:
      'Viết lại câu trên sang dạng Danh từ hóa với chủ ngữ chỉ thời gian ("The period from 2005 to 2015 witnessed...").',
    requiredKeywords: ['witnessed', 'sharp', 'increase|rise', 'solar'],
    modelAnswer:
      'The period from 2005 to 2015 witnessed a sharp rise in solar power usage, from 5% to 35%.',
    explanationVi:
      'Đổi động từ "increased sharply" → cụm danh từ "a sharp rise/increase", đưa mốc thời gian lên làm chủ ngữ + động từ "witnessed".',
  },
  {
    id: 'rw-c2',
    category: 'chart',
    targetStructure: 'So sánh gấp lần + "that of"',
    sourceSentence:
      'In 2020, car ownership in the USA was 800 per 1,000 people. Car ownership in Japan was 400 per 1,000 people.',
    instructionVi:
      'Gộp 2 câu đơn thành 1 câu so sánh gấp đôi, dùng "twice as high as" và "that of" để tránh lặp từ.',
    requiredKeywords: ['twice', 'as high as', 'that of', 'japan'],
    modelAnswer:
      'In 2020, car ownership in the USA stood at 800 per 1,000 people, which was twice as high as that of Japan (400).',
    explanationVi:
      'Dùng mệnh đề quan hệ ", which was twice as high as that of Japan" vừa tránh lặp "car ownership" vừa nâng cấp câu phức.',
  },
  {
    id: 'rw-c3',
    category: 'chart',
    targetStructure: 'Chuỗi xu hướng + "before + V-ing"',
    sourceSentence:
      'Coal consumption rose to 60% in 2000. After that, it fell steadily to 25% in 2020.',
    instructionVi: 'Gộp thành 1 câu phức mượt mà dùng "peaked at" và "before declining/falling".',
    requiredKeywords: ['peaked at|peak', 'before', 'declining|falling|dropping'],
    modelAnswer:
      'Coal consumption peaked at 60% in 2000, before declining steadily to 25% in 2020.',
    explanationVi:
      'Gộp 2 bước biến động của cùng 1 đường bằng "before + V-ing" là kỹ thuật kinh điển cho Line Graph.',
  },
  {
    id: 'rw-c4',
    category: 'chart',
    targetStructure: 'Tỷ trọng + "followed closely by / while"',
    sourceSentence:
      'Food was 40% of spending. Rent was 35%. Entertainment was only 5%.',
    instructionVi:
      'Nâng cấp 3 câu cụt trên thành 1 câu Band 8.0 dùng "accounted for", "followed closely by", và "while".',
    requiredKeywords: ['accounted for|made up', 'followed', 'while|whereas'],
    modelAnswer:
      'Food accounted for the largest share of spending at 40%, followed closely by rent at 35%, while entertainment made up a mere 5%.',
    explanationVi:
      'Gộp thứ hạng cao nhất – nhì – thấp nhất vào 1 câu so sánh mạch lạc giúp tăng điểm cả LR và GRA.',
  },

  // --- MIXED CHART (4) ---
  {
    id: 'rw-m1',
    category: 'mixed',
    targetStructure: 'Intro gộp 2 biểu đồ bằng "whereas / provides a breakdown of"',
    sourceSentence:
      'The bar chart shows water use in 3 countries from 2000 to 2020. The pie chart shows percentages of water used for farming, industry and homes in 2020.',
    instructionVi:
      'Viết lại thành 1 câu mở bài duy nhất cho Mixed Chart, dùng "illustrates / compares", "whereas", và "provides a breakdown of".',
    requiredKeywords: ['whereas|while', 'breakdown'],
    modelAnswer:
      'The bar chart compares water consumption across three nations over a 20-year period from 2000 to 2020, whereas the pie chart provides a breakdown of water usage by sector in 2020.',
    explanationVi:
      'Thay thế "shows" (lặp 2 lần) bằng "compares" và "provides a breakdown of", đồng thời gom "farming, industry and homes" thành "by sector".',
  },
  {
    id: 'rw-m2',
    category: 'mixed',
    targetStructure: 'Overview gộp 2 biểu đồ (Overall + Meanwhile)',
    sourceSentence:
      'Total sales went up from 2010 to 2020 in chart 1. In chart 2, online shopping was the biggest category.',
    instructionVi:
      'Nâng cấp thành Overview Band 7.5+ dùng "Overall", "upward trend", "Meanwhile" và "accounted for the largest share / dominated".',
    requiredKeywords: ['overall', 'upward', 'meanwhile|whereas|while', 'largest|dominated|majority'],
    modelAnswer:
      'Overall, total sales experienced a clear upward trend between 2010 and 2020. Meanwhile, the second chart reveals that online shopping accounted for the largest share of purchases.',
    explanationVi:
      'Đủ 2 ý chính cho cả 2 biểu đồ, dùng từ học thuật thay cho "went up" và "biggest".',
  },
  {
    id: 'rw-m3',
    category: 'mixed',
    targetStructure: 'Chuyển đoạn Body 2 + So sánh tỷ lệ',
    sourceSentence:
      'Now look at the pie chart. Tourism is 50% of revenue. Agriculture is 25%.',
    instructionVi:
      'Viết lại câu mở đầu Body 2 thật học thuật bằng "Turning to the pie chart", "half" và "twice".',
    requiredKeywords: ['turning to|regarding|with respect to', 'half|50%', 'twice|quarter'],
    modelAnswer:
      'Turning to the pie chart, tourism constituted half of total revenue (50%), which was twice the proportion generated by agriculture (a quarter).',
    explanationVi:
      'Thay cụm văn nói "Now look at" bằng "Turning to", đồng thời lồng quy đổi phân số (half / a quarter) và so sánh gấp đôi.',
  },
  {
    id: 'rw-m4',
    category: 'mixed',
    targetStructure: 'Nối tương quan giữa 2 biểu đồ',
    sourceSentence:
      'Chart 1 shows youth unemployment grew. Chart 2 also shows young people had the lowest income.',
    instructionVi:
      'Viết lại thành 1 câu nối tương quan dùng "mirrors / corresponds to" và "recorded the lowest".',
    requiredKeywords: ['corresponds to|mirrors|aligns with', 'lowest'],
    modelAnswer:
      'This rise in youth unemployment closely corresponds to the data in the second chart, where young adults recorded the lowest average income.',
    explanationVi:
      'Tạo nhịp cầu liên kết tự nhiên giữa dữ liệu 2 biểu đồ mà không tự suy diễn nguyên nhân ngoài đề.',
  },

  // --- MAP (4) ---
  {
    id: 'rw-mp1',
    category: 'map',
    targetStructure: 'Bị động + "to make way for"',
    sourceSentence:
      'In 2010, people destroyed the old school in the north and built a shopping centre there.',
    instructionVi:
      'Chuyển sang văn phong Map học thuật (không dùng "people"): dùng "was demolished" và "to make way for".',
    requiredKeywords: ['demolished|knocked down|torn down', 'make way for'],
    modelAnswer:
      'By 2010, the old school in the northern part of the town had been demolished to make way for a shopping centre.',
    explanationVi:
      'Tuyệt đối không viết "people destroyed" trong Map; dùng thể bị động + "to make way for".',
  },
  {
    id: 'rw-mp2',
    category: 'map',
    targetStructure: 'Hiện tại hoàn thành Bị động (Past → Now)',
    sourceSentence:
      'Between 1990 and now, they changed the farmland in the west into a golf course.',
    instructionVi:
      'Viết lại dùng Hiện tại hoàn thành bị động ("has been converted / transformed into").',
    requiredKeywords: ['has been', 'converted|transformed|redeveloped', 'into'],
    modelAnswer:
      'Since 1990, the farmland in the western area has been converted into a golf course.',
    explanationVi:
      'Mốc thời gian kéo dài tới hiện tại yêu cầu "has been + V3".',
  },
  {
    id: 'rw-mp3',
    category: 'map',
    targetStructure: 'Đảo ngữ vị trí + Mệnh đề rút gọn "replacing"',
    sourceSentence:
      'A new hotel is to the east of the river. It replaced the old cottages.',
    instructionVi:
      'Viết lại bằng cấu trúc đảo ngữ vị trí ("To the east of the river stands/lies...") và rút gọn "replacing".',
    requiredKeywords: ['to the east of', 'stands|lies', 'replacing'],
    modelAnswer:
      'To the east of the river stands a newly built hotel, replacing the old cottages.',
    explanationVi:
      'Cấu trúc đảo ngữ vị trí + phân từ hiện tại "replacing" là dấu ấn ngữ pháp Band 8.0 cho dạng Map.',
  },
  {
    id: 'rw-mp4',
    category: 'map',
    targetStructure: 'Overview Map ("underwent a dramatic transformation")',
    sourceSentence:
      'Overall, the small village changed a lot and became a big modern town with less green area.',
    instructionVi:
      'Nâng cấp thành Overview Map học thuật dùng "underwent a dramatic transformation" và "at the expense of / loss of".',
    requiredKeywords: ['overall', 'underwent|experienced', 'transformation', 'green|rural|farmland'],
    modelAnswer:
      'Overall, the small village underwent a dramatic transformation into a modernized town, largely at the expense of its original green spaces.',
    explanationVi:
      'Loại bỏ từ đơn giản ("changed a lot", "big"), thay bằng "underwent a dramatic transformation" và "at the expense of".',
  },

  // --- PROCESS (4) ---
  {
    id: 'rw-p1',
    category: 'process',
    targetStructure: 'Gộp 2 bước bằng "Once + has/have been V3"',
    sourceSentence:
      'First, workers wash the coffee beans. Next, workers dry them in the sun.',
    instructionVi:
      'Gộp thành 1 câu phức bị động dùng "Once" (không dùng "workers").',
    requiredKeywords: ['once', 'washed', 'dried'],
    modelAnswer:
      'Once the coffee beans have been washed, they are laid out to be dried in the sun.',
    explanationVi:
      'Dùng "Once + Present Perfect Passive" kết hợp Present Simple Passive tạo chuỗi trình tự tự nhiên tuyệt đối.',
  },
  {
    id: 'rw-p2',
    category: 'process',
    targetStructure: 'Nối bước bằng "following which" + "prior to being V3"',
    sourceSentence:
      'The glass is crushed into small pieces. Then it is heated in a furnace. Before that, it is sorted by colour.',
    instructionVi:
      'Gộp theo đúng trình tự (phân loại → nghiền → nung) bằng "following which" và "prior to being + V3".',
    requiredKeywords: ['sorted', 'following which|after which', 'prior to being|before being'],
    modelAnswer:
      'The glass is first sorted by colour, following which it is crushed into small pieces prior to being heated in a furnace.',
    explanationVi:
      'Gộp được tận 3 công đoạn trong 1 câu phức sáng rõ, không hề rườm rà.',
  },
  {
    id: 'rw-p3',
    category: 'process',
    targetStructure: 'Overview Quy trình Tuyến tính (commencing with... culminating in...)',
    sourceSentence:
      'Overall, there are 6 steps in making bricks. It starts with digging clay and ends with delivery.',
    instructionVi:
      'Nâng cấp thành Overview Band 8.0 dùng "linear process", "comprises / consists of", "commencing with" và "culminating in".',
    requiredKeywords: ['linear', 'commencing with|beginning with', 'culminating in|ending with'],
    modelAnswer:
      'Overall, this linear process comprises six main stages, commencing with clay excavation and culminating in final delivery.',
    explanationVi:
      'Danh từ hóa "digging clay → clay excavation" giúp Overview ngắn gọn và cực kỳ học thuật.',
  },
  {
    id: 'rw-p4',
    category: 'process',
    targetStructure: 'Chủ động cho Vòng đời Tự nhiên + khép vòng',
    sourceSentence:
      'Adult frogs are laid eggs in water. The eggs are hatched into tadpoles, and later the cycle happens again.',
    instructionVi:
      'Sửa hết lỗi bị động sai và nâng cấp câu bằng thì Hiện tại đơn chủ động ("lay eggs", "hatch into", "repeats itself").',
    requiredKeywords: ['lay', 'hatch into', 'cycle'],
    modelAnswer:
      'Adult frogs lay eggs in water, which subsequently hatch into tadpoles, and once they mature into adults, the life cycle repeats itself.',
    explanationVi:
      'Sửa 2 lỗi bị động kinh điển ("are laid" → "lay", "are hatched" → "hatch") và dùng mệnh đề quan hệ nối ý.',
  },
];
