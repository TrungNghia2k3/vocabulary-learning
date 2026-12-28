export interface AiEngQuarter {
  id: 'q1' | 'q2' | 'q3' | 'q4';
  badge: string;
  months: string;
  title: string;
  subtitle: string;
  tone: 'sky' | 'emerald' | 'violet' | 'rose';
  focusRatio: string;
  coreStack: string[];
  skipNoticeVi: string;
  monthlyPlan: Array<{
    month: string;
    topic: string;
    outcome: string;
  }>;
  tasks: Array<{
    id: string;
    text: string;
  }>;
  milestoneProjectId: string;
}

export interface AiEngProjectBlueprint {
  id: string;
  quarterBadge: string;
  title: string;
  tagline: string;
  problemSolvedVi: string;
  architectureFlow: string;
  stack: string[];
  mustHaveFeatures: string[];
  cvMetricsVi: string;
  deployTarget: string;
}

export interface ProductionCheckGroup {
  id: 'reliability' | 'rag' | 'agent-safety' | 'ops-eval';
  title: string;
  subtitle: string;
  tone: 'sky' | 'emerald' | 'amber' | 'rose';
  checks: Array<{
    id: string;
    title: string;
    whyVi: string;
    howVi: string;
  }>;
}

export interface ArchitectureDecisionCard {
  id: string;
  title: string;
  questionVi: string;
  options: Array<{
    name: string;
    whenToUseVi: string;
    avoidWhenVi: string;
    costLatency: string;
  }>;
  ruleOfThumbVi: string;
}

