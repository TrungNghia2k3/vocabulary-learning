import type { CodeTypingDrill } from './pythonCodeDrillsData';

export const PYTHON_DRILLS_AIE_RAG: Omit<CodeTypingDrill, 'order'>[] = [
  // =========================================================================
  // 1. RAG INGESTION & CHUNKING (aie-91 -> aie-97)
  // =========================================================================
  {
    id: 'aie-91',
    track: 'ai-engineering',
    category: 'RAG Ingestion & Chunking',
    title: 'Tách chunk theo ranh giới câu bằng Regex Lookbehind',
    titleEn: 'Sentence-Boundary Chunker with Regex',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng re.split với positive lookbehind (?<=[.!?])\\s+ để tách đoạn văn thành từng câu nguyên vẹn, rồi gom mỗi 2 câu thành một chunk.',
    code: `import re
text = "RAG reduces hallucinations. It retrieves facts! Ready?"
sents = re.split(r"(?<=[.!?])\\s+", text.strip())
chunks = [" ".join(sents[i:i + 2]) for i in range(0, len(sents), 2)]
print(chunks)`,
    outputPreview: `['RAG reduces hallucinations. It retrieves facts!', 'Ready?']`,
    conceptTitleVi: 'Sentence-Boundary Chunking — Cắt đoạn không làm đứt gãy ngữ nghĩa',
    conceptSummaryVi:
      'Cắt chuỗi cứng theo số ký tự dễ xén giữa câu hoặc giữa từ khóa quan trọng. Dùng regex lookbehind `(?<=[.!?])\\s+` tách đúng sau dấu kết câu giúp giữ nguyên dấu chấm/hỏi/than và gom câu theo cửa sổ mượt mà cho Embedding.',
    syntaxBreakdown: [
      { token: 'r"(?<=[.!?])\\s+"', meaningVi: 'Positive lookbehind khớp khoảng trắng đứng ngay sau dấu ., ! hoặc ? mà không xóa dấu câu' },
      { token: 'range(0, len(sents), 2)', meaningVi: 'Bước nhảy 2 để gom từng nhóm 2 câu liên tiếp thành một chunk' },
      { token: '" ".join(sents[i:i + 2])', meaningVi: 'Ghép các câu trong cửa sổ lại thành một chuỗi văn bản sạch' },
    ],
    aiConnectionVi:
      'Bước chia nhỏ văn bản (chunking) quyết định trực tiếp độ chính xác truy hồi (recall) của mọi pipeline RAG trong production.',
    memoryTipVi:
      'Nhớ `(?<=...)` là "nhìn lại phía sau" — cắt sau dấu kết câu nhưng vẫn giữ lại dấu câu cho câu trước!',
    vocabTerms: [
      { en: 'Sentence Boundary', vi: 'Ranh giới câu' },
      { en: 'Chunking', vi: 'Chia nhỏ tài liệu thành các đoạn' },
      { en: 'Positive Lookbehind', vi: 'Khớp điều kiện đứng trước không tiêu thụ ký tự' },
    ],
  },
  {
    id: 'aie-92',
    track: 'ai-engineering',
    category: 'RAG Ingestion & Chunking',
    title: 'Tách tài liệu Markdown theo tiêu đề Heading ##',
    titleEn: 'Markdown Heading-Aware Splitter',
    difficulty: 'Trung bình',
    promptVi: 'Dùng re.split(r"(?m)^## ", md) để tách tài liệu Markdown theo từng mục cấp 2 và giữ lại cặp {title, body} cho mỗi section.',
    code: `import re
md = "## Intro\\nRAG basics.\\n## Setup\\nInstall SDK."
parts = [p.strip() for p in re.split(r"(?m)^## ", md) if p.strip()]
sections = [{"title": p.splitlines()[0], "body": "\\n".join(p.splitlines()[1:])} for p in parts]
print(sections)`,
    outputPreview: `[{'title': 'Intro', 'body': 'RAG basics.'}, {'title': 'Setup', 'body': 'Install SDK.'}]`,
    conceptTitleVi: 'Structure-Aware Splitting — Tôn trọng cấu trúc phân cấp tài liệu',
    conceptSummaryVi:
      'Tài liệu kỹ thuật, wiki nội bộ và tài liệu API thường viết bằng Markdown. Tách theo tiêu đề `## ` với cờ multiline `(?m)` giúp mỗi chunk tương ứng trọn vẹn một chủ đề kèm tiêu đề mục làm metadata.',
    syntaxBreakdown: [
      { token: 'r"(?m)^## "', meaningVi: 'Cờ (?m) bật chế độ multiline để ^ khớp đầu từng dòng thay vì chỉ đầu toàn chuỗi' },
      { token: 'if p.strip()', meaningVi: 'Bỏ qua phần tử rỗng sinh ra trước tiêu đề ## đầu tiên' },
      { token: 'p.splitlines()[0]', meaningVi: 'Lấy dòng đầu tiên làm tiêu đề section và các dòng sau làm nội dung body' },
    ],
    aiConnectionVi:
      'Giữ tiêu đề section làm metadata giúp lọc theo mục tài liệu và cải thiện đáng kể độ liên quan khi hiển thị nguồn trích dẫn.',
    memoryTipVi:
      'Thiếu `(?m)` thì `^## ` chỉ bắt được dòng đầu tiên của cả file — luôn nhớ `(?m)` khi xử lý Markdown nhiều dòng!',
    vocabTerms: [
      { en: 'Heading-Aware Splitter', vi: 'Bộ tách theo tiêu đề tài liệu' },
      { en: 'Multiline Flag', vi: 'Cờ khớp đầu/cuối từng dòng' },
      { en: 'Section Metadata', vi: 'Siêu dữ liệu theo mục' },
    ],
  },
  {
    id: 'aie-93',
    track: 'ai-engineering',
    category: 'RAG Ingestion & Chunking',
    title: 'Gắn Contextual Chunk Header trước khi tạo Embedding',
    titleEn: 'Contextual Chunk Header Prepending',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm add_context_header nhận title, sec, chunk và trả về chuỗi có dòng đầu [Doc: {title} | Sec: {sec}] nối trước nội dung chunk.',
    code: `def add_context_header(title: str, sec: str, chunk: str) -> str:
    return f"[Doc: {title} | Sec: {sec}]\\n{chunk.strip()}"
doc = add_context_header("HR Policy", "Leave", "Employees get 12 days.")
print(doc)`,
    outputPreview: `[Doc: HR Policy | Sec: Leave]
Employees get 12 days.`,
    conceptTitleVi: 'Contextual Retrieval — Chống "mất ngữ cảnh" cho chunk rời rạc',
    conceptSummaryVi:
      'Một đoạn văn như "Employees get 12 days." khi tách riêng sẽ thiếu thông tin tài liệu gốc. Gắn thêm header `[Doc: ... | Sec: ...]` trước khi embed giúp vector mang cả ngữ nghĩa toàn cục lẫn chi tiết cục bộ.',
    syntaxBreakdown: [
      { token: 'f"[Doc: {title} | Sec: {sec}]\\n..."', meaningVi: 'Chèn nhãn tài liệu và mục vào dòng đầu trước phần thân chunk' },
      { token: 'chunk.strip()', meaningVi: 'Loại bỏ khoảng trắng và xuống dòng thừa ở hai đầu nội dung' },
    ],
    aiConnectionVi:
      'Kỹ thuật Contextual Chunking (được Anthropic và nhiều hệ thống RAG production áp dụng) giúp giảm mạnh tỷ lệ retrieval thất bại trên tài liệu dài.',
    memoryTipVi:
      'Một chunk mồ côi rất dễ gây nhầm lẫn — luôn đeo "thẻ tên" `[Doc | Sec]` cho nó trước khi đưa vào Embedding model!',
    vocabTerms: [
      { en: 'Contextual Chunking', vi: 'Chia đoạn kèm ngữ cảnh nguồn' },
      { en: 'Chunk Header', vi: 'Tiêu đề ngữ cảnh gắn đầu đoạn' },
      { en: 'Embedding Input', vi: 'Văn bản đầu vào cho mô hình nhúng' },
    ],
  },
  {
    id: 'aie-94',
    track: 'ai-engineering',
    category: 'RAG Ingestion & Chunking',
    title: 'Tạo Chunk ID tất định bằng SHA-256 cho Upsert Idempotent',
    titleEn: 'Deterministic SHA-256 Chunk ID',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm make_chunk_id băm chuỗi "{source}:{idx}:{text}" bằng hashlib.sha256 và lấy 16 ký tự hex đầu làm ID ổn định.',
    code: `import hashlib
def make_chunk_id(source: str, idx: int, text: str) -> str:
    raw = f"{source}:{idx}:{text.strip()}".encode("utf-8")
    return hashlib.sha256(raw).hexdigest()[:16]
print(make_chunk_id("guide.pdf", 0, "RAG overview"))`,
    outputPreview: `c4a2a7a0d21de9f6`,
    conceptTitleVi: 'Deterministic ID — Chạy lại pipeline ingestion không tạo bản ghi trùng lặp',
    conceptSummaryVi:
      'Nếu dùng `uuid4()` ngẫu nhiên, mỗi lần re-index cùng một file sẽ sinh ra các vector trùng nhau trong Vector DB. Băm SHA-256 từ nguồn, chỉ số và nội dung tạo ra ID cố định (deterministic), đảm bảo thao tác `upsert` luôn idempotent.',
    syntaxBreakdown: [
      { token: '.encode("utf-8")', meaningVi: 'Chuyển chuỗi Python (str) sang bytes vì hàm băm chỉ nhận dữ liệu nhị phân' },
      { token: 'hashlib.sha256(raw).hexdigest()', meaningVi: 'Tính mã băm SHA-256 và chuyển sang chuỗi thập lục phân 64 ký tự' },
      { token: '[:16]', meaningVi: 'Cắt lấy 16 ký tự hex (64-bit) gọn gàng cho ID ngắn trong demo hoặc log' },
    ],
    aiConnectionVi:
      'Mọi pipeline ETL/Ingestion chạy định kỳ (cron job) đều cần ID tất định để re-run an toàn khi job bị retry giữa chừng.',
    memoryTipVi:
      'Cùng nội dung -> cùng SHA-256 -> `upsert` ghi đè gọn gàng, không bao giờ phình đôi Vector DB!',
    vocabTerms: [
      { en: 'Idempotent Upsert', vi: 'Ghi/cập nhật lặp lại không gây trùng lặp' },
      { en: 'Deterministic Hash', vi: 'Mã băm tất định' },
      { en: 'Content Addressing', vi: 'Định danh theo nội dung' },
    ],
  },
  {
    id: 'aie-95',
    track: 'ai-engineering',
    category: 'RAG Ingestion & Chunking',
    title: 'Khử trùng lặp tài liệu theo Content Hash đã chuẩn hóa',
    titleEn: 'Normalized Content-Hash Deduplication',
    difficulty: 'Trung bình',
    promptVi: 'Chuẩn hóa chữ thường và khoảng trắng từng tài liệu, băm SHA-256 rồi dùng dict.setdefault để chỉ giữ lại các tài liệu duy nhất trước khi index.',
    code: `import hashlib
docs = ["RAG  guide.", "rag guide.", "Vector DB."]
seen = {}
for d in docs:
    h = hashlib.sha256(" ".join(d.lower().split()).encode()).hexdigest()
    seen.setdefault(h, d)
print(list(seen.values()))`,
    outputPreview: `['RAG  guide.', 'Vector DB.']`,
    conceptTitleVi: 'Pre-Index Deduplication — Tiết kiệm chi phí Embedding và chống lặp ngữ cảnh',
    conceptSummaryVi:
      'Kho tri thức doanh nghiệp thường có nhiều bản sao chỉ khác hoa/thường hoặc khoảng trắng thừa. Chuẩn hóa văn bản bằng `" ".join(d.lower().split())` trước khi băm giúp loại bỏ bản trùng ngay trước khi gọi API tạo embedding.',
    syntaxBreakdown: [
      { token: '" ".join(d.lower().split())', meaningVi: 'Đưa về chữ thường và gộp mọi khoảng trắng liên tiếp thành 1 dấu cách' },
      { token: 'seen.setdefault(h, d)', meaningVi: 'Chỉ lưu bản ghi đầu tiên ứng với mỗi mã băm h, bỏ qua các bản trùng sau đó' },
      { token: 'list(seen.values())', meaningVi: 'Trả về danh sách tài liệu duy nhất theo đúng thứ tự ban đầu' },
    ],
    aiConnectionVi:
      'Khử trùng lặp trước khi index vừa tiết kiệm tiền gọi embedding model, vừa ngăn Top-K trả về 5 bản sao giống hệt nhau.',
    memoryTipVi:
      'Chuẩn hóa (`lower` + `split`) -> Băm (`sha256`) -> `setdefault` = Bộ lọc trùng siêu gọn trong 4 dòng!',
    vocabTerms: [
      { en: 'Deduplication', vi: 'Khử trùng lặp dữ liệu' },
      { en: 'Text Normalization', vi: 'Chuẩn hóa văn bản' },
      { en: 'Content Hash', vi: 'Mã băm nội dung' },
    ],
  },
  {
    id: 'aie-96',
    track: 'ai-engineering',
    category: 'RAG Ingestion & Chunking',
    title: 'Làm sạch văn bản trích từ PDF (nối từ gạch ngang & gộp khoảng trắng)',
    titleEn: 'PDF Extracted Text Cleaner',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng re.sub xóa dấu gạch nối cuối dòng (r"-\\s*\\n\\s*") để nối liền từ bị ngắt dòng trong PDF, rồi gộp mọi khoảng trắng thừa thành một dấu cách.',
    code: `import re
raw_pdf = "Embed-\\nding   vectors  help\\n\\nretrieval."
no_hyphen = re.sub(r"-\\s*\\n\\s*", "", raw_pdf)
cleaned = re.sub(r"\\s+", " ", no_hyphen).strip()
print(cleaned)`,
    outputPreview: `Embedding vectors help retrieval.`,
    conceptTitleVi: 'PDF Text Cleaning — Sửa lỗi ngắt dòng phá vỡ từ khóa tìm kiếm',
    conceptSummaryVi:
      'Trình đọc PDF thường giữ lại dấu gạch nối cuối cột như `Embed-\\nding`, khiến cả BM25 lẫn Embedding model hiểu sai thành hai từ vô nghĩa. Chạy hai bước `re.sub` liên tiếp khôi phục từ nguyên vẹn và chuẩn hóa khoảng trắng.',
    syntaxBreakdown: [
      { token: 'r"-\\s*\\n\\s*"', meaningVi: 'Khớp dấu gạch ngang đứng trước ký tự xuống dòng kèm khoảng trắng quanh nó' },
      { token: 'r"\\s+"', meaningVi: 'Khớp chuỗi 1 hoặc nhiều khoảng trắng, tab, xuống dòng để thay bằng 1 dấu cách' },
      { token: '.strip()', meaningVi: 'Xóa khoảng trắng dư ở đầu và cuối văn bản sạch' },
    ],
    aiConnectionVi:
      'Dữ liệu PDF chiếm phần lớn kho tài liệu RAG; làm sạch nhiễu OCR/layout giúp tăng rõ rệt cả điểm lexical lẫn semantic search.',
    memoryTipVi:
      'Nhớ thứ tự 2 bước: Nối gạch-xuống-dòng trước (`-\\s*\\n\\s*`), gộp trắng sau (`\\s+`)!',
    vocabTerms: [
      { en: 'Hyphenated Line Wrap', vi: 'Ngắt từ bằng dấu gạch nối cuối dòng' },
      { en: 'Text Cleaning', vi: 'Làm sạch văn bản thô' },
      { en: 'Whitespace Collapsing', vi: 'Gộp khoảng trắng liên tiếp' },
    ],
  },
  {
    id: 'aie-97',
    track: 'ai-engineering',
    category: 'RAG Ingestion & Chunking',
    title: 'Chuyển bảng dữ liệu Dict sang Markdown Table cho RAG',
    titleEn: 'Table-to-Markdown Serializer',
    difficulty: 'Trung bình',
    promptVi: 'Chuyển danh sách dict rows thành chuỗi bảng Markdown chuẩn gồm dòng tiêu đề, dòng phân cách --- và từng dòng dữ liệu.',
    code: `rows = [{"model": "gemini-2.5-flash", "rpm": 1000}, {"model": "gemini-2.5-pro", "rpm": 150}]
cols = list(rows[0].keys())
lines = ["| " + " | ".join(cols) + " |", "| " + " | ".join(["---"] * len(cols)) + " |"]
for r in rows:
    lines.append("| " + " | ".join(str(r[c]) for c in cols) + " |")
print("\\n".join(lines))`,
    outputPreview: `| model | rpm |
| --- | --- |
| gemini-2.5-flash | 1000 |
| gemini-2.5-pro | 150 |`,
    conceptTitleVi: 'Table Serialization — Định dạng bảng để LLM đọc chính xác từng ô',
    conceptSummaryVi:
      'Nếu đổ raw JSON hoặc text mất cột vào context, LLM rất dễ ghép nhầm giá trị giữa các hàng. Serialize dữ liệu bảng sang Markdown Table giúp cả mô hình embedding lẫn LLM hiểu rõ quan hệ cột-hàng.',
    syntaxBreakdown: [
      { token: 'list(rows[0].keys())', meaningVi: 'Lấy danh sách tên cột theo thứ tự từ dòng đầu tiên' },
      { token: '["---"] * len(cols)', meaningVi: 'Tạo dòng phân cách chuẩn cú pháp bảng Markdown ứng với số cột' },
      { token: 'str(r[c]) for c in cols', meaningVi: 'Ép mọi giá trị ô (số, bool, None) về chuỗi trước khi nối bằng " | "' },
    ],
    aiConnectionVi:
      'Khi ingest file CSV, Excel, báo cáo tài chính hoặc bảng trích xuất từ PDF, chuyển sang Markdown Table là chuẩn vàng cho RAG.',
    memoryTipVi:
      'Bảng Markdown luôn có 3 tầng: Header `| col |` -> Separator `| --- |` -> Body `| val |`.',
    vocabTerms: [
      { en: 'Table Serialization', vi: 'Tuần tự hóa bảng sang văn bản' },
      { en: 'Markdown Table', vi: 'Bảng định dạng Markdown' },
      { en: 'Structured Ingestion', vi: 'Nạp dữ liệu có cấu trúc' },
    ],
  },

  // =========================================================================
  // 2. EMBEDDINGS & VECTOR DB (aie-98 -> aie-103, aie-111 -> aie-113, aie-117)
  // =========================================================================
  {
    id: 'aie-98',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Tạo Embedding theo lô với batch_size=32',
    titleEn: 'Batch Embedding Generator Loop',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm embed_in_batches duyệt danh sách texts theo bước nhảy batch_size=32, gọi embed_fn cho từng lô và gom toàn bộ vector vào một list.',
    code: `def embed_in_batches(texts: list[str], embed_fn, batch_size: int = 32) -> list:
    vectors = []
    for i in range(0, len(texts), batch_size):
        batch = texts[i:i + batch_size]
        vectors.extend(embed_fn(batch))
    return vectors
print(len(embed_in_batches(["a"] * 70, lambda b: [[0.1]] * len(b))))`,
    outputPreview: `70`,
    conceptTitleVi: 'Batching Embedding Calls — Tăng tốc độ nạp và tránh quá tải giới hạn API',
    conceptSummaryVi:
      'Gọi API embedding từng chunk một sẽ tốn hàng nghìn HTTP round-trip, còn gửi cả 10.000 chunk một lúc sẽ vượt payload limit. Chia nhỏ theo `batch_size=32` (hoặc 64/100) là điểm cân bằng tối ưu giữa throughput và độ ổn định.',
    syntaxBreakdown: [
      { token: 'range(0, len(texts), batch_size)', meaningVi: 'Sinh các chỉ số bắt đầu 0, 32, 64,... cho từng lô dữ liệu' },
      { token: 'texts[i:i + batch_size]', meaningVi: 'Cắt lát an toàn — lát cuối cùng tự động ngắn hơn nếu không chia hết' },
      { token: 'vectors.extend(...)', meaningVi: 'Nối phẳng danh sách vector trả về của từng lô vào kết quả tổng' },
    ],
    aiConnectionVi:
      'Dùng `extend` thay vì `append` để danh sách kết quả giữ cấu trúc phẳng (1 vector / 1 chunk) thay vì list lồng list.',
    memoryTipVi:
      'Gom batch nhớ cặp đôi `range(0, n, batch_size)` + `vectors.extend(...)`!',
    vocabTerms: [
      { en: 'Batch Processing', vi: 'Xử lý theo lô' },
      { en: 'Throughput', vi: 'Thông lượng xử lý' },
      { en: 'Rate Limit', vi: 'Giới hạn tần suất gọi API' },
    ],
  },
  {
    id: 'aie-99',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Gọi Gemini Embeddings với SDK google-genai mới',
    titleEn: 'Google GenAI Embeddings Call',
    difficulty: 'Thực chiến AI',
    promptVi: 'Khởi tạo genai.Client() từ SDK google-genai và gọi client.models.embed_content với model "gemini-embedding-001" cho danh sách 2 chuỗi văn bản.',
    code: `from google import genai
client = genai.Client()
res = client.models.embed_content(
    model="gemini-embedding-001",
    contents=["RAG grounding", "Hybrid search"]
)
print(len(res.embeddings), len(res.embeddings[0].values))`,
    outputPreview: `2 3072`,
    conceptTitleVi: 'google-genai embed_content — Tạo vector ngữ nghĩa với Gemini Embedding',
    conceptSummaryVi:
      'SDK chính thức `google-genai` dùng `genai.Client()` (tự đọc `GEMINI_API_KEY` từ môi trường) và `client.models.embed_content()`. Truyền danh sách chuỗi vào `contents` giúp nhúng nhiều đoạn trong một request duy nhất và lấy mảng float qua `.values`.',
    syntaxBreakdown: [
      { token: 'from google import genai', meaningVi: 'Import SDK google-genai chính thức hiện hành của Google' },
      { token: 'client.models.embed_content(...)', meaningVi: 'Gọi API sinh vector embedding từ mô hình gemini-embedding-001' },
      { token: 'res.embeddings[0].values', meaningVi: 'Truy cập danh sách số thực (float) đại diện cho vector của văn bản đầu tiên' },
    ],
    aiConnectionVi:
      'Đây là bước lõi biến tài liệu và câu hỏi người dùng thành vector để lưu trữ và tìm kiếm trong pgvector, Qdrant hoặc ChromaDB.',
    memoryTipVi:
      'Luôn nhớ cú pháp chuẩn mới: `from google import genai` -> `client.models.embed_content(model="gemini-embedding-001", contents=...)`.',
    vocabTerms: [
      { en: 'Text Embedding', vi: 'Vector nhúng văn bản' },
      { en: 'Vector Dimension', vi: 'Số chiều của vector' },
      { en: 'Semantic Representation', vi: 'Biểu diễn ngữ nghĩa' },
    ],
  },
  {
    id: 'aie-100',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Chuẩn hóa L2 Vector với hằng số chống chia 0',
    titleEn: 'L2 Vector Normalization Helper',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm l2_normalize chia vector NumPy cho chuẩn L2 cộng 1e-9 (v / (np.linalg.norm(v) + 1e-9)) rồi kiểm tra độ dài vector sau chuẩn hóa.',
    code: `import numpy as np
def l2_normalize(v: np.ndarray) -> np.ndarray:
    return v / (np.linalg.norm(v) + 1e-9)
vec = l2_normalize(np.array([3.0, 4.0]))
print(np.round(vec, 2), round(float(np.linalg.norm(vec)), 4))`,
    outputPreview: `[0.6 0.8] 1.0`,
    conceptTitleVi: 'L2 Normalization — Biến tích vô hướng thành Cosine Similarity siêu nhanh',
    conceptSummaryVi:
      'Khi mọi vector được chuẩn hóa về độ dài đơn vị (unit length = 1), phép nhân tích vô hướng `a @ b` cho kết quả chính xác bằng Cosine Similarity. Cộng thêm epsilon `1e-9` giúp tránh lỗi `NaN` nếu vô tình gặp vector toàn số 0.',
    syntaxBreakdown: [
      { token: 'np.linalg.norm(v)', meaningVi: 'Tính độ dài Euclid (chuẩn L2) của vector v' },
      { token: '+ 1e-9', meaningVi: 'Hằng số epsilon rất nhỏ để đảm bảo mẫu số không bao giờ bằng 0' },
      { token: 'np.round(vec, 2)', meaningVi: 'Làm tròn các phần tử vector tới 2 chữ số thập phân để hiển thị gọn' },
    ],
    aiConnectionVi:
      'Các hệ thống vector search lớn luôn L2-normalize ngay lúc index để lúc truy vấn chỉ cần nhân ma trận dot-product tốc độ cao.',
    memoryTipVi:
      'Chuẩn hóa về độ dài 1 giúp Cosine Similarity gọn thành đúng một dấu `@` — và đừng quên `+ 1e-9` phòng vector 0!',
    vocabTerms: [
      { en: 'L2 Norm', vi: 'Chuẩn Euclid (độ dài vector)' },
      { en: 'Unit Vector', vi: 'Vector đơn vị có độ dài bằng 1' },
      { en: 'Numerical Stability', vi: 'Ổn định số học' },
    ],
  },
  {
    id: 'aie-101',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Tính ma trận Cosine Similarity hàng loạt & lấy Top-K bằng argsort',
    titleEn: 'Batch Cosine Similarity & Top-K Argsort',
    difficulty: 'Trung bình',
    promptVi: 'Nhân ma trận doc_embs @ query_emb để tính điểm tương đồng cùng lúc cho toàn bộ tài liệu đã chuẩn hóa, sau đó dùng np.argsort lấy Top-2 chỉ số cao nhất.',
    code: `import numpy as np
doc_embs = np.array([[1.0, 0.0], [0.6, 0.8], [0.0, 1.0]])
query_emb = np.array([0.8, 0.6])
scores = doc_embs @ query_emb
top_k = np.argsort(scores)[::-1][:2]
print(top_k.tolist(), np.round(scores[top_k], 2).tolist())`,
    outputPreview: `[1, 0] [0.96, 0.8]`,
    conceptTitleVi: 'Vectorized Top-K Retrieval — Truy vấn hàng vạn vector bằng một phép nhân ma trận',
    conceptSummaryVi:
      'Thay vì viết vòng lặp `for` tính cosine từng tài liệu rất chậm, phép nhân ma trận `doc_embs @ query_emb` tận dụng thư viện BLAS tối ưu bằng C/SIMD. Kết hợp `np.argsort(scores)[::-1][:k]` trả về ngay chỉ số Top-K giảm dần.',
    syntaxBreakdown: [
      { token: 'doc_embs @ query_emb', meaningVi: 'Nhân ma trận (N, D) với vector (D,) để ra mảng N điểm similarity cùng lúc' },
      { token: 'np.argsort(scores)[::-1]', meaningVi: 'Lấy mảng chỉ số sắp theo điểm tăng dần rồi đảo ngược thành giảm dần' },
      { token: 'scores[top_k]', meaningVi: 'Fancy indexing của NumPy để lấy đúng các điểm số ứng với Top-K' },
    ],
    aiConnectionVi:
      'Đây chính là cơ chế exact nearest-neighbor search (Flat Index) được dùng trong bộ nhớ cho tập tài liệu nhỏ/trung bình hoặc reranking nội bộ.',
    memoryTipVi:
      'Nhớ công thức thần tốc: `scores = docs @ q`, rồi `argsort(scores)[::-1][:k]`!',
    vocabTerms: [
      { en: 'Dot Product', vi: 'Tích vô hướng' },
      { en: 'Top-K Retrieval', vi: 'Truy hồi K kết quả cao điểm nhất' },
      { en: 'Vectorization', vi: 'Vector hóa phép tính hàng loạt' },
    ],
  },
  {
    id: 'aie-102',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Lọc ngưỡng tương đồng tối thiểu (Similarity Threshold)',
    titleEn: 'Minimum Similarity Threshold Filter',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng list comprehension lọc danh sách hits dạng (doc_id, score) để chỉ giữ lại các chunk có điểm tương đồng >= 0.65.',
    code: `hits = [("c1", 0.88), ("c2", 0.71), ("c3", 0.42)]
min_score = 0.65
filtered = [(doc_id, s) for doc_id, s in hits if s >= min_score]
print(filtered)`,
    outputPreview: `[('c1', 0.88), ('c2', 0.71)]`,
    conceptTitleVi: 'Score Thresholding — Chặn chunk rác lọt vào prompt của LLM',
    conceptSummaryVi:
      'Vector search luôn trả đủ `top_k` kết quả ngay cả khi câu hỏi không liên quan gì đến kho tài liệu. Áp ngưỡng tối thiểu `s >= min_score` giúp loại bỏ các chunk điểm thấp trước khi nhồi vào context window.',
    syntaxBreakdown: [
      { token: 'for doc_id, s in hits', meaningVi: 'Unpack từng cặp (mã tài liệu, điểm tương đồng) trong danh sách kết quả' },
      { token: 'if s >= min_score', meaningVi: 'Chỉ giữ các kết quả đạt hoặc vượt ngưỡng chất lượng tối thiểu 0.65' },
    ],
    aiConnectionVi:
      'Ngưỡng lọc kết hợp với cơ chế Abstention (từ chối trả lời khi rỗng) là lá chắn đầu tiên chống ảo giác (hallucination) trong RAG.',
    memoryTipVi:
      'Top-K luôn cố lấy cho đủ số lượng — hãy đặt "barie" `if s >= min_score` để chặn kết quả lạc đề!',
    vocabTerms: [
      { en: 'Similarity Threshold', vi: 'Ngưỡng độ tương đồng tối thiểu' },
      { en: 'Noise Filtering', vi: 'Lọc nhiễu truy hồi' },
      { en: 'Context Pollution', vi: 'Ô nhiễm ngữ cảnh đầu vào' },
    ],
  },
  {
    id: 'aie-103',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Tiền lọc Metadata trước khi chấm điểm (Pre-Filtering)',
    titleEn: 'Metadata Pre-Filtering Before Scoring',
    difficulty: 'Cơ bản',
    promptVi: 'Lọc trước danh sách tài liệu docs để chỉ giữ các bản ghi thuộc phòng ban dept == "hr" và năm year >= 2024 trước khi tính điểm tương đồng.',
    code: `docs = [
    {"id": "d1", "dept": "hr", "year": 2025, "text": "Leave policy"},
    {"id": "d2", "dept": "eng", "year": 2025, "text": "API SLA"},
    {"id": "d3", "dept": "hr", "year": 2022, "text": "Old policy"},
]
candidates = [d for d in docs if d["dept"] == "hr" and d["year"] >= 2024]
print([d["id"] for d in candidates])`,
    outputPreview: `['d1']`,
    conceptTitleVi: 'Metadata Pre-Filtering — Đảm bảo phân quyền và độ mới của tri thức',
    conceptSummaryVi:
      'Trong hệ thống doanh nghiệp (multi-tenant RAG), không thể để nhân viên bộ phận này đọc nhầm tài liệu mật bộ phận khác hoặc lấy chính sách đã hết hạn. Pre-filtering theo metadata (`dept`, `year`, `tenant_id`) thu hẹp tập ứng viên an toàn trước khi tìm kiếm vector.',
    syntaxBreakdown: [
      { token: 'd["dept"] == "hr"', meaningVi: 'Lọc đúng phạm vi phòng ban/quyền truy cập mục tiêu' },
      { token: 'and d["year"] >= 2024', meaningVi: 'Kết hợp điều kiện thời gian để loại tài liệu lỗi thời' },
      { token: '[d["id"] for d in candidates]', meaningVi: 'Trích xuất danh sách ID hợp lệ để kiểm chứng nhanh' },
    ],
    aiConnectionVi:
      'Tiền lọc là nền tảng của RBAC (Role-Based Access Control) trong RAG doanh nghiệp và luôn nên thực hiện ở tầng database/index.',
    memoryTipVi:
      'Lọc quyền và thời gian TRƯỚC khi xếp hạng — tránh tình trạng lấy Top-5 xong lọc lại còn... 0 kết quả!',
    vocabTerms: [
      { en: 'Metadata Pre-Filtering', vi: 'Tiền lọc theo siêu dữ liệu' },
      { en: 'Multi-Tenant RAG', vi: 'Hệ thống RAG đa người thuê/phòng ban' },
      { en: 'Access Control', vi: 'Kiểm soát quyền truy cập' },
    ],
  },

  // =========================================================================
  // 3. HYBRID SEARCH & RERANK (aie-104 -> aie-110)
  // =========================================================================
  {
    id: 'aie-104',
    track: 'ai-engineering',
    category: 'Hybrid Search & Rerank',
    title: 'Tính điểm khớp từ khóa kiểu TF cho Lexical Search',
    titleEn: 'Lexical Keyword TF Scorer',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm lexical_score tách từ query và doc theo chữ thường, tính tổng tần suất chuẩn hóa theo độ dài tài liệu cho các từ khóa duy nhất trong query.',
    code: `def lexical_score(query: str, doc: str) -> float:
    q_terms = query.lower().split()
    d_terms = doc.lower().split()
    tf = sum(d_terms.count(t) / (len(d_terms) + 1) for t in set(q_terms))
    return round(tf, 4)
print(lexical_score("vector search", "hybrid vector search with vector index"))`,
    outputPreview: `0.4286`,
    conceptTitleVi: 'Lexical Scoring — Bắt chính xác mã lỗi, tên riêng và thuật ngữ hiếm',
    conceptSummaryVi:
      'Vector embedding giỏi hiểu đồng nghĩa nhưng đôi khi bỏ sót mã sản phẩm chính xác như `ERR-504` hoặc tên hàm cụ thể. Điểm tần suất từ khóa (TF / BM25) bổ sung khả năng khớp chính xác từ vựng cho hệ thống tìm kiếm lai.',
    syntaxBreakdown: [
      { token: 'set(q_terms)', meaningVi: 'Loại trùng từ trong câu truy vấn để không cộng điểm kép một từ khóa' },
      { token: 'd_terms.count(t) / (len(d_terms) + 1)', meaningVi: 'Tính mật độ xuất hiện của từ t có chuẩn hóa theo độ dài văn bản' },
      { token: 'round(tf, 4)', meaningVi: 'Làm tròn điểm số tới 4 chữ số thập phân' },
    ],
    aiConnectionVi:
      'Trong production, lexical search (BM25 qua Elasticsearch, ParadeDB hoặc `rank_bm25`) luôn song hành cùng vector search để tạo Hybrid Search.',
    memoryTipVi:
      'Semantic hiểu "ý", Lexical bắt "chữ" — kết hợp cả hai mới không bỏ lọt mã SKU hay thuật ngữ chuyên ngành!',
    vocabTerms: [
      { en: 'Lexical Search', vi: 'Tìm kiếm khớp từ vựng' },
      { en: 'Term Frequency (TF)', vi: 'Tần suất xuất hiện của từ' },
      { en: 'BM25', vi: 'Thuật toán xếp hạng từ khóa chuẩn mực' },
    ],
  },
  {
    id: 'aie-105',
    track: 'ai-engineering',
    category: 'Hybrid Search & Rerank',
    title: 'Hợp nhất điểm Hybrid Search theo trọng số Alpha',
    titleEn: 'Weighted Hybrid Score Fusion',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm hybrid_score tính alpha * vec_score + (1 - alpha) * kw_score (mặc định alpha=0.7), rồi sắp xếp danh sách ứng viên giảm dần theo điểm tổng hợp.',
    code: `def hybrid_score(vec_score: float, kw_score: float, alpha: float = 0.7) -> float:
    return round(alpha * vec_score + (1 - alpha) * kw_score, 4)
items = [("d1", 0.82, 0.40), ("d2", 0.75, 0.90)]
ranked = sorted(items, key=lambda x: hybrid_score(x[1], x[2]), reverse=True)
print([(d, hybrid_score(v, k)) for d, v, k in ranked])`,
    outputPreview: `[('d2', 0.795), ('d1', 0.694)]`,
    conceptTitleVi: 'Alpha-Weighted Fusion — Cân bằng linh hoạt giữa Ngữ nghĩa và Từ khóa',
    conceptSummaryVi:
      'Công thức tuyến tính `alpha * vec + (1 - alpha) * kw` cho phép điều chỉnh tỷ trọng giữa tìm kiếm vector và từ khóa (cả hai đã chuẩn hóa về `[0, 1]`). Khi `alpha=0.7`, ngữ nghĩa chiếm 70% nhưng tài liệu khớp từ khóa vượt trội vẫn có thể bứt lên đầu.',
    syntaxBreakdown: [
      { token: 'alpha * vec_score + (1 - alpha) * kw_score', meaningVi: 'Tổ hợp lồi giữa điểm vector và điểm từ khóa với tổng trọng số bằng 1' },
      { token: 'key=lambda x: hybrid_score(x[1], x[2])', meaningVi: 'Sắp xếp danh sách tuple dựa trên điểm hybrid tính động' },
      { token: 'reverse=True', meaningVi: 'Xếp hạng giảm dần từ điểm cao nhất xuống thấp nhất' },
    ],
    aiConnectionVi:
      'Ngoài Weighted Fusion, kỹ thuật RRF (Reciprocal Rank Fusion) cũng rất phổ biến khi điểm của hai bộ tìm kiếm không cùng thang đo.',
    memoryTipVi:
      '`alpha` tiến về 1 thiên về Vector (ngữ nghĩa); `alpha` tiến về 0 thiên về Keyword (khớp chính xác)!',
    vocabTerms: [
      { en: 'Hybrid Search', vi: 'Tìm kiếm lai (Vector + Từ khóa)' },
      { en: 'Score Fusion', vi: 'Hợp nhất điểm xếp hạng' },
      { en: 'Weighting Factor', vi: 'Hệ số trọng số' },
    ],
  },
  {
    id: 'aie-106',
    track: 'ai-engineering',
    category: 'Hybrid Search & Rerank',
    title: 'Gộp và khử trùng kết quả từ Multi-Query Expansion',
    titleEn: 'Multi-Query Expansion Deduplication',
    difficulty: 'Trung bình',
    promptVi: 'Duyệt kết quả trả về từ 3 truy vấn đã được viết lại (query_hits) và gộp thành một danh sách ID duy nhất, giữ nguyên thứ tự xuất hiện đầu tiên.',
    code: `query_hits = [["c1", "c2", "c3"], ["c2", "c4", "c1"], ["c5", "c2"]]
merged = []
for hits in query_hits:
    for cid in hits:
        if cid not in merged:
            merged.append(cid)
print(merged)`,
    outputPreview: `['c1', 'c2', 'c3', 'c4', 'c5']`,
    conceptTitleVi: 'Multi-Query Retrieval — Mở rộng độ phủ truy hồi cho câu hỏi mơ hồ',
    conceptSummaryVi:
      'Người dùng thường đặt câu hỏi ngắn hoặc dùng từ khác với tài liệu gốc. Dùng LLM viết lại thành 3–5 biến thể truy vấn (query expansion), truy hồi song song rồi gộp khử trùng giúp kéo thêm các chunk quan trọng mà 1 truy vấn đơn lẻ dễ bỏ sót.',
    syntaxBreakdown: [
      { token: 'for hits in query_hits:', meaningVi: 'Duyệt qua danh sách kết quả của từng câu truy vấn mở rộng' },
      { token: 'if cid not in merged:', meaningVi: 'Chỉ thêm chunk ID chưa từng xuất hiện để loại bỏ trùng lặp' },
      { token: 'merged.append(cid)', meaningVi: 'Bảo toàn thứ tự ưu tiên theo lượt truy hồi' },
    ],
    aiConnectionVi:
      'Sau khi gộp ứng viên từ Multi-Query Expansion, hệ thống thường đẩy toàn bộ danh sách `merged` sang Cross-Encoder Reranker để chọn lại Top-5 tinh gọn.',
    memoryTipVi:
      'Hỏi 1 kiểu có thể hụt — hỏi 3 góc nhìn rồi gộp khử trùng giúp tăng Recall vượt trội!',
    vocabTerms: [
      { en: 'Query Expansion', vi: 'Mở rộng/viết lại câu truy vấn' },
      { en: 'Recall', vi: 'Độ phủ truy hồi' },
      { en: 'Candidate Pool', vi: 'Tập ứng viên trước khi xếp hạng lại' },
    ],
  },
  {
    id: 'aie-107',
    track: 'ai-engineering',
    category: 'Hybrid Search & Rerank',
    title: 'Bước truy hồi HyDE (Hypothetical Document Embeddings)',
    titleEn: 'HyDE Retrieval Pipeline Step',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm hyde_retrieve nhờ LLM sinh một đoạn trả lời giả định cho câu hỏi, nhúng đoạn văn giả định đó thành vector rồi dùng vector này truy vấn tài liệu thật.',
    code: `def hyde_retrieve(query: str, llm_fn, embed_fn, search_fn) -> list[str]:
    prompt = f"Write a factual paragraph answering: {query}"
    hypo_doc = llm_fn(prompt)
    hypo_vec = embed_fn(hypo_doc)
    return search_fn(hypo_vec, top_k=5)
print(hyde_retrieve("What is HNSW?", str, lambda s: [0.5], lambda v, top_k: ["d1"]))`,
    outputPreview: `['d1']`,
    conceptTitleVi: 'HyDE — Thu hẹp khoảng cách ngữ nghĩa giữa Câu hỏi và Tài liệu',
    conceptSummaryVi:
      'Câu hỏi thường rất ngắn và khác văn phong so với đoạn văn chứa đáp án trong tài liệu. HyDE (Hypothetical Document Embeddings) yêu cầu LLM viết nháp một đoạn tài liệu giả định, rồi embed đoạn nháp đó để tìm kiếm — nhờ vậy so sánh "tài liệu với tài liệu" thay vì "câu hỏi với tài liệu".',
    syntaxBreakdown: [
      { token: 'hypo_doc = llm_fn(prompt)', meaningVi: 'Sinh đoạn văn giả định có cấu trúc và từ vựng giống tài liệu thật' },
      { token: 'hypo_vec = embed_fn(hypo_doc)', meaningVi: 'Chuyển đoạn văn giả định sang vector embedding để truy vấn' },
      { token: 'search_fn(hypo_vec, top_k=5)', meaningVi: 'Tìm 5 tài liệu thật gần nhất với vector giả định trong Vector DB' },
    ],
    aiConnectionVi:
      'HyDE rất hữu ích cho câu hỏi khái niệm phức tạp; lưu ý đoạn giả định chỉ dùng để TÌM tài liệu thật, tuyệt đối không trả thẳng cho người dùng.',
    memoryTipVi:
      'HyDE = "Vẽ hình dung đáp án trước, rồi mang đi so tìm tài liệu thật khớp nhất"!',
    vocabTerms: [
      { en: 'HyDE', vi: 'Nhúng tài liệu giả định' },
      { en: 'Asymmetric Search', vi: 'Tìm kiếm bất đối xứng (câu hỏi ngắn -> văn bản dài)' },
      { en: 'Zero-Shot Retrieval', vi: 'Truy hồi không cần huấn luyện lại' },
    ],
  },
  {
    id: 'aie-108',
    track: 'ai-engineering',
    category: 'Hybrid Search & Rerank',
    title: 'Xếp hạng lại (Rerank) cặp (chunk, score) và cắt Top-5',
    titleEn: 'Cross-Encoder Reranker Top-5 Slice',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm rerank_top5 ghép danh sách chunks với điểm chấm từ Cross-Encoder, sắp xếp giảm dần theo điểm rerank và trả về tối đa 5 phần tử đầu.',
    code: `def rerank_top5(chunks: list[str], scores: list[float]) -> list[tuple[str, float]]:
    scored = list(zip(chunks, scores))
    ranked = sorted(scored, key=lambda x: x[1], reverse=True)
    return ranked[:5]
print(rerank_top5(["c1", "c2", "c3"], [0.41, 0.95, 0.78]))`,
    outputPreview: `[('c2', 0.95), ('c3', 0.78), ('c1', 0.41)]`,
    conceptTitleVi: 'Two-Stage Retrieval — Bi-Encoder tìm rộng, Cross-Encoder chấm sâu',
    conceptSummaryVi:
      'Vector search (Bi-Encoder) rất nhanh để rút từ 1 triệu xuống 50 ứng viên, nhưng độ chính xác xếp hạng kém hơn Cross-Encoder (đọc đồng thời cả query và chunk). Rerank top ứng viên rồi cắt `[:5]` là đòn bẩy nâng chất lượng RAG hiệu quả nhất.',
    syntaxBreakdown: [
      { token: 'list(zip(chunks, scores))', meaningVi: 'Ghép từng đoạn văn với điểm liên quan tương ứng từ mô hình reranker' },
      { token: 'key=lambda x: x[1], reverse=True', meaningVi: 'Sắp xếp giảm dần theo phần tử thứ hai (rerank_score)' },
      { token: 'ranked[:5]', meaningVi: 'Giữ lại đúng Top-5 chunk tinh túy nhất để đưa vào prompt LLM' },
    ],
    aiConnectionVi:
      'Các dịch vụ Rerank như Vertex AI Ranking API, Cohere Rerank hay BGE-Reranker đều theo đúng mô hình nhận 20–50 chunks và trả về Top-5.',
    memoryTipVi:
      'Retrieval hai tầng: Tầng 1 kéo 50 ứng viên (rộng) -> Tầng 2 Rerank lấy Top-5 (sắc)!',
    vocabTerms: [
      { en: 'Cross-Encoder', vi: 'Mô hình chấm điểm cặp truy vấn-tài liệu đồng thời' },
      { en: 'Reranking', vi: 'Xếp hạng lại kết quả truy hồi' },
      { en: 'Two-Stage Retrieval', vi: 'Truy hồi hai giai đoạn' },
    ],
  },
  {
    id: 'aie-109',
    track: 'ai-engineering',
    category: 'Hybrid Search & Rerank',
    title: 'Lọc đa dạng kiểu MMR bỏ qua chunk gần trùng lặp (sim > 0.92)',
    titleEn: 'MMR-Style Diversity Filter',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm filter_diverse duyệt danh sách vector đã chuẩn hóa và chỉ giữ lại chỉ số của vector nào có cosine similarity <= 0.92 với mọi vector đã chọn.',
    code: `import numpy as np
def filter_diverse(vecs: list[np.ndarray], max_sim: float = 0.92) -> list[int]:
    kept = []
    for i, v in enumerate(vecs):
        if all(float(v @ vecs[j]) <= max_sim for j in kept):
            kept.append(i)
    return kept`,
    outputPreview: `[0, 2]  # Bỏ qua vector 1 nếu giống vector 0 hơn 0.92`,
    conceptTitleVi: 'Diversity / MMR Filtering — Tránh lãng phí context cho các chunk trùng ý',
    conceptSummaryVi:
      'Top-5 từ vector search thường chứa 3–4 đoạn gần như giống hệt nhau (ví dụ do overlap chunking hoặc tài liệu lặp nội dung). Bộ lọc đa dạng kiểu MMR bỏ qua ứng viên có độ tương đồng `> 0.92` với các chunk đã chọn để nhường chỗ cho góc nhìn mới.',
    syntaxBreakdown: [
      { token: 'enumerate(vecs)', meaningVi: 'Lấy đồng thời chỉ số i và vector v khi duyệt theo thứ tự xếp hạng sẵn có' },
      { token: 'all(float(v @ vecs[j]) <= max_sim for j in kept)', meaningVi: 'Đảm bảo ứng viên v không quá giống bất kỳ chunk nào đã được chọn trước đó' },
      { token: 'kept.append(i)', meaningVi: 'Lưu chỉ số của chunk đủ độ mới mẻ vào danh sách kết quả' },
    ],
    aiConnectionVi:
      'Rất quan trọng với các câu hỏi tổng hợp ("So sánh 3 phương án..."), nơi LLM cần thông tin đa chiều thay vì 5 đoạn nói cùng một ý.',
    memoryTipVi:
      'Một chunk mới chỉ được vào Top-K nếu nó khác biệt đủ xa (`<= 0.92`) so với TẤT CẢ (`all`) các chunk đã chọn!',
    vocabTerms: [
      { en: 'Maximal Marginal Relevance (MMR)', vi: 'Độ liên quan biên tối đa (cân bằng liên quan & đa dạng)' },
      { en: 'Near-Duplicate Chunk', vi: 'Đoạn văn gần trùng lặp' },
      { en: 'Information Diversity', vi: 'Tính đa dạng thông tin' },
    ],
  },
  {
    id: 'aie-110',
    track: 'ai-engineering',
    category: 'Hybrid Search & Rerank',
    title: 'Ánh xạ Parent-Child Chunk (tìm đoạn nhỏ, trả đoạn cha lớn)',
    titleEn: 'Parent-Child Chunk Mapping',
    difficulty: 'Trung bình',
    promptVi: 'Từ danh sách hit_children tìm được, tra cứu parent_id tương ứng, khử trùng giữ nguyên thứ tự bằng dict.fromkeys rồi lấy nội dung đầy đủ từ parent_map.',
    code: `child_to_parent = {"c1": "p1", "c2": "p1", "c3": "p2"}
parent_map = {"p1": "Full section 1...", "p2": "Full section 2..."}
hit_children = ["c1", "c2", "c3"]
parent_ids = list(dict.fromkeys(child_to_parent[c] for c in hit_children))
contexts = [parent_map[pid] for pid in parent_ids]
print(contexts)`,
    outputPreview: `['Full section 1...', 'Full section 2...']`,
    conceptTitleVi: 'Small-to-Big Retrieval — Tìm kiếm chính xác trên đoạn nhỏ, sinh câu trả lời trên đoạn lớn',
    conceptSummaryVi:
      'Chunk nhỏ (100–200 token) cho vector sắc nét giúp tìm đúng câu đích, nhưng lại thiếu ngữ cảnh xung quanh khi đưa cho LLM. Mẫu Parent-Child index các `child` nhỏ để search, rồi trả về `parent` lớn hơn và khử trùng nếu nhiều child trỏ về cùng một parent.',
    syntaxBreakdown: [
      { token: 'child_to_parent[c]', meaningVi: 'Ánh xạ từ ID đoạn nhỏ khớp truy vấn sang ID đoạn cha chứa nó' },
      { token: 'list(dict.fromkeys(...))', meaningVi: 'Khử trùng parent_id mà vẫn giữ đúng thứ tự xếp hạng ưu tiên' },
      { token: 'parent_map[pid]', meaningVi: 'Tra cứu văn bản đầy đủ của đoạn cha để ghép vào context cho LLM' },
    ],
    aiConnectionVi:
      'Parent-Document Retrieval là một trong những kiến trúc RAG production phổ biến nhất vì giải quyết triệt để mâu thuẫn "chunk nhỏ tìm chuẩn vs chunk lớn đủ ngữ cảnh".',
    memoryTipVi:
      'Tìm bằng con (`child_id`), trả lời bằng cha (`parent_map`), khử trùng bằng `dict.fromkeys`!',
    vocabTerms: [
      { en: 'Parent-Child Retrieval', vi: 'Truy hồi phân cấp cha-con' },
      { en: 'Small-to-Big Chunking', vi: 'Tìm đoạn nhỏ, mở rộng sang đoạn lớn' },
      { en: 'Order-Preserving Deduplication', vi: 'Khử trùng giữ nguyên thứ tự' },
    ],
  },

  // =========================================================================
  // 4. PRODUCTION VECTOR DBs (aie-111 -> aie-113)
  // =========================================================================
  {
    id: 'aie-111',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Truy vấn Cosine Distance bằng SQL trên pgvector',
    titleEn: 'pgvector SQL Cosine Distance Query',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết câu truy vấn SQL pgvector tính cosine similarity bằng 1 - (embedding <=> %s), lọc theo dept, sắp xếp ORDER BY embedding <=> %s LIMIT %s và gọi cur.execute an toàn.',
    code: `sql = (
    "SELECT id, content, 1 - (embedding <=> %s) AS score "
    "FROM doc_chunks WHERE dept = %s "
    "ORDER BY embedding <=> %s LIMIT %s"
)
cur.execute(sql, (query_vec, "hr", query_vec, 5))
rows = cur.fetchall()`,
    outputPreview: `[('c1', 'Leave policy...', 0.91), ('c4', 'Bonus rules...', 0.84)]`,
    conceptTitleVi: 'pgvector <=> Operator — Tìm kiếm vector ngay trong PostgreSQL production',
    conceptSummaryVi:
      'Tiện ích `pgvector` cung cấp toán tử `<=>` tính Cosine Distance (khoảng cách từ 0 đến 2, càng nhỏ càng giống), nên `1 - (embedding <=> %s)` chính là Cosine Similarity. Dùng `ORDER BY embedding <=> %s LIMIT %s` cho phép Postgres tận dụng chỉ mục HNSW hoặc IVFFlat.',
    syntaxBreakdown: [
      { token: 'embedding <=> %s', meaningVi: 'Toán tử Cosine Distance của pgvector (khác <-> là L2 và <#> là Inner Product)' },
      { token: '1 - (embedding <=> %s) AS score', meaningVi: 'Đổi khoảng cách sang điểm tương đồng để dễ đặt ngưỡng lọc' },
      { token: 'cur.execute(sql, (...))', meaningVi: 'Truyền tham số hóa (parameterized query) chống SQL Injection' },
    ],
    aiConnectionVi:
      'Rất nhiều đội ngũ chọn Postgres + pgvector vì có thể kết hợp ACID transaction, JOIN bảng quyền người dùng và vector search trong cùng một hệ quản trị CSDL.',
    memoryTipVi:
      'Nhớ 3 toán tử pgvector: `<->` là L2, `<=>` là Cosine (có dấu `=`), `<#>` là Inner Product!',
    vocabTerms: [
      { en: 'Cosine Distance', vi: 'Khoảng cách Cosine (1 - Cosine Similarity)' },
      { en: 'HNSW Index', vi: 'Chỉ mục đồ thị tìm kiếm vector gần đúng tốc độ cao' },
      { en: 'Parameterized Query', vi: 'Truy vấn SQL truyền tham số an toàn' },
    ],
  },
  {
    id: 'aie-112',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Xây cấu trúc Point & Payload cho Qdrant Vector DB',
    titleEn: 'Qdrant Point Payload Structure',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm build_qdrant_point trả về dict chuẩn Qdrant gồm các khóa "id", "vector" và "payload" chứa {"source", "page"}.',
    code: `def build_qdrant_point(cid: str, vec: list[float], source: str, page: int) -> dict:
    return {
        "id": cid,
        "vector": vec,
        "payload": {"source": source, "page": page},
    }
print(build_qdrant_point("doc-01", [0.12, -0.34], "handbook.pdf", 4))`,
    outputPreview: `{'id': 'doc-01', 'vector': [0.12, -0.34], 'payload': {'source': 'handbook.pdf', 'page': 4}}`,
    conceptTitleVi: 'Qdrant Point Schema — Tách biệt Vector toán học và Payload nghiệp vụ',
    conceptSummaryVi:
      'Mỗi bản ghi (Point) trong Qdrant gồm đúng 3 phần: `id` duy nhất, `vector` số thực để tìm kiếm gần nhất, và `payload` dạng JSON lưu metadata (`source`, `page`, `dept`, `text`) phục vụ cả pre-filtering lẫn trích dẫn nguồn.',
    syntaxBreakdown: [
      { token: '"id": cid', meaningVi: 'Định danh duy nhất của point (UUID hoặc số nguyên trên Qdrant server)' },
      { token: '"vector": vec', meaningVi: 'Mảng số thực biểu diễn embedding của đoạn văn bản' },
      { token: '"payload": {"source": source, "page": page}', meaningVi: 'Siêu dữ liệu JSON đi kèm để lọc điều kiện và hiển thị nguồn trang' },
    ],
    aiConnectionVi:
      'Thiết kế `payload` chuẩn ngay từ đầu (luôn có `source`, `page`, `updated_at`) giúp việc kiểm chứng trích dẫn và đồng bộ dữ liệu sau này cực kỳ nhẹ nhàng.',
    memoryTipVi:
      'Mọi Vector DB chuyên dụng (Qdrant, Pinecone, Milvus) đều xoay quanh bộ 3 kinh điển: `id` + `vector` + `payload/metadata`!',
    vocabTerms: [
      { en: 'Vector Point', vi: 'Điểm dữ liệu trong cơ sở dữ liệu vector' },
      { en: 'Payload', vi: 'Siêu dữ liệu JSON gắn kèm vector' },
      { en: 'Upsert Batch', vi: 'Ghi/cập nhật hàng loạt điểm dữ liệu' },
    ],
  },
  {
    id: 'aie-113',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'Upsert và truy vấn lọc Metadata trên ChromaDB',
    titleEn: 'ChromaDB Collection Upsert & Filtered Query',
    difficulty: 'Trung bình',
    promptVi: 'Tạo hoặc lấy collection "kb" trong ChromaDB, gọi col.upsert lưu 1 tài liệu kèm metadata {"lang": "vi"}, rồi gọi col.query có bộ lọc where={"lang": "vi"}.',
    code: `import chromadb
col = chromadb.Client().get_or_create_collection("kb")
col.upsert(ids=["c1"], documents=["RAG guide"], metadatas=[{"lang": "vi"}])
res = col.query(query_texts=["RAG"], n_results=3, where={"lang": "vi"})
print(res["ids"])`,
    outputPreview: `[['c1']]`,
    conceptTitleVi: 'ChromaDB — Vòng đời Collection từ Upsert đến Filtered Query trong 5 dòng',
    conceptSummaryVi:
      'ChromaDB là Vector DB mã nguồn mở cực kỳ gọn cho prototyping và dịch vụ local/embedded. `get_or_create_collection` đảm bảo chạy lại không lỗi, `upsert` thêm mới hoặc cập nhật theo `ids`, còn tham số `where` lọc chính xác theo metadata.',
    syntaxBreakdown: [
      { token: 'get_or_create_collection("kb")', meaningVi: 'Mở collection "kb" nếu đã có, hoặc tạo mới nếu chưa tồn tại' },
      { token: 'col.upsert(ids=..., documents=..., metadatas=...)', meaningVi: 'Ghi dữ liệu idempotent theo danh sách song song ids, văn bản và metadata' },
      { token: 'where={"lang": "vi"}', meaningVi: 'Bộ lọc metadata dạng JSON chỉ truy vấn các tài liệu tiếng Việt' },
    ],
    aiConnectionVi:
      'Chú ý `res["ids"]` trả về danh sách lồng nhau (list of lists) vì `query_texts` hỗ trợ truyền nhiều truy vấn cùng lúc.',
    memoryTipVi:
      'Trong ChromaDB, kết quả `query` luôn là 2 chiều (`res["ids"][0]` ứng với câu hỏi đầu tiên)!',
    vocabTerms: [
      { en: 'Collection', vi: 'Tập hợp các vector cùng không gian tìm kiếm' },
      { en: 'Metadata Filter', vi: 'Bộ lọc điều kiện siêu dữ liệu' },
      { en: 'Embedded Vector Store', vi: 'Kho vector nhúng chạy trực tiếp trong ứng dụng' },
    ],
  },

  // =========================================================================
  // 5. RAG GROUNDING, SYNC & EVALS (aie-114 -> aie-120)
  // =========================================================================
  {
    id: 'aie-114',
    track: 'ai-engineering',
    category: 'RAG Grounding & Eval',
    title: 'Đóng gói Context giới hạn tối đa chunk từ cùng một tài liệu',
    titleEn: 'Source-Deduplicated Context Packer',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm pack_balanced duyệt danh sách chunks đã xếp hạng và chỉ lấy tối đa max_per_doc=2 chunk cho mỗi giá trị c["source"].',
    code: `def pack_balanced(chunks: list[dict], max_per_doc: int = 2) -> list[dict]:
    counts, packed = {}, []
    for c in chunks:
        if counts.get(c["source"], 0) < max_per_doc:
            counts[c["source"]] = counts.get(c["source"], 0) + 1
            packed.append(c)
    return packed`,
    outputPreview: `[{'source': 'a.pdf', ...}, {'source': 'a.pdf', ...}, {'source': 'b.pdf', ...}]`,
    conceptTitleVi: 'Per-Source Cap — Ngăn một tài liệu dài chiếm trọn toàn bộ Context Window',
    conceptSummaryVi:
      'Một file PDF 200 trang dễ chiếm hết cả Top-5 kết quả tìm kiếm, đẩy các tài liệu ngắn nhưng quan trọng ra ngoài. Giới hạn `max_per_doc=2` giúp phân bổ công bằng nguồn tri thức đưa vào prompt cho LLM.',
    syntaxBreakdown: [
      { token: 'counts.get(c["source"], 0)', meaningVi: 'Lấy số chunk đã chọn từ tài liệu hiện tại (mặc định 0 nếu chưa có)' },
      { token: '< max_per_doc', meaningVi: 'Chỉ cho phép thêm chunk nếu tài liệu nguồn chưa chạm trần giới hạn' },
      { token: 'counts[c["source"]] = ... + 1', meaningVi: 'Tăng bộ đếm cho nguồn vừa được đưa vào danh sách packed' },
    ],
    aiConnectionVi:
      'Kết hợp per-source cap với Reranking tạo ra context vừa chính xác vừa đa nguồn, đặc biệt hữu ích trong RAG hỏi đáp chính sách hoặc nghiên cứu.',
    memoryTipVi:
      'Dùng dict `counts` để đếm theo `c["source"]` — mỗi tài liệu chỉ được tối đa `max_per_doc` suất vào prompt!',
    vocabTerms: [
      { en: 'Context Packing', vi: 'Đóng gói ngữ cảnh vào prompt' },
      { en: 'Source Diversity', vi: 'Đa dạng nguồn tài liệu' },
      { en: 'Per-Document Cap', vi: 'Giới hạn số đoạn tối đa mỗi tài liệu' },
    ],
  },
  {
    id: 'aie-115',
    track: 'ai-engineering',
    category: 'RAG Grounding & Eval',
    title: 'Kiểm chứng trích dẫn [p.X] do LLM sinh ra so với trang truy hồi',
    titleEn: 'RAG Citation Verifier Guardrail',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng re.findall(r"\\[p\\.(\\d+)\\]", answer) trích toàn bộ số trang LLM đã trích dẫn, rồi đối chiếu hiệu tập hợp với retrieved_pages để phát hiện trang bịa đặt.',
    code: `import re
answer = "Policy applies to all staff [p.2] and contractors [p.9]."
retrieved_pages = {2, 5, 7}
cited = {int(p) for p in re.findall(r"\\[p\\.(\\d+)\\]", answer)}
invalid = sorted(cited - retrieved_pages)
print({"valid": not invalid, "hallucinated_pages": invalid})`,
    outputPreview: `{'valid': False, 'hallucinated_pages': [9]}`,
    conceptTitleVi: 'Citation Verification — Phát hiện tự động trích dẫn ảo (Hallucinated Citations)',
    conceptSummaryVi:
      'LLM đôi khi tự bịa ra số trang như `[p.9]` dù hệ thống chỉ cung cấp các trang `{2, 5, 7}`. Trích xuất mọi citation bằng regex và lấy phép trừ tập hợp `cited - retrieved_pages` giúp chặn hoặc cảnh báo ngay trước khi hiển thị cho người dùng.',
    syntaxBreakdown: [
      { token: 'r"\\[p\\.(\\d+)\\]"', meaningVi: 'Khớp chính xác mẫu [p.X] và bắt nhóm chữ số X bằng ngoặc tròn (\\d+)' },
      { token: '{int(p) for p in ...}', meaningVi: 'Set comprehension chuyển các số trang trích được thành tập số nguyên' },
      { token: 'cited - retrieved_pages', meaningVi: 'Hiệu hai tập hợp: tìm ra các trang LLM trích dẫn nhưng không hề tồn tại trong ngữ cảnh' },
    ],
    aiConnectionVi:
      'Đây là guardrail bắt buộc trong RAG pháp lý, y tế và tài chính — nơi một trích dẫn sai nguồn làm mất toàn bộ độ tin cậy của sản phẩm.',
    memoryTipVi:
      'Phép trừ tập hợp `cited - retrieved` rỗng thì an toàn; còn dư phần tử nào là LLM đang bịa số trang!',
    vocabTerms: [
      { en: 'Citation Grounding', vi: 'Kiểm chứng căn cứ trích dẫn' },
      { en: 'Hallucinated Citation', vi: 'Trích dẫn bịa đặt không có trong nguồn' },
      { en: 'Post-Generation Guardrail', vi: 'Hàng rào kiểm tra sau khi sinh văn bản' },
    ],
  },
  {
    id: 'aie-116',
    track: 'ai-engineering',
    category: 'RAG Grounding & Eval',
    title: 'Cơ chế từ chối trả lời (Abstention Guard) khi điểm truy hồi quá thấp',
    titleEn: 'Low-Confidence Abstention Guard',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm answer_or_abstain: nếu danh sách hits rỗng hoặc điểm cao nhất hits[0][1] < min_score thì trả về câu từ chối "Không tìm thấy thông tin phù hợp trong tài liệu.".',
    code: `def answer_or_abstain(hits: list[tuple[str, float]], min_score: float = 0.7) -> str:
    if not hits or hits[0][1] < min_score:
        return "Không tìm thấy thông tin phù hợp trong tài liệu."
    return f"Context ready: {hits[0][0]}"
print(answer_or_abstain([("chunk_4", 0.48)]))`,
    outputPreview: `Không tìm thấy thông tin phù hợp trong tài liệu.`,
    conceptTitleVi: 'Graceful Abstention — Thà nói "không biết" còn hơn bịa câu trả lời sai',
    conceptSummaryVi:
      'Khi điểm retrieval cao nhất vẫn dưới ngưỡng tin cậy (`min_score`), việc ép LLM trả lời gần như chắc chắn dẫn đến ảo giác. Short-circuit trả về thông báo chuẩn ngay ở tầng Python vừa loại bỏ rủi ro sai lệch, vừa tiết kiệm 100% chi phí token gọi LLM.',
    syntaxBreakdown: [
      { token: 'if not hits or hits[0][1] < min_score:', meaningVi: 'Đánh giá short-circuit: kiểm tra rỗng trước rồi mới truy cập phần tử đầu tiên' },
      { token: 'hits[0][1]', meaningVi: 'Lấy điểm số của chunk đứng đầu (cao điểm nhất) trong danh sách đã sắp xếp' },
    ],
    aiConnectionVi:
      'Abstention Guard kết hợp với prompt hệ thống chặt chẽ giúp hệ thống RAG đạt tỷ lệ trung thực (faithfulness) cao trong doanh nghiệp.',
    memoryTipVi:
      'Luôn kiểm tra `not hits` TRƯỚC `hits[0][1]` để tránh lỗi `IndexError` khi danh sách rỗng!',
    vocabTerms: [
      { en: 'Abstention', vi: 'Từ chối trả lời khi thiếu căn cứ' },
      { en: 'Faithfulness', vi: 'Độ trung thực với tài liệu nguồn' },
      { en: 'Short-Circuit Evaluation', vi: 'Đánh giá đoản mạch' },
    ],
  },
  {
    id: 'aie-117',
    track: 'ai-engineering',
    category: 'Embeddings & Vector DB',
    title: 'So sánh Diff để đồng bộ Index tăng dần (Incremental Sync)',
    titleEn: 'Incremental Index Sync Diff',
    difficulty: 'Trung bình',
    promptVi: 'So sánh old_idx và cur_idx (ánh xạ doc_id -> content_hash) để tách ra 3 nhóm: new_hashes (mới thêm), updated_hashes (đổi nội dung) và deleted_ids (đã xóa).',
    code: `old_idx = {"d1": "h1", "d2": "h2", "d3": "h3"}
cur_idx = {"d1": "h1", "d2": "h2_v2", "d4": "h4"}
new_hashes = {k: v for k, v in cur_idx.items() if k not in old_idx}
updated_hashes = {k: v for k, v in cur_idx.items() if k in old_idx and old_idx[k] != v}
deleted_ids = [k for k in old_idx if k not in cur_idx]
print(new_hashes, updated_hashes, deleted_ids)`,
    outputPreview: `{'d4': 'h4'} {'d2': 'h2_v2'} ['d3']`,
    conceptTitleVi: 'Incremental Indexing — Chỉ re-embed đúng những tài liệu thực sự thay đổi',
    conceptSummaryVi:
      'Xóa sạch và nhúng lại hàng trăm nghìn tài liệu mỗi ngày là cực kỳ tốn kém và chậm chạp. Lưu bảng ánh xạ `doc_id -> content_hash` rồi tính diff 3 chiều (`new`, `updated`, `deleted`) giúp chỉ gọi embedding cho phần thay đổi và xóa sạch vector mồ côi.',
    syntaxBreakdown: [
      { token: 'if k not in old_idx', meaningVi: 'Xác định các tài liệu mới xuất hiện cần nhúng và insert lần đầu' },
      { token: 'if k in old_idx and old_idx[k] != v', meaningVi: 'Phát hiện tài liệu đã sửa nội dung (hash đổi) để re-chunk và upsert' },
      { token: '[k for k in old_idx if k not in cur_idx]', meaningVi: 'Tìm các tài liệu đã bị xóa ở nguồn để gỡ khỏi Vector DB' },
    ],
    aiConnectionVi:
      'Cơ chế đồng bộ tăng dần là xương sống của các connector kết nối Google Drive, Notion, Confluence hoặc SharePoint vào RAG.',
    memoryTipVi:
      'Đồng bộ thông minh luôn có đủ 3 mũi tên: New (thêm), Updated (hash khác -> ghi đè), Deleted (mất ở nguồn -> xóa vector)!',
    vocabTerms: [
      { en: 'Incremental Sync', vi: 'Đồng bộ tăng dần' },
      { en: 'Change Detection', vi: 'Phát hiện thay đổi dữ liệu' },
      { en: 'Stale Vector', vi: 'Vector cũ lỗi thời cần xóa/cập nhật' },
    ],
  },
  {
    id: 'aie-118',
    track: 'ai-engineering',
    category: 'RAG Grounding & Eval',
    title: 'Tính chỉ số Mean Reciprocal Rank (MRR) đánh giá Retrieval',
    titleEn: 'Mean Reciprocal Rank (MRR) Calculator',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm compute_mrr duyệt song song danh sách kết quả xếp hạng và gold_ids, tính 1/(rank+1) nếu tìm thấy (ngược lại 0.0) rồi lấy trung bình toàn bộ tập eval.',
    code: `def compute_mrr(results: list[list[str]], gold_ids: list[str]) -> float:
    rrs = []
    for ranked, gold in zip(results, gold_ids):
        rr = 1.0 / (ranked.index(gold) + 1) if gold in ranked else 0.0
        rrs.append(rr)
    return round(sum(rrs) / len(rrs), 4)
print(compute_mrr([["d2", "d1"], ["d5", "d4"]], ["d1", "d5"]))`,
    outputPreview: `0.75`,
    conceptTitleVi: 'MRR — Đo xem đáp án đúng đứng cao đến đâu trong bảng xếp hạng',
    conceptSummaryVi:
      'Khác với Recall chỉ quan tâm "có xuất hiện hay không", MRR thưởng điểm cao nhất (`1.0`) khi tài liệu đúng đứng hạng 1, giảm còn `0.5` ở hạng 2 và `0.33` ở hạng 3. Đây là thước đo vàng khi tinh chỉnh Hybrid Search và Cross-Encoder Reranker.',
    syntaxBreakdown: [
      { token: 'zip(results, gold_ids)', meaningVi: 'Ghép từng danh sách Top-K dự đoán với ID tài liệu chuẩn tương ứng' },
      { token: '1.0 / (ranked.index(gold) + 1)', meaningVi: 'Tính nghịch đảo thứ hạng 1-based (vì list Python đánh chỉ số từ 0)' },
      { token: 'sum(rrs) / len(rrs)', meaningVi: 'Lấy trung bình Reciprocal Rank trên toàn bộ tập truy vấn đánh giá' },
    ],
    aiConnectionVi:
      'LLM chú ý mạnh nhất vào các chunk đầu tiên trong context (hiệu ứng Lost in the Middle), nên cải thiện MRR giúp tăng trực tiếp chất lượng câu trả lời.',
    memoryTipVi:
      'Hạng 1 được `1/1`, hạng 2 được `1/2`, hạng 3 được `1/3`, trượt được `0` — cộng lại chia đều là ra MRR!',
    vocabTerms: [
      { en: 'Mean Reciprocal Rank (MRR)', vi: 'Trung bình thứ hạng nghịch đảo' },
      { en: 'Ground Truth', vi: 'Dữ liệu chuẩn đối chiếu' },
      { en: 'Retrieval Evaluation', vi: 'Đánh giá chất lượng truy hồi' },
    ],
  },
  {
    id: 'aie-119',
    track: 'ai-engineering',
    category: 'RAG Grounding & Eval',
    title: 'Tính Precision@K đo tỷ lệ tín hiệu trên nhiễu của Top-K',
    titleEn: 'Precision@K Retrieval Evaluator',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm precision_at_k cắt Top-K kết quả truy hồi, đếm số lượng doc_id nằm trong tập relevant và chia cho k để đo độ tinh sạch của ngữ cảnh.',
    code: `def precision_at_k(retrieved: list[str], relevant: set[str], k: int) -> float:
    top_k = retrieved[:k]
    hits = sum(1 for doc_id in top_k if doc_id in relevant)
    return round(hits / max(k, 1), 4)
score = precision_at_k(["d1", "d2", "d3", "d4"], {"d1", "d3"}, k=4)
print(f"Precision@4 = {score}")`,
    outputPreview: `Precision@4 = 0.5`,
    conceptTitleVi: 'Precision@K — Đánh giá độ gọn sạch (Signal-to-Noise Ratio) của Top-K',
    conceptSummaryVi:
      'Nếu đưa 10 chunk vào prompt mà chỉ 1 chunk liên quan (`Precision@10 = 0.1`), 9 chunk nhiễu còn lại sẽ vừa tốn tiền token vừa dễ làm LLM phân tâm. Đo `Precision@K` cùng `Recall@K` giúp bạn chọn đúng kích thước `K` và ngưỡng lọc tối ưu.',
    syntaxBreakdown: [
      { token: 'retrieved[:k]', meaningVi: 'Chỉ xét đúng K kết quả đứng đầu trong danh sách truy hồi' },
      { token: 'sum(1 for doc_id in top_k if doc_id in relevant)', meaningVi: 'Đếm số tài liệu đúng bằng generator expression kết hợp tra cứu O(1) trên set' },
      { token: 'hits / max(k, 1)', meaningVi: 'Tính tỷ lệ chính xác an toàn, tránh lỗi chia cho 0 nếu k=0' },
    ],
    aiConnectionVi:
      'Mỗi khi đổi chiến lược chunking, đổi embedding model hay bật reranker, hãy chạy bộ eval đo `Precision@K` và `MRR` trước khi deploy.',
    memoryTipVi:
      'Precision@K hỏi: "Trong K chunk mình nhét cho LLM, có bao nhiêu phần trăm là HÀNG THẬT?"',
    vocabTerms: [
      { en: 'Precision@K', vi: 'Độ chính xác trong Top-K kết quả' },
      { en: 'Signal-to-Noise Ratio', vi: 'Tỷ lệ tín hiệu trên nhiễu' },
      { en: 'Offline Eval Suite', vi: 'Bộ kiểm thử đánh giá ngoại tuyến' },
    ],
  },
  {
    id: 'aie-120',
    track: 'ai-engineering',
    category: 'RAG Grounding & Eval',
    title: 'Kiểm tra tỷ lệ Token Query + Context so với ngân sách Prompt',
    titleEn: 'Query-Context Token Budget Ratio Check',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm check_context_budget ước lượng số token của query và các chunks (len // 4), tính tỷ lệ chiếm dụng so với max_tokens và gắn cờ over_budget nếu vượt 0.85.',
    code: `def check_context_budget(query: str, chunks: list[str], max_tokens: int = 2000) -> dict:
    q_tok = len(query) // 4
    ctx_tok = sum(len(c) // 4 for c in chunks)
    ratio = round((q_tok + ctx_tok) / max_tokens, 3)
    return {"total_est": q_tok + ctx_tok, "ratio": ratio, "over_budget": ratio > 0.85}
print(check_context_budget("RAG evals?", ["chunk text " * 120] * 4, max_tokens=1000))`,
    outputPreview: `{'total_est': 1322, 'ratio': 1.322, 'over_budget': True}`,
    conceptTitleVi: 'Prompt Budget Guard — Giữ khoảng trống an toàn cho System Prompt và Output',
    conceptSummaryVi:
      'Nhồi quá nhiều chunk truy hồi dễ làm tràn giới hạn context hoặc đẩy độ trễ & chi phí tăng vọt. Kiểm tra tỷ lệ `(query_tokens + context_tokens) / max_tokens` với ngưỡng an toàn `<= 0.85` giúp luôn chừa ít nhất 15% ngân sách cho system instructions và câu trả lời sinh ra.',
    syntaxBreakdown: [
      { token: 'len(query) // 4', meaningVi: 'Ước lượng nhanh số token tiếng Anh (~4 ký tự/token) mà không cần gọi API đếm token' },
      { token: 'sum(len(c) // 4 for c in chunks)', meaningVi: 'Cộng dồn tổng token ước lượng của toàn bộ các chunk truy hồi' },
      { token: '"over_budget": ratio > 0.85', meaningVi: 'Cảnh báo sớm khi mức sử dụng vượt 85% ngân sách để kích hoạt cắt bớt hoặc tóm tắt' },
    ],
    aiConnectionVi:
      'Trong production, khi `over_budget` là `True`, hệ thống tự động hạ số lượng chunk, nén ngữ cảnh hoặc gọi `client.models.count_tokens` để tính chính xác trước khi gửi LLM.',
    memoryTipVi:
      'Đừng bao giờ dùng 100% trần token cho input — luôn chừa vùng đệm (`ratio <= 0.85`) cho câu trả lời của LLM!',
    vocabTerms: [
      { en: 'Token Budget', vi: 'Ngân sách token cho một lượt gọi LLM' },
      { en: 'Context Window', vi: 'Cửa sổ ngữ cảnh tối đa của mô hình' },
      { en: 'Token Headroom', vi: 'Khoảng dự phòng token cho đầu ra' },
    ],
  },
];
