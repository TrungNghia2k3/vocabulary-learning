import { PYTHON_DRILLS_EXTRA_CORE_AI } from './pythonDrillsExtraCoreAi';
import { PYTHON_DRILLS_EXTRA_NUMPY_PANDAS } from './pythonDrillsExtraNumpyPandas';
import { PYTHON_DRILLS_AI_ENGINEERING } from './pythonDrillsAiEngineering';
import { PYTHON_DRILLS_AIE_BACKEND } from './pythonDrillsAieBackend';
import { PYTHON_DRILLS_AIE_LLM_API } from './pythonDrillsAieLlmApi';
import { PYTHON_DRILLS_AIE_RAG } from './pythonDrillsAieRag';
import { PYTHON_DRILLS_AIE_AGENTS } from './pythonDrillsAieAgents';
import { PYTHON_DRILLS_AIE_PROD_OPS } from './pythonDrillsAieProdOps';

export type PythonTrackId =
  | 'python-core'
  | 'numpy'
  | 'pandas'
  | 'ai-bridge'
  | 'ai-engineering';

export interface CodeTypingDrill {
  id: string;
  order: number;
  track: PythonTrackId;
  category: string;
  title: string;
  titleEn: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Thực chiến AI';
  /** Short Vietnamese prompt shown BEFORE typing (especially useful in hidden-code mode) */
  promptVi: string;
  /** Exact Python code the user will type (clean 4-space indentation, ASCII quotes) */
  code: string;
  /** Expected printed output or return value */
  outputPreview: string;
  /** Deep concept recap shown prominently AFTER completing the code */
  conceptTitleVi: string;
  conceptSummaryVi: string;
  syntaxBreakdown: Array<{ token: string; meaningVi: string }>;
  aiConnectionVi: string;
  memoryTipVi: string;
  vocabTerms: Array<{ en: string; vi: string }>;
}

export interface PythonTrackMeta {
  id: PythonTrackId;
  badge: string;
  title: string;
  subtitle: string;
  tone: 'indigo' | 'sky' | 'emerald' | 'violet' | 'rose';
}

export const PYTHON_TRACKS: PythonTrackMeta[] = [
  {
    id: 'python-core',
    badge: 'Phần 1 · Python Core',
    title: 'Nền tảng Python Cốt lõi',
    subtitle: 'Biến, kiểu dữ liệu, chuỗi, List/Dict/Set, rẽ nhánh, vòng lặp, Comprehension, Hàm & OOP',
    tone: 'indigo',
  },
  {
    id: 'numpy',
    badge: 'Phần 2 · NumPy',
    title: 'NumPy — Tính toán Mảng & Ma trận',
    subtitle: 'ndarray, shape/dtype, slicing 2D, broadcasting, axis, argmax & nhân ma trận @',
    tone: 'sky',
  },
  {
    id: 'pandas',
    badge: 'Phần 3 · Pandas',
    title: 'Pandas — Xử lý Dữ liệu Dạng bảng',
    subtitle: 'Series, DataFrame, read_csv, loc/iloc, lọc điều kiện, groupby, cleaning & merge',
    tone: 'emerald',
  },
  {
    id: 'ai-bridge',
    badge: 'Phần 4 · Cầu nối AI/ML',
    title: 'Pipeline AI & Scikit-Learn',
    subtitle: 'One-Hot Encoding, train_test_split, StandardScaler và vòng đời fit → predict → score',
    tone: 'violet',
  },
  {
    id: 'ai-engineering',
    badge: 'Phần 5 · AI Engineering',
    title: 'LLM API, FastAPI, RAG & Production Agents',
    subtitle: 'async/await, Pydantic, FastAPI, Gemini/LLM API, Structured Output, Chunking/RAG, Tool Calling, Guardrails & Evals',
    tone: 'rose',
  },
];

