import type { CodeTypingDrill } from './pythonCodeDrillsData';

export const PYTHON_DRILLS_EXTRA_CORE_AI: Omit<CodeTypingDrill, 'order'>[] = [
  // =========================================================================
  // EXTRA TRACK 1: PYTHON CORE (32 drills: py-17 -> py-48)
  // =========================================================================
  {
    id: 'py-17',
    track: 'python-core',
    category: 'Biến & Kiểu dữ liệu',
    title: 'Định dạng số chuyên nghiệp trong f-string',
    titleEn: 'f-string Number Formatting',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng f-string định dạng số mẫu có dấu phẩy hàng nghìn, loss 4 chữ số thập phân và accuracy dạng phần trăm.',
    code: `samples = 12500
loss = 0.04567
acc = 0.934
print(f"N={samples:,} | loss={loss:.4f} | acc={acc:.1%}")`,
    outputPreview: `N=12,500 | loss=0.0457 | acc=93.4%`,
    conceptTitleVi: 'Format Specifiers (:,.4f, :.1%) giúp in báo cáo và log siêu sạch',
    conceptSummaryVi:
      'Bên trong dấu ngoặc nhọn `{biến:định_dạng}` của f-string, bạn có thể kiểm soát chính xác cách hiển thị số mà không làm thay đổi giá trị gốc của biến. Dấu phẩy `,` tách hàng nghìn, `.4f` lấy 4 số thập phân, và `.1%` tự nhân 100 kèm ký hiệu `%`.',
    syntaxBreakdown: [
      { token: '{samples:,}', meaningVi: 'Thêm dấu phẩy phân tách hàng nghìn (12,500)' },
      { token: '{loss:.4f}', meaningVi: 'Làm tròn hiển thị đúng 4 chữ số sau dấu chấm thập phân' },
      { token: '{acc:.1%}', meaningVi: 'Chuyển tỷ lệ 0.934 thành phần trăm 93.4%' },
    ],
    aiConnectionVi:
      'Mọi bảng theo dõi quá trình huấn luyện (Training Log) hay báo cáo KPI đều dùng định dạng này để đọc nhanh metric mà không bị rối bởi 15 chữ số thập phân.',
    memoryTipVi:
      'Nhớ công thức sau dấu hai chấm `:`: `,` là dấu phẩy nghìn, `.Nf` là N số thập phân, `.N%` là phần trăm!',
    vocabTerms: [
      { en: 'Format Specifier', vi: 'Chuỗi quy định định dạng hiển thị' },
      { en: 'Floating-point Precision', vi: 'Độ chính xác chữ số thập phân' },
      { en: 'Logging', vi: 'Ghi nhật ký theo dõi quá trình chạy' },
    ],
  },
  {
    id: 'py-18',
    track: 'python-core',
    category: 'Biến & Kiểu dữ liệu',
    title: 'Ép kiểu dữ liệu & kiểm tra bằng isinstance()',
    titleEn: 'Type Conversion & isinstance()',
    difficulty: 'Cơ bản',
    promptVi: 'Chuyển chuỗi "42" thành int, "0.75" thành float, kiểm tra kiểu bằng isinstance() và in kết quả.',
    code: `raw_n = "42"
raw_p = "0.75"
total = int(raw_n) * float(raw_p)
is_num = isinstance(total, (int, float))
print(total, is_num)`,
    outputPreview: `31.5 True`,
    conceptTitleVi: 'Ép kiểu (Type Casting) & kiểm tra kiểu an toàn với isinstance()',
    conceptSummaryVi:
      'Dữ liệu đọc từ bàn phím, CSV hay API thường ở dạng chuỗi (`str`), nên cần ép về `int()`, `float()`, hoặc `bool()` trước khi tính toán. Hàm `isinstance(obj, (int, float))` kiểm tra xem một giá trị có thuộc một hoặc nhiều kiểu cho trước hay không.',
    syntaxBreakdown: [
      { token: 'int(raw_n)', meaningVi: 'Chuyển chuỗi số nguyên "42" thành kiểu int 42' },
      { token: 'float(raw_p)', meaningVi: 'Chuyển chuỗi số thực "0.75" thành kiểu float 0.75' },
      { token: 'isinstance(total, (int, float))', meaningVi: 'Kiểm tra total có phải là số nguyên hoặc số thực không' },
    ],
    aiConnectionVi:
      'Khi viết hàm tiền xử lý dữ liệu hoặc kiểm tra cấu hình JSON cho mô hình AI, `isinstance()` giúp lọc ra đúng các cột số trước khi chuẩn hóa.',
    memoryTipVi:
      'Ưu tiên dùng `isinstance(x, int)` thay vì `type(x) == int` vì `isinstance` hỗ trợ cả kế thừa (subclass) và truyền nhiều kiểu trong 1 Tuple.',
    vocabTerms: [
      { en: 'Type Casting', vi: 'Ép kiểu dữ liệu sang kiểu khác' },
      { en: 'Type Checking', vi: 'Kiểm tra kiểu dữ liệu tại thời điểm chạy' },
    ],
  },
  {
    id: 'py-19',
    track: 'python-core',
    category: 'Chuỗi (String)',
    title: 'Ghép chuỗi với .join() & kiểm tra tiền tố/hậu tố',
    titleEn: 'String join(), startswith() & endswith()',
    difficulty: 'Cơ bản',
    promptVi: 'Lọc các file kết thúc bằng ".csv" không bắt đầu bằng "tmp_", rồi nối tên chúng bằng dấu phẩy.',
    code: `files = ["train.csv", "tmp_log.csv", "notes.txt", "test.csv"]
valid = [f for f in files if f.endswith(".csv") and not f.startswith("tmp_")]
summary = ", ".join(valid)
print(summary)`,
    outputPreview: `train.csv, test.csv`,
    conceptTitleVi: 'Nối chuỗi hiệu năng cao bằng sep.join() & lọc tên file chuẩn',
    conceptSummaryVi:
      'Thay vì cộng chuỗi liên tục bằng dấu `+` trong vòng lặp (chậm và tốn bộ nhớ), Python dùng `"ký_tự_nối".join(list_chuỗi)`. Hai phương thức `.startswith()` và `.endswith()` giúp kiểm tra phần đầu/đuôi chuỗi rõ ràng và an toàn hơn việc cắt lát thủ công.',
    syntaxBreakdown: [
      { token: 'f.endswith(".csv")', meaningVi: 'Trả về True nếu chuỗi kết thúc bằng ".csv"' },
      { token: 'not f.startswith("tmp_")', meaningVi: 'Loại trừ các file tạm bắt đầu bằng "tmp_"' },
      { token: '", ".join(valid)', meaningVi: 'Ghép tất cả phần tử trong list thành 1 chuỗi cách nhau bởi ", "' },
    ],
    aiConnectionVi:
      'Cực kỳ phổ biến khi quét thư mục ảnh `.jpg`/`.png` cho Computer Vision hoặc ghép các câu/token lại thành prompt gửi vào LLM.',
    memoryTipVi:
      'Cú pháp hơi ngược trực giác: **dấu phân cách đứng trước** dấu chấm `.join(danh_sách)`, không phải `danh_sách.join(...)`!',
    vocabTerms: [
      { en: 'Delimiter', vi: 'Ký tự phân cách khi tách hoặc ghép chuỗi' },
      { en: 'Prefix / Suffix', vi: 'Tiền tố (đầu chuỗi) / Hậu tố (cuối chuỗi)' },
    ],
  },
  {
    id: 'py-20',
    track: 'python-core',
    category: 'Chuỗi (String)',
    title: 'Cắt lát chuỗi & tách cặp khóa-giá trị không cần Regex',
    titleEn: 'String Slicing & Partition Parsing',
    difficulty: 'Cơ bản',
    promptVi: 'Tách dòng log theo dấu ":" đầu tiên thành key và value, xóa khoảng trắng và lấy 4 ký tự đầu của key.',
    code: `line = "model_name: gemini-2.5:flash"
key, value = line.split(":", 1)
short_key = key.strip()[:5]
print(short_key, "->", value.strip())`,
    outputPreview: `model -> gemini-2.5:flash`,
    conceptTitleVi: 'Tách chuỗi thông minh với maxsplit=1 & Slicing trên String',
    conceptSummaryVi:
      'Truyền tham số thứ hai `1` vào `.split(":", 1)` buộc Python chỉ cắt tại dấu `:` **đầu tiên**, giữ nguyên phần còn lại dù bên trong giá trị vẫn có thêm dấu `:`. Chuỗi cũng hỗ trợ cắt lát `[:5]` giống hệt List.',
    syntaxBreakdown: [
      { token: 'line.split(":", 1)', meaningVi: 'Cắt chuỗi tối đa 1 lần, luôn trả về tối đa 2 phần tử' },
      { token: 'key.strip()[:5]', meaningVi: 'Xóa khoảng trắng thừa rồi lấy 5 ký tự đầu tiên (index 0..4)' },
      { token: 'value.strip()', meaningVi: 'Giữ nguyên "gemini-2.5:flash" mà không bị cắt vỡ dấu ":" thứ hai' },
    ],
    aiConnectionVi:
      'Khi phân tích (parse) phản hồi có cấu trúc từ LLM hoặc đọc file log/header HTTP, `.split(":", 1)` nhanh và dễ bảo trì hơn viết Regex phức tạp.',
    memoryTipVi:
      'Gặp chuỗi có nhiều dấu phân cách giống nhau (như URL `https://...` hoặc timestamp `12:30:00`), luôn nhớ thêm `maxsplit=1`!',
    vocabTerms: [
      { en: 'String Parsing', vi: 'Phân tích và trích xuất thông tin từ chuỗi' },
      { en: 'Max Split', vi: 'Số lần cắt tối đa của phương thức split' },
    ],
  },
  {
    id: 'py-21',
    track: 'python-core',
    category: 'List & Slicing',
    title: 'Cắt lát List với bước nhảy step & đảo ngược [::-1]',
    titleEn: 'List Slicing Step & Reverse',
    difficulty: 'Cơ bản',
    promptVi: 'Lấy các phần tử ở vị trí chẵn bằng [::2], đảo ngược toàn bộ list bằng [::-1] và lấy 2 phần tử cuối.',
    code: `steps = [10, 20, 30, 40, 50, 60]
even_pos = steps[::2]
rev = steps[::-1]
tail = steps[-2:]
print(even_pos, rev[:2], tail)`,
    outputPreview: `[10, 30, 50] [60, 50] [50, 60]`,
    conceptTitleVi: 'Toàn bộ sức mạnh của cú pháp [start:stop:step]',
    conceptSummaryVi:
      'Tham số thứ ba `step` quyết định bước nhảy khi cắt lát: `::2` lấy cách 1 phần tử (giảm mẫu), còn `::-1` đi ngược từ cuối về đầu để tạo bản sao đảo ngược. Cú pháp `[-2:]` lấy gọn 2 phần tử cuối cùng mà không cần gọi `len()`.',
    syntaxBreakdown: [
      { token: 'steps[::2]', meaningVi: 'Từ đầu đến cuối với bước nhảy 2 (index 0, 2, 4)' },
      { token: 'steps[::-1]', meaningVi: 'Đảo ngược toàn bộ danh sách thành một list mới' },
      { token: 'steps[-2:]', meaningVi: 'Lấy từ vị trí thứ 2 tính từ cuối đến hết list' },
    ],
    aiConnectionVi:
      'Trong xử lý ảnh (OpenCV/NumPy), `img[:, :, ::-1]` chính là phép đảo thứ tự kênh màu từ BGR sang RGB chỉ bằng 1 dòng slicing!',
    memoryTipVi:
      'Nhớ 3 ô trống `[bắt_đầu : kết_thúc : bước_nhảy]`: bỏ trống nghĩa là lấy mặc định từ đầu hoặc đến hết.',
    vocabTerms: [
      { en: 'Stride / Step', vi: 'Bước nhảy giữa các phần tử khi cắt lát' },
      { en: 'Downsampling', vi: 'Giảm mật độ lấy mẫu dữ liệu' },
    ],
  },
  {
    id: 'py-22',
    track: 'python-core',
    category: 'List & Slicing',
    title: 'Sao chép List an toàn bằng .copy() (tránh sửa nhầm bản gốc)',
    titleEn: 'Safe List Copying vs Reference Aliasing',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo bản sao độc lập của danh sách trọng số bằng .copy(), sửa bản sao và chứng minh bản gốc không đổi.',
    code: `weights = [0.2, 0.5, 0.3]
backup = weights.copy()
backup[0] = 0.9
print(weights)
print(backup)`,
    outputPreview: `[0.2, 0.5, 0.3]
[0.9, 0.5, 0.3]`,
    conceptTitleVi: 'Phân biệt Tham chiếu (b = a) với Bản sao thật (b = a.copy())',
    conceptSummaryVi:
      'Trong Python, viết `backup = weights` KHÔNG tạo list mới mà chỉ gắn thêm 1 nhãn tên trỏ vào **cùng vùng nhớ** — sửa `backup` sẽ làm hỏng luôn `weights`! Gọi `.copy()` (hoặc `weights[:]`) tạo ra một danh sách độc lập thực sự.',
    syntaxBreakdown: [
      { token: 'weights.copy()', meaningVi: 'Tạo bản sao nông (shallow copy) nằm ở vùng nhớ mới' },
      { token: 'backup[0] = 0.9', meaningVi: 'Chỉ thay đổi phần tử đầu tiên của backup, weights giữ nguyên' },
    ],
    aiConnectionVi:
      'Rất quan trọng khi thử nghiệm nhiều bộ siêu tham số hoặc chỉnh sửa DataFrame (`df_clean = df.copy()`) để tránh lỗi `SettingWithCopyWarning` và làm bẩn dữ liệu gốc.',
    memoryTipVi:
      'Với list 1 chiều dùng `.copy()` là đủ; nếu là list lồng list 2D (ma trận), hãy dùng `copy.deepcopy(matrix)` để tách sạch mọi lớp bên trong!',
    vocabTerms: [
      { en: 'Shallow Copy', vi: 'Sao chép nông lớp ngoài cùng' },
      { en: 'Reference Aliasing', vi: 'Hai biến cùng trỏ tới một đối tượng trong bộ nhớ' },
    ],
  },
  {
    id: 'py-23',
    track: 'python-core',
    category: 'List Methods',
    title: 'Gộp danh sách với .extend() và rút phần tử với .pop()',
    titleEn: 'List extend() vs append() & pop()',
    difficulty: 'Cơ bản',
    promptVi: 'Gộp thêm một batch mới vào danh sách bằng .extend(), sau đó lấy và xóa phần tử cuối bằng .pop().',
    code: `batch = [1, 2, 3]
batch.extend([4, 5])
last_val = batch.pop()
print(batch, last_val)`,
    outputPreview: `[1, 2, 3, 4] 5`,
    conceptTitleVi: 'Phân biệt .extend() với .append() & lấy-xóa đồng thời bằng .pop()',
    conceptSummaryVi:
      '`.append([4, 5])` nhét cả list con vào tạo thành `[1, 2, 3, [4, 5]]`, trong khi `.extend([4, 5])` giải nén từng phần tử nối tiếp vào list phẳng `[1, 2, 3, 4, 5]`. Còn `.pop()` vừa xóa phần tử cuối (hoặc vị trí `i`) vừa trả về chính giá trị đó.',
    syntaxBreakdown: [
      { token: 'batch.extend([4, 5])', meaningVi: 'Nối từng phần tử của list mới vào cuối batch tại chỗ' },
      { token: 'batch.pop()', meaningVi: 'Xóa phần tử cuối cùng khỏi list và trả về giá trị 5' },
    ],
    aiConnectionVi:
      'Khi gom dự đoán từ nhiều mini-batch trong vòng lặp đánh giá mô hình (`all_preds.extend(batch_preds)`), bạn bắt buộc phải dùng `.extend()` để giữ danh sách phẳng 1D.',
    memoryTipVi:
      'Thêm **1 món** dùng `.append(x)`; đổ thêm **cả rổ** phần tử vào chung 1 danh sách dùng `.extend(xs)`!',
    vocabTerms: [
      { en: 'In-place Extension', vi: 'Nối rộng danh sách trực tiếp tại chỗ' },
      { en: 'Stack Pop', vi: 'Lấy ra và loại bỏ phần tử ở đỉnh/cuối' },
    ],
  },
  {
    id: 'py-24',
    track: 'python-core',
    category: 'List Methods',
    title: 'Đếm tần suất .count(), tìm vị trí .index() & chèn .insert()',
    titleEn: 'List count(), index() & insert()',
    difficulty: 'Cơ bản',
    promptVi: 'Đếm số lần xuất hiện nhãn "spam", tìm vị trí đầu tiên của "ham" và chèn nhãn "vip" vào đầu danh sách.',
    code: `labels = ["spam", "ham", "spam", "spam"]
n_spam = labels.count("spam")
first_ham = labels.index("ham")
labels.insert(0, "vip")
print(n_spam, first_ham, labels[:2])`,
    outputPreview: `3 1 ['vip', 'spam']`,
    conceptTitleVi: 'Kiểm tra nhanh phân bố & vị trí phần tử trong List',
    conceptSummaryVi:
      '`.count(x)` đếm số lần `x` xuất hiện, `.index(x)` trả về chỉ số đầu tiên tìm thấy `x` (báo `ValueError` nếu không có), và `.insert(pos, x)` chèn phần tử vào đúng vị trí `pos` rồi đẩy các phần tử sau dịch sang phải.',
    syntaxBreakdown: [
      { token: 'labels.count("spam")', meaningVi: 'Đếm tổng số phần tử bằng "spam" trong list' },
      { token: 'labels.index("ham")', meaningVi: 'Trả về chỉ số (index) đầu tiên nơi "ham" xuất hiện' },
      { token: 'labels.insert(0, "vip")', meaningVi: 'Chèn "vip" vào đầu danh sách (vị trí 0)' },
    ],
    aiConnectionVi:
      'Trong NLP, bạn thường chèn token đặc biệt như `<BOS>` hoặc `[CLS]` vào vị trí đầu câu (`tokens.insert(0, "[CLS]")`) trước khi đưa vào mô hình Transformer.',
    memoryTipVi:
      'Trước khi gọi `.index(x)` trên dữ liệu lạ, nên kiểm tra `if x in labels:` để không bị văng lỗi `ValueError`.',
    vocabTerms: [
      { en: 'Frequency Count', vi: 'Đếm tần suất xuất hiện' },
      { en: 'Linear Search', vi: 'Tìm kiếm tuần tự từ đầu đến cuối danh sách' },
    ],
  },
  {
    id: 'py-25',
    track: 'python-core',
    category: 'Tuple & Unpacking',
    title: 'Hoán đổi biến 1 dòng & Star Unpacking (*rest)',
    titleEn: 'Variable Swap & Starred Unpacking',
    difficulty: 'Cơ bản',
    promptVi: 'Hoán đổi giá trị hai biến lo và hi trong 1 dòng, rồi tách phần tử đầu và phần còn lại bằng dấu *.',
    code: `lo, hi = 10, 2
lo, hi = hi, lo
first, *rest = [100, 200, 300, 400]
print(lo, hi, first, rest)`,
    outputPreview: `2 10 100 [200, 300, 400]`,
    conceptTitleVi: 'Hoán đổi không cần biến tạm & Gom phần dư bằng dấu sao *',
    conceptSummaryVi:
      'Nhờ cơ chế đóng gói và giải nén Tuple ngầm định, `lo, hi = hi, lo` đổi chỗ 2 biến cực sạch mà không cần biến `temp`. Toán tử `*rest` gom toàn bộ phần tử còn lại thành một `list` dù danh sách dài bao nhiêu.',
    syntaxBreakdown: [
      { token: 'lo, hi = hi, lo', meaningVi: 'Đánh giá vế phải thành tuple (2, 10) rồi gán ngược vào lo, hi' },
      { token: 'first, *rest = ...', meaningVi: 'first nhận phần tử đầu (100), rest gom phần còn lại thành list' },
    ],
    aiConnectionVi:
      'Dùng `header, *rows = csv_lines` để tách ngay dòng tiêu đề cột khỏi toàn bộ dữ liệu phía dưới trong đúng 1 dòng code.',
    memoryTipVi:
      'Biến có dấu `*` (như `*rest`) **luôn luôn là một `list`**, kể cả khi bên trong chỉ có 0 hoặc 1 phần tử!',
    vocabTerms: [
      { en: 'In-place Swap', vi: 'Hoán đổi giá trị trực tiếp không cần biến trung gian' },
      { en: 'Extended Unpacking', vi: 'Giải nén mở rộng gom phần dư bằng dấu *' },
    ],
  },
  {
    id: 'py-26',
    track: 'python-core',
    category: 'Tuple & Unpacking',
    title: 'Hàm trả về nhiều giá trị qua Tuple & giải nén',
    titleEn: 'Returning Multiple Values as Tuple',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm stats(xs) trả về đồng thời giá trị nhỏ nhất, lớn nhất và trung bình rồi giải nén ra 3 biến.',
    code: `def stats(xs):
    return min(xs), max(xs), sum(xs) / len(xs)

low, high, avg = stats([10, 20, 30])
print(f"min={low}, max={high}, avg={avg:.1f}")`,
    outputPreview: `min=10, max=30, avg=20.0`,
    conceptTitleVi: 'Trả về nhiều kết quả cùng lúc cực tự nhiên trong Python',
    conceptSummaryVi:
      'Khi bạn viết `return a, b, c`, Python tự động đóng gói 3 giá trị thành một Tuple `(a, b, c)`. Người gọi hàm chỉ việc giải nén trực tiếp `x, y, z = func()` — sạch hơn nhiều so với việc phải tạo struct hay class phụ như các ngôn ngữ khác.',
    syntaxBreakdown: [
      { token: 'return min(xs), max(xs), ...', meaningVi: 'Tự động trả về một Tuple gồm 3 phần tử' },
      { token: 'low, high, avg = stats(...)', meaningVi: 'Giải nén ngay 3 giá trị trả về vào 3 biến có tên rõ nghĩa' },
    ],
    aiConnectionVi:
      'Hầu hết các hàm đánh giá trong AI đều trả về nhiều giá trị kiểu này: `loss, acc = evaluate(model, val_loader)` hay `prec, rec, f1 = get_metrics(...)`.',
    memoryTipVi:
      'Nếu không cần dùng 1 giá trị nào đó khi giải nén, hãy đặt tên nó là dấu gạch dưới `_`, ví dụ `low, _, avg = stats(xs)`.',
    vocabTerms: [
      { en: 'Multiple Return Values', vi: 'Hàm trả về đồng thời nhiều giá trị qua Tuple' },
      { en: 'Throwaway Variable (_)', vi: 'Biến gạch dưới dùng để bỏ qua giá trị không cần thiết' },
    ],
  },
  {
    id: 'py-27',
    track: 'python-core',
    category: 'Dictionary',
    title: 'Dict Comprehension & gộp 2 Dictionary bằng toán tử |',
    titleEn: 'Dict Comprehension & Merge Operator (|)',
    difficulty: 'Trung bình',
    promptVi: 'Gộp dict mặc định và dict tùy chỉnh bằng toán tử |, rồi dùng Dict Comprehension nhân đôi các giá trị kiểu int.',
    code: `base = {"lr": 0.01, "epochs": 10}
tuned = base | {"epochs": 30, "batch": 64}
doubled = {k: v * 2 for k, v in tuned.items() if isinstance(v, int)}
print(doubled)`,
    outputPreview: `{'epochs': 60, 'batch': 128}`,
    conceptTitleVi: 'Biến đổi & gộp cấu hình siêu gọn chuẩn Python 3.9+',
    conceptSummaryVi:
      'Toán tử `dict_a | dict_b` tạo ra một dictionary mới gộp cả hai lại, trong đó khóa trùng ở bên phải (`dict_b`) sẽ ghi đè bên trái mà không làm thay đổi dict gốc. Dict Comprehension `{k: biểu_thức for k, v in ...}` xây dựng dict mới trong 1 dòng.',
    syntaxBreakdown: [
      { token: 'base | {"epochs": 30, ...}', meaningVi: 'Gộp 2 dict thành dict mới; khóa bên phải thắng khi trùng' },
      { token: '{k: v * 2 for k, v in ...}', meaningVi: 'Dict Comprehension tạo cặp khóa-giá trị mới' },
      { token: 'if isinstance(v, int)', meaningVi: 'Chỉ giữ và nhân đôi các tham số kiểu số nguyên' },
    ],
    aiConnectionVi:
      'Rất hay dùng để gộp cấu hình mặc định với cấu hình thí nghiệm (`cfg = default_cfg | exp_cfg`) và tạo bảng ánh xạ ngược `id_to_label = {i: s for s, i in label_to_id.items()}`.',
    memoryTipVi:
      'Trong `a | b`, luôn nhớ **bên phải ghi đè bên trái** (giống thứ tự ưu tiên override cấu hình)!',
    vocabTerms: [
      { en: 'Dict Comprehension', vi: 'Biểu thức tạo Dictionary gọn trong 1 dòng' },
      { en: 'Dictionary Merge (|)', vi: 'Toán tử hợp nhất hai Dictionary (Python 3.9+)' },
    ],
  },
  {
    id: 'py-28',
    track: 'python-core',
    category: 'Dictionary',
    title: 'Đếm tần suất nhanh với collections.Counter & most_common()',
    titleEn: 'Frequency Counting with Counter',
    difficulty: 'Trung bình',
    promptVi: 'Import Counter từ collections, đếm tần suất các từ trong danh sách và in ra 2 từ xuất hiện nhiều nhất.',
    code: `from collections import Counter
tokens = ["ai", "data", "ai", "ml", "ai", "data"]
counts = Counter(tokens)
print(counts.most_common(2))`,
    outputPreview: `[('ai', 3), ('data', 2)]`,
    conceptTitleVi: 'Counter — Công cụ đếm tần suất tích hợp sẵn nhanh và gọn nhất',
    conceptSummaryVi:
      'Thay vì viết vòng lặp thủ công với `dict.get(k, 0) + 1`, `Counter` (một lớp con của `dict`) tự động đếm số lần xuất hiện của mọi phần tử. Phương thức `.most_common(n)` trả về ngay top `n` phần tử phổ biến nhất theo thứ tự giảm dần.',
    syntaxBreakdown: [
      { token: 'from collections import Counter', meaningVi: 'Import lớp Counter từ thư viện chuẩn Python' },
      { token: 'Counter(tokens)', meaningVi: 'Đếm tần suất mọi phần tử trong list thành ánh xạ phần_tử -> số_lần' },
      { token: 'counts.most_common(2)', meaningVi: 'Lấy top 2 cặp (từ, số lần xuất hiện) nhiều nhất' },
    ],
    aiConnectionVi:
      'Là bước chuẩn để xây bộ từ vựng (Vocabulary) giới hạn top 10.000 từ trong NLP và kiểm tra độ mất cân bằng nhãn (`Counter(y_train)`) trước khi train!',
    memoryTipVi:
      'Nếu muốn gom nhóm phần tử thành list thay vì đếm số, dùng `groups.setdefault(key, []).append(val)` hoặc `collections.defaultdict(list)`.',
    vocabTerms: [
      { en: 'Frequency Distribution', vi: 'Phân bố tần suất xuất hiện của dữ liệu' },
      { en: 'Class Imbalance', vi: 'Tình trạng mất cân bằng số lượng giữa các nhãn' },
    ],
  },
  {
    id: 'py-29',
    track: 'python-core',
    category: 'Set (Tập hợp)',
    title: 'Phép hợp (Union |) và hiệu (Difference -) trên Set',
    titleEn: 'Set Union & Difference Operators',
    difficulty: 'Cơ bản',
    promptVi: 'Tìm toàn bộ đặc trưng của cả 2 mô hình bằng phép hợp | và tìm đặc trưng chỉ có ở tập A bằng phép hiệu -.',
    code: `feat_a = {"age", "income", "score"}
feat_b = {"score", "city"}
all_feats = feat_a | feat_b
only_a = feat_a - feat_b
print(len(all_feats), sorted(only_a))`,
    outputPreview: `4 ['age', 'income']`,
    conceptTitleVi: 'Toán tử tập hợp | (hợp) và - (hiệu) để đối chiếu dữ liệu tức thì',
    conceptSummaryVi:
      'Phép hợp `A | B` gộp toàn bộ phần tử duy nhất của cả hai tập, còn phép hiệu `A - B` giữ lại những phần tử có mặt ở `A` nhưng **không có** ở `B`. Dùng `sorted(...)` giúp in kết quả theo thứ tự bảng chữ cái ổn định vì Set không có thứ tự.',
    syntaxBreakdown: [
      { token: 'feat_a | feat_b', meaningVi: 'Phép hợp (union): mọi phần tử thuộc A hoặc B, không trùng' },
      { token: 'feat_a - feat_b', meaningVi: 'Phép hiệu (difference): thuộc A nhưng không thuộc B' },
      { token: 'sorted(only_a)', meaningVi: 'Chuyển set sang list đã sắp xếp để hiển thị nhất quán' },
    ],
    aiConnectionVi:
      'Khi triển khai mô hình ra thực tế (Production), dùng `set(expected_cols) - set(df.columns)` để phát hiện ngay lập tức những cột dữ liệu bị thiếu!',
    memoryTipVi:
      'Ghi nhớ 3 ký hiệu trực quan: `&` là phần **chung**, `|` là gộp **tất cả**, `-` là **bớt đi** phần bên phải.',
    vocabTerms: [
      { en: 'Set Union', vi: 'Phép hợp hai tập hợp' },
      { en: 'Set Difference', vi: 'Phép hiệu (phần chỉ có ở tập thứ nhất)' },
    ],
  },
  {
    id: 'py-30',
    track: 'python-core',
    category: 'Set (Tập hợp)',
    title: 'Kiểm tra tập con .issubset() & thêm/xóa an toàn .discard()',
    titleEn: 'Set issubset() & Safe discard()',
    difficulty: 'Cơ bản',
    promptVi: 'Kiểm tra xem các cột bắt buộc có nằm đủ trong cột hiện có bằng .issubset(), rồi xóa an toàn 1 phần tử bằng .discard().',
    code: `required = {"id", "price"}
available = {"id", "price", "qty"}
is_ready = required.issubset(available)
available.discard("missing_col")
print(is_ready, len(available))`,
    outputPreview: `True 3`,
    conceptTitleVi: 'Kiểm tra điều kiện tập con (Schema Validation) & xóa không gây lỗi',
    conceptSummaryVi:
      '`A.issubset(B)` (hoặc `A <= B`) trả về `True` nếu mọi phần tử của `A` đều nằm trong `B`. Phương thức `.discard(x)` xóa `x` khỏi tập hợp nếu tồn tại và **im lặng bỏ qua** nếu không có — an toàn hơn `.remove(x)` vốn sẽ văng `KeyError`.',
    syntaxBreakdown: [
      { token: 'required.issubset(available)', meaningVi: 'Kiểm tra tất cả cột bắt buộc đều có mặt trong available' },
      { token: 'available.discard("missing_col")', meaningVi: 'Xóa phần tử nếu có; không gây lỗi nếu không tồn tại' },
    ],
    aiConnectionVi:
      'Dùng làm bước kiểm tra hợp lệ đầu vào (Schema Validation) ở đầu pipeline ML: đảm bảo file CSV người dùng tải lên có đủ các cột bắt buộc trước khi chạy `predict()`.',
    memoryTipVi:
      'Muốn xóa phần tử trong Set mà không sợ crash chương trình? Luôn chọn `.discard(x)` thay vì `.remove(x)`!',
    vocabTerms: [
      { en: 'Subset', vi: 'Tập hợp con' },
      { en: 'Schema Validation', vi: 'Kiểm tra tính hợp lệ của cấu trúc cột dữ liệu' },
    ],
  },
  {
    id: 'py-31',
    track: 'python-core',
    category: 'Điều kiện (Conditionals)',
    title: 'Biểu thức điều kiện 1 dòng (Ternary Operator)',
    titleEn: 'Conditional Expression (Ternary)',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng biểu thức điều kiện 1 dòng gán trạng thái "Pass" nếu điểm >= 50, ngược lại là "Fail", và chọn thiết bị cuda/cpu.',
    code: `score = 78
status = "Pass" if score >= 50 else "Fail"
has_gpu = False
device = "cuda" if has_gpu else "cpu"
print(status, device)`,
    outputPreview: `Pass cpu`,
    conceptTitleVi: 'Ternary Expression: A if điều_kiện else B',
    conceptSummaryVi:
      'Thay vì tốn 4 dòng `if/else` chỉ để gán một giá trị đơn giản cho biến, Python cho phép viết gọn `giá_trị_đúng if điều_kiện else giá_trị_sai` trên đúng 1 dòng đọc tự nhiên như tiếng Anh.',
    syntaxBreakdown: [
      { token: '"Pass" if score >= 50 else "Fail"', meaningVi: 'Nếu score >= 50 trả về "Pass", ngược lại trả về "Fail"' },
      { token: '"cuda" if has_gpu else "cpu"', meaningVi: 'Mẫu cực kỳ kinh điển để tự chọn GPU hay CPU trong PyTorch' },
    ],
    aiConnectionVi:
      'Hầu như mọi script Deep Learning đều mở đầu bằng dòng `device = "cuda" if torch.cuda.is_available() else "cpu"`.',
    memoryTipVi:
      'Khác với C/JS (`cond ? a : b`), trong Python **giá trị đúng đặt trước chữ `if`**, và luôn bắt buộc có cả vế `else`!',
    vocabTerms: [
      { en: 'Ternary Operator', vi: 'Toán tử điều kiện ba ngôi trên 1 dòng' },
      { en: 'Device Selection', vi: 'Chọn thiết bị tính toán (GPU/CPU)' },
    ],
  },
  {
    id: 'py-32',
    track: 'python-core',
    category: 'Điều kiện (Conditionals)',
    title: 'Toán tử logic and/or/not, in và so sánh liên hoàn',
    titleEn: 'Membership (in), Boolean Logic & Chained Comparison',
    difficulty: 'Cơ bản',
    promptVi: 'Kiểm tra điểm nằm trong đoạn [0, 1] bằng so sánh liên hoàn và kiểm tra nhãn thuộc danh sách hợp lệ bằng in.',
    code: `prob = 0.85
label = "cat"
valid_prob = 0.0 <= prob <= 1.0
ok = valid_prob and (label in {"cat", "dog"}) and not False
print(valid_prob, ok)`,
    outputPreview: `True True`,
    conceptTitleVi: 'So sánh liên hoàn chuẩn toán học & kiểm tra thuộc tập bằng `in`',
    conceptSummaryVi:
      'Python cho phép viết so sánh liên hoàn `0.0 <= prob <= 1.0` giống hệt ký hiệu toán học thay vì phải tách `prob >= 0.0 and prob <= 1.0`. Toán tử `in` kiểm tra phần tử có nằm trong tập hợp/danh sách hay không, kết hợp tự nhiên với `and`, `or`, `not`.',
    syntaxBreakdown: [
      { token: '0.0 <= prob <= 1.0', meaningVi: 'So sánh liên hoàn kiểm tra prob có thuộc đoạn [0, 1]' },
      { token: 'label in {"cat", "dog"}', meaningVi: 'Kiểm tra nhanh label có nằm trong tập nhãn cho phép' },
      { token: 'and / not', meaningVi: 'Toán tử logic viết bằng chữ tiếng Anh rõ ràng' },
    ],
    aiConnectionVi:
      'Dùng để xác thực đầu ra xác suất của hàm Softmax/Sigmoid luôn nằm trong `[0, 1]` và lọc các danh mục hợp lệ trước khi mã hóa.',
    memoryTipVi:
      'Nhờ cơ chế **Short-circuit**, trong `A and B` nếu `A` đã `False` thì Python dừng ngay không chạy `B` — rất hữu ích để tránh lỗi chia cho 0 như `n > 0 and total / n > 5`.',
    vocabTerms: [
      { en: 'Chained Comparison', vi: 'Phép so sánh liên hoàn nhiều mốc' },
      { en: 'Short-circuit Evaluation', vi: 'Đánh giá ngắn mạch dừng sớm khi biết kết quả logic' },
    ],
  },
  {
    id: 'py-33',
    track: 'python-core',
    category: 'Vòng lặp (Loops)',
    title: 'Điều khiển vòng lặp với continue & break (Early Stopping)',
    titleEn: 'Loop Control: continue & break',
    difficulty: 'Cơ bản',
    promptVi: 'Duyệt danh sách loss: bỏ qua giá trị None bằng continue, và dừng sớm vòng lặp bằng break khi loss < 0.2.',
    code: `losses = [0.8, None, 0.45, 0.15, 0.1]
for val in losses:
    if val is None:
        continue
    if val < 0.2:
        print("Stop at:", val)
        break`,
    outputPreview: `Stop at: 0.15`,
    conceptTitleVi: 'Bỏ qua dữ liệu bẩn (continue) & Dừng sớm tiết kiệm tài nguyên (break)',
    conceptSummaryVi:
      'Lệnh `continue` bỏ qua phần còn lại của lượt lặp hiện tại và nhảy thẳng sang phần tử tiếp theo. Lệnh `break` thoát hẳn khỏi vòng lặp ngay lập tức khi mục tiêu đã đạt được.',
    syntaxBreakdown: [
      { token: 'if val is None:', meaningVi: 'Luôn kiểm tra None bằng từ khóa `is` thay vì `==`' },
      { token: 'continue', meaningVi: 'Bỏ qua mẫu bị thiếu (None), nhảy sang lượt lặp kế tiếp' },
      { token: 'break', meaningVi: 'Thoát vòng lặp ngay khi loss đạt ngưỡng < 0.2' },
    ],
    aiConnectionVi:
      'Chính là cơ chế **Early Stopping** trong huấn luyện AI: dừng vòng lặp epoch ngay khi validation loss đạt mục tiêu hoặc không còn cải thiện để tránh Overfitting và tiết kiệm tiền thuê GPU!',
    memoryTipVi:
      'Phân biệt nhanh: **`continue`** = bỏ qua **1 bước** này thôi; **`break`** = **nghỉ luôn** cả vòng lặp!',
    vocabTerms: [
      { en: 'Early Stopping', vi: 'Dừng sớm quá trình huấn luyện khi đạt điều kiện' },
      { en: 'Control Flow', vi: 'Luồng điều khiển thực thi chương trình' },
    ],
  },
  {
    id: 'py-34',
    track: 'python-core',
    category: 'Vòng lặp (Loops)',
    title: 'Vòng lặp while hội tụ (mô phỏng Gradient Descent)',
    titleEn: 'while Loop for Convergence',
    difficulty: 'Trung bình',
    promptVi: 'Dùng vòng lặp while cập nhật x tiến gần về 0 theo tốc độ học lr=0.2 cho đến khi x <= 0.1 hoặc đủ tối đa 20 bước.',
    code: `x = 1.0
step = 0
while x > 0.1 and step < 20:
    x -= 0.2 * x
    step += 1
print(step, round(x, 3))`,
    outputPreview: `11 0.086`,
    conceptTitleVi: 'Vòng lặp while khi chưa biết trước số bước lặp (kèm giới hạn an toàn)',
    conceptSummaryVi:
      'Khác với `for` biết trước số lần lặp, `while điều_kiện:` tiếp tục chạy cho tới khi điều kiện sai. Trong thuật toán số, luôn ghép thêm giới hạn `and step < max_steps` để đảm bảo **không bao giờ bị lặp vô hạn** nếu thuật toán không hội tụ.',
    syntaxBreakdown: [
      { token: 'while x > 0.1 and step < 20:', meaningVi: 'Lặp đến khi hội tụ (x <= 0.1) hoặc chạm trần 20 bước' },
      { token: 'x -= 0.2 * x', meaningVi: 'Cập nhật giảm x theo tỷ lệ học 0.2 ở mỗi bước' },
      { token: 'step += 1', meaningVi: 'Tăng bộ đếm bước lên 1 (quên dòng này sẽ dễ lặp vô hạn)' },
    ],
    aiConnectionVi:
      'Thuật toán tối ưu hóa (Gradient Descent, K-Means, EM) đều hoạt động theo đúng tư duy `while` này: lặp cập nhật tham số cho đến khi sai số nhỏ hơn ngưỡng `tol` hoặc đạt `max_iter`.',
    memoryTipVi:
      'Nguyên tắc vàng khi viết `while`: luôn tự hỏi **"điều gì làm điều kiện dừng xảy ra?"** và gắn thêm bộ đếm `max_steps` dự phòng.',
    vocabTerms: [
      { en: 'Convergence', vi: 'Sự hội tụ về nghiệm tối ưu' },
      { en: 'Infinite Loop', vi: 'Vòng lặp vô hạn không bao giờ kết thúc' },
    ],
  },
  {
    id: 'py-35',
    track: 'python-core',
    category: 'Vòng lặp nâng cao',
    title: 'Vòng lặp for lồng nhau duyệt lưới siêu tham số (Grid Search)',
    titleEn: 'Nested for Loops (Hyperparameter Grid)',
    difficulty: 'Trung bình',
    promptVi: 'Dùng 2 vòng lặp for lồng nhau sinh tất cả tổ hợp giữa danh sách learning rate và batch size.',
    code: `lrs = [0.01, 0.001]
batches = [16, 32]
combos = []
for lr in lrs:
    for bs in batches:
        combos.append((lr, bs))
print(len(combos), combos[0])`,
    outputPreview: `4 (0.01, 16)`,
    conceptTitleVi: 'Vòng lặp lồng nhau (Nested Loop) & tích Đề-các tổ hợp',
    conceptSummaryVi:
      'Với mỗi 1 bước của vòng lặp ngoài (`lr`), vòng lặp trong (`bs`) sẽ chạy trọn vẹn toàn bộ các giá trị của nó. Nếu ngoài có `m` phần tử và trong có `n` phần tử, tổng số tổ hợp sinh ra là `m × n`.',
    syntaxBreakdown: [
      { token: 'for lr in lrs:', meaningVi: 'Vòng lặp ngoài chọn lần lượt từng learning rate' },
      { token: '    for bs in batches:', meaningVi: 'Vòng lặp trong ghép mỗi lr với từng batch size' },
      { token: 'combos.append((lr, bs))', meaningVi: 'Lưu mỗi tổ hợp thành một Tuple (lr, bs)' },
    ],
    aiConnectionVi:
      'Đây chính là nguyên lý của **Grid Search** — thử nghiệm có hệ thống mọi cặp siêu tham số (learning rate, depth, batch size) để tìm ra mô hình đạt điểm cao nhất.',
    memoryTipVi:
      'Nếu cần lồng từ 3 vòng lặp tổ hợp trở lên, hãy dùng `itertools.product(a, b, c)` để code phẳng và gọn hơn!',
    vocabTerms: [
      { en: 'Nested Loop', vi: 'Vòng lặp lồng bên trong vòng lặp khác' },
      { en: 'Grid Search', vi: 'Tìm kiếm lưới qua mọi tổ hợp siêu tham số' },
    ],
  },
  {
    id: 'py-36',
    track: 'python-core',
    category: 'Vòng lặp nâng cao',
    title: 'Tạo Dictionary từ 2 List với dict(zip()) & lọc bằng enumerate()',
    titleEn: 'Building Dict with zip() & Indexed Lookup',
    difficulty: 'Trung bình',
    promptVi: 'Ghép 2 list tên lớp và điểm số thành dict bằng dict(zip()), rồi tìm các chỉ số có điểm >= 0.5 bằng enumerate().',
    code: `classes = ["cat", "dog", "bird"]
probs = [0.15, 0.72, 0.55]
score_map = dict(zip(classes, probs))
hits = [i for i, p in enumerate(probs) if p >= 0.5]
print(score_map["dog"], hits)`,
    outputPreview: `0.72 [1, 2]`,
    conceptTitleVi: 'Mẫu Pythonic kinh điển: dict(zip(keys, values))',
    conceptSummaryVi:
      '`zip(classes, probs)` ghép từng cặp `(khóa, giá_trị)` và `dict(...)` biến ngay chuỗi cặp đó thành một Dictionary hoàn chỉnh trong 1 dòng. Kết hợp `enumerate(probs)` giúp trích xuất đúng danh sách vị trí (index) thỏa mãn điều kiện.',
    syntaxBreakdown: [
      { token: 'dict(zip(classes, probs))', meaningVi: 'Biến 2 danh sách song song thành từ điển tra cứu ngay lập tức' },
      { token: 'for i, p in enumerate(probs)', meaningVi: 'Lấy đồng thời chỉ số i và giá trị xác suất p' },
      { token: 'if p >= 0.5', meaningVi: 'Lọc lấy vị trí các lớp vượt ngưỡng xác suất 0.5' },
    ],
    aiConnectionVi:
      'Sau khi mô hình phân loại trả về mảng xác suất `[0.15, 0.72, 0.55]`, `dict(zip(class_names, probs))` là cách nhanh nhất để gắn tên nhãn con người đọc được vào từng con số!',
    memoryTipVi:
      'Nếu 2 list có độ dài khác nhau, `zip()` tự động dừng theo list ngắn hơn (từ Python 3.10 có thể thêm `strict=True` để bắt lỗi lệch độ dài).',
    vocabTerms: [
      { en: 'Lookup Table', vi: 'Bảng tra cứu ánh xạ khóa sang giá trị' },
      { en: 'Multi-label Thresholding', vi: 'Lọc nhiều nhãn vượt ngưỡng xác suất' },
    ],
  },
  {
    id: 'py-37',
    track: 'python-core',
    category: 'List Comprehension',
    title: 'List Comprehension kết hợp if/else biến đổi có điều kiện',
    titleEn: 'List Comprehension with if/else',
    difficulty: 'Trung bình',
    promptVi: 'Dùng List Comprehension với if/else đổi xác suất >= 0.5 thành nhãn 1, ngược lại thành 0.',
    code: `probs = [0.2, 0.85, 0.49, 0.91]
preds = [1 if p >= 0.5 else 0 for p in probs]
print(preds)`,
    outputPreview: `[0, 1, 0, 1]`,
    conceptTitleVi: 'Phân biệt vị trí đặt `if` khi lọc vs khi biến đổi `if/else`',
    conceptSummaryVi:
      'Một lỗi người học Python rất hay mắc: nếu chỉ **lọc bỏ** phần tử thì đặt `if` ở **cuối** (`[x for x in xs if cond]`). Nhưng nếu dùng **cả `if` lẫn `else`** để biến đổi mọi phần tử thì cặp `A if cond else B` phải đặt ở **đầu** trước chữ `for`!',
    syntaxBreakdown: [
      { token: '1 if p >= 0.5 else 0', meaningVi: 'Biểu thức Ternary đặt trước chữ for để biến đổi từng phần tử' },
      { token: 'for p in probs', meaningVi: 'Duyệt qua toàn bộ xác suất đầu vào (độ dài kết quả giữ nguyên)' },
    ],
    aiConnectionVi:
      'Chuyển đổi đầu ra xác suất liên tục (0.0 -> 1.0) thành nhãn phân loại nhị phân (0 hoặc 1) để tính Accuracy, Precision và Recall.',
    memoryTipVi:
      'Quy tắc vị trí: **Chỉ có `if` (lọc) -> đứng SAU `for`**; **Có cả `if else` (đổi giá trị) -> đứng TRƯỚC `for`**!',
    vocabTerms: [
      { en: 'Binarization', vi: 'Nhị phân hóa số liên tục về 0 và 1' },
      { en: 'Conditional Mapping', vi: 'Ánh xạ giá trị theo điều kiện' },
    ],
  },
  {
    id: 'py-38',
    track: 'python-core',
    category: 'List Comprehension',
    title: 'Làm phẳng danh sách 2D (Nested List Comprehension)',
    titleEn: 'Flattening a 2D List',
    difficulty: 'Trung bình',
    promptVi: 'Dùng Nested List Comprehension làm phẳng ma trận 2D các batch thành một danh sách 1D duy nhất.',
    code: `batches = [[1, 2], [3, 4, 5], [6]]
flat = [x for row in batches for x in row]
print(flat)`,
    outputPreview: `[1, 2, 3, 4, 5, 6]`,
    conceptTitleVi: 'Làm phẳng (Flatten) dữ liệu lồng nhau theo đúng thứ tự vòng lặp',
    conceptSummaryVi:
      'Trong List Comprehension có 2 chữ `for`, thứ tự viết từ trái sang phải **giống hệt** thứ tự từ trên xuống dưới của vòng lặp lồng nhau bình thường: `for row in batches:` nằm ngoài, `for x in row:` nằm trong.',
    syntaxBreakdown: [
      { token: 'for row in batches', meaningVi: 'Vòng lặp ngoài duyệt từng list con (từng dòng/batch)' },
      { token: 'for x in row', meaningVi: 'Vòng lặp trong lấy từng phần tử x bên trong dòng đó' },
      { token: '[x ...]', meaningVi: 'Gom mọi x vào chung một danh sách phẳng 1 chiều' },
    ],
    aiConnectionVi:
      'Thường dùng để gom danh sách các câu đã tách từ `[["hello", "ai"], ["good", "day"]]` thành 1 dòng token liên tục để đếm từ vựng hoặc xây corpus.',
    memoryTipVi:
      'Cách đọc không bao giờ lẫn: bỏ dấu ngoặc vuông ra và xuống dòng ở mỗi chữ `for` — đó chính xác là vòng lặp thường tương ứng!',
    vocabTerms: [
      { en: 'Flattening', vi: 'Làm phẳng mảng/danh sách nhiều chiều về 1 chiều' },
      { en: 'Nested Structure', vi: 'Cấu trúc dữ liệu lồng nhau' },
    ],
  },
  {
    id: 'py-39',
    track: 'python-core',
    category: 'Hàm (Functions)',
    title: 'Tham số biến thiên linh hoạt *args và **kwargs',
    titleEn: 'Flexible Parameters: *args & **kwargs',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm nhận số lượng điểm tùy ý qua *args và cấu hình tùy chọn qua **kwargs, tính trung bình làm tròn.',
    code: `def log_run(name, *scores, **meta):
    avg = sum(scores) / len(scores)
    return f"{name}: avg={avg:.2f}, meta={meta}"

print(log_run("exp1", 0.8, 0.9, 0.85, model="RF"))`,
    outputPreview: `exp1: avg=0.85, meta={'model': 'RF'}`,
    conceptTitleVi: '*args gom tham số vị trí thành Tuple, **kwargs gom tham số tên thành Dict',
    conceptSummaryVi:
      'Đặt 1 dấu `*` trước tên tham số (`*scores`) cho phép hàm nhận bao nhiêu đối số không tên cũng được dưới dạng **Tuple**. Đặt 2 dấu `**` (`**meta`) gom mọi đối số dạng `key=value` dư ra thành một **Dictionary**.',
    syntaxBreakdown: [
      { token: '*scores', meaningVi: 'Gom (0.8, 0.9, 0.85) thành một Tuple các điểm số' },
      { token: '**meta', meaningVi: 'Gom các tham số có tên như model="RF" thành dict {"model": "RF"}' },
      { token: 'sum(scores) / len(scores)', meaningVi: 'Tính trung bình trên Tuple scores bình thường như List' },
    ],
    aiConnectionVi:
      'Mọi thư viện lớn như Scikit-Learn, Matplotlib (`plt.plot(..., **kwargs)`) và PyTorch (`forward(self, *args)`) đều dùng `*args, **kwargs` để truyền tiếp cấu hình linh hoạt.',
    memoryTipVi:
      'Nhớ số lượng dấu sao: **`*` (1 sao) = Tuple** (chỉ có giá trị); **`**` (2 sao) = Dict** (cặp 2 thứ: key=value)!',
    vocabTerms: [
      { en: 'Positional Arguments (*args)', vi: 'Tham số truyền theo vị trí không giới hạn số lượng' },
      { en: 'Keyword Arguments (**kwargs)', vi: 'Tham số truyền theo cặp tên=giá_trị' },
    ],
  },
  {
    id: 'py-40',
    track: 'python-core',
    category: 'Hàm (Functions)',
    title: 'Khai báo Type Hints chuẩn hiện đại (list[float] -> float)',
    titleEn: 'Function Type Hints (Python 3.9+)',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm tính điểm F1 có gắn Type Hints cho tham số đầu vào (float) và giá trị trả về (float).',
    code: `def f1_score_calc(precision: float, recall: float) -> float:
    if precision + recall == 0:
        return 0.0
    return 2 * precision * recall / (precision + recall)

print(round(f1_score_calc(0.8, 0.5), 3))`,
    outputPreview: `0.615`,
    conceptTitleVi: 'Type Hints giúp code tự giải thích & IDE bắt lỗi trước khi chạy',
    conceptSummaryVi:
      'Type Hints (`param: kiểu` và `-> kiểu_trả_về`) không làm chậm chương trình khi chạy, nhưng giúp đồng đội đọc phát hiểu ngay đầu vào/đầu ra, đồng thời cho phép VS Code, Pyright, Mypy cảnh báo sớm nếu bạn truyền nhầm `str` thay vì `float`.',
    syntaxBreakdown: [
      { token: 'precision: float', meaningVi: 'Chú thích kiểu dữ liệu kỳ vọng của tham số đầu vào' },
      { token: '-> float', meaningVi: 'Chú thích kiểu dữ liệu hàm sẽ trả về sau lệnh return' },
      { token: 'if precision + recall == 0:', meaningVi: 'Chặn trường hợp chia cho 0 (ZeroDivisionError)' },
    ],
    aiConnectionVi:
      'Các framework AI hiện đại như **FastAPI** (triển khai API mô hình) và **Pydantic** (ép LLM trả về Structured Output JSON) dựa hoàn toàn vào Type Hints của Python!',
    memoryTipVi:
      'Từ Python 3.9+, bạn có thể viết trực tiếp `list[float]`, `dict[str, int]` mà không cần import `List, Dict` từ `typing`.',
    vocabTerms: [
      { en: 'Type Annotation / Type Hint', vi: 'Chú thích kiểu dữ liệu cho tham số và kết quả' },
      { en: 'Harmonic Mean (F1)', vi: 'Trung bình điều hòa giữa Precision và Recall' },
    ],
  },
  {
    id: 'py-41',
    track: 'python-core',
    category: 'Hàm Lambda',
    title: 'Kết hợp lambda với map() và filter()',
    titleEn: 'Functional Style: map() & filter() with lambda',
    difficulty: 'Trung bình',
    promptVi: 'Dùng filter() với lambda giữ lại các số dương, rồi dùng map() với lambda làm tròn chúng về 1 chữ số thập phân.',
    code: `raw = [-0.4, 1.26, -0.1, 2.74]
positives = filter(lambda x: x > 0, raw)
cleaned = list(map(lambda x: round(x, 1), positives))
print(cleaned)`,
    outputPreview: `[1.3, 2.7]`,
    conceptTitleVi: 'Biến đổi chuỗi dữ liệu kiểu Hàm (Functional Pipeline: filter -> map)',
    conceptSummaryVi:
      '`filter(hàm_điều_kiện, iterable)` chỉ giữ lại các phần tử khiến hàm trả về `True`. `map(hàm_biến_đổi, iterable)` áp dụng hàm lên từng phần tử. Cả hai đều trả về **Iterator** chạy lười (lazy), chỉ tính khi bạn bọc `list(...)` hoặc duyệt `for`.',
    syntaxBreakdown: [
      { token: 'filter(lambda x: x > 0, raw)', meaningVi: 'Lọc giữ lại các giá trị lớn hơn 0' },
      { token: 'map(lambda x: round(x, 1), ...)', meaningVi: 'Làm tròn từng phần tử còn lại đến 1 chữ số thập phân' },
      { token: 'list(...)', meaningVi: 'Chuyển kết quả iterator thành list cụ thể để in ra' },
    ],
    aiConnectionVi:
      'Tư duy `dataset.filter(...).map(...)` chính là API cốt lõi của thư viện **Hugging Face Datasets** và **TensorFlow tf.data** khi xử lý hàng triệu mẫu huấn luyện LLM!',
    memoryTipVi:
      'Quên bọc `list(...)` bên ngoài `map()` hoặc `filter()` thì `print()` sẽ chỉ in ra `<map object at 0x...>`!',
    vocabTerms: [
      { en: 'Lazy Evaluation', vi: 'Tính toán lười (chỉ xử lý khi thực sự lấy phần tử)' },
      { en: 'Higher-Order Function', vi: 'Hàm bậc cao nhận một hàm khác làm tham số' },
    ],
  },
  {
    id: 'py-42',
    track: 'python-core',
    category: 'Hàm Lambda',
    title: 'Tìm phần tử tốt nhất với max(key=lambda) & min(key=lambda)',
    titleEn: 'Selecting Best Model with max() & min()',
    difficulty: 'Trung bình',
    promptVi: 'Từ danh sách kết quả thử nghiệm (dict), dùng min() tìm mô hình có loss thấp nhất và max() tìm mô hình nhanh nhất.',
    code: `runs = [{"id": "A", "loss": 0.32, "fps": 45}, {"id": "B", "loss": 0.18, "fps": 30}]
best_loss = min(runs, key=lambda r: r["loss"])
fastest = max(runs, key=lambda r: r["fps"])
print(best_loss["id"], fastest["id"])`,
    outputPreview: `B A`,
    conceptTitleVi: 'Tìm cực trị O(n) bằng max/min(key=...) — nhanh hơn sort cả danh sách',
    conceptSummaryVi:
      'Nếu bạn chỉ cần lấy duy nhất 1 phần tử lớn nhất hoặc nhỏ nhất theo một tiêu chí, dùng `min(..., key=lambda)` và `max(..., key=lambda)` sẽ duyệt đúng 1 lượt O(n) — nhanh hơn và đọc rõ ý định hơn so với gọi `sorted(...)[0]` (O(n log n)).',
    syntaxBreakdown: [
      { token: 'min(runs, key=lambda r: r["loss"])', meaningVi: 'Trả về nguyên dict có giá trị "loss" nhỏ nhất' },
      { token: 'max(runs, key=lambda r: r["fps"])', meaningVi: 'Trả về nguyên dict có tốc độ "fps" cao nhất' },
    ],
    aiConnectionVi:
      'Dùng khi chọn checkpoint tốt nhất (lowest validation loss) sau khi train nhiều mô hình hoặc chọn câu trả lời có điểm tự tin (confidence) cao nhất trong Beam Search.',
    memoryTipVi:
      'Kết quả của `min(runs, key=...)` là **cả phần tử dict** chứa khóa đó, chứ KHÔNG phải riêng con số `0.18`!',
    vocabTerms: [
      { en: 'Argmin / Argmax Pattern', vi: 'Tìm đối tượng đạt giá trị nhỏ nhất / lớn nhất' },
      { en: 'Checkpoint Selection', vi: 'Chọn bản lưu mô hình tốt nhất sau huấn luyện' },
    ],
  },
  {
    id: 'py-43',
    track: 'python-core',
    category: 'Xử lý lỗi & File',
    title: 'Bắt lỗi chuẩn với try / except / finally (và nhánh else)',
    titleEn: 'Exception Handling with finally & else',
    difficulty: 'Trung bình',
    promptVi: 'Dùng try chia và làm tròn 10/3, bắt ZeroDivisionError trả 0.0 trong except và luôn in kết quả trong finally.',
    code: `try:
    val = round(10 / 3, 2)
except ZeroDivisionError:
    val = 0.0
finally:
    print("Done:", val)`,
    outputPreview: `Done: 3.33`,
    conceptTitleVi: 'Vai trò của khối finally (luôn chạy) và nhánh else khi xử lý ngoại lệ',
    conceptSummaryVi:
      'Khối `finally` **luôn luôn thực thi** dù khối `try` thành công hay văng lỗi vào `except` — chuyên dùng để đóng kết nối, lưu tiến độ hoặc dọn dẹp tài nguyên. Ngoài ra, Python còn hỗ trợ nhánh `else:` đặt trước `finally:` để chạy riêng phần code khi `try` hoàn toàn không có lỗi.',
    syntaxBreakdown: [
      { token: 'except ZeroDivisionError:', meaningVi: 'Bắt riêng lỗi chia cho 0 và gán giá trị dự phòng 0.0' },
      { token: 'finally:', meaningVi: 'Luôn thực thi để đóng kết nối, giải phóng GPU hoặc ghi log kết thúc' },
      { token: 'round(10 / 3, 2)', meaningVi: 'Làm tròn kết quả phép chia về 2 chữ số thập phân (3.33)' },
    ],
    aiConnectionVi:
      'Trong các job chạy huấn luyện dài hoặc gọi API thu thập dữ liệu, khối `finally` đảm bảo luôn lưu lại tiến độ (checkpoint) và đóng kết nối database kể cả khi tiến trình gặp lỗi.',
    memoryTipVi:
      'Tóm tắt 4 nhánh trong 1 câu: **`try`** thử làm -> lỗi vào **`except`** -> êm xuôi vào **`else`** -> kiểu gì cũng qua **`finally`**!',
    vocabTerms: [
      { en: 'Resource Cleanup', vi: 'Giải phóng tài nguyên (file, kết nối mạng, bộ nhớ)' },
      { en: 'ZeroDivisionError', vi: 'Lỗi chia cho số 0 trong Python' },
    ],
  },
  {
    id: 'py-44',
    track: 'python-core',
    category: 'Xử lý lỗi & File',
    title: 'Chủ động ném lỗi xác thực đầu vào bằng raise ValueError',
    titleEn: 'Input Validation with raise ValueError',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm set_lr(lr) kiểm tra nếu lr <= 0 thì chủ động ném lỗi ValueError với thông báo rõ ràng.',
    code: `def set_lr(lr):
    if lr <= 0:
        raise ValueError(f"lr must be positive, got {lr}")
    return lr

print(set_lr(0.001))`,
    outputPreview: `0.001`,
    conceptTitleVi: 'Fail Fast — Báo lỗi sớm và rõ ràng với lệnh raise',
    conceptSummaryVi:
      'Thay vì để dữ liệu sai (như `learning_rate = -0.5` hay `epochs = 0`) âm thầm chạy hàng tiếng rồi cho ra kết quả `NaN` vô nghĩa, lập trình viên giỏi chủ động dùng `raise ValueError(...)` để chặn đứng lỗi ngay từ cửa vào với thông điệp dễ debug.',
    syntaxBreakdown: [
      { token: 'if lr <= 0:', meaningVi: 'Kiểm tra điều kiện bất hợp lệ của tham số đầu vào' },
      { token: 'raise ValueError(...)', meaningVi: 'Chủ động phát ra ngoại lệ ValueError kèm thông báo chi tiết' },
    ],
    aiConnectionVi:
      'Scikit-Learn và PyTorch liên tục dùng `raise ValueError` để báo cho bạn biết ngay khi `X` và `y` lệch số dòng hoặc `test_size` nằm ngoài `(0, 1)`.',
    memoryTipVi:
      'Chọn đúng loại lỗi chuẩn: sai **giá trị** dùng `ValueError`, sai **kiểu dữ liệu** dùng `TypeError`, thiếu **khóa** dùng `KeyError`.',
    vocabTerms: [
      { en: 'Fail Fast', vi: 'Nguyên tắc phát hiện và dừng lỗi càng sớm càng tốt' },
      { en: 'Defensive Programming', vi: 'Lập trình phòng thủ kiểm tra chặt đầu vào' },
    ],
  },
  {
    id: 'py-45',
    track: 'python-core',
    category: 'OOP Cơ bản',
    title: 'Kế thừa Class (Inheritance) & gọi super().__init__()',
    titleEn: 'Class Inheritance & super()',
    difficulty: 'Trung bình',
    promptVi: 'Tạo lớp cha Model lưu tên, rồi tạo lớp con Classifier kế thừa Model, gọi super().__init__() và thêm num_classes.',
    code: `class Model:
    def __init__(self, name):
        self.name = name
class Classifier(Model):
    def __init__(self, name, n_classes):
        super().__init__(name)
        self.n_classes = n_classes`,
    outputPreview: `# Classifier("ResNet", 10) có cả .name="ResNet" và .n_classes=10`,
    conceptTitleVi: 'Kế thừa (Inheritance) & super() — Nền tảng trực tiếp của PyTorch nn.Module',
    conceptSummaryVi:
      'Viết `class Classifier(Model):` nghĩa là `Classifier` thừa hưởng mọi thuộc tính và phương thức của `Model`. Bên trong `__init__`, gọi `super().__init__(name)` để chạy lại hàm khởi tạo của lớp cha trước khi gắn thêm thuộc tính riêng của lớp con.',
    syntaxBreakdown: [
      { token: 'class Classifier(Model):', meaningVi: 'Khai báo lớp con Classifier kế thừa từ lớp cha Model' },
      { token: 'super().__init__(name)', meaningVi: 'Gọi hàm khởi tạo của lớp cha để thiết lập self.name' },
      { token: 'self.n_classes = n_classes', meaningVi: 'Bổ sung thuộc tính mở rộng riêng của lớp con' },
    ],
    aiConnectionVi:
      'Trong PyTorch, bạn BẮT BUỘC phải viết `class Net(nn.Module):` và gọi `super().__init__()` ở dòng đầu tiên — nếu quên `super().__init__()`, PyTorch sẽ báo lỗi không đăng ký được các lớp layer!',
    memoryTipVi:
      'Nhớ cặp đôi bất ly thân: cứ thấy `class Con(Cha):` có định nghĩa `__init__`, dòng đầu tiên bên trong gần như chắc chắn là `super().__init__(...)`!',
    vocabTerms: [
      { en: 'Inheritance', vi: 'Tính kế thừa giữa lớp cha và lớp con' },
      { en: 'Superclass / Subclass', vi: 'Lớp cha / Lớp con kế thừa' },
    ],
  },
  {
    id: 'py-46',
    track: 'python-core',
    category: 'OOP Cơ bản',
    title: 'Thuộc tính @property và phương thức hiển thị __repr__()',
    titleEn: '@property Decorator & __repr__()',
    difficulty: 'Trung bình',
    promptVi: 'Tạo class Metric lưu số đúng và tổng mẫu, thêm @property acc để tính tỷ lệ và __repr__ để in đẹp.',
    code: `class Metric:
    ok, total = 9, 10
    @property
    def acc(self):
        return self.ok / self.total
    def __repr__(self):
        return f"Metric(acc={self.acc:.0%})"`,
    outputPreview: `# print(Metric()) -> Metric(acc=90%)`,
    conceptTitleVi: 'Truy cập hàm tính toán như thuộc tính (@property) & Debug đẹp với __repr__',
    conceptSummaryVi:
      'Decorator `@property` biến một phương thức thành thuộc tính chỉ đọc — bạn gọi `m.acc` gọn gàng không cần ngoặc tròn `()`. Phương thức đặc biệt `__repr__` quyết định chuỗi hiển thị rõ ràng khi in đối tượng ra console hay Jupyter Notebook.',
    syntaxBreakdown: [
      { token: '@property', meaningVi: 'Cho phép gọi m.acc như thuộc tính thay vì m.acc()' },
      { token: 'def __repr__(self):', meaningVi: 'Dunder method trả về chuỗi mô tả đối tượng khi print/debug' },
      { token: 'ok, total = 9, 10', meaningVi: 'Khai báo thuộc tính mặc định của lớp bằng Tuple Unpacking' },
    ],
    aiConnectionVi:
      'Các thuộc tính bạn dùng hằng ngày như `arr.shape`, `df.columns`, `tensor.device` trong NumPy, Pandas và PyTorch đều được thiết kế bằng `@property`!',
    memoryTipVi:
      'Nếu không viết `__repr__`, khi `print(obj)` Python chỉ in chuỗi vô nghĩa `<__main__.Metric object at 0x0000...>`!',
    vocabTerms: [
      { en: 'Decorator (@property)', vi: 'Bộ trang trí biến phương thức thành thuộc tính' },
      { en: 'Dunder Method (__repr__)', vi: 'Phương thức đặc biệt có 2 gạch dưới của Python' },
    ],
  },
  {
    id: 'py-47',
    track: 'python-core',
    category: 'File & JSON',
    title: 'Đọc file CSV có tiêu đề bằng csv.DictReader & with open()',
    titleEn: 'Reading CSV Rows with csv.DictReader',
    difficulty: 'Trung bình',
    promptVi: 'Import csv, mở file "data.csv" bằng with open() và dùng csv.DictReader để lấy danh sách giá trị cột "price".',
    code: `import csv
with open("data.csv", "r", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    prices = [float(row["price"]) for row in reader]
print(len(prices))`,
    outputPreview: `# Đọc từng dòng CSV thành dict theo tên cột và ép cột price sang float`,
    conceptTitleVi: 'Đọc CSV chuẩn bằng thư viện tích hợp mà không cần cài Pandas',
    conceptSummaryVi:
      '`csv.DictReader(f)` tự động lấy dòng đầu tiên làm tên khóa (header) và biến mỗi dòng tiếp theo thành một Dictionary như `{"name": "Book", "price": "12.5"}`. Nhờ đó bạn truy cập trực tiếp bằng tên cột `row["price"]` cực kỳ dễ đọc.',
    syntaxBreakdown: [
      { token: 'import csv', meaningVi: 'Thư viện chuẩn có sẵn của Python, không cần pip install' },
      { token: 'csv.DictReader(f)', meaningVi: 'Đọc từng dòng thành dict với key là tên cột dòng 1' },
      { token: 'float(row["price"])', meaningVi: 'Giá trị đọc từ CSV luôn là str nên cần ép về float để tính' },
    ],
    aiConnectionVi:
      'Khi file dữ liệu quá lớn không vừa RAM hoặc chạy trong môi trường nhẹ (như AWS Lambda, Docker tối giản), `csv.DictReader` giúp stream đọc từng dòng cực nhẹ bộ nhớ.',
    memoryTipVi:
      'Luôn nhớ mọi giá trị trong `csv.DictReader` đều có kiểu **`str`** — muốn cộng trừ nhân chia phải ép `int()` hoặc `float()`!',
    vocabTerms: [
      { en: 'CSV (Comma-Separated Values)', vi: 'Định dạng tệp bảng phân cách bằng dấu phẩy' },
      { en: 'Row Streaming', vi: 'Đọc xử lý tuần tự từng dòng tiết kiệm bộ nhớ' },
    ],
  },
  {
    id: 'py-48',
    track: 'python-core',
    category: 'File & JSON',
    title: 'Quản lý đường dẫn hiện đại với pathlib.Path',
    titleEn: 'Modern File Paths with pathlib.Path',
    difficulty: 'Trung bình',
    promptVi: 'Import Path từ pathlib, ghép đường dẫn bằng toán tử /, lấy tên gốc (.stem), đuôi file (.suffix) và tìm file .csv.',
    code: `from pathlib import Path
data_dir = Path("datasets") / "vision"
sample = data_dir / "cat_01.jpg"
csv_files = list(data_dir.glob("*.csv"))
print(sample.stem, sample.suffix, len(csv_files))`,
    outputPreview: `cat_01 .jpg 0`,
    conceptTitleVi: 'pathlib.Path — Thay thế hoàn toàn cách nối chuỗi đường dẫn cũ os.path',
    conceptSummaryVi:
      'Với `pathlib.Path`, bạn ghép thư mục bằng dấu gạch chéo `/` tự tương thích cả Windows lẫn Linux/macOS. Các thuộc tính `.stem` (tên không đuôi), `.suffix` (phần mở rộng) và `.glob("*.csv")` (tìm file theo mẫu) giúp code xử lý tập tin cực sạch.',
    syntaxBreakdown: [
      { token: 'Path("datasets") / "vision"', meaningVi: 'Toán tử / ghép đường dẫn thông minh, tự chuẩn hóa dấu phân cách' },
      { token: 'sample.stem / sample.suffix', meaningVi: 'Tách riêng tên file ("cat_01") và phần mở rộng (".jpg")' },
      { token: 'data_dir.glob("*.csv")', meaningVi: 'Tìm tất cả các tệp khớp mẫu đuôi .csv trong thư mục' },
    ],
    aiConnectionVi:
      'Trong mọi dự án Computer Vision hay NLP, dùng `Path("images").rglob("*.png")` để quét toàn bộ ảnh huấn luyện trong các thư mục con cực nhanh và không bao giờ lỗi dấu `\\` trên Windows.',
    memoryTipVi:
      'Cần quét cả thư mục con lồng sâu bên trong? Chỉ cần thêm chữ `r` (recursive): đổi `.glob("*.jpg")` thành `.rglob("*.jpg")`!',
    vocabTerms: [
      { en: 'Cross-platform Path', vi: 'Đường dẫn tương thích đa hệ điều hành (Windows/Linux/macOS)' },
      { en: 'Glob Pattern', vi: 'Mẫu ký tự đại diện (*.csv) để tìm kiếm tập tin' },
    ],
  },

  // =========================================================================
  // EXTRA TRACK 4: AI / ML BRIDGE (8 drills: ai-drill-05 -> ai-drill-12)
  // =========================================================================
  {
    id: 'ai-drill-05',
    track: 'ai-bridge',
    category: 'Chia tập dữ liệu',
    title: 'Chia tập Train/Test phân tầng với stratify=y (dữ liệu mất cân bằng)',
    titleEn: 'Stratified Train/Test Split',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng train_test_split chia 20% test với tham số stratify=y để giữ nguyên tỷ lệ các lớp trong cả Train và Test.',
    code: `from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
print(y_train.mean(), y_test.mean())`,
    outputPreview: `0.15 0.15`,
    conceptTitleVi: 'stratify=y — Bảo vệ tỷ lệ nhãn khi dữ liệu mất cân bằng',
    conceptSummaryVi:
      'Nếu bài toán phát hiện gian lận chỉ có 5% giao dịch xấu, chia ngẫu nhiên bình thường có thể vô tình dồn hết mẫu xấu sang Train và để Test gần như toàn mẫu tốt! Thêm `stratify=y` ép Scikit-Learn chia giữ đúng tỷ lệ phần trăm từng lớp ở cả hai tập.',
    syntaxBreakdown: [
      { token: 'stratify=y', meaningVi: 'Chia phân tầng theo vector nhãn y để tỷ lệ lớp ở Train và Test giống hệt nhau' },
      { token: 'test_size=0.2', meaningVi: 'Tách 20% dữ liệu cho tập kiểm thử' },
      { token: 'y_train.mean(), y_test.mean()', meaningVi: 'Kiểm tra nhanh tỷ lệ nhãn 1 trên 2 tập đã cân bằng chưa' },
    ],
    aiConnectionVi:
      'Bắt buộc phải bật `stratify=y` trong mọi bài toán Phân loại (Classification) ngoài đời thực như phát hiện bệnh, lọc spam hay dự đoán khách hàng rời bỏ (Churn).',
    memoryTipVi:
      'Phân loại (Classification) -> **luôn thêm `stratify=y`**; Hồi quy số liên tục (Regression) -> không dùng `stratify`.',
    vocabTerms: [
      { en: 'Stratified Sampling', vi: 'Lấy mẫu phân tầng giữ nguyên tỷ lệ các nhóm' },
      { en: 'Class Distribution', vi: 'Phân bố tỷ lệ giữa các lớp nhãn' },
    ],
  },
  {
    id: 'ai-drill-06',
    track: 'ai-bridge',
    category: 'Chuẩn hóa đặc trưng',
    title: 'Đưa dữ liệu về đoạn [0, 1] bằng MinMaxScaler',
    titleEn: 'Min-Max Scaling to [0, 1]',
    difficulty: 'Thực chiến AI',
    promptVi: 'Import MinMaxScaler từ sklearn.preprocessing, gọi fit_transform trên X_train và transform trên X_test.',
    code: `from sklearn.preprocessing import MinMaxScaler
scaler = MinMaxScaler(feature_range=(0, 1))
X_train_mm = scaler.fit_transform(X_train)
X_test_mm = scaler.transform(X_test)
print(X_train_mm.min(), X_train_mm.max())`,
    outputPreview: `0.0 1.0`,
    conceptTitleVi: 'MinMaxScaler vs StandardScaler — Khi nào nên chọn thang [0, 1]?',
    conceptSummaryVi:
      '`MinMaxScaler` áp dụng công thức `(x - min) / (max - min)` để ép mọi giá trị vào đúng đoạn `[0, 1]` mà vẫn giữ nguyên hình dạng phân phối ban đầu. Vẫn phải tuân thủ kỷ luật: `fit_transform` trên `X_train`, chỉ `transform` trên `X_test`.',
    syntaxBreakdown: [
      { token: 'MinMaxScaler(feature_range=(0, 1))', meaningVi: 'Khởi tạo bộ chuẩn hóa co giãn dữ liệu về đoạn [0, 1]' },
      { token: 'scaler.fit_transform(X_train)', meaningVi: 'Học min/max từ tập Train rồi biến đổi tập Train' },
      { token: 'scaler.transform(X_test)', meaningVi: 'Dùng đúng min/max của Train để biến đổi tập Test' },
    ],
    aiConnectionVi:
      'Đặc biệt phù hợp cho dữ liệu điểm ảnh (pixel `0..255 -> 0..1`), dữ liệu không theo phân phối chuẩn, hoặc các mạng nơ-ron dùng hàm kích hoạt Sigmoid.',
    memoryTipVi:
      'Nếu dữ liệu có nhiều **giá trị ngoại lai cực lớn (Outliers)**, `MinMaxScaler` sẽ bị bóp méo — lúc đó hãy ưu tiên `StandardScaler` hoặc `RobustScaler`!',
    vocabTerms: [
      { en: 'Normalization [0, 1]', vi: 'Chuẩn hóa co giãn về đoạn từ 0 đến 1' },
      { en: 'Outlier Sensitivity', vi: 'Độ nhạy cảm với giá trị ngoại lai' },
    ],
  },
  {
    id: 'ai-drill-07',
    track: 'ai-bridge',
    category: 'Pipeline AI',
    title: 'Đóng gói tiền xử lý + mô hình với make_pipeline() (tự chống rò rỉ)',
    titleEn: 'Leak-Free Workflow with make_pipeline()',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng make_pipeline nối StandardScaler với LogisticRegression, huấn luyện bằng fit() và chấm điểm bằng score().',
    code: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
pipe = make_pipeline(StandardScaler(), LogisticRegression())
pipe.fit(X_train, y_train)
print(f"Test acc: {pipe.score(X_test, y_test):.2%}")`,
    outputPreview: `Test acc: 91.50%`,
    conceptTitleVi: 'Scikit-Learn Pipeline — Vũ khí chuyên nghiệp triệt tiêu Data Leakage',
    conceptSummaryVi:
      '`make_pipeline()` xâu chuỗi bước chuẩn hóa (`StandardScaler`) và mô hình (`LogisticRegression`) thành **một đối tượng duy nhất**. Khi bạn gọi `pipe.fit(X_train, y_train)` hay `pipe.score(X_test, y_test)`, Pipeline tự động gọi đúng `fit_transform` cho Train và chỉ `transform` cho Test!',
    syntaxBreakdown: [
      { token: 'make_pipeline(Scaler(), Model())', meaningVi: 'Nối tuần tự các bước biến đổi dữ liệu rồi tới mô hình cuối' },
      { token: 'pipe.fit(X_train, y_train)', meaningVi: 'Tự fit scaler trên X_train -> transform -> fit LogisticRegression' },
      { token: 'pipe.score(X_test, y_test)', meaningVi: 'Tự transform X_test bằng scaler cũ -> predict -> tính accuracy' },
    ],
    aiConnectionVi:
      'Trong môi trường sản xuất (Production), bạn chỉ cần lưu 1 file `pipe` duy nhất bằng `joblib.dump`: lúc có dữ liệu thô mới, gọi thẳng `pipe.predict(new_raw_data)` mà không bao giờ quên bước scale!',
    memoryTipVi:
      'Cứ có từ 2 bước trở lên (Impute -> Scale -> Model), hãy đóng gói vào `make_pipeline()` ngay từ đầu để code vừa ngắn vừa miễn nhiễm với Data Leakage!',
    vocabTerms: [
      { en: 'ML Pipeline', vi: 'Chuỗi xử lý khép kín từ tiền xử lý đến mô hình' },
      { en: 'Logistic Regression', vi: 'Thuật toán phân loại tuyến tính dự đoán xác suất' },
    ],
  },
  {
    id: 'ai-drill-08',
    track: 'ai-bridge',
    category: 'Đánh giá mô hình',
    title: 'Kiểm định chéo 5-Fold bằng cross_val_score()',
    titleEn: '5-Fold Cross-Validation',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng cross_val_score đánh giá pipeline pipe với cv=5 trên X, y và in ra điểm trung bình cùng độ lệch chuẩn.',
    code: `from sklearn.model_selection import cross_val_score
scores = cross_val_score(pipe, X, y, cv=5, scoring="accuracy")
print(f"CV Mean: {scores.mean():.3f} +/- {scores.std():.3f}")`,
    outputPreview: `CV Mean: 0.908 +/- 0.024`,
    conceptTitleVi: 'K-Fold Cross-Validation — Đánh giá công bằng hơn chia 1 lần',
    conceptSummaryVi:
      'Chia Train/Test một lần duy nhất có thể bị "ăn may" gặp đề Test dễ. `cross_val_score(..., cv=5)` chia dữ liệu thành 5 phần, xoay vòng huấn luyện và chấm điểm đúng 5 lần trên 5 tập kiểm tra khác nhau rồi lấy trung bình (`mean`) và độ ổn định (`std`).',
    syntaxBreakdown: [
      { token: 'cross_val_score(pipe, X, y, cv=5)', meaningVi: 'Tự động chia 5 fold, train và đánh giá độc lập 5 lần' },
      { token: 'scoring="accuracy"', meaningVi: 'Thước đo đánh giá (có thể đổi thành "f1", "roc_auc"...)' },
      { token: 'scores.mean() / scores.std()', meaningVi: 'Điểm trung bình và mức độ dao động giữa các fold' },
    ],
    aiConnectionVi:
      'Khi truyền `pipe` (Pipeline) vào `cross_val_score`, `StandardScaler` sẽ được `fit` lại hoàn toàn độc lập bên trong từng fold — chuẩn mực vàng của mọi cuộc thi Kaggle và bài báo AI!',
    memoryTipVi:
      'Độ lệch chuẩn `std` càng **nhỏ**, mô hình càng ổn định và đáng tin cậy khi gặp dữ liệu mới!',
    vocabTerms: [
      { en: 'K-Fold Cross-Validation', vi: 'Kiểm định chéo chia dữ liệu thành K phần xoay vòng' },
      { en: 'Model Stability', vi: 'Độ ổn định hiệu năng của mô hình trên các tập khác nhau' },
    ],
  },
  {
    id: 'ai-drill-09',
    track: 'ai-bridge',
    category: 'Đánh giá mô hình',
    title: 'Phân tích sâu sai sót với confusion_matrix & classification_report',
    titleEn: 'Confusion Matrix & Classification Report',
    difficulty: 'Thực chiến AI',
    promptVi: 'Import confusion_matrix và classification_report từ sklearn.metrics, rồi in cả hai cho y_test và y_pred.',
    code: `from sklearn.metrics import confusion_matrix, classification_report
cm = confusion_matrix(y_test, y_pred)
print(cm)
print(classification_report(y_test, y_pred))`,
    outputPreview: `[[42  3]
 [ 2 13]]
              precision    recall  f1-score ...`,
    conceptTitleVi: 'Vượt qua bẫy Accuracy với Precision, Recall, F1 và Ma trận nhầm lẫn',
    conceptSummaryVi:
      'Nếu 99% email là bình thường, một mô hình lười đoán tất cả đều bình thường vẫn đạt Accuracy 99% nhưng hoàn toàn vô dụng! `confusion_matrix` chỉ rõ bao nhiêu ca đoán nhầm âm/dương giả (FP/FN), còn `classification_report` in trọn bộ Precision, Recall và F1-score cho từng lớp.',
    syntaxBreakdown: [
      { token: 'confusion_matrix(y_test, y_pred)', meaningVi: 'Ma trận đối chiếu nhãn thật (hàng) vs nhãn dự đoán (cột)' },
      { token: 'classification_report(y_test, y_pred)', meaningVi: 'Bảng tổng hợp Precision, Recall, F1-score và Support từng lớp' },
    ],
    aiConnectionVi:
      'Trong y tế (chẩn đoán ung thư) cần ưu tiên tối đa **Recall** (không bỏ sót bệnh nhân); trong lọc spam cần ưu tiên **Precision** (không xóa nhầm thư quan trọng).',
    memoryTipVi:
      'Thứ tự đối số trong MỌI hàm `sklearn.metrics`: luôn là **`(y_true, y_pred)`** — đáp án thật đứng trước, dự đoán đứng sau!',
    vocabTerms: [
      { en: 'Confusion Matrix', vi: 'Ma trận nhầm lẫn (TP, TN, FP, FN)' },
      { en: 'Precision & Recall', vi: 'Độ chính xác dương tính & Độ nhạy phát hiện' },
      { en: 'F1-Score', vi: 'Chỉ số cân bằng giữa Precision và Recall' },
    ],
  },
  {
    id: 'ai-drill-10',
    track: 'ai-bridge',
    category: 'Hồi quy (Regression)',
    title: 'Huấn luyện LinearRegression & tính sai số RMSE / R2',
    titleEn: 'Linear Regression & RMSE / R2 Evaluation',
    difficulty: 'Thực chiến AI',
    promptVi: 'Huấn luyện LinearRegression trên X_train, y_train, dự đoán X_test và tính RMSE từ mean_squared_error.',
    code: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
reg = LinearRegression()
reg.fit(X_train, y_train)
preds = reg.predict(X_test)
rmse = mean_squared_error(y_test, preds) ** 0.5
print(f"RMSE: {rmse:.2f} | R2: {reg.score(X_test, y_test):.3f}")`,
    outputPreview: `RMSE: 4.18 | R2: 0.872`,
    conceptTitleVi: 'Bài toán Hồi quy (dự đoán con số liên tục) & thước đo RMSE, R2',
    conceptSummaryVi:
      'Khác với Phân loại dự đoán nhãn rời rạc, Hồi quy (Regression) dự đoán giá trị liên tục như giá nhà, doanh thu hay nhiệt độ. Lấy căn bậc hai của `mean_squared_error` (`** 0.5`) cho ra **RMSE** có cùng đơn vị với `y`, còn `reg.score()` trả về hệ số xác định `R2` (càng gần `1.0` càng khớp tốt).',
    syntaxBreakdown: [
      { token: 'LinearRegression()', meaningVi: 'Mô hình hồi quy tuyến tính tìm đường/mặt phẳng khớp dữ liệu nhất' },
      { token: 'mean_squared_error(...) ** 0.5', meaningVi: 'Căn bậc hai của MSE cho ra sai số trung bình RMSE cùng đơn vị gốc' },
      { token: 'reg.score(X_test, y_test)', meaningVi: 'Tính hệ số R2: tỷ lệ phương sai của y mà mô hình giải thích được' },
    ],
    aiConnectionVi:
      'Hồi quy tuyến tính là nền móng toán học (`y = Wx + b`) của mỗi nơ-ron tuyến tính (`nn.Linear`) bên trong mọi mạng Deep Learning hiện đại.',
    memoryTipVi:
      'Với Regression: **`RMSE` càng nhỏ càng tốt** (0 là hoàn hảo), còn **`R2` càng gần 1.0 càng tốt**!',
    vocabTerms: [
      { en: 'RMSE (Root Mean Squared Error)', vi: 'Căn bậc hai sai số bình phương trung bình' },
      { en: 'R-squared (R2)', vi: 'Hệ số xác định độ phù hợp của mô hình hồi quy' },
    ],
  },
  {
    id: 'ai-drill-11',
    track: 'ai-bridge',
    category: 'Học không giám sát',
    title: 'Phân cụm khách hàng không cần nhãn với KMeans',
    titleEn: 'Unsupervised Clustering with KMeans',
    difficulty: 'Thực chiến AI',
    promptVi: 'Khởi tạo KMeans với 3 cụm (n_clusters=3), gọi fit_predict trên X_scaled và in ra kích thước tâm cụm cluster_centers_.',
    code: `from sklearn.cluster import KMeans
km = KMeans(n_clusters=3, n_init="auto", random_state=42)
clusters = km.fit_predict(X_scaled)
print(clusters[:5], km.cluster_centers_.shape)`,
    outputPreview: `[0 2 1 0 2] (3, 4)`,
    conceptTitleVi: 'Unsupervised Learning — Tự tìm nhóm dữ liệu tương đồng mà KHÔNG cần nhãn y',
    conceptSummaryVi:
      'Trong Học không giám sát (Unsupervised Learning), bạn chỉ có đầu vào `X` mà không có đáp án `y`. `KMeans` tự nhóm các điểm gần nhau nhất vào `k` cụm quanh `k` tâm cụm (`cluster_centers_`). Hàm `fit_predict(X)` vừa học tâm cụm vừa trả về mã cụm `0, 1, 2` cho từng điểm.',
    syntaxBreakdown: [
      { token: 'KMeans(n_clusters=3, ...)', meaningVi: 'Chia dữ liệu thành 3 cụm với số lần khởi tạo tự động n_init="auto"' },
      { token: 'km.fit_predict(X_scaled)', meaningVi: 'Chỉ truyền X (không có y!) để tìm cụm và gán nhãn cụm cho từng mẫu' },
      { token: 'km.cluster_centers_.shape', meaningVi: 'Ma trận tọa độ tâm của 3 cụm trong không gian đặc trưng' },
    ],
    aiConnectionVi:
      'Dùng cực phổ biến trong phân khúc khách hàng (Customer Segmentation), nén ảnh bằng giảm bảng màu và gom nhóm các văn bản tương tự từ Vector Embedding.',
    memoryTipVi:
      'Vì `KMeans` đo khoảng cách Euclid giữa các điểm, hãy **luôn chuẩn hóa dữ liệu (`StandardScaler`)** trước khi phân cụm!',
    vocabTerms: [
      { en: 'Unsupervised Learning', vi: 'Học không giám sát (dữ liệu không có nhãn y)' },
      { en: 'Centroid', vi: 'Tâm đại diện của một cụm dữ liệu' },
    ],
  },
  {
    id: 'ai-drill-12',
    track: 'ai-bridge',
    category: 'Cầu nối Deep Learning',
    title: 'Khung mạng nơ-ron PyTorch nn.Module với nn.Linear & torch.relu',
    titleEn: 'PyTorch nn.Module, nn.Linear & ReLU',
    difficulty: 'Thực chiến AI',
    promptVi: 'Import torch, định nghĩa lớp TinyNet kế thừa torch.nn.Module với lớp tuyến tính nn.Linear và hàm kích hoạt torch.relu.',
    code: `import torch
class TinyNet(torch.nn.Module):
    def __init__(self, in_dim, out_dim):
        super().__init__()
        self.fc = torch.nn.Linear(in_dim, out_dim)
    def forward(self, x):
        return torch.relu(self.fc(x))`,
    outputPreview: `# net = TinyNet(10, 4); out = net(torch.randn(8, 10)) -> shape (8, 4)`,
    conceptTitleVi: 'Cầu nối sang Deep Learning: Mọi mạng PyTorch đều theo đúng khuôn 2 hàm này!',
    conceptSummaryVi:
      'Từ mạng MLP đơn giản đến GPT hay Vision Transformer, mọi mô hình PyTorch đều kế thừa `nn.Module` và cài đặt đúng 2 phương thức:\n1) `__init__`: khai báo các lớp có trọng số học được (như `nn.Linear`).\n2) `forward(self, x)`: mô tả đường đi của tensor `x` qua các lớp và hàm kích hoạt phi tuyến `torch.relu`.',
    syntaxBreakdown: [
      { token: 'class TinyNet(torch.nn.Module):', meaningVi: 'Kế thừa lớp gốc nn.Module của PyTorch để tự theo dõi trọng số & gradient' },
      { token: 'super().__init__()', meaningVi: 'Khởi tạo hệ thống quản lý tham số bên trong nn.Module (bắt buộc!)' },
      { token: 'torch.nn.Linear(in_dim, out_dim)', meaningVi: 'Lớp kết nối đầy đủ tính y = xW^T + b' },
      { token: 'torch.relu(self.fc(x))', meaningVi: 'Hàm kích hoạt ReLU: giữ số dương, biến số âm về 0 để học quan hệ phi tuyến' },
    ],
    aiConnectionVi:
      'Tất cả kiến thức OOP (`class`, `__init__`, `super()`), nhân ma trận NumPy và hàm số bạn đã luyện xuyên suốt khóa học hội tụ trọn vẹn trong đúng 7 dòng PyTorch này!',
    memoryTipVi:
      'Khi suy luận với PyTorch, luôn gọi **`net(x)`** chứ KHÔNG gọi trực tiếp `net.forward(x)` — để PyTorch chạy đầy đủ các hook quản lý gradient!',
    vocabTerms: [
      { en: 'Linear Layer (Dense / FC)', vi: 'Lớp tuyến tính kết nối đầy đủ trong mạng nơ-ron' },
      { en: 'Forward Pass', vi: 'Lượt truyền xuôi dữ liệu từ đầu vào qua mạng ra dự đoán' },
      { en: 'Activation Function (ReLU)', vi: 'Hàm kích hoạt phi tuyến giúp mạng học mẫu phức tạp' },
    ],
  },
];