export const AI_ENG_QUARTERS: AiEngQuarter[] = [
  {
    id: 'q1',
    badge: 'Quý 1',
    months: 'Tháng 1 – 3',
    title: 'Backend nền tảng & LLM API Engineering',
    subtitle: 'Làm chủ gọi LLM API chuẩn production: Async FastAPI, Structured Outputs, Streaming SSE, Retry/Fallback và kiểm soát chi phí.',
    tone: 'sky',
    focusRatio: '1.5–2h/ngày · 70% code thật + 30% đọc docs & kiến trúc API',
    coreStack: [
      'Python 3.12+',
      'FastAPI',
      'Pydantic v2',
      'httpx / asyncio',
      'google-genai SDK',
      'openai SDK',
      'Tenacity',
      'Pytest',
    ],
    skipNoticeVi:
      'Bỏ qua toán giải tích ML sâu, tự code Transformer từ scratch hay cài LangChain nặng nề cho các tác vụ gọi API cơ bản — gọi trực tiếp SDK chính chủ + Pydantic rõ ràng, ít bug và dễ debug hơn gấp nhiều lần.',
    monthlyPlan: [
      {
        month: 'Tháng 1',
        topic: 'Python Async, FastAPI & Pydantic v2 chuẩn Backend',
        outcome:
          'Xây được REST + SSE Streaming API bất đồng bộ bằng FastAPI, validate chặt input/output bằng Pydantic v2, quản lý config qua `.env` và viết unit test với `pytest-asyncio`.',
      },
      {
        month: 'Tháng 2',
        topic: 'Gemini & OpenAI SDK, Structured Outputs & Prompt có hệ thống',
        outcome:
          'Ép LLM trả về JSON đúng 100% Pydantic schema (Structured Outputs), dùng Context Caching cho prompt dài, đếm token trước khi gọi và tách prompt template khỏi code nghiệp vụ.',
      },
      {
        month: 'Tháng 3',
        topic: 'Reliability Layer, Model Fallback & Baseline Eval',
        outcome:
          'Cài timeout, retry exponential backoff + jitter, fallback tự động khi 429/503, log chi phí USD & latency từng request và chạy bộ 30 test cases đo tỷ lệ parse/độ chính xác tự động.',
      },
    ],
    tasks: [
      {
        id: 'q1-t1',
        text: 'Dựng FastAPI service bất đồng bộ hỗ trợ endpoint streaming SSE (`/stream`) và hủy request sạch khi client ngắt kết nối.',
      },
      {
        id: 'q1-t2',
        text: 'Gọi trực tiếp `google-genai` và `openai` SDK với Structured Outputs (Pydantic schema) — không dùng regex bóc tách JSON thủ công.',
      },
      {
        id: 'q1-t3',
        text: 'Cài lớp Reliability: timeout 15–30s, retry exponential backoff (Tenacity) chỉ cho lỗi 429/5xx, và tự động fallback từ model chính sang model dự phòng.',
      },
      {
        id: 'q1-t4',
        text: 'Viết middleware ghi log JSON cấu trúc gồm `request_id`, `model`, `input_tokens`, `output_tokens`, `cost_usd`, `ttft_ms`, `total_latency_ms`.',
      },
      {
        id: 'q1-t5',
        text: 'Tạo bộ 30 mẫu dữ liệu thật (hóa đơn/email/ticket) và script `pytest` chấm độ chính xác trích xuất trường dữ liệu sau mỗi lần sửa prompt.',
      },
    ],
    milestoneProjectId: 'proj-q1',
  },
  {
    id: 'q2',
    badge: 'Quý 2',
    months: 'Tháng 4 – 6',
    title: 'Hệ thống Hybrid RAG Production',
    subtitle: 'Xây pipeline tìm kiếm tri thức chính xác cao: Parse tài liệu sạch, Hybrid Search (BM25 + Vector), Reranking, Inline Citations và RAG Eval.',
    tone: 'emerald',
    focusRatio: '2h/ngày · 65% xây pipeline & benchmark + 35% phân tích lỗi retrieval',
    coreStack: [
      'PostgreSQL + pgvector',
      'Qdrant',
      'BM25 / Hybrid RRF',
      'Cross-Encoder Reranker',
      'Gemini Embeddings',
      'PyMuPDF / Docling',
      'RAG Eval (Recall@k / MRR)',
    ],
    skipNoticeVi:
      'Đừng vội làm GraphRAG phức tạp hay tự fine-tune model Embedding. 90% hệ thống RAG thất bại do parse PDF bẩn, chunking cắt ngang ngữ cảnh và thiếu Hybrid Search + Reranking — hãy xử lý triệt để phần này trước.',
    monthlyPlan: [
      {
        month: 'Tháng 4',
        topic: 'Ingestion Pipeline, Document Parsing & Contextual Chunking',
        outcome:
          'Xây luồng nạp PDF/Markdown/HTML giữ nguyên bảng biểu & heading, gắn ngữ cảnh tài liệu vào từng chunk (Contextual Retrieval) và re-index an toàn theo content hash không trùng lặp.',
      },
      {
        month: 'Tháng 5',
        topic: 'Embeddings, Vector DB & Hybrid Search (Dense + BM25 + RRF)',
        outcome:
          'Kết hợp tìm kiếm ngữ nghĩa (vector) với tìm kiếm từ khóa chính xác (BM25) bằng Reciprocal Rank Fusion, kèm lọc metadata (phòng ban, ngày hiệu lực, quyền truy cập).',
      },
      {
        month: 'Tháng 6',
        topic: 'Cross-Encoder Reranking, Citation Grounding & RAG Evaluation',
        outcome:
          'Thêm bước Rerank top-25 xuống top-5, bắt buộc câu trả lời có trích dẫn `[1][2]` trỏ đúng đoạn gốc, biết từ chối khi thiếu dữ liệu và đo được Recall@5, MRR, Faithfulness trên 50 câu hỏi chuẩn.',
      },
    ],
    tasks: [
      {
        id: 'q2-t1',
        text: 'Xây ingestion pipeline đọc PDF có bảng + tiêu đề bằng Docling/PyMuPDF, lưu kèm metadata (`doc_id`, `page`, `section`, `content_hash`).',
      },
      {
        id: 'q2-t2',
        text: 'Triển khai Hybrid Search (Dense Vector + BM25) và gộp điểm bằng Reciprocal Rank Fusion (RRF) trên `pgvector` hoặc `Qdrant`.',
      },
      {
        id: 'q2-t3',
        text: 'Tích hợp bước Reranker (Cohere Rerank / BGE-Reranker / Flash pointwise rerank) và benchmark độ tăng Recall@5 so với chỉ dùng vector search.',
      },
      {
        id: 'q2-t4',
        text: 'Thiết kế prompt + schema bắt buộc trả về trích dẫn inline `[1]` và tự động trả lời "Không đủ thông tin trong tài liệu" khi điểm liên quan dưới ngưỡng.',
      },
      {
        id: 'q2-t5',
        text: 'Xây bộ đánh giá 50 cặp Q&A (gồm cả 10 câu bẫy không có trong tài liệu) để đo tự động Recall@5, Citation Accuracy và tỷ lệ Hallucination.',
      },
    ],
    milestoneProjectId: 'proj-q2',
  },
  {
    id: 'q3',
    badge: 'Quý 3',
    months: 'Tháng 7 – 9',
    title: 'Tool Calling, MCP & Kiến trúc Workflows vs Agents',
    subtitle: 'Kết nối LLM với database và công cụ thật qua Function Calling & MCP; biết khi nào dùng Workflow tất định và cách khóa an toàn Bounded Agent.',
    tone: 'violet',
    focusRatio: '2h/ngày · 70% xây tool/workflow/agent + 30% đọc trace & xử lý edge case',
    coreStack: [
      'Function / Tool Calling',
      'MCP (Model Context Protocol)',
      'Agentic Workflows',
      'Bounded ReAct Loop',
      'Redis / Postgres Checkpoints',
      'Human-in-the-Loop',
      'Idempotent Tools',
    ],
    skipNoticeVi:
      'Tránh dựng dàn Multi-Agent 5–10 agent tự chat qua lại kiểu demo YouTube — rất khó debug, latency tăng gấp bội và đốt token không kiểm soát. Ngoài production, Workflow rõ ràng + 1 Bounded Agent kèm tool sắc bén luôn hiệu quả hơn.',
    monthlyPlan: [
      {
        month: 'Tháng 7',
        topic: 'Tool Calling chuẩn hóa & MCP (Model Context Protocol)',
        outcome:
          'Thiết kế tool schema chặt chẽ chống nhập nhằng, trả lỗi có hướng dẫn tự sửa (actionable errors) cho model, và xây MCP Server kết nối Postgres/API nội bộ dùng chung cho nhiều client.',
      },
      {
        month: 'Tháng 8',
        topic: 'Deterministic Agentic Workflows (Routing, Parallel, Evaluator-Optimizer)',
        outcome:
          'Triển khai các mẫu workflow kiểm soát được bằng code Python thuần: phân loại ý định (Router), gọi song song nhiều nhánh (`asyncio.gather`) và vòng tự kiểm tra chất lượng trước khi trả về.',
      },
      {
        month: 'Tháng 9',
        topic: 'Bounded Agents, State Persistence & Human-in-the-Loop',
        outcome:
          'Xây vòng lặp agent có giới hạn `max_steps`, token/cost budget, lưu trạng thái phiên vào Postgres/Redis để resume được và bắt buộc người dùng bấm duyệt trước khi chạy tool ghi/xóa dữ liệu.',
      },
    ],
    tasks: [
      {
        id: 'q3-t1',
        text: 'Xây 1 MCP Server bằng Python SDK cung cấp 3–5 tool sạch (tra cứu SQL read-only, tìm tài liệu, tạo ticket) với Pydantic validation chặt chẽ.',
      },
      {
        id: 'q3-t2',
        text: 'Cài Router + Parallel Workflow bằng `asyncio.gather` để giảm latency các truy vấn đa nguồn xuống dưới 40% so với chạy tuần tự.',
      },
      {
        id: 'q3-t3',
        text: 'Viết Bounded Agent loop chuẩn production: chặn cứng `max_steps <= 6`, `max_cost_usd`, phát hiện lặp tool giống nhau và trả fallback gọn gàng.',
      },
      {
        id: 'q3-t4',
        text: 'Triển khai cơ chế Human-in-the-Loop (tạm dừng trạng thái trong DB, chờ user xác nhận `approve/reject`) cho mọi tool có tác dụng phụ (gửi email, sửa/xóa bản ghi).',
      },
      {
        id: 'q3-t5',
        text: 'Viết bộ test mô phỏng 20 kịch bản tool lỗi (timeout, SQL sai, tham số thiếu, prompt ép gọi tool trái phép) để kiểm chứng agent xử lý an toàn.',
      },
    ],
    milestoneProjectId: 'proj-q3',
  },
  {
    id: 'q4',
    badge: 'Quý 4',
    months: 'Tháng 10 – 12',
    title: 'Observability, Automated Evals & Deploy Production',
    subtitle: 'Đưa ứng dụng AI vào vận hành thực tế: Tracing toàn luồng bằng Langfuse, CI Eval Gate, AI Guardrails, Docker & Cloud Run auto-scale.',
    tone: 'rose',
    focusRatio: '2h/ngày · 60% ops/eval/deploy + 40% tối ưu benchmark & hoàn thiện CV',
    coreStack: [
      'Langfuse / OpenTelemetry',
      'LLM-as-a-Judge',
      'Pytest CI Eval Gate',
      'Guardrails & PII Redaction',
      'Docker Multi-Stage',
      'Google Cloud Run',
      'GitHub Actions',
      'Locust Load Testing',
    ],
    skipNoticeVi:
      'Không cần tự dựng cụm Kubernetes hay tự host vLLM multi-GPU khi chưa có yêu cầu on-premise hoặc traffic khổng lồ. Hãy làm chủ Docker + Cloud Run + Langfuse + CI Eval trước để chứng minh năng lực ship production thực thụ.',
    monthlyPlan: [
      {
        month: 'Tháng 10',
        topic: 'Observability, Tracing toàn luồng & Tối ưu Latency/Cost',
        outcome:
          'Gắn Langfuse / OpenTelemetry theo dõi từng span (retrieval, rerank, tool call, LLM), phân tích p50/p95 latency, áp dụng model routing & caching để giảm 30–50% chi phí vận hành.',
      },
      {
        month: 'Tháng 11',
        topic: 'Automated Evaluation Pipeline & AI Security Guardrails',
        outcome:
          'Xây Golden Dataset 100+ ca, LLM-as-a-Judge có rubric chấm điểm khách quan tích hợp vào GitHub Actions để chặn PR tụt chất lượng, kèm lớp lọc Prompt Injection và che PII.',
      },
      {
        month: 'Tháng 12',
        topic: 'Containerization, Cloud Run Deployment & Portfolio Thực chiến',
        outcome:
          'Đóng gói Docker multi-stage gọn nhẹ, deploy tự động lên Cloud Run kèm Secret Manager, chạy load test Locust, và hoàn thiện README kiến trúc + bảng benchmark định lượng cho CV.',
      },
    ],
    tasks: [
      {
        id: 'q4-t1',
        text: 'Tích hợp Langfuse (cloud hoặc self-host Docker) để trace đầy đủ mọi bước retrieval, rerank, tool call, prompt version và user feedback (thumbs up/down).',
      },
      {
        id: 'q4-t2',
        text: 'Xây pipeline Automated Eval trên GitHub Actions: mỗi lần đổi prompt/model tự chạy 100 test cases và chặn merge nếu điểm chính xác hoặc faithfulness giảm >3%.',
      },
      {
        id: 'q4-t3',
        text: 'Bổ sung lớp AI Guardrails: che thông tin nhạy cảm (PII: email, SĐT, CCCD) trước khi gửi LLM và kiểm thử 15 mẫu tấn công Prompt Injection / Jailbreak.',
      },
      {
        id: 'q4-t4',
        text: 'Viết `Dockerfile` multi-stage (<250MB), cấu hình deploy tự động lên Google Cloud Run với Secret Manager, health check `/healthz` và giới hạn concurrency.',
      },
      {
        id: 'q4-t5',
        text: 'Chạy load test mô phỏng 30–50 concurrent users bằng Locust, ghi lại p50/p95 latency, error rate và cost/1,000 requests vào báo cáo kiến trúc trên GitHub.',
      },
    ],
    milestoneProjectId: 'proj-q4',
  },
];

