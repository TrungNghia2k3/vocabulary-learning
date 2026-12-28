import type { AiLayerId } from './aiConceptsData';

export interface AiPracticeLab {
  id: string;
  level: 'Khởi động (15–30p)' | 'Thực chiến (1–2h)' | 'Dự án Mini';
  title: string;
  datasetOrTool: string;
  stepsVi: string[];
  expectedOutcomeVi: string;
}

export interface AiLayerPracticeGuide {
  layerId: AiLayerId;
  realWorldSummaryVi: string;
  realWorldExamples: string[];
  techStack: string[];
  /** Practical workflow / how engineers actually apply this layer */
  workflowStepsVi: string[];
  /** 4 progressive hands-on labs with persistent checklist IDs */
  labs: AiPracticeLab[];
  /** Copy-and-run Python/Colab starter code illustrating this layer in action */
  starterCodeTitle: string;
  starterCode: string;
  /** How to train & deepen understanding beyond just reading theory */
  deepMasteryTipsVi: string[];
  /** Concrete sign that you truly mastered this layer */
  graduationCheckVi: string;
  /** Optional link to companion hubs in this app */
  relatedAppHub?: 'python' | 'pandas';
}

export const AI_LAYER_PRACTICE: Record<AiLayerId, AiLayerPracticeGuide> = {
  // ==================== TẦNG 1: NỀN TẢNG AI & DỮ LIỆU ====================
  foundations: {
    layerId: 'foundations',
    realWorldSummaryVi:
      'Trong doanh nghiệp, 70% thành bại của dự án AI nằm ở bước định nghĩa đúng bài toán (có thật sự cần ML hay chỉ cần if/else?) và biến dữ liệu thô (CSV, ảnh, văn bản, log người dùng) thành bảng số sạch (Features X & Label y).',
    realWorldExamples: [
      'Ngân hàng chấm điểm tín dụng: biến lịch sử giao dịch, thu nhập, tuổi thành ma trận số X và nhãn vỡ nợ (0/1) y.',
      'Thương mại điện tử dự đoán hủy đơn: thu thập log hành vi (số lần hủy trước đó, giá trị đơn, khoảng cách giao) để tạo dataset sạch.',
      'Y tế phân loại ảnh X-quang: biến từng tấm ảnh thành ma trận pixel 0–255 kèm nhãn bác sĩ chẩn đoán.',
    ],
    techStack: ['Python 3', 'Jupyter / Google Colab', 'Pandas', 'NumPy', 'Matplotlib / Seaborn', 'Kaggle Datasets'],
    workflowStepsVi: [
      '1. Xác định rõ Input (X) là gì, Output cần dự đoán (y) là gì — và kiểm tra xem bài toán có đủ ví dụ lịch sử không.',
      '2. Tải dữ liệu thật (CSV/JSON/Ảnh), chạy EDA khám phá: shape, cột thiếu NaN, phân bố giá trị, giá trị ngoại lai.',
      '3. Số hóa mọi dữ liệu không phải số: chữ phân loại -> One-Hot Encoding; ngày tháng -> năm/tháng/thứ; ảnh -> mảng pixel chuẩn hóa [0, 1].',
      '4. Tách rạch ròi tập Train (70–80%) và tập Test (20–30%) ngay từ đầu trước khi biến đổi để tránh rò rỉ dữ liệu (Data Leakage).',
    ],
    labs: [
      {
        id: 'lab-1-1',
        level: 'Khởi động (15–30p)',
        title: 'Khám phá & Số hóa bảng dữ liệu Titanic bằng Pandas',
        datasetOrTool: 'Titanic CSV (Kaggle / Seaborn) + Pandas',
        stepsVi: [
          'Đọc file Titanic bằng pd.read_csv(), kiểm tra df.info() và df.isna().sum().',
          'Điền tuổi thiếu (Age) bằng median, xóa cột Cabin bị thiếu quá nhiều.',
          'Biến cột chữ Sex ("male"/"female") và Embarked thành cột số 0/1 bằng pd.get_dummies().',
        ],
        expectedOutcomeVi: 'Thu được ma trận X hoàn toàn là số (0 ô NaN) và cột nhãn y = Survived sẵn sàng cho ML.',
      },
      {
        id: 'lab-1-2',
        level: 'Khởi động (15–30p)',
        title: 'Tự tay biến 1 tấm ảnh thật thành ma trận NumPy',
        datasetOrTool: 'Pillow (PIL) / OpenCV + NumPy',
        stepsVi: [
          'Tải 1 tấm ảnh bất kỳ vào Colab, đọc bằng PIL.Image.open() rồi chuyển sang np.array(img).',
          'In ra img_arr.shape (cao, rộng, 3 kênh RGB), min/max pixel, rồi chia cho 255.0 để chuẩn hóa về [0, 1].',
          'Thử cắt (slice) 1 góc ảnh hoặc đổi sang ảnh xám (mean theo axis=2) và vẽ lại bằng plt.imshow().',
        ],
        expectedOutcomeVi: 'Hiểu tận mắt máy tính "nhìn" ảnh chỉ là một khối 3 chiều toàn con số float.',
      },
      {
        id: 'lab-1-3',
        level: 'Thực chiến (1–2h)',
        title: 'Luyện 20 bài gõ code nền tảng Python & Pandas trong app',
        datasetOrTool: 'Tab "Python & Gõ Code" + "Học Pandas" trong VocabStudio',
        stepsVi: [
          'Chuyển sang tab Python & Gõ Code, hoàn thành tối thiểu 10 bài Python Core + 10 bài Pandas.',
          'Thử bật chế độ "Ẩn code tự nhớ" ở các bài read_csv, isna().sum(), fillna(), get_dummies().',
        ],
        expectedOutcomeVi: 'Gõ phản xạ nhanh quy trình đọc – làm sạch – tách X, y mà không cần tra Google mỗi dòng.',
      },
      {
        id: 'lab-1-4',
        level: 'Dự án Mini',
        title: 'Tự xây Notebook EDA hoàn chỉnh trên 1 dataset bạn thích',
        datasetOrTool: 'House Prices / Netflix Movies / Pokémon CSV',
        stepsVi: [
          'Chọn 1 file CSV thực tế, tự đặt ra 5 câu hỏi nghiệp vụ (vd: yếu tố nào tương quan mạnh nhất với giá nhà?).',
          'Dùng groupby, corr(), biểu đồ phân bố để trả lời cả 5 câu hỏi và xuất ra file clean_dataset.csv.',
        ],
        expectedOutcomeVi: '1 file Notebook trình bày sạch đẹp chứng minh bạn biết biến dữ liệu thô thành tri thức.',
      },
    ],
    starterCodeTitle: 'Pipeline Số hóa & Chuẩn bị Dataset mẫu (chạy ngay trên Colab)',
    starterCode: `import pandas as pd
from sklearn.model_selection import train_test_split

# 1. Tạo hoặc đọc dữ liệu thô
df = pd.DataFrame({
    "area_m2": [50, 80, 120, None, 95, 60],
    "district": ["Q1", "Q7", "Q1", "Q7", "Q3", "Q3"],
    "price_vnd": [3.2, 4.5, 8.1, 5.0, 6.2, 3.8],
})

# 2. Làm sạch NaN & số hóa cột chữ (One-Hot Encoding)
df["area_m2"] = df["area_m2"].fillna(df["area_m2"].median())
df_num = pd.get_dummies(df, columns=["district"], drop_first=True)

# 3. Tách Features (X), Label (y) và chia Train / Test
X = df_num.drop(columns=["price_vnd"])
y = df_num["price_vnd"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=42)
print("X_train:", X_train.shape, "| X_test:", X_test.shape)`,
    deepMasteryTipsVi: [
      'Đừng học lý thuyết suông rồi mới code: mỗi khái niệm (Feature, Label, Normalization) hãy mở Colab chạy thử ngay trên 10 dòng dữ liệu giả lập.',
      'Tập thói quen đặt câu hỏi "Dữ liệu này lấy ở đâu? Có bị thiếu hay sai lệch không?" trước khi nghĩ tới thuật toán cao siêu.',
    ],
    graduationCheckVi:
      'Bạn có thể nhận bất kỳ file CSV mới nào và trong 15 phút tự tay làm sạch NaN, mã hóa cột chữ, tách X/y và chia Train/Test mà không bị rò rỉ dữ liệu.',
    relatedAppHub: 'pandas',
  },

  // ==================== TẦNG 2: MÔ HÌNH & CÁCH MÁY TỰ HỌC ====================
  training: {
    layerId: 'training',
    realWorldSummaryVi:
      'Hiểu bản chất Loss Function và Gradient Descent giúp bạn biết TẠI SAO mô hình không hội tụ, tại sao Loss nhảy loạn (learning rate quá lớn) hoặc kẹt cứng không giảm (learning rate quá nhỏ) khi huấn luyện thực tế.',
    realWorldExamples: [
      'Dự báo doanh thu & giá bất động sản bằng Linear Regression (học trọng số w cho từng yếu tố diện tích, vị trí).',
      'Tinh chỉnh Learning Rate & Batch Size khi train mạng nơ-ron: chỉ chỉnh đúng LR có thể rút thời gian train từ 10 giờ xuống 1 giờ.',
      'Chọn đúng Loss Function theo bài toán: MSE cho dự đoán giá nhà, Cross-Entropy cho phân loại ảnh/văn bản.',
    ],
    techStack: ['NumPy', 'Matplotlib', 'Scikit-Learn (SGDRegressor, LinearRegression)', 'PyTorch Optimizers (SGD, Adam)'],
    workflowStepsVi: [
      '1. Khởi tạo tham số mô hình (w, b) ngẫu nhiên hoặc bằng 0.',
      '2. Chạy Forward: tính dự đoán y_hat = w*x + b và đo sai số bằng hàm Loss (MSE).',
      '3. Tính đạo hàm (Gradient) của Loss theo w và b để biết hướng nào làm sai số giảm xuống.',
      '4. Cập nhật w = w - lr * grad_w lặp đi lặp lại qua nhiều Epoch và vẽ biểu đồ đường cong Loss theo từng bước để quan sát.',
    ],
    labs: [
      {
        id: 'lab-2-1',
        level: 'Khởi động (15–30p)',
        title: 'Tự viết Gradient Descent từ con số 0 chỉ bằng 15 dòng NumPy',
        datasetOrTool: 'NumPy + Matplotlib (không dùng thư viện ML)',
        stepsVi: [
          'Tạo dữ liệu giả y = 3*x + 2 kèm chút nhiễu ngẫu nhiên.',
          'Khởi tạo w = 0, b = 0; viết vòng lặp 100 bước tính MSE Loss, tính gradient và cập nhật w, b.',
          'Vẽ biểu đồ Loss giảm dần về 0 và kiểm chứng xem w có hội tụ về ~3, b về ~2 không!',
        ],
        expectedOutcomeVi: 'Tự mắt thấy máy tính "tự học" ra đúng con số 3 và 2 chỉ bằng phép trừ đạo hàm — khoảnh khắc vỡ òa nhất khi học ML!',
      },
      {
        id: 'lab-2-2',
        level: 'Khởi động (15–30p)',
        title: 'Thí nghiệm "phá hỏng" Learning Rate (quá nhỏ vs vừa vs quá lớn)',
        datasetOrTool: 'Bài code Lab 2.1 ở trên',
        stepsVi: [
          'Chạy lại bài Gradient Descent với 3 mức lr: 0.0001 (rất nhỏ), 0.05 (vừa đẹp), và 1.5 (quá lớn).',
          'Vẽ 3 đường cong Loss trên cùng 1 đồ thị để quan sát hiện tượng: bò chậm, giảm mượt, và bùng nổ thành NaN (Divergence).',
        ],
        expectedOutcomeVi: 'Nhận diện được ngay biểu hiện Learning Rate sai chỉ bằng cách nhìn biểu đồ Loss.',
      },
      {
        id: 'lab-2-3',
        level: 'Thực chiến (1–2h)',
        title: 'So sánh tốc độ hội tụ giữa SGD và Adam',
        datasetOrTool: 'Scikit-Learn / PyTorch + California Housing',
        stepsVi: [
          'Huấn luyện cùng 1 mô hình hồi quy với bộ tối ưu SGD cơ bản vs Adam (có momentum & adaptive LR).',
          'Thử thay đổi batch_size (16, 64, 512) và đo số epoch cần thiết để đạt cùng mức sai số.',
        ],
        expectedOutcomeVi: 'Hiểu vì sao Adam là lựa chọn mặc định số 1 trong hầu hết dự án Deep Learning hiện đại.',
      },
      {
        id: 'lab-2-4',
        level: 'Dự án Mini',
        title: 'Dự đoán giá nhà bằng Linear Regression & Phân tích trọng số w',
        datasetOrTool: 'Scikit-Learn fetch_california_housing',
        stepsVi: [
          'Chuẩn hóa dữ liệu bằng StandardScaler, huấn luyện LinearRegression().',
          'In ra bảng các hệ số model.coef_ gắn với tên cột để giải thích yếu tố nào đẩy giá nhà tăng mạnh nhất.',
        ],
        expectedOutcomeVi: 'Biết đọc hiểu và giải thích ý nghĩa thực tế đằng sau các tham số (parameters) mà mô hình học được.',
      },
    ],
    starterCodeTitle: 'Tự cài Gradient Descent 15 dòng bằng NumPy thuần',
    starterCode: `import numpy as np

# Dữ liệu thật ẩn quy luật: y = 3x + 2
X = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([5, 8, 11, 14, 17], dtype=float)

w, b, lr = 0.0, 0.0, 0.05
for epoch in range(200):
    y_pred = w * X + b
    loss = np.mean((y_pred - y) ** 2)              # MSE Loss
    dw = np.mean(2 * (y_pred - y) * X)             # Đạo hàm theo w
    db = np.mean(2 * (y_pred - y))                 # Đạo hàm theo b
    w -= lr * dw
    b -= lr * db

print(f"Học được: w={w:.3f}, b={b:.3f}, loss={loss:.6f}")`,
    deepMasteryTipsVi: [
      'Đừng sợ công thức đạo hàm — hãy chạy thử code NumPy 15 dòng ở trên và in giá trị w, b, loss sau mỗi 20 bước để thấy trực giác hình học của "đi xuống dốc".',
      'Khi train bất kỳ mô hình nào sau này, LUÔN vẽ đồ thị Loss theo Epoch — đó là "máy đo nhịp tim" của mô hình AI.',
    ],
    graduationCheckVi:
      'Bạn có thể tự giải thích sự khác nhau giữa Parameters (máy tự học) và Hyperparameters (người đặt trước), và biết cách xử lý khi Loss không giảm hoặc ra NaN.',
    relatedAppHub: 'python',
  },

  // ==================== TẦNG 3: HỌC CÓ GIÁM SÁT & ĐÁNH GIÁ ====================
  supervised: {
    layerId: 'supervised',
    realWorldSummaryVi:
      'Đây là tầng tạo ra giá trị kinh tế lớn nhất cho doanh nghiệp với dữ liệu bảng (Tabular Data): phát hiện gian lận, chấm điểm rủi ro, dự đoán khách hàng rời bỏ (Churn), dự báo nhu cầu — nơi Random Forest & XGBoost thống trị.',
    realWorldExamples: [
      'Phát hiện giao dịch thẻ gian lận (1% là lừa đảo): không thể dùng Accuracy mà phải tối ưu Recall & F1-Score để không bỏ sót kẻ gian.',
      'Dự đoán khách hàng sắp hủy gói cước (Telco Churn): dùng XGBoost + Feature Importance để biết lý do khách bỏ đi và tung ưu đãi giữ chân.',
      'Chấm điểm thi tự động / Phân loại email Spam: dùng Logistic Regression / Random Forest kết hợp K-Fold Cross-Validation.',
    ],
    techStack: ['Scikit-Learn', 'XGBoost / LightGBM', 'Pandas', 'Seaborn (Confusion Matrix)', 'Optuna / GridSearchCV'],
    workflowStepsVi: [
      '1. Luôn dựng một Baseline model cực đơn giản trước (LogisticRegression hoặc DecisionTree) để lấy mốc điểm chuẩn.',
      '2. Chọn ĐÚNG thước đo đánh giá: bài toán mất cân bằng lớp dùng Precision/Recall/F1/ROC-AUC thay vì chỉ nhìn Accuracy.',
      '3. Kiểm tra Overfitting bằng cách so sánh điểm Train vs điểm Validation/Cross-Validation (chênh lệch lớn = đang học vẹt!).',
      '4. Nâng cấp lên Random Forest / Gradient Boosting (XGBoost), tạo thêm đặc trưng mới (Feature Engineering) và tinh chỉnh Hyperparameters.',
    ],
    labs: [
      {
        id: 'lab-3-1',
        level: 'Khởi động (15–30p)',
        title: 'Chứng kiến Overfitting tận mắt với Decision Tree (max_depth)',
        datasetOrTool: 'Scikit-Learn load_breast_cancer + DecisionTreeClassifier',
        stepsVi: [
          'Train DecisionTreeClassifier với max_depth lần lượt là 1, 2, 3, 5, 10, None.',
          'Vẽ 2 đường Train Accuracy và Test Accuracy: thấy rõ ở depth=1 (Underfitting) và depth=None (Train 100% nhưng Test tụt = Overfitting).',
        ],
        expectedOutcomeVi: 'Ghi sâu hình ảnh đồ thị chữ U của Bias–Variance Tradeoff và biết cách cắt tỉa cây chống học vẹt.',
      },
      {
        id: 'lab-3-2',
        level: 'Khởi động (15–30p)',
        title: 'Phá bẫy Accuracy với Confusion Matrix, Precision, Recall & F1',
        datasetOrTool: 'Credit Card Fraud hoặc tạo dataset lệch 95% / 5% bằng make_classification',
        stepsVi: [
          'Tạo tập dữ liệu có 95% lớp 0 và chỉ 5% lớp 1 (mô phỏng phát hiện bệnh hiếm/gian lận).',
          'In confusion_matrix và classification_report — thấy một mô hình "đoán bừa toàn 0" vẫn đạt 95% Accuracy nhưng Recall = 0%!',
        ],
        expectedOutcomeVi: 'Không bao giờ bị đánh lừa bởi con số Accuracy cao giả tạo trong thực tế.',
      },
      {
        id: 'lab-3-3',
        level: 'Thực chiến (1–2h)',
        title: 'Đấu trường 4 mô hình bằng Pipeline + 5-Fold Cross-Validation',
        datasetOrTool: 'Titanic / Telco Churn + make_pipeline + cross_val_score',
        stepsVi: [
          'Đóng gói StandardScaler + Model vào make_pipeline() để loại bỏ hoàn toàn Data Leakage.',
          'Chạy 5-Fold CV so sánh 4 thuật toán: KNN, LogisticRegression, RandomForest và XGBoost trên cùng 1 bảng kết quả.',
        ],
        expectedOutcomeVi: 'Thành thạo quy trình so sánh mô hình công bằng, chuẩn kỹ sư ML thực thụ.',
      },
      {
        id: 'lab-3-4',
        level: 'Dự án Mini',
        title: 'Nộp bài đầu tiên lên cuộc thi Kaggle (Titanic hoặc House Prices)',
        datasetOrTool: 'Kaggle.com + XGBoost / RandomForest',
        stepsVi: [
          'Tạo ít nhất 3 đặc trưng mới (Feature Engineering, vd FamilySize = SibSp + Parch + 1).',
          'Tinh chỉnh siêu tham số bằng GridSearchCV, xuất file submission.csv và nộp lên Kaggle xem thứ hạng thật!',
        ],
        expectedOutcomeVi: 'Có trải nghiệm thi đấu & cải tiến điểm số thực tế trên Kaggle — cột mốc rất quan trọng của người học AI.',
      },
    ],
    starterCodeTitle: 'So sánh mô hình chuẩn công nghiệp với Pipeline + Cross-Validation',
    starterCode: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier

X, y = load_breast_cancer(return_X_y=True)

models = {
    "LogisticReg": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "RandomForest": RandomForestClassifier(n_estimators=200, max_depth=6, random_state=42),
}

for name, pipe in models.items():
    f1 = cross_val_score(pipe, X, y, cv=5, scoring="f1")
    print(f"{name:14s} | 5-Fold F1 = {f1.mean():.4f} ± {f1.std():.4f}")`,
    deepMasteryTipsVi: [
      'Luôn tuân thủ quy tắc "Error Analysis": in ra 10 mẫu mà mô hình dự đoán SAI nhất để xem chúng có điểm chung gì — cách này tăng điểm mạnh hơn thử 20 thuật toán bừa bãi.',
      'Với dữ liệu dạng bảng (CSV/SQL), hãy ưu tiên thử Random Forest / XGBoost / LightGBM trước khi nghĩ tới Deep Learning.',
    ],
    graduationCheckVi:
      'Bạn tự tin xây dựng một pipeline Scikit-Learn sạch sẽ không rò rỉ dữ liệu, chọn đúng metric (F1/AUC/RMSE), phát hiện và khắc phục được Overfitting.',
    relatedAppHub: 'python',
  },

  // ==================== TẦNG 4: KHÔNG GIÁM SÁT & TỰ GIÁM SÁT ====================
  unsupervised: {
    layerId: 'unsupervised',
    realWorldSummaryVi:
      'Ngoài đời thực, 90% dữ liệu KHÔNG có sẵn nhãn (vì thuê người gán nhãn cực đắt). Unsupervised & Transfer Learning giúp bạn tự gom nhóm khách hàng, phát hiện giao dịch bất thường, và mượn trí tuệ từ mô hình đã train sẵn (Pretrained Models) để giải bài toán của mình chỉ với vài trăm mẫu.',
    realWorldExamples: [
      'Marketing phân khúc khách hàng (Customer Segmentation): dùng K-Means gom thành nhóm VIP, nhóm săn sale, nhóm sắp rời bỏ.',
      'An ninh mạng & Giám sát nhà máy: dùng Isolation Forest phát hiện tín hiệu cảm biến hoặc giao dịch dị thường chưa từng thấy.',
      'Transfer Learning: lấy mô hình ảnh (ResNet/ViT) hoặc mô hình ngôn ngữ (PhoBERT/DeBERTa) có sẵn, chỉ tinh chỉnh nhẹ trên dữ liệu riêng của công ty.',
    ],
    techStack: ['Scikit-Learn (KMeans, PCA, IsolationForest)', 'UMAP / t-SNE', 'Hugging Face Hub', 'PyTorch / timm'],
    workflowStepsVi: [
      '1. Luôn chuẩn hóa thang đo (StandardScaler) trước khi chạy K-Means hoặc PCA vì cả hai đều dựa trên khoảng cách/phương sai!',
      '2. Với K-Means, dùng phương pháp Khuỷu tay (Elbow Method) và Silhouette Score để chọn số cụm K hợp lý.',
      '3. Dùng PCA nén dữ liệu nhiều chiều xuống 2D để trực quan hóa bằng biểu đồ scatter và đặt tên ý nghĩa kinh doanh cho từng cụm.',
      '4. Với ảnh/văn bản ít nhãn, tải Pretrained Model từ Hugging Face hoặc torchvision thay vì train lại từ con số 0.',
    ],
    labs: [
      {
        id: 'lab-4-1',
        level: 'Khởi động (15–30p)',
        title: 'Phân khúc khách hàng siêu thị bằng K-Means & Elbow Method',
        datasetOrTool: 'Mall Customers CSV + Scikit-Learn KMeans',
        stepsVi: [
          'Chuẩn hóa 2 cột Thu nhập & Điểm chi tiêu bằng StandardScaler.',
          'Chạy K từ 2 đến 8, vẽ biểu đồ Inertia (Elbow) để chọn K tối ưu (thường K=5).',
          'Vẽ scatter plot tô màu 5 cụm và đặt tên cho từng nhóm khách (vd: "Thu nhập cao – Chi tiêu mạnh").',
        ],
        expectedOutcomeVi: 'Biết cách biến kết quả thuật toán không giám sát thành báo cáo phân khúc dễ hiểu cho phòng kinh doanh.',
      },
      {
        id: 'lab-4-2',
        level: 'Khởi động (15–30p)',
        title: 'Giảm 64 chiều ảnh chữ số xuống 2D bằng PCA để nhìn bằng mắt thường',
        datasetOrTool: 'Scikit-Learn load_digits + PCA',
        stepsVi: [
          'Tải bộ ảnh chữ số viết tay 8x8 (64 chiều), nén xuống 2 chiều bằng PCA(n_components=2).',
          'Kiểm tra pca.explained_variance_ratio_ (giữ lại được bao nhiêu % thông tin) và vẽ bản đồ 2D các chữ số 0–9.',
        ],
        expectedOutcomeVi: 'Hiểu trực quan cách PCA giữ lại những trục chứa nhiều thông tin nhất để nén dữ liệu và tăng tốc ML.',
      },
      {
        id: 'lab-4-3',
        level: 'Thực chiến (1–2h)',
        title: 'Phát hiện dữ liệu bất thường bằng Isolation Forest',
        datasetOrTool: 'Scikit-Learn IsolationForest',
        stepsVi: [
          'Tạo dữ liệu bình thường + trộn thêm 3% điểm ngoại lai bất thường.',
          'Huấn luyện IsolationForest(contamination=0.03) không cần bất kỳ nhãn y nào và kiểm tra tỷ lệ bắt trúng điểm bất thường.',
        ],
        expectedOutcomeVi: 'Nắm được công cụ giám sát lỗi hệ thống / gian lận khi chưa có dữ liệu gắn nhãn.',
      },
      {
        id: 'lab-4-4',
        level: 'Dự án Mini',
        title: 'Thử sức Transfer Learning trong 10 dòng với Hugging Face Pipeline',
        datasetOrTool: 'Hugging Face transformers (chạy miễn phí trên Google Colab)',
        stepsVi: [
          'Dùng pipeline("sentiment-analysis") hoặc zero-shot-classification tải mô hình Pretrained đã học hàng tỷ văn bản.',
          'Chạy thử trên 20 bình luận sản phẩm thực tế và cảm nhận sức mạnh của việc đứng trên vai mô hình nền tảng!',
        ],
        expectedOutcomeVi: 'Hiểu rõ vì sao kỹ sư AI hiện đại hầu như luôn bắt đầu từ Pretrained Model thay vì train từ đầu.',
      },
    ],
    starterCodeTitle: 'Phân cụm K-Means + Nén 2D bằng PCA trên dữ liệu thực tế',
    starterCode: `from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

X, _ = load_iris(return_X_y=True)            # Không dùng nhãn y!
X_scaled = StandardScaler().fit_transform(X) # Bắt buộc chuẩn hóa trước!

clusters = KMeans(n_clusters=3, n_init=10, random_state=42).fit_predict(X_scaled)
X_2d = PCA(n_components=2).fit_transform(X_scaled)
print("2D shape:", X_2d.shape, "| Sample clusters:", clusters[:10])`,
    deepMasteryTipsVi: [
      'Quên `StandardScaler()` trước K-Means hoặc PCA là lỗi thực hành kinh điển số 1 — hãy thử bỏ nó đi và so sánh kết quả để nhớ đời!',
      'Kết quả phân cụm chưa có nghĩa cho đến khi bạn dùng `df.groupby("cluster").mean()` để đọc đặc điểm từng cụm.',
    ],
    graduationCheckVi:
      'Bạn biết cách chọn K bằng Elbow/Silhouette, nén chiều và trực quan hóa dữ liệu nhiều chiều bằng PCA, và tận dụng được Pretrained Model có sẵn.',
    relatedAppHub: 'python',
  },

  // ==================== TẦNG 5: MẠNG NƠ-RON & DEEP LEARNING ====================
  'deep-learning': {
    layerId: 'deep-learning',
    realWorldSummaryVi:
      'Khi dữ liệu là Ảnh, Video, Âm thanh hoặc mẫu phi tuyến cực phức tạp, Deep Learning (PyTorch + GPU) tỏa sáng. Thực hành tầng này tập trung vào làm chủ vòng lặp huấn luyện PyTorch, kiến trúc CNN và kỹ thuật chống Overfitting (Dropout, BatchNorm, Data Augmentation).',
    realWorldExamples: [
      'Kiểm tra lỗi sản phẩm trên dây chuyền nhà máy bằng Camera + CNN (phát hiện vết nứt/lỗi linh kiện trong mili-giây).',
      'Nhận diện khuôn mặt chấm công, đếm xe giao thông (YOLO / ResNet).',
      'Chẩn đoán hình ảnh y khoa (phân loại u phổi, võng mạc) bằng Fine-tuning CNN trên GPU.',
    ],
    techStack: ['PyTorch (torch, nn, optim)', 'Google Colab Free T4 GPU', 'torchvision', 'TensorBoard / Weights & Biases', 'OpenCV'],
    workflowStepsVi: [
      '1. Bật GPU miễn phí trên Google Colab (Runtime → Change runtime type → T4 GPU) và kiểm tra `torch.cuda.is_available()`.',
      '2. Viết kiến trúc mạng kế thừa `nn.Module` (`__init__` khai báo các lớp, `forward` định nghĩa luồng dữ liệu đi qua ReLU).',
      '3. Nắm chắc 5 dòng thần chú của PyTorch Training Loop: `optimizer.zero_grad()` → `pred = model(x)` → `loss = criterion(pred, y)` → `loss.backward()` → `optimizer.step()`.',
      '4. Chống Overfitting bằng `Dropout`, `Weight Decay`, `Early Stopping` và `Data Augmentation` (xoay/lật nhẹ ảnh).',
    ],
    labs: [
      {
        id: 'lab-5-1',
        level: 'Khởi động (15–30p)',
        title: 'Kiểm chứng sức mạnh GPU vs CPU bằng phép nhân ma trận PyTorch',
        datasetOrTool: 'Google Colab (GPU T4) + PyTorch',
        stepsVi: [
          'Tạo 2 ma trận ngẫu nhiên kích thước 4000×4000 trên CPU rồi nhân `a @ b` và bấm giờ.',
          'Chuyển sang GPU bằng `.to("cuda")`, nhân lại và so sánh thời gian (nhanh hơn 30–100 lần!).',
        ],
        expectedOutcomeVi: 'Trải nghiệm trực tiếp vì sao GPU là động cơ tạo nên cuộc bùng nổ Deep Learning.',
      },
      {
        id: 'lab-5-2',
        level: 'Khởi động (15–30p)',
        title: 'Xây mạng nơ-ron đầu tiên nhận diện chữ số viết tay MNIST (>97%)',
        datasetOrTool: 'PyTorch + torchvision.datasets.MNIST',
        stepsVi: [
          'Dựng MLP 3 lớp (`Linear → ReLU → Dropout → Linear`) với CrossEntropyLoss và Adam.',
          'Chạy 5 epochs, in Train Loss & Test Accuracy sau từng epoch và hiển thị vài chữ số mô hình đoán sai.',
        ],
        expectedOutcomeVi: 'Thuộc lòng vòng lặp 5 bước Backpropagation của PyTorch — nền tảng để đọc hiểu mọi code AI hiện đại.',
      },
      {
        id: 'lab-5-3',
        level: 'Thực chiến (1–2h)',
        title: 'Nâng cấp lên CNN (Conv2d + MaxPool) phân loại ảnh màu CIFAR-10',
        datasetOrTool: 'PyTorch + CIFAR-10 (10 loại vật thể)',
        stepsVi: [
          'Thay lớp Linear đầu bằng 2–3 khối `Conv2d → BatchNorm2d → ReLU → MaxPool2d`.',
          'So sánh độ chính xác giữa mạng MLP thường và CNN để thấy sức mạnh của lớp tích chập với hình ảnh.',
        ],
        expectedOutcomeVi: 'Hiểu sâu cách CNN trích xuất cạnh → hình khối → vật thể và tự tính được kích thước Tensor qua từng lớp.',
      },
      {
        id: 'lab-5-4',
        level: 'Dự án Mini',
        title: 'Fine-tune ResNet18 phân loại ảnh thực tế của chính bạn',
        datasetOrTool: 'torchvision.models.resnet18(weights="DEFAULT")',
        stepsVi: [
          'Thu thập 2–3 nhóm ảnh (vd: Chó vs Mèo, hoặc 3 món ăn Việt Nam, chỉ cần ~50 ảnh/lớp).',
          'Đóng băng các lớp đầu của ResNet18, thay lớp cuối `model.fc` thành số lớp của bạn, thêm Data Augmentation và train 5 phút trên Colab!',
        ],
        expectedOutcomeVi: 'Sở hữu mô hình nhận diện ảnh độ chính xác >90% chạy bằng ảnh thật do bạn tự chọn.',
      },
    ],
    starterCodeTitle: 'Khung 5 bước Training Loop bất biến trong PyTorch',
    starterCode: `import torch
import torch.nn as nn

device = "cuda" if torch.cuda.is_available() else "cpu"
model = nn.Sequential(nn.Linear(10, 32), nn.ReLU(), nn.Dropout(0.2), nn.Linear(32, 2)).to(device)
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

X = torch.randn(64, 10, device=device)
y = torch.randint(0, 2, (64,), device=device)

for epoch in range(5):
    optimizer.zero_grad()          # 1. Xóa gradient cũ
    logits = model(X)              # 2. Forward pass
    loss = criterion(logits, y)    # 3. Tính sai số Loss
    loss.backward()                # 4. Backpropagation
    optimizer.step()               # 5. Cập nhật trọng số
    print(f"Epoch {epoch+1} | loss={loss.item():.4f}")`,
    deepMasteryTipsVi: [
      'Mẹo debug PyTorch số 1: "Overfit 1 batch nhỏ trước!" — thử train trên đúng 16 mẫu; nếu Loss không giảm về 0 thì code của bạn chắc chắn có bug (quên `zero_grad()`, sai loss, sai shape).',
      'Đừng quên chuyển chế độ `model.train()` lúc học và `model.eval()` + `with torch.no_grad():` lúc kiểm tra để Dropout/BatchNorm hoạt động đúng!',
    ],
    graduationCheckVi:
      'Bạn có thể tự viết từ đầu một mạng `nn.Module` và vòng lặp train/eval PyTorch trên GPU, biết cách kiểm soát Overfitting và Fine-tune một CNN có sẵn.',
    relatedAppHub: 'python',
  },

  // ==================== TẦNG 6: NGÔN NGỮ, TRANSFORMER & LLM ====================
  llm: {
    layerId: 'llm',
    realWorldSummaryVi:
      'Tầng này biến bạn từ "người chat bình thường" thành **AI Application Engineer**: biết cách đếm token & tính chi phí API, dùng Embeddings đo độ tương đồng ngữ nghĩa, thiết kế Prompt có cấu trúc JSON chuẩn xác và kiểm soát ảo giác (Hallucination).',
    realWorldExamples: [
      'Tìm kiếm ngữ nghĩa (Semantic Search): người dùng gõ "đau đầu sổ mũi", hệ thống hiểu đồng nghĩa với "triệu chứng cảm cúm" nhờ vector Embedding.',
      'Trích xuất dữ liệu tự động từ hóa đơn / CV ứng viên: ép LLM trả về đúng JSON Schema (Structured Output) để lưu thẳng vào Database.',
      'Tự động phân loại & tóm tắt hàng nghìn phản hồi khách hàng mỗi ngày qua Gemini / OpenAI API.',
    ],
    techStack: ['Google GenAI SDK (google-genai)', 'Hugging Face Transformers', 'Sentence-Transformers', 'tiktoken', 'Pydantic (Structured Output)'],
    workflowStepsVi: [
      '1. Khám phá Tokenizer & Embedding thực tế: biến câu văn thành token IDs và vector số, tính Cosine Similarity giữa các câu.',
      '2. Chuyển từ giao diện chat web sang gọi **LLM API bằng Python** (kiểm soát System Instruction, Temperature, Max Tokens).',
      '3. Áp dụng kỹ thuật Prompt Engineering bài bản: Role + Context + Few-Shot Examples + Structured JSON Output.',
      '4. Xây bộ 20 câu test (Eval Set) để chấm điểm tự động độ chính xác và phát hiện Hallucination mỗi khi sửa Prompt.',
    ],
    labs: [
      {
        id: 'lab-6-1',
        level: 'Khởi động (15–30p)',
        title: 'Soi cách LLM cắt từ (Tokenization) & tính Cosine Similarity của Embeddings',
        datasetOrTool: 'sentence-transformers (all-MiniLM-L6-v2) + NumPy',
        stepsVi: [
          'Mã hóa 4 câu thành vector embedding: "Tôi thích mèo", "Con mèo rất dễ thương", "Giá cổ phiếu hôm nay tăng", "Thị trường chứng khoán xanh".',
          'Tính Cosine Similarity giữa mọi cặp câu — thấy rõ 2 câu cùng ý dù khác từ vẫn có điểm tương đồng rất cao (>0.7)!',
        ],
        expectedOutcomeVi: 'Hiểu tận gốc sức mạnh của Embedding — nền tảng của mọi công cụ tìm kiếm AI và RAG.',
      },
      {
        id: 'lab-6-2',
        level: 'Khởi động (15–30p)',
        title: 'Gọi Gemini API bằng Python & ép trả về Structured JSON chuẩn xác',
        datasetOrTool: 'google-genai SDK + Pydantic Schema',
        stepsVi: [
          'Viết script Python gửi 1 đoạn tin tức hoặc review sản phẩm kèm schema yêu cầu trả về `{sentiment, keywords, summary_vi}`.',
          'Thử đổi `temperature=0.0` (chính xác, ổn định) vs `temperature=1.2` (sáng tạo, dễ lan man) để thấy tác động trực tiếp.',
        ],
        expectedOutcomeVi: 'Biết cách biến LLM từ công cụ chat tự do thành hàm xử lý dữ liệu tin cậy trong phần mềm thật.',
      },
      {
        id: 'lab-6-3',
        level: 'Thực chiến (1–2h)',
        title: 'Thí nghiệm Few-Shot Prompting & Chống Hallucination bằng bộ Eval',
        datasetOrTool: 'Python + 15 câu hỏi đánh lừa (tricky questions)',
        stepsVi: [
          'Tạo 15 câu hỏi gồm cả câu có thật và câu bịa (không có trong tài liệu).',
          'So sánh Zero-Shot Prompt thường vs Prompt có Few-Shot + quy tắc "Nếu không có thông tin hãy trả lời Không rõ" và đo tỷ lệ ảo giác giảm bao nhiêu %.',
        ],
        expectedOutcomeVi: 'Hình thành tư duy đo lường bằng số liệu (Evaluation-driven Prompting) thay vì sửa prompt theo cảm tính.',
      },
      {
        id: 'lab-6-4',
        level: 'Dự án Mini',
        title: 'Xây công cụ Tìm kiếm Ngữ nghĩa cho chính kho từ vựng / ghi chú của bạn',
        datasetOrTool: 'Embedding Model + NumPy + file CSV trong dự án này',
        stepsVi: [
          'Tạo vector Embedding cho toàn bộ câu ví dụ trong một bộ từ vựng hoặc ghi chú học tập của bạn.',
          'Viết hàm `search(query, top_k=5)` trả về 5 kết quả sát nghĩa nhất dù không trùng chính xác từ khóa!',
        ],
        expectedOutcomeVi: 'Tự tay xây xong phần lõi (Retriever) của các hệ thống tìm kiếm AI hiện đại.',
      },
    ],
    starterCodeTitle: 'Đo độ tương đồng ngữ nghĩa bằng Embedding & Cosine Similarity',
    starterCode: `import numpy as np
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")
docs = [
    "Machine learning learns patterns from data.",
    "Deep neural networks run fast on GPUs.",
    "Banh mi is a famous Vietnamese sandwich.",
]
embs = model.encode(docs, normalize_embeddings=True) # Đã chuẩn hóa độ dài = 1

query_emb = model.encode("How do AI models train on hardware?", normalize_embeddings=True)
scores = embs @ query_emb                            # Tích vô hướng = Cosine Similarity!
for doc, s in sorted(zip(docs, scores), key=lambda x: x[1], reverse=True):
    print(f"{s:.3f} | {doc}")`,
    deepMasteryTipsVi: [
      'Đừng cố ghi nhớ hàng chục mẹo prompt rời rạc — hãy nắm 4 trụ cột: Rõ ngữ cảnh (Context), Ví dụ mẫu (Few-Shot), Ràng buộc định dạng (JSON Schema), và Đo kiểm bằng Eval Set.',
      'Chú ý quan sát cách `normalize_embeddings=True` biến phép tính Cosine Similarity thành đúng 1 phép nhân ma trận `embs @ query_emb` (Tầng 2 NumPy!).',
    ],
    graduationCheckVi:
      'Bạn gọi được LLM API có kiểm soát JSON output, tự xây được bộ tìm kiếm ngữ nghĩa bằng Embedding, và biết đo lường/giảm ảo giác bằng tập Eval.',
  },

  // ==================== TẦNG 7: AI HIỆN ĐẠI — RL, GENAI, RAG & AGENTS ====================
  'modern-ai': {
    layerId: 'modern-ai',
    realWorldSummaryVi:
      'Đây là tầng đang được tuyển dụng nóng nhất hiện nay: kết nối LLM với dữ liệu nội bộ riêng (**RAG**), trang bị công cụ để AI tự tra cứu/tính toán/thực thi hành động (**AI Agents** + Function Calling), chạy mô hình tối ưu chi phí (**Quantization / LoRA**) và đảm bảo an toàn AI.',
    realWorldExamples: [
      'Trợ lý hỏi đáp tài liệu nội bộ công ty (RAG): đọc hàng trăm file PDF quy định, trả lời chính xác kèm trích dẫn trang gốc.',
      'AI Agent tự động hóa công việc: nhận yêu cầu người dùng → tự gọi API kiểm tra lịch, truy vấn SQL, viết báo cáo và gửi email xác nhận.',
      'Chạy LLM cục bộ (Local AI) bảo mật trên laptop cá nhân bằng mô hình lượng tử hóa 4-bit (Ollama / llama.cpp).',
    ],
    techStack: ['RAG (ChromaDB / FAISS / Gemini File Search)', 'Function Calling / Tool Use', 'MCP (Model Context Protocol)', 'Ollama (Local 4-bit LLM)', 'PEFT / LoRA'],
    workflowStepsVi: [
      '1. Xây **RAG chuẩn 4 bước**: Cắt nhỏ tài liệu (Chunking có overlap) → Tạo Embeddings & lưu Vector DB → Truy xuất Top-K đoạn liên quan → Ghép vào Prompt kèm yêu cầu trích dẫn nguồn.',
      '2. Nâng cấp lên **AI Agent** bằng Function Calling: khai báo danh sách hàm Python (tools) với mô tả rõ ràng để LLM tự quyết định lúc nào cần gọi công cụ nào.',
      '3. Tối ưu chi phí & tốc độ: chọn mô hình nhỏ (Flash/Mini) cho tác vụ đơn giản, dùng Caching, Quantization 4-bit cho chạy máy cá nhân.',
      '4. Luôn đặt **Guardrails (Hàng rào an toàn)**: giới hạn quyền công cụ, xác nhận người dùng trước hành động rủi ro, và kiểm tra rò rỉ dữ liệu nhạy cảm.',
    ],
    labs: [
      {
        id: 'lab-7-1',
        level: 'Khởi động (15–30p)',
        title: 'Chạy 1 mô hình LLM lượng tử hóa 4-bit ngay trên máy tính cá nhân',
        datasetOrTool: 'Ollama (ollama.com) + Gemma / Llama / Qwen 4-bit',
        stepsVi: [
          'Cài Ollama và chạy `ollama run qwen2.5:3b` hoặc `gemma3:4b` (không cần mạng vẫn chat được!).',
          'Mở Task Manager xem lượng RAM/VRAM tiêu thụ (~2.5–3GB) để hiểu tận mắt sức mạnh của Quantization 4-bit.',
        ],
        expectedOutcomeVi: 'Hiểu thực tế Quantization giúp thu nhỏ mô hình hàng chục GB xuống chạy mượt ngay trên laptop.',
      },
      {
        id: 'lab-7-2',
        level: 'Thực chiến (1–2h)',
        title: 'Xây hệ thống RAG Hỏi–Đáp tài liệu PDF / Ghi chú có trích dẫn nguồn',
        datasetOrTool: 'Python + ChromaDB / NumPy + Gemini API (hoặc Ollama)',
        stepsVi: [
          'Cắt 1 tài liệu học tập dài thành các đoạn 400–600 ký tự (overlap 80 ký tự) để không đứt ý.',
          'Khi có câu hỏi, lấy Top-3 đoạn giống nhất đưa vào Prompt kèm lệnh: "Chỉ trả lời dựa trên đoạn trích và ghi rõ số đoạn".',
          'Thử hỏi câu KHÔNG có trong tài liệu để kiểm chứng hệ thống biết từ chối thay vì bịa đặt.',
        ],
        expectedOutcomeVi: 'Nắm trọn kiến trúc RAG — giải pháp số 1 trong doanh nghiệp để LLM dùng tri thức riêng mà không cần train lại.',
      },
      {
        id: 'lab-7-3',
        level: 'Thực chiến (1–2h)',
        title: 'Tạo AI Agent đầu tiên với Function Calling (Tự dùng công cụ Python)',
        datasetOrTool: 'Gemini API Tool Calling (Python)',
        stepsVi: [
          'Viết 2 hàm Python đơn giản: `get_weather(city)` và `calculate_bmi(weight, height)`.',
          'Khai báo 2 hàm đó làm `tools` cho LLM; hỏi 1 câu cần tính toán thật và quan sát vòng lặp: Think → Call Tool → Nhận kết quả → Trả lời người dùng!',
        ],
        expectedOutcomeVi: 'Hiểu rõ AI Agent không phải phép màu — nó là vòng lặp LLM + Công cụ (Tools) + Bộ nhớ (Memory).',
      },
      {
        id: 'lab-7-4',
        level: 'Dự án Mini',
        title: 'Dự án Tốt nghiệp 7 Tầng: Trợ lý Học tập AI cá nhân (RAG + Tool)',
        datasetOrTool: 'Kết hợp toàn bộ Python + Pandas + Embeddings + LLM API',
        stepsVi: [
          'Kết hợp 1 dữ liệu thật của bạn (file CSV chi tiêu hoặc tài liệu học) + RAG tra cứu + 1 tool tính toán thống kê bằng Pandas.',
          'Thêm bước kiểm thử 10 kịch bản (kể cả câu hỏi ngoài lề & dữ liệu thiếu) để đảm bảo trợ lý chạy ổn định, minh bạch nguồn.',
        ],
        expectedOutcomeVi: 'Một sản phẩm AI hoàn chỉnh có thể đưa vào Portfolio / CV, kết nối xuyên suốt toàn bộ kiến thức từ Tầng 1 đến Tầng 7!',
      },
    ],
    starterCodeTitle: 'Khung vòng lặp AI Agent + RAG tối giản bằng Python',
    starterCode: `# Kiến trúc lõi của một AI Agent đơn giản (ReAct Loop)
def search_docs(query: str) -> str:
    return "Chính sách hoàn tiền: Hỗ trợ đổi trả miễn phí trong 14 ngày."

def calc_discount(price: float, percent: float) -> float:
    return round(price * (1 - percent / 100), 2)

TOOLS = {"search_docs": search_docs, "calc_discount": calc_discount}

def run_agent_step(tool_name: str, args: dict):
    if tool_name not in TOOLS:
        return "Lỗi: Công cụ không nằm trong danh sách cho phép (Guardrail)!"
    observation = TOOLS[tool_name](**args)
    return f"Observation -> {observation}"

print(run_agent_step("search_docs", {"query": "hoàn tiền"}))
print(run_agent_step("calc_discount", {"price": 500, "percent": 20}))`,
    deepMasteryTipsVi: [
      'Khi xây RAG mà AI trả lời sai, 80% lỗi nằm ở khâu **Retrieval** (cắt đoạn chưa tốt hoặc tìm sai đoạn), KHÔNG phải do mô hình LLM ngu — hãy luôn in ra Top-3 đoạn tìm được trước khi sửa Prompt!',
      'Bắt đầu từ quy trình đơn giản (1 LLM + 2 tool rõ ràng) trước khi dùng các framework Agent quá phức tạp.',
    ],
    graduationCheckVi:
      'Bạn có thể tự xây từ đầu một hệ thống RAG hỏi đáp tài liệu có trích dẫn nguồn và một AI Agent gọi công cụ Python an toàn có kiểm soát lỗi.',
  },
};
