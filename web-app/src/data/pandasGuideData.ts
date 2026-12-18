export type PandasStageId = 'core' | 'access' | 'transform' | 'ml-bridge';

export interface PandasConceptItem {
  id: string;
  chapterNumber: number;
  stage: PandasStageId;
  emoji: string;
  termEn: string;
  termVi: string;
  videoTimestamp?: string; // e.g. '00:13:09'
  videoSeconds?: number;
  level: 'Cơ bản' | 'Thực hành' | 'Mở rộng AI';
  oneLiner: string;
  explanationVi: string;
  excelAnalogyVi: string;
  codeSnippet: string;
  outputPreview: string;
  commonMistakeVi: string;
  keyMethods: Array<{ code: string; desc: string }>;
  vocabTerms: Array<{ en: string; vi: string }>;
}

export interface PandasRoadmapPhase {
  id: string;
  phaseBadge: string;
  days: string;
  duration: string;
  title: string;
  goal: string;
  videoRange: string;
  chaptersCovered: string[];
  tasks: Array<{ id: string; text: string }>;
  miniExercise: string;
}

export interface PandasCheatItem {
  category:
    | 'Khởi tạo & Đọc file'
    | 'Khám phá nhanh'
    | 'Chọn dữ liệu (Selection)'
    | 'Lọc (Filtering)'
    | 'Thống kê & Nhóm'
    | 'Làm sạch (Cleaning)'
    | 'Gộp bảng & Chuẩn bị AI';
  code: string;
  descVi: string;
  note?: string;
}