const BASE_PYTHON_CODE_DRILLS: CodeTypingDrill[] = [
  // =========================================================================
  // TRACK 1: PYTHON CORE (16 drills)
  // =========================================================================
  {
    id: 'py-01',
    order: 1,
    track: 'python-core',
    category: 'Biến & Kiểu dữ liệu',
    title: 'Khai báo biến, kiểu dữ liệu & f-string',
    titleEn: 'Variables, Data Types & f-string',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo biến tên mô hình (str), số epoch (int), learning_rate (float) và in bằng f-string.',
    code: `model = "GPT"
epochs = 10
lr = 0.001
print(f"{model} trains {epochs} epochs at lr={lr}")`,
    outputPreview: `GPT trains 10 epochs at lr=0.001`,
    conceptTitleVi: 'Dynamic Typing & Chuỗi định dạng f-string',
    conceptSummaryVi:
      'Python tự nhận diện kiểu dữ liệu (str, int, float, bool) mà không cần khai báo kiểu trước như C++/Java. Đặt chữ `f` ngay trước dấu ngoặc kép cho phép nhúng trực tiếp biến hoặc biểu thức vào trong cặp `{...}`.',
    syntaxBreakdown: [
      { token: 'model = "GPT"', meaningVi: 'Gán chuỗi ký tự (str) vào biến model bằng dấu =' },
      { token: 'epochs = 10 / lr = 0.001', meaningVi: 'Số nguyên (int) và số thực dấu phẩy động (float)' },
      { token: 'f"...{var}..."', meaningVi: 'f-string: chèn giá trị biến trực tiếp, nhanh và sạch nhất trong Python 3' },
    ],
    aiConnectionVi:
      'Khi train mô hình AI, bạn sẽ dùng f-string liên tục để in log mỗi vòng lặp như `f"Epoch {e}: loss={loss:.4f}"`.',
    memoryTipVi:
      'Nhớ chữ `f` = format! Thiếu chữ `f` trước dấu ngoặc kép thì Python sẽ in nguyên chữ `{model}` thay vì giá trị biến.',
    vocabTerms: [
      { en: 'Variable Assignment', vi: 'Phép gán biến' },
      { en: 'Dynamic Typing', vi: 'Kiểu dữ liệu động' },
      { en: 'String Interpolation', vi: 'Chèn giá trị vào chuỗi (f-string)' },
    ],
  },
  {
    id: 'py-02',
    order: 2,
    track: 'python-core',
    category: 'Chuỗi (String)',
    title: 'Chuẩn hóa chuỗi: strip, lower, replace, split',
    titleEn: 'String Cleaning Methods',
    difficulty: 'Cơ bản',
    promptVi: 'Xóa khoảng trắng 2 đầu, đưa về chữ thường và tách câu thành danh sách các từ.',
    code: `text = "  Hello AI World!  "
clean = text.strip().lower().replace("!", "")
words = clean.split()
print(words)`,
    outputPreview: `['hello', 'ai', 'world']`,
    conceptTitleVi: 'Method Chaining xử lý văn bản (Text Preprocessing)',
    conceptSummaryVi:
      'Chuỗi trong Python là bất biến (immutable), mỗi phương thức `.strip()`, `.lower()`, `.replace()` trả về một chuỗi mới nên bạn có thể nối đuôi nhau (chaining) rất gọn. `.split()` cắt chuỗi theo khoảng trắng thành một `list` các từ.',
    syntaxBreakdown: [
      { token: '.strip()', meaningVi: 'Cắt bỏ khoảng trắng và ký tự xuống dòng thừa ở 2 đầu chuỗi' },
      { token: '.lower()', meaningVi: 'Chuyển toàn bộ về chữ thường để đồng nhất dữ liệu' },
      { token: '.replace("!", "")', meaningVi: 'Thay thế dấu chấm than bằng chuỗi rỗng (xóa bỏ)' },
      { token: '.split()', meaningVi: 'Tách chuỗi thành list các từ (tokenization cơ bản)' },
    ],
    aiConnectionVi:
      'Đây chính là bước tiền xử lý ngôn ngữ tự nhiên (NLP) trước khi đưa văn bản vào Tokenizer hoặc làm sạch cột chữ trong Pandas.',
    memoryTipVi:
      'Chuỗi không tự thay đổi tại chỗ — luôn phải gán kết quả vào biến như `clean = text.strip()`.',
    vocabTerms: [
      { en: 'Immutable', vi: 'Bất biến (không sửa trực tiếp tại chỗ)' },
      { en: 'Method Chaining', vi: 'Gọi nối tiếp nhiều phương thức bằng dấu chấm' },
      { en: 'Tokenization', vi: 'Tách văn bản thành các đơn vị nhỏ' },
    ],
  },
  {
    id: 'py-03',
    order: 3,
    track: 'python-core',
    category: 'List & Slicing',
    title: 'Tạo List, truy cập chỉ số âm & Slicing',
    titleEn: 'List Indexing & Slicing',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo danh sách điểm số, lấy phần tử cuối bằng chỉ số âm và cắt 3 phần tử đầu tiên.',
    code: `scores = [72, 85, 91, 64, 98]
last_item = scores[-1]
top_three = scores[0:3]
print(last_item, top_three)`,
    outputPreview: `98 [72, 85, 91]`,
    conceptTitleVi: 'Cơ chế đánh số từ 0, chỉ số âm và cắt lát [start:stop]',
    conceptSummaryVi:
      'List lưu nhiều phần tử theo thứ tự trong ngoặc vuông `[...]`. Chỉ số bắt đầu từ `0` tính từ trái sang, và `-1` là phần tử cuối cùng. Cú pháp cắt lát `[start:stop]` lấy từ `start` đến `stop - 1` (KHÔNG bao gồm `stop`).',
    syntaxBreakdown: [
      { token: 'scores[-1]', meaningVi: 'Lấy phần tử cuối cùng mà không cần biết độ dài list' },
      { token: 'scores[0:3]', meaningVi: 'Lấy các vị trí 0, 1, 2 (tổng cộng 3 phần tử)' },
      { token: 'scores[::-1]', meaningVi: 'Mẹo thêm: bước nhảy -1 giúp đảo ngược toàn bộ list' },
    ],
    aiConnectionVi:
      'Cú pháp `[start:stop:step]` này được dùng y hệt trong **NumPy array**, **Pandas `.iloc[]`** và **PyTorch Tensor** khi chia tập train/test!',
    memoryTipVi:
      'Ghi nhớ quy tắc "nửa mở": `scores[a:b]` luôn cho ra đúng `b - a` phần tử (vd `0:3` → `3 - 0 = 3` phần tử).',
    vocabTerms: [
      { en: 'Zero-based Indexing', vi: 'Đánh chỉ số bắt đầu từ 0' },
      { en: 'Negative Indexing', vi: 'Đánh chỉ số âm từ cuối danh sách' },
      { en: 'Slicing', vi: 'Cắt lát một đoạn liên tiếp' },
    ],
  },
  {
    id: 'py-04',
    order: 4,
    track: 'python-core',
    category: 'List Methods',
    title: 'Thêm, sắp xếp & thống kê cơ bản trên List',
    titleEn: 'List append, len, sum & sorted',
    difficulty: 'Cơ bản',
    promptVi: 'Thêm phần tử mới vào cuối list bằng append, tính trung bình bằng sum/len và sắp xếp giảm dần.',
    code: `nums = [12, 5, 20, 8]
nums.append(15)
avg = sum(nums) / len(nums)
desc = sorted(nums, reverse=True)
print(avg, desc)`,
    outputPreview: `12.0 [20, 15, 12, 8, 5]`,
    conceptTitleVi: 'Phân biệt hàm làm thay đổi tại chỗ (.append) vs trả về bản mới (sorted)',
    conceptSummaryVi:
      '`.append(x)` sửa trực tiếp list gốc (thêm vào cuối). Trong khi đó `sorted(nums)` giữ nguyên list gốc và trả về một list mới đã sắp xếp. `sum()` và `len()` là 2 hàm tích hợp (built-in) cực kỳ hay dùng.',
    syntaxBreakdown: [
      { token: 'nums.append(15)', meaningVi: 'Thêm 1 phần tử vào cuối list tại chỗ (trả về None)' },
      { token: 'sum(nums) / len(nums)', meaningVi: 'Tổng chia cho số lượng = giá trị trung bình' },
      { token: 'sorted(..., reverse=True)', meaningVi: 'Sắp xếp giảm dần mà không làm biến đổi list gốc' },
    ],
    aiConnectionVi:
      'Thường dùng để tích lũy `loss_history.append(loss)` qua từng epoch và tính trung bình đánh giá.',
    memoryTipVi:
      'Đừng bao giờ viết `nums = nums.append(15)`! Vì `.append()` trả về `None`, viết thế sẽ xóa sạch list của bạn.',
    vocabTerms: [
      { en: 'In-place Mutation', vi: 'Thay đổi trực tiếp trên dữ liệu gốc' },
      { en: 'Built-in Function', vi: 'Hàm có sẵn của Python (len, sum, min, max, sorted)' },
    ],
  },
  {
    id: 'py-05',
    order: 5,
    track: 'python-core',
    category: 'Tuple & Unpacking',
    title: 'Tuple bất biến & Giải nén (Unpacking)',
    titleEn: 'Tuple & Unpacking',
    difficulty: 'Cơ bản',
    promptVi: 'Khai báo kích thước ảnh bằng Tuple và giải nén thành 3 biến height, width, channels.',
    code: `img_shape = (224, 224, 3)
height, width, channels = img_shape
print(f"{height}x{width}, RGB={channels}")`,
    outputPreview: `224x224, RGB=3`,
    conceptTitleVi: 'Tuple (ngoặc tròn) và kỹ thuật Unpacking cực phổ biến trong AI',
    conceptSummaryVi:
      'Tuple `(...)` giống List nhưng **không thể sửa đổi** sau khi tạo — dùng cho dữ liệu cố định như tọa độ `(x, y)` hay kích thước ma trận `df.shape`. Unpacking cho phép tách nhanh các phần tử ra thành nhiều biến trong 1 dòng.',
    syntaxBreakdown: [
      { token: '(224, 224, 3)', meaningVi: 'Tuple 3 phần tử cố định (nhanh và tiết kiệm RAM hơn list)' },
      { token: 'h, w, c = img_shape', meaningVi: 'Unpacking: gán lần lượt từng phần tử vào 3 biến riêng' },
    ],
    aiConnectionVi:
      'Bạn sẽ gặp Unpacking ở mọi nơi trong AI: `rows, cols = df.shape`, `X_train, X_test, y_train, y_test = train_test_split(X, y)`!',
    memoryTipVi:
      'Số biến bên trái dấu `=` phải khớp chính xác số phần tử trong Tuple (nếu không sẽ báo `ValueError: too many values to unpack`).',
    vocabTerms: [
      { en: 'Tuple', vi: 'Bộ dữ liệu có thứ tự và bất biến' },
      { en: 'Tuple Unpacking', vi: 'Giải nén nhiều giá trị vào nhiều biến cùng lúc' },
    ],
  },
  {
    id: 'py-06',
    order: 6,
    track: 'python-core',
    category: 'Dictionary',
    title: 'Dictionary (Key-Value) & truy cập an toàn .get()',
    titleEn: 'Dictionary & Safe .get()',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo dict cấu hình hyperparameters, thêm khóa mới, đọc khóa an toàn bằng .get() và duyệt .items().',
    code: `config = {"lr": 0.01, "batch_size": 32}
config["epochs"] = 20
dropout = config.get("dropout", 0.1)
for k, v in config.items():
    print(f"{k}: {v}")`,
    outputPreview: `lr: 0.01
batch_size: 32
epochs: 20`,
    conceptTitleVi: 'Cấu trúc Khóa–Giá trị (Hash Map) — Xương sống của JSON & DataFrame',
    conceptSummaryVi:
      'Dictionary lưu cặp `key: value` trong ngoặc nhọn `{}` với tốc độ tra cứu tức thì O(1). Dùng `dict.get(key, default)` giúp không bao giờ bị crash lỗi `KeyError` nếu khóa đó chưa tồn tại.',
    syntaxBreakdown: [
      { token: 'config["epochs"] = 20', meaningVi: 'Thêm cặp key-value mới (hoặc cập nhật nếu key đã có)' },
      { token: '.get("dropout", 0.1)', meaningVi: 'Lấy giá trị của "dropout", nếu không có thì trả về mặc định 0.1' },
      { token: 'for k, v in config.items():', meaningVi: 'Duyệt đồng thời cả khóa (k) và giá trị (v)' },
    ],
    aiConnectionVi:
      'Mọi API gọi LLM (Gemini/OpenAI), file JSON, từ điển token (vocabulary), và cách khởi tạo `pd.DataFrame(dict)` đều dùng Dictionary!',
    memoryTipVi:
      'Ưu tiên `.get(key, default)` thay vì `d[key]` khi đọc dữ liệu từ JSON hoặc API bên ngoài để tránh lỗi crash.',
    vocabTerms: [
      { en: 'Key-Value Pair', vi: 'Cặp khóa - giá trị' },
      { en: 'Default Fallback', vi: 'Giá trị mặc định dự phòng khi không tìm thấy khóa' },
    ],
  },
  {
    id: 'py-07',
    order: 7,
    track: 'python-core',
    category: 'Set (Tập hợp)',
    title: 'Set loại bỏ trùng lặp & tìm phần tử chung',
    titleEn: 'Set Deduplication & Intersection',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng set() để khử các nhãn trùng lặp và tìm giao nhau giữa 2 tập nhãn bằng toán tử &.',
    code: `tags = ["ai", "ml", "ai", "python", "ml"]
unique_tags = set(tags)
common = unique_tags & {"python", "sql", "ai"}
print(len(unique_tags), common)`,
    outputPreview: `3 {'ai', 'python'}`,
    conceptTitleVi: 'Set — Tập hợp không trùng lặp & kiểm tra tồn tại siêu nhanh',
    conceptSummaryVi:
      'Set tự động loại bỏ mọi phần tử trùng lặp và cho phép kiểm tra `x in my_set` nhanh gấp hàng nghìn lần so với tìm trong List lớn. Hỗ trợ các phép toán tập hợp: `&` (giao), `|` (hợp), `-` (hiệu).',
    syntaxBreakdown: [
      { token: 'set(tags)', meaningVi: 'Chuyển list thành tập hợp các giá trị duy nhất' },
      { token: 'set_a & set_b', meaningVi: 'Phép giao (intersection): lấy các phần tử có mặt ở cả 2 tập' },
    ],
    aiConnectionVi:
      'Dùng để xây bộ từ vựng duy nhất (`vocab = set(words)`) hoặc kiểm tra rò rỉ dữ liệu giữa tập Train và Test (`set(train_ids) & set(test_ids)`).',
    memoryTipVi:
      'Để tạo set rỗng phải viết `set()`, KHÔNG viết `{}` vì `{}` là Dictionary rỗng!',
    vocabTerms: [
      { en: 'Deduplication', vi: 'Loại bỏ dữ liệu trùng lặp' },
      { en: 'Intersection', vi: 'Phép giao giữa hai tập hợp' },
    ],
  },
  {
    id: 'py-08',
    order: 8,
    track: 'python-core',
    category: 'Điều kiện (Conditionals)',
    title: 'Rẽ nhánh if / elif / else phân loại kết quả',
    titleEn: 'if / elif / else Branching',
    difficulty: 'Cơ bản',
    promptVi: 'Viết cấu trúc if/elif/else gán nhãn "High", "Medium" hoặc "Low" dựa trên điểm xác suất prob.',
    code: `prob = 0.82
if prob >= 0.8:
    label = "High"
elif prob >= 0.5:
    label = "Medium"
else:
    label = "Low"
print(label)`,
    outputPreview: `High`,
    conceptTitleVi: 'Cấu trúc điều kiện & Quy tắc thụt lề 4 khoảng trắng của Python',
    conceptSummaryVi:
      'Python KHÔNG dùng ngoặc nhọn `{}` để nhóm khối lệnh mà dùng dấu hai chấm `:` kết hợp **thụt lề 4 spaces** (Indentation). Các nhánh `if → elif → else` kiểm tra từ trên xuống và dừng ngay ở nhánh đầu tiên đúng.',
    syntaxBreakdown: [
      { token: 'if prob >= 0.8:', meaningVi: 'Điều kiện đầu tiên, kết thúc bắt buộc bằng dấu :' },
      { token: 'elif prob >= 0.5:', meaningVi: 'Viết tắt của else-if, chỉ chạy khi nhánh trên sai' },
      { token: '    label = ...', meaningVi: 'Thụt lề đúng 4 khoảng trắng để chỉ khối lệnh con' },
    ],
    aiConnectionVi:
      'Dùng để đặt ngưỡng quyết định (Decision Threshold) cho mô hình phân loại: xác suất >= 0.5 thì dự đoán Spam, ngược lại là Bình thường.',
    memoryTipVi:
      'Trong Python là `elif`, KHÔNG phải `else if`! Và luôn kiểm tra dấu `:` ở cuối dòng `if/elif/else`.',
    vocabTerms: [
      { en: 'Indentation', vi: 'Thụt lề đầu dòng (định nghĩa khối lệnh trong Python)' },
      { en: 'Threshold', vi: 'Ngưỡng phân loại quyết định' },
    ],
  },
  {
    id: 'py-09',
    order: 9,
    track: 'python-core',
    category: 'Vòng lặp (Loops)',
    title: 'Vòng lặp for kết hợp range() và cộng dồn',
    titleEn: 'for Loop with range()',
    difficulty: 'Cơ bản',
    promptVi: 'Lặp qua 5 epoch (1 đến 5) bằng range(1, 6), giảm dần loss và in ra từng bước.',
    code: `loss = 1.0
for epoch in range(1, 6):
    loss *= 0.8
    print(f"Epoch {epoch}: {loss:.3f}")`,
    outputPreview: `Epoch 1: 0.800
Epoch 2: 0.640
Epoch 3: 0.512
Epoch 4: 0.410
Epoch 5: 0.328`,
    conceptTitleVi: 'Vòng lặp xác định for & định dạng số thập phân :.3f',
    conceptSummaryVi:
      '`range(1, 6)` sinh ra dãy số `1, 2, 3, 4, 5` (luôn dừng trước số cuối 1 đơn vị). Toán tử `loss *= 0.8` là cách viết gọn của `loss = loss * 0.8`. Định dạng `{loss:.3f}` làm tròn đẹp đúng 3 chữ số thập phân.',
    syntaxBreakdown: [
      { token: 'range(1, 6)', meaningVi: 'Sinh dãy số nguyên từ 1 đến 5 (không gồm 6)' },
      { token: 'loss *= 0.8', meaningVi: 'Nhân biến loss với 0.8 rồi gán ngược lại vào loss' },
      { token: '{loss:.3f}', meaningVi: 'Hiển thị số thực với chính xác 3 số sau dấu phẩy' },
    ],
    aiConnectionVi:
      'Đây chính là khung sườn của **Training Loop** trong PyTorch — lặp qua từng Epoch để cập nhật trọng số và giảm dần Loss!',
    memoryTipVi:
      'Nhớ `range(n)` chạy `0 .. n-1` (n lần), còn `range(1, n+1)` chạy `1 .. n`.',
    vocabTerms: [
      { en: 'Iteration', vi: 'Một lượt lặp qua phần tử' },
      { en: 'Training Loop', vi: 'Vòng lặp huấn luyện mô hình qua các epoch' },
    ],
  },
  {
    id: 'py-10',
    order: 10,
    track: 'python-core',
    category: 'Vòng lặp nâng cao',
    title: 'Duyệt thông minh với enumerate() và zip()',
    titleEn: 'Pythonic Loops: enumerate & zip',
    difficulty: 'Trung bình',
    promptVi: 'Dùng zip() ghép song song danh sách tên và điểm, kèm enumerate() để lấy số thứ tự bắt đầu từ 1.',
    code: `names = ["An", "Binh", "Chi"]
scores = [88, 95, 79]
for i, (name, score) in enumerate(zip(names, scores), start=1):
    print(f"{i}. {name} -> {score}")`,
    outputPreview: `1. An -> 88
2. Binh -> 95
3. Chi -> 79`,
    conceptTitleVi: 'Viết vòng lặp chuẩn Pythonic thay vì dùng range(len(...))',
    conceptSummaryVi:
      'Người mới hay viết `for i in range(len(names)): names[i]` rất rườm rà. Python cung cấp `zip(a, b)` để ghép cặp 2 danh sách song song và `enumerate(iterable, start=1)` để tự đính kèm chỉ số thứ tự.',
    syntaxBreakdown: [
      { token: 'zip(names, scores)', meaningVi: 'Ghép từng cặp ("An", 88), ("Binh", 95), ("Chi", 79)' },
      { token: 'enumerate(..., start=1)', meaningVi: 'Gắn thêm số thứ tự 1, 2, 3 cho mỗi cặp' },
      { token: 'i, (name, score)', meaningVi: 'Unpacking lồng nhau cực gọn gàng' },
    ],
    aiConnectionVi:
      'Trong PyTorch DataLoader bạn viết `for batch_idx, (X, y) in enumerate(loader):` y hệt mẫu này!',
    memoryTipVi:
      'Cứ thấy mình định viết `for i in range(len(x)):`, hãy dừng lại và nghĩ ngay tới `enumerate()` hoặc `zip()`!',
    vocabTerms: [
      { en: 'Pythonic', vi: 'Phong cách viết code tự nhiên, ngắn gọn chuẩn Python' },
      { en: 'Iterable', vi: 'Đối tượng có thể duyệt qua từng phần tử bằng vòng lặp' },
    ],
  },
  {
    id: 'py-11',
    order: 11,
    track: 'python-core',
    category: 'List Comprehension',
    title: 'List Comprehension biến đổi & lọc chỉ trong 1 dòng',
    titleEn: 'List Comprehension with Filter',
    difficulty: 'Trung bình',
    promptVi: 'Dùng List Comprehension bình phương các số chẵn từ danh sách nums trong đúng 1 dòng.',
    code: `nums = [1, 2, 3, 4, 5, 6]
even_sq = [x ** 2 for x in nums if x % 2 == 0]
print(even_sq)`,
    outputPreview: `[4, 16, 36]`,
    conceptTitleVi: 'List Comprehension — Vũ khí ngắn gọn & chạy nhanh hơn for thường',
    conceptSummaryVi:
      'Cú pháp `[biểu_thức for phần_tử in tập_dữ_liệu if điều_kiện]` gom gọn 4 dòng `result = []` + `for` + `if` + `append` thành 1 dòng duy nhất, vừa dễ đọc vừa tối ưu tốc độ ở tầng C của Python.',
    syntaxBreakdown: [
      { token: 'x ** 2', meaningVi: 'Phép lũy thừa (x mũ 2 — dùng ** chứ không phải ^)' },
      { token: 'for x in nums', meaningVi: 'Duyệt lần lượt từng phần tử x trong nums' },
      { token: 'if x % 2 == 0', meaningVi: 'Chỉ giữ lại các số chia hết cho 2 (dư 0)' },
    ],
    aiConnectionVi:
      'Dùng cực nhiều khi làm sạch tên cột Pandas (`[c.strip().lower() for c in df.columns]`) hoặc lọc danh sách file ảnh trong dataset.',
    memoryTipVi:
      'Đọc từ giữa ra: "Với mỗi `x` trong `nums`, nếu `x` chẵn, thì lấy `x ** 2`".',
    vocabTerms: [
      { en: 'List Comprehension', vi: 'Biểu thức tạo danh sách rút gọn trong 1 dòng' },
      { en: 'Modulo Operator (%)', vi: 'Phép chia lấy phần dư' },
    ],
  },
  {
    id: 'py-12',
    order: 12,
    track: 'python-core',
    category: 'Hàm (Functions)',
    title: 'Định nghĩa hàm def với tham số mặc định & return',
    titleEn: 'Function Definition & Default Parameter',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm tính điểm F1 hoặc chuẩn hóa giá trị theo min/max với tham số mặc định, rồi trả về kết quả.',
    code: `def normalize(val, min_v=0.0, max_v=100.0):
    return (val - min_v) / (max_v - min_v)

print(normalize(75))
print(normalize(5, 0, 10))`,
    outputPreview: `0.75
0.5`,
    conceptTitleVi: 'Hàm tái sử dụng (def), Default Arguments & Return',
    conceptSummaryVi:
      'Hàm đóng gói một đoạn logic để gọi lại nhiều lần không cần copy-paste. Tham số có sẵn `= giá_trị` là tham số mặc định (không truyền thì tự dùng giá trị đó). Lệnh `return` gửi kết quả ra ngoài để dùng tiếp (khác với `print` chỉ hiện lên màn hình).',
    syntaxBreakdown: [
      { token: 'def normalize(...):', meaningVi: 'Từ khóa def khai báo hàm mới' },
      { token: 'min_v=0.0, max_v=100.0', meaningVi: 'Tham số mặc định giúp gọi hàm linh hoạt' },
      { token: 'return ...', meaningVi: 'Trả kết quả về nơi gọi hàm và kết thúc hàm' },
    ],
    aiConnectionVi:
      'Công thức `(x - min) / (max - min)` bạn vừa gõ chính là **Min-Max Normalization** — đưa mọi đặc trưng số về thang `[0, 1]` trước khi đưa vào Neural Network!',
    memoryTipVi:
      'Nếu quên viết `return`, hàm Python sẽ âm thầm trả về `None`!',
    vocabTerms: [
      { en: 'Default Argument', vi: 'Tham số có giá trị mặc định' },
      { en: 'Return Value', vi: 'Giá trị trả về của hàm' },
      { en: 'Min-Max Scaling', vi: 'Chuẩn hóa dữ liệu về đoạn [0, 1]' },
    ],
  },
  {
    id: 'py-13',
    order: 13,
    track: 'python-core',
    category: 'Hàm Lambda',
    title: 'Hàm ẩn danh lambda kết hợp sorted(key=...)',
    titleEn: 'Lambda Function with sorted()',
    difficulty: 'Trung bình',
    promptVi: 'Sắp xếp danh sách các mô hình (dict) theo độ chính xác acc giảm dần bằng hàm lambda.',
    code: `models = [{"name": "KNN", "acc": 0.81}, {"name": "RF", "acc": 0.92}]
best = sorted(models, key=lambda m: m["acc"], reverse=True)
print(best[0]["name"])`,
    outputPreview: `RF`,
    conceptTitleVi: 'Lambda — Hàm siêu ngắn 1 dòng không cần đặt tên',
    conceptSummaryVi:
      '`lambda tham_số: biểu_thức` tạo nhanh một hàm nhỏ chỉ dùng 1 lần ngay tại chỗ, thường truyền vào `key=` của `sorted()`, `max()`, `min()` hoặc `.apply()` trong Pandas.',
    syntaxBreakdown: [
      { token: 'lambda m: m["acc"]', meaningVi: 'Nhận vào 1 dict m, trả về giá trị m["acc"] để làm tiêu chí so sánh' },
      { token: 'key=...', meaningVi: 'Chỉ cho sorted() biết cần so sánh theo thuộc tính nào' },
      { token: 'best[0]["name"]', meaningVi: 'Lấy tên của mô hình đứng đầu bảng sau khi sắp xếp' },
    ],
    aiConnectionVi:
      'Trong Pandas bạn sẽ dùng `df["Price"].apply(lambda x: x * 25000)` để biến đổi nhanh từng ô của cột.',
    memoryTipVi:
      'Lambda chỉ nên viết 1 biểu thức đơn giản. Nếu logic dài hơn 1 dòng, hãy dùng `def` cho dễ đọc!',
    vocabTerms: [
      { en: 'Anonymous Function (Lambda)', vi: 'Hàm ẩn danh viết gọn trên 1 dòng' },
      { en: 'Callback / Key Function', vi: 'Hàm truyền làm tham số cho hàm khác' },
    ],
  },
  {
    id: 'py-14',
    order: 14,
    track: 'python-core',
    category: 'Xử lý lỗi & File',
    title: 'Đọc/ghi an toàn với try/except và chuyển kiểu',
    titleEn: 'Exception Handling (try / except)',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm chuyển chuỗi sang float an toàn: nếu dữ liệu bẩn gây ValueError thì trả về 0.0.',
    code: `def safe_float(raw):
    try:
        return float(raw)
    except ValueError:
        return 0.0

print(safe_float("3.14"), safe_float("N/A"))`,
    outputPreview: `3.14 0.0`,
    conceptTitleVi: 'Bắt lỗi try / except giúp pipeline dữ liệu không chết giữa chừng',
    conceptSummaryVi:
      'Khi xử lý 100.000 dòng dữ liệu ngoài đời thực, chỉ cần 1 dòng ghi `"N/A"` thay vì số là cả chương trình sẽ văng lỗi `ValueError` và dừng đột ngột. Khối `try/except` bắt chính xác loại lỗi đó và trả về giá trị dự phòng an toàn.',
    syntaxBreakdown: [
      { token: 'try:', meaningVi: 'Thử chạy đoạn code có rủi ro phát sinh lỗi' },
      { token: 'except ValueError:', meaningVi: 'Bắt đúng lỗi sai định dạng giá trị (tránh bắt mù tất cả lỗi)' },
    ],
    aiConnectionVi:
      'Rất quan trọng khi gọi API LLM (bắt timeout/rate limit), crawl dữ liệu web, hoặc parse các file CSV/JSON bẩn.',
    memoryTipVi:
      'Luôn ghi rõ loại lỗi sau `except` (như `ValueError`, `KeyError`, `FileNotFoundError`) thay vì để trống `except:`.',
    vocabTerms: [
      { en: 'Exception Handling', vi: 'Xử lý ngoại lệ / bắt lỗi an toàn' },
      { en: 'Graceful Fallback', vi: 'Xử lý dự phòng êm đẹp không sập chương trình' },
    ],
  },
  {
    id: 'py-15',
    order: 15,
    track: 'python-core',
    category: 'OOP Cơ bản',
    title: 'Tạo Class, __init__ và phương thức (self)',
    titleEn: 'Class, Constructor __init__ & self',
    difficulty: 'Trung bình',
    promptVi: 'Tạo class Dataset lưu tên và danh sách mẫu, có phương thức size() trả về số lượng mẫu.',
    code: `class Dataset:
    def __init__(self, name, items):
        self.name = name
        self.items = items

    def size(self):
        return len(self.items)

ds = Dataset("Cats", [1, 2, 3])
print(ds.name, ds.size())`,
    outputPreview: `Cats 3`,
    conceptTitleVi: 'Lập trình hướng đối tượng (Class) — Nền tảng của PyTorch & Scikit-Learn',
    conceptSummaryVi:
      'Class là "bản thiết kế" gộp dữ liệu (`self.name`, `self.items`) và hành vi (`size()`) lại làm một. `__init__` tự động chạy khi bạn tạo đối tượng mới. Tham số `self` đại diện cho chính đối tượng cụ thể đang gọi hàm.',
    syntaxBreakdown: [
      { token: 'class Dataset:', meaningVi: 'Khai báo lớp mới (quy ước viết hoa chữ cái đầu PascalCase)' },
      { token: 'def __init__(self, ...):', meaningVi: 'Hàm khởi tạo (constructor) với 2 dấu gạch dưới mỗi bên' },
      { token: 'self.items = items', meaningVi: 'Lưu dữ liệu thành thuộc tính riêng của đối tượng này' },
    ],
    aiConnectionVi:
      'Trong PyTorch, MỌI mạng nơ-ron bạn viết đều bắt đầu bằng `class MyModel(nn.Module): def __init__(self): ... def forward(self, x): ...`!',
    memoryTipVi:
      'Mọi phương thức bên trong `class` luôn có `self` là tham số đầu tiên, nhưng lúc gọi `ds.size()` thì KHÔNG cần truyền `self`.',
    vocabTerms: [
      { en: 'Class / Instance', vi: 'Lớp thiết kế / Thực thể đối tượng tạo ra từ lớp' },
      { en: 'Constructor (__init__)', vi: 'Hàm khởi tạo thuộc tính ban đầu' },
    ],
  },
  {
    id: 'py-16',
    order: 16,
    track: 'python-core',
    category: 'File & JSON',
    title: 'Đọc/Ghi JSON chuẩn bằng khối with open()',
    titleEn: 'Context Manager (with open) & JSON',
    difficulty: 'Trung bình',
    promptVi: 'Import json, mở file "meta.json" ở chế độ ghi UTF-8 bằng with open() và lưu dict bằng json.dump.',
    code: `import json
meta = {"model": "ResNet", "acc": 0.94}
with open("meta.json", "w", encoding="utf-8") as f:
    json.dump(meta, f, indent=2)`,
    outputPreview: `# Đã lưu file meta.json đẹp gọn, tự động đóng file an toàn`,
    conceptTitleVi: 'Context Manager (with) tự động giải phóng tài nguyên',
    conceptSummaryVi:
      'Dùng `with open(...) as f:` đảm bảo Python **tự động đóng file** ngay khi thoát khỏi khối thụt lề — kể cả khi bên trong xảy ra lỗi. Tham số `encoding="utf-8"` đảm bảo không lỗi font tiếng Việt trên Windows.',
    syntaxBreakdown: [
      { token: 'with open(..., "w") as f:', meaningVi: 'Mở file ở chế độ ghi ("w" = write, "r" = read)' },
      { token: 'encoding="utf-8"', meaningVi: 'Chuẩn mã hóa hỗ trợ đầy đủ tiếng Việt & ký tự đặc biệt' },
      { token: 'json.dump(meta, f, indent=2)', meaningVi: 'Ghi dict ra file JSON có thụt lề 2 space dễ đọc' },
    ],
    aiConnectionVi:
      'Dùng để lưu file cấu hình mô hình, lưu log đánh giá (metrics) hoặc đọc tập dữ liệu huấn luyện LLM dạng JSON/JSONL.',
    memoryTipVi:
      'Nhớ cặp đối xứng: `json.dump / json.load` làm việc với **file**, còn `json.dumps / json.loads` (có chữ `s` = string) làm việc với **chuỗi**.',
    vocabTerms: [
      { en: 'Context Manager', vi: 'Trình quản lý ngữ cảnh (with) tự đóng tài nguyên' },
      { en: 'Serialization', vi: 'Chuyển đối tượng Python thành chuỗi/file JSON để lưu trữ' },
    ],
  },

  // =========================================================================
  // TRACK 2: NUMPY FOR AI (10 drills)
  // =========================================================================
  {
    id: 'np-01',
    order: 17,
    track: 'numpy',
    category: 'Khởi tạo mảng',
    title: 'Tạo mảng NumPy 2D & kiểm tra shape, ndim, dtype',
    titleEn: 'NumPy 2D Array, Shape & Dtype',
    difficulty: 'Cơ bản',
    promptVi: 'Import numpy as np, tạo ma trận 2x3 và in ra shape, số chiều (ndim) và kiểu dữ liệu (dtype).',
    code: `import numpy as np
arr = np.array([[1, 2, 3], [4, 5, 6]])
print(arr.shape, arr.ndim, arr.dtype)`,
    outputPreview: `(2, 3) 2 int64`,
    conceptTitleVi: 'ndarray — Khối dữ liệu tốc độ C đứng sau toàn bộ hệ sinh thái AI',
    conceptSummaryVi:
      'Khác với Python `list` chứa con trỏ rải rác trong RAM, mảng `np.ndarray` xếp các số cùng kiểu liền kề nhau trong bộ nhớ nên tính toán nhanh hơn gấp 50–100 lần. Ba thuộc tính quan trọng nhất luôn phải kiểm tra là `.shape` (kích thước), `.ndim` (số chiều) và `.dtype` (kiểu số).',
    syntaxBreakdown: [
      { token: 'import numpy as np', meaningVi: 'Quy ước chuẩn quốc tế đặt bí danh np cho NumPy' },
      { token: 'arr.shape', meaningVi: 'Trả về (2, 3) = 2 hàng, 3 cột' },
      { token: 'arr.ndim / arr.dtype', meaningVi: 'Số chiều (2 = ma trận 2D) và kiểu phần tử (int64/float32)' },
    ],
    aiConnectionVi:
      'Pandas DataFrame, ảnh OpenCV, Scikit-Learn và PyTorch Tensor đều dùng chung tư duy `shape` (vd ảnh màu có shape `(H, W, 3)`).',
    memoryTipVi:
      '90% bug trong Deep Learning là lệch `.shape` — hãy tập thói quen in `arr.shape` đầu tiên mỗi khi debug!',
    vocabTerms: [
      { en: 'ndarray (N-dimensional array)', vi: 'Mảng đa chiều đồng nhất kiểu dữ liệu' },
      { en: 'Shape / Dimensions', vi: 'Kích thước theo từng chiều (hàng, cột...)' },
    ],
  },
  {
    id: 'np-02',
    order: 18,
    track: 'numpy',
    category: 'Tạo mảng nhanh',
    title: 'Khởi tạo nhanh với zeros, ones, arange & linspace',
    titleEn: 'Array Creation: zeros, arange & linspace',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo ma trận 2x3 toàn số 0, dãy bước nhảy đều bằng arange và 5 điểm chia đều từ 0 đến 1 bằng linspace.',
    code: `import numpy as np
z = np.zeros((2, 3))
a = np.arange(0, 10, 2)
lin = np.linspace(0, 1, 5)
print(a, lin)`,
    outputPreview: `[0 2 4 6 8] [0.   0.25 0.5  0.75 1.  ]`,
    conceptTitleVi: 'Phân biệt arange (biết bước nhảy) vs linspace (biết số lượng điểm)',
    conceptSummaryVi:
      '`np.zeros((hàng, cột))` thường dùng khởi tạo mảng rỗng/bias. `np.arange(start, stop, step)` giống `range()` nhưng ra mảng NumPy (không lấy stop). `np.linspace(start, stop, num)` chia đoạn `[start, stop]` thành đúng `num` điểm cách đều nhau (CÓ lấy cả 2 đầu).',
    syntaxBreakdown: [
      { token: 'np.zeros((2, 3))', meaningVi: 'Nhớ truyền shape là 1 tuple (2, 3) nên có 2 cặp ngoặc tròn' },
      { token: 'np.arange(0, 10, 2)', meaningVi: 'Bắt đầu 0, nhỏ hơn 10, bước nhảy 2 → [0, 2, 4, 6, 8]' },
      { token: 'np.linspace(0, 1, 5)', meaningVi: 'Đúng 5 mốc chia đều từ 0.0 đến 1.0' },
    ],
    aiConnectionVi:
      '`np.zeros` dùng khởi tạo trọng số/bias; `np.linspace` cực hay dùng để vẽ đường cong hàm kích hoạt hoặc tìm siêu tham số.',
    memoryTipVi:
      'Quên ngoặc kép tuple `np.zeros(2, 3)` sẽ báo lỗi TypeError — luôn là `np.zeros((2, 3))`!',
    vocabTerms: [
      { en: 'Linearly Spaced', vi: 'Phân bố cách đều tuyến tính' },
      { en: 'Zero Initialization', vi: 'Khởi tạo bằng toàn số 0' },
    ],
  },
  {
    id: 'np-03',
    order: 19,
    track: 'numpy',
    category: 'Indexing & Slicing 2D',
    title: 'Cắt lát ma trận 2D: arr[hàng, cột]',
    titleEn: '2D Matrix Indexing & Slicing',
    difficulty: 'Cơ bản',
    promptVi: 'Từ ma trận 3x3, lấy phần tử ở hàng 1 cột 2 và cắt lấy toàn bộ cột cuối cùng.',
    code: `import numpy as np
m = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
val = m[1, 2]
last_col = m[:, -1]
print(val, last_col)`,
    outputPreview: `6 [3 6 9]`,
    conceptTitleVi: 'Cú pháp vàng 2 chiều: [lát_hàng, lát_cột]',
    conceptSummaryVi:
      'Trong NumPy, dấu phẩy `,` ngăn cách các chiều: trước dấu phẩy là **hàng (axis 0)**, sau dấu phẩy là **cột (axis 1)**. Dấu hai chấm đứng một mình `:` nghĩa là "lấy tất cả". Vậy `m[:, -1]` = "tất cả các hàng, chỉ lấy cột cuối cùng".',
    syntaxBreakdown: [
      { token: 'm[1, 2]', meaningVi: 'Hàng chỉ số 1 (dòng thứ 2), cột chỉ số 2 (cột thứ 3) → 6' },
      { token: 'm[:, -1]', meaningVi: 'Tất cả hàng (:), cột cuối cùng (-1) → [3, 6, 9]' },
    ],
    aiConnectionVi:
      'Trong Machine Learning, tách Features `X` và Label `y` từ ma trận NumPy thường viết gọn là `X = data[:, :-1]` và `y = data[:, -1]`!',
    memoryTipVi:
      'Luôn đọc theo thứ tự **Hàng trước, Cột sau** (`row, col`) — giống hệt `df.iloc[row, col]` của Pandas.',
    vocabTerms: [
      { en: 'Axis 0 / Axis 1', vi: 'Trục hàng (dọc) / Trục cột (ngang)' },
      { en: '2D Slicing', vi: 'Cắt lát trên mảng hai chiều' },
    ],
  },
  {
    id: 'np-04',
    order: 20,
    track: 'numpy',
    category: 'Vectorization & Broadcasting',
    title: 'Phép toán Vector hóa & Broadcasting (không cần for)',
    titleEn: 'Vectorization & Broadcasting',
    difficulty: 'Trung bình',
    promptVi: 'Nhân toàn bộ mảng giá với 1.1 (thuế 10%) và cộng thêm phí ship 5 mà không dùng vòng lặp for.',
    code: `import numpy as np
prices = np.array([100, 200, 300])
final_prices = prices * 1.1 + 5
print(final_prices)`,
    outputPreview: `[115. 225. 335.]`,
    conceptTitleVi: 'Vectorization & Broadcasting — Bí quyết tốc độ của AI hiện đại',
    conceptSummaryVi:
      'Thay vì chạy vòng lặp `for` từng phần tử chậm chạp trong Python, NumPy tự động "phủ rộng" (broadcast) số đơn lẻ `1.1` và `5` lên toàn bộ mảng và tính toán song song ở cấp độ C/SIMD.',
    syntaxBreakdown: [
      { token: 'prices * 1.1', meaningVi: 'Nhân từng phần tử với 1.1 cùng một lúc (element-wise)' },
      { token: '+ 5', meaningVi: 'Broadcasting: tự mở rộng số 5 thành [5, 5, 5] để cộng' },
    ],
    aiConnectionVi:
      'Cộng vector `bias` vào cả batch dữ liệu trong Neural Network (`Z = X @ W + b`) hoạt động nhờ chính cơ chế Broadcasting này!',
    memoryTipVi:
      'Trong NumPy/Pandas, nếu thấy mình định viết vòng lặp `for` để cộng/nhân từng phần tử → dừng ngay và dùng phép toán trực tiếp trên mảng!',
    vocabTerms: [
      { en: 'Vectorization', vi: 'Tính toán đồng loạt trên toàn bộ mảng không cần for' },
      { en: 'Broadcasting', vi: 'Tự động khớp kích thước mảng nhỏ vào mảng lớn khi tính toán' },
    ],
  },
  {
    id: 'np-05',
    order: 21,
    track: 'numpy',
    category: 'Biến đổi hình dạng',
    title: 'Đổi kích thước mảng với reshape(-1, ...)',
    titleEn: 'Reshaping Arrays with -1',
    difficulty: 'Trung bình',
    promptVi: 'Tạo mảng 12 số từ 0..11 rồi đổi sang ma trận 3 hàng bằng reshape(3, -1).',
    code: `import numpy as np
x = np.arange(12)
mat = x.reshape(3, -1)
print(mat.shape)
print(mat)`,
    outputPreview: `(3, 4)
[[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]`,
    conceptTitleVi: 'Mẹo số -1 trong reshape: để NumPy tự tính chiều còn lại',
    conceptSummaryVi:
      '`reshape()` thay đổi hình dạng mảng mà giữ nguyên tổng số phần tử (12 phần tử = 3×4 = 2×6 = 12×1). Khi viết `-1` ở một chiều, NumPy sẽ tự chia `12 / 3 = 4` giúp bạn không cần nhẩm tay.',
    syntaxBreakdown: [
      { token: 'np.arange(12)', meaningVi: 'Tạo mảng 1 chiều gồm 12 số: 0 đến 11' },
      { token: '.reshape(3, -1)', meaningVi: 'Ép thành 3 hàng, số cột tự tính = 4' },
    ],
    aiConnectionVi:
      'Scikit-Learn luôn bắt Features `X` phải là mảng 2D — nếu bạn chỉ có 1 đặc trưng (mảng 1D), bạn sẽ gõ `X = x.reshape(-1, 1)` hàng ngày!',
    memoryTipVi:
      'Chỉ được dùng tối đa MỘT số `-1` trong `reshape(...)`, và tổng số phần tử cũ phải chia hết cho các chiều đã biết.',
    vocabTerms: [
      { en: 'Reshape', vi: 'Biến đổi hình dạng (kích thước chiều) của mảng' },
      { en: 'Flatten', vi: 'Duỗi phẳng mảng nhiều chiều thành mảng 1 chiều' },
    ],
  },
  {
    id: 'np-06',
    order: 22,
    track: 'numpy',
    category: 'Lọc & np.where',
    title: 'Lọc Boolean & Phân loại nhanh bằng np.where()',
    titleEn: 'Boolean Masking & np.where()',
    difficulty: 'Trung bình',
    promptVi: 'Dùng np.where() chuyển xác suất >= 0.5 thành 1, nhỏ hơn 0.5 thành 0.',
    code: `import numpy as np
probs = np.array([0.2, 0.75, 0.45, 0.91])
preds = np.where(probs >= 0.5, 1, 0)
print(preds)`,
    outputPreview: `[0 1 0 1]`,
    conceptTitleVi: 'np.where(điều_kiện, nếu_đúng, nếu_sai) — Hàm IF tốc độ siêu thanh',
    conceptSummaryVi:
      '`np.where()` giống hệt hàm `=IF(...)` trong Excel nhưng áp dụng tức thì trên cả triệu phần tử cùng lúc. Rất sạch và dễ đọc hơn nhiều so với viết vòng lặp `if/else`.',
    syntaxBreakdown: [
      { token: 'probs >= 0.5', meaningVi: 'Tạo mặt nạ Boolean: [False, True, False, True]' },
      { token: 'np.where(cond, 1, 0)', meaningVi: 'Chỗ nào True điền 1, chỗ nào False điền 0' },
    ],
    aiConnectionVi:
      'Đây là câu lệnh kinh điển để chuyển đầu ra xác suất của Logistic Regression / Sigmoid thành nhãn nhị phân `0/1` (và cũng dùng tạo cột mới trong Pandas!).',
    memoryTipVi:
      'Nhớ thứ tự 3 tham số y như Excel IF: `(điều_kiện, giá_trị_Đúng, giá_trị_Sai)`.',
    vocabTerms: [
      { en: 'Binary Classification', vi: 'Bài toán phân loại nhị phân (0 hoặc 1)' },
      { en: 'Vectorized Conditional', vi: 'Câu lệnh điều kiện áp dụng hàng loạt' },
    ],
  },
  {
    id: 'np-07',
    order: 23,
    track: 'numpy',
    category: 'Thống kê theo trục (Axis)',
    title: 'Tính tổng & trung bình theo axis=0 (cột) và axis=1 (hàng)',
    titleEn: 'Aggregations along axis=0 & axis=1',
    difficulty: 'Trung bình',
    promptVi: 'Tính điểm trung bình theo từng môn (axis=0) và tổng điểm từng học sinh (axis=1).',
    code: `import numpy as np
scores = np.array([[80, 90], [70, 100], [60, 80]])
col_mean = scores.mean(axis=0)
row_sum = scores.sum(axis=1)
print(col_mean, row_sum)`,
    outputPreview: `[70. 90.] [170 170 140]`,
    conceptTitleVi: 'Hiểu dứt điểm axis=0 và axis=1 để không bao giờ nhầm nữa!',
    conceptSummaryVi:
      'Hãy nhớ quy tắc **"Trục nào bị chọn thì trục đó sẽ bị ÉP BẸP (gộp lại)"**:\n• `axis=0` (trục hàng): ép các hàng gộp xuống → cho ra kết quả cho **từng cột**.\n• `axis=1` (trục cột): ép các cột gộp ngang → cho ra kết quả cho **từng hàng**.',
    syntaxBreakdown: [
      { token: 'scores.mean(axis=0)', meaningVi: 'Gộp dọc theo hàng → trung bình của mỗi cột: [70, 90]' },
      { token: 'scores.sum(axis=1)', meaningVi: 'Gộp ngang theo cột → tổng của mỗi hàng: [170, 170, 140]' },
    ],
    aiConnectionVi:
      'Trong Standardization (chuẩn hóa dữ liệu AI), ta tính `mean(axis=0)` và `std(axis=0)` để chuẩn hóa từng cột đặc trưng riêng biệt.',
    memoryTipVi:
      'Mẹo nhớ nhanh: `axis=0` đi dọc xuống ↓ (tính cho từng cột), `axis=1` đi ngang qua → (tính cho từng hàng).',
    vocabTerms: [
      { en: 'Axis Collapse', vi: 'Gộp/thu gọn dọc theo một trục dữ liệu' },
      { en: 'Mean / Standard Deviation', vi: 'Giá trị trung bình / Độ lệch chuẩn' },
    ],
  },
  {
    id: 'np-08',
    order: 24,
    track: 'numpy',
    category: 'Vị trí cực trị',
    title: 'Tìm vị trí lớn nhất bằng np.argmax()',
    titleEn: 'Finding Predicted Class with np.argmax()',
    difficulty: 'Trung bình',
    promptVi: 'Từ mảng xác suất 3 lớp (Mèo, Chó, Chim), dùng np.argmax() tìm chỉ số lớp có xác suất cao nhất.',
    code: `import numpy as np
classes = ["Cat", "Dog", "Bird"]
probs = np.array([0.12, 0.79, 0.09])
pred_idx = np.argmax(probs)
print(pred_idx, classes[pred_idx])`,
    outputPreview: `1 Dog`,
    conceptTitleVi: 'Phân biệt max() (lấy giá trị) vs argmax() (lấy VỊ TRÍ)',
    conceptSummaryVi:
      '`np.max(probs)` trả về giá trị lớn nhất `0.79`. Còn `np.argmax(probs)` trả về **chỉ số vị trí (index)** của giá trị lớn nhất đó là `1`, để bạn tra ngược ra tên nhãn `"Dog"`.',
    syntaxBreakdown: [
      { token: 'np.argmax(probs)', meaningVi: 'Trả về vị trí (index) của phần tử lớn nhất → 1' },
      { token: 'classes[pred_idx]', meaningVi: 'Dùng chỉ số vừa tìm để lấy tên nhãn tương ứng → "Dog"' },
    ],
    aiConnectionVi:
      'Đầu ra của mọi mô hình phân loại đa lớp (CNN nhận diện ảnh, LLM chọn token tiếp theo) là vector xác suất Softmax — `argmax` chính là bước chọn đáp án cuối cùng!',
    memoryTipVi:
      'Chữ `arg` trong `argmax` / `argmin` là viết tắt của **argument (vị trí/chỉ số)**!',
    vocabTerms: [
      { en: 'Argmax', vi: 'Chỉ số của phần tử đạt giá trị lớn nhất' },
      { en: 'Softmax Output', vi: 'Vector xác suất dự đoán cho các lớp đầu ra' },
    ],
  },
  {
    id: 'np-09',
    order: 25,
    track: 'numpy',
    category: 'Nhân ma trận (Linear Algebra)',
    title: 'Tích vô hướng & Nhân ma trận với toán tử @',
    titleEn: 'Matrix Multiplication (@ / Dot Product)',
    difficulty: 'Thực chiến AI',
    promptVi: 'Tính đầu ra lớp nơ-ron tuyến tính z = X @ W + b bằng toán tử nhân ma trận @.',
    code: `import numpy as np
X = np.array([[1.0, 2.0]])
W = np.array([[0.5], [1.5]])
b = 0.2
z = X @ W + b
print(z)`,
    outputPreview: `[[3.7]]`,
    conceptTitleVi: 'X @ W + b — Phương trình cốt lõi của mọi Mạng Nơ-ron & Transformer!',
    conceptSummaryVi:
      'Toán tử `@` thực hiện **nhân ma trận** (khác với `*` chỉ nhân từng ô tương ứng). Ở đây `(1, 2) @ (2, 1)` tạo ra ma trận `(1, 1)`: `1.0*0.5 + 2.0*1.5 + 0.2 = 3.7`. Điều kiện nhân là cột ma trận trái phải bằng hàng ma trận phải.',
    syntaxBreakdown: [
      { token: 'X @ W', meaningVi: 'Nhân ma trận (tương đương np.matmul(X, W))' },
      { token: '+ b', meaningVi: 'Cộng thêm hệ số điều chỉnh bias' },
    ],
    aiConnectionVi:
      'Toàn bộ Deep Learning, CNN, Attention và GPT đều được xây từ hàng nghìn lớp phép tính `X @ W + b` chạy song song trên GPU!',
    memoryTipVi:
      'Nhớ quy tắc ghép khớp hình dạng: `(A, K) @ (K, B) -> (A, B)` — 2 số ở giữa (`K`) phải bằng nhau!',
    vocabTerms: [
      { en: 'Matrix Multiplication', vi: 'Phép nhân ma trận' },
      { en: 'Dot Product', vi: 'Tích vô hướng giữa hai vector' },
      { en: 'Weights & Bias', vi: 'Trọng số và hệ số thiên lệch' },
    ],
  },
  {
    id: 'np-10',
    order: 26,
    track: 'numpy',
    category: 'Ngẫu nhiên tái lập',
    title: 'Sinh số ngẫu nhiên có kiểm soát với Random Seed',
    titleEn: 'Reproducible Random Numbers (Seed)',
    difficulty: 'Trung bình',
    promptVi: 'Tạo bộ sinh ngẫu nhiên cố định seed=42 bằng np.random.default_rng và tạo mảng 3 số chuẩn tắc.',
    code: `import numpy as np
rng = np.random.default_rng(42)
weights = rng.normal(0, 1, size=(2, 3))
print(weights.shape)`,
    outputPreview: `(2, 3)`,
    conceptTitleVi: 'Random Seed — Bí quyết giúp thí nghiệm AI lặp lại giống hệt nhau',
    conceptSummaryVi:
      'Trọng số ban đầu của mạng nơ-ron và việc xáo trộn dữ liệu train/test đều dùng số ngẫu nhiên. Đặt cố định `seed=42` đảm bảo lần sau bạn (hoặc đồng đội) chạy lại code sẽ nhận được **kết quả giống hệt nhau 100%** để dễ so sánh cải tiến.',
    syntaxBreakdown: [
      { token: 'np.random.default_rng(42)', meaningVi: 'Khởi tạo bộ sinh ngẫu nhiên chuẩn hiện đại với hạt giống 42' },
      { token: 'rng.normal(0, 1, size=(2, 3))', meaningVi: 'Sinh ma trận 2x3 theo phân phối chuẩn (mean=0, std=1)' },
    ],
    aiConnectionVi:
      'Mọi bài báo khoa học AI và cuộc thi Kaggle đều cố định seed (`random_state=42`) để kết quả đáng tin cậy và tái lập được.',
    memoryTipVi:
      'Số `42` chỉ là quy ước vui trong giới lập trình — bạn đặt số nguyên nào cũng được miễn là giữ cố định.',
    vocabTerms: [
      { en: 'Reproducibility', vi: 'Tính tái lập được kết quả thí nghiệm' },
      { en: 'Normal Distribution', vi: 'Phân phối chuẩn (hình chuông)' },
    ],
  },

  // =========================================================================
  // TRACK 3: PANDAS PRACTICAL (10 drills)
  // =========================================================================
  {
    id: 'pd-drill-01',
    order: 27,
    track: 'pandas',
    category: 'Pandas Series',
    title: 'Tạo Series kèm nhãn Index và lọc nhanh',
    titleEn: 'Pandas Series & Boolean Filter',
    difficulty: 'Cơ bản',
    promptVi: 'Import pandas as pd, tạo Series lượng calo 3 ngày từ dict và in ra các ngày > 1800.',
    code: `import pandas as pd
cal = pd.Series({"Day1": 1750, "Day2": 2100, "Day3": 1900})
print(cal[cal > 1800])`,
    outputPreview: `Day2    2100
Day3    1900
dtype: int64`,
    conceptTitleVi: 'Series — Cột dữ liệu 1 chiều có gắn nhãn Index',
    conceptSummaryVi:
      'Khi truyền một Python `dict` vào `pd.Series()`, các key tự động biến thành **Index** (nhãn hàng) và value thành dữ liệu. Bạn lọc trực tiếp bằng `cal[cal > 1800]` mà không cần viết vòng lặp.',
    syntaxBreakdown: [
      { token: 'pd.Series({...})', meaningVi: 'Tạo Series từ dictionary (key -> index)' },
      { token: 'cal[cal > 1800]', meaningVi: 'Lọc chỉ giữ lại các phần tử lớn hơn 1800' },
    ],
    aiConnectionVi:
      'Mỗi cột riêng lẻ khi bạn rút từ DataFrame (`df["Age"]`) hoặc nhãn mục tiêu `y` trong bài toán ML đều là một Pandas Series.',
    memoryTipVi:
      'Nhớ viết hoa chữ `S` trong `pd.Series`!',
    vocabTerms: [
      { en: 'Series', vi: 'Chuỗi dữ liệu 1 chiều có nhãn chỉ mục' },
      { en: 'Custom Index', vi: 'Nhãn chỉ mục tự đặt thay cho số 0, 1, 2' },
    ],
  },
  {
    id: 'pd-drill-02',
    order: 28,
    track: 'pandas',
    category: 'Pandas DataFrame',
    title: 'Tạo DataFrame & tính thêm cột mới (Feature Engineering)',
    titleEn: 'Creating DataFrame & Derived Column',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo DataFrame gồm Name, Weight, Height và thêm cột BMI = Weight / (Height ** 2).',
    code: `import pandas as pd
df = pd.DataFrame({
    "Name": ["An", "Binh"],
    "Weight": [65, 72],
    "Height": [1.70, 1.75],
})
df["BMI"] = df["Weight"] / (df["Height"] ** 2)
print(df)`,
    outputPreview: `   Name  Weight  Height        BMI
0    An      65    1.70  22.491349
1  Binh      72    1.75  23.510204`,
    conceptTitleVi: 'DataFrame 2 chiều & Kỹ thuật tạo đặc trưng mới (Feature Engineering)',
    conceptSummaryVi:
      'DataFrame gom nhiều cột có cùng độ dài thành bảng 2 chiều. Tạo cột mới cực kỳ trực quan bằng phép toán vector trên các cột cũ: `df["NewCol"] = ...`.',
    syntaxBreakdown: [
      { token: 'pd.DataFrame({...})', meaningVi: 'Mỗi key thành tên cột, mỗi list thành dữ liệu của cột đó' },
      { token: 'df["BMI"] = ...', meaningVi: 'Tính đồng loạt cho toàn bộ dòng và lưu thành cột mới' },
    ],
    aiConnectionVi:
      'Tạo ra các đặc trưng giàu thông tin hơn từ cột gốc (như BMI từ Cân nặng & Chiều cao) gọi là **Feature Engineering** — thường tăng độ chính xác mô hình AI mạnh nhất!',
    memoryTipVi:
      'Chú ý viết hoa đúng 2 chữ cái `D` và `F` trong `pd.DataFrame`!',
    vocabTerms: [
      { en: 'DataFrame', vi: 'Bảng dữ liệu 2 chiều gồm nhiều hàng và cột' },
      { en: 'Feature Engineering', vi: 'Tạo thêm cột đặc trưng mới giúp mô hình AI học tốt hơn' },
    ],
  },
  {
    id: 'pd-drill-03',
    order: 29,
    track: 'pandas',
    category: 'Importing & EDA',
    title: 'Đọc CSV & Bộ 3 lệnh khám phá dữ liệu nhanh',
    titleEn: 'read_csv & First-Look EDA Trio',
    difficulty: 'Cơ bản',
    promptVi: 'Đọc file "pokemon.csv" chuẩn UTF-8 rồi in 5 dòng đầu, kích thước shape và thông tin info().',
    code: `import pandas as pd
df = pd.read_csv("pokemon.csv", encoding="utf-8")
print(df.head(5))
print(df.shape)
df.info()`,
    outputPreview: `# Hiển thị 5 dòng đầu, tuple (số_hàng, số_cột) và danh sách dtype/non-null`,
    conceptTitleVi: 'Phản xạ vàng mỗi khi nhận 1 file dữ liệu mới',
    conceptSummaryVi:
      'Đừng bao giờ lao vào phân tích khi chưa nhìn bảng! Bộ 3 `head()`, `shape`, `info()` (và `describe()`) cho bạn biết ngay: bảng có bao nhiêu dòng, cột nào bị thiếu (`NaN`), và cột số nào đang bị nhận nhầm thành chữ (`object`).',
    syntaxBreakdown: [
      { token: 'pd.read_csv(..., encoding="utf-8")', meaningVi: 'Đọc file CSV vào DataFrame, hỗ trợ tiếng Việt' },
      { token: 'df.head(5)', meaningVi: 'Xem 5 dòng đầu tiên (mặc định cũng là 5)' },
      { token: 'df.shape / df.info()', meaningVi: 'Xem kích thước bảng và bản chụp X-quang từng cột' },
    ],
    aiConnectionVi:
      'Mọi notebook EDA (Exploratory Data Analysis) trên Kaggle đều mở đầu bằng chính 4 dòng code này.',
    memoryTipVi:
      'Nhớ: `df.shape` là thuộc tính (KHÔNG có ngoặc tròn `()`), còn `df.info()` và `df.head()` là phương thức (CÓ ngoặc tròn `()`).',
    vocabTerms: [
      { en: 'EDA (Exploratory Data Analysis)', vi: 'Phân tích khám phá dữ liệu ban đầu' },
      { en: 'Non-null Count', vi: 'Số lượng ô có dữ liệu (không bị trống)' },
    ],
  },
  {
    id: 'pd-drill-04',
    order: 30,
    track: 'pandas',
    category: 'Selection',
    title: 'Chọn nhiều cột & Phân biệt .loc[] vs .iloc[]',
    titleEn: 'Column Selection, .loc[] & .iloc[]',
    difficulty: 'Trung bình',
    promptVi: 'Chọn 2 cột Name và Height, lấy hàng có nhãn "Pikachu" bằng .loc và 5 hàng đầu 3 cột đầu bằng .iloc.',
    code: `sub = df[["Name", "Height"]]
pika = df.loc["Pikachu", ["Type1", "Weight"]]
top5 = df.iloc[0:5, 0:3]`,
    outputPreview: `# sub: DataFrame 2 cột | pika: Series của Pikachu | top5: lát cắt 5x3`,
    conceptTitleVi: 'Hai ngoặc vuông [[]] cho nhiều cột; loc = Nhãn, iloc = Số thứ tự',
    conceptSummaryVi:
      '• `df[["A", "B"]]` dùng 2 ngoặc vuông vì bạn truyền 1 `list` tên cột vào ngoặc chọn.\n• `.loc[hàng, cột]` tìm theo **tên nhãn (label)**.\n• `.iloc[hàng, cột]` tìm theo **vị trí số nguyên (integer)** bắt đầu từ 0.',
    syntaxBreakdown: [
      { token: 'df[["Name", "Height"]]', meaningVi: 'Chọn nhiều cột trả về một DataFrame' },
      { token: 'df.loc["Pikachu", ...]', meaningVi: 'Truy xuất theo nhãn dòng & tên cột' },
      { token: 'df.iloc[0:5, 0:3]', meaningVi: 'Lấy dòng 0..4 và cột 0..2 theo chỉ số nguyên' },
    ],
    aiConnectionVi:
      'Giúp bạn tách chính xác các cột đặc trưng đầu vào hoặc trích xuất một mẫu cụ thể để kiểm tra xem mô hình dự đoán sai ở đâu.',
    memoryTipVi:
      'Chữ **`i`** trong **`i`**`loc` = **`i`**`nteger` (vị trí số)!',
    vocabTerms: [
      { en: 'Label-based Selection', vi: 'Chọn dữ liệu theo tên nhãn (.loc)' },
      { en: 'Position-based Selection', vi: 'Chọn dữ liệu theo vị trí số (.iloc)' },
    ],
  },
  {
    id: 'pd-drill-05',
    order: 31,
    track: 'pandas',
    category: 'Filtering',
    title: 'Lọc đa điều kiện với & (VÀ) và bọc ngoặc tròn ()',
    titleEn: 'Multi-condition Boolean Filtering',
    difficulty: 'Trung bình',
    promptVi: 'Lọc các Pokémon hệ Water có cân nặng > 100 kg bằng toán tử & và ngoặc tròn.',
    code: `heavy_water = df[(df["Type1"] == "Water") & (df["Weight"] > 100)]
print(heavy_water.head())`,
    outputPreview: `# Chỉ giữ lại các dòng đồng thời thỏa mãn cả 2 điều kiện`,
    conceptTitleVi: 'Quy tắc bắt buộc khi lọc nhiều điều kiện trong Pandas',
    conceptSummaryVi:
      'Pandas xử lý đồng loạt hàng nghìn dòng nên KHÔNG dùng từ khóa `and`/`or`/`not` của Python thuần. Bạn phải dùng `&` (VÀ), `|` (HOẶC), `~` (PHỦ ĐỊNH) và **bọc mỗi điều kiện trong cặp ngoặc tròn `(...)`** vì độ ưu tiên toán tử của `&` cao hơn `==` và `>`.',
    syntaxBreakdown: [
      { token: '(df["Type1"] == "Water")', meaningVi: 'Điều kiện 1 bọc kín trong ngoặc tròn' },
      { token: '&', meaningVi: 'Toán tử VÀ theo từng dòng (bitwise AND)' },
      { token: '(df["Weight"] > 100)', meaningVi: 'Điều kiện 2 bọc kín trong ngoặc tròn' },
    ],
    aiConnectionVi:
      'Dùng thường xuyên để lọc bỏ dữ liệu ngoại lai (outliers) hoặc chọn tập con khách hàng/sản phẩm cho từng phân khúc mô hình.',
    memoryTipVi:
      'Mỗi khi thấy lỗi `The truth value of a Series is ambiguous`, 99% là bạn vừa lỡ gõ `and`/`or` hoặc quên ngoặc `()`!',
    vocabTerms: [
      { en: 'Boolean Masking', vi: 'Lọc bằng mặt nạ True/False' },
      { en: 'Operator Precedence', vi: 'Thứ tự ưu tiên toán tử (lý do phải bọc ngoặc tròn)' },
    ],
  },
  {
    id: 'pd-drill-06',
    order: 32,
    track: 'pandas',
    category: 'Filtering nâng cao',
    title: 'Lọc gọn theo danh sách .isin() và tìm chuỗi .str.contains()',
    titleEn: 'Filtering with .isin() & .str.contains()',
    difficulty: 'Trung bình',
    promptVi: 'Lọc các dòng có Type1 thuộc Fire/Water/Grass và các dòng có Name chứa "saur" (không phân biệt hoa thường).',
    code: `starters = df[df["Type1"].isin(["Fire", "Water", "Grass"])]
saurs = df[df["Name"].str.contains("saur", case=False, na=False)]`,
    outputPreview: `# starters: 3 hệ khởi đầu | saurs: Bulbasaur, Ivysaur, Venusaur`,
    conceptTitleVi: 'Thay thế hàng loạt dấu | dài dòng bằng .isin() và bộ .str',
    conceptSummaryVi:
      '`.isin([...])` kiểm tra giá trị có nằm trong danh sách không — cực gọn. Bộ truy cập `.str` cho phép gọi các hàm xử lý chuỗi (`.contains`, `.startswith`, `.strip`, `.lower`) lên toàn bộ 1 cột văn bản.',
    syntaxBreakdown: [
      { token: '.isin(["Fire", ...])', meaningVi: 'Trả về True nếu ô khớp bất kỳ giá trị nào trong list' },
      { token: '.str.contains("saur", ...)', meaningVi: 'Tìm chuỗi con trên toàn bộ cột' },
      { token: 'case=False, na=False', meaningVi: 'Không phân biệt hoa/thường và không lỗi khi gặp ô NaN' },
    ],
    aiConnectionVi:
      'Khi lọc dữ liệu text lớn (review sản phẩm, bài báo, log lỗi), luôn thêm `na=False` trong `.str.contains()` để không bao giờ bị lỗi vì ô trống!',
    memoryTipVi:
      'Nhớ cặp tham số vàng của `.str.contains()`: luôn kèm `case=False, na=False`.',
    vocabTerms: [
      { en: 'String Accessor (.str)', vi: 'Bộ phương thức xử lý chuỗi hàng loạt cho cả cột Pandas' },
      { en: 'Case-insensitive', vi: 'Không phân biệt chữ hoa và chữ thường' },
    ],
  },
  {
    id: 'pd-drill-07',
    order: 33,
    track: 'pandas',
    category: 'Aggregation & GroupBy',
    title: 'Gom nhóm groupby() kết hợp .agg() & sắp xếp',
    titleEn: 'GroupBy + Multi-Aggregation + Sort',
    difficulty: 'Thực chiến AI',
    promptVi: 'Gom nhóm theo Type1, tính chiều cao trung bình và đếm số lượng bằng .agg(), rồi sắp xếp giảm dần.',
    code: `summary = df.groupby("Type1").agg(
    avg_height=("Height", "mean"),
    count=("Height", "count"),
).sort_values("avg_height", ascending=False)`,
    outputPreview: `# Bảng tổng hợp theo từng Type1, xếp từ cao nhất xuống thấp nhất`,
    conceptTitleVi: 'Split – Apply – Combine (Trái tim của phân tích dữ liệu)',
    conceptSummaryVi:
      '`groupby("Type1")` tách bảng gốc thành từng nhóm nhỏ (Split) → `.agg(...)` tính đồng thời nhiều chỉ số và đặt tên cột kết quả cực sạch (Apply & Combine) → `.sort_values(..., ascending=False)` xếp hạng từ lớn tới bé.',
    syntaxBreakdown: [
      { token: 'df.groupby("Type1")', meaningVi: 'Chia bảng thành các nhóm riêng theo giá trị cột Type1' },
      { token: 'avg_height=("Height", "mean")', meaningVi: 'Named aggregation: tên_cột_mới=("cột_gốc", "hàm")' },
      { token: 'ascending=False', meaningVi: 'Sắp xếp giảm dần (lớn nhất lên đầu)' },
    ],
    aiConnectionVi:
      'Dùng để phát hiện mất cân bằng lớp (class imbalance), so sánh hành vi giữa các nhóm khách hàng và tạo feature thống kê theo nhóm (group features).',
    memoryTipVi:
      'Dùng cú pháp đặt tên trong `.agg(ten_moi=("cot_cu", "ham"))` giúp bảng kết quả không bị tiêu đề 2 tầng khó dùng!',
    vocabTerms: [
      { en: 'Named Aggregation', vi: 'Tổng hợp có đặt sẵn tên cột đầu ra rõ ràng' },
      { en: 'Ascending / Descending', vi: 'Sắp xếp tăng dần / giảm dần' },
    ],
  },
  {
    id: 'pd-drill-08',
    order: 34,
    track: 'pandas',
    category: 'Data Cleaning',
    title: 'Kiểm tra ô trống NaN, điền median & xóa dòng thiếu',
    titleEn: 'Handling Missing Values (isna, fillna, dropna)',
    difficulty: 'Trung bình',
    promptVi: 'Đếm số ô NaN mỗi cột, điền thiếu cột Age bằng trung vị median và xóa dòng thiếu cột Target.',
    code: `print(df.isna().sum())
df["Age"] = df["Age"].fillna(df["Age"].median())
df = df.dropna(subset=["Target"])`,
    outputPreview: `# Không còn ô NaN ở cột Age và Target`,
    conceptTitleVi: 'Xử lý dữ liệu khuyết thiếu (Imputation vs Dropping)',
    conceptSummaryVi:
      'Hầu hết thuật toán Machine Learning sẽ báo lỗi ngay nếu gặp giá trị `NaN`. Chiến lược chuẩn:\n• Cột đặc trưng số thiếu ít → điền bằng **trung vị (`median`)** để không bị méo bởi ngoại lai.\n• Cột đáp án `Target` bị thiếu → **xóa dòng** bằng `dropna(subset=["Target"])` vì không được tự bịa đáp án.',
    syntaxBreakdown: [
      { token: 'df.isna().sum()', meaningVi: 'Đếm số lượng ô trống (NaN) ở từng cột' },
      { token: '.fillna(df["Age"].median())', meaningVi: 'Thay toàn bộ NaN bằng giá trị trung vị của cột' },
      { token: 'df = df.dropna(subset=[...])', meaningVi: 'Chỉ xóa dòng bị thiếu ở cột chỉ định và gán lại vào df' },
    ],
    aiConnectionVi:
      'Bước làm sạch bắt buộc trước khi huấn luyện hầu hết mô hình tuyến tính, SVM và Neural Networks.',
    memoryTipVi:
      'Nhớ luôn gán lại biến (`df = df.dropna(...)`, `df["Age"] = ...`), nếu không bảng gốc vẫn còn nguyên NaN!',
    vocabTerms: [
      { en: 'Imputation', vi: 'Kỹ thuật điền bù giá trị bị thiếu' },
      { en: 'Median', vi: 'Trung vị (giá trị nằm chính giữa khi sắp xếp)' },
    ],
  },
  {
    id: 'pd-drill-09',
    order: 35,
    track: 'pandas',
    category: 'Data Cleaning',
    title: 'Xóa cột thừa, khử dòng trùng & ép kiểu dữ liệu',
    titleEn: 'Drop Columns, Deduplicate & Cast Types',
    difficulty: 'Cơ bản',
    promptVi: 'Xóa cột "TempID", xóa dòng trùng lặp, ép cột "Price" sang float và lưu ra file CSV sạch.',
    code: `df = df.drop(columns=["TempID"])
df = df.drop_duplicates()
df["Price"] = df["Price"].astype(float)
df.to_csv("cleaned.csv", index=False)`,
    outputPreview: `# Đã xuất file cleaned.csv gọn sạch, không kèm cột index thừa`,
    conceptTitleVi: 'Hoàn thiện quy trình dọn sạch bảng trước khi xuất file',
    conceptSummaryVi:
      'Dòng dữ liệu trùng lặp làm sai lệch kết quả thống kê và khiến mô hình AI học vẹt. Cột ID vô nghĩa (`TempID`) nên xóa sớm để giảm nhiễu. Khi xuất file CSV, luôn đặt `index=False` để không bị sinh thêm cột `Unnamed: 0` xấu xí.',
    syntaxBreakdown: [
      { token: 'df.drop(columns=["TempID"])', meaningVi: 'Xóa bỏ cột chỉ định (rõ ràng hơn dùng axis=1)' },
      { token: 'df.drop_duplicates()', meaningVi: 'Loại bỏ các dòng giống hệt nhau' },
      { token: '.astype(float)', meaningVi: 'Chuyển kiểu dữ liệu cột sang số thực' },
      { token: 'to_csv(..., index=False)', meaningVi: 'Xuất file CSV sạch không ghi cột số thứ tự' },
    ],
    aiConnectionVi:
      'Dữ liệu trùng giữa tập Train và Test là nguyên nhân gây Data Leakage âm thầm — luôn `drop_duplicates()` trước khi chia tập!',
    memoryTipVi:
      'Luôn ghi `index=False` khi gọi `df.to_csv()` trừ khi bạn cố tình muốn lưu Index có tên.',
    vocabTerms: [
      { en: 'Type Casting (.astype)', vi: 'Ép kiểu dữ liệu cho cột' },
      { en: 'Duplicate Records', vi: 'Các bản ghi bị trùng lặp' },
    ],
  },
  {
    id: 'pd-drill-10',
    order: 36,
    track: 'pandas',
    category: 'Gộp bảng',
    title: 'Ghép 2 DataFrame theo khóa chung bằng pd.merge()',
    titleEn: 'Joining Two Tables with pd.merge()',
    difficulty: 'Trung bình',
    promptVi: 'Ghép bảng orders với bảng users theo khóa "user_id" bằng kiểu Left Join.',
    code: `full = pd.merge(orders, users, on="user_id", how="left")
print(full.head())`,
    outputPreview: `# Giữ nguyên toàn bộ đơn hàng và gắn thêm thông tin người mua tương ứng`,
    conceptTitleVi: 'pd.merge() = VLOOKUP của Excel & LEFT JOIN của SQL',
    conceptSummaryVi:
      '`pd.merge(trái, phải, on="cột_khóa", how="left")` nối thông tin từ bảng `users` sang bảng `orders` dựa trên mã chung `user_id`. Kiểu `how="left"` đảm bảo không bao giờ làm mất dòng nào của bảng chính `orders`.',
    syntaxBreakdown: [
      { token: 'on="user_id"', meaningVi: 'Tên cột khóa chung tồn tại ở cả 2 bảng' },
      { token: 'how="left"', meaningVi: 'Giữ đủ 100% dòng bảng trái (orders), không khớp thì điền NaN' },
    ],
    aiConnectionVi:
      'Trong các bài toán gợi ý sản phẩm (Recommendation) hay dự đoán rời bỏ (Churn), dữ liệu luôn nằm tách ở 3–5 bảng khác nhau cần `merge` trước khi train.',
    memoryTipVi:
      'Nếu 2 bảng đặt tên cột khóa khác nhau, thay `on=` bằng `left_on="uid", right_on="id"`.',
    vocabTerms: [
      { en: 'Left Join', vi: 'Ghép bảng giữ nguyên toàn bộ bản ghi bên trái' },
      { en: 'Join Key', vi: 'Cột khóa chung dùng để đối chiếu giữa hai bảng' },
    ],
  },

  // =========================================================================
  // TRACK 4: AI / ML BRIDGE (4 drills)
  // =========================================================================
  {
    id: 'ai-drill-01',
    order: 37,
    track: 'ai-bridge',
    category: 'Chuẩn bị đầu vào AI',
    title: 'One-Hot Encoding với pd.get_dummies() & tách X, y',
    titleEn: 'One-Hot Encoding & Feature/Label Split',
    difficulty: 'Thực chiến AI',
    promptVi: 'Mã hóa cột phân loại "Type1" thành số 0/1 bằng pd.get_dummies(), rồi tách ma trận X và nhãn y.',
    code: `encoded = pd.get_dummies(df, columns=["Type1"], drop_first=True)
X = encoded.drop(columns=["Legendary"])
y = encoded["Legendary"]
print(X.shape, y.shape)`,
    outputPreview: `(150, 18) (150,)`,
    conceptTitleVi: 'Biến chữ thành số & Tách rạch ròi Features (X) với Label (y)',
    conceptSummaryVi:
      'Mô hình Machine Learning chỉ nhân chia được với con số. `pd.get_dummies()` biến từng danh mục chữ (Fire, Water...) thành các cột nhị phân 0/1. Sau đó tách riêng đầu vào `X` (viết HOA vì là ma trận 2D) và đáp án `y` (viết thường vì là vector 1D).',
    syntaxBreakdown: [
      { token: 'pd.get_dummies(..., drop_first=True)', meaningVi: 'Mã hóa One-Hot, bỏ 1 cột thừa tránh đa cộng tuyến' },
      { token: 'X = encoded.drop(columns=["Legendary"])', meaningVi: 'Ma trận đặc trưng đầu vào (KHÔNG được chứa đáp án!)' },
      { token: 'y = encoded["Legendary"]', meaningVi: 'Vector nhãn mục tiêu cần dự đoán' },
    ],
    aiConnectionVi:
      'Đây chính là cầu nối trực tiếp biến bảng Pandas của bạn thành đầu vào chuẩn cho mọi mô hình Supervised Learning!',
    memoryTipVi:
      'Quy ước toán học trong toàn bộ ngành AI: **`X` viết hoa** (ma trận nhiều cột) và **`y` viết thường** (1 cột đáp án).',
    vocabTerms: [
      { en: 'One-Hot Encoding', vi: 'Mã hóa biến phân loại thành các cột 0/1' },
      { en: 'Feature Matrix (X)', vi: 'Ma trận các cột đặc trưng đầu vào' },
    ],
  },
  {
    id: 'ai-drill-02',
    order: 38,
    track: 'ai-bridge',
    category: 'Chia tập dữ liệu',
    title: 'Chia tập Train / Test bằng train_test_split',
    titleEn: 'Train / Test Split (Scikit-Learn)',
    difficulty: 'Thực chiến AI',
    promptVi: 'Import train_test_split từ sklearn.model_selection, chia 80% train và 20% test cố định random_state=42.',
    code: `from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)`,
    outputPreview: `# 80% dữ liệu để học (Train), 20% giấu kín để thi thật (Test)`,
    conceptTitleVi: 'Không bao giờ chấm điểm mô hình trên chính đề nó đã học thuộc!',
    conceptSummaryVi:
      'Giống như thi IELTS: tập `Train` (80%) là bài tập ôn luyện, còn tập `Test` (20%) là đề thi thật hoàn toàn mới để phát hiện xem mô hình có đang bị học vẹt (**Overfitting**) hay không.',
    syntaxBreakdown: [
      { token: 'X_train, X_test, y_train, y_test', meaningVi: 'Tuple Unpacking 4 phần tử — nhớ đúng thứ tự X trước, y sau!' },
      { token: 'test_size=0.2', meaningVi: 'Dành 20% dữ liệu cho tập kiểm tra (Test)' },
      { token: 'random_state=42', meaningVi: 'Cố định cách chia ngẫu nhiên để tái lập kết quả' },
    ],
    aiConnectionVi:
      'Thao tác bắt buộc số 1 trong mọi dự án Machine Learning trước khi chạm vào bước chuẩn hóa hay huấn luyện.',
    memoryTipVi:
      'Rất dễ nhầm thứ tự 4 biến bên trái! Nhớ cặp: **`X_train, X_test`** rồi mới tới **`y_train, y_test`**.',
    vocabTerms: [
      { en: 'Overfitting', vi: 'Học vẹt dữ liệu luyện, kém trên dữ liệu mới' },
      { en: 'Hold-out Test Set', vi: 'Tập dữ liệu giấu kín dùng để kiểm thử khách quan' },
    ],
  },
  {
    id: 'ai-drill-03',
    order: 39,
    track: 'ai-bridge',
    category: 'Chuẩn hóa đặc trưng',
    title: 'Chuẩn hóa thang đo với StandardScaler (chống Data Leakage)',
    titleEn: 'Feature Scaling with StandardScaler',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng StandardScaler: gọi fit_transform trên X_train và CHỈ gọi transform trên X_test.',
    code: `from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)`,
    outputPreview: `# Mọi cột số đều được đưa về cùng thang đo (mean ≈ 0, std ≈ 1)`,
    conceptTitleVi: 'fit_transform cho Train — CHỈ transform cho Test!',
    conceptSummaryVi:
      'Nếu cột Tuổi từ `0–100` còn cột Thu nhập từ `0–100.000.000`, các thuật toán như KNN, Logistic Regression hay Neural Network sẽ bị cột lớn áp đảo. `StandardScaler` đưa tất cả về cùng thang đo (mean=0, std=1). Quan trọng: chỉ học mean/std từ `X_train`, KHÔNG được `fit` lên `X_test`!',
    syntaxBreakdown: [
      { token: 'scaler.fit_transform(X_train)', meaningVi: 'Vừa tính mean/std trên tập Train, vừa biến đổi tập Train' },
      { token: 'scaler.transform(X_test)', meaningVi: 'Dùng ĐÚNG mean/std đã học từ Train để biến đổi tập Test' },
    ],
    aiConnectionVi:
      'Đây là câu hỏi phỏng vấn kinh điển về **Data Leakage**: nếu gọi `fit_transform(X_test)`, bạn đã để lộ thông tin thống kê của đề thi vào bước chuẩn hóa!',
    memoryTipVi:
      'Khẩu quyết nhớ đời: **Train thì `fit_transform`, Test thì CHỈ `transform`!**',
    vocabTerms: [
      { en: 'Standardization (Z-score)', vi: 'Chuẩn hóa về trung bình 0 và độ lệch chuẩn 1' },
      { en: 'Data Leakage', vi: 'Rò rỉ thông tin từ tập Test sang quá trình huấn luyện' },
    ],
  },
  {
    id: 'ai-drill-04',
    order: 40,
    track: 'ai-bridge',
    category: 'Huấn luyện & Đánh giá',
    title: 'Vòng đời chuẩn Scikit-Learn: Khởi tạo → fit → predict → score',
    titleEn: 'Scikit-Learn Fit / Predict / Evaluate',
    difficulty: 'Thực chiến AI',
    promptVi: 'Khởi tạo RandomForestClassifier, huấn luyện bằng fit(), dự đoán trên X_test và tính accuracy_score.',
    code: `from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(f"Accuracy: {accuracy_score(y_test, y_pred):.2%}")`,
    outputPreview: `Accuracy: 93.33%`,
    conceptTitleVi: '4 bước bất biến cho 99% mô hình trong Scikit-Learn',
    conceptSummaryVi:
      'Dù bạn dùng Linear Regression, KNN, Decision Tree, Random Forest hay SVM, thư viện Scikit-Learn đều thiết kế đúng 1 giao diện thống nhất gồm 4 bước:\n1) Khởi tạo mô hình (`model = ...`)\n2) Học từ dữ liệu (`model.fit(X_train, y_train)`)\n3) Dự đoán dữ liệu mới (`y_pred = model.predict(X_test)`)\n4) Chấm điểm (`accuracy_score(y_test, y_pred)`).',
    syntaxBreakdown: [
      { token: 'n_estimators=100', meaningVi: 'Hyperparameter: số lượng cây quyết định trong rừng (100 cây)' },
      { token: 'model.fit(X_train, y_train)', meaningVi: 'Bước huấn luyện: máy tìm quy luật từ X_train -> y_train' },
      { token: 'model.predict(X_test)', meaningVi: 'Bước suy luận (inference): dự đoán trên dữ liệu chưa từng thấy' },
      { token: '{val:.2%}', meaningVi: 'Định dạng số 0.9333 thành phần trăm đẹp 93.33%' },
    ],
    aiConnectionVi:
      'Chúc mừng! Đến bài 40 này bạn đã nối liền mạch toàn bộ chuỗi **Python Core → NumPy → Pandas → Huấn luyện mô hình AI thật sự**!',
    memoryTipVi:
      'Nhớ câu thần chú 3 động từ: **`fit` (học) → `predict` (đoán) → `score` (chấm điểm)**!',
    vocabTerms: [
      { en: 'Inference / Prediction', vi: 'Suy luận / Dự đoán trên dữ liệu mới' },
      { en: 'Hyperparameter', vi: 'Siêu tham số do kỹ sư cài đặt trước khi huấn luyện' },
    ],
  },
];

const TRACK_SEQUENCE: PythonTrackId[] = [
  'python-core',
  'numpy',
  'pandas',
  'ai-bridge',
  'ai-engineering',
];

export const PYTHON_CODE_DRILLS: CodeTypingDrill[] = TRACK_SEQUENCE.flatMap((trackId) => [
  ...BASE_PYTHON_CODE_DRILLS.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_EXTRA_CORE_AI.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_EXTRA_NUMPY_PANDAS.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_AI_ENGINEERING.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_AIE_BACKEND.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_AIE_LLM_API.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_AIE_RAG.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_AIE_AGENTS.filter((d) => d.track === trackId),
  ...PYTHON_DRILLS_AIE_PROD_OPS.filter((d) => d.track === trackId),
]).map((drill, idx) => ({
  ...drill,
  order: idx + 1,
}));
