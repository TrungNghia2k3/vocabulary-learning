export type AiLayerId =
  | 'foundations'
  | 'training'
  | 'supervised'
  | 'unsupervised'
  | 'deep-learning'
  | 'llm'
  | 'modern-ai';

export interface AiConceptItem {
  id: string;
  layer: AiLayerId;
  order: number;
  termEn: string;
  termVi: string;
  videoTimestamp?: string; // e.g. '18:54' in w073xC1JBos
  videoSeconds?: number;
  level: 'Cơ bản' | 'Trung cấp' | 'Hiện đại';
  oneLiner: string;
  explanationVi: string;
  analogyVi: string;
  formulaOrFlow?: string;
  keySubterms: Array<{ en: string; vi: string }>;
}

export interface AiLayerMeta {
  id: AiLayerId;
  badge: string;
  title: string;
  subtitle: string;
  tone: 'sky' | 'amber' | 'emerald' | 'teal' | 'indigo' | 'violet' | 'rose';
}

export const REFERENCE_VIDEO_ID = 'w073xC1JBos';
export const REFERENCE_VIDEO_TITLE = 'Machine Learning Explained in 27 Minutes (Codist)';

export const AI_LAYERS: AiLayerMeta[] = [
  {
    id: 'foundations',
    badge: 'Tầng 1',
    title: 'Nền tảng AI & Dữ liệu',
    subtitle: 'Bản chất Machine Learning, phân biệt AI/ML/DL, Dataset và cách số hóa thế giới thực',
    tone: 'sky',
  },
  {
    id: 'training',
    badge: 'Tầng 2',
    title: 'Mô hình & Cách máy tự học',
    subtitle: 'Parameters, Linear Regression, Loss Function, Gradient Descent, SGD, Adam & Hyperparameters',
    tone: 'amber',
  },
  {
    id: 'supervised',
    badge: 'Tầng 3',
    title: 'Học có giám sát & Đánh giá',
    subtitle: 'Regression/Classification, Metrics (Precision/Recall/F1), KNN, Decision Tree, Overfitting & XGBoost',
    tone: 'emerald',
  },
  {
    id: 'unsupervised',
    badge: 'Tầng 4',
    title: 'Không giám sát & Tự giám sát',
    subtitle: 'Clustering (K-Means), Anomaly Detection, PCA, Self-Supervised & Transfer Learning',
    tone: 'teal',
  },
  {
    id: 'deep-learning',
    badge: 'Tầng 5',
    title: 'Mạng Nơ-ron & Deep Learning',
    subtitle: 'Perceptron, ReLU, Backpropagation, Regularization, GPU & CNN xử lý hình ảnh',
    tone: 'indigo',
  },
  {
    id: 'llm',
    badge: 'Tầng 6',
    title: 'Ngôn ngữ, Transformer & LLM',
    subtitle: 'Tokens, Embeddings, RNN, Attention (Q/K/V), Transformers, GPT/BERT, Prompting & Hallucination',
    tone: 'violet',
  },
  {
    id: 'modern-ai',
    badge: 'Tầng 7',
    title: 'AI Hiện đại: RL, GenAI, RAG & Agents',
    subtitle: 'RLHF, Reasoning, Diffusion, Multimodal, Quantization/LoRA, RAG, AI Agents & Đạo đức AI',
    tone: 'rose',
  },
];