export interface PandasQuizItem {
  id: string;
  topic: string;
  questionVi: string;
  codeContext?: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export const PANDAS_VIDEO_ID = 'VXtjG_GzO7Q';
export const PANDAS_VIDEO_TITLE = 'Python Pandas Full Course (1 Hour) — Bro Code';

export const PANDAS_STAGES: Array<{
  id: PandasStageId;
  badge: string;
  title: string;
  subtitle: string;
  tone: 'emerald' | 'sky' | 'amber' | 'violet';
}> = [
  {
    id: 'core',
    badge: 'Nhóm 1 · Nền tảng',
    title: 'Cấu trúc cốt lõi (Intro, Series & DataFrame)',
    subtitle: 'Hiểu Pandas là gì và 2 khối dữ liệu quan trọng nhất: mảng 1 chiều & bảng 2 chiều',
    tone: 'emerald',
  },
  {
    id: 'access',
    badge: 'Nhóm 2 · Đọc & Truy xuất',
    title: 'Importing, Selection & Filtering',
    subtitle: 'Đọc file CSV/JSON, bốc đúng hàng/cột với loc/iloc và lọc dữ liệu theo điều kiện',
    tone: 'sky',
  },
  {
    id: 'transform',
    badge: 'Nhóm 3 · Phân tích & Làm sạch',
    title: 'Aggregation & Data Cleaning',
    subtitle: 'Tính tổng hợp, groupby theo nhóm và dọn dẹp dữ liệu bẩn (NaN, trùng lặp, sai kiểu)',
    tone: 'amber',
  },
  {
    id: 'ml-bridge',
    badge: 'Nhóm 4 · Nâng cao & AI/ML',
    title: 'Gộp bảng (Merge/Concat) & Cầu nối sang Machine Learning',
    subtitle: 'Nối nhiều file dữ liệu và biến DataFrame thành đầu vào X, y cho mô hình AI',
    tone: 'violet',
  },
];

export const PANDAS_CONCEPTS: PandasConceptItem[] = [
  {
    id: 'pd-01',
    chapterNumber: 1,
    stage: 'core',
    emoji: '🐼',
    termEn: 'Intro to Pandas',
    termVi: 'Tổng quan về thư viện Pandas',
    videoTimestamp: '00:00:00',
    videoSeconds: 0,
    level: 'Cơ bản',
    oneLiner:
      'Thư viện Python số 1 để đọc, làm sạch, biến đổi và phân tích dữ liệu dạng bảng — được ví như "Excel siêu tốc bằng code".',
    explanationVi:
      'Pandas (viết tắt của "Panel Data") được xây dựng trên nền NumPy nên xử lý hàng trăm nghìn tới hàng triệu dòng dữ liệu nhanh gấp nhiều lần vòng lặp Python thuần. Trong quy trình AI/Machine Learning, gần như 70–80% thời gian của kỹ sư là chuẩn bị và làm sạch dữ liệu — và Pandas chính là công cụ trung tâm cho công đoạn này.',
    excelAnalogyVi:
      'Nếu Excel là bảng tính bấm chuột thủ công (dễ lag khi file > 100.000 dòng và khó lặp lại tự động), thì Pandas là "Excel lập trình được": bạn viết 10 dòng code một lần, hôm sau có file mới chỉ cần bấm Run là xử lý xong trong 1 giây.',
    codeSnippet: `# Cài đặt (chỉ cần chạy 1 lần trong terminal):
# pip install pandas

import pandas as pd

print(pd.__version__)   # Kiểm tra phiên bản Pandas đã cài`,
    outputPreview: `2.2.3`,
    commonMistakeVi:
      'Đừng quên quy ước đặt bí danh `import pandas as pd` — gần như 100% tài liệu, bài giảng và code AI trên thế giới đều dùng chữ `pd`. Ngoài ra tránh đặt tên file Python của bạn là `pandas.py` vì Python sẽ import nhầm chính file của bạn!',
    keyMethods: [
      { code: 'import pandas as pd', desc: 'Nhập thư viện Pandas theo chuẩn quốc tế' },
      { code: 'pd.__version__', desc: 'Xem phiên bản Pandas hiện tại' },
    ],
    vocabTerms: [
      { en: 'Tabular Data', vi: 'Dữ liệu dạng bảng (hàng & cột)' },
      { en: 'Library / Package', vi: 'Thư viện mã nguồn có sẵn' },
      { en: 'Data Manipulation', vi: 'Thao tác & biến đổi dữ liệu' },
    ],
  },
  {
    id: 'pd-02',
    chapterNumber: 2,
    stage: 'core',
    emoji: '1️⃣',
    termEn: 'Series',
    termVi: 'Chuỗi dữ liệu 1 chiều (1 cột kèm nhãn Index)',
    videoTimestamp: '00:02:18',
    videoSeconds: 138,
    level: 'Cơ bản',
    oneLiner:
      'Một mảng 1 chiều (giống 1 cột duy nhất trong bảng tính), nhưng mỗi phần tử đều có một "nhãn chỉ mục" (Index) đi kèm.',
    explanationVi:
      'Khác với Python `list` chỉ truy cập bằng vị trí số 0, 1, 2..., Pandas `Series` cho phép bạn gắn nhãn tùy chỉnh (custom index) như tên ngày, tên học sinh, mã sản phẩm. Bạn có thể tạo Series từ `list` hoặc `dictionary` (key tự động thành index) và thực hiện phép toán hàng loạt (vectorized) không cần vòng lặp `for`.',
    excelAnalogyVi:
      'Hãy tưởng tượng 1 cột duy nhất trong Excel (ví dụ cột "Lượng calo mỗi ngày"), bên trái nó luôn có cột số thứ tự hoặc nhãn dòng ("Ngày 1", "Ngày 2", "Ngày 3").',
    codeSnippet: `import pandas as pd

# Tạo Series từ Dictionary (key -> index, value -> giá trị)
calories = {"Day 1": 1750, "Day 2": 2100, "Day 3": 1700}
s = pd.Series(calories)

print(s)
print("Ngày 2:", s.loc["Day 2"])        # Truy cập theo nhãn (label)
print("Ngày > 1800:\n", s[s > 1800])   # Lọc cực nhanh`,
    outputPreview: `Day 1    1750
Day 2    2100
Day 3    1700
dtype: int64
Ngày 2: 2100
Ngày > 1800:
Day 2    2100`,
    commonMistakeVi:
      'Một Series chuẩn chỉ nên chứa 1 kiểu dữ liệu đồng nhất (toàn số `int64`/`float64` hoặc toàn chữ `object`/`string`). Nếu lỡ trộn 1 chuỗi chữ vào cột số, cả Series sẽ bị biến thành `object` khiến bạn không cộng/trừ/tính trung bình được.',
    keyMethods: [
      { code: 'pd.Series(data, index=...)', desc: 'Khởi tạo Series từ list hoặc dict' },
      { code: 's.loc["label"]', desc: 'Lấy giá trị theo nhãn index' },
      { code: 's.iloc[0]', desc: 'Lấy giá trị theo vị trí số nguyên (bắt đầu từ 0)' },
      { code: 's.dtype / s.values', desc: 'Xem kiểu dữ liệu và mảng giá trị bên trong' },
    ],
    vocabTerms: [
      { en: '1D Labeled Array', vi: 'Mảng 1 chiều có gắn nhãn' },
      { en: 'Index (Label)', vi: 'Chỉ mục / Nhãn định danh từng dòng' },
      { en: 'Vectorized Operation', vi: 'Phép toán áp dụng đồng loạt không cần vòng lặp' },
    ],
  },
  {
    id: 'pd-03',
    chapterNumber: 3,
    stage: 'core',
    emoji: '🔢',
    termEn: 'DataFrames',
    termVi: 'Bảng dữ liệu 2 chiều (Hàng & Cột)',
    videoTimestamp: '00:13:09',
    videoSeconds: 789,
    level: 'Cơ bản',
    oneLiner:
      'Cấu trúc trung tâm của Pandas: một bảng dữ liệu 2 chiều gồm nhiều cột ghép lại (mỗi cột thực chất là 1 Series dùng chung Index).',
    explanationVi:
      'DataFrame là thứ bạn sẽ làm việc 95% thời gian khi học Data Science và AI. Mỗi hàng (row) là 1 mẫu quan sát (observation — vd 1 nhân viên, 1 học sinh, 1 căn nhà), mỗi cột (column) là 1 thuộc tính/đặc trưng (feature — vd Tên, Tuổi, Lương). Bạn dễ dàng thêm cột mới, thêm hàng mới (`pd.concat`), hoặc xem tổng quan kích thước bằng `.shape`.',
    excelAnalogyVi:
      'Một trang tính (Worksheet) hoàn chỉnh trong Excel hoặc Google Sheets: có tiêu đề cột ở trên cùng (`columns`) và nhãn hàng bên trái (`index`).',
    codeSnippet: `import pandas as pd

data = {
    "Name": ["SpongeBob", "Patrick", "Squidward"],
    "Age":  [30, 35, 50],
}
df = pd.DataFrame(data, index=["Emp 1", "Emp 2", "Emp 3"])

# Thêm 1 cột mới
df["Job"] = ["Cook", "N/A", "Cashier"]

# Thêm 1 dòng mới bằng pd.concat
new_row = pd.DataFrame([{"Name": "Sandy", "Age": 28, "Job": "Engineer"}], index=["Emp 4"])
df = pd.concat([df, new_row])

print(df)`,
    outputPreview: `            Name  Age       Job
Emp 1  SpongeBob   30      Cook
Emp 2    Patrick   35       N/A
Emp 3  Squidward   50   Cashier
Emp 4      Sandy   28  Engineer`,
    commonMistakeVi:
      'Khi tạo DataFrame từ dict, tất cả các list (cột) phải có CÙNG độ dài (nếu cột Name có 3 phần tử mà Age chỉ có 2 sẽ báo `ValueError`). Ngoài ra, phương thức cũ `df.append()` đã bị xóa từ Pandas 2.0 — hãy luôn dùng `pd.concat()`.',
    keyMethods: [
      { code: 'pd.DataFrame(dict)', desc: 'Tạo bảng mới từ dictionary hoặc list of dicts' },
      { code: 'df["NewCol"] = ...', desc: 'Thêm hoặc ghi đè 1 cột mới' },
      { code: 'pd.concat([df, new_row])', desc: 'Ghép thêm dòng mới vào bảng' },
      { code: 'df.shape / df.columns / df.info()', desc: 'Kiểm tra kích thước, tên cột và kiểu dữ liệu' },
    ],
    vocabTerms: [
      { en: 'DataFrame', vi: 'Khung bảng dữ liệu 2 chiều' },
      { en: 'Row / Observation', vi: 'Hàng / Một mẫu dữ liệu' },
      { en: 'Column / Feature', vi: 'Cột / Thuộc tính đặc trưng' },
    ],
  },
  {
    id: 'pd-04',
    chapterNumber: 4,
    stage: 'access',
    emoji: '📥',
    termEn: 'Importing (CSV & JSON)',
    termVi: 'Nhập dữ liệu từ file ngoài vào DataFrame',
    videoTimestamp: '00:22:14',
    videoSeconds: 1334,
    level: 'Cơ bản',
    oneLiner:
      'Đọc dữ liệu thực tế từ file CSV, JSON, Excel... chỉ bằng 1 dòng code và kiểm tra nhanh cấu trúc bảng ngay sau khi tải.',
    explanationVi:
      'Thực tế bạn rất hiếm khi tự gõ tay dữ liệu vào Python; thay vào đó dữ liệu nằm trong file `.csv` (Comma-Separated Values), `.json`, `.xlsx` hoặc database SQL. Ngay sau khi `read_csv()`, thói quen vàng của dân Data/AI là chạy 3 lệnh kiểm tra nhanh: `df.head()` (xem 5 dòng đầu), `df.info()` (xem cột nào thiếu dữ liệu & kiểu gì), và `df.describe()` (xem thống kê sơ bộ).',
    excelAnalogyVi:
      'Giống thao tác `File → Open` trong Excel, nhưng Pandas mở file CSV 500MB chỉ mất vài giây và không bị giới hạn 1 triệu dòng như Excel.',
    codeSnippet: `import pandas as pd

# Đọc file CSV (có thể chọn sẵn 1 cột làm Index)
df = pd.read_csv("pokemon.csv", index_col="Name")

# Đọc file JSON
# df_json = pd.read_json("data.json")

print(df.head(3))        # Xem 3 dòng đầu (mặc định 5)
print(df.to_string())    # In toàn bộ bảng (chỉ nên dùng với bảng nhỏ)
print(df.info())         # Kiểm tra số dòng, số non-null, dtype`,
    outputPreview: `           Type1   Type2  Height  Weight  Legendary
Name
Bulbasaur  Grass  Poison     0.7     6.9          0
Ivysaur    Grass  Poison     1.0    13.0          0
Venusaur   Grass  Poison     2.0   100.0          0`,
    commonMistakeVi:
      'Lỗi hay gặp nhất trên Windows là `FileNotFoundError` (đặt sai thư mục hoặc quên dấu `r"C:\\path\\file.csv"` cho đường dẫn Windows) và lỗi font tiếng Việt (hãy thêm tham số `encoding="utf-8"` hoặc `encoding="utf-8-sig"`).',
    keyMethods: [
      { code: 'pd.read_csv("file.csv")', desc: 'Đọc file CSV thành DataFrame' },
      { code: 'pd.read_json("file.json")', desc: 'Đọc file JSON thành DataFrame' },
      { code: 'df.head(5) / df.tail(5)', desc: 'Xem 5 dòng đầu / 5 dòng cuối' },
      { code: 'df.to_csv("out.csv", index=False)', desc: 'Xuất bảng đã xử lý ra file CSV mới' },
    ],
    vocabTerms: [
      { en: 'CSV (Comma-Separated Values)', vi: 'Tệp văn bản phân tách cột bằng dấu phẩy' },
      { en: 'Parse / Ingestion', vi: 'Đọc phân tích & nạp dữ liệu đầu vào' },
      { en: 'Schema / Dtype', vi: 'Cấu trúc cột và kiểu dữ liệu' },
    ],
  },
  {
    id: 'pd-05',
    chapterNumber: 5,
    stage: 'access',
    emoji: '🎯',
    termEn: 'Selection (Columns, loc & iloc)',
    termVi: 'Chọn cột và chọn hàng chính xác',
    videoTimestamp: '00:27:15',
    videoSeconds: 1635,
    level: 'Thực hành',
    oneLiner:
      'Bốc ra đúng 1 cột, nhiều cột, 1 ô, hoặc một lát cắt (slice) hàng & cột bằng ngoặc vuông `[]`, `.loc[]` và `.iloc[]`.',
    explanationVi:
      'Đây là kỹ năng cốt lõi nhất cần phân biệt rạch ròi ngay từ đầu:\n• Chọn 1 cột: `df["Name"]` (trả về Series) vs Chọn nhiều cột: `df[["Name", "Height"]]` (dùng 2 lớp ngoặc vuông, trả về DataFrame).\n• `.loc[hàng, cột]` chọn theo **NHÃN (Label)** — điểm cuối trong slice ĐƯỢC BAO GỒM.\n• `.iloc[hàng, cột]` chọn theo **VỊ TRÍ SỐ NGUYÊN (Integer index)** — điểm cuối KHÔNG được bao gồm (giống Python slicing).',
    excelAnalogyVi:
      '`.loc["Pikachu", "Height"]` giống như nói "Cho tôi ô ở dòng tên Pikachu, cột tên Height". Còn `.iloc[0:5, 0:3]` giống như quét chuột chọn khối từ dòng 1 đến dòng 5, cột A đến cột C.',
    codeSnippet: `import pandas as pd
df = pd.read_csv("pokemon.csv", index_col="Name")

# 1. Chọn cột
heights = df["Height"]                    # 1 cột -> Series
subset = df[["Type1", "Height", "Weight"]] # Nhiều cột -> DataFrame

# 2. Chọn hàng & cột theo NHÃN (.loc)
print(df.loc["Pikachu", ["Type1", "Height"]])
print(df.loc["Charizard":"Blastoise", ["Height", "Weight"]]) # Lấy cả Blastoise!

# 3. Chọn theo VỊ TRÍ SỐ (.iloc)
print(df.iloc[0:5, 0:3])   # 5 hàng đầu (0..4), 3 cột đầu (0..2)`,
    outputPreview: `Type1     Electric
Height         0.4
Name: Pikachu, dtype: object`,
    commonMistakeVi:
      'Rất nhiều người mới gõ `df["Col1", "Col2"]` (1 lớp ngoặc vuông) và bị lỗi `KeyError` — nhớ truyền vào một **list tên cột** `df[["Col1", "Col2"]]`! Và nhớ `.loc[a:b]` lấy cả `b`, còn `.iloc[0:5]` chỉ lấy 0, 1, 2, 3, 4.',
    keyMethods: [
      { code: 'df[["A", "B"]]', desc: 'Chọn nhiều cột (trả về DataFrame)' },
      { code: 'df.loc[row_label, col_label]', desc: 'Chọn theo tên nhãn hàng & tên cột' },
      { code: 'df.iloc[row_idx, col_idx]', desc: 'Chọn theo chỉ số vị trí (0, 1, 2...)' },
      { code: 'df.set_index("Name")', desc: 'Đặt 1 cột làm nhãn Index của bảng' },
    ],
    vocabTerms: [
      { en: 'Label-based Indexing (loc)', vi: 'Truy xuất dựa trên tên nhãn' },
      { en: 'Integer-location (iloc)', vi: 'Truy xuất dựa trên vị trí số nguyên' },
      { en: 'Slicing', vi: 'Cắt lát một dải hàng hoặc cột liên tiếp' },
    ],
  },
  {
    id: 'pd-06',
    chapterNumber: 6,
    stage: 'access',
    emoji: '🔍',
    termEn: 'Filtering (Boolean Masking)',
    termVi: 'Lọc dữ liệu theo điều kiện',
    videoTimestamp: '00:36:32',
    videoSeconds: 2192,
    level: 'Thực hành',
    oneLiner:
      'Giữ lại những dòng thỏa mãn 1 hoặc nhiều điều kiện logic (ví dụ: Pokémon cao >= 2m VÀ hệ Water) bằng kỹ thuật mặt nạ True/False.',
    explanationVi:
      'Khi bạn viết `df["Height"] >= 2`, Pandas không lọc ngay mà tạo ra một Series toàn `True`/`False` (gọi là Boolean Mask). Khi đặt mặt nạ đó vào `df[mask]`, Pandas chỉ giữ lại các dòng mang giá trị `True`. Để ghép nhiều điều kiện, Pandas BẮT BUỘC dùng toán tử bitwise `&` (VÀ), `|` (HOẶC), `~` (PHỦ ĐỊNH) và bọc mỗi điều kiện trong cặp ngoặc tròn `(...)`.',
    excelAnalogyVi:
      'Chính là nút phễu **Filter (Bộ lọc)** trên thanh tiêu đề Excel — cho phép bạn lọc cột Tuổi > 20 đồng thời cột Thành phố = "Hà Nội".',
    codeSnippet: `# Lọc 1 điều kiện
tall_pokemon = df[df["Height"] >= 2]

# Lọc kết hợp NHIỀU điều kiện: dùng & (VÀ), | (HOẶC) + BỌC NGOẶC TRÒN!
water_heavy = df[(df["Type1"] == "Water") & (df["Weight"] > 100)]

# Lọc nằm trong danh sách (.isin) và tìm chuỗi (.str.contains)
starters = df[df["Type1"].isin(["Fire", "Water", "Grass"])]
dragon_like = df[df.index.str.contains("saur", case=False)]

# Cách viết cực gọn, dễ đọc như tiếng Anh: .query()
fast_filter = df.query("Height >= 2 and Legendary == 1")`,
    outputPreview: `# Trả về DataFrame mới chỉ chứa các dòng thỏa mãn điều kiện
# Ví dụ: Gyarados (Water, 235.0 kg), Lapras (Water, 220.0 kg)...`,
    commonMistakeVi:
      'Lỗi kinh điển số 1 của người mới: viết `df[df["A"] > 5 and df["B"] < 10]` (dùng chữ `and`/`or` hoặc quên dấu ngoặc tròn `()` quanh từng vế) sẽ nổ ngay lỗi `ValueError: The truth value of a Series is ambiguous`. Luôn viết `(điều_kiện_1) & (điều_kiện_2)`!',
    keyMethods: [
      { code: 'df[df["Col"] >= val]', desc: 'Lọc 1 điều kiện bằng Boolean Mask' },
      { code: 'df[(c1) & (c2)] / df[(c1) | (c2)]', desc: 'Lọc kết hợp VÀ (&) / HOẶC (|)' },
      { code: 'df["Col"].isin([...])', desc: 'Lọc các dòng có giá trị thuộc danh sách cho trước' },
      { code: 'df.query("A > 5 and B < 10")', desc: 'Lọc bằng biểu thức chuỗi ngắn gọn, dễ đọc' },
    ],
    vocabTerms: [
      { en: 'Boolean Mask', vi: 'Mặt nạ đúng/sai (True/False) dùng để lọc dòng' },
      { en: 'Bitwise Operator (&, |, ~)', vi: 'Toán tử logic theo từng phần tử trong Pandas' },
      { en: 'Conditional Filtering', vi: 'Lọc dữ liệu theo điều kiện' },
    ],
  },
  {
    id: 'pd-07',
    chapterNumber: 7,
    stage: 'transform',
    emoji: '➕',
    termEn: 'Aggregation & GroupBy',
    termVi: 'Tổng hợp thống kê & Gom nhóm dữ liệu',
    videoTimestamp: '00:43:06',
    videoSeconds: 2586,
    level: 'Thực hành',
    oneLiner:
      'Gom hàng nghìn dòng dữ liệu thành những con số biết nói: tổng, trung bình, lớn nhất, nhỏ nhất, đếm số lượng — cho toàn bảng hoặc theo từng nhóm.',
    explanationVi:
      'Aggregation giúp tóm gọn bảng lớn thành chỉ số phân tích: `.mean()`, `.sum()`, `.min()`, `.max()`, `.count()`, `.value_counts()`. Sức mạnh thực sự bùng nổ khi kết hợp với `.groupby("cột_nhóm")` theo nguyên lý **Split – Apply – Combine**: tách bảng theo từng nhóm (vd từng hệ `Type1`: Fire, Water, Grass...) → áp dụng hàm tính toán trên từng nhóm → gộp kết quả thành bảng tóm tắt.',
    excelAnalogyVi:
      'Toàn bộ sức mạnh của **Pivot Table (Bảng xoay)** và các hàm `SUMIF`, `AVERAGEIF`, `COUNTIF` trong Excel — nhưng chỉ tốn đúng 1 dòng code.',
    codeSnippet: `# 1. Thống kê toàn bảng (numeric_only=True để bỏ qua cột chữ)
print(df.mean(numeric_only=True))
print(df["Height"].max())

# 2. Đếm tần suất xuất hiện của từng loại
print(df["Type1"].value_counts().head(5))

# 3. GroupBy: Chia theo hệ Type1 -> tính chiều cao TB & cân nặng lớn nhất
summary = df.groupby("Type1").agg(
    avg_height=("Height", "mean"),
    max_weight=("Weight", "max"),
    total_count=("Height", "count"),
).sort_values("avg_height", ascending=False)

print(summary.head(4))`,
    outputPreview: `          avg_height  max_weight  total_count
Type1
Dragon          2.66       210.0            3
Ice             1.55       406.0            2
Rock            1.84       210.0            9
Water           1.31       235.0           28`,
    commonMistakeVi:
      'Trong Pandas 2.x, gọi `df.mean()` trên bảng có cả cột chữ sẽ báo lỗi `TypeError` — nhớ truyền `numeric_only=True` hoặc chọn riêng cột số `df["Height"].mean()`. Ngoài ra `.count()` chỉ đếm ô KHÔNG rỗng (bỏ qua `NaN`), khác với `len(df)`.',
    keyMethods: [
      { code: 'df.mean(numeric_only=True)', desc: 'Tính giá trị trung bình các cột số' },
      { code: 'df["Col"].value_counts()', desc: 'Đếm số lần xuất hiện của từng giá trị' },
      { code: 'df.groupby("Group")["Val"].mean()', desc: 'Tính trung bình theo từng nhóm' },
      { code: 'df.groupby(...).agg(...)', desc: 'Áp dụng nhiều phép thống kê cùng lúc' },
    ],
    vocabTerms: [
      { en: 'Aggregation', vi: 'Phép tổng hợp nhiều giá trị thành một con số' },
      { en: 'Split-Apply-Combine', vi: 'Quy trình Tách nhóm → Tính toán → Gộp kết quả' },
      { en: 'Pivot Table', vi: 'Bảng xoay tổng hợp đa chiều' },
    ],
  },
  {
    id: 'pd-08',
    chapterNumber: 8,
    stage: 'transform',
    emoji: '🧹',
    termEn: 'Data Cleaning',
    termVi: 'Làm sạch dữ liệu bẩn (Missing, Duplicates, Types)',
    videoTimestamp: '00:50:57',
    videoSeconds: 3057,
    level: 'Thực hành',
    oneLiner:
      'Bước sống còn trước khi phân tích hay huấn luyện AI ("Rác vào → Rác ra"): xóa cột thừa, xử lý ô trống `NaN`, chuẩn hóa chữ, ép kiểu dữ liệu và xóa dòng trùng.',
    explanationVi:
      'Dữ liệu ngoài đời thực luôn lộn xộn: ô bị bỏ trống (`NaN` / `None`), tên viết hoa/thường lẫn lộn (`"grass"`, `"Grass "`), ngày tháng bị lưu thành chuỗi chữ, giá trị trùng lặp y hệt nhau. Pandas cung cấp bộ công cụ dọn dẹp chuẩn 5 bước:\n1) Xóa cột vô ích (`drop`)\n2) Xử lý giá trị thiếu (`dropna` hoặc điền thay thế `fillna`)\n3) Chuẩn hóa chữ & thay thế (`str.strip()`, `str.lower()`, `replace`)\n4) Sửa kiểu dữ liệu (`astype`, `to_datetime`)\n5) Xóa bản ghi trùng (`drop_duplicates`).',
    excelAnalogyVi:
      'Giống việc bạn mở file khách hàng gửi tới đầy ô trống, thừa dấu cách, dòng bị copy lặp 2 lần — bạn phải dùng Find & Replace, Trim, Remove Duplicates trước khi làm báo cáo.',
    codeSnippet: `# 1. Xóa cột không cần thiết
df = df.drop(columns=["Legendary"])

# 2. Xử lý dữ liệu thiếu (NaN)
print(df.isna().sum())                         # Đếm số ô thiếu ở mỗi cột
df["Type2"] = df["Type2"].fillna("None")       # Điền giá trị mặc định
# Hoặc xóa dòng bị thiếu ở cột quan trọng:
df = df.dropna(subset=["Height", "Weight"])

# 3. Chuẩn hóa văn bản & thay thế giá trị sai
df["Type1"] = df["Type1"].str.strip().str.title()
df["Type1"] = df["Type1"].replace({"Grass": "GRASS"})

# 4. Đổi kiểu dữ liệu & xóa dòng trùng lặp
df["Weight"] = df["Weight"].astype(float)
df = df.drop_duplicates()`,
    outputPreview: `Type1      0
Type2     83   # 83 Pokémon không có hệ 2 -> fillna("None") là sạch!
Height     0
Weight     0`,
    commonMistakeVi:
      'Nhiều người viết `df.dropna()` hoặc `df.drop(columns=[...])` mà KHÔNG gán lại `df = df.dropna()`, xong thắc mắc sao bảng gốc không thay đổi! Hầu hết hàm cleaning trả về một bảng mới — hãy luôn gán lại `df = ...`.',
    keyMethods: [
      { code: 'df.isna().sum()', desc: 'Kiểm tra mỗi cột có bao nhiêu ô bị thiếu (NaN)' },
      { code: 'df.fillna(val) / df.dropna()', desc: 'Điền giá trị thay thế hoặc xóa dòng thiếu' },
      { code: 'df.drop(columns=[...])', desc: 'Xóa các cột không dùng tới' },
      { code: 'df.drop_duplicates()', desc: 'Xóa các dòng bị trùng lặp hoàn toàn' },
      { code: 'df["Col"].astype(float)', desc: 'Ép kiểu dữ liệu của cột cho đúng' },
    ],
    vocabTerms: [
      { en: 'Missing Value (NaN)', vi: 'Giá trị bị khuyết / trống (Not a Number)' },
      { en: 'Imputation', vi: 'Kỹ thuật điền bù dữ liệu thiếu (bằng mean/median/mode)' },
      { en: 'Garbage In, Garbage Out', vi: 'Dữ liệu đầu vào bẩn thì mô hình AI ra kết quả sai' },
    ],
  },
  {
    id: 'pd-09',
    chapterNumber: 9,
    stage: 'ml-bridge',
    emoji: '🔗',
    termEn: 'Combining Data (Merge & Concat)',
    termVi: 'Gộp nhiều bảng dữ liệu (giống SQL JOIN / VLOOKUP)',
    level: 'Mở rộng AI',
    oneLiner:
      'Sau khi học xong video 1 tiếng, đây là kỹ năng tiếp theo bạn chắc chắn sẽ gặp: ghép dữ liệu từ 2–3 file CSV khác nhau thành 1 bảng duy nhất.',
    explanationVi:
      'Trong dự án thực tế, thông tin hiếm khi nằm gọn trong 1 file (vd: bảng `orders.csv` chứa mã khách `user_id`, còn bảng `users.csv` mới chứa tên và tuổi khách). Pandas có 2 vũ khí chính:\n• `pd.concat([df1, df2])`: Xếp chồng 2 bảng có cùng cấu trúc cột (nối thêm dòng mới, vd gộp doanh thu tháng 1 + tháng 2).\n• `pd.merge(df1, df2, on="id", how="left")`: Ghép ngang 2 bảng theo cột khóa chung (giống hệt `VLOOKUP` trong Excel hoặc `JOIN` trong SQL).',
    excelAnalogyVi:
      '`concat` = copy-paste thêm các dòng từ file tháng 2 xuống đáy file tháng 1. `merge` = dùng hàm `VLOOKUP` / `XLOOKUP` để tra thông tin từ bảng danh mục sang bảng hóa đơn.',
    codeSnippet: `import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2], "user_id": [101, 102], "amount": [50, 120]})
users  = pd.DataFrame({"user_id": [101, 102], "name": ["An", "Bình"]})

# Ghép 2 bảng theo cột khóa chung "user_id"
full = pd.merge(orders, users, on="user_id", how="left")
print(full)`,
    outputPreview: `   order_id  user_id  amount  name
0         1      101      50    An
1         2      102     120  Bình`,
    commonMistakeVi:
      'Chú ý chọn đúng kiểu `how="left"` (giữ toàn bộ bảng trái) thay vì mặc định `how="inner"` (có thể âm thầm làm mất các dòng không khớp khóa mà bạn không hay biết).',
    keyMethods: [
      { code: 'pd.merge(df1, df2, on="id", how="left")', desc: 'Ghép ngang 2 bảng theo cột khóa chung' },
      { code: 'pd.concat([df1, df2], ignore_index=True)', desc: 'Nối dọc nhiều bảng và đánh lại index 0..N' },
    ],
    vocabTerms: [
      { en: 'Inner / Left Join', vi: 'Kiểu ghép giữ phần giao nhau / giữ toàn bộ bảng trái' },
      { en: 'Foreign Key', vi: 'Cột khóa chung liên kết giữa 2 bảng' },
    ],
  },
  {
    id: 'pd-10',
    chapterNumber: 10,
    stage: 'ml-bridge',
    emoji: '🤖',
    termEn: 'Pandas → Machine Learning Bridge',
    termVi: 'Cầu nối từ DataFrame sang mô hình AI (Scikit-Learn)',
    level: 'Mở rộng AI',
    oneLiner:
      'Kết nối trực tiếp những gì bạn học ở tab "Khái niệm AI & ML": biến bảng Pandas sạch thành ma trận Features (X) và nhãn (y) để huấn luyện mô hình.',
    explanationVi:
      'Ở video 27 phút về AI/ML, bạn đã biết máy học chỉ hiểu **con số** (Features `X` và Label `y`). Pandas là cầu nối cuối cùng trước khi gọi `model.fit(X_train, y_train)`:\n1) Mã hóa cột chữ (Categorical) thành cột số 0/1 bằng `pd.get_dummies()` (One-Hot Encoding).\n2) Tách cột mục tiêu `y` và các cột đặc trưng `X = df.drop(columns=["target"])`.\n3) Chia tập Train/Test và đưa thẳng vào `scikit-learn` hoặc chuyển sang mảng NumPy bằng `.to_numpy()`.',
    excelAnalogyVi:
      'Nếu quá trình làm sạch Pandas là sơ chế rửa rau, thái thịt gọn gàng thì bước này là xếp nguyên liệu vào đúng khay (Khay đầu vào `X` và Khay đáp án `y`) để đưa vào bếp nấu (mô hình ML).',
    codeSnippet: `import pandas as pd

# Giả sử muốn dự đoán Pokémon có phải Legendary (0/1) không
clean = df[["Type1", "Height", "Weight", "Legendary"]].dropna()

# 1. Biến cột chữ "Type1" thành các cột số 0/1 (One-Hot Encoding)
encoded = pd.get_dummies(clean, columns=["Type1"], drop_first=True)

# 2. Tách Features (X) và Label (y)
X = encoded.drop(columns=["Legendary"])
y = encoded["Legendary"]

print("Kích thước X:", X.shape, "| Kích thước y:", y.shape)
# Bước tiếp theo: train_test_split(X, y) -> model.fit(X_train, y_train)`,
    outputPreview: `Kích thước X: (150, 16) | Kích thước y: (150,)
# Sẵn sàng đưa trực tiếp vào scikit-learn / XGBoost / PyTorch!`,
    commonMistakeVi:
      'Đừng bao giờ quên tách cột đáp án `y` ra khỏi `X` (`df.drop(columns=["target"])`), nếu không mô hình sẽ "nhìn thấy đáp án trước" (Data Leakage) và đạt độ chính xác 100% ảo!',
    keyMethods: [
      { code: 'pd.get_dummies(df, columns=[...])', desc: 'Biến cột phân loại dạng chữ thành cột số 0/1' },
      { code: 'df.drop(columns=["target"])', desc: 'Tách ma trận đặc trưng đầu vào X' },
      { code: 'df.to_numpy()', desc: 'Chuyển DataFrame sang mảng NumPy cho PyTorch/TF' },
      { code: 'df.corr(numeric_only=True)', desc: 'Xem mức độ tương quan giữa các cột số' },
    ],
    vocabTerms: [
      { en: 'One-Hot Encoding', vi: 'Mã hóa biến phân loại thành các cột nhị phân 0/1' },
      { en: 'Feature Matrix (X) & Target (y)', vi: 'Ma trận đặc trưng đầu vào & Nhãn cần dự đoán' },
      { en: 'Data Leakage', vi: 'Rò rỉ đáp án vào dữ liệu huấn luyện' },
    ],
  },
];

export const PANDAS_ROADMAP: PandasRoadmapPhase[] = [
  {
    id: 'phase-1',
    phaseBadge: 'Chặng 1',
    days: 'Ngày 1 – 2',
    duration: '~1.5 – 2 giờ',
    title: 'Dựng môi trường & Hiểu cấu trúc Series / DataFrame',
    goal: 'Tự tin tạo, xem, thêm cột/dòng cho bảng dữ liệu bằng Python mà không cần nhìn mẫu.',
    videoRange: '00:00:00 → 00:22:14 (Intro, Series, DataFrames)',
    chaptersCovered: ['Intro to Pandas', 'Series', 'DataFrames'],
    tasks: [
      {
        id: 'p1-t1',
        text: 'Mở Jupyter Notebook (hoặc Google Colab / VS Code Notebook) — học Pandas trên Notebook sướng gấp 5 lần chạy file .py thường vì thấy ngay bảng sau mỗi ô code.',
      },
      {
        id: 'p1-t2',
        text: 'Xem đoạn 00:00:00 – 00:13:09, tự tay gõ lại cách tạo Series từ list và dict, thử gắn custom index và lọc 1 điều kiện.',
      },
      {
        id: 'p1-t3',
        text: 'Xem đoạn 00:13:09 – 00:22:14, tự tạo DataFrame danh sách 5 người bạn (Tên, Tuổi, Thành phố), sau đó thêm cột "Năm sinh" và thêm 2 dòng mới bằng pd.concat.',
      },
    ],
    miniExercise:
      'Tạo một DataFrame ghi lại chi tiêu 5 ngày gần nhất của bạn (Ngày, Món, Số tiền), rồi thêm cột "Vượt ngân sách" (True nếu > 100.000đ).',
  },
  {
    id: 'phase-2',
    phaseBadge: 'Chặng 2',
    days: 'Ngày 3 – 5',
    duration: '~3 giờ',
    title: 'Đọc file thật & Thành thạo Selection + Filtering',
    goal: 'Mở bất kỳ file CSV nào và rút trích đúng dữ liệu cần tìm trong vòng 10 giây.',
    videoRange: '00:22:14 → 00:43:06 (Importing, Selection, Filtering)',
    chaptersCovered: ['Importing', 'Selection', 'Filtering'],
    tasks: [
      {
        id: 'p2-t1',
        text: 'Tải file pokemon.csv (hoặc lấy ngay file Comprehensible Input.csv trong thư mục sheets/ của dự án này!) và đọc bằng pd.read_csv().',
      },
      {
        id: 'p2-t2',
        text: 'Tập phản xạ "Bộ 3 khám phá": luôn chạy df.head(), df.shape, df.info() mỗi khi mở file mới.',
      },
      {
        id: 'p2-t3',
        text: 'Phân biệt rạch ròi .loc[] (nhãn) và .iloc[] (số thứ tự) bằng cách tự viết 5 câu truy vấn khác nhau.',
      },
      {
        id: 'p2-t4',
        text: 'Luyện lọc đa điều kiện với &, |, ~, .isin() và .str.contains() — cố tình thử gõ sai (dùng `and`) để nhận diện thông báo lỗi và nhớ mãi.',
      },
    ],
    miniExercise:
      'Mở một file CSV từ vựng trong thư mục sheets/ của chính bạn: lọc ra tất cả từ có độ dài > 8 ký tự HOẶC thuộc chủ đề bạn thích, rồi in cột Word và Meaning.',
  },
  {
    id: 'phase-3',
    phaseBadge: 'Chặng 3',
    days: 'Ngày 6 – 9',
    duration: '~4 giờ',
    title: 'Tổng hợp GroupBy & Làm sạch dữ liệu bẩn',
    goal: 'Biến dữ liệu thô, đầy lỗi và ô trống thành bảng phân tích sạch đẹp và có thống kê nhóm.',
    videoRange: '00:43:06 → Hết video (Aggregation, Data Cleaning)',
    chaptersCovered: ['Aggregation', 'Data Cleaning'],
    tasks: [
      {
        id: 'p3-t1',
        text: 'Xem 00:43:06 – 00:50:57: luyện .value_counts(), .mean(numeric_only=True) và viết ít nhất 3 câu df.groupby(...).agg(...).',
      },
      {
        id: 'p3-t2',
        text: 'Xem 00:50:57 – hết video: thực hành đầy đủ pipeline 5 bước làm sạch (isna → dropna/fillna → str.strip/replace → astype → drop_duplicates).',
      },
      {
        id: 'p3-t3',
        text: 'Lưu bảng đã làm sạch ra file mới bằng df.to_csv("cleaned.csv", index=False) và mở lại bằng Excel để kiểm chứng.',
      },
    ],
    miniExercise:
      'Tải bộ dữ liệu kinh điển Titanic (trên Kaggle hoặc GitHub): đếm số ô thiếu ở cột Age & Cabin, điền Age thiếu bằng tuổi trung vị (median), rồi dùng groupby("Pclass")["Survived"].mean() xem hạng vé nào sống sót cao nhất!',
  },
  {
    id: 'phase-4',
    phaseBadge: 'Chặng 4',
    days: 'Ngày 10 – 14',
    duration: '~4 – 5 giờ',
    title: 'Dự án EDA Mini & Nối sang Machine Learning',
    goal: 'Kết hợp toàn bộ 8 kỹ năng + Merge + chuẩn bị dữ liệu đầu vào X, y cho mô hình AI đầu tiên.',
    videoRange: 'Mở rộng sau video (Chương 9 & 10)',
    chaptersCovered: ['Merge & Concat', 'Pandas → ML Bridge'],
    tasks: [
      {
        id: 'p4-t1',
        text: 'Thực hành nối 2 bảng khác nhau bằng pd.merge(df1, df2, on="id", how="left").',
      },
      {
        id: 'p4-t2',
        text: 'Dùng df["Col"].plot(kind="bar") hoặc matplotlib để vẽ 2 biểu đồ nhanh từ kết quả groupby.',
      },
      {
        id: 'p4-t3',
        text: 'Chuyển cột chữ thành số bằng pd.get_dummies(), tách X và y, rồi thử chạy mô hình đầu tiên (LogisticRegression hoặc RandomForest) trong scikit-learn!',
      },
    ],
    miniExercise:
      'Hoàn thành 1 Notebook EDA (Exploratory Data Analysis) hoàn chỉnh dài ~25 dòng code trả lời 5 câu hỏi thú vị từ một dataset thực tế (Titanic / Netflix Movies / House Prices).',
  },
];

export const PANDAS_CHEATSHEET: PandasCheatItem[] = [
  {
    category: 'Khởi tạo & Đọc file',
    code: 'import pandas as pd',
    descVi: 'Import thư viện Pandas theo chuẩn',
  },
  {
    category: 'Khởi tạo & Đọc file',
    code: 'df = pd.read_csv("data.csv", encoding="utf-8")',
    descVi: 'Đọc file CSV vào DataFrame (hỗ trợ tiếng Việt)',
  },
  {
    category: 'Khởi tạo & Đọc file',
    code: 'df = pd.read_json("data.json")',
    descVi: 'Đọc file JSON vào DataFrame',
  },
  {
    category: 'Khởi tạo & Đọc file',
    code: 'df = pd.read_excel("file.xlsx", sheet_name=0)',
    descVi: 'Đọc file Excel (cần cài thêm openpyxl)',
  },
  {
    category: 'Khởi tạo & Đọc file',
    code: 'df.to_csv("output.csv", index=False)',
    descVi: 'Lưu DataFrame ra CSV (bỏ cột số thứ tự dư thừa)',
  },
  {
    category: 'Khám phá nhanh',
    code: 'df.head(5)  # hoặc df.tail(5)',
    descVi: 'Xem 5 dòng đầu tiên / 5 dòng cuối cùng',
  },
  {
    category: 'Khám phá nhanh',
    code: 'df.shape',
    descVi: 'Trả về tuple (số_hàng, số_cột)',
  },
  {
    category: 'Khám phá nhanh',
    code: 'df.info()',
    descVi: 'Xem danh sách cột, số lượng non-null và kiểu dữ liệu (dtype)',
  },
  {
    category: 'Khám phá nhanh',
    code: 'df.describe()',
    descVi: 'Thống kê nhanh (count, mean, std, min, 25%, 50%, 75%, max) các cột số',
  },
  {
    category: 'Khám phá nhanh',
    code: 'df.columns.tolist()',
    descVi: 'Lấy danh sách tên toàn bộ các cột',
  },
  {
    category: 'Chọn dữ liệu (Selection)',
    code: 'df["Age"]',
    descVi: 'Chọn 1 cột (trả về Series)',
  },
  {
    category: 'Chọn dữ liệu (Selection)',
    code: 'df[["Name", "Age"]]',
    descVi: 'Chọn nhiều cột (trả về DataFrame — dùng 2 ngoặc vuông)',
  },
  {
    category: 'Chọn dữ liệu (Selection)',
    code: 'df.loc["Pikachu", ["Type1", "Height"]]',
    descVi: 'Chọn theo NHÃN hàng và tên cột',
    note: 'Slice với .loc BAO GỒM điểm cuối',
  },
  {
    category: 'Chọn dữ liệu (Selection)',
    code: 'df.iloc[0:10, 0:3]',
    descVi: 'Chọn 10 hàng đầu (0..9) và 3 cột đầu (0..2) theo VỊ TRÍ SỐ',
    note: 'Slice với .iloc KHÔNG bao gồm điểm cuối',
  },
  {
    category: 'Lọc (Filtering)',
    code: 'df[df["Height"] >= 2]',
    descVi: 'Lọc các dòng thỏa mãn 1 điều kiện',
  },
  {
    category: 'Lọc (Filtering)',
    code: 'df[(df["Type1"] == "Water") & (df["Weight"] > 50)]',
    descVi: 'Lọc đồng thời 2 điều kiện (VÀ = &, HOẶC = |, PHỦ ĐỊNH = ~)',
    note: 'Luôn bọc ngoặc tròn () quanh từng điều kiện',
  },
  {
    category: 'Lọc (Filtering)',
    code: 'df[df["Type1"].isin(["Fire", "Water"])]',
    descVi: 'Lọc các dòng có giá trị nằm trong danh sách',
  },
  {
    category: 'Lọc (Filtering)',
    code: 'df[df["Name"].str.contains("saur", case=False, na=False)]',
    descVi: 'Lọc dòng chứa chuỗi con không phân biệt hoa thường',
  },
  {
    category: 'Lọc (Filtering)',
    code: 'df.query("Height >= 2 and Weight < 100")',
    descVi: 'Lọc bằng cú pháp chuỗi gọn gàng dễ đọc',
  },
  {
    category: 'Thống kê & Nhóm',
    code: 'df["Type1"].value_counts()',
    descVi: 'Đếm tần suất xuất hiện của từng giá trị trong cột',
  },
  {
    category: 'Thống kê & Nhóm',
    code: 'df.mean(numeric_only=True)',
    descVi: 'Tính trung bình toàn bộ cột số',
  },
  {
    category: 'Thống kê & Nhóm',
    code: 'df.groupby("Type1")["Height"].mean()',
    descVi: 'Tính chiều cao trung bình theo từng nhóm Type1',
  },
  {
    category: 'Thống kê & Nhóm',
    code: 'df.groupby("Type1").agg(avg_h=("Height", "mean"), n=("Height", "count"))',
    descVi: 'Tính nhiều phép tổng hợp cùng lúc và đặt tên cột rõ ràng',
  },
  {
    category: 'Thống kê & Nhóm',
    code: 'df.sort_values("Weight", ascending=False)',
    descVi: 'Sắp xếp bảng giảm dần theo cột Weight',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df.isna().sum()',
    descVi: 'Đếm tổng số ô bị thiếu (NaN) ở từng cột',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df = df.dropna(subset=["Age"])',
    descVi: 'Xóa các dòng bị thiếu giá trị ở cột Age',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df["Age"] = df["Age"].fillna(df["Age"].median())',
    descVi: 'Điền ô trống bằng giá trị trung vị (median)',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df = df.drop(columns=["UnusedCol"])',
    descVi: 'Xóa bỏ cột không cần thiết',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df = df.drop_duplicates()',
    descVi: 'Xóa các dòng bị trùng lặp',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df["Name"] = df["Name"].str.strip().str.lower()',
    descVi: 'Xóa khoảng trắng thừa hai đầu và đưa về chữ thường',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df["Price"] = df["Price"].astype(float)',
    descVi: 'Ép kiểu cột sang số thực (float)',
  },
  {
    category: 'Làm sạch (Cleaning)',
    code: 'df["Date"] = pd.to_datetime(df["Date"])',
    descVi: 'Chuyển cột chữ sang kiểu ngày tháng chuẩn để lọc theo năm/tháng',
  },
  {
    category: 'Gộp bảng & Chuẩn bị AI',
    code: 'pd.concat([df1, df2], ignore_index=True)',
    descVi: 'Nối dọc 2 bảng có cùng cột',
  },
  {
    category: 'Gộp bảng & Chuẩn bị AI',
    code: 'pd.merge(orders, users, on="user_id", how="left")',
    descVi: 'Ghép ngang 2 bảng theo cột khóa chung (giống VLOOKUP / LEFT JOIN)',
  },
  {
    category: 'Gộp bảng & Chuẩn bị AI',
    code: 'df_num = pd.get_dummies(df, columns=["Type1"], drop_first=True)',
    descVi: 'One-Hot Encoding biến cột chữ thành các cột số 0/1 cho mô hình ML',
  },
  {
    category: 'Gộp bảng & Chuẩn bị AI',
    code: 'X = df_num.drop(columns=["Target"]); y = df_num["Target"]',
    descVi: 'Tách Features (X) và Label (y) trước khi train mô hình AI',
  },
];

export const PANDAS_QUIZ: PandasQuizItem[] = [
  {
    id: 'pq-1',
    topic: 'Series vs DataFrame',
    questionVi: 'Sự khác nhau cốt lõi nhất giữa Pandas Series và DataFrame là gì?',
    options: [
      'Series là mảng 1 chiều (1 cột có index); DataFrame là bảng 2 chiều (nhiều cột ghép lại).',
      'Series chỉ lưu được số nguyên, còn DataFrame chỉ lưu được chữ.',
      'Series đọc được file CSV còn DataFrame chỉ đọc được JSON.',
      'Không khác nhau, chỉ là 2 tên gọi khác nhau của cùng một đối tượng.',
    ],
    correctIndex: 0,
    explanationVi:
      'Chính xác! Một DataFrame thực chất là tập hợp nhiều Series (các cột) dùng chung một bộ Index.',
  },
  {
    id: 'pq-2',
    topic: 'Selection',
    questionVi: 'Đoạn code nào chọn ĐÚNG 2 cột "Name" và "Height" trả về một DataFrame?',
    options: [
      'df["Name", "Height"]',
      'df[["Name", "Height"]]',
      'df.select("Name", "Height")',
      'df("Name", "Height")',
    ],
    correctIndex: 1,
    explanationVi:
      'Khi chọn nhiều cột phải truyền vào một list tên cột bên trong ngoặc vuông ngoài, nên có 2 lớp ngoặc vuông: `df[["Name", "Height"]]`.',
  },
  {
    id: 'pq-3',
    topic: 'Selection (loc vs iloc)',
    questionVi: 'Điểm khác biệt quan trọng giữa `.loc[]` và `.iloc[]` là gì?',
    options: [
      '.loc[] dùng cho cột chữ, .iloc[] dùng cho cột số.',
      '.loc[] nhanh hơn .iloc[] gấp 10 lần.',
      '.loc[] chọn theo NHÃN (label, lấy cả điểm cuối), còn .iloc[] chọn theo VỊ TRÍ SỐ (không lấy điểm cuối).',
      '.loc[] chỉ chọn hàng, còn .iloc[] chỉ chọn cột.',
    ],
    correctIndex: 2,
    explanationVi:
      'Mẹo nhớ: chữ `i` trong `iloc` là **integer** (vị trí số nguyên 0, 1, 2...), còn `loc` là **label** (tên nhãn).',
  },
  {
    id: 'pq-4',
    topic: 'Filtering',
    questionVi: 'Đoạn code lọc 2 điều kiện dưới đây bị lỗi vì sao?',
    codeContext: 'df[df["Height"] > 2 and df["Weight"] > 50]',
    options: [
      'Vì thiếu dấu chấm phẩy ở cuối dòng.',
      'Vì Pandas yêu cầu dùng `&` thay cho `and` và phải bọc ngoặc tròn `(...)` quanh mỗi điều kiện.',
      'Vì không thể lọc 2 cột số cùng một lúc trong Pandas.',
      'Vì phải viết `df.filter(...)` mới lọc được.',
    ],
    correctIndex: 1,
    explanationVi:
      'Cách viết đúng là: `df[(df["Height"] > 2) & (df["Weight"] > 50)]`. Toán tử `and`/`or` của Python thuần không hoạt động trên cả một Series.',
  },
  {
    id: 'pq-5',
    topic: 'Importing & EDA',
    questionVi: 'Ngay sau khi đọc file CSV mới, lệnh nào giúp bạn thấy nhanh cột nào bị thiếu dữ liệu (non-null) và kiểu dữ liệu (dtype) của từng cột?',
    options: ['df.info()', 'df.tail()', 'df.sort_values()', 'df.drop_duplicates()'],
    correctIndex: 0,
    explanationVi:
      '`df.info()` cho bạn cái nhìn X-quang toàn bộ bảng: tổng số dòng, số giá trị non-null mỗi cột, dtype và dung lượng RAM.',
  },
  {
    id: 'pq-6',
    topic: 'Data Cleaning',
    questionVi: 'Bạn chạy dòng code `df.dropna()` nhưng ngay sau đó in `df` ra vẫn thấy còn nguyên các ô NaN. Nguyên nhân là gì?',
    options: [
      'Vì dropna() chỉ xóa được số 0 chứ không xóa được NaN.',
      'Vì dropna() trả về một DataFrame MỚI chứ không tự sửa bảng gốc — bạn cần gán lại `df = df.dropna()`.',
      'Vì phải chạy lệnh đó 2 lần liên tiếp.',
      'Vì thiếu thư viện NumPy.',
    ],
    correctIndex: 1,
    explanationVi:
      'Hầu hết các hàm làm sạch trong Pandas (`drop`, `dropna`, `fillna`, `drop_duplicates`) mặc định trả về bản sao mới để tránh làm hỏng dữ liệu gốc. Luôn nhớ gán lại `df = ...`!',
  },
  {
    id: 'pq-7',
    topic: 'Aggregation',
    questionVi: 'Muốn tính cân nặng trung bình của Pokémon chia theo từng hệ `Type1` (Fire, Water, Grass...), bạn viết lệnh nào?',
    options: [
      'df.mean("Type1", "Weight")',
      'df.groupby("Type1")["Weight"].mean()',
      'df["Type1"].sum("Weight")',
      'df.filter("Type1").mean()',
    ],
    correctIndex: 1,
    explanationVi:
      'Cú pháp kinh điển của Split-Apply-Combine: `df.groupby("cột_nhóm")["cột_cần_tính"].hàm_tổng_hợp()`.',
  },
  {
    id: 'pq-8',
    topic: 'Data Cleaning',
    questionVi: 'Lệnh nào đếm chính xác số lượng ô bị thiếu (NaN) ở TỪNG CỘT của DataFrame?',
    options: ['df.isna().sum()', 'df.count().isna()', 'df.missing()', 'df.dropna().count()'],
    correctIndex: 0,
    explanationVi:
      '`df.isna()` tạo bảng True/False (True = 1, False = 0), cộng dọc bằng `.sum()` sẽ ra đúng tổng số ô thiếu của mỗi cột!',
  },
  {
    id: 'pq-9',
    topic: 'Data Cleaning',
    questionVi: 'Nếu cột `Age` của tập khách hàng bị thiếu 5% giá trị (có một vài khách có tuổi cực lớn 95), cách xử lý hợp lý nhất để không mất 5% dòng dữ liệu là gì?',
    options: [
      'Xóa luôn toàn bộ cột Age.',
      'Điền số 0 vào tất cả các ô bị thiếu.',
      'Điền bằng giá trị trung vị: `df["Age"] = df["Age"].fillna(df["Age"].median())`.',
      'Chuyển cột Age thành chuỗi chữ "Unknown".',
    ],
    correctIndex: 2,
    explanationVi:
      'Điền bằng **median (trung vị)** là kỹ thuật Imputation rất phổ biến vì nó ít bị kéo lệch bởi các giá trị ngoại lai (outliers) như tuổi 95 so với trung bình (mean).',
  },
  {
    id: 'pq-10',
    topic: 'Selection (iloc)',
    questionVi: 'Lệnh `df.iloc[0:3]` trả về bao nhiêu hàng?',
    options: ['2 hàng (0, 1)', '3 hàng (0, 1, 2)', '4 hàng (0, 1, 2, 3)', 'Báo lỗi cú pháp'],
    correctIndex: 1,
    explanationVi:
      '`.iloc` tuân theo chuẩn Python slicing `[start:stop)` — lấy từ 0 đến `stop - 1`, tức là các hàng 0, 1, 2 (đúng 3 hàng).',
  },
  {
    id: 'pq-11',
    topic: 'Filtering',
    questionVi: 'Muốn lọc nhanh tất cả các dòng có `Type1` là "Fire", "Water" hoặc "Electric" mà không phải viết 3 dấu `|` dài dòng, nên dùng hàm nào?',
    options: [
      'df[df["Type1"].isin(["Fire", "Water", "Electric"])]',
      'df[df["Type1"] == ["Fire", "Water", "Electric"]]',
      'df[df["Type1"].contains(["Fire", "Water"])]',
      'df.groupby(["Fire", "Water", "Electric"])',
    ],
    correctIndex: 0,
    explanationVi:
      '`.isin([...])` cực kỳ sạch sẽ và dễ đọc khi bạn cần so khớp với nhiều giá trị trong danh sách.',
  },
  {
    id: 'pq-12',
    topic: 'AI / ML Bridge',
    questionVi: 'Trước khi đưa bảng Pandas có cột chữ `Type1` ("Fire", "Water", "Grass") vào mô hình Machine Learning (scikit-learn), hàm Pandas nào giúp biến cột chữ đó thành các cột số 0/1?',
    options: [
      'pd.to_numeric(df["Type1"])',
      'pd.get_dummies(df, columns=["Type1"])',
      'df["Type1"].astype(int)',
      'df.describe()',
    ],
    correctIndex: 1,
    explanationVi:
      '`pd.get_dummies()` thực hiện One-Hot Encoding, biến từng danh mục chữ thành các cột nhị phân 0/1 mà mô hình AI có thể tính toán được.',
  },
];