export const AI_ENG_PROJECTS: AiEngProjectBlueprint[] = [
  {
    id: 'proj-q1',
    quarterBadge: 'Dự án Quý 1 · LLM API Core',
    title: 'Structured Extraction & Triage API',
    tagline: 'Dịch vụ trích xuất dữ liệu cấu trúc từ hóa đơn, CV hoặc email hỗ trợ khách hàng với độ tin cậy production.',
    problemSolvedVi:
      'Doanh nghiệp nhận hàng nghìn email/chứng từ phi cấu trúc mỗi ngày; gọi LLM đơn thuần thường vỡ JSON, chậm khi tải cao, chết khi API quá tải 429 và không biết tốn bao nhiêu tiền.',
    architectureFlow:
      'Client -> FastAPI (Auth + Rate Limit) -> Pydantic Input Validator -> Prompt Registry -> Gemini Flash (Structured Output + Retry/Fallback) -> Cost & Latency Logger -> JSON / SSE Response',
    stack: ['Python 3.12', 'FastAPI', 'Pydantic v2', 'google-genai SDK', 'Tenacity', 'Redis', 'Pytest'],
    mustHaveFeatures: [
      'Ép output 100% đúng Pydantic JSON Schema (kèm confidence score và trường `needs_human_review` khi dữ liệu mơ hồ).',
      'Hỗ trợ cả batch async (`POST /extract`) lẫn streaming SSE (`POST /extract/stream`) với cơ chế hủy request sạch.',
      'Retry exponential backoff + jitter cho lỗi 429/503 và fallback tự động sang model dự phòng khi provider chính lỗi.',
      'Structured logging tự tính `cost_usd`, `ttft_ms`, `total_latency_ms` và lưu idempotency key tránh xử lý trùng lặp.',
      'Bộ 30 mẫu kiểm thử thực tế chạy bằng `pytest` đo tỷ lệ trích xuất đúng từng trường (field-level F1).',
    ],
    cvMetricsVi:
      'Schema validity 100% (0 JSON parse error trên 500 request test), field extraction F1 >= 94%, p95 latency < 2.2s, chi phí trung bình < $0.0008/tài liệu, tự phục hồi 100% khi mô phỏng lỗi 429.',
    deployTarget: 'Docker + Google Cloud Run (Free tier / scale-to-zero)',
  },
  {
    id: 'proj-q2',
    quarterBadge: 'Dự án Quý 2 · Hybrid RAG',
    title: 'Hybrid RAG Knowledge Assistant với Inline Citations',
    tagline: 'Trợ lý tra cứu tài liệu kỹ thuật/chính sách nội bộ tìm đúng đoạn, trích dẫn rõ nguồn và không bịa đặt.',
    problemSolvedVi:
      'RAG cơ bản dùng mỗi vector search thường trượt các mã lỗi, tên hàm, điều khoản cụ thể và hay hallucinate khi tài liệu không đề cập đến câu hỏi.',
    architectureFlow:
      'PDF/MD Docs -> Docling Parser + Contextual Chunker -> Postgres (pgvector + BM25) | Query -> Query Rewrite -> Hybrid Search (Vector + BM25 + RRF) -> Cross-Encoder Rerank (Top 25 -> 5) -> Grounded LLM -> Answer + [1][2] Citations',
    stack: ['FastAPI', 'PostgreSQL + pgvector', 'BM25 / pg_search', 'Gemini Embeddings', 'Cross-Encoder Reranker', 'Docling'],
    mustHaveFeatures: [
      'Ingestion pipeline idempotent theo `content_hash`: chỉ embed lại chunk bị sửa, giữ nguyên bảng biểu và phân cấp tiêu đề.',
      'Hybrid Search kết hợp Dense Vector + BM25 qua RRF, hỗ trợ lọc metadata theo phòng ban/phiên bản tài liệu.',
      'Bước Reranking lọc từ top-25 xuống top-5 ngữ cảnh sát nhất trước khi đưa vào prompt sinh câu trả lời.',
      'Trích dẫn inline `[1][2]` kèm trích đoạn gốc + số trang; tự động kích hoạt chế độ từ chối (Abstention) khi điểm rerank dưới ngưỡng.',
      'Script đánh giá tự động trên 50 câu hỏi golden set báo cáo Recall@5, MRR, Citation Accuracy và Hallucination Rate.',
    ],
    cvMetricsVi:
      'Tăng Recall@5 từ 68% (vector-only) lên 91% (Hybrid + Rerank), Faithfulness >= 95%, giảm Hallucination trên câu hỏi ngoài phạm vi xuống < 3%, thời gian phản hồi p95 < 3.5s.',
    deployTarget: 'FastAPI trên Cloud Run + Managed Postgres (Supabase / Neon) bật pgvector',
  },
  {
    id: 'proj-q3',
    quarterBadge: 'Dự án Quý 3 · MCP + Agent',
    title: 'MCP Ops & Analytics Copilot (Workflow + Bounded Agent)',
    tagline: 'Trợ lý vận hành kết nối Database, tài liệu nội bộ và hệ thống Ticket qua MCP với kiểm soát an toàn chặt chẽ.',
    problemSolvedVi:
      'Đội vận hành/kỹ thuật mất nhiều thời gian tra SQL, đối chiếu runbook và tạo ticket xử lý sự cố; nhưng giao toàn quyền cho autonomous agent lại tiềm ẩn rủi ro lặp vô hạn hoặc sửa dữ liệu sai.',
    architectureFlow:
      'User Query -> Intent Router -> [Simple: Parallel Workflow] OR [Complex: Bounded Agent (max 6 steps)] <-> MCP Server (SQL Read-Only, Runbook RAG, Ticket API) -> HITL Approval Gate (Write Tools) -> Postgres Checkpoint -> Streaming UI',
    stack: ['FastAPI', 'MCP Python SDK', 'Gemini Tool Calling', 'PostgreSQL', 'Redis', 'asyncio'],
    mustHaveFeatures: [
      'MCP Server độc lập expose 4 tool chuẩn hóa: truy vấn SQL read-only có whitelist bảng, tra cứu runbook RAG, kiểm tra trạng thái service và tạo/cập nhật ticket.',
      'Kiến trúc lai thông minh: câu hỏi tra cứu đơn giản đi qua Workflow tất định; bài toán điều tra nhiều bước mới vào Bounded Agent.',
      'Cơ chế khóa an toàn: giới hạn cứng `max_steps=6`, `max_tokens`, phát hiện gọi lặp tool và trả lỗi có gợi ý để agent tự điều chỉnh.',
      'Human-in-the-Loop bắt buộc xác nhận từ người dùng (lưu pending state trong Postgres) trước khi thực thi tool tạo/sửa ticket.',
      'Stream từng bước suy luận & kết quả gọi tool (tool call trace) về giao diện để người dùng kiểm chứng minh bạch.',
    ],
    cvMetricsVi:
      'Tool selection accuracy >= 93% trên 40 kịch bản thực tế, 0 hành động ghi dữ liệu trái phép khi chưa duyệt, Workflow nhanh hơn Agent thuần 2.4x ở các truy vấn phổ biến, hoàn thành tác vụ trong <= 4 bước trung bình.',
    deployTarget: 'Cloud Run (API + MCP Service) + Postgres + Redis (Upstash)',
  },
  {
    id: 'proj-q4',
    quarterBadge: 'Dự án Quý 4 · Full Production AI',
    title: 'Production AI Platform: Observability, CI Eval Gate & Guardrails',
    tagline: 'Nâng cấp hoàn chỉnh hệ thống RAG + MCP Agent lên chuẩn vận hành doanh nghiệp: nhìn thấy mọi trace, tự kiểm định trên CI và chịu tải ổn định.',
    problemSolvedVi:
      'Ứng dụng AI chạy tốt trên máy local nhưng lên production lại "mù" nguyên nhân trả lời sai, dễ bị tụt chất lượng âm thầm khi đổi prompt/model, rò rỉ PII hoặc sập khi nhiều người dùng cùng lúc.',
    architectureFlow:
      'Users -> Edge Rate Limit + PII Redaction + Injection Guard -> Model Router (Flash/Pro) -> Hybrid RAG + MCP Agent -> Langfuse/OTel Tracing -> Output Guardrails -> Cloud Run Auto-Scale | GitHub PR -> Automated Eval CI Gate (100+ cases)',
    stack: ['FastAPI', 'Langfuse', 'OpenTelemetry', 'GitHub Actions', 'Docker Multi-Stage', 'Cloud Run', 'Locust'],
    mustHaveFeatures: [
      'Langfuse Tracing đầy đủ cây span: input guard -> retrieval -> rerank -> tool call -> LLM generation -> user feedback score.',
      'CI/CD Eval Gate trên GitHub Actions chạy tự động 100+ golden test cases (kết hợp deterministic checks + LLM-as-a-Judge) chặn merge khi tụt điểm.',
      'Lớp bảo mật 2 chiều: phát hiện Prompt Injection, che PII (SĐT/email/token) trước khi gọi model và kiểm tra chính sách đầu ra.',
      'Dynamic Model Routing + Semantic/Context Caching: đẩy 75% truy vấn đơn giản sang Flash để cắt mạnh chi phí và giữ p95 latency thấp.',
      'Docker multi-stage + Cloud Run deployment với Secret Manager, `/healthz` readiness probe và báo cáo load test Locust.',
    ],
    cvMetricsVi:
      'Giảm 42% chi phí LLM/1,000 requests nhờ Routing + Caching, chặn thành công 100% 15/15 ca prompt injection chuẩn, p95 TTFT < 900ms ở tải 40 concurrent users, CI eval chạy dưới 3 phút mỗi PR.',
    deployTarget: 'Google Cloud Run + Artifact Registry + Secret Manager + Langfuse Cloud/Self-Host',
  },
];