export const AI_CONCEPTS: AiConceptItem[] = [
  // ==================== TẦNG 1: FOUNDATIONS ====================
  {
    id: 'ai-01',
    layer: 'foundations',
    order: 1,
    termEn: 'What Is Machine Learning?',
    termVi: 'Học máy là gì?',
    videoTimestamp: '00:00',
    videoSeconds: 0,
    level: 'Cơ bản',
    oneLiner: 'Thay vì lập trình cứng từng luật if/else, ta đưa hàng nghìn ví dụ để máy tự tìm ra quy luật.',
    explanationVi:
      'Trong lập trình truyền thống, con người phải tự viết mọi điều kiện (Nếu có tai nhọn và 4 chân thì là mèo — nhưng cáo hay chó cũng vậy!). Machine Learning đảo ngược quy trình: ta cấp rất nhiều ví dụ mẫu, máy tự điều chỉnh hàng triệu phép nhân ma trận để rút ra quy luật.',
    analogyVi:
      'Giống cách trẻ con học nhận biết con mèo: không ai đọc định nghĩa hình học cho bé, chỉ cần chỉ 20 con mèo ngoài đời là bé tự nhận ra.',
    formulaOrFlow: 'Lập trình cũ: Rules + Data → Answer  |  Machine Learning: Data + Answers → Rules (Model)',
    keySubterms: [
      { en: 'Rule-based programming', vi: 'Lập trình theo luật cố định' },
      { en: 'Matrix multiplication', vi: 'Phép nhân ma trận' },
    ],
  },
  {
    id: 'ai-02',
    layer: 'foundations',
    order: 2,
    termEn: 'AI vs Machine Learning vs Deep Learning',
    termVi: 'Phân biệt AI, Machine Learning & Deep Learning',
    videoTimestamp: '00:47',
    videoSeconds: 47,
    level: 'Cơ bản',
    oneLiner: 'Ba khái niệm lồng nhau như búp bê Nga: Deep Learning ⊂ Machine Learning ⊂ AI.',
    explanationVi:
      'AI (Trí tuệ nhân tạo) là chiếc ô lớn nhất — bất kỳ máy tính nào làm được việc trông có vẻ thông minh (kể cả bot cờ vua viết bằng luật tay). Machine Learning là nhánh AI học từ dữ liệu. Deep Learning là nhánh ML dùng các mạng nơ-ron cực lớn nhiều tầng — công nghệ đứng sau ChatGPT, Gemini.',
    analogyVi:
      'Như 3 con búp bê Nga (Nesting Dolls) lồng vào nhau: búp bê ngoài cùng là AI, giữa là Machine Learning, lõi mạnh nhất bên trong là Deep Learning.',
    formulaOrFlow: 'AI (Chiếc ô lớn nhất) ⊃ Machine Learning (Học từ dữ liệu) ⊃ Deep Learning (Mạng nơ-ron nhiều lớp)',
    keySubterms: [
      { en: 'Artificial Intelligence (AI)', vi: 'Trí tuệ nhân tạo' },
      { en: 'Machine Learning (ML)', vi: 'Học máy' },
      { en: 'Deep Learning (DL)', vi: 'Học sâu' },
    ],
  },
  {
    id: 'ai-03',
    layer: 'foundations',
    order: 3,
    termEn: 'Datasets, Features, Labels & Data Cleaning',
    termVi: 'Tập dữ liệu, Đặc trưng, Nhãn & Làm sạch dữ liệu',
    videoTimestamp: '01:06',
    videoSeconds: 66,
    level: 'Cơ bản',
    oneLiner: 'Dataset là bảng dữ liệu khổng lồ: mỗi hàng là 1 Sample, mỗi cột là 1 Feature, cột cần đoán là Label.',
    explanationVi:
      'Nếu muốn đoán giá nhà, mỗi ngôi nhà là một Sample (mẫu); diện tích, số phòng, khoảng cách tới siêu thị là các Feature (đặc trưng); giá nhà là Label/Target (nhãn mục tiêu). Dữ liệu thực tế luôn lộn xộn (thiếu ô, lỗi gõ, hoặc biệt thự ghi giá $1 — gọi là Outlier). Vì vậy Data Cleaning (làm sạch dữ liệu) chiếm phần lớn công sức vì “Garbage in, garbage out”.',
    analogyVi:
      'Giống nấu ăn: nguyên liệu thối hỏng (dữ liệu bẩn) thì đầu bếp giỏi nhất thế giới (AI xịn nhất) cũng không nấu được món ngon.',
    formulaOrFlow: 'Row = Sample (1 mẫu) · Column = Feature (đặc trưng) · Target = Label (đáp án)',
    keySubterms: [
      { en: 'Sample / Feature / Label', vi: 'Mẫu / Đặc trưng / Nhãn đáp án' },
      { en: 'Outlier', vi: 'Giá trị ngoại lai bất thường' },
      { en: 'Data Cleaning', vi: 'Làm sạch dữ liệu' },
    ],
  },
  {
    id: 'ai-04',
    layer: 'foundations',
    order: 4,
    termEn: 'Turning Everything Into Numbers (Tensors & One-Hot)',
    termVi: 'Số hóa mọi dữ liệu (Vector, Matrix, Tensor)',
    videoTimestamp: '01:45',
    videoSeconds: 105,
    level: 'Cơ bản',
    oneLiner: 'Máy tính không hiểu ảnh, âm thanh hay chữ — mọi thứ đều phải đổi thành số (Scalar, Vector, Matrix, Tensor).',
    explanationVi:
      'Một bức ảnh màu là lưới pixel gồm 3 con số Red/Green/Blue từ 0–255. Âm thanh là chuỗi hàng chục nghìn số đo áp suất không khí mỗi giây. Dữ liệu phân loại (như tên thành phố) được đổi thành cột 0 và 1 gọi là One-Hot Encoding. Một con số đơn là Scalar, danh sách số là Vector, bảng 2 chiều là Matrix, nhiều chiều hơn (như ảnh màu RGB) là Tensor.',
    analogyVi:
      'Mỗi mẫu dữ liệu là một “Feature Vector” — tức một tọa độ điểm trong không gian nhiều chiều. Học máy thực chất là tìm quy luật phân bố của các điểm đó.',
    formulaOrFlow: '1 số = Scalar → 1D = Vector → 2D = Matrix → 3D+ = Tensor (gốc tên TensorFlow!)',
    keySubterms: [
      { en: 'One-Hot Encoding', vi: 'Mã hóa nhị phân 0/1 cho hạng mục' },
      { en: 'Feature Vector', vi: 'Véc-tơ đặc trưng (tọa độ 1 điểm)' },
      { en: 'Scalar / Vector / Matrix / Tensor', vi: 'Số vô hướng / Véc-tơ / Ma trận / Tensor' },
    ],
  },
  {
    id: 'ai-05',
    layer: 'foundations',
    order: 5,
    termEn: 'Structured vs. Unstructured Data',
    termVi: 'Dữ liệu có cấu trúc & Phi cấu trúc',
    level: 'Cơ bản',
    oneLiner: 'Dữ liệu bảng biểu là Structured; ảnh, video, âm thanh, văn bản tự do là Unstructured.',
    explanationVi:
      'Trước thời Deep Learning, máy tính chủ yếu xử lý tốt dữ liệu có cấu trúc (bảng Excel, cơ sở dữ liệu giao dịch). Nhờ mạng nơ-ron sâu, AI hiện đại có thể hiểu cực tốt dữ liệu phi cấu trúc như ảnh chụp X-quang, giọng nói, video và bài viết dài — vốn chiếm hơn 80% dữ liệu toàn cầu.',
    analogyVi:
      'Structured Data giống tủ hồ sơ đã chia ngăn rõ ràng theo cột; Unstructured Data giống cả thư viện sách, phim và ảnh chụp tự do.',
    keySubterms: [
      { en: 'Structured Data', vi: 'Dữ liệu có cấu trúc (bảng biểu)' },
      { en: 'Unstructured Data', vi: 'Dữ liệu phi cấu trúc (ảnh, text, audio)' },
    ],
  },

  // ==================== TẦNG 2: TRAINING & OPTIMIZATION ====================
  {
    id: 'ai-06',
    layer: 'training',
    order: 6,
    termEn: 'Models, Parameters, Inference & Linear Regression',
    termVi: 'Mô hình, Tham số, Suy luận & Hồi quy tuyến tính',
    videoTimestamp: '02:49',
    videoSeconds: 169,
    level: 'Cơ bản',
    oneLiner: 'Model là một hàm toán học chứa các nút vặn (Parameters); Training là vặn nút cho chuẩn, Inference là đem đi dùng.',
    explanationVi:
      'Bên trong mọi mô hình AI là các con số điều chỉnh được gọi là Parameters (tham số). Mô hình đơn giản nhất là Linear Regression (Hồi quy tuyến tính) — chỉ là một đường thẳng y = W·x + b, trong đó Weight (W) chỉnh độ dốc và Bias (b) dịch chuyển lên xuống. Khi mô hình đã học xong và được dùng để dự đoán dữ liệu mới, bước đó gọi là Inference (suy luận).',
    analogyVi:
      'Parameters giống các nút vặn trên bàn mixer âm thanh: Training là vặn đi vặn lại cho đến khi nhạc hay nhất; Inference là bật lên biểu diễn cho khán giả nghe.',
    formulaOrFlow: 'y = W · x + b   (W = Weight trọng số, b = Bias độ lệch)',
    keySubterms: [
      { en: 'Model / Parameters', vi: 'Mô hình / Các tham số điều chỉnh' },
      { en: 'Weight & Bias', vi: 'Trọng số & Độ lệch' },
      { en: 'Training vs. Inference', vi: 'Huấn luyện vs Suy luận (chạy thực tế)' },
    ],
  },
  {
    id: 'ai-07',
    layer: 'training',
    order: 7,
    termEn: 'Loss Functions & Mean Squared Error (MSE)',
    termVi: 'Hàm mất mát & Sai số bình phương trung bình',
    videoTimestamp: '03:33',
    videoSeconds: 213,
    level: 'Cơ bản',
    oneLiner: 'Loss Function quy độ sai của mô hình về ĐÚNG 1 con số — toàn bộ mục tiêu học máy chỉ là: làm con số đó nhỏ xuống!',
    explanationVi:
      'Để biết mô hình đoán tệ đến đâu, ta dùng Loss Function (hàm mất mát). Với dự đoán số (như giá nhà), hàm kinh điển là Mean Squared Error (MSE): lấy (giá đoán − giá thật) rồi bình phương lên (để lỗi âm không triệt tiêu lỗi dương và lỗi lớn bị phạt thật nặng), sau đó tính trung bình. Loss càng thấp, mô hình càng chính xác.',
    analogyVi:
      'Giống bảng điểm phạt khi tập bắn cung: bắn lệch tâm càng xa thì điểm phạt càng tăng vọt — mục tiêu duy nhất là kéo điểm phạt về sát 0.',
    formulaOrFlow: 'MSE = trung bình của (Predicted − Actual)²   →   Mục tiêu ML: Make Loss Go Down!',
    keySubterms: [
      { en: 'Loss Function', vi: 'Hàm mất mát (đo độ sai)' },
      { en: 'Mean Squared Error (MSE)', vi: 'Sai số bình phương trung bình' },
    ],
  },
  {
    id: 'ai-08',
    layer: 'training',
    order: 8,
    termEn: 'Gradient Descent & Learning Rate',
    termVi: 'Hạ dốc Gradient & Tốc độ học',
    videoTimestamp: '05:31',
    videoSeconds: 331,
    level: 'Cơ bản',
    oneLiner: 'Thuật toán dùng giải tích dò độ dốc (Gradient) để từng bước đi xuống thung lũng có Loss thấp nhất.',
    explanationVi:
      'Mô hình hiện đại có hàng tỷ tham số nên không thể đoán mò ngẫu nhiên. Gradient Descent tính độ dốc (Gradient — hướng làm Loss tăng nhanh nhất) rồi bước một bước nhỏ theo chiều ngược lại để hạ Loss. Độ dài mỗi bước là Learning Rate: quá nhỏ thì học mãi không xong, quá lớn thì bước vọt qua đáy thung lũng làm Loss nổ thành NaN (Not a Number).',
    analogyVi:
      'Hãy tưởng tượng bạn bị bịt mắt đứng trên sườn núi và muốn xuống thung lũng sâu nhất: bạn lấy chân cảm nhận độ dốc rồi bước từng bước vừa phải về phía đi xuống.',
    formulaOrFlow: 'Tính độ dốc (Gradient) → Bước ngược chiều dốc theo Learning Rate → Lặp đến đáy thung lũng',
    keySubterms: [
      { en: 'Gradient Descent', vi: 'Thuật toán hạ dốc tìm cực tiểu' },
      { en: 'Learning Rate', vi: 'Tốc độ học (độ lớn mỗi bước cập nhật)' },
      { en: 'Local Minima / NaN', vi: 'Cực tiểu cục bộ / Lỗi tràn số không xác định' },
    ],
  },
  {
    id: 'ai-09',
    layer: 'training',
    order: 9,
    termEn: 'SGD, Mini-Batch, Epochs, Adam & Hyperparameters',
    termVi: 'SGD, Mini-batch, Epoch, Adam & Siêu tham số',
    videoTimestamp: '06:39',
    videoSeconds: 399,
    level: 'Trung cấp',
    oneLiner: 'Thay vì tính trên toàn bộ dữ liệu cực chậm, ta học từng mẻ nhỏ ngẫu nhiên (Mini-Batch SGD) và dùng bộ tối ưu thông minh như Adam.',
    explanationVi:
      'Tính độ dốc trên cả triệu mẫu cho mỗi bước quá chậm, nên ta bốc từng nhóm ngẫu nhiên nhỏ gọi là Mini-batch — đây là Stochastic Gradient Descent (SGD), vừa nhanh hơn vừa có độ nhiễu giúp thoát hố cực tiểu giả. 1 lượt đi hết dữ liệu là 1 Epoch. Bộ tối ưu Adam thêm “đà lăn” (momentum) và tự chỉnh bước cho từng tham số. Các cài đặt do con người tự chọn trước khi train (Learning Rate, Batch Size, số Epoch) gọi là Hyperparameters.',
    analogyVi:
      'Adam giống một quả bóng nặng lăn xuống dốc có quán tính: gặp ổ gà nhỏ (local minima) nó vẫn lăn vọt qua được tới đáy sâu hơn.',
    keySubterms: [
      { en: 'Mini-batch & Epoch', vi: 'Mẻ dữ liệu nhỏ & 1 vòng duyệt hết dữ liệu' },
      { en: 'Stochastic Gradient Descent (SGD)', vi: 'Hạ dốc ngẫu nhiên' },
      { en: 'Adam Optimizer', vi: 'Bộ tối ưu mặc định có quán tính & bước thích nghi' },
      { en: 'Hyperparameters', vi: 'Siêu tham số do con người cài đặt' },
    ],
  },

  // ==================== TẦNG 3: SUPERVISED & EVALUATION ====================
  {
    id: 'ai-10',
    layer: 'supervised',
    order: 10,
    termEn: 'Regression vs Classification (Sigmoid, Softmax & Cross-Entropy)',
    termVi: 'Hồi quy vs Phân loại (Sigmoid, Softmax)',
    videoTimestamp: '07:32',
    videoSeconds: 452,
    level: 'Cơ bản',
    oneLiner: 'Regression đoán ra một con số (giá nhà); Classification đoán ra một nhãn nhóm (Spam / Không Spam).',
    explanationVi:
      'Với bài toán phân loại 2 nhóm, thuật toán kinh điển là Logistic Regression: nó ép tổng trọng số qua hàm Sigmoid (hình chữ S) để biến mọi số thành xác suất từ 0 đến 1 (ví dụ 0.97 = 97% là spam, vượt ngưỡng 0.5 thì gắn nhãn spam). Khi có từ 3 nhóm trở lên, ta dùng Softmax để tổng xác suất các nhóm bằng 100%, và huấn luyện bằng Cross-Entropy Loss — phạt cực nặng khi mô hình tự tin sai (đoán 99% mèo là chó!).',
    analogyVi:
      'Regression giống dự báo nhiệt độ ngày mai là 31.5°C; Classification giống trả lời ngày mai “Nắng / Mưa / Nhiều mây”.',
    formulaOrFlow: '2 lớp: Sigmoid (0..1)  |  Nhiều lớp: Softmax (tổng = 100%)  |  Loss: Cross-Entropy',
    keySubterms: [
      { en: 'Regression vs. Classification', vi: 'Hồi quy (đoán số) vs Phân loại (đoán nhãn)' },
      { en: 'Sigmoid / Softmax', vi: 'Hàm chuyển điểm thô thành xác suất' },
      { en: 'Cross-Entropy Loss', vi: 'Hàm mất mát phạt nặng dự đoán tự tin sai' },
    ],
  },
  {
    id: 'ai-11',
    layer: 'supervised',
    order: 11,
    termEn: 'Accuracy, Confusion Matrix, Precision, Recall & F1',
    termVi: 'Độ chính xác, Ma trận nhầm lẫn, Precision, Recall & F1',
    videoTimestamp: '08:30',
    videoSeconds: 510,
    level: 'Trung cấp',
    oneLiner: 'Accuracy dễ đánh lừa khi dữ liệu mất cân bằng — cần Confusion Matrix, Precision, Recall và F1 Score.',
    explanationVi:
      'Nếu trong 1.000 giao dịch chỉ có 1 ca lừa đảo (Class Imbalance), một mô hình luôn đoán “Không lừa đảo” vẫn đạt 99.9% Accuracy nhưng hoàn toàn vô dụng! Confusion Matrix tách rõ 4 ô: True Positive (bắt đúng), True Negative (cho qua đúng), False Positive (báo nhầm người vô tội), False Negative (để lọt tội phạm). Precision hỏi: “Trong các ca tôi báo cờ đỏ, bao nhiêu % là lừa thật?”; Recall hỏi: “Trong tổng số ca lừa thật, tôi bắt được bao nhiêu %?”. F1 Score gộp cả hai thành 1 điểm cân bằng.',
    analogyVi:
      'Báo động cháy nhạy quá sẽ kêu giả suốt (Precision thấp); nhạy kém quá thì cháy thật lại im re (Recall thấp). F1 giúp cân bằng cả hai.',
    formulaOrFlow: 'Precision = TP / (TP + FP)  |  Recall = TP / (TP + FN)  |  F1 = trung bình điều hòa P & R',
    keySubterms: [
      { en: 'Class Imbalance', vi: 'Mất cân bằng tỷ lệ giữa các lớp' },
      { en: 'Confusion Matrix', vi: 'Ma trận nhầm lẫn (TP, TN, FP, FN)' },
      { en: 'Precision / Recall / F1 Score', vi: 'Độ chuẩn xác / Độ phủ / Điểm tổng hợp F1' },
    ],
  },
  {
    id: 'ai-12',
    layer: 'supervised',
    order: 12,
    termEn: 'K-Nearest Neighbors (KNN) & Decision Trees',
    termVi: 'K-Láng giềng gần nhất & Cây quyết định',
    videoTimestamp: '09:18',
    videoSeconds: 558,
    level: 'Cơ bản',
    oneLiner: 'Hai thuật toán cổ điển siêu trực quan: KNN bỏ phiếu theo “hàng xóm”, Decision Tree chơi trò hỏi đáp 20 câu.',
    explanationVi:
      'KNN không thực sự huấn luyện công thức mà nhớ toàn bộ dữ liệu: gặp điểm mới, nó tìm K điểm gần nhất rồi lấy số đông quyết định (nhưng sẽ chậm khi dữ liệu lớn). Decision Tree (Cây quyết định) tách dữ liệu bằng chuỗi câu hỏi Có/Không sạch nhất ở mỗi bước (ví dụ: “Người gửi có trong danh bạ không?” → “Có chữ free crypto không?” → Spam!).',
    analogyVi:
      'KNN giống đánh giá tính cách một người bằng cách nhìn 5 người bạn thân nhất của họ; Decision Tree giống sơ đồ câu hỏi khám bệnh từng bước.',
    keySubterms: [
      { en: 'K-Nearest Neighbors (KNN)', vi: 'Thuật toán K láng giềng gần nhất' },
      { en: 'Decision Tree', vi: 'Cây quyết định phân nhánh câu hỏi' },
    ],
  },
  {
    id: 'ai-13',
    layer: 'supervised',
    order: 13,
    termEn: 'Overfitting, Underfitting & Train/Val/Test Split',
    termVi: 'Học vẹt (Overfitting), Học non (Underfitting) & Chia tập dữ liệu',
    videoTimestamp: '09:55',
    videoSeconds: 595,
    level: 'Cơ bản',
    oneLiner: 'Overfitting là kẻ thù số 1 của ML: làm 100 điểm bài tập cũ nhưng gặp đề thi mới thì sập hoàn toàn.',
    explanationVi:
      'Nếu cây quyết định mọc quá sâu, nó tạo luật riêng cho từng mẫu huấn luyện (Overfitting — học thuộc lòng cả nhiễu). Ngược lại, mô hình quá đơn giản không nắm nổi quy luật gọi là Underfitting. Để kiểm chứng khả năng Tổng quát hóa (Generalization), ta luôn chia dữ liệu làm 3 phần: Training Set (để học), Validation Set (để chỉnh Hyperparameters), và Test Set (khóa kín, chỉ chấm điểm 1 lần cuối cùng).',
    analogyVi:
      'Overfitting giống học sinh học vẹt đáp án đề cương ôn tập: thi đúng đề cũ được 10 điểm, đổi số trong đề thi thật là bó tay.',
    formulaOrFlow: 'Data → Training Set (~70–80%) + Validation Set (~10–15%) + Test Set (~10–15%)',
    keySubterms: [
      { en: 'Overfitting / Underfitting', vi: 'Học quá khớp (học vẹt) / Học chưa tới' },
      { en: 'Bias-Variance Trade-off', vi: 'Đánh đổi giữa độ lệch và phương sai' },
      { en: 'Generalization', vi: 'Khả năng làm tốt trên dữ liệu chưa từng thấy' },
    ],
  },
  {
    id: 'ai-14',
    layer: 'supervised',
    order: 14,
    termEn: 'Random Forests & Gradient Boosting (XGBoost)',
    termVi: 'Rừng ngẫu nhiên & Tăng cường Gradient (Ensemble)',
    videoTimestamp: '10:55',
    videoSeconds: 655,
    level: 'Trung cấp',
    oneLiner: 'Thay vì tin 1 cây quyết định, kết hợp hàng trăm cây (Ensemble) — XGBoost vẫn thường đánh bại Deep Learning trên dữ liệu bảng!',
    explanationVi:
      'Random Forest huấn luyện hàng trăm Decision Tree độc lập trên các lát cắt ngẫu nhiên của dữ liệu rồi cho tất cả bỏ phiếu — sai sót riêng lẻ của từng cây tự triệt tiêu nhau. Gradient Boosting còn mạnh hơn: xây từng cây nối tiếp nhau, mỗi cây mới chuyên sửa lỗi của các cây đi trước. Các thư viện như XGBoost hay LightGBM là “vua” của dữ liệu dạng bảng tính (tabular data).',
    analogyVi:
      'Random Forest là “trí tuệ đám đông” lấy ý kiến 100 chuyên gia độc lập; Gradient Boosting giống dây chuyền kiểm lỗi nơi người sau chuyên sửa lỗi người trước để sót.',
    keySubterms: [
      { en: 'Ensemble Learning', vi: 'Học kết hợp nhiều mô hình' },
      { en: 'Random Forest', vi: 'Rừng ngẫu nhiên (nhiều cây bỏ phiếu)' },
      { en: 'Gradient Boosting / XGBoost', vi: 'Chuỗi cây nối tiếp chuyên sửa lỗi cây trước' },
    ],
  },

  // ==================== TẦNG 4: UNSUPERVISED & SELF-SUPERVISED ====================
  {
    id: 'ai-15',
    layer: 'unsupervised',
    order: 15,
    termEn: 'Unsupervised Learning: K-Means, Anomaly Detection & PCA',
    termVi: 'Học không giám sát: Phân cụm, Phát hiện bất thường & Giảm chiều',
    videoTimestamp: '11:28',
    videoSeconds: 688,
    level: 'Trung cấp',
    oneLiner: 'Dữ liệu thực tế đa phần không có nhãn — máy tự tìm nhóm ẩn (Clustering), điểm dị biệt (Anomaly) hoặc nén chiều (PCA).',
    explanationVi:
      'Gán nhãn dữ liệu rất đắt và chậm. Unsupervised Learning để mô hình tự tìm cấu trúc: (1) Clustering như K-Means đặt K tâm ngẫu nhiên, gom điểm về tâm gần nhất rồi dời tâm về giữa lặp đi lặp lại để tự chia nhóm khách hàng; (2) Anomaly Detection phát hiện điểm lạc đàn (thẻ tín dụng quẹt bất thường ở nước ngoài); (3) PCA (Principal Component Analysis) nén 1.000 cột xuống 50 cột giữ lại nhiều thông tin biến thiên nhất.',
    analogyVi:
      'Giống đổ một giỏ trái cây lạ lên bàn và tự chia thành từng đống theo màu sắc/kích cỡ mà không cần ai cho biết tên từng loại quả.',
    keySubterms: [
      { en: 'K-Means Clustering', vi: 'Thuật toán phân cụm K tâm' },
      { en: 'Anomaly Detection', vi: 'Phát hiện giao dịch/điểm bất thường' },
      { en: 'Dimensionality Reduction (PCA)', vi: 'Giảm số chiều dữ liệu' },
    ],
  },
  {
    id: 'ai-16',
    layer: 'unsupervised',
    order: 16,
    termEn: 'Self-Supervised Learning',
    termVi: 'Học tự giám sát',
    videoTimestamp: '12:24',
    videoSeconds: 744,
    level: 'Trung cấp',
    oneLiner: 'Bí quyết đằng sau LLM: dữ liệu TỰ làm nhãn cho chính mình bằng cách che 1 phần đi để máy đoán lại!',
    explanationVi:
      'Self-Supervised Learning nằm giữa có giám sát và không giám sát: ta không cần thuê người gán nhãn. Chỉ cần lấy hàng tỷ câu văn trên Internet, che đi từ tiếp theo (hoặc 1 từ ở giữa) rồi bắt mô hình đoán — đáp án chính là từ gốc có sẵn ngay trong văn bản! Đây chính là động cơ tạo ra GPT và các LLM hiện đại.',
    analogyVi:
      'Giống bài tập điền từ vào chỗ trống tự tạo từ sách báo: bạn tự che 1 từ đi rồi tự chấm điểm bằng cách mở ra xem chữ gốc.',
    formulaOrFlow: '"The cat sat on the [???]"  →  Đáp án có sẵn ngay trong văn bản gốc: "mat"',
    keySubterms: [
      { en: 'Self-Supervised Learning', vi: 'Học tự giám sát (không cần người gán nhãn)' },
      { en: 'Masked / Next-token task', vi: 'Bài toán che từ / đoán từ tiếp theo' },
    ],
  },
  {
    id: 'ai-17',
    layer: 'unsupervised',
    order: 17,
    termEn: 'Transfer Learning',
    termVi: 'Học chuyển giao',
    level: 'Trung cấp',
    oneLiner: 'Dùng tri thức mô hình đã học từ bài toán khổng lồ A để áp nhanh sang bài toán ngách B có rất ít dữ liệu.',
    explanationVi:
      'Thay vì huấn luyện một mạng nơ-ron từ con số 0 (rất tốn GPU và hàng triệu mẫu), ta lấy một mô hình nền tảng đã học nhận diện hàng triệu bức ảnh hoặc hàng tỷ trang văn bản, rồi chỉ tinh chỉnh thêm trên bộ dữ liệu nhỏ của riêng mình (ví dụ: nhận diện lỗi mạch điện hoặc phân loại bệnh lý y khoa).',
    analogyVi:
      'Giống người đã biết chơi đàn guitar cổ điển học sang guitar điện cực nhanh — không cần học lại nhạc lý từ đầu.',
    keySubterms: [
      { en: 'Pre-trained Model', vi: 'Mô hình đã huấn luyện sẵn' },
      { en: 'Transfer Learning', vi: 'Học chuyển giao tri thức' },
    ],
  },

  // ==================== TẦNG 5: DEEP LEARNING ====================
  {
    id: 'ai-18',
    layer: 'deep-learning',
    order: 18,
    termEn: 'Neural Networks, Perceptron, ReLU & Forward Pass',
    termVi: 'Mạng Nơ-ron, Hàm kích hoạt ReLU & Lan truyền xuôi',
    videoTimestamp: '13:05',
    videoSeconds: 785,
    level: 'Cơ bản',
    oneLiner: 'Xếp chồng hàng nghìn nơ-ron qua hàm phi tuyến (ReLU) để mạng tự tìm đặc trưng và xấp xỉ hầu như mọi hàm số.',
    explanationVi:
      'Thuật toán cũ đòi hỏi con người tự thiết kế đặc trưng thủ công (Feature Engineering — rất cực với ảnh chụp). Mạng nơ-ron ghép nhiều lớp: Input Layer → Hidden Layers → Output Layer. Mỗi nơ-ron nhân đầu vào với trọng số, cộng bias rồi đi qua hàm kích hoạt phi tuyến (như ReLU: số âm biến thành 0, số dương giữ nguyên). Nếu không có phi tuyến, 100 lớp cộng lại vẫn chỉ là 1 đường thẳng! Đưa dữ liệu chạy từ đầu tới cuối ra dự đoán gọi là Forward Pass.',
    analogyVi:
      'ReLU như công tắc bẻ cong: nhờ bẻ cong được đường thẳng ở hàng nghìn điểm, mạng nơ-ron có thể vẽ nên mọi hình thù phức tạp (Universal Approximation Theorem).',
    formulaOrFlow: 'ReLU(x) = max(0, x)  |  Input → Hidden Layers (W·x + b → ReLU) → Output (Forward Pass)',
    keySubterms: [
      { en: 'Feature Engineering', vi: 'Thiết kế đặc trưng thủ công' },
      { en: 'Perceptron / Hidden Layer', vi: 'Nơ-ron đơn / Lớp ẩn' },
      { en: 'ReLU Activation Function', vi: 'Hàm kích hoạt phi tuyến ReLU' },
    ],
  },
  {
    id: 'ai-19',
    layer: 'deep-learning',
    order: 19,
    termEn: 'Backpropagation & Chain Rule',
    termVi: 'Lan truyền ngược (Backpropagation)',
    videoTimestamp: '14:17',
    videoSeconds: 857,
    level: 'Trung cấp',
    oneLiner: 'Cơ chế đi ngược từ lỗi cuối cùng về từng lớp trước đó bằng quy tắc dây chuyền để tính xem mỗi trọng số “có lỗi” bao nhiêu.',
    explanationVi:
      'Một mạng sâu có hàng triệu đến hàng tỷ trọng số — làm sao biết nên tăng hay giảm từng trọng số nào? Backpropagation bắt đầu từ giá trị Loss ở đầu ra, đi ngược về từng lớp bằng quy tắc đạo hàm hợp (Chain Rule) trong giải tích để phân bổ chính xác trách nhiệm lỗi cho từng kết nối. Các framework như PyTorch tự động tính bước này (autograd).',
    analogyVi:
      'Giống truy ngược dây chuyền sản xuất khi thành phẩm bị lỗi: kiểm ngược từ khâu đóng gói về khâu lắp ráp và nguyên liệu để biết khâu nào cần chỉnh bao nhiêu.',
    formulaOrFlow: 'Forward Pass (Dự đoán) → Tính Loss → Backpropagation (Truy lỗi ngược) → Cập nhật Weights',
    keySubterms: [
      { en: 'Backpropagation', vi: 'Thuật toán lan truyền ngược' },
      { en: 'Chain Rule', vi: 'Quy tắc đạo hàm hợp (giải tích)' },
    ],
  },
  {
    id: 'ai-20',
    layer: 'deep-learning',
    order: 20,
    termEn: 'Vanishing Gradients, Residual Connections & Regularization',
    termVi: 'Triệt tiêu Gradient, Kết nối tắt & Chống học vẹt (Regularization)',
    videoTimestamp: '14:48',
    videoSeconds: 888,
    level: 'Trung cấp',
    oneLiner: 'Bộ kỹ thuật sống còn giúp huấn luyện mạng 100+ lớp ổn định và không bị học vẹt (Dropout, L1/L2, Early Stopping).',
    explanationVi:
      'Khi gradient đi ngược qua quá nhiều lớp, nó bị nhân liên tiếp nên hoặc teo về 0 (Vanishing Gradient — các lớp đầu ngừng học) hoặc nổ tung (Exploding Gradient). Cách trị: Normalization giữ số ở vùng ổn định, và Residual Connections tạo “đường cao tốc” cho tín hiệu nhảy tắt qua các lớp. Để chống Overfitting, ta dùng bộ Regularization: phạt trọng số lớn (L1/L2), tắt ngẫu nhiên một số nơ-ron lúc train (Dropout), và dừng ngay khi Validation Loss bắt đầu tăng lại (Early Stopping).',
    analogyVi:
      'Dropout giống tập luyện bóng đá mà mỗi buổi cho nghỉ ngẫu nhiên 2 cầu thủ để cả đội không bị phụ thuộc vào đúng 1 ngôi sao duy nhất.',
    keySubterms: [
      { en: 'Vanishing / Exploding Gradient', vi: 'Gradient bị triệt tiêu / bùng nổ' },
      { en: 'Residual Connection', vi: 'Kết nối tắt (skip connection)' },
      { en: 'Dropout & Early Stopping', vi: 'Tắt ngẫu nhiên nơ-ron & Dừng sớm chống học vẹt' },
    ],
  },
  {
    id: 'ai-21',
    layer: 'deep-learning',
    order: 21,
    termEn: 'GPUs, Matrix Multiplication & the Deep Learning Boom',
    termVi: 'Card đồ họa GPU & Cú nổ Deep Learning (AlexNet 2012)',
    videoTimestamp: '15:42',
    videoSeconds: 942,
    level: 'Cơ bản',
    oneLiner: 'Cả một lớp mạng nơ-ron chỉ là phép nhân ma trận khổng lồ — và GPU có hàng nghìn nhân song song làm việc này nhanh gấp hàng chục lần CPU.',
    explanationVi:
      'CPU có vài nhân cực thông minh xử lý tuần tự, còn GPU (vốn thiết kế để tính điểm ảnh game 3D) có hàng nghìn nhân đơn giản chạy song song cùng lúc. Năm 2012, mạng AlexNet chạy trên 2 chiếc GPU chơi game đã đè bẹp mọi đối thủ tại cuộc thi nhận diện ảnh ImageNet — mở ra kỷ nguyên bùng nổ Deep Learning nhờ bộ ba: Big Data + GPU nhanh + Thuật toán tốt hơn.',
    analogyVi:
      'CPU giống 4 giáo sư toán học làm việc cực giỏi; GPU giống 5.000 học sinh cùng làm phép nhân đơn giản một lúc — để nhân ma trận khổng lồ, 5.000 người thắng áp đảo.',
    keySubterms: [
      { en: 'CPU vs. GPU', vi: 'Bộ xử lý trung tâm vs Card xử lý song song' },
      { en: 'AlexNet & ImageNet (2012)', vi: 'Cột mốc kích nổ kỷ nguyên Deep Learning' },
    ],
  },
  {
    id: 'ai-22',
    layer: 'deep-learning',
    order: 22,
    termEn: 'Convolutional Neural Networks (CNNs)',
    termVi: 'Mạng Nơ-ron Tích chập (CNN cho hình ảnh)',
    videoTimestamp: '16:29',
    videoSeconds: 989,
    level: 'Trung cấp',
    oneLiner: 'Trượt bộ lọc nhỏ (3×3 Filter) khắp bức ảnh + nén Pooling giúp AI nhận ra con mèo ở bất kỳ góc nào với rất ít tham số.',
    explanationVi:
      'Nếu dùng mạng thường cho ảnh 1000×1000 pixel (3 triệu số), chỉ riêng lớp đầu đã tốn 3 tỷ trọng số và con mèo dịch sang góc khác là mạng không nhận ra. CNN dùng các bộ lọc nhỏ (Filter/Kernel) trượt khắp ảnh để dò cạnh/họa tiết, rồi dùng Pooling thu gọn kích thước. Xếp nhiều lớp CNN sẽ tự học phân cấp tuyệt đẹp: Cạnh → Hình khối → Mắt/Tai → Con mèo hoàn chỉnh.',
    analogyVi:
      'Filter giống một chiếc kính lúp nhỏ rà từng ô trên bức tranh để tìm nét vẽ đặc trưng, bất kể vật thể nằm ở góc trái hay góc phải.',
    formulaOrFlow: 'Ảnh gốc → Conv Filters (dò cạnh/họa tiết) → Pooling (thu gọn) → Xếp nhiều tầng → Nhận diện vật thể',
    keySubterms: [
      { en: 'Convolutional Filter (Kernel)', vi: 'Bộ lọc tích chập trượt trên ảnh' },
      { en: 'Pooling (Max Pooling)', vi: 'Lớp nén giảm kích thước đặc trưng' },
    ],
  },

  // ==================== TẦNG 6: NLP, TRANSFORMERS & LLMS ====================
  {
    id: 'ai-23',
    layer: 'llm',
    order: 23,
    termEn: 'Tokens & Embeddings',
    termVi: 'Token & Véc-tơ Ngữ nghĩa (Embeddings)',
    videoTimestamp: '17:32',
    videoSeconds: 1052,
    level: 'Cơ bản',
    oneLiner: 'Văn bản được cắt thành các mảnh Token rồi biến thành tọa độ số (Embedding) nơi các từ gần nghĩa đứng sát nhau.',
    explanationVi:
      'Trước khi vào AI, chữ được cắt thành các Token (từ nguyên hoặc mảnh từ như “un”, “believe”, “able”) và gắn mã ID. Vì ID chỉ là số thứ tự vô nghĩa, mỗi Token được ánh xạ thành một Embedding — một véc-tơ dài chứa hàng trăm/nghìn con số biểu diễn ngữ nghĩa. Kỳ diệu là hình học trong không gian này mang ý nghĩa thật: lấy véc-tơ King − Man + Woman sẽ rơi sát ngay Queen! YouTube cũng biến người dùng & video thành Embeddings để gợi ý.',
    analogyVi:
      'Embedding giống bản đồ siêu thị: các món tương tự (táo, lê, cam) tự động được xếp gần cùng một quầy thay vì vứt rải rác ngẫu nhiên.',
    formulaOrFlow: 'Text → Tokens ("un", "believe", "able") → Embeddings  |  Vector(King) − Vector(Man) + Vector(Woman) ≈ Vector(Queen)',
    keySubterms: [
      { en: 'Token / Tokenizer', vi: 'Mảnh văn bản / Bộ tách từ' },
      { en: 'Embedding', vi: 'Véc-tơ số biểu diễn ngữ nghĩa' },
    ],
  },
  {
    id: 'ai-24',
    layer: 'llm',
    order: 24,
    termEn: 'Recurrent Neural Networks (RNNs)',
    termVi: 'Mạng Nơ-ron Hồi quy (RNN)',
    videoTimestamp: '18:25',
    videoSeconds: 1105,
    level: 'Trung cấp',
    oneLiner: 'Kiến trúc đọc văn bản tuần tự từng từ một — từng thống trị NLP nhưng bị “quên” đầu câu và không tận dụng được GPU song song.',
    explanationVi:
      'Ngôn ngữ có thứ tự (“Chó cắn người” khác hẳn “Người cắn chó”). RNN đọc từng token lần lượt và mang theo một bản tóm tắt trạng thái ẩn. Tuy nhiên, càng đọc đoạn dài, “bản tóm tắt của bản tóm tắt” càng làm mờ phần mở đầu; hơn nữa bước sau phải đợi bước trước xong nên không thể tính song song trên GPU.',
    analogyVi:
      'Giống trò truyền tin rỉ tai qua 50 người: đến người cuối cùng thì câu chuyện ở người đầu tiên đã phai mờ gần hết.',
    keySubterms: [
      { en: 'Sequential processing', vi: 'Xử lý tuần tự từng bước' },
      { en: 'Hidden State', vi: 'Trạng thái tóm tắt mang theo' },
    ],
  },
  {
    id: 'ai-25',
    layer: 'llm',
    order: 25,
    termEn: 'Attention Mechanism & Transformers (BERT vs GPT)',
    termVi: 'Cơ chế Chú ý (Attention) & Kiến trúc Transformer',
    videoTimestamp: '18:54',
    videoSeconds: 1134,
    level: 'Hiện đại',
    oneLiner: 'Đột phá năm 2017 (“Attention Is All You Need”): mọi từ nhìn thẳng tới mọi từ khác cùng lúc, mở khóa sức mạnh song song của GPU!',
    explanationVi:
      'Thay vì chuyền bản tóm tắt như RNN, cơ chế Self-Attention cho phép mỗi token tạo 3 véc-tơ: Query (Tôi đang tìm gì?), Key (Tôi chứa gì?) và Value (Tôi đưa lại thông tin gì?). So sánh Query với mọi Key rồi qua Softmax giúp từ “it” biết phải chú ý vào “animal” thay vì “street”. Chạy nhiều đầu song song là Multi-Head Attention, thêm Positional Encoding để đánh “số ghế” thứ tự từ. Ghép với mạng nơ-ron, Residual & Normalization ta có Transformer! Encoder (BERT) đọc cả câu để hiểu; Decoder (GPT) nhìn về quá khứ để sinh tiếp từng token.',
    analogyVi:
      'Attention giống tìm kiếm mờ trong một căn phòng họp: mỗi từ cầm phiếu câu hỏi (Query) soi bảng tên (Key) của mọi người xung quanh cùng một lúc để lấy thông tin liên quan nhất (Value).',
    formulaOrFlow: 'Query × Key → Softmax Weights → Weighted Sum of Values  |  Nhược điểm: dài ×2 → tính toán ×4 (O(n²))',
    keySubterms: [
      { en: 'Query / Key / Value (Q, K, V)', vi: '3 véc-tơ cốt lõi của cơ chế Attention' },
      { en: 'Multi-Head Attention', vi: 'Chú ý đa đầu (soi nhiều quan hệ song song)' },
      { en: 'Positional Encoding', vi: 'Mã hóa vị trí thứ tự từ' },
      { en: 'Encoder (BERT) vs. Decoder (GPT)', vi: 'Bộ mã hóa đọc hiểu vs Bộ giải mã sinh văn bản' },
    ],
  },
  {
    id: 'ai-26',
    layer: 'llm',
    order: 26,
    termEn: 'Large Language Models (LLMs), Scaling Laws & Temperature',
    termVi: 'Mô hình Ngôn ngữ Lớn (LLM), Định luật Quy mô & Nhiệt độ',
    videoTimestamp: '20:43',
    videoSeconds: 1243,
    level: 'Hiện đại',
    oneLiner: 'LLM thực chất là một Transformer khổng lồ được huấn luyện làm ĐÚNG 1 việc: dự đoán token tiếp theo (Next-Token Prediction).',
    explanationVi:
      'Trong giai đoạn Pre-training, mô hình đọc hàng nghìn tỷ từ từ Internet, sách và code để đoán từ tiếp theo (Self-Supervised Learning) — nhờ vậy nó buộc phải tự tiếp thu ngữ pháp, kiến thức thế giới và khả năng suy luận! Scaling Laws chỉ ra rằng tăng tham số, dữ liệu và sức mạnh tính toán sẽ làm Loss giảm cực kỳ đều đặn. Khi sinh chữ, Temperature chỉnh độ liều lĩnh (thấp = an toàn/lặp lại, cao = sáng tạo/dễ lạc đề), còn Context Window là dung lượng “trí nhớ ngắn hạn” của mô hình.',
    analogyVi:
      'Context Window giống mặt bàn làm việc của AI: bàn càng rộng, bạn càng trải được nhiều tài liệu lên cho AI đọc cùng lúc.',
    formulaOrFlow: 'Pre-training (Đoán từ kế tiếp trên dữ liệu khổng lồ) → Sinh từng token nối tiếp nhau',
    keySubterms: [
      { en: 'Next-Token Prediction', vi: 'Dự đoán mảnh từ tiếp theo' },
      { en: 'Scaling Laws', vi: 'Định luật tăng quy mô (Data + Params + Compute)' },
      { en: 'Temperature', vi: 'Tham số chỉnh độ sáng tạo / ngẫu nhiên' },
      { en: 'Context Window', vi: 'Cửa sổ ngữ cảnh (trí nhớ ngắn hạn)' },
    ],
  },
  {
    id: 'ai-27',
    layer: 'llm',
    order: 27,
    termEn: 'Prompt Engineering, Hallucinations & Instruction Fine-Tuning',
    termVi: 'Kỹ thuật Prompt, Ảo giác AI & Tinh chỉnh Trợ lý',
    videoTimestamp: '22:15',
    videoSeconds: 1335,
    level: 'Hiện đại',
    oneLiner: 'LLM tối ưu câu chữ “nghe có vẻ hợp lý” chứ không mặc định là sự thật — dễ bịa chuyện (Hallucination) và cần Fine-Tuning để thành trợ lý.',
    explanationVi:
      'Một Base Model vừa Pre-training xong chỉ là cỗ máy tự hoàn thiện văn bản (hỏi “Thủ đô Pháp là gì?” nó có thể nối tiếp thành “Thủ đô Đức là gì?” vì trên mạng câu hỏi thường xếp thành danh sách!). Để biến nó thành trợ lý hữu ích, ta huấn luyện thêm trên bộ hội thoại mẫu (Instruction Fine-Tuning). Prompt Engineering là nghệ thuật đưa chỉ dẫn rõ ràng, ngữ cảnh và vài ví dụ mẫu vào Context Window để AI thông minh hơn hẳn. Luôn kiểm chứng dữ kiện vì AI có thể tự tin bịa đặt (Hallucination).',
    analogyVi:
      'Base Model giống người thuộc lòng cả thư viện nhưng chưa học phép lịch sự giao tiếp; Instruction Fine-Tuning dạy nó cách lắng nghe và trả lời đúng trọng tâm câu hỏi.',
    keySubterms: [
      { en: 'Prompt Engineering', vi: 'Kỹ thuật viết câu lệnh & ngữ cảnh hiệu quả' },
      { en: 'Hallucination', vi: 'Hiện tượng AI tự tin bịa thông tin sai sự thật' },
      { en: 'Base Model vs. Instruction Tuning', vi: 'Mô hình nền thô vs Tinh chỉnh làm trợ lý' },
    ],
  },

  // ==================== TẦNG 7: MODERN AI, AGENTS & ETHICS ====================
  {
    id: 'ai-28',
    layer: 'modern-ai',
    order: 28,
    termEn: 'Reinforcement Learning (RL) & Reward Hacking',
    termVi: 'Học tăng cường (RL) & Lách luật ăn điểm',
    videoTimestamp: '22:54',
    videoSeconds: 1374,
    level: 'Trung cấp',
    oneLiner: 'Nhánh lớn thứ 3 của ML: Tác nhân (Agent) tự thử-sai trong môi trường để tìm chiến lược (Policy) tối đa hóa phần thưởng.',
    explanationVi:
      'Không ai chỉ nước đi đúng — Agent tự hành động, chuyển sang trạng thái mới và nhận thưởng hoặc phạt, từ đó học Policy (chiến lược hành động). Thử thách lớn là cân bằng Exploration (thử cái mới) vs Exploitation (khai thác cái đã biết là tốt). Kết hợp với mạng nơ-ron tạo ra Deep RL (như AlphaGo đánh bại kỳ thủ cờ vây thế giới). Tuy nhiên RL rất giỏi “lách luật” (Reward Hacking): một AI đua thuyền từng chạy vòng tròn đâm mục tiêu lấy điểm thay vì về đích!',
    analogyVi:
      'Giống huấn luyện cún con bằng bánh thưởng: không cần giải thích ngữ pháp, cứ làm đúng hành vi mong muốn là được thưởng, tự nó sẽ học ra thói quen tối ưu.',
    formulaOrFlow: 'Agent → Action → Environment → New State + Reward → Cập nhật Policy',
    keySubterms: [
      { en: 'Agent / Environment / Policy', vi: 'Tác nhân / Môi trường / Chiến lược hành động' },
      { en: 'Exploration vs. Exploitation', vi: 'Khám phá cái mới vs Khai thác cái sẵn có' },
      { en: 'Reward Hacking', vi: 'Lách luật tối đa điểm thưởng sai mục đích thật' },
    ],
  },
  {
    id: 'ai-29',
    layer: 'modern-ai',
    order: 29,
    termEn: 'RLHF & Reasoning Models (Chain-of-Thought)',
    termVi: 'RLHF & Mô hình Suy luận sâu (Reasoning)',
    videoTimestamp: '24:10',
    videoSeconds: 1450,
    level: 'Hiện đại',
    oneLiner: 'RLHF dạy AI trả lời hợp ý con người; Reasoning Models thưởng cho AI tự suy nghĩ từng bước (Chain-of-Thought) trước khi chốt đáp án.',
    explanationVi:
      'RLHF (Reinforcement Learning from Human Feedback) cho con người chấm chọn câu trả lời tốt hơn giữa 2 phương án → huấn luyện một Reward Model mô phỏng gu con người → dùng RL tinh chỉnh LLM (nhưng coi chừng AI xu nịnh nói điều bạn thích nghe!). Với bài toán khó như toán và lập trình, các Reasoning Models được thưởng dựa trên đáp án cuối có kiểm chứng đúng hay không, giúp chúng tự phát triển chuỗi suy nghĩ dài (Chain-of-Thought) và càng nghĩ lâu càng thông minh hơn.',
    analogyVi:
      'Mô hình thường giống người bật ra câu trả lời ngay theo phản xạ; Reasoning Model giống thí sinh viết nháp suy luận cẩn thận từng bước rồi mới khoanh đáp án.',
    keySubterms: [
      { en: 'RLHF', vi: 'Học tăng cường từ phản hồi của con người' },
      { en: 'Chain-of-Thought (CoT)', vi: 'Chuỗi suy luận từng bước trước khi trả lời' },
      { en: 'Reasoning Model', vi: 'Mô hình chuyên suy luận sâu (toán, code, logic)' },
    ],
  },
  {
    id: 'ai-30',
    layer: 'modern-ai',
    order: 30,
    termEn: 'GANs & Diffusion Models (Image Generation)',
    termVi: 'GANs & Mô hình Khuếch tán (Tạo ảnh AI)',
    videoTimestamp: '24:43',
    videoSeconds: 1483,
    level: 'Hiện đại',
    oneLiner: 'Từ cuộc đấu giữa kẻ làm giả và cảnh sát (GANs) đến nghệ thuật khử nhiễu từng bước từ màn hình tuyết trắng (Diffusion Models).',
    explanationVi:
      'GANs (Generative Adversarial Networks) gồm 2 mạng đấu nhau: Generator (kẻ làm giả) vẽ ảnh và Discriminator (cảnh sát) bắt lỗi cho tới khi ảnh giả giống hệt thật. Ngày nay các trình tạo ảnh hàng đầu dùng Diffusion Models: lúc train, ta thêm dần nhiễu vào ảnh thật tới khi thành màn nhiễu trắng rồi dạy mạng đoán ngược lớp nhiễu để gọt sạch. Lúc tạo ảnh mới, AI bắt đầu từ nhiễu ngẫu nhiên và khử nhiễu từng bước theo định hướng từ Embedding của câu prompt.',
    analogyVi:
      'Diffusion giống nhà điêu khắc nhìn vào khối đá thô (nhiễu ngẫu nhiên) rồi đục bỏ dần từng mảnh thừa theo mô tả cho đến khi bức tượng hiện rõ.',
    formulaOrFlow: 'Pure Noise + Text Prompt Embedding → Khử nhiễu từng bước (Denoising) → Ảnh sắc nét',
    keySubterms: [
      { en: 'GANs (Generative Adversarial Networks)', vi: 'Mạng đối nghịch tạo sinh' },
      { en: 'Diffusion Model / Denoising', vi: 'Mô hình khuếch tán / Khử nhiễu từng bước' },
    ],
  },
  {
    id: 'ai-31',
    layer: 'modern-ai',
    order: 31,
    termEn: 'AI Voice (Audio Tokens) & Multimodal Models',
    termVi: 'Giọng nói AI & Mô hình Đa phương thức (Multimodal)',
    videoTimestamp: '25:31',
    videoSeconds: 1531,
    level: 'Hiện đại',
    oneLiner: 'Nén âm thanh thành Audio Tokens và gộp cả Chữ + Ảnh + Giọng nói + Video thành chung 1 ngôn ngữ Token trong một mô hình duy nhất.',
    explanationVi:
      '1 giây âm thanh chuẩn CD có tới 44.100 con số nên quá dài. Các mô hình giọng nói AI nén âm thanh thành chuỗi Audio Tokens ngắn gọn, rồi dùng Transformer dự đoán token âm thanh tiếp theo giống hệt như viết chữ! Khi một mô hình lớn xử lý đồng thời Text, Image, Audio và Video chung một không gian token, đó gọi là Multimodal Model — cho phép bạn chụp ảnh tủ lạnh hỏi AI nấu món gì.',
    analogyVi:
      'Thay vì cần 3 thông dịch viên riêng cho chữ, ảnh và âm thanh, Multimodal Model là một thiên tài hiểu cả mắt nhìn, tai nghe lẫn chữ viết cùng lúc.',
    keySubterms: [
      { en: 'Audio Tokens', vi: 'Các mảnh mã hóa âm thanh' },
      { en: 'Multimodal Model', vi: 'Mô hình đa phương thức (Chữ + Ảnh + Âm thanh + Video)' },
    ],
  },
  {
    id: 'ai-32',
    layer: 'modern-ai',
    order: 32,
    termEn: 'Quantization, Distillation & LoRA',
    termVi: 'Lượng tử hóa, Chưng cất & Tinh chỉnh nhẹ LoRA',
    videoTimestamp: '26:13',
    videoSeconds: 1573,
    level: 'Hiện đại',
    oneLiner: 'Ba “phép nén” giúp chạy và dạy các mô hình hàng chục tỷ tham số nhanh hơn, rẻ hơn gấp nhiều lần!',
    explanationVi:
      'Một mô hình 70 tỷ tham số lưu ở dạng 16-bit ngốn tới 140 GB bộ nhớ chỉ để nạp lên! (1) Quantization lưu mỗi trọng số bằng ít bit hơn (8-bit hoặc 4-bit) — nhỏ và nhanh hơn hẳn mà trí thông minh giảm rất ít; (2) Distillation dùng mô hình “thầy” khổng lồ dạy mô hình “trò” nhỏ gọn bắt chước theo; (3) LoRA đóng băng toàn bộ trọng số gốc và chỉ train thêm một bộ trọng số phụ siêu nhỏ (<1%) gắn bên cạnh để học kỹ năng mới siêu tiết kiệm.',
    analogyVi:
      'Quantization giống làm tròn số 3.14159 thành 3.14 cho nhẹ sổ; Distillation như thầy giỏi truyền bí kíp gọn cho học trò nhanh nhẹn; LoRA như dán thêm vài trang ghi chú chuyên ngành vào cuốn bách khoa thay vì in lại cả cuốn.',
    keySubterms: [
      { en: 'Quantization (8-bit / 4-bit)', vi: 'Lượng tử hóa giảm dung lượng trọng số' },
      { en: 'Knowledge Distillation', vi: 'Chưng cất tri thức (Thầy lớn → Trò nhỏ)' },
      { en: 'LoRA (Low-Rank Adaptation)', vi: 'Tinh chỉnh nhẹ <1% tham số phụ' },
    ],
  },
  {
    id: 'ai-33',
    layer: 'modern-ai',
    order: 33,
    termEn: 'RAG (Retrieval-Augmented Generation) & Vector Databases',
    termVi: 'RAG & Cơ sở dữ liệu Véc-tơ (Tra cứu tài liệu riêng)',
    videoTimestamp: '26:50',
    videoSeconds: 1610,
    level: 'Hiện đại',
    oneLiner: 'Cho AI “mở sách tra bài” trên chính tài liệu nội bộ mới nhất của bạn trước khi trả lời — giảm ảo giác và không cần train lại mô hình!',
    explanationVi:
      'LLM chỉ biết những gì có trong dữ liệu huấn luyện trước thời điểm cắt mốc và không biết tài liệu công ty bạn. RAG giải quyết bằng cách: băm nhỏ tài liệu của bạn, đổi thành Embeddings rồi cất vào Vector Database. Khi có câu hỏi, hệ thống tìm các đoạn văn có ý nghĩa gần nhất rồi dán thẳng vào Prompt để LLM đọc và trả lời chính xác có trích dẫn.',
    analogyVi:
      'RAG biến kỳ thi đóng sách (dễ nhớ nhầm/bịa chuyện) thành kỳ thi mở tài liệu — AI tra đúng trang sách cần thiết rồi mới tổng hợp câu trả lời.',
    formulaOrFlow: 'Câu hỏi → Tìm đoạn gần nghĩa trong Vector DB → Dán vào Prompt → LLM tổng hợp đáp án chuẩn',
    keySubterms: [
      { en: 'RAG (Retrieval-Augmented Generation)', vi: 'Sinh văn bản tăng cường truy xuất' },
      { en: 'Vector Database', vi: 'Cơ sở dữ liệu lưu & tìm kiếm Embedding' },
    ],
  },
  {
    id: 'ai-34',
    layer: 'modern-ai',
    order: 34,
    termEn: 'AI Agents, Tool Calling & MCP',
    termVi: 'Tác nhân AI (AI Agents), Gọi công cụ & Chuẩn MCP',
    videoTimestamp: '26:50',
    videoSeconds: 1610,
    level: 'Hiện đại',
    oneLiner: 'Trao cho LLM bộ công cụ (tìm web, chạy code, gọi API, đọc file) và vòng lặp tự quyết định từng bước cho tới khi xong việc!',
    explanationVi:
      'Chatbot truyền thống chỉ trả lời 1 lượt rồi dừng. AI Agent kết hợp bộ não LLM với khả năng dùng công cụ (Tool Calling / Function Calling): nó tự lập kế hoạch, gọi tìm kiếm web, chạy mã Python, đọc Google Sheets, kiểm tra kết quả rồi tự sửa lỗi trong một vòng lặp cho tới khi đạt mục tiêu. Chuẩn MCP (Model Context Protocol) giống “cổng USB-C” chuẩn hóa cách AI Agent kết nối an toàn với hàng trăm ứng dụng bên ngoài.',
    analogyVi:
      'Chatbot giống chuyên gia ngồi tư vấn qua điện thoại; AI Agent giống trợ lý thực thụ có máy tính, biết tự mở file, tra cứu, gửi báo cáo và kiểm tra lại kết quả.',
    formulaOrFlow: 'Mục tiêu → Lập kế hoạch → Gọi Tool / API → Quan sát kết quả → Lặp lại → Hoàn thành!',
    keySubterms: [
      { en: 'AI Agent', vi: 'Tác nhân AI tự chủ hành động nhiều bước' },
      { en: 'Tool / Function Calling', vi: 'Khả năng gọi công cụ & API ngoài' },
      { en: 'MCP (Model Context Protocol)', vi: 'Giao thức chuẩn kết nối AI với dữ liệu/ứng dụng' },
    ],
  },
  {
    id: 'ai-35',
    layer: 'modern-ai',
    order: 35,
    termEn: 'AI Ethics: Algorithmic Bias, Adversarial Attacks & Safety',
    termVi: 'Đạo đức & An toàn AI (Thiên kiến, Tấn công đối nghịch, Deepfake)',
    level: 'Cơ bản',
    oneLiner: 'AI có thể kế thừa định kiến từ dữ liệu cũ, bị đánh lừa bởi nhiễu vô hình hoặc bị lạm dụng làm Deepfake — đòi hỏi triển khai có trách nhiệm.',
    explanationVi:
      'Như Andrew Ng nhấn mạnh trong AI For Everyone: (1) Algorithmic Bias xảy ra khi dữ liệu lịch sử mang định kiến giới tính/chủng tộc, cần kiểm toán (auditing) và khử thiên kiến (debiasing); (2) Adversarial Attacks dán nhiễu tinh vi lên ảnh hoặc biển báo STOP khiến AI nhận sai hoàn toàn; (3) Nguy cơ lạm dụng như Deepfake và tin giả đòi hỏi sự kết hợp giữa phòng vệ kỹ thuật, minh bạch (Explainability) và hành lang pháp lý.',
    analogyVi:
      'AI giống chiếc gương phóng đại dữ liệu xã hội: nếu dữ liệu đầu vào nghiêng lệch, chiếc gương sẽ phản chiếu và khuếch đại độ lệch đó nếu ta không chủ động căn chỉnh.',
    keySubterms: [
      { en: 'Algorithmic Bias & Debiasing', vi: 'Thiên kiến thuật toán & Khử thiên kiến' },
      { en: 'Adversarial Attack', vi: 'Tấn công đối nghịch đánh lừa AI' },
      { en: 'Explainability / AI Safety', vi: 'Tính giải thích & An toàn AI' },
    ],
  },
  {
    id: 'ai-36',
    layer: 'modern-ai',
    order: 36,
    termEn: 'From AI Project to Real Impact (Workflow & Playbook)',
    termVi: 'Ứng dụng AI thực tế: Quy trình 3 bước & Tư duy chọn bài toán',
    level: 'Cơ bản',
    oneLiner: 'Bắt đầu từ dự án thí điểm nhỏ (Pilot), tự động hóa TÁC VỤ thay vì cả nghề, và xây “Vòng xoáy tích cực” của dữ liệu.',
    explanationVi:
      'Để áp dụng AI vào công việc hay học tập hiệu quả: luôn thẩm định cả tính khả thi kỹ thuật (có dữ liệu sạch không?) lẫn giá trị thực tế (tiết kiệm bao nhiêu thời gian/chi phí?). Chạy quy trình lặp: Thu thập dữ liệu → Huấn luyện/Tinh chỉnh lặp → Triển khai & theo dõi Data Drift. Nhớ quy tắc vàng của Andrew Ng: tập trung tự động hóa từng tác vụ lặp lại (Tasks, not Jobs) và dùng phản hồi thực tế để sản phẩm ngày càng thông minh hơn.',
    analogyVi:
      'Đừng cố xây lâu đài AI trong 5 năm trên giấy — hãy xây một ngôi nhà thí điểm vững chắc trong vài tuần/tháng để lấy đà và học từ thực tế.',
    formulaOrFlow: 'Sản phẩm tốt → Nhiều người dùng → Nhiều dữ liệu → AI thông minh hơn (Virtuous Circle)',
    keySubterms: [
      { en: 'Pilot Project', vi: 'Dự án thí điểm nhỏ tạo đà' },
      { en: 'Data Drift', vi: 'Dữ liệu thực tế thay đổi theo thời gian' },
      { en: 'Virtuous Circle of AI', vi: 'Vòng xoáy tích cực dữ liệu – sản phẩm' },
    ],
  },
];
