import type { CodeTypingDrill } from './pythonCodeDrillsData';

export const PYTHON_DRILLS_EXTRA_NUMPY_PANDAS: Omit<CodeTypingDrill, 'order'>[] = [
  // =========================================================================
  // EXTRA NUMPY DRILLS (20 drills: np-11 -> np-30)
  // =========================================================================
  {
    id: 'np-11',
    track: 'numpy',
    category: 'Kiểu dữ liệu & Bộ nhớ',
    title: 'Ép kiểu float32 với dtype để tiết kiệm RAM & VRAM GPU',
    titleEn: 'Float32 Dtype & GPU Memory Efficiency',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo mảng trọng số bằng np.array(..., dtype=np.float32) và in ra kiểu dữ liệu (dtype) cùng số byte chiếm dụng (nbytes).',
    code: `import numpy as np
w = np.array([0.5, -1.2, 3.4], dtype=np.float32)
print(w.dtype, w.nbytes)`,
    outputPreview: `float32 12`,
    conceptTitleVi: 'Vì sao Deep Learning ưu tiên float32 thay vì float64?',
    conceptSummaryVi:
      'Mặc định NumPy dùng `float64` (8 byte/số), nhưng `float32` chỉ tốn đúng 4 byte/số — cắt giảm ngay **50% dung lượng RAM/VRAM** và chạy nhanh hơn nhiều trên GPU mà hầu như không ảnh hưởng độ chính xác mô hình.',
    syntaxBreakdown: [
      { token: 'dtype=np.float32', meaningVi: 'Chỉ định kiểu số thực 32-bit (4 byte mỗi phần tử)' },
      { token: 'w.dtype', meaningVi: 'Kiểm tra kiểu dữ liệu hiện tại của mảng' },
      { token: 'w.nbytes', meaningVi: 'Tổng số byte mảng đang chiếm trong bộ nhớ (3 * 4 = 12 byte)' },
    ],
    aiConnectionVi:
      'PyTorch và TensorFlow mặc định dùng `float32` (thậm chí `float16`/`bfloat16` cho LLM) để nhồi được nhiều batch hơn vào VRAM GPU.',
    memoryTipVi:
      'float64 = 8 byte (tính toán khoa học), float32 = 4 byte (chuẩn vàng Deep Learning)!',
    vocabTerms: [
      { en: 'Single Precision (float32)', vi: 'Số thực độ chính xác đơn 32-bit' },
      { en: 'Memory Footprint', vi: 'Dung lượng bộ nhớ chiếm dụng' },
    ],
  },
  {
    id: 'np-12',
    track: 'numpy',
    category: 'Tạo mảng nhanh',
    title: 'Khởi tạo ma trận đặc biệt: ones, eye (đơn vị) & full',
    titleEn: 'Special Matrices: ones, eye & full',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo ma trận 3x3 toàn số 1 bằng np.ones, ma trận đơn vị 3x3 bằng np.eye và ma trận 2x2 toàn số 7 bằng np.full.',
    code: `import numpy as np
ones = np.ones((3, 3))
eye = np.eye(3)
filled = np.full((2, 2), 7)
print(eye.shape, filled[0, 0])`,
    outputPreview: `(3, 3) 7`,
    conceptTitleVi: 'Bộ ba hàm khởi tạo ma trận chuẩn trong đại số tuyến tính',
    conceptSummaryVi:
      '`np.ones((3, 3))` tạo ma trận toàn số 1, `np.eye(3)` tạo **ma trận đơn vị** (Identity Matrix: đường chéo chính bằng 1, còn lại bằng 0), còn `np.full(shape, fill_value)` lấp đầy mảng bằng bất kỳ hằng số nào bạn muốn.',
    syntaxBreakdown: [
      { token: 'np.ones((3, 3))', meaningVi: 'Ma trận 3x3 toàn giá trị 1.0 (shape bọc trong tuple)' },
      { token: 'np.eye(3)', meaningVi: 'Ma trận đơn vị 3x3 (chỉ cần truyền 1 số nguyên cho ma trận vuông)' },
      { token: 'np.full((2, 2), 7)', meaningVi: 'Tạo mảng 2x2 điền sẵn giá trị 7 ở mọi ô' },
    ],
    aiConnectionVi:
      '`np.eye(n)` được dùng để tạo **One-Hot Matrix** tức thì (`np.eye(num_classes)[labels]`) và thêm hệ số chính quy Ridge Regression `X.T @ X + lam * np.eye(d)`.',
    memoryTipVi:
      'Đọc `eye` giống chữ `I` trong tiếng Anh — chính là ký hiệu ma trận đơn vị $I$ trong toán học!',
    vocabTerms: [
      { en: 'Identity Matrix', vi: 'Ma trận đơn vị (đường chéo toàn 1)' },
      { en: 'Constant Initialization', vi: 'Khởi tạo mảng bằng giá trị hằng số' },
    ],
  },
  {
    id: 'np-13',
    track: 'numpy',
    category: 'Indexing & Slicing 2D',
    title: 'Cắt khối ma trận con 2D với m[:2, 1:]',
    titleEn: '2D Submatrix Block Slicing',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo ma trận 3x3 từ 1 đến 9, rồi cắt khối góc trên bên phải gồm 2 hàng đầu và từ cột 1 trở đi.',
    code: `import numpy as np
m = np.arange(1, 10).reshape(3, 3)
block = m[:2, 1:]
print(block)`,
    outputPreview: `[[2 3]
 [5 6]]`,
    conceptTitleVi: 'Cắt khối (Block Slicing) trả về View cực nhanh',
    conceptSummaryVi:
      'Cú pháp `m[start_row:end_row, start_col:end_col]` trích xuất một hình chữ nhật con bên trong ma trận lớn. Lưu ý lát cắt NumPy trả về **View** (dùng chung vùng nhớ với mảng gốc) nên không tốn công sao chép RAM.',
    syntaxBreakdown: [
      { token: 'np.arange(1, 10).reshape(3, 3)', meaningVi: 'Tạo nhanh ma trận 3x3 chứa số từ 1 đến 9' },
      { token: ':2', meaningVi: 'Lấy các hàng có chỉ số 0 và 1 (dừng trước 2)' },
      { token: '1:', meaningVi: 'Lấy từ cột chỉ số 1 cho tới hết cột cuối' },
    ],
    aiConnectionVi:
      'Trong Computer Vision, thao tác cắt vùng ảnh (Image Cropping) hoặc trích xuất patch của Vision Transformer (ViT) chính là cắt lát 2D/3D như `img[y1:y2, x1:x2]`.',
    memoryTipVi:
      'Nếu muốn sửa `block` mà không làm thay đổi ma trận gốc `m`, hãy gọi thêm `.copy()`: `m[:2, 1:].copy()`.',
    vocabTerms: [
      { en: 'Submatrix', vi: 'Ma trận con trích ra từ ma trận lớn' },
      { en: 'Array View', vi: 'Góc nhìn chia sẻ chung bộ nhớ với mảng gốc' },
    ],
  },
  {
    id: 'np-14',
    track: 'numpy',
    category: 'Indexing & Slicing 2D',
    title: 'Fancy Indexing: chọn nhiều vị trí bất kỳ arr[[0, 2, 4]]',
    titleEn: 'Fancy Indexing with Index List',
    difficulty: 'Trung bình',
    promptVi: 'Từ mảng 5 phần tử, dùng Fancy Indexing lấy đồng thời các phần tử ở chỉ số 0, 2 và 4.',
    code: `import numpy as np
arr = np.array([10, 20, 30, 40, 50])
picked = arr[[0, 2, 4]]
print(picked)`,
    outputPreview: `[10 30 50]`,
    conceptTitleVi: 'Fancy Indexing — Bốc phần tử theo danh sách chỉ số tùy ý',
    conceptSummaryVi:
      'Thay vì cắt lát liên tiếp bằng `:`, bạn có thể truyền hẳn một danh sách (hoặc mảng) chỉ số nguyên vào ngoặc vuông `arr[[0, 2, 4]]` để nhặt đúng các vị trí mong muốn theo đúng thứ tự đó. Khác với slicing, Fancy Indexing luôn trả về **bản sao mới (Copy)**.',
    syntaxBreakdown: [
      { token: 'arr[[0, 2, 4]]', meaningVi: 'Ngoặc ngoài để truy xuất, ngoặc trong là list chỉ số cần lấy' },
      { token: 'picked', meaningVi: 'Mảng mới chứa các phần tử tại vị trí 0, 2, 4 theo đúng thứ tự' },
    ],
    aiConnectionVi:
      'Trong NLP và LLM, tầng **Embedding Lookup** bản chất là `embeddings[token_ids]` — dùng Fancy Indexing để tra vector của từng token!',
    memoryTipVi:
      'Thấy hai cặp ngoặc vuông `arr[[...]]` là đang truyền 1 danh sách chỉ số; bạn thậm chí có thể lặp lại chỉ số như `arr[[0, 0, 2]]`.',
    vocabTerms: [
      { en: 'Fancy Indexing', vi: 'Truy xuất nâng cao bằng mảng/danh sách chỉ số' },
      { en: 'Embedding Lookup', vi: 'Tra cứu vector nhúng theo ID của từ/token' },
    ],
  },
  {
    id: 'np-15',
    track: 'numpy',
    category: 'Vectorization & Broadcasting',
    title: 'Broadcasting 2D + 1D: trừ trung bình cột để Zero-Centering',
    titleEn: '2D + 1D Broadcasting for Zero-Centering',
    difficulty: 'Trung bình',
    promptVi: 'Tính trung bình từng cột (axis=0) của ma trận 2x2 rồi trừ trực tiếp khỏi ma trận X bằng Broadcasting.',
    code: `import numpy as np
X = np.array([[10.0, 20.0], [30.0, 40.0]])
col_mean = X.mean(axis=0)
centered = X - col_mean
print(centered)`,
    outputPreview: `[[-10. -10.]
 [ 10.  10.]]`,
    conceptTitleVi: 'Broadcasting giữa Ma trận (N, D) và Vector (D,)',
    conceptSummaryVi:
      'Khi lấy ma trận `X` kích thước `(2, 2)` trừ đi vector `col_mean` kích thước `(2,)`, NumPy tự động "kéo giãn ảo" vector trung bình xuống cho từng hàng mà không cần nhân bản dữ liệu trong RAM. Kết quả là mỗi cột có trung bình mới bằng đúng `0`.',
    syntaxBreakdown: [
      { token: 'X.mean(axis=0)', meaningVi: 'Tính trung bình dọc theo các hàng -> ra vector trung bình mỗi cột' },
      { token: 'X - col_mean', meaningVi: 'Broadcasting tự khớp chiều cuối (2 == 2) và trừ đồng loạt từng hàng' },
    ],
    aiConnectionVi:
      'Zero-Centering (`X - mean`) là bước đầu tiên của **StandardScaler**, **PCA** và **Batch Normalization** giúp Gradient Descent hội tụ nhanh và ổn định.',
    memoryTipVi:
      'Quy tắc Broadcasting: so khớp kích thước từ **phải sang trái** — 2 chiều khớp nhau nếu bằng nhau hoặc có một bên bằng 1.',
    vocabTerms: [
      { en: 'Zero-Centering', vi: 'Dịch tâm dữ liệu về trung bình bằng 0' },
      { en: 'Dimension Broadcasting', vi: 'Tự động khớp kích thước mảng khi tính toán' },
    ],
  },
  {
    id: 'np-16',
    track: 'numpy',
    category: 'Biến đổi hình dạng',
    title: 'Duỗi phẳng mảng .flatten() và chuyển vị ma trận .T',
    titleEn: 'Flattening (.flatten) vs Matrix Transpose (.T)',
    difficulty: 'Cơ bản',
    promptVi: 'Từ ma trận 2x3, duỗi phẳng thành vector 1D bằng .flatten(), lấy ma trận chuyển vị bằng .T rồi in shape của cả hai.',
    code: `import numpy as np
m = np.array([[1, 2, 3], [4, 5, 6]])
flat = m.flatten()
transposed = m.T
print(flat.shape, transposed.shape)`,
    outputPreview: `(6,) (3, 2)`,
    conceptTitleVi: 'Phân biệt .flatten() (về 1 chiều) và .T (đổi hàng thành cột)',
    conceptSummaryVi:
      '`.flatten()` trải toàn bộ phần tử đa chiều thành một vector 1 chiều duy nhất (luôn trả về bản sao Copy). Trong khi đó, `.T` đảo ngược trục hàng và cột — ma trận `(2, 3)` biến thành `(3, 2)`.',
    syntaxBreakdown: [
      { token: 'm.flatten()', meaningVi: 'Duỗi ma trận (2, 3) thành mảng 1D có shape (6,)' },
      { token: 'm.T', meaningVi: 'Thuộc tính chuyển vị (Transpose): hàng thành cột, cột thành hàng' },
      { token: 'flat.shape, transposed.shape', meaningVi: 'Kiểm tra kích thước mới sau khi biến đổi' },
    ],
    aiConnectionVi:
      'Trong mạng CNN, tầng `Flatten` duỗi feature map 2D thành vector 1D trước khi đưa vào lớp Linear; còn `.T` xuất hiện dày đặc trong công thức Attention `Q @ K.T`!',
    memoryTipVi:
      'Nhớ `.T` là thuộc tính (KHÔNG có ngoặc tròn `()`), còn `.flatten()` là phương thức (CÓ ngoặc tròn `()`).',
    vocabTerms: [
      { en: 'Flatten', vi: 'Duỗi mảng nhiều chiều về 1 chiều' },
      { en: 'Matrix Transpose', vi: 'Chuyển vị ma trận (đảo hàng và cột)' },
    ],
  },
  {
    id: 'np-17',
    track: 'numpy',
    category: 'Hàm kích hoạt & Giới hạn',
    title: 'Cắt ngưỡng với np.clip() và hàm ReLU bằng np.maximum()',
    titleEn: 'Clipping Values & ReLU Activation',
    difficulty: 'Trung bình',
    promptVi: 'Dùng np.clip(x, 0, 1) giới hạn mảng vào đoạn [0, 1] và tính hàm kích hoạt ReLU bằng np.maximum(0, x).',
    code: `import numpy as np
x = np.array([-2.5, 0.4, 1.8])
clipped = np.clip(x, 0, 1)
relu = np.maximum(0, x)
print(clipped, relu)`,
    outputPreview: `[0.  0.4 1. ] [0.  0.4 1.8]`,
    conceptTitleVi: 'Chặn biên an toàn (Clip) & Cài đặt ReLU trong đúng 1 dòng',
    conceptSummaryVi:
      '`np.clip(x, a_min, a_max)` ép mọi giá trị nhỏ hơn `a_min` lên bằng `a_min` và lớn hơn `a_max` xuống bằng `a_max`. `np.maximum(0, x)` so sánh từng phần tử với `0` và lấy số lớn hơn — đây chính là định nghĩa toán học của **ReLU**.',
    syntaxBreakdown: [
      { token: 'np.clip(x, 0, 1)', meaningVi: 'Giới hạn toàn bộ phần tử nằm gọn trong [0, 1]' },
      { token: 'np.maximum(0, x)', meaningVi: 'So sánh từng phần tử với 0: số âm thành 0, số dương giữ nguyên' },
    ],
    aiConnectionVi:
      '`np.clip` dùng cho **Gradient Clipping** và chặn xác suất `[1e-7, 1 - 1e-7]` trước khi tính `log` tránh `NaN`; còn ReLU là hàm kích hoạt phổ biến nhất trong mạng nơ-ron.',
    memoryTipVi:
      'Phân biệt: `np.max(x)` tìm 1 số lớn nhất toàn mảng, còn `np.maximum(a, b)` so sánh từng cặp phần tử giữa 2 mảng!',
    vocabTerms: [
      { en: 'Gradient Clipping', vi: 'Cắt ngưỡng đạo hàm tránh bùng nổ gradient' },
      { en: 'ReLU (Rectified Linear Unit)', vi: 'Hàm kích hoạt giữ nguyên số dương, gán 0 cho số âm' },
    ],
  },
  {
    id: 'np-18',
    track: 'numpy',
    category: 'Lọc điều kiện',
    title: 'Lọc mảng bằng Boolean Mask & đếm nhanh với (arr > 0).sum()',
    titleEn: 'Boolean Filtering & Counting Matches',
    difficulty: 'Cơ bản',
    promptVi: 'Lọc tất cả số dương trong mảng và đếm xem có bao nhiêu phần tử dương bằng (arr > 0).sum().',
    code: `import numpy as np
arr = np.array([-3, 5, 0, 8, -1, 4])
positives = arr[arr > 0]
count = (arr > 0).sum()
print(positives, count)`,
    outputPreview: `[5 8 4] 3`,
    conceptTitleVi: 'Mẹo cực hay: True = 1, False = 0 khi cộng bằng .sum()',
    conceptSummaryVi:
      'Biểu thức `arr > 0` sinh ra một mảng Boolean `[False, True, False, True, False, True]`. Khi đặt vào `arr[...]` ta lọc được giá trị khớp; còn khi gọi `.sum()` trên mảng Boolean, NumPy đếm luôn tổng số phần tử `True` vì `True` tương đương `1`.',
    syntaxBreakdown: [
      { token: 'arr[arr > 0]', meaningVi: 'Trích xuất các phần tử có mặt nạ tương ứng là True' },
      { token: '(arr > 0).sum()', meaningVi: 'Đếm nhanh số phần tử thỏa điều kiện không cần vòng lặp' },
    ],
    aiConnectionVi:
      'Tính độ chính xác (Accuracy) của mô hình phân loại viết gọn trong đúng 1 dòng: `acc = (y_pred == y_true).mean()`!',
    memoryTipVi:
      '`.sum()` trên mảng True/False ra **số lượng** thỏa mãn, còn `.mean()` ra **tỷ lệ phần trăm** thỏa mãn!',
    vocabTerms: [
      { en: 'Boolean Mask', vi: 'Mặt nạ nhị phân True/False dùng để lọc mảng' },
      { en: 'Classification Accuracy', vi: 'Tỷ lệ dự đoán đúng trên tổng số mẫu' },
    ],
  },
  {
    id: 'np-19',
    track: 'numpy',
    category: 'Thống kê mảng',
    title: 'Tính độ lệch chuẩn theo cột .std(axis=0) & phân vị percentile',
    titleEn: 'Standard Deviation & Percentiles',
    difficulty: 'Trung bình',
    promptVi: 'Tính độ lệch chuẩn từng cột bằng std(axis=0) và 3 mốc tứ phân vị [25, 50, 75] bằng np.percentile.',
    code: `import numpy as np
scores = np.array([[80, 70], [90, 85], [100, 95]])
col_std = scores.std(axis=0)
quartiles = np.percentile(scores, [25, 50, 75])
print(np.round(col_std, 2), quartiles)`,
    outputPreview: `[ 8.16 10.27] [81.25 87.5  93.75]`,
    conceptTitleVi: 'Đo độ phân tán (std) & phát hiện ngoại lai bằng Tứ phân vị',
    conceptSummaryVi:
      '`std(axis=0)` đo mức độ trải rộng của từng cột quanh giá trị trung bình. `np.percentile(arr, [25, 50, 75])` trả về 3 mốc Q1 (25%), Trung vị Q2 (50%) và Q3 (75%) giúp đánh giá phân phối dữ liệu cực nhanh.',
    syntaxBreakdown: [
      { token: 'scores.std(axis=0)', meaningVi: 'Tính độ lệch chuẩn dọc theo từng cột (mỗi cột 1 giá trị)' },
      { token: 'np.percentile(scores, [25, 50, 75])', meaningVi: 'Tính đồng thời phân vị thứ 25, 50 và 75' },
      { token: 'np.round(col_std, 2)', meaningVi: 'Làm tròn kết quả tới 2 chữ số thập phân để dễ đọc' },
    ],
    aiConnectionVi:
      'Chuẩn hóa Z-score dùng `(X - X.mean(axis=0)) / X.std(axis=0)`; còn khoảng tứ phân vị `IQR = Q3 - Q1` là tiêu chuẩn vàng để phát hiện outliers và đo độ trễ p95/p99 của hệ thống AI.',
    memoryTipVi:
      'Mốc `percentile(..., 50)` luôn chính là trung vị `np.median(...)`!',
    vocabTerms: [
      { en: 'Standard Deviation', vi: 'Độ lệch chuẩn đo mức độ phân tán dữ liệu' },
      { en: 'Percentile / Quartile', vi: 'Phân vị / Tứ phân vị chia tập dữ liệu theo tỷ lệ %' },
    ],
  },
  {
    id: 'np-20',
    track: 'numpy',
    category: 'Sắp xếp & Xếp hạng',
    title: 'Tìm chỉ số Top-K lớn nhất với np.argsort()[::-1][:3]',
    titleEn: 'Top-K Indices with np.argsort',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng np.argsort() kết hợp đảo ngược [::-1] và cắt [:3] để tìm chỉ số của 3 xác suất cao nhất.',
    code: `import numpy as np
probs = np.array([0.1, 0.7, 0.05, 0.9, 0.4])
top3_idx = np.argsort(probs)[::-1][:3]
print(top3_idx, probs[top3_idx])`,
    outputPreview: `[3 1 4] [0.9 0.7 0.4]`,
    conceptTitleVi: 'Mẫu câu kinh điển lấy Top-K trong bài toán Gợi ý & Tìm kiếm',
    conceptSummaryVi:
      '`np.argsort(probs)` KHÔNG trả về giá trị đã sắp xếp, mà trả về **chỉ số (index)** giúp sắp xếp mảng từ nhỏ đến lớn. Đảo ngược bằng `[::-1]` để xếp giảm dần, rồi cắt `[:3]` để lấy đúng 3 vị trí cao nhất.',
    syntaxBreakdown: [
      { token: 'np.argsort(probs)', meaningVi: 'Trả về mảng chỉ số theo thứ tự giá trị tăng dần' },
      { token: '[::-1]', meaningVi: 'Đảo ngược thứ tự thành giảm dần (lớn nhất lên đầu)' },
      { token: '[:3]', meaningVi: 'Lấy đúng Top-3 chỉ số đầu tiên' },
    ],
    aiConnectionVi:
      'Mọi hệ thống RAG (truy xuất Top-K đoạn văn bản gần nhất), hệ thống gợi ý sản phẩm (Top-K items) và Top-K sampling của LLM đều dùng đúng kỹ thuật này.',
    memoryTipVi:
      'Nhớ công thức bỏ túi: `np.argsort(x)[::-1][:k]` = "lấy vị trí của K phần tử lớn nhất"!',
    vocabTerms: [
      { en: 'Argsort', vi: 'Trả về thứ tự chỉ số thay vì giá trị khi sắp xếp' },
      { en: 'Top-K Retrieval', vi: 'Truy xuất K kết quả có điểm cao nhất' },
    ],
  },
  {
    id: 'np-21',
    track: 'numpy',
    category: 'Đại số tuyến tính',
    title: 'Tích vô hướng np.dot() & công thức Cosine Similarity',
    titleEn: 'Dot Product & Cosine Similarity',
    difficulty: 'Thực chiến AI',
    promptVi: 'Tính độ tương đồng Cosine giữa hai vector a và b bằng np.dot(a, b) chia cho tích hai chuẩn np.linalg.norm.',
    code: `import numpy as np
a = np.array([1.0, 2.0, 3.0])
b = np.array([2.0, 4.0, 6.0])
cos_sim = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))
print(round(float(cos_sim), 4))`,
    outputPreview: `1.0`,
    conceptTitleVi: 'Cosine Similarity — Thước đo độ giống nhau về ngữ nghĩa',
    conceptSummaryVi:
      'Cosine Similarity đo góc giữa 2 vector: $\\cos(\\theta) = \\frac{a \\cdot b}{\\|a\\| \\|b\\|}$, cho giá trị từ `-1` (ngược hướng) đến `1` (cùng hướng hoàn toàn). Vì đã chia cho độ dài vector, nó chỉ quan tâm **hướng** chứ không bị ảnh hưởng bởi độ lớn.',
    syntaxBreakdown: [
      { token: 'np.dot(a, b)', meaningVi: 'Tính tích vô hướng (tổng tích từng cặp phần tử tương ứng)' },
      { token: 'np.linalg.norm(a)', meaningVi: 'Tính độ dài Euclidean (chuẩn L2) của vector a' },
      { token: 'round(float(cos_sim), 4)', meaningVi: 'Đổi sang float Python và làm tròn 4 chữ số thập phân' },
    ],
    aiConnectionVi:
      'Các cơ sở dữ liệu vector (Pinecone, Qdrant, Chroma) dùng Cosine Similarity trên embedding để tìm câu hỏi/tài liệu có ý nghĩa giống nhau nhất trong hệ thống RAG.',
    memoryTipVi:
      'Hai vector cùng hướng (như `[1, 2, 3]` và `[2, 4, 6]`) luôn có Cosine Similarity bằng đúng `1.0`!',
    vocabTerms: [
      { en: 'Dot Product', vi: 'Tích vô hướng giữa hai vector' },
      { en: 'Cosine Similarity', vi: 'Độ tương đồng cosin đo góc giữa hai vector' },
    ],
  },
  {
    id: 'np-22',
    track: 'numpy',
    category: 'Toán học Deep Learning',
    title: 'Hàm Softmax ổn định số học với exp(x - max)',
    titleEn: 'Numerically Stable Softmax',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm Softmax ổn định số học cho mảng logits bằng cách trừ np.max(logits) trước khi tính np.exp rồi chia cho tổng.',
    code: `import numpy as np
logits = np.array([2.0, 1.0, 0.1])
exp_x = np.exp(logits - np.max(logits))
probs = exp_x / np.sum(exp_x)
print(np.round(probs, 3))`,
    outputPreview: `[0.659 0.242 0.099]`,
    conceptTitleVi: 'Mẹo trừ max(x) cứu mô hình khỏi lỗi tràn số Overflow',
    conceptSummaryVi:
      'Hàm Softmax biến điểm thô (logits) thành phân phối xác suất dương có tổng bằng `1.0`. Nếu tính thẳng `np.exp(1000)` sẽ lập tức tràn số ra `inf`/`nan`, nhưng trừ `np.max(logits)` trước khiến mọi số mũ đều `<= 0` mà kết quả toán học không hề thay đổi!',
    syntaxBreakdown: [
      { token: 'logits - np.max(logits)', meaningVi: 'Dịch chuyển giá trị lớn nhất về 0 để tránh tràn số khi lũy thừa' },
      { token: 'np.exp(...)', meaningVi: 'Tính hàm mũ $e^x$ cho từng phần tử (luôn dương trong (0, 1])' },
      { token: 'exp_x / np.sum(exp_x)', meaningVi: 'Chuẩn hóa sao cho tổng các xác suất bằng đúng 1.0' },
    ],
    aiConnectionVi:
      'Softmax là tầng cuối cùng của mọi bộ phân loại đa lớp và là trung tâm của cơ chế **Self-Attention** trong Transformer (`softmax(QK^T / sqrt(d))`).',
    memoryTipVi:
      'Luôn nhớ câu thần chú: **Trừ max trước khi exp** (`exp(x - max) / sum`) để không bao giờ gặp `NaN`!',
    vocabTerms: [
      { en: 'Logits', vi: 'Điểm số thô chưa chuẩn hóa ở đầu ra mạng nơ-ron' },
      { en: 'Numerical Stability', vi: 'Tính ổn định số học (tránh tràn số/NaN)' },
    ],
  },
  {
    id: 'np-23',
    track: 'numpy',
    category: 'Ghép nối mảng',
    title: 'Ghép mảng theo dọc/ngang: vstack, hstack & concatenate',
    titleEn: 'Stacking Arrays: vstack, hstack & concatenate',
    difficulty: 'Trung bình',
    promptVi: 'Ghép 2 ma trận 2x2 theo chiều dọc bằng np.vstack, chiều ngang bằng np.hstack và kiểm tra np.concatenate với axis=0.',
    code: `import numpy as np
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])
v = np.vstack([a, b])
h = np.hstack([a, b])
print(v.shape, h.shape, np.concatenate([a, b], axis=0).shape)`,
    outputPreview: `(4, 2) (2, 4) (4, 2)`,
    conceptTitleVi: 'Chồng hàng (vstack / axis=0) vs Nối cột (hstack / axis=1)',
    conceptSummaryVi:
      '`np.vstack([a, b])` xếp chồng các mảng theo chiều dọc (tăng số hàng — giống `np.concatenate(..., axis=0)`). `np.hstack([a, b])` ghép nối ngang sang phải (tăng số cột — giống `axis=1`). Nhớ truyền các mảng vào trong 1 `list` hoặc `tuple`.',
    syntaxBreakdown: [
      { token: 'np.vstack([a, b])', meaningVi: 'Vertical stack: chồng dọc (2,2) + (2,2) -> (4,2)' },
      { token: 'np.hstack([a, b])', meaningVi: 'Horizontal stack: ghép ngang (2,2) + (2,2) -> (2,4)' },
      { token: 'np.concatenate([a, b], axis=0)', meaningVi: 'Hàm ghép tổng quát theo trục axis bất kỳ (axis=0 là ghép hàng)' },
    ],
    aiConnectionVi:
      'Dùng khi gom nhiều mini-batch dự đoán thành một mảng kết quả lớn (`axis=0`) hoặc nối nhiều nhóm đặc trưng khác nhau thành ma trận feature duy nhất (`axis=1`).',
    memoryTipVi:
      'Chữ **v** = vertical (dọc -> thêm hàng), chữ **h** = horizontal (ngang -> thêm cột). Đừng quên cặp ngoặc `[a, b]`!',
    vocabTerms: [
      { en: 'Vertical Stack', vi: 'Xếp chồng mảng theo chiều dọc (thêm hàng)' },
      { en: 'Concatenation', vi: 'Ghép nối nhiều mảng dọc theo một trục chỉ định' },
    ],
  },
  {
    id: 'np-24',
    track: 'numpy',
    category: 'Thống kê mảng',
    title: 'Đếm tần suất giá trị duy nhất với np.unique(return_counts=True)',
    titleEn: 'Unique Values & Frequency Counts',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng np.unique(..., return_counts=True) để lấy danh sách nhãn duy nhất và số lần xuất hiện của từng nhãn.',
    code: `import numpy as np
labels = np.array(["cat", "dog", "cat", "bird", "dog", "cat"])
vals, counts = np.unique(labels, return_counts=True)
print(vals, counts)`,
    outputPreview: `['bird' 'cat' 'dog'] [1 3 2]`,
    conceptTitleVi: 'Kiểm tra nhanh phân bố nhãn trực tiếp trên mảng NumPy',
    conceptSummaryVi:
      '`np.unique()` tìm toàn bộ phần tử không trùng lặp và tự động sắp xếp tăng dần. Khi bật thêm `return_counts=True`, hàm trả về một cặp tuple `(vals, counts)` cho biết chính xác mỗi giá trị xuất hiện bao nhiêu lần.',
    syntaxBreakdown: [
      { token: 'np.unique(labels, ...)', meaningVi: 'Trích xuất các giá trị duy nhất đã sắp xếp' },
      { token: 'return_counts=True', meaningVi: 'Trả kèm mảng đếm tần suất tương ứng với từng giá trị' },
      { token: 'vals, counts = ...', meaningVi: 'Giải nén tuple kết quả thành 2 biến riêng biệt' },
    ],
    aiConnectionVi:
      'Trước khi train mô hình phân loại với mảng nhãn `y_train`, hãy gọi `np.unique(y_train, return_counts=True)` để kiểm tra ngay có bị mất cân bằng lớp (Class Imbalance) hay không.',
    memoryTipVi:
      'Quên `return_counts=True` thì chỉ nhận về 1 mảng `vals`; bật lên mới giải nén được 2 biến `vals, counts`!',
    vocabTerms: [
      { en: 'Unique Values', vi: 'Các giá trị riêng biệt không trùng lặp' },
      { en: 'Class Distribution', vi: 'Phân bố số lượng mẫu giữa các lớp nhãn' },
    ],
  },
  {
    id: 'np-25',
    track: 'numpy',
    category: 'Xử lý dữ liệu thiếu',
    title: 'Phát hiện NaN bằng np.isnan() & tính trung bình bỏ qua NaN',
    titleEn: 'Handling NaN with isnan & nanmean',
    difficulty: 'Trung bình',
    promptVi: 'Đếm số giá trị bị thiếu bằng np.isnan(arr).sum() và tính trung bình an toàn bằng np.nanmean(arr).',
    code: `import numpy as np
arr = np.array([10.0, np.nan, 20.0, 30.0])
missing = np.isnan(arr).sum()
avg = np.nanmean(arr)
print(missing, avg)`,
    outputPreview: `1 20.0`,
    conceptTitleVi: 'Tránh bẫy NaN lây lan trong phép tính số học',
    conceptSummaryVi:
      'Trong chuẩn IEEE 754, `np.nan == np.nan` luôn trả về `False` và `np.mean(arr)` sẽ biến thành `nan` chỉ vì dính 1 ô thiếu! Bạn phải dùng `np.isnan(arr)` để kiểm tra và dùng họ hàm `nan*` (`nanmean`, `nansum`, `nanstd`) để tự động bỏ qua `NaN`.',
    syntaxBreakdown: [
      { token: 'np.nan', meaningVi: 'Giá trị đặc biệt đại diện cho số bị thiếu (Not a Number)' },
      { token: 'np.isnan(arr).sum()', meaningVi: 'Tạo mặt nạ vị trí NaN rồi đếm tổng số ô thiếu' },
      { token: 'np.nanmean(arr)', meaningVi: 'Tính trung bình của các phần tử hợp lệ (10 + 20 + 30) / 3 = 20.0' },
    ],
    aiConnectionVi:
      'Dữ liệu cảm biến IoT hoặc chuỗi thời gian tài chính rất hay lẫn `NaN`; kiểm tra `np.isnan(X).any()` giúp phát hiện lỗi dữ liệu trước khi loss của mạng nơ-ron biến thành `NaN`.',
    memoryTipVi:
      'Không bao giờ viết `arr == np.nan` (luôn sai!) — luôn dùng hàm `np.isnan(arr)`!',
    vocabTerms: [
      { en: 'NaN (Not a Number)', vi: 'Giá trị biểu thị dữ liệu số bị thiếu hoặc không xác định' },
      { en: 'NaN-aware Aggregation', vi: 'Hàm thống kê tự động bỏ qua giá trị thiếu' },
    ],
  },
  {
    id: 'np-26',
    track: 'numpy',
    category: 'Ngẫu nhiên & Xáo trộn',
    title: 'Xáo trộn chỉ số dữ liệu với rng.permutation & lấy mẫu rng.choice',
    titleEn: 'Shuffling & Sampling with NumPy Generator',
    difficulty: 'Trung bình',
    promptVi: 'Tạo bộ sinh số ngẫu nhiên default_rng(42), xáo trộn chỉ số 0..4 bằng rng.permutation và rút 2 phần tử không lặp bằng rng.choice.',
    code: `import numpy as np
rng = np.random.default_rng(42)
perm = rng.permutation(5)
sample = rng.choice([10, 20, 30, 40], size=2, replace=False)
print(perm, sample)`,
    outputPreview: `[4 2 3 1 0] [40 20]`,
    conceptTitleVi: 'Chuẩn NumPy hiện đại: Generator, Permutation & Sampling không hoàn lại',
    conceptSummaryVi:
      '`np.random.default_rng(seed)` là API sinh số ngẫu nhiên hiện đại, nhanh và an toàn hơn `np.random.seed()` cũ. `rng.permutation(n)` trả về mảng hoán vị ngẫu nhiên từ `0` đến `n-1`, còn `rng.choice(..., replace=False)` bốc ngẫu nhiên không trùng lặp.',
    syntaxBreakdown: [
      { token: 'np.random.default_rng(42)', meaningVi: 'Khởi tạo Generator với seed cố định để tái lập kết quả' },
      { token: 'rng.permutation(5)', meaningVi: 'Tạo thứ tự chỉ số xáo trộn ngẫu nhiên từ 0 đến 4' },
      { token: 'replace=False', meaningVi: 'Lấy mẫu không hoàn lại (mỗi phần tử chỉ được chọn tối đa 1 lần)' },
    ],
    aiConnectionVi:
      'Mỗi epoch huấn luyện mạng nơ-ron, DataLoader đều xáo trộn tập dữ liệu bằng `idx = rng.permutation(len(X))` rồi đồng bộ `X[idx], y[idx]` để mô hình không học vẹt thứ tự mẫu.',
    memoryTipVi:
      'Muốn lấy mẫu không bị lặp lại phần tử, nhớ đặt `replace=False` (mặc định là `True`)!',
    vocabTerms: [
      { en: 'Random Permutation', vi: 'Hoán vị xáo trộn thứ tự ngẫu nhiên' },
      { en: 'Sampling Without Replacement', vi: 'Lấy mẫu ngẫu nhiên không hoàn lại (không lặp)' },
    ],
  },
  {
    id: 'np-27',
    track: 'numpy',
    category: 'Biến đổi hình dạng',
    title: 'Thêm chiều Batch cho dữ liệu với np.expand_dims(x, axis=0)',
    titleEn: 'Adding a Batch Dimension with expand_dims',
    difficulty: 'Thực chiến AI',
    promptVi: 'Tạo ảnh xám 28x28 bằng np.zeros và thêm chiều Batch ở đầu bằng np.expand_dims(img, axis=0) để thành shape (1, 28, 28).',
    code: `import numpy as np
img = np.zeros((28, 28))
batch = np.expand_dims(img, axis=0)
print(img.shape, batch.shape)`,
    outputPreview: `(28, 28) (1, 28, 28)`,
    conceptTitleVi: 'Đóng gói 1 mẫu đơn lẻ thành Batch kích thước 1',
    conceptSummaryVi:
      'Hầu hết mô hình Deep Learning luôn yêu cầu đầu vào có chiều đầu tiên là `batch_size`, ví dụ `(B, H, W)` thay vì `(H, W)`. `np.expand_dims(img, axis=0)` chèn thêm một trục kích thước `1` vào vị trí `axis=0` mà không thay đổi dữ liệu bên trong.',
    syntaxBreakdown: [
      { token: 'np.zeros((28, 28))', meaningVi: 'Giả lập một ảnh xám 28x28 pixel' },
      { token: 'np.expand_dims(img, axis=0)', meaningVi: 'Chèn thêm 1 chiều mới ở vị trí đầu tiên (axis=0)' },
      { token: '(1, 28, 28)', meaningVi: 'Shape mới biểu thị 1 batch gồm đúng 1 ảnh 28x28' },
    ],
    aiConnectionVi:
      'Khi deploy mô hình ảnh lên production (inference 1 ảnh người dùng tải lên), bạn LUÔN phải thêm chiều batch bằng `expand_dims` (tương đương `unsqueeze(0)` trong PyTorch).',
    memoryTipVi:
      'Thao tác ngược lại để bỏ chiều kích thước 1 thừa là `np.squeeze(batch, axis=0)`!',
    vocabTerms: [
      { en: 'Batch Dimension', vi: 'Chiều biểu thị số lượng mẫu trong một lô xử lý' },
      { en: 'Inference', vi: 'Giai đoạn chạy mô hình đã huấn luyện để dự đoán thực tế' },
    ],
  },
  {
    id: 'np-28',
    track: 'numpy',
    category: 'Kiểm thử & Độ chính xác',
    title: 'So sánh số thực an toàn với np.allclose(a, b)',
    titleEn: 'Safe Floating-Point Comparison with allclose',
    difficulty: 'Trung bình',
    promptVi: 'So sánh hai mảng chứa 0.1 + 0.2 và 0.3 bằng np.array_equal và np.allclose để thấy sự khác biệt.',
    code: `import numpy as np
a = np.array([0.1 + 0.2, 1.0])
b = np.array([0.3, 1.0])
print(np.array_equal(a, b), np.allclose(a, b))`,
    outputPreview: `False True`,
    conceptTitleVi: 'Tại sao không bao giờ nên dùng == để so sánh số thực float?',
    conceptSummaryVi:
      'Do máy tính biểu diễn số thập phân theo hệ nhị phân, `0.1 + 0.2` thực tế bằng `0.30000000000000004`, khiến `==` và `np.array_equal` trả về `False`! `np.allclose(a, b)` kiểm tra xem hai mảng có gần bằng nhau trong ngưỡng sai số cực nhỏ (`rtol=1e-5, atol=1e-8`) hay không.',
    syntaxBreakdown: [
      { token: 'np.array_equal(a, b)', meaningVi: 'So sánh khớp tuyệt đối từng bit -> False vì sai số dấu phẩy động' },
      { token: 'np.allclose(a, b)', meaningVi: 'So sánh trong dung sai cho phép -> True (an toàn cho số thực)' },
    ],
    aiConnectionVi:
      'Khi viết unit test kiểm tra tầng mạng nơ-ron tự cài đặt (NumPy vs PyTorch) hoặc kiểm tra tổng xác suất Softmax có bằng 1.0 không, bạn luôn dùng `np.allclose()`.',
    memoryTipVi:
      'Với mảng `int` thì dùng `np.array_equal`, còn với mảng `float` luôn dùng `np.allclose`!',
    vocabTerms: [
      { en: 'Floating-Point Precision', vi: 'Sai số làm tròn của số thực dấu phẩy động' },
      { en: 'Tolerance (atol / rtol)', vi: 'Ngưỡng dung sai tuyệt đối / tương đối khi so sánh' },
    ],
  },
  {
    id: 'np-29',
    track: 'numpy',
    category: 'Đại số tuyến tính',
    title: 'Tính chuẩn Euclidean L2 & chuẩn hóa Vector đơn vị',
    titleEn: 'Euclidean L2 Norm & Unit Vector Normalization',
    difficulty: 'Trung bình',
    promptVi: 'Tính độ dài Euclidean (chuẩn L2) của vector [3.0, 4.0] bằng np.linalg.norm và chia vector cho chuẩn đó để chuẩn hóa về độ dài 1.',
    code: `import numpy as np
v = np.array([3.0, 4.0])
l2_norm = np.linalg.norm(v)
unit_v = v / l2_norm
print(l2_norm, unit_v)`,
    outputPreview: `5.0 [0.6 0.8]`,
    conceptTitleVi: 'Chuẩn L2 (np.linalg.norm) & L2 Normalization',
    conceptSummaryVi:
      'Chuẩn L2 của vector là căn bậc hai tổng bình phương các thành phần: $\\|v\\|_2 = \\sqrt{3^2 + 4^2} = 5$. Chia một vector cho chuẩn L2 của chính nó tạo ra **vector đơn vị (Unit Vector)** giữ nguyên hướng nhưng có độ dài bằng đúng `1.0`.',
    syntaxBreakdown: [
      { token: 'np.linalg.norm(v)', meaningVi: 'Tính độ dài hình học (chuẩn Euclidean L2) của vector' },
      { token: 'v / l2_norm', meaningVi: 'Chuẩn hóa L2 đưa vector về độ dài 1 (giữ nguyên hướng)' },
    ],
    aiConnectionVi:
      'Sau khi chuẩn hóa L2 cho toàn bộ embedding trong hệ thống RAG, phép tính Cosine Similarity rút gọn chỉ còn đúng phép nhân tích vô hướng `a @ b` siêu nhanh!',
    memoryTipVi:
      'Tam giác vuông kinh điển 3–4–5 giúp bạn kiểm tra nhẩm kết quả `np.linalg.norm([3, 4]) == 5.0` ngay lập tức.',
    vocabTerms: [
      { en: 'L2 Norm (Euclidean Norm)', vi: 'Chuẩn bậc 2 / Độ dài hình học của vector' },
      { en: 'Unit Vector', vi: 'Vector đơn vị có độ dài bằng 1' },
    ],
  },
  {
    id: 'np-30',
    track: 'numpy',
    category: 'Toán học Deep Learning',
    title: 'Dự đoán nhãn cho cả Batch với np.argmax(logits, axis=1)',
    titleEn: 'Batch Multi-Class Predictions with argmax',
    difficulty: 'Thực chiến AI',
    promptVi: 'Từ ma trận logits kích thước (2, 3) đại diện cho 2 mẫu và 3 lớp, dùng np.argmax(..., axis=1) để lấy lớp dự đoán của từng mẫu.',
    code: `import numpy as np
logits = np.array([[0.2, 2.5, 0.1], [1.8, 0.4, 0.9]])
preds = np.argmax(logits, axis=1)
print(preds)`,
    outputPreview: `[1 0]`,
    conceptTitleVi: 'Chuyển ma trận điểm số (Batch, NumClasses) thành nhãn dự đoán',
    conceptSummaryVi:
      'Mỗi hàng của `logits` là một mẫu dữ liệu, mỗi cột là điểm số ứng với một lớp (class 0, 1, 2). Truyền `axis=1` bảo NumPy tìm **vị trí cột có giá trị lớn nhất trên từng hàng**, trả về vector 1 chiều chứa lớp dự đoán cho cả batch.',
    syntaxBreakdown: [
      { token: 'logits', meaningVi: 'Ma trận shape (2, 3): 2 mẫu dữ liệu, mỗi mẫu có điểm của 3 lớp' },
      { token: 'np.argmax(logits, axis=1)', meaningVi: 'Quét ngang từng hàng (axis=1) lấy chỉ số cột đạt giá trị lớn nhất' },
      { token: '[1 0]', meaningVi: 'Mẫu 0 dự đoán lớp 1 (2.5), mẫu 1 dự đoán lớp 0 (1.8)' },
    ],
    aiConnectionVi:
      'Bước cuối cùng trong mọi vòng đánh giá mô hình phân loại đa lớp (ImageNet, phân loại văn bản, dự đoán token tiếp theo của LLM ở chế độ Greedy Decoding).',
    memoryTipVi:
      'Nếu quên `axis=1`, `np.argmax(logits)` sẽ duỗi phẳng cả ma trận và trả về chỉ 1 con số duy nhất!',
    vocabTerms: [
      { en: 'Multi-class Classification', vi: 'Bài toán phân loại từ 3 lớp trở lên' },
      { en: 'Argmax along Axis 1', vi: 'Tìm chỉ số giá trị lớn nhất theo từng hàng' },
    ],
  },

  // =========================================================================
  // EXTRA PANDAS DRILLS (20 drills: pd-drill-11 -> pd-drill-30)
  // =========================================================================
  {
    id: 'pd-drill-11',
    track: 'pandas',
    category: 'Pandas Series',
    title: 'Đếm tỷ lệ phần trăm với value_counts(normalize=True)',
    titleEn: 'Percentage Distribution with value_counts',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo Series gồm các hệ Pokemon và tính tỷ lệ phần trăm phân bố bằng .value_counts(normalize=True) * 100.',
    code: `import pandas as pd
s = pd.Series(["Fire", "Water", "Fire", "Grass", "Fire"])
pct = s.value_counts(normalize=True) * 100
print(pct.round(1))`,
    outputPreview: `Fire     60.0
Water    20.0
Grass    20.0
Name: proportion, dtype: float64`,
    conceptTitleVi: 'Xem phân bố phần trăm của cột phân loại trong 1 dòng lệnh',
    conceptSummaryVi:
      'Mặc định `.value_counts()` đếm số lần xuất hiện tuyệt đối. Khi thêm `normalize=True`, Pandas tự động chia cho tổng số dòng để ra tỷ lệ từ `0.0` đến `1.0` (nhân 100 để ra phần trăm) và sắp xếp sẵn từ cao xuống thấp.',
    syntaxBreakdown: [
      { token: '.value_counts(normalize=True)', meaningVi: 'Đếm tần suất tương đối (tỷ lệ phần trên tổng số phần tử)' },
      { token: '* 100', meaningVi: 'Quy đổi tỷ lệ 0..1 sang đơn vị phần trăm (%)' },
      { token: '.round(1)', meaningVi: 'Làm tròn 1 chữ số thập phân cho báo cáo gọn đẹp' },
    ],
    aiConnectionVi:
      'Luôn chạy `y.value_counts(normalize=True)` đầu tiên trong bài toán phân loại — nếu thấy 98% lớp 0 và 2% lớp 1 thì biết ngay cần dùng `F1-score` thay vì `Accuracy`!',
    memoryTipVi:
      'Muốn đếm luôn cả các ô bị trống `NaN`, chỉ cần thêm tham số `dropna=False`!',
    vocabTerms: [
      { en: 'Relative Frequency', vi: 'Tần suất tương đối (tỷ lệ phần trăm)' },
      { en: 'Normalized Counts', vi: 'Số đếm đã chuẩn hóa về tổng bằng 1' },
    ],
  },
  {
    id: 'pd-drill-12',
    track: 'pandas',
    category: 'Biến đổi dữ liệu',
    title: 'Ánh xạ mã danh mục sang nhãn đọc hiểu bằng Series.map()',
    titleEn: 'Mapping Category Codes with Series.map',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng Series.map(mapping) để đổi các mã số 0, 1, 2 thành nhãn chữ "Low", "Medium", "High".',
    code: `import pandas as pd
codes = pd.Series([0, 1, 1, 2, 0])
mapping = {0: "Low", 1: "Medium", 2: "High"}
labels = codes.map(mapping)
print(labels.tolist())`,
    outputPreview: `['Low', 'Medium', 'Medium', 'High', 'Low']`,
    conceptTitleVi: 'Chuyển đổi nhanh giữa mã số và nhãn chữ với .map()',
    conceptSummaryVi:
      '`Series.map(dict)` thay thế từng giá trị trong Series bằng giá trị tương ứng trong từ điển `mapping`. Nếu một giá trị không có trong từ điển, `.map()` sẽ biến nó thành `NaN` — rất tiện để phát hiện mã lạ ngoài danh mục.',
    syntaxBreakdown: [
      { token: 'mapping = {0: "Low", ...}', meaningVi: 'Từ điển quy định quy tắc ánh xạ từ giá trị cũ sang mới' },
      { token: 'codes.map(mapping)', meaningVi: 'Ánh xạ toàn bộ cột theo từ điển nhanh hơn vòng lặp nhiều lần' },
      { token: '.tolist()', meaningVi: 'Chuyển Series kết quả về Python list để xem gọn trên 1 dòng' },
    ],
    aiConnectionVi:
      'Cực kỳ phổ biến khi mã hóa nhãn nhị phân `{"No": 0, "Yes": 1}` trước khi đưa vào mô hình, hoặc giải mã ngược `id2label` từ kết quả dự đoán của mô hình AI.',
    memoryTipVi:
      '`.map()` dùng khi muốn thay thế toàn bộ giá trị theo từ điển; nếu muốn giữ nguyên giá trị không khớp thay vì biến thành `NaN`, hãy dùng `.replace()`!',
    vocabTerms: [
      { en: 'Value Mapping', vi: 'Ánh xạ chuyển đổi giá trị theo bảng tra cứu' },
      { en: 'Label Encoding', vi: 'Mã hóa nhãn văn bản sang số nguyên' },
    ],
  },
  {
    id: 'pd-drill-13',
    track: 'pandas',
    category: 'Pandas DataFrame',
    title: 'Tạo DataFrame từ list of dicts & thêm cột sạch với .assign()',
    titleEn: 'DataFrame from Records & Chaining with .assign',
    difficulty: 'Trung bình',
    promptVi: 'Tạo DataFrame từ danh sách dictionary rồi nối chuỗi .assign() thêm cột Passed kiểm tra Score >= 85.',
    code: `import pandas as pd
rows = [{"Name": "An", "Score": 80}, {"Name": "Binh", "Score": 92}]
df = pd.DataFrame(rows).assign(Passed=lambda d: d["Score"] >= 85)
print(df)`,
    outputPreview: `   Name  Score  Passed
0    An     80   False
1  Binh     92    True`,
    conceptTitleVi: 'Phong cách Pandas hiện đại: List of Dicts + Method Chaining .assign()',
    conceptSummaryVi:
      'Dữ liệu API JSON thực tế thường có dạng danh sách bản ghi (`list[dict]`) — `pd.DataFrame(rows)` đọc trực tiếp định dạng này. Phương thức `.assign(TenCot=lambda d: ...)` trả về một DataFrame mới có thêm cột mà **không sửa đổi bảng gốc**, rất lý tưởng để viết pipeline nối chuỗi.',
    syntaxBreakdown: [
      { token: 'pd.DataFrame(rows)', meaningVi: 'Mỗi dictionary trong list tự động trở thành 1 dòng của bảng' },
      { token: '.assign(Passed=...)', meaningVi: 'Tạo cột mới tên Passed và trả về bản sao DataFrame mới' },
      { token: 'lambda d: d["Score"] >= 85', meaningVi: 'Tham chiếu tới chính DataFrame hiện tại trong chuỗi pipeline' },
    ],
    aiConnectionVi:
      'Khi đọc log JSON từ API LLM hay tạo pipeline Feature Engineering sạch sẽ không side-effect, phong cách `.assign()` giúp code dễ đọc và dễ bảo trì hơn hẳn.',
    memoryTipVi:
      'Dùng `lambda d:` bên trong `.assign()` để bạn có thể nối nhiều bước `.filter().assign().sort_values()` liền mạch mà không cần biến tạm!',
    vocabTerms: [
      { en: 'Records Format (List of Dicts)', vi: 'Định dạng danh sách bản ghi từ JSON/API' },
      { en: 'Method Chaining', vi: 'Nối chuỗi các phép biến đổi liên tiếp không sửa biến gốc' },
    ],
  },
  {
    id: 'pd-drill-14',
    track: 'pandas',
    category: 'Importing & EDA',
    title: 'Tối ưu đọc CSV với usecols, index_col & tóm tắt df.describe()',
    titleEn: 'Selective read_csv & Statistical Summary',
    difficulty: 'Cơ bản',
    promptVi: 'Chỉ đọc 3 cột Name, Height, Weight từ "pokemon.csv", đặt Name làm index rồi in bảng thống kê df.describe().',
    code: `import pandas as pd
df = pd.read_csv(
    "pokemon.csv", usecols=["Name", "Height", "Weight"], index_col="Name"
)
print(df.describe().round(2))`,
    outputPreview: `# Bảng thống kê count, mean, std, min, 25%, 50%, 75%, max của Height & Weight`,
    conceptTitleVi: 'Chỉ nạp đúng cột cần dùng & đọc nhanh toàn cảnh phân phối số',
    conceptSummaryVi:
      'Với file CSV nặng hàng trăm cột, truyền `usecols=[...]` giúp giảm mạnh RAM và thời gian đọc. `index_col="Name"` biến cột tên thành nhãn dòng để tra cứu `.loc["Pikachu"]` tức thì. `df.describe()` tự động tính 8 chỉ số thống kê cốt lõi cho mọi cột số.',
    syntaxBreakdown: [
      { token: 'usecols=["Name", ...]', meaningVi: 'Chỉ đọc đúng các cột liệt kê, bỏ qua toàn bộ cột thừa' },
      { token: 'index_col="Name"', meaningVi: 'Đặt cột Name làm chỉ mục hàng (Index) ngay khi đọc file' },
      { token: 'df.describe()', meaningVi: 'Thống kê nhanh số lượng, trung bình, độ lệch chuẩn, min/max và tứ phân vị' },
    ],
    aiConnectionVi:
      'Nhìn vào dòng `min`, `50%` và `max` của `df.describe()` giúp bạn phát hiện ngay lỗi dữ liệu vô lý (ví dụ tuổi âm `-5` hay cân nặng `99999`) chỉ trong 2 giây.',
    memoryTipVi:
      'Muốn `describe()` thống kê cả các cột chữ (chuỗi/danh mục), hãy gọi `df.describe(include="all")`!',
    vocabTerms: [
      { en: 'Descriptive Statistics', vi: 'Thống kê mô tả tổng quan phân phối dữ liệu' },
      { en: 'Selective Column Loading', vi: 'Nạp có chọn lọc chỉ các cột cần thiết' },
    ],
  },
  {
    id: 'pd-drill-15',
    track: 'pandas',
    category: 'Selection & Updating',
    title: 'Cập nhật ô theo điều kiện an toàn bằng df.loc[cond, "col"] = val',
    titleEn: 'Safe Conditional Update with .loc',
    difficulty: 'Trung bình',
    promptVi: 'Dùng df.loc[df["Score"] < 50, "Score"] = 50 để nâng mọi điểm dưới 50 lên thành 50 mà không dính cảnh báo.',
    code: `import pandas as pd
df = pd.DataFrame({"Name": ["An", "Binh"], "Score": [45, 82]})
df.loc[df["Score"] < 50, "Score"] = 50
print(df)`,
    outputPreview: `   Name  Score
0    An     50
1  Binh     82`,
    conceptTitleVi: 'Xóa sổ lỗi SettingWithCopyWarning với quy tắc 1 lần truy xuất .loc',
    conceptSummaryVi:
      'Nếu bạn viết gán 2 bước kiểu `df[df["Score"] < 50]["Score"] = 50` (Chained Indexing), Pandas 2.x/3.x sẽ cảnh báo `SettingWithCopyWarning` hoặc thậm chí **không cập nhật vào bảng gốc**! Luôn gộp điều kiện hàng và tên cột vào duy nhất một lệnh `.loc[điều_kiện_hàng, "tên_cột"] = giá_trị`.',
    syntaxBreakdown: [
      { token: 'df["Score"] < 50', meaningVi: 'Mặt nạ Boolean xác định các hàng cần chỉnh sửa' },
      { token: ', "Score"', meaningVi: 'Tên cột đích muốn ghi đè giá trị' },
      { token: 'df.loc[..., ...] = 50', meaningVi: 'Ghi trực tiếp và an toàn vào đúng vùng nhớ của DataFrame gốc' },
    ],
    aiConnectionVi:
      'Rất hay dùng để gán lại nhãn lỗi, cắt trần giá trị ngoại lai theo điều kiện hoặc tạo cột phân khúc khách hàng theo từng nhóm ngưỡng.',
    memoryTipVi:
      'Quy tắc bất di bất dịch trong Pandas: **Đọc dữ liệu có thể viết tắt, nhưng GÁN dữ liệu theo điều kiện luôn phải dùng `df.loc[hàng, cột] = ...`**!',
    vocabTerms: [
      { en: 'Chained Indexing', vi: 'Truy xuất nối tiếp [][] gây lỗi khi gán dữ liệu' },
      { en: 'Conditional Assignment', vi: 'Gán giá trị có chọn lọc theo điều kiện' },
    ],
  },
  {
    id: 'pd-drill-16',
    track: 'pandas',
    category: 'Selection',
    title: 'Cắt lát chỉ số âm từ cuối bảng với df.iloc[-5:, :2]',
    titleEn: 'Negative Row Slicing with .iloc',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng df.iloc[-5:, :2] để lấy 5 hàng cuối cùng và 2 cột đầu tiên của DataFrame.',
    code: `import pandas as pd
df = pd.DataFrame({"A": range(10), "B": range(10, 20), "C": range(20, 30)})
last_five = df.iloc[-5:, :2]
print(last_five.shape)`,
    outputPreview: `(5, 2)`,
    conceptTitleVi: 'Slicing chỉ số âm trong .iloc — Lấy phần đuôi bảng cực gọn',
    conceptSummaryVi:
      '`.iloc` tuân theo đúng quy tắc chỉ số âm của Python & NumPy: `-5:` nghĩa là bắt đầu từ dòng thứ 5 đếm ngược từ dưới lên cho đến hết bảng, còn `:2` lấy 2 cột đầu tiên (vị trí 0 và 1).',
    syntaxBreakdown: [
      { token: 'df.iloc[...]', meaningVi: 'Truy xuất theo vị trí số nguyên (không phụ thuộc tên nhãn Index)' },
      { token: '-5:', meaningVi: 'Lấy trọn 5 hàng cuối cùng của bảng' },
      { token: ':2', meaningVi: 'Lấy 2 cột đầu tiên (chỉ số 0 và 1, không bao gồm 2)' },
    ],
    aiConnectionVi:
      'Với dữ liệu chuỗi thời gian (Time Series), bạn không được xáo trộn ngẫu nhiên mà phải cắt lát phần cuối làm tập Test: `test_df = df.iloc[-30:]` (30 ngày gần nhất)!',
    memoryTipVi:
      'Nhớ sự khác biệt kinh điển: `.iloc[0:5]` lấy 5 dòng (không gồm 5), còn `.loc[0:5]` lấy **6 dòng** (bao gồm cả nhãn 5)!',
    vocabTerms: [
      { en: 'Negative Indexing', vi: 'Đánh chỉ số âm tính ngược từ cuối dãy' },
      { en: 'Temporal Split', vi: 'Chia tập Train/Test theo trình tự thời gian' },
    ],
  },
  {
    id: 'pd-drill-17',
    track: 'pandas',
    category: 'Filtering',
    title: 'Lọc giá trị trong khoảng gọn sạch với .between(18, 30)',
    titleEn: 'Range Filtering with .between()',
    difficulty: 'Cơ bản',
    promptVi: 'Lọc các người dùng có độ tuổi nằm trong đoạn [18, 30] bằng df[df["Age"].between(18, 30)].',
    code: `import pandas as pd
df = pd.DataFrame({"User": ["An", "Binh", "Chi"], "Age": [16, 24, 30]})
young = df[df["Age"].between(18, 30)]
print(young["User"].tolist())`,
    outputPreview: `['Binh', 'Chi']`,
    conceptTitleVi: 'Thay biểu thức & rườm rà bằng .between(low, high)',
    conceptSummaryVi:
      'Thay vì viết dài dòng `(df["Age"] >= 18) & (df["Age"] <= 30)`, phương thức `.between(18, 30)` diễn đạt ý định rõ ràng, ít sai sót ngoặc tròn hơn và mặc định lấy **cả hai đầu mút** (`inclusive="both"`).',
    syntaxBreakdown: [
      { token: 'df["Age"].between(18, 30)', meaningVi: 'Trả về True nếu 18 <= Age <= 30 (lấy cả 18 và 30)' },
      { token: 'df[...]', meaningVi: 'Áp dụng mặt nạ lọc lên toàn bộ DataFrame' },
    ],
    aiConnectionVi:
      'Rất hữu ích khi lọc dữ liệu theo khoảng ngày (`df["Date"].between("2025-01-01", "2025-03-31")`) hoặc lọc bỏ giá trị ngoài vùng hợp lệ trước khi huấn luyện mô hình.',
    memoryTipVi:
      'Nếu không muốn lấy 2 đầu mút, truyền thêm `inclusive="neither"` vào trong `.between()`!',
    vocabTerms: [
      { en: 'Range Filter', vi: 'Bộ lọc giữ các giá trị nằm trong một khoảng xác định' },
      { en: 'Inclusive Bounds', vi: 'Bao gồm cả hai giá trị biên đầu và cuối' },
    ],
  },
  {
    id: 'pd-drill-18',
    track: 'pandas',
    category: 'Filtering',
    title: 'Lọc HOẶC với | và lọc phủ định loại trừ ~df["Col"].isin(...)',
    titleEn: 'OR Operator (|) & Negated Exclusion (~isin)',
    difficulty: 'Trung bình',
    promptVi: 'Lọc các dòng có Type là Fire HOẶC HP >= 90 bằng |, và lọc loại trừ nhóm Bug/Ice bằng dấu phủ định ~ trước .isin().',
    code: `import pandas as pd
df = pd.DataFrame({"Type": ["Fire", "Water", "Bug", "Ice"], "HP": [80, 45, 50, 95]})
strong = df[(df["Type"] == "Fire") | (df["HP"] >= 90)]
clean = df[~df["Type"].isin(["Bug", "Ice"])]
print(len(strong), len(clean))`,
    outputPreview: `2 2`,
    conceptTitleVi: 'Toán tử HOẶC (|) và phép loại trừ nhanh (~isin)',
    conceptSummaryVi:
      'Dấu gạch đứng `|` biểu thị phép **HOẶC** giữa hai điều kiện (nhớ bọc mỗi vế trong ngoặc tròn). Dấu ngã `~` đứng ngay trước mặt nạ Boolean sẽ đảo ngược mọi `True <-> False`, biến `.isin([...])` thành **"không nằm trong danh sách"**.',
    syntaxBreakdown: [
      { token: '(c1) | (c2)', meaningVi: 'Giữ dòng thỏa điều kiện 1 HOẶC điều kiện 2' },
      { token: '~df["Type"].isin([...])', meaningVi: 'Dấu ~ phủ định: loại bỏ toàn bộ dòng thuộc Bug hoặc Ice' },
    ],
    aiConnectionVi:
      'Trong bước tiền xử lý dữ liệu sản xuất, `~df["Status"].isin(["cancelled", "test"])` là cách chuẩn để loại bỏ đơn hàng hủy và tài khoản test khỏi tập huấn luyện.',
    memoryTipVi:
      'Đọc dấu `~` là chữ **"NOT"** — viết `~df["Col"].isin(...)` gọn và nhanh hơn nhiều so với nhiều điều kiện `!=` nối bằng `&`!',
    vocabTerms: [
      { en: 'Bitwise OR / NOT', vi: 'Toán tử HOẶC (|) và PHỦ ĐỊNH (~) trên Series Boolean' },
      { en: 'Exclusion Filter', vi: 'Bộ lọc loại trừ các danh mục không mong muốn' },
    ],
  },
  {
    id: 'pd-drill-19',
    track: 'pandas',
    category: 'Filtering nâng cao',
    title: 'Lọc bảng siêu gọn kiểu SQL với df.query()',
    titleEn: 'Readable Filtering with df.query()',
    difficulty: 'Trung bình',
    promptVi: 'Dùng df.query("Height >= 1.5 and Weight <= 80") để lọc các dòng thỏa đồng thời 2 điều kiện mà không cần lặp lại tên df.',
    code: `import pandas as pd
df = pd.DataFrame({"Name": ["A", "B", "C"], "Height": [1.7, 1.4, 1.8], "Weight": [65, 55, 95]})
res = df.query("Height >= 1.5 and Weight <= 80")
print(res["Name"].tolist())`,
    outputPreview: `['A']`,
    conceptTitleVi: 'Viết điều kiện lọc tự nhiên như câu tiếng Anh với df.query()',
    conceptSummaryVi:
      'Bên trong chuỗi của `df.query(...)`, bạn gọi thẳng tên cột mà không cần gõ `df["..."]` lặp đi lặp lại, và được phép dùng chữ `and`, `or`, `not` tự nhiên như SQL/Python! Với bảng lớn, `.query()` còn chạy nhanh và tiết kiệm bộ nhớ hơn.',
    syntaxBreakdown: [
      { token: 'df.query("...")', meaningVi: 'Đánh giá biểu thức điều kiện dạng chuỗi trực tiếp trên tên cột' },
      { token: 'Height >= 1.5 and Weight <= 80', meaningVi: 'Dùng trực tiếp từ khóa and/or, không cần ngoặc tròn rườm rà' },
    ],
    aiConnectionVi:
      'Cực kỳ được ưa chuộng trong các chuỗi pipeline phân tích dữ liệu (chaining) vì bạn có thể lọc ngay sau `groupby`/`assign` mà không cần lưu biến trung gian.',
    memoryTipVi:
      'Muốn nhúng một biến Python bên ngoài vào `df.query()`, chỉ cần thêm dấu `@` trước tên biến: `df.query("Weight <= @max_w")`!',
    vocabTerms: [
      { en: 'Query Expression', vi: 'Biểu thức truy vấn lọc dữ liệu dạng chuỗi' },
      { en: 'External Variable (@var)', vi: 'Tham chiếu biến Python bên ngoài trong df.query' },
    ],
  },
  {
    id: 'pd-drill-20',
    track: 'pandas',
    category: 'Xử lý chuỗi (.str)',
    title: 'Chuỗi làm sạch văn bản hàng loạt: .str.strip().str.lower().str.split()',
    titleEn: 'Vectorized String Cleaning Pipeline',
    difficulty: 'Trung bình',
    promptVi: 'Dùng bộ truy cập .str nối đuôi để cắt khoảng trắng, chuyển chữ thường và tách từ cho toàn bộ cột Name.',
    code: `import pandas as pd
df = pd.DataFrame({"Name": ["  Pikachu Electric ", "  Charizard Fire "]})
tokens = df["Name"].str.strip().str.lower().str.split()
print(tokens.tolist())`,
    outputPreview: `[['pikachu', 'electric'], ['charizard', 'fire']]`,
    conceptTitleVi: 'Nối chuỗi .str để chuẩn hóa cả triệu dòng văn bản',
    conceptSummaryVi:
      'Mỗi khi gọi một hàm trong bộ `.str` (như `.str.strip()`), kết quả trả về vẫn là một **Pandas Series**, vì vậy muốn gọi tiếp hàm chuỗi tiếp theo bạn phải viết lại `.str` ở mỗi mắt xích: `.str.strip().str.lower().str.split()`.',
    syntaxBreakdown: [
      { token: '.str.strip()', meaningVi: 'Xóa khoảng trắng thừa hai đầu của từng chuỗi trong cột' },
      { token: '.str.lower()', meaningVi: 'Đưa toàn bộ ký tự về chữ thường để chuẩn hóa' },
      { token: '.str.split()', meaningVi: 'Tách mỗi chuỗi thành danh sách các từ (tokens)' },
    ],
    aiConnectionVi:
      'Bước tiền xử lý kinh điển cho dữ liệu NLP (đánh giá khách hàng, tin nhắn hỗ trợ, tiêu đề sản phẩm) trước khi đếm từ TF-IDF hoặc đưa vào Tokenizer.',
    memoryTipVi:
      'Lỗi hay gặp nhất: quên gõ lại `.str` ở bước thứ 2 (`.str.strip().lower()` sẽ báo `AttributeError`)!',
    vocabTerms: [
      { en: 'Tokenization', vi: 'Tách văn bản thành danh sách các từ/đơn vị nhỏ' },
      { en: 'Vectorized String Ops', vi: 'Xử lý chuỗi đồng loạt trên toàn bộ cột' },
    ],
  },
  {
    id: 'pd-drill-21',
    track: 'pandas',
    category: 'Sắp xếp dữ liệu',
    title: 'Sắp xếp theo nhiều cột với hướng tăng/giảm riêng biệt',
    titleEn: 'Multi-Column Sorting with Mixed Directions',
    difficulty: 'Cơ bản',
    promptVi: 'Sắp xếp DataFrame tăng dần theo Type1 và giảm dần theo Weight bằng df.sort_values(..., ascending=[True, False]).',
    code: `import pandas as pd
df = pd.DataFrame({"Type1": ["Water", "Fire", "Fire"], "Weight": [85, 19, 90]})
sorted_df = df.sort_values(["Type1", "Weight"], ascending=[True, False])
print(sorted_df)`,
    outputPreview: `   Type1  Weight
2   Fire      90
1   Fire      19
0  Water      85`,
    conceptTitleVi: 'Sắp xếp đa tầng: cột chính tăng dần, cột phụ giảm dần',
    conceptSummaryVi:
      'Khi truyền danh sách tên cột vào `sort_values(["Col1", "Col2"])`, Pandas ưu tiên xếp theo `Col1` trước; các dòng có cùng `Col1` sẽ được xếp tiếp theo `Col2`. Truyền danh sách Boolean vào `ascending=[True, False]` để điều khiển hướng riêng cho từng cột.',
    syntaxBreakdown: [
      { token: '["Type1", "Weight"]', meaningVi: 'Xếp theo Type1 trước, nếu trùng nhau thì xếp theo Weight' },
      { token: 'ascending=[True, False]', meaningVi: 'Type1 tăng dần (A->Z), Weight giảm dần (nặng lên đầu)' },
    ],
    aiConnectionVi:
      'Rất quan trọng khi sắp xếp bảng điểm xếp hạng gợi ý theo `(user_id tăng dần, predicted_score giảm dần)` để lấy Top-K sản phẩm cho từng người dùng.',
    memoryTipVi:
      'Độ dài danh sách `ascending=[...]` phải khớp đúng bằng số cột bạn truyền vào `sort_values([...])`!',
    vocabTerms: [
      { en: 'Multi-key Sorting', vi: 'Sắp xếp bảng theo nhiều cột ưu tiên liên tiếp' },
      { en: 'Tie-breaker Column', vi: 'Cột phụ dùng để phân định thứ tự khi cột chính bằng nhau' },
    ],
  },
  {
    id: 'pd-drill-22',
    track: 'pandas',
    category: 'Sắp xếp dữ liệu',
    title: 'Lấy nhanh Top lớn nhất/nhỏ nhất bằng nlargest() & nsmallest()',
    titleEn: 'Fast Top-N Selection: nlargest & nsmallest',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng df.nlargest(5, "Weight") lấy 5 dòng nặng nhất và df.nsmallest(3, "Height") lấy 3 dòng thấp nhất.',
    code: `import pandas as pd
df = pd.DataFrame({"Weight": [90, 12, 45, 210, 60, 150], "Height": [1.7, 0.4, 1.1, 2.2, 1.3, 1.9]})
heavy5 = df.nlargest(5, "Weight")
short3 = df.nsmallest(3, "Height")
print(heavy5["Weight"].tolist(), short3["Height"].tolist())`,
    outputPreview: `[210, 150, 90, 60, 45] [0.4, 1.1, 1.3]`,
    conceptTitleVi: 'Nhanh và gọn hơn hẳn sort_values().head(n)',
    conceptSummaryVi:
      'Thay vì sắp xếp toàn bộ bảng hàng triệu dòng rồi mới cắt `.head(5)`, `df.nlargest(5, "Weight")` và `df.nsmallest(3, "Height")` chỉ chọn lọc đúng Top-N dòng cần thiết nên chạy nhanh hơn đáng kể và đọc code rất trực quan.',
    syntaxBreakdown: [
      { token: 'df.nlargest(5, "Weight")', meaningVi: 'Lấy 5 dòng có giá trị cột Weight cao nhất' },
      { token: 'df.nsmallest(3, "Height")', meaningVi: 'Lấy 3 dòng có giá trị cột Height thấp nhất' },
    ],
    aiConnectionVi:
      'Dùng trong bước phân tích lỗi (Error Analysis): gọi `df.nlargest(10, "abs_error")` để soi ngay 10 mẫu mà mô hình AI dự đoán sai nặng nhất!',
    memoryTipVi:
      'Nhớ thứ tự tham số: **số lượng N đứng trước, tên cột đứng sau** — `nlargest(5, "Weight")`!',
    vocabTerms: [
      { en: 'Error Analysis', vi: 'Phân tích các mẫu mô hình dự đoán sai nặng nhất' },
      { en: 'Top-N Selection', vi: 'Chọn nhanh N phần tử lớn nhất hoặc nhỏ nhất' },
    ],
  },
  {
    id: 'pd-drill-23',
    track: 'pandas',
    category: 'Aggregation & GroupBy',
    title: 'Gom nhóm đa khóa: groupby(["Type1", "Legendary"])["Weight"].mean()',
    titleEn: 'Multi-Key GroupBy Aggregation',
    difficulty: 'Trung bình',
    promptVi: 'Gom nhóm đồng thời theo 2 cột Type1 và Legendary rồi tính cân nặng trung bình của từng tổ hợp.',
    code: `avg_weight = df.groupby(["Type1", "Legendary"])["Weight"].mean()
print(avg_weight)`,
    outputPreview: `# Bảng trung bình Weight cho từng cặp (Type1, Legendary=False/True)`,
    conceptTitleVi: 'Phân tích chéo nhiều chiều với Multi-Key GroupBy',
    conceptSummaryVi:
      'Truyền một danh sách 2 cột vào `df.groupby(["Type1", "Legendary"])` sẽ tạo nhóm theo từng **cặp tổ hợp** duy nhất (ví dụ Fire thường vs Fire huyền thoại), sau đó `["Weight"].mean()` chỉ tính trung bình trên đúng cột Weight giúp tối ưu tốc độ.',
    syntaxBreakdown: [
      { token: 'groupby(["Type1", "Legendary"])', meaningVi: 'Gom nhóm theo từng cặp giá trị kết hợp của 2 cột' },
      { token: '["Weight"]', meaningVi: 'Chọn riêng cột cần tổng hợp trước khi gọi hàm mean' },
      { token: '.mean()', meaningVi: 'Tính trung bình cộng cho mỗi nhóm tổ hợp' },
    ],
    aiConnectionVi:
      'Dùng để kiểm tra công bằng mô hình (Model Fairness / Slice Evaluation): so sánh độ chính xác theo từng phân khúc `(nhóm_tuổi, giới_tính)` hoặc `(khu_vực, thiết_bị)`.',
    memoryTipVi:
      'Muốn biến kết quả MultiIndex trở lại thành bảng phẳng có cột bình thường, chỉ cần nối thêm `.reset_index()` ở cuối!',
    vocabTerms: [
      { en: 'MultiIndex', vi: 'Chỉ mục nhiều cấp sinh ra khi groupby theo nhiều cột' },
      { en: 'Slice Evaluation', vi: 'Đánh giá hiệu năng mô hình trên từng lát cắt phân khúc' },
    ],
  },
  {
    id: 'pd-drill-24',
    track: 'pandas',
    category: 'Aggregation & GroupBy',
    title: 'Tạo bảng tổng hợp Pivot Table giống Excel bằng pd.pivot_table()',
    titleEn: 'Cross-Tabulation with pd.pivot_table',
    difficulty: 'Trung bình',
    promptVi: 'Dùng pd.pivot_table() tính trung bình cột Weight theo từng hàng Type1 và từng cột Legendary.',
    code: `table = pd.pivot_table(
    df, values="Weight", index="Type1", columns="Legendary", aggfunc="mean"
)
print(table.round(1))`,
    outputPreview: `# Ma trận chéo: hàng là Type1, cột là False/True, ô là trung bình Weight`,
    conceptTitleVi: 'Biến dữ liệu dài thành bảng báo cáo ma trận 2 chiều cực dễ nhìn',
    conceptSummaryVi:
      '`pd.pivot_table()` tương đương hoàn toàn với **Pivot Table trong Excel**: bạn chỉ định cột nào làm hàng (`index`), cột nào làm cột (`columns`), ô chứa số liệu gì (`values`) và gom bằng hàm gì (`aggfunc="mean"` / `"sum"` / `"count"`).',
    syntaxBreakdown: [
      { token: 'values="Weight"', meaningVi: 'Cột số liệu cần đem đi tổng hợp trong các ô' },
      { token: 'index="Type1", columns="Legendary"', meaningVi: 'Đặt Type1 làm nhãn hàng và Legendary làm tiêu đề cột' },
      { token: 'aggfunc="mean"', meaningVi: 'Hàm tổng hợp (mặc định là "mean", có thể truyền list hàm)' },
    ],
    aiConnectionVi:
      'Trong hệ thống gợi ý (Collaborative Filtering), `pd.pivot_table(ratings, values="score", index="user_id", columns="item_id")` tạo thẳng ma trận User-Item Rating!',
    memoryTipVi:
      'Thêm `fill_value=0` để tự động điền `0` vào những ô tổ hợp không có dữ liệu thay vì để `NaN`.',
    vocabTerms: [
      { en: 'Pivot Table', vi: 'Bảng xoay tổng hợp dữ liệu chéo hai chiều' },
      { en: 'User-Item Matrix', vi: 'Ma trận tương tác giữa người dùng và sản phẩm' },
    ],
  },
  {
    id: 'pd-drill-25',
    track: 'pandas',
    category: 'Data Cleaning',
    title: 'Điền thiếu cột phân loại bằng giá trị phổ biến nhất mode()[0]',
    titleEn: 'Imputing Categorical Missing Values with Mode',
    difficulty: 'Trung bình',
    promptVi: 'Tìm giá trị xuất hiện nhiều nhất bằng .mode()[0] và điền vào toàn bộ ô NaN của cột City bằng .fillna().',
    code: `import pandas as pd
df = pd.DataFrame({"City": ["HN", None, "HCM", "HN", None]})
most_common = df["City"].mode()[0]
df["City"] = df["City"].fillna(most_common)
print(df["City"].tolist())`,
    outputPreview: `['HN', 'HN', 'HCM', 'HN', 'HN']`,
    conceptTitleVi: 'Cột số điền median, còn cột chữ (Categorical) điền mode()[0]',
    conceptSummaryVi:
      'Cột văn bản/danh mục không tính được trung bình (`mean`) hay trung vị (`median`), nên chiến lược phổ biến là điền bằng **Mode** (giá trị xuất hiện nhiều nhất). Vì một cột có thể có nhiều giá trị hòa nhau nên `.mode()` trả về một **Series** — bạn bắt buộc lấy `[0]` để rút ra 1 giá trị đơn.',
    syntaxBreakdown: [
      { token: 'df["City"].mode()', meaningVi: 'Trả về Series chứa giá trị có tần suất cao nhất' },
      { token: '[0]', meaningVi: 'Lấy phần tử đầu tiên ("HN") ra khỏi Series kết quả' },
      { token: '.fillna(most_common)', meaningVi: 'Thay mọi ô None/NaN bằng giá trị phổ biến nhất đó' },
    ],
    aiConnectionVi:
      'Chính là cơ chế hoạt động của `SimpleImputer(strategy="most_frequent")` trong Scikit-Learn! Lưu ý chỉ tính `mode` trên tập Train rồi áp dụng cho tập Test để tránh Data Leakage.',
    memoryTipVi:
      'Quên `[0]` sau `.mode()` sẽ khiến `.fillna()` điền sai vì nó đối chiếu theo index — luôn viết `.mode()[0]`!',
    vocabTerms: [
      { en: 'Mode (Most Frequent)', vi: 'Yếu vị — giá trị xuất hiện nhiều lần nhất' },
      { en: 'Categorical Imputation', vi: 'Điền khuyết dữ liệu cho cột phân loại/chữ' },
    ],
  },
  {
    id: 'pd-drill-26',
    track: 'pandas',
    category: 'Thời gian (Datetime)',
    title: 'Ép kiểu ngày tháng pd.to_datetime() & trích xuất .dt.year / .dt.month',
    titleEn: 'Parsing Dates & Extracting Datetime Features',
    difficulty: 'Trung bình',
    promptVi: 'Chuyển cột chuỗi Date sang kiểu datetime bằng pd.to_datetime() rồi tạo 2 cột Year và Month từ .dt.',
    code: `import pandas as pd
df = pd.DataFrame({"Date": ["2025-01-15", "2026-08-20"]})
df["Date"] = pd.to_datetime(df["Date"])
df["Year"] = df["Date"].dt.year
df["Month"] = df["Date"].dt.month
print(df[["Year", "Month"]].values.tolist())`,
    outputPreview: `[[2025, 1], [2026, 8]]`,
    conceptTitleVi: 'Khai thác đặc trưng thời gian với bộ truy cập .dt',
    conceptSummaryVi:
      'Khi đọc từ CSV, cột ngày tháng thường chỉ là chuỗi văn bản (`object`/`str`) nên không cộng trừ hay rút năm/tháng được. Sau khi chuyển bằng `pd.to_datetime()`, bộ truy cập `.dt` mở khóa hàng loạt thuộc tính hữu ích: `.dt.year`, `.dt.month`, `.dt.day`, `.dt.dayofweek`.',
    syntaxBreakdown: [
      { token: 'pd.to_datetime(df["Date"])', meaningVi: 'Phân tích chuỗi ngày thành kiểu datetime64 chuẩn' },
      { token: '.dt.year / .dt.month', meaningVi: 'Trích xuất năm và tháng dưới dạng số nguyên cho cả cột' },
    ],
    aiConnectionVi:
      'Mô hình Machine Learning không tự hiểu chuỗi `"2026-08-20"`; tách thành các cột số `Month`, `DayOfWeek`, `IsWeekend` giúp mô hình học cực tốt tính chu kỳ mua sắm hoặc lưu lượng truy cập!',
    memoryTipVi:
      'Giống như `.str` dành cho chuỗi, bộ `.dt` chỉ dùng được SAU KHI bạn đã chuyển cột bằng `pd.to_datetime()`!',
    vocabTerms: [
      { en: 'Datetime Accessor (.dt)', vi: 'Bộ thuộc tính trích xuất thông tin ngày giờ của Pandas' },
      { en: 'Temporal Features', vi: 'Các đặc trưng số trích xuất từ mốc thời gian' },
    ],
  },
  {
    id: 'pd-drill-27',
    track: 'pandas',
    category: 'Data Cleaning',
    title: 'Đổi tên cột với .rename() & đặt lại chỉ mục .reset_index(drop=True)',
    titleEn: 'Renaming Columns & Resetting Index Cleanly',
    difficulty: 'Cơ bản',
    promptVi: 'Đổi tên cột "old" thành "new" bằng df.rename(columns=...) rồi đánh lại chỉ mục 0, 1, 2 sạch sẽ bằng .reset_index(drop=True).',
    code: `import pandas as pd
df = pd.DataFrame({"old": [10, 20, 30]}, index=[5, 8, 12])
df = df.rename(columns={"old": "new"}).reset_index(drop=True)
print(df)`,
    outputPreview: `   new
0   10
1   20
2   30`,
    conceptTitleVi: 'Dọn dẹp tên cột & đánh lại số thứ tự sau khi lọc/sắp xếp',
    conceptSummaryVi:
      'Sau khi lọc hay xóa dòng, Index của DataFrame bị nhảy cóc (như `5, 8, 12`). Gọi `.reset_index(drop=True)` đánh lại chỉ mục sạch từ `0, 1, 2...` mà không đẩy chỉ mục cũ thành một cột thừa tên `"index"`. `df.rename(columns={...})` đổi tên an toàn mà chỉ cần liệt kê các cột muốn đổi.',
    syntaxBreakdown: [
      { token: 'df.rename(columns={"old": "new"})', meaningVi: 'Đổi tên cột theo cặp "tên_cũ": "tên_mới"' },
      { token: '.reset_index(drop=True)', meaningVi: 'Đánh lại chỉ mục 0..n-1 và vứt bỏ index cũ (drop=True)' },
    ],
    aiConnectionVi:
      'Trước khi ghép cột dự đoán `y_pred` (mảng NumPy đánh số 0..n-1) vào bảng test `X_test` sau `train_test_split`, luôn gọi `X_test.reset_index(drop=True)` để tránh lệch hàng hoặc sinh `NaN`!',
    memoryTipVi:
      'Nếu quên `drop=True`, Pandas sẽ tự động tạo thêm một cột thừa tên `"index"` rất phiền!',
    vocabTerms: [
      { en: 'Index Alignment', vi: 'Cơ chế tự căn khớp theo chỉ mục của Pandas' },
      { en: 'Schema Normalization', vi: 'Chuẩn hóa tên cột cho đồng nhất' },
    ],
  },
  {
    id: 'pd-drill-28',
    track: 'pandas',
    category: 'Biến đổi dữ liệu',
    title: 'Áp dụng hàm tùy chỉnh trên cột với .apply(lambda ...)',
    titleEn: 'Custom Row-wise Logic with .apply(lambda)',
    difficulty: 'Trung bình',
    promptVi: 'Dùng df["Score"].apply(lambda x: "Pass" if x >= 50 else "Fail") để phân loại kết quả đạt hay trượt.',
    code: `import pandas as pd
df = pd.DataFrame({"Score": [42, 75, 50]})
df["Result"] = df["Score"].apply(lambda x: "Pass" if x >= 50 else "Fail")
print(df["Result"].tolist())`,
    outputPreview: `['Fail', 'Pass', 'Pass']`,
    conceptTitleVi: 'Linh hoạt biến đổi từng phần tử bằng .apply() + biểu thức điều kiện 1 dòng',
    conceptSummaryVi:
      '`.apply(func)` truyền lần lượt từng phần tử `x` trong cột vào hàm bạn viết (thường là hàm ẩn danh `lambda`) và gom kết quả thành một Series mới. Cú pháp `"Pass" if x >= 50 else "Fail"` là toán tử rẽ nhánh 3 ngôi siêu gọn của Python.',
    syntaxBreakdown: [
      { token: 'df["Score"].apply(...)', meaningVi: 'Chạy hàm biến đổi lên từng giá trị của cột Score' },
      { token: 'lambda x: ...', meaningVi: 'Hàm ẩn danh nhận từng ô x làm đầu vào' },
      { token: '"Pass" if x >= 50 else "Fail"', meaningVi: 'Biểu thức rẽ nhánh 1 dòng trả về nhãn tương ứng' },
    ],
    aiConnectionVi:
      'Dùng khi logic tạo đặc trưng phức tạp không có sẵn hàm vector (ví dụ trích regex nâng cao, chuẩn hóa số điện thoại hoặc gán nhãn quy tắc nghiệp vụ). Với dữ liệu cực lớn, ưu tiên `np.where` để chạy nhanh hơn!',
    memoryTipVi:
      'Với điều kiện nhị phân đơn giản trên hàng triệu dòng, `np.where(df["Score"] >= 50, "Pass", "Fail")` sẽ chạy nhanh gấp 10–50 lần `.apply()`!',
    vocabTerms: [
      { en: 'Lambda Function', vi: 'Hàm ẩn danh viết gọn trên một dòng' },
      { en: 'Ternary Expression', vi: 'Biểu thức điều kiện 3 ngôi (A if cond else B)' },
    ],
  },
  {
    id: 'pd-drill-29',
    track: 'pandas',
    category: 'Gộp bảng',
    title: 'Nối chồng nhiều bảng theo hàng với pd.concat(..., ignore_index=True)',
    titleEn: 'Stacking DataFrames with pd.concat',
    difficulty: 'Cơ bản',
    promptVi: 'Nối bảng dữ liệu tháng 1 (df_jan) và tháng 2 (df_feb) thành một bảng liên tục bằng pd.concat(..., ignore_index=True).',
    code: `all_sales = pd.concat([df_jan, df_feb], ignore_index=True)
print(all_sales.shape)`,
    outputPreview: `# Gộp toàn bộ dòng của df_jan và df_feb, đánh lại index liền mạch 0..N-1`,
    conceptTitleVi: 'Nối nhiều file dữ liệu cùng cấu trúc cột thành 1 DataFrame lớn',
    conceptSummaryVi:
      'Khác với `pd.merge()` ghép theo cột khóa chung, `pd.concat([df1, df2])` đơn giản là xếp chồng các bảng có cùng tên cột nối tiếp nhau theo chiều dọc (`axis=0`). Tham số `ignore_index=True` đánh lại chỉ mục mới liên tục thay vì giữ 2 dòng cùng mang index `0`.',
    syntaxBreakdown: [
      { token: 'pd.concat([df_jan, df_feb], ...)', meaningVi: 'Truyền danh sách các DataFrame cần nối vào cặp ngoặc vuông' },
      { token: 'ignore_index=True', meaningVi: 'Bỏ chỉ mục cũ bị trùng lặp và tạo mới liền mạch từ 0' },
    ],
    aiConnectionVi:
      'Cực kỳ phổ biến khi dữ liệu huấn luyện nằm rải rác ở nhiều file theo tháng/ngày (`sales_01.csv`, `sales_02.csv`, ...) — đọc từng file rồi `pd.concat(dfs, ignore_index=True)` để gom thành một tập dữ liệu duy nhất.',
    memoryTipVi:
      'Quên `ignore_index=True` sẽ khiến `all_sales.loc[0]` trả về tới **2 dòng** bị trùng chỉ mục `0`!',
    vocabTerms: [
      { en: 'Row-wise Concatenation', vi: 'Nối chồng các bảng dữ liệu theo chiều dọc' },
      { en: 'Duplicate Index', vi: 'Lỗi trùng lặp chỉ mục khi nối bảng không reset index' },
    ],
  },
  {
    id: 'pd-drill-30',
    track: 'pandas',
    category: 'Gộp bảng',
    title: 'Inner Join 2 bảng khác tên cột khóa: left_on & right_on',
    titleEn: 'Inner Merge with Different Key Names',
    difficulty: 'Trung bình',
    promptVi: 'Ghép 2 bảng a và b bằng pd.merge với khóa trái "uid", khóa phải "id" và kiểu ghép how="inner".',
    code: `joined = pd.merge(a, b, left_on="uid", right_on="id", how="inner")
print(joined.head())`,
    outputPreview: `# Chỉ giữ các bản ghi khớp đồng thời giữa a["uid"] và b["id"]`,
    conceptTitleVi: 'Ghép bảng thực chiến khi 2 hệ thống đặt tên cột ID khác nhau',
    conceptSummaryVi:
      'Trong doanh nghiệp, bảng từ dịch vụ thanh toán có thể đặt tên cột là `uid` trong khi bảng người dùng lại đặt là `id`. Thay vì phải đổi tên cột trước, chỉ cần dùng cặp tham số `left_on="uid", right_on="id"`. Kiểu `how="inner"` chỉ giữ lại những bản ghi xuất hiện khớp ở **cả hai bảng**.',
    syntaxBreakdown: [
      { token: 'left_on="uid"', meaningVi: 'Tên cột khóa nằm ở bảng bên trái (a)' },
      { token: 'right_on="id"', meaningVi: 'Tên cột khóa tương ứng nằm ở bảng bên phải (b)' },
      { token: 'how="inner"', meaningVi: 'Chỉ giữ phần giao khớp ở cả 2 bảng (loại bỏ dòng mồ côi)' },
    ],
    aiConnectionVi:
      'Trong bài toán xây dựng bảng đặc trưng (Feature Store), bạn thường dùng `inner` join khi ghép bảng features với bảng nhãn ground-truth để đảm bảo mọi mẫu đưa vào train đều có nhãn hợp lệ.',
    memoryTipVi:
      'Nhớ `inner` = phần giao (chặt nhất), `left` = giữ đủ bảng trái, `outer` = giữ tất cả 2 bảng (thiếu điền `NaN`)!',
    vocabTerms: [
      { en: 'Inner Join', vi: 'Phép ghép chỉ giữ lại các bản ghi khớp ở cả hai bảng' },
      { en: 'Foreign Key Mapping', vi: 'Đối chiếu khóa ngoại khác tên giữa hai bảng dữ liệu' },
    ],
  },
];