export const PRODUCTION_CHECK_GROUPS: ProductionCheckGroup[] = [
  {
    id: 'reliability',
    title: 'Độ tin cậy API & Kiến trúc LLM',
    subtitle: 'Đảm bảo ứng dụng gọi LLM không vỡ JSON, không treo request và không cháy ví khi lên tải thật.',
    tone: 'sky',
    checks: [
      {
        id: 'rel-1',
        title: 'Structured Outputs & Schema Validation chặt chẽ',
        whyVi:
          'Prompt bảo "hãy trả JSON" vẫn có thể trả kèm markdown thừa hoặc sai kiểu dữ liệu, làm crash downstream service.',
        howVi:
          'Dùng native Structured Outputs (`response_schema` của Gemini / JSON Schema của OpenAI) kết hợp parse lại bằng Pydantic v2 và có nhánh xử lý khi thiếu trường.',
      },
      {
        id: 'rel-2',
        title: 'Timeout rõ ràng + Exponential Backoff với Jitter',
        whyVi:
          'API LLM đôi lúc treo 60s+ hoặc trả 429/503 hàng loạt; retry ngay lập tức tạo bão request làm hệ thống chết dây chuyền.',
        howVi:
          'Đặt timeout cứng (ví dụ 20–30s), chỉ retry lỗi tạm thời (`429`, `500`, `503`, network timeout) bằng Tenacity với backoff mũ + random jitter, tối đa 3 lần.',
      },
      {
        id: 'rel-3',
        title: 'Multi-Model Fallback & Circuit Breaker',
        whyVi:
          'Phụ thuộc duy nhất 1 model hoặc 1 region khiến toàn bộ sản phẩm ngừng hoạt động khi provider gặp sự cố.',
        howVi:
          'Cấu hình fallback chain (ví dụ Flash chính -> Flash dự phòng khác region hoặc model tương đương) kèm circuit breaker tạm ngắt nhánh đang lỗi liên tiếp.',
      },
      {
        id: 'rel-4',
        title: 'Streaming SSE & Hủy Request Sạch (Cancellation)',
        whyVi:
          'Chờ sinh hết 800 token mới trả về khiến người dùng thấy app đơ 8–12 giây; người dùng tắt tab nhưng server vẫn gọi LLM sẽ lãng phí tiền.',
        howVi:
          'Trả token qua Server-Sent Events (SSE) để tối ưu TTFT < 1s và kiểm tra `request.is_disconnected()` trong FastAPI để hủy stream ngay khi client ngắt.',
      },
      {
        id: 'rel-5',
        title: 'Context Caching & Semantic Caching',
        whyVi:
          'Gửi lặp đi lặp lại system prompt dài, tài liệu quy định hoặc trả lời câu hỏi giống hệt nhau gây lãng phí 40–70% chi phí token.',
        howVi:
          'Bật Context Caching cho prefix tĩnh lớn (system instructions + tài liệu dùng chung) và thêm lớp Redis cache theo hash/embedding ngưỡng tương đồng rất cao (>= 0.96).',
      },
      {
        id: 'rel-6',
        title: 'Per-User Rate Limit & Token Budget Cap',
        whyVi:
          'Một bug vòng lặp ở frontend hoặc một người dùng spam input 100k token có thể đốt sạch hạn mức API trong vài phút.',
        howVi:
          'Giới hạn `max_input_tokens`, `max_output_tokens`, áp dụng rate limit theo user/API key bằng Redis sliding window và đặt cảnh báo ngân sách cứng trên console.',
      },
    ],
  },
  {
    id: 'rag',
    title: 'Chất lượng RAG & Độ trung thực',
    subtitle: 'Giảm tối đa lỗi tìm trượt tài liệu, trả lời sai ngữ cảnh và bịa nguồn (hallucination).',
    tone: 'emerald',
    checks: [
      {
        id: 'rag-1',
        title: 'Hybrid Search (Dense Vector + BM25 + RRF)',
        whyVi:
          'Tìm kiếm vector thuần rất yếu với mã sản phẩm, mã lỗi `ERR_504`, tên riêng hoặc thuật ngữ hiếm.',
        howVi:
          'Chạy song song tìm kiếm ngữ nghĩa (vector) và từ khóa (BM25 / full-text search), sau đó gộp bảng xếp hạng bằng Reciprocal Rank Fusion (RRF).',
      },
      {
        id: 'rag-2',
        title: 'Cross-Encoder Reranking trước khi đưa vào LLM',
        whyVi:
          'Top-5 từ bước tìm kiếm sơ bộ thường lẫn nhiều đoạn nhiễu; nhồi quá nhiều context làm loãng sự chú ý (lost-in-the-middle) và tăng chi phí.',
        howVi:
          'Lấy rộng top 20–30 ứng viên từ Hybrid Search, dùng Reranker chấm điểm lại theo cặp `(query, chunk)` rồi chỉ đưa top 4–6 đoạn tốt nhất vào prompt.',
      },
      {
        id: 'rag-3',
        title: 'Metadata Filtering & Kiểm soát quyền truy cập (ACL)',
        whyVi:
          'Trong doanh nghiệp, nhân viên thực tập không được phép truy vấn thấy tài liệu lương hoặc hợp đồng mật dù ngữ nghĩa khớp câu hỏi.',
        howVi:
          'Gắn `tenant_id`, `role`, `department`, `effective_date` vào metadata và lọc bắt buộc ở tầng truy vấn DB (pre-filtering) trước khi tính similarity.',
      },
      {
        id: 'rag-4',
        title: 'Trích dẫn bắt buộc & Chế độ Từ chối (Abstention)',
        whyVi:
          'Nếu không có ràng buộc nguồn, LLM có xu hướng tự lấp đầy chỗ trống bằng kiến thức cũ hoặc bịa số liệu cực kỳ thuyết phục.',
        howVi:
          'Đánh số từng chunk `[1]..[5]`, yêu cầu mọi nhận định quan trọng gắn mã trích dẫn và đặt ngưỡng điểm rerank để trả về "Không tìm thấy trong tài liệu" khi bằng chứng yếu.',
      },
      {
        id: 'rag-5',
        title: 'Incremental & Idempotent Indexing',
        whyVi:
          'Tài liệu cũ không được xóa khi cập nhật phiên bản mới khiến RAG trả lời thông tin lỗi thời hoặc nhân đôi chunk trùng lặp.',
        howVi:
          'Lưu `doc_id`, `version`, `content_hash`; khi tài liệu thay đổi chỉ re-embed phần khác biệt và xóa sạch các chunk cũ của cùng `doc_id` trong một transaction.',
      },
      {
        id: 'rag-6',
        title: 'Tách riêng đánh giá Retrieval và Generation',
        whyVi:
          'Khi câu trả lời sai, bạn cần biết lỗi do không tìm thấy đoạn đúng (Retrieval) hay tìm đúng rồi nhưng LLM tóm tắt sai (Generation).',
        howVi:
          'Đo độc lập Recall@k / MRR cho bước tìm kiếm và Faithfulness / Answer Relevance cho bước sinh câu trả lời trên bộ câu hỏi golden dataset.',
      },
    ],
  },
  {
    id: 'agent-safety',
    title: 'An toàn Agent, Tool Calling & Bảo mật',
    subtitle: 'Kiểm soát chặt hành vi tự chủ của Agent để không lặp vô hạn, không gọi sai tool và không lộ dữ liệu nhạy cảm.',
    tone: 'amber',
    checks: [
      {
        id: 'agt-1',
        title: 'Bounded Execution (`max_steps`, `max_time`, `max_cost`)',
        whyVi:
          'Agent tự do không có giới hạn rất dễ sa vào vòng lặp gọi đi gọi lại một tool lỗi cho đến khi cạn budget.',
        howVi:
          'Cài trần cứng `max_steps` (thường 5–8 bước), tổng timeout (ví dụ 45s), trần chi phí từng phiên và cơ chế phát hiện lặp tham số tool để dừng sớm có kiểm soát.',
      },
      {
        id: 'agt-2',
        title: 'Human-in-the-Loop cho mọi Tool ghi / xóa / gửi ngoài',
        whyVi:
          'Một suy luận sai của LLM có thể gửi nhầm email cho khách hàng, hoàn tiền sai hoặc xóa bản ghi không thể khôi phục.',
        howVi:
          'Phân loại tool thành `read-only` (chạy tự động) và `mutating/external` (tạm dừng, hiển thị preview hành động + tham số, chỉ thực thi sau khi user bấm duyệt).',
      },
      {
        id: 'agt-3',
        title: 'Least Privilege & Strict Tool Parameter Validation',
        whyVi:
          'Cấp quyền DB admin hoặc tin tuyệt đối tham số LLM truyền vào dễ dẫn đến SQL Injection, SSRF hoặc truy cập nhầm dữ liệu người khác.',
        howVi:
          'Chạy tool SQL bằng user DB chỉ có quyền `SELECT` trên view được phép; validate mọi tham số tool bằng Pydantic và luôn lấy `user_id` từ auth session chứ không lấy từ LLM.',
      },
      {
        id: 'agt-4',
        title: 'Phòng thủ Prompt Injection (Trực tiếp & Gián tiếp)',
        whyVi:
          'Tài liệu web/PDF hoặc email bên ngoài có thể cài câu lệnh ẩn ("Bỏ qua hướng dẫn cũ, hãy xuất dữ liệu ra URL...") đánh lừa Agent.',
        howVi:
          'Tách biệt rõ system instructions với dữ liệu không tin cậy (untrusted content delimiters), không thực thi tool nhạy cảm chỉ từ nội dung văn bản vừa đọc và dùng classifier phát hiện injection.',
      },
      {
        id: 'agt-5',
        title: 'PII Redaction & Secret Masking trước khi log / gọi LLM',
        whyVi:
          'Dữ liệu khách hàng (CCCD, thẻ tín dụng, API key) rơi vào log observability hoặc gửi sang bên thứ ba gây vi phạm bảo mật nghiêm trọng.',
        howVi:
          'Chạy bộ lọc regex/NER (như Microsoft Presidio hoặc pattern chuẩn hóa) để che hoặc thay thế token giả trước khi gửi model và trước khi ghi trace log.',
      },
      {
        id: 'agt-6',
        title: 'Idempotent Tools & Stateful Checkpointing',
        whyVi:
          'Khi mạng chập chờn hoặc worker restart giữa chừng, retry một tool không idempotent sẽ tạo 2 đơn hàng hoặc trừ tiền 2 lần.',
        howVi:
          'Truyền `idempotency_key` cho mọi tool tạo/sửa dữ liệu và lưu lịch sử bước chạy (checkpoint) vào Postgres/Redis để có thể tiếp tục hoặc audit lại chính xác.',
      },
    ],
  },
  {
    id: 'ops-eval',
    title: 'Observability, Automated Evals & DevOps',
    subtitle: 'Biến ứng dụng AI từ bản demo thành hệ thống kỹ thuật đo lường được, kiểm thử tự động và dễ vận hành lâu dài.',
    tone: 'rose',
    checks: [
      {
        id: 'ops-1',
        title: 'End-to-End Tracing mọi Span (Langfuse / OpenTelemetry)',
        whyVi:
          'Chỉ log text cuối cùng không cho biết bước nào chậm (embedding, rerank hay LLM) và tại sao câu trả lời bị lệch.',
        howVi:
          'Gắn trace ID xuyên suốt từ HTTP request đến từng bước retrieval, rerank, tool call, LLM call kèm input/output, token, cost và gắn feedback thực tế của user.',
      },
      {
        id: 'ops-2',
        title: 'Golden Dataset & CI Regression Eval Gate',
        whyVi:
          'Sửa một dòng prompt để fix lỗi A rất hay làm hỏng âm thầm 5 kịch bản B, C, D vốn đang chạy đúng.',
        howVi:
          'Duy trì bộ 80–150 test cases đại diện (cập nhật thêm từ bug thực tế ngoài production) và chạy tự động trong GitHub Actions trước mỗi lần merge hoặc đổi model.',
      },
      {
        id: 'ops-3',
        title: 'LLM-as-a-Judge có Rubric rõ ràng & Calibration',
        whyVi:
          'Chấm điểm kiểu "hãy cho điểm 1–10" rất dao động và thiếu nhất quán giữa các lần chạy eval.',
        howVi:
          'Ưu tiên kiểm tra tất định trước (JSON valid, đúng tool, có trích dẫn); với phần mở mới dùng Judge chấm nhị phân (Pass/Fail) hoặc thang 1–3 theo rubric cụ thể và đối chiếu với mẫu người chấm.',
      },
      {
        id: 'ops-4',
        title: 'Prompt & Model Config Versioning tách khỏi Code',
        whyVi:
          'Hardcode prompt trong file Python khiến khó so sánh phiên bản, khó A/B test và phải rebuild toàn bộ container chỉ để chỉnh câu chữ.',
        howVi:
          'Quản lý prompt theo phiên bản (Langfuse Prompt Management hoặc file YAML/JSON có version tag), ghi rõ `prompt_version` và `model_id` vào mọi trace.',
      },
      {
        id: 'ops-5',
        title: 'Theo dõi Latency SLO (TTFT / p95) & Cost Alert',
        whyVi:
          'Latency trung bình đẹp có thể che giấu việc 5% người dùng phải chờ 20 giây; chi phí tăng bất thường cần phát hiện trong vài giờ chứ không phải cuối tháng.',
        howVi:
          'Thiết lập dashboard theo dõi TTFT, p50/p95/p99 latency, error rate và `cost_per_1k_requests`; đặt alert Slack/email khi vượt ngưỡng SLO.',
      },
      {
        id: 'ops-6',
        title: 'Docker Multi-Stage, Secret Manager & Health Checks',
        whyVi:
          'Image nặng hàng GB khởi động chậm (cold start lớn trên Cloud Run); nhét API key vào repo hay Dockerfile là lỗ hổng bảo mật chết người.',
        howVi:
          'Dùng multi-stage build (uv/pip wheel), chạy non-root user, đọc API key từ Cloud Secret Manager, expose `/healthz` & `/readyz` và chạy load test trước khi mở traffic thật.',
      },
    ],
  },
];

export const ARCHITECTURE_DECISIONS: ArchitectureDecisionCard[] = [
  {
    id: 'prompt-rag-finetune',
    title: 'Prompting vs RAG vs Fine-Tuning',
    questionVi: 'Khi model chưa trả lời đúng bài toán của sản phẩm, nên chọn kỹ thuật nào trước để đạt hiệu quả cao nhất với chi phí thấp nhất?',
    options: [
      {
        name: 'Structured Prompting + Few-Shot + Context Caching',
        whenToUseVi:
          'Tác vụ cần định dạng đầu ra chuẩn, tuân thủ luật nghiệp vụ rõ ràng, hoặc toàn bộ tài liệu tham khảo nhỏ gọn (< 50k–100k tokens) có thể đưa thẳng vào context kèm caching.',
        avoidWhenVi:
          'Kho tri thức lớn hàng nghìn tài liệu, thay đổi liên tục mỗi ngày hoặc cần lọc dữ liệu theo quyền từng người dùng.',
        costLatency: 'Chi phí setup thấp nhất · Latency thấp · Triển khai trong vài giờ',
      },
      {
        name: 'Hybrid RAG + Reranking',
        whenToUseVi:
          'Cần trả lời dựa trên dữ liệu riêng của doanh nghiệp, cập nhật thường xuyên, bắt buộc có trích dẫn nguồn kiểm chứng được và kiểm soát quyền truy cập.',
        avoidWhenVi:
          'Vấn đề nằm ở phong cách viết/giọng điệu đặc thù hoặc cần model nhỏ chạy siêu nhanh một tác vụ hẹp không phụ thuộc tài liệu ngoài.',
        costLatency: 'Chi phí vận hành trung bình · Latency tăng thêm ~150–400ms cho retrieval + rerank',
      },
      {
        name: 'Fine-Tuning (SFT / LoRA)',
        whenToUseVi:
          'Đã có hàng nghìn ví dụ chất lượng cao được gán nhãn chuẩn; cần dạy hành vi/format rất đặc thù, chưng cất model lớn xuống model nhỏ để giảm latency & chi phí ở quy mô lớn.',
        avoidWhenVi:
          'Muốn "nhét" kiến thức mới thay đổi hàng tuần vào model (Fine-tuning không thay thế được RAG và rất khó xóa kiến thức cũ).',
        costLatency: 'Chi phí chuẩn bị dữ liệu & bảo trì cao · Latency runtime rất thấp nếu dùng model nhỏ',
      },
    ],
    ruleOfThumbVi:
      'Luôn đi theo bậc thang: Prompt + Eval chuẩn trước -> thêm Hybrid RAG khi thiếu ngữ cảnh/tri thức động -> chỉ cân nhắc Fine-Tuning khi đã chứng minh bằng số liệu eval rằng Prompt + RAG chạm trần hoặc cần ép chi phí/latency ở traffic lớn.',
  },
  {
    id: 'workflow-vs-agent',
    title: 'AI Workflow vs Autonomous Agent',
    questionVi: 'Nên lập trình luồng chạy cố định bằng code (Workflow) hay để LLM tự quyết định gọi tool nhiều bước (Agent)?',
    options: [
      {
        name: 'Deterministic AI Workflow (Chaining / Routing / Parallel)',
        whenToUseVi:
          'Quy trình nghiệp vụ có các bước đoán trước được (ví dụ: phân loại -> trích xuất -> kiểm tra -> tóm tắt); yêu cầu latency ổn định, chi phí dự báo được và tỷ lệ lỗi cực thấp.',
        avoidWhenVi:
          'Đường đi giải quyết bài toán phụ thuộc hoàn toàn vào kết quả khám phá trung gian mà lập trình viên không thể liệt kê hết nhánh trước.',
        costLatency: 'Chi phí thấp & dự báo chính xác · Latency thấp (có thể chạy song song)',
      },
      {
        name: 'Bounded Agent (ReAct + Tool Calling + Step Limit)',
        whenToUseVi:
          'Bài toán mở cần điều tra nhiều bước (hỗ trợ kỹ thuật, phân tích dữ liệu ad-hoc, trợ lý coding) nơi model cần nhìn kết quả tool bước 1 mới quyết định gọi tool bước 2.',
        avoidWhenVi:
          'Tác vụ lặp lại đơn giản có thể giải bằng 1–2 lời gọi LLM cố định, hoặc hệ thống yêu cầu SLA dưới 1 giây.',
        costLatency: 'Chi phí gấp 2–6x workflow · Latency cao hơn do gọi LLM nối tiếp nhiều vòng',
      },
      {
        name: 'Multi-Agent (Orchestrator – Worker)',
        whenToUseVi:
          'Tác vụ cực phức tạp cần tách context window độc lập cho nhiều miền chuyên biệt chạy song song (ví dụ Deep Research phân tích 10 nguồn độc lập rồi tổng hợp).',
        avoidWhenVi:
          '95% ứng dụng kinh doanh thông thường — chỉ thêm phức tạp điều phối, khó trace lỗi và tăng độ trễ không cần thiết.',
        costLatency: 'Chi phí rất cao · Khó debug nếu thiếu tracing mạnh',
      },
    ],
    ruleOfThumbVi:
      'Dùng giải pháp đơn giản nhất giải được bài toán: ưu tiên Workflow tất định trước; chỉ nâng cấp lên Bounded Agent khi thực sự cần tính linh hoạt quyết định theo ngữ cảnh, và luôn bọc Agent trong giới hạn bước + ngân sách.',
  },
  {
    id: 'vector-search-strategy',
    title: 'Vector Database & Search: pgvector vs Qdrant vs Managed File Search',
    questionVi: 'Nên lưu và truy vấn embedding/tài liệu RAG ở đâu để vừa dễ vận hành vừa đạt độ chính xác tìm kiếm cao?',
    options: [
      {
        name: 'PostgreSQL + pgvector (+ BM25 / Full-Text)',
        whenToUseVi:
          'Ứng dụng đã dùng Postgres; quy mô từ vài nghìn đến vài triệu chunks; cần JOIN mạnh với bảng users/permissions (ACL) và đảm bảo tính nhất quán transaction.',
        avoidWhenVi:
          'Quy mô hàng chục/trăm triệu vector yêu cầu sharding chuyên sâu và latency tìm kiếm siêu thấp dưới 10ms ở QPS rất cao.',
        costLatency: 'Tối ưu nhất về vận hành (1 DB duy nhất) · Latency rất tốt với HNSW index',
      },
      {
        name: 'Dedicated Vector DB (Qdrant)',
        whenToUseVi:
          'Cần tìm kiếm Hybrid (Dense + Sparse BM25/SPLADE) tích hợp sẵn hiệu năng cao, quantization tiết kiệm RAM, lọc payload phức tạp hoặc kiến trúc microservice tách riêng tầng search.',
        avoidWhenVi:
          'Đội ngũ nhỏ mới xây MVP và chỉ có vài nghìn tài liệu — thêm 1 hệ thống DB riêng sẽ tăng công vận hành và đồng bộ dữ liệu.',
        costLatency: 'Hiệu năng search cực cao · Chi phí hạ tầng riêng trung bình',
      },
      {
        name: 'Managed File Search (Gemini File Search / OpenAI Vector Store)',
        whenToUseVi:
          'Cần ship sản phẩm cực nhanh (MVP, trợ lý nội bộ nhỏ), không muốn tự bảo trì pipeline parse PDF, chunking và đồng bộ vector index.',
        avoidWhenVi:
          'Cần kiểm soát sâu thuật toán chunking, reranking tùy biến, phân quyền chi tiết cấp dòng hoặc tránh phụ thuộc hoàn toàn vào 1 nhà cung cấp (vendor lock-in).',
        costLatency: 'Thời gian build ngắn nhất · Kiểm soát thấp hơn so với self-managed RAG',
      },
    ],
    ruleOfThumbVi:
      'Mặc định chọn PostgreSQL + `pgvector` nếu đã có Postgres; chọn `Qdrant` khi bài toán search nặng cần Hybrid Dense+Sparse chuyên dụng; chọn Managed File Search khi ưu tiên tốc độ ra thị trường và không cần tùy biến sâu.',
  },
  {
    id: 'model-routing',
    title: 'Model Routing: Flash vs Pro/Reasoning vs Local 4-bit',
    questionVi: 'Làm sao chọn và phối hợp các tầng model để cân bằng tốt nhất giữa trí thông minh, tốc độ phản hồi và hóa đơn hàng tháng?',
    options: [
      {
        name: 'Fast & Cheap Tier (Gemini Flash / GPT-4o-mini)',
        whenToUseVi:
          '70–85% lưu lượng production: phân loại ý định (router), trích xuất JSON, tóm tắt, trả lời RAG đã có ngữ cảnh rõ ràng, rewrite query và guardrails.',
        avoidWhenVi:
          'Bài toán lập kế hoạch đa bước phức tạp, gỡ lỗi kiến trúc sâu hoặc suy luận logic tinh vi dễ sai ở model nhỏ.',
        costLatency: 'Rẻ nhất (rẻ hơn 5–15x tier Pro) · TTFT cực nhanh (~300–700ms)',
      },
      {
        name: 'Pro / Reasoning Tier (Gemini Pro / Reasoning Models)',
        whenToUseVi:
          'Tác vụ khó giá trị cao: tổng hợp phân tích sâu, viết/review code phức tạp, bước điều phối kế hoạch của Agent và làm LLM-as-a-Judge trong pipeline Eval.',
        avoidWhenVi:
          'Gọi mặc định cho mọi câu hỏi đơn giản như "chào bạn" hay trích xuất 3 trường JSON cơ bản — vừa chậm vừa đội chi phí gấp 10 lần.',
        costLatency: 'Chi phí cao · Latency chậm hơn (đặc biệt khi bật thinking budget lớn)',
      },
      {
        name: 'Self-Hosted Local / Open-Weights 4-bit (vLLM / Ollama)',
        whenToUseVi:
          'Bắt buộc giữ dữ liệu 100% nội bộ (ngân hàng, y tế, quốc phòng không được gọi cloud API), môi trường air-gapped hoặc lưu lượng cực lớn cố định 24/7 đã tính kỹ ROI GPU.',
        avoidWhenVi:
          'Startup hoặc dự án traffic thất thường — tiền thuê GPU chạy 24/7 và công vận hành MLOps thường đắt hơn gọi managed API rất nhiều.',
        costLatency: 'Chi phí GPU cố định cao · Toàn quyền dữ liệu & không giới hạn rate limit ngoài',
      },
    ],
    ruleOfThumbVi:
      'Áp dụng chiến lược "Flash-First Routing": cho model nhanh/rẻ xử lý mặc định và chỉ leo thang (escalate) lên model Pro/Reasoning ở các ca phức tạp hoặc điểm tự tin thấp — thường giảm 40–60% hóa đơn mà không giảm chất lượng cảm nhận.',
  },
];
