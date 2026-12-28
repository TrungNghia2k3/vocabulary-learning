import type { CodeTypingDrill } from './pythonCodeDrillsData';

export const PYTHON_DRILLS_AI_ENGINEERING: Omit<CodeTypingDrill, 'order'>[] = [
  // =========================================================================
  // A. PYTHON BACKEND CHO AI (8 drills: aie-01 -> aie-08)
  // =========================================================================
  {
    id: 'aie-01',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Đọc biến môi trường & kiểm tra API Key (Fail-Fast)',
    titleEn: 'Env Var & Fail-Fast API Key Validation',
    difficulty: 'Cơ bản',
    promptVi: 'Đọc GEMINI_API_KEY từ biến môi trường bằng os.getenv; nếu thiếu thì ném RuntimeError ngay lập tức, ngược lại in 6 ký tự đầu đã che.',
    code: `import os
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Missing GEMINI_API_KEY")
print(f"Key loaded: {api_key[:6]}...")`,
    outputPreview: `Key loaded: AIzaSy...`,
    conceptTitleVi: 'Fail-Fast với os.getenv giúp bảo mật Secret & phát hiện lỗi cấu hình sớm',
    conceptSummaryVi:
      'Không bao giờ hard-code API Key vào mã nguồn vì rất dễ lộ khi push lên Git. Đọc key qua `os.getenv()` và kiểm tra ngay lúc khởi động ứng dụng (fail-fast) giúp phát hiện thiếu cấu hình lập tức thay vì để server chạy rồi mới lỗi lúc gọi LLM.',
    syntaxBreakdown: [
      { token: 'os.getenv("GEMINI_API_KEY")', meaningVi: 'Trả về giá trị biến môi trường hoặc None nếu chưa được thiết lập' },
      { token: 'if not api_key: raise RuntimeError(...)', meaningVi: 'Chặn khởi động ngay nếu key rỗng hoặc None (nguyên tắc fail-fast)' },
      { token: 'api_key[:6]', meaningVi: 'Chỉ in phần prefix để kiểm chứng mà không làm lộ toàn bộ bí mật trên log' },
    ],
    aiConnectionVi:
      'Mọi backend AI thực tế (FastAPI, Worker, Cloud Run) đều nạp API key của Gemini, Vector DB và Langfuse từ biến môi trường và kiểm tra ngay lúc boot.',
    memoryTipVi:
      'Nhớ nguyên tắc 3 không với API Key: Không hard-code, không commit lên Git, không in full key ra log!',
    vocabTerms: [
      { en: 'Environment Variable', vi: 'Biến môi trường' },
      { en: 'Fail-Fast', vi: 'Báo lỗi sớm ngay khi khởi động' },
      { en: 'Secret Management', vi: 'Quản lý khóa bí mật' },
    ],
  },
  {
    id: 'aie-02',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Validate dữ liệu với Pydantic BaseModel & Field',
    titleEn: 'Pydantic BaseModel & Field Validation',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo schema Pydantic AskRequest có prompt (tối thiểu 1 ký tự) và temperature trong khoảng [0.0, 1.0], khởi tạo và xuất dict bằng model_dump().',
    code: `from pydantic import BaseModel, Field
class AskRequest(BaseModel):
    prompt: str = Field(min_length=1)
    temperature: float = Field(default=0.2, ge=0.0, le=1.0)
req = AskRequest(prompt="Summarize RAG", temperature=0.3)
print(req.model_dump())`,
    outputPreview: `{'prompt': 'Summarize RAG', 'temperature': 0.3}`,
    conceptTitleVi: 'Pydantic Schema — Hàng rào kiểm duyệt dữ liệu đầu vào/đầu ra',
    conceptSummaryVi:
      'Pydantic v2 cho phép khai báo cấu trúc dữ liệu bằng type hints chuẩn Python và tự động kiểm tra ràng buộc (như `min_length`, `ge`, `le`) ở runtime. Nếu client gửi sai kiểu hoặc vượt ngưỡng, Pydantic tự trả lỗi `ValidationError` rõ ràng.',
    syntaxBreakdown: [
      { token: 'class AskRequest(BaseModel):', meaningVi: 'Định nghĩa model dữ liệu kế thừa từ Pydantic BaseModel' },
      { token: 'Field(default=0.2, ge=0.0, le=1.0)', meaningVi: 'Ràng buộc giá trị mặc định 0.2, lớn hơn hoặc bằng 0 (ge) và nhỏ hơn hoặc bằng 1 (le)' },
      { token: 'req.model_dump()', meaningVi: 'Chuyển đối tượng Pydantic thành dict Python chuẩn để log hoặc gửi JSON' },
    ],
    aiConnectionVi:
      'Pydantic là xương sống của AI Engineering hiện đại: vừa validate request cho FastAPI, vừa làm `response_schema` ép LLM trả về đúng JSON có cấu trúc.',
    memoryTipVi:
      'Nhớ cặp viết tắt trong Field: `ge` = greater or equal (>=), `le` = less or equal (<=).',
    vocabTerms: [
      { en: 'Schema Validation', vi: 'Kiểm định cấu trúc dữ liệu' },
      { en: 'Data Serialization', vi: 'Chuyển đổi đối tượng thành dict/JSON' },
      { en: 'Type Annotation', vi: 'Chú thích kiểu dữ liệu' },
    ],
  },
  {
    id: 'aie-03',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Gọi song song nhiều LLM bằng async/await & asyncio.gather',
    titleEn: 'Concurrent LLM Calls with asyncio.gather',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm bất đồng bộ call_llm(q) và dùng asyncio.gather() để chạy đồng thời hai yêu cầu LLM thay vì chờ tuần tự.',
    code: `import asyncio
async def call_llm(q: str) -> str:
    await asyncio.sleep(0.1)
    return f"Answer: {q}"
async def main():
    return await asyncio.gather(call_llm("RAG"), call_llm("Agent"))`,
    outputPreview: `['Answer: RAG', 'Answer: Agent']`,
    conceptTitleVi: 'Bất đồng bộ (Async I/O) cắt giảm mạnh độ trễ khi gọi nhiều API',
    conceptSummaryVi:
      'Các lời gọi LLM và Vector DB chủ yếu tốn thời gian chờ mạng (I/O-bound). Dùng `async def` kết hợp `await asyncio.gather(...)` giúp gửi nhiều request cùng lúc; tổng thời gian chỉ xấp xỉ request chậm nhất thay vì cộng dồn từng cái.',
    syntaxBreakdown: [
      { token: 'async def call_llm(...)', meaningVi: 'Khai báo coroutine function có thể tạm dừng khi chờ I/O' },
      { token: 'await asyncio.sleep(0.1)', meaningVi: 'Nhường quyền điều khiển cho event loop trong lúc chờ tác vụ hoàn thành' },
      { token: 'asyncio.gather(a, b)', meaningVi: 'Chạy đồng thời nhiều coroutine và gom kết quả theo đúng thứ tự truyền vào' },
    ],
    aiConnectionVi:
      'Trong RAG và Agent thực chiến, bạn thường gọi song song embedding + tìm kiếm BM25 + kiểm tra guardrail, hoặc tóm tắt 5 tài liệu cùng lúc bằng `asyncio.gather`.',
    memoryTipVi:
      'Tuần tự mất `T1 + T2 + T3`, còn `asyncio.gather` chỉ mất `max(T1, T2, T3)`!',
    vocabTerms: [
      { en: 'Concurrency', vi: 'Xử lý đồng thời' },
      { en: 'Coroutine', vi: 'Hàm bất đồng bộ (async def)' },
      { en: 'I/O-bound', vi: 'Nghẽn do chờ mạng/đọc ghi dữ liệu' },
    ],
  },
  {
    id: 'aie-04',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Tạo FastAPI POST Endpoint /ask với Pydantic Model',
    titleEn: 'FastAPI POST Endpoint with Pydantic Input',
    difficulty: 'Cơ bản',
    promptVi: 'Khởi tạo ứng dụng FastAPI và viết endpoint POST /ask nhận AskRequest (Pydantic), trả về JSON chứa câu trả lời.',
    code: `from fastapi import FastAPI
from schemas import AskRequest
app = FastAPI()
@app.post("/ask")
async def ask(req: AskRequest) -> dict[str, str]:
    return {"answer": f"Handled: {req.prompt}"}`,
    outputPreview: `{"answer": "Handled: Explain RAG"}`,
    conceptTitleVi: 'FastAPI tự động parse JSON, validate input và sinh OpenAPI docs',
    conceptSummaryVi:
      'Chỉ cần gắn type hint `req: AskRequest` vào tham số hàm route, FastAPI sẽ tự đọc HTTP JSON body, xác thực bằng Pydantic, trả mã 422 nếu sai dữ liệu và tự tạo trang tài liệu tương tác `/docs`.',
    syntaxBreakdown: [
      { token: 'app = FastAPI()', meaningVi: 'Khởi tạo thực thể ứng dụng web ASGI FastAPI' },
      { token: '@app.post("/ask")', meaningVi: 'Decorator đăng ký endpoint nhận HTTP POST tại đường dẫn /ask' },
      { token: 'req: AskRequest', meaningVi: 'Tự động parse và validate JSON request body theo schema Pydantic' },
    ],
    aiConnectionVi:
      'Đây là cửa ngõ chuẩn mực để đóng gói mọi pipeline LLM, RAG hay Agent thành REST API phục vụ frontend web, mobile hoặc Slack bot.',
    memoryTipVi:
      'Tách Pydantic schema sang file `schemas.py` giúp route FastAPI siêu gọn, dễ tái sử dụng và dễ viết unit test.',
    vocabTerms: [
      { en: 'API Endpoint', vi: 'Điểm truy cập API' },
      { en: 'Request Body', vi: 'Nội dung dữ liệu gửi lên trong HTTP POST' },
      { en: 'ASGI Framework', vi: 'Khung web bất đồng bộ hiệu năng cao' },
    ],
  },
  {
    id: 'aie-05',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Stream token bằng FastAPI StreamingResponse (SSE)',
    titleEn: 'FastAPI SSE StreamingResponse',
    difficulty: 'Trung bình',
    promptVi: 'Viết generator phát từng token theo chuẩn Server-Sent Events (data: ...\\n\\n) và trả về qua FastAPI StreamingResponse với text/event-stream.',
    code: `from fastapi.responses import StreamingResponse
def token_stream(tokens: list[str]):
    for tok in tokens:
        yield f"data: {tok}\\n\\n"
def stream_chat():
    gen = token_stream(["Hello", " AI", "!"])
    return StreamingResponse(gen, media_type="text/event-stream")`,
    outputPreview: `data: Hello\n\ndata:  AI\n\ndata: !\n\n`,
    conceptTitleVi: 'Server-Sent Events (SSE) giảm TTFT và tạo trải nghiệm gõ chữ mượt mà',
    conceptSummaryVi:
      'Thay vì bắt người dùng chờ 10 giây đến khi LLM sinh xong toàn bộ đoạn văn, generator với `yield` kết hợp `StreamingResponse` đẩy từng mảnh text về trình duyệt ngay khi vừa sinh ra theo định dạng SSE chuẩn `data: <nội dung>\\n\\n`.',
    syntaxBreakdown: [
      { token: 'yield f"data: {tok}\\n\\n"', meaningVi: 'Phát từng sự kiện SSE kết thúc bằng hai dấu xuống dòng bắt buộc' },
      { token: 'StreamingResponse(gen, ...)', meaningVi: 'Giữ kết nối HTTP mở và truyền từng chunk dữ liệu về client' },
      { token: 'media_type="text/event-stream"', meaningVi: 'Header báo trình duyệt/client đọc luồng theo giao thức SSE' },
    ],
    aiConnectionVi:
      'Tất cả giao diện chat AI hiện đại (ChatGPT, Gemini, Claude) đều dùng SSE streaming để kéo Time-to-First-Token (TTFT) xuống dưới 1 giây.',
    memoryTipVi:
      'Nhớ cú pháp vàng của SSE: bắt đầu bằng `data: ` và kết thúc bằng đúng HAI lần xuống dòng `\\n\\n`!',
    vocabTerms: [
      { en: 'Server-Sent Events (SSE)', vi: 'Luồng sự kiện một chiều từ server về client' },
      { en: 'Time to First Token (TTFT)', vi: 'Thời gian chờ tới token đầu tiên' },
      { en: 'Generator (yield)', vi: 'Hàm sinh dữ liệu từng phần không tốn RAM' },
    ],
  },
  {
    id: 'aie-06',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Gọi HTTP bất đồng bộ an toàn với httpx.AsyncClient',
    titleEn: 'Async HTTP Request with httpx & Timeout',
    difficulty: 'Trung bình',
    promptVi: 'Dùng httpx.AsyncClient với timeout=15.0, gửi Bearer token trong header, kiểm tra lỗi HTTP bằng raise_for_status() và trả về JSON.',
    code: `import httpx
async def fetch_model(url: str, key: str) -> dict:
    headers = {"Authorization": f"Bearer {key}"}
    async with httpx.AsyncClient(timeout=15.0) as client:
        res = await client.get(url, headers=headers)
        res.raise_for_status()
        return res.json()`,
    outputPreview: `{'id': 'gemini-2.5-flash', 'status': 'ready'}`,
    conceptTitleVi: 'Luôn đặt Timeout & raise_for_status() khi gọi API bên ngoài',
    conceptSummaryVi:
      'Trong môi trường async (FastAPI), `httpx.AsyncClient` thay thế cho `requests` để không làm treo event loop. Luôn truyền `timeout` để tránh kết nối bị treo vô hạn và gọi `raise_for_status()` để biến các mã lỗi 4xx/5xx thành exception rõ ràng.',
    syntaxBreakdown: [
      { token: 'async with httpx.AsyncClient(timeout=15.0)', meaningVi: 'Mở HTTP client bất đồng bộ có giới hạn 15 giây và tự đóng connection pool' },
      { token: '{"Authorization": f"Bearer {key}"}', meaningVi: 'Truyền API token theo chuẩn Bearer authentication header' },
      { token: 'res.raise_for_status()', meaningVi: 'Tự động ném HTTPStatusError nếu server trả về mã 4xx hoặc 5xx' },
    ],
    aiConnectionVi:
      'AI backend liên tục gọi REST API tới Vector DB (Qdrant, Pinecone), dịch vụ reranker, search API hoặc microservice nội bộ bằng `httpx.AsyncClient`.',
    memoryTipVi:
      'Tuyệt đối không gọi `requests.get()` trong `async def` của FastAPI — hãy dùng `httpx.AsyncClient` kèm `timeout`!',
    vocabTerms: [
      { en: 'Connection Pool', vi: 'Nhóm kết nối tái sử dụng' },
      { en: 'Request Timeout', vi: 'Giới hạn thời gian chờ phản hồi' },
      { en: 'Bearer Token', vi: 'Mã xác thực gửi kèm trong HTTP Header' },
    ],
  },
  {
    id: 'aie-07',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Cơ chế thử lại Exponential Backoff cho lỗi 429/503',
    titleEn: 'Exponential Backoff Retry for HTTP 429/503',
    difficulty: 'Trung bình',
    promptVi: 'Viết vòng lặp thử lại tối đa 3 lần khi API trả về mã 429 hoặc 503, thời gian chờ tăng theo lũy thừa 2 ** attempt.',
    code: `import time
RETRY_CODES = {429, 503}
for attempt in range(3):
    status = call_api()
    if status not in RETRY_CODES:
        break
    time.sleep(2 ** attempt)`,
    outputPreview: `Attempt 0 -> wait 1s | Attempt 1 -> wait 2s | Attempt 2 -> 200 OK`,
    conceptTitleVi: 'Exponential Backoff giúp hệ thống AI vượt qua Rate Limit êm đẹp',
    conceptSummaryVi:
      'LLM API rất hay trả về lỗi tạm thời `429 Too Many Requests` (vượt hạn mức gọi) hoặc `503 Service Unavailable`. Thay vì gọi lại liên tục làm tắc thêm, ta tăng dần thời gian nghỉ theo hàm mũ (`1s -> 2s -> 4s`) để đợi hệ thống hồi phục.',
    syntaxBreakdown: [
      { token: 'RETRY_CODES = {429, 503}', meaningVi: 'Set chứa các mã lỗi tạm thời nên thử lại (tra cứu O(1))' },
      { token: 'if status not in RETRY_CODES: break', meaningVi: 'Thoát vòng lặp ngay khi gọi thành công hoặc gặp lỗi 400 không thể retry' },
      { token: 'time.sleep(2 ** attempt)', meaningVi: 'Chờ theo cấp số nhân: 2^0=1s, 2^1=2s, 2^2=4s' },
    ],
    aiConnectionVi:
      'Khi chạy batch xử lý 10.000 tài liệu qua LLM hoặc embedding API, retry với exponential backoff (+ jitter) là bắt buộc để job không chết giữa chừng vì quota.',
    memoryTipVi:
      'Chỉ retry lỗi tạm thời (429, 500, 503) — đừng retry lỗi 400/401 vì sai prompt hay sai API key gọi lại 100 lần vẫn sai!',
    vocabTerms: [
      { en: 'Exponential Backoff', vi: 'Lùi thời gian chờ theo hàm mũ' },
      { en: 'Rate Limit (HTTP 429)', vi: 'Giới hạn tần suất gọi API' },
      { en: 'Transient Error', vi: 'Lỗi tạm thời có thể phục hồi' },
    ],
  },
  {
    id: 'aie-08',
    track: 'ai-engineering',
    category: 'Backend Python cho AI',
    title: 'Đo độ trễ (Latency) & Ghi Structured JSON Logging',
    titleEn: 'Latency Measurement & Structured JSON Logging',
    difficulty: 'Trung bình',
    promptVi: 'Dùng time.perf_counter() đo độ trễ theo mili-giây, đóng gói thành dict và ghi ra log dạng JSON chuẩn bằng json.dumps và logging.info.',
    code: `import json
import logging
import time
t0 = time.perf_counter()
latency_ms = round((time.perf_counter() - t0) * 1000, 2)
log_entry = {"route": "/ask", "latency_ms": latency_ms, "status": 200}
logging.info(json.dumps(log_entry))`,
    outputPreview: `INFO:root:{"route": "/ask", "latency_ms": 142.35, "status": 200}`,
    conceptTitleVi: 'Structured Logging & perf_counter giúp quan sát hệ thống AI ở Production',
    conceptSummaryVi:
      'Dùng `time.perf_counter()` cho độ chính xác cao và không bị nhảy ngược khi đồng hồ hệ thống đồng bộ lại. Ghi log ở định dạng JSON (`json.dumps`) giúp các công cụ như Datadog, Cloud Logging hay ELK lọc và vẽ biểu đồ p95 latency cực dễ.',
    syntaxBreakdown: [
      { token: 'time.perf_counter()', meaningVi: 'Bộ đếm thời gian đơn điệu độ phân giải cao, chuẩn nhất để benchmark' },
      { token: '(time.perf_counter() - t0) * 1000', meaningVi: 'Đổi thời gian trôi qua từ giây sang mili-giây (ms)' },
      { token: 'logging.info(json.dumps(log_entry))', meaningVi: 'Xuất bản ghi log có cấu trúc JSON thay vì chuỗi tự do khó truy vấn' },
    ],
    aiConnectionVi:
      'Trong production, bạn cần log `latency_ms`, `model`, `input_tokens`, `output_tokens` và `status` ở dạng JSON để phát hiện ngay khi LLM bị chậm bất thường hoặc tăng chi phí.',
    memoryTipVi:
      'Đo thời gian thực thi luôn dùng `perf_counter()` (không dùng `time.time()`), và ghi log production luôn dùng `logging` + JSON (không dùng `print`)!',
    vocabTerms: [
      { en: 'Latency', vi: 'Độ trễ phản hồi' },
      { en: 'Structured Logging', vi: 'Ghi nhật ký có cấu trúc (JSON)' },
      { en: 'Observability', vi: 'Khả năng giám sát và quan sát hệ thống' },
    ],
  },

  // =========================================================================
  // B. LLM API MASTERY (8 drills: aie-09 -> aie-16)
  // =========================================================================
  {
    id: 'aie-09',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Gọi Gemini API chuẩn với SDK google-genai mới nhất',
    titleEn: 'Basic Gemini API Call (google-genai SDK)',
    difficulty: 'Cơ bản',
    promptVi: 'Import genai từ google, khởi tạo genai.Client(), gọi client.models.generate_content với model gemini-2.5-flash và in response.text.',
    code: `from google import genai
client = genai.Client()
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Explain vector embeddings in one sentence.",
)
print(response.text)`,
    outputPreview: `Vector embeddings represent text as dense numeric arrays that capture semantic meaning.`,
    conceptTitleVi: 'Giao diện thống nhất của SDK google-genai hiện đại',
    conceptSummaryVi:
      'SDK `google-genai` mới gom mọi thao tác vào một `client = genai.Client()` duy nhất, tự động đọc `GEMINI_API_KEY` từ môi trường. Gọi `client.models.generate_content(...)` giúp mã nguồn sạch, dễ quản lý phiên bản model và tương thích cả Gemini Developer API lẫn Vertex AI.',
    syntaxBreakdown: [
      { token: 'from google import genai', meaningVi: 'Import SDK Google GenAI chính thức thế hệ mới (gói google-genai)' },
      { token: 'client = genai.Client()', meaningVi: 'Tạo client tự động nạp GEMINI_API_KEY từ biến môi trường' },
      { token: 'client.models.generate_content(...)', meaningVi: 'Gửi prompt tới model gemini-2.5-flash và nhận đối tượng response' },
      { token: 'response.text', meaningVi: 'Lấy nhanh chuỗi văn bản câu trả lời do mô hình sinh ra' },
    ],
    aiConnectionVi:
      'Đây là lời gọi nền tảng để tích hợp Gemini vào chatbot, công cụ tóm tắt tài liệu, phân loại ticket hay pipeline trích xuất thông tin.',
    memoryTipVi:
      'Ghi nhớ bộ 3 hiện đại: `from google import genai` -> `client = genai.Client()` -> `client.models.generate_content(...)`.',
    vocabTerms: [
      { en: 'SDK Client', vi: 'Đối tượng kết nối API chính thức' },
      { en: 'Prompt / Contents', vi: 'Nội dung đầu vào gửi cho mô hình' },
      { en: 'Model Inference', vi: 'Quá trình mô hình suy luận tạo kết quả' },
    ],
  },
  {
    id: 'aie-10',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Cấu hình System Instruction & Temperature thấp với GenerateContentConfig',
    titleEn: 'System Instruction & Low Temperature Config',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo types.GenerateContentConfig với system_instruction, temperature=0.1 và max_output_tokens=256 rồi truyền vào generate_content.',
    code: `from google.genai import types
cfg = types.GenerateContentConfig(
    system_instruction="You are a strict SQL assistant.",
    temperature=0.1,
    max_output_tokens=256,
)
res = client.models.generate_content(model="gemini-2.5-flash", contents="Top 5 users", config=cfg)`,
    outputPreview: `SELECT id, name FROM users ORDER BY score DESC LIMIT 5;`,
    conceptTitleVi: 'Kiểm soát vai trò, độ ổn định và độ dài câu trả lời của LLM',
    conceptSummaryVi:
      '`types.GenerateContentConfig` giúp định hình hành vi mô hình trước khi xử lý câu hỏi người dùng. Đặt `temperature` thấp (0.0–0.2) giúp câu trả lời nhất quán, ít bịa đặt cho tác vụ kỹ thuật, còn `max_output_tokens` giúp khống chế chi phí đầu ra.',
    syntaxBreakdown: [
      { token: 'system_instruction="..."', meaningVi: 'Chỉ thị hệ thống định nghĩa vai trò, giọng điệu và luật chơi cố định' },
      { token: 'temperature=0.1', meaningVi: 'Giảm độ ngẫu nhiên để mô hình trả lời chính xác và lặp lại ổn định hơn' },
      { token: 'max_output_tokens=256', meaningVi: 'Giới hạn trần số token sinh ra nhằm tối ưu độ trễ và hóa đơn API' },
    ],
    aiConnectionVi:
      'Trong tác vụ trích xuất dữ liệu, sinh SQL hay RAG doanh nghiệp, kỹ sư AI luôn giữ `temperature` thấp và viết `system_instruction` chặt chẽ.',
    memoryTipVi:
      'Temperature thấp = logic/chính xác (SQL, RAG, JSON); Temperature cao = sáng tạo (viết truyện, brainstorm).',
    vocabTerms: [
      { en: 'System Instruction', vi: 'Chỉ thị hệ thống định hướng hành vi AI' },
      { en: 'Temperature', vi: 'Tham số điều chỉnh mức độ ngẫu nhiên khi sinh từ' },
      { en: 'Token Budget', vi: 'Ngân sách giới hạn số lượng token' },
    ],
  },
  {
    id: 'aie-11',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Ép LLM trả về Structured JSON Output bằng Pydantic',
    titleEn: 'Structured JSON Output with Pydantic Schema',
    difficulty: 'Trung bình',
    promptVi: 'Định nghĩa Pydantic model Sentiment(label, score) và cấu hình response_mime_type="application/json" cùng response_schema=Sentiment.',
    code: `from pydantic import BaseModel
from google.genai import types
class Sentiment(BaseModel):
    label: str
    score: float
cfg = types.GenerateContentConfig(response_mime_type="application/json", response_schema=Sentiment)
res = client.models.generate_content(model="gemini-2.5-flash", contents="Great app!", config=cfg)`,
    outputPreview: `{"label": "positive", "score": 0.96}`,
    conceptTitleVi: 'Structured Output biến văn bản tự do của LLM thành JSON tin cậy 100%',
    conceptSummaryVi:
      'Thay vì năn nỉ trong prompt "hãy trả lời đúng JSON đừng thêm markdown", truyền thẳng class Pydantic vào `response_schema` kết hợp `response_mime_type="application/json"` sẽ ép bộ giải mã của Gemini chỉ sinh ra JSON khớp đúng từng trường và kiểu dữ liệu.',
    syntaxBreakdown: [
      { token: 'class Sentiment(BaseModel):', meaningVi: 'Khai báo lược đồ JSON mong muốn bằng Pydantic' },
      { token: 'response_mime_type="application/json"', meaningVi: 'Yêu cầu API trả về chuỗi JSON thuần, không bọc ```json```' },
      { token: 'response_schema=Sentiment', meaningVi: 'Ràng buộc cấu trúc đầu ra khớp đúng tên trường và kiểu dữ liệu' },
    ],
    aiConnectionVi:
      'Đây là kỹ thuật cốt lõi khi tích hợp LLM vào database, phân loại cảm xúc, bóc tách hóa đơn PDF hoặc chấm điểm tự động (LLM-as-a-Judge).',
    memoryTipVi:
      'Nhớ cặp đôi bắt buộc của Structured Output: `response_mime_type="application/json"` đi cùng `response_schema=MyModel`!',
    vocabTerms: [
      { en: 'Structured Output', vi: 'Đầu ra có cấu trúc cố định (JSON)' },
      { en: 'Response Schema', vi: 'Lược đồ ràng buộc định dạng phản hồi' },
      { en: 'Constrained Decoding', vi: 'Giải mã có ràng buộc theo ngữ pháp/JSON' },
    ],
  },
  {
    id: 'aie-12',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Nhận phản hồi LLM theo từng mảnh với generate_content_stream',
    titleEn: 'Streaming LLM Chunks with generate_content_stream',
    difficulty: 'Cơ bản',
    promptVi: 'Gọi client.models.generate_content_stream với model gemini-2.5-flash và duyệt in từng chunk.text ngay lập tức với flush=True.',
    code: `from google import genai
client = genai.Client()
stream = client.models.generate_content_stream(
    model="gemini-2.5-flash", contents="List 3 RAG tips."
)
for chunk in stream:
    print(chunk.text, end="", flush=True)`,
    outputPreview: `1. Use overlap chunking. 2. Combine hybrid search. 3. Cite sources.`,
    conceptTitleVi: 'Streaming phản hồi trực tiếp từ Gemini giúp hiển thị tức thì',
    conceptSummaryVi:
      'Khác với `generate_content` phải đợi mô hình sinh xong toàn bộ câu trả lời mới trả về, `generate_content_stream` trả về một iterator phát từng mảnh (`chunk`) ngay khi token vừa được tạo ra.',
    syntaxBreakdown: [
      { token: 'generate_content_stream(...)', meaningVi: 'Mở luồng streaming từ Gemini API thay vì chờ trọn gói' },
      { token: 'for chunk in stream:', meaningVi: 'Lặp qua từng gói phản hồi ngay khi máy chủ gửi tới' },
      { token: 'end="", flush=True', meaningVi: 'In nối tiếp không xuống dòng và đẩy ngay ra terminal không chờ buffer' },
    ],
    aiConnectionVi:
      'Khi kết hợp `generate_content_stream` ở tầng LLM với `StreamingResponse` của FastAPI, bạn có đường ống streaming end-to-end mượt như ChatGPT.',
    memoryTipVi:
      'Đừng quên `flush=True` khi in stream ra console, nếu không terminal sẽ giữ text trong bộ đệm tới tận cuối mới hiện!',
    vocabTerms: [
      { en: 'Token Streaming', vi: 'Truyền phát từng token theo thời gian thực' },
      { en: 'Iterator', vi: 'Đối tượng duyệt tuần tự từng phần tử' },
      { en: 'Output Buffer', vi: 'Bộ đệm xuất dữ liệu' },
    ],
  },
  {
    id: 'aie-13',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Quản lý lịch sử hội thoại & cắt Sliding Window (history[-6:])',
    titleEn: 'Multi-Turn Chat History & Sliding Window Trimming',
    difficulty: 'Trung bình',
    promptVi: 'Tạo danh sách history hội thoại gồm role user và model, thêm lượt hỏi mới rồi cắt giữ lại 6 tin nhắn gần nhất bằng history[-6:].',
    code: `history = [
    {"role": "user", "parts": ["What is RAG?"]},
    {"role": "model", "parts": ["RAG combines search with LLMs."]},
]
history.append({"role": "user", "parts": ["Give an example."]})
recent_history = history[-6:]
print(len(recent_history), recent_history[-1]["role"])`,
    outputPreview: `3 user`,
    conceptTitleVi: 'Quản trị ngữ cảnh hội thoại bằng cửa sổ trượt (Sliding Window)',
    conceptSummaryVi:
      'LLM vốn không có trí nhớ sẵn (stateless) — muốn chat nhiều lượt, ứng dụng phải gửi kèm mảng lịch sử gồm vai trò `user` và `model`. Tuy nhiên nếu gửi vô hạn sẽ phình chi phí và vượt context window, nên kỹ thuật `history[-6:]` giữ lại đúng N lượt gần nhất.',
    syntaxBreakdown: [
      { token: '{"role": "user", "parts": [...]}', meaningVi: 'Cấu trúc tin nhắn chuẩn gồm vai trò (user/model) và danh sách nội dung' },
      { token: 'history.append(...)', meaningVi: 'Nối thêm lượt trao đổi mới vào cuối danh sách hội thoại' },
      { token: 'history[-6:]', meaningVi: 'Slicing âm lấy tối đa 6 phần tử cuối cùng, không bao giờ lỗi kể cả khi list ngắn hơn 6' },
    ],
    aiConnectionVi:
      'Mọi chatbot production đều kết hợp sliding window (giữ 6–10 lượt gần nhất) với tóm tắt ngữ cảnh cũ để vừa nhớ mạch chuyện vừa giữ hóa đơn token ổn định.',
    memoryTipVi:
      'Trong Python, `history[-6:]` cực an toàn: dù list chỉ có 2 phần tử vẫn trả về đủ 2 phần tử chứ không báo IndexError!',
    vocabTerms: [
      { en: 'Stateless API', vi: 'API không tự lưu trạng thái giữa các lần gọi' },
      { en: 'Sliding Window', vi: 'Cửa sổ trượt giữ lại N lượt gần nhất' },
      { en: 'Context Window', vi: 'Giới hạn độ dài ngữ cảnh mô hình đọc được' },
    ],
  },
  {
    id: 'aie-14',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Định tuyến dự phòng Model (Model Fallback Routing)',
    titleEn: 'Model Fallback Routing on Exception',
    difficulty: 'Trung bình',
    promptVi: 'Thử gọi model nhanh gemini-2.5-flash trước; nếu phát sinh Exception thì tự động chuyển sang model dự phòng gemini-2.5-pro.',
    code: `def ask_with_fallback(client, prompt: str) -> str:
    try:
        res = client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
    except Exception:
        res = client.models.generate_content(model="gemini-2.5-pro", contents=prompt)
    return res.text`,
    outputPreview: `Fallback succeeded -> returned response text`,
    conceptTitleVi: 'Model Fallback giúp dịch vụ AI duy trì Uptime cao khi một model gặp sự cố',
    conceptSummaryVi:
      'Trong production, một model chính có thể tạm thời quá tải hoặc chạm quota. Chiến lược Fallback Routing ưu tiên gọi model nhanh/rẻ trước (`gemini-2.5-flash`), và khi gặp lỗi sẽ tự chuyển tuyến sang model dự phòng để người dùng không thấy màn hình trắng.',
    syntaxBreakdown: [
      { token: 'try: ... model="gemini-2.5-flash"', meaningVi: 'Ưu tiên gọi model tốc độ cao, chi phí thấp cho phần lớn traffic' },
      { token: 'except Exception:', meaningVi: 'Bắt sự cố mạng, timeout hoặc lỗi quá tải từ model chính' },
      { token: 'model="gemini-2.5-pro"', meaningVi: 'Chuyển hướng dự phòng sang model thay thế để bảo toàn trải nghiệm' },
    ],
    aiConnectionVi:
      'Các AI Gateway (như LiteLLM, Portkey) đều xây dựng lớp Fallback Routing kết hợp Circuit Breaker giữa các model và region để đạt SLA 99.9%.',
    memoryTipVi:
      'Production AI luôn thiết kế theo tư duy: Model chính nhanh & rẻ, Model dự phòng cứu nguy khi sự cố!',
    vocabTerms: [
      { en: 'Fallback Routing', vi: 'Định tuyến dự phòng khi gặp lỗi' },
      { en: 'High Availability', vi: 'Tính sẵn sàng cao của hệ thống' },
      { en: 'AI Gateway', vi: 'Cổng trung gian quản lý và điều phối các LLM' },
    ],
  },
  {
    id: 'aie-15',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Hàm tính chi phí Token (Token Usage & Cost Estimator)',
    titleEn: 'LLM Token Usage & Cost Estimator',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm estimate_cost(input_tokens, output_tokens) tính tổng chi phí USD theo đơn giá mỗi 1 triệu token đầu vào và đầu ra.',
    code: `def estimate_cost(input_tokens: int, output_tokens: int) -> float:
    rate_in = 0.30 / 1_000_000
    rate_out = 2.50 / 1_000_000
    return round(input_tokens * rate_in + output_tokens * rate_out, 6)
print(f"Cost: \${estimate_cost(12000, 800):.6f}")`,
    outputPreview: `Cost: $0.005600`,
    conceptTitleVi: 'Kiểm soát FinOps cho AI bằng công thức tính chi phí tách riêng Input/Output',
    conceptSummaryVi:
      'Các nhà cung cấp LLM luôn định giá theo đơn vị mỗi 1 triệu token, trong đó `output_tokens` thường đắt gấp 4–8 lần `input_tokens`. Viết sẵn hàm ước tính chi phí giúp bạn gắn cảnh báo ngân sách cho từng tính năng trước khi mở rộng người dùng.',
    syntaxBreakdown: [
      { token: '1_000_000', meaningVi: 'Dấu gạch dưới giúp đọc số lớn cực rõ mà không làm thay đổi giá trị int' },
      { token: 'input_tokens * rate_in + output_tokens * rate_out', meaningVi: 'Công thức tính tiền chuẩn tách biệt token đầu vào và đầu ra' },
      { token: 'round(..., 6)', meaningVi: 'Làm tròn tới 6 chữ số thập phân vì chi phí mỗi request thường rất nhỏ' },
    ],
    aiConnectionVi:
      'Kỹ sư AI luôn đọc `response.usage_metadata` sau mỗi lần gọi API để tính chi phí thực tế theo từng khách hàng (cost-per-tenant) và tối ưu prompt dài.',
    memoryTipVi:
      'Output token luôn đắt hơn Input token rất nhiều — muốn giảm hóa đơn AI, hãy kiểm soát độ dài câu trả lời trước tiên!',
    vocabTerms: [
      { en: 'Input / Output Tokens', vi: 'Token đầu vào và token sinh ra ở đầu ra' },
      { en: 'Cost per Million Tokens', vi: 'Đơn giá tính trên mỗi một triệu token' },
      { en: 'FinOps for AI', vi: 'Quản trị và tối ưu chi phí vận hành AI' },
    ],
  },
  {
    id: 'aie-16',
    track: 'ai-engineering',
    category: 'LLM API Mastery',
    title: 'Xây dựng Prompt Template an toàn với thẻ XML (<context>, <question>)',
    titleEn: 'Prompt Template Builder with XML Delimiters',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm build_prompt(context, question) bọc tài liệu vào thẻ <context> và câu hỏi người dùng vào thẻ <question> để tách biệt với chỉ thị.',
    code: `def build_prompt(context: str, question: str) -> str:
    return (
        f"<context>\\n{context}\\n</context>\\n"
        f"<question>\\n{question}\\n</question>\\n"
        "Answer using only the context above."
    )`,
    outputPreview: `<context>\n...\n</context>\n<question>\n...\n</question>\nAnswer using only the context above.`,
    conceptTitleVi: 'Tách biệt Chỉ thị và Dữ liệu không tin cậy bằng thẻ XML',
    conceptSummaryVi:
      'Nối thẳng câu hỏi người dùng vào câu lệnh hệ thống dễ khiến LLM bị nhầm lẫn đâu là luật, đâu là dữ liệu (nguy cơ Prompt Injection). Bọc từng khối bằng cặp thẻ XML rõ ràng như `<context>` và `<question>` giúp mô hình phân ranh giới chuẩn xác hơn hẳn.',
    syntaxBreakdown: [
      { token: 'f"<context>\\n{context}\\n</context>\\n"', meaningVi: 'Đóng khung rõ ràng phần dữ liệu tham khảo bằng thẻ mở/đóng XML' },
      { token: 'f"<question>\\n{question}\\n</question>\\n"', meaningVi: 'Cô lập dữ liệu nhập từ người dùng để giảm nguy cơ đánh lừa mô hình' },
      { token: 'return ( ... )', meaningVi: 'Nối ngầm nhiều chuỗi trên nhiều dòng trong cặp ngoặc tròn sạch đẹp chuẩn PEP 8' },
    ],
    aiConnectionVi:
      'Prompt Engineering ở môi trường doanh nghiệp luôn dùng delimiter XML (`<context>`, `<rules>`, `<examples>`, `<user_input>`) để giữ độ ổn định cao trên hàng nghìn tài liệu khác nhau.',
    memoryTipVi:
      'Hãy xem thẻ XML như "hàng rào cách ly" giữa lệnh của lập trình viên và văn bản từ bên ngoài!',
    vocabTerms: [
      { en: 'Prompt Template', vi: 'Mẫu cấu trúc câu lệnh gửi cho LLM' },
      { en: 'XML Delimiters', vi: 'Thẻ XML phân tách các khối nội dung' },
      { en: 'Untrusted Input', vi: 'Dữ liệu đầu vào từ bên ngoài chưa được tin cậy' },
    ],
  },

  // =========================================================================
  // C. PRODUCTION RAG SYSTEM (7 drills: aie-17 -> aie-23)
  // =========================================================================
  {
    id: 'aie-17',
    track: 'ai-engineering',
    category: 'Production RAG',
    title: 'Cắt đoạn văn bản có gối đầu (Fixed-Size Chunking with Overlap)',
    titleEn: 'Fixed-Size Text Chunking with Overlap',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm chunk_text(text, size=500, overlap=100) tính step = size - overlap và cắt văn bản bằng list comprehension.',
    code: `def chunk_text(text: str, size: int = 500, overlap: int = 100) -> list[str]:
    step = size - overlap
    return [text[i:i + size] for i in range(0, len(text), step)]
chunks = chunk_text("ABCDEFGHIJ", size=4, overlap=1)
print(chunks)`,
    outputPreview: `['ABCD', 'DEFG', 'GHIJ', 'J']`,
    conceptTitleVi: 'Chunking có Overlap giúp không làm đứt gãy ngữ nghĩa ở ranh giới đoạn',
    conceptSummaryVi:
      'Tài liệu dài hàng trăm trang không thể nhúng (embed) nguyên khối vào 1 vector duy nhất. Ta cắt thành các đoạn kích thước cố định (`size`) và cho phần đầu đoạn sau lặp lại một phần đuôi đoạn trước (`overlap`) để thông tin nằm ngay mép cắt vẫn giữ đủ ngữ cảnh.',
    syntaxBreakdown: [
      { token: 'step = size - overlap', meaningVi: 'Bước nhảy mỗi lần dịch cửa sổ cắt (nhỏ hơn size đúng bằng độ gối đầu)' },
      { token: 'range(0, len(text), step)', meaningVi: 'Sinh các chỉ số bắt đầu của từng chunk trên toàn bộ văn bản' },
      { token: 'text[i:i + size]', meaningVi: 'Cắt lát chính xác tối đa size ký tự từ vị trí i' },
    ],
    aiConnectionVi:
      'Chất lượng chunking quyết định tới 50% độ chính xác của hệ thống RAG: chunk quá nhỏ thì mất ngữ cảnh, quá lớn thì nhiễu vector tìm kiếm.',
    memoryTipVi:
      'Nhớ công thức bước nhảy kinh điển: `step = size - overlap` (và luôn đảm bảo `overlap < size` để không bị bước nhảy <= 0!).',
    vocabTerms: [
      { en: 'Text Chunking', vi: 'Chia nhỏ văn bản thành các đoạn' },
      { en: 'Chunk Overlap', vi: 'Phần chồng lấp giữa hai đoạn liên tiếp' },
      { en: 'Document Ingestion', vi: 'Quy trình nạp và tiền xử lý tài liệu' },
    ],
  },
  {
    id: 'aie-18',
    track: 'ai-engineering',
    category: 'Production RAG',
    title: 'Đóng gói Document Chunk kèm Metadata truy vết nguồn',
    titleEn: 'Document Chunk with Source Metadata',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm make_chunk trả về dictionary gồm đủ 4 trường chuẩn cho RAG: id, source, page và text (đã loại bỏ khoảng trắng thừa).',
    code: `def make_chunk(doc_id: str, source: str, page: int, text: str) -> dict:
    return {
        "id": doc_id,
        "source": source,
        "page": page,
        "text": text.strip(),
    }`,
    outputPreview: `{'id': 'hr-01', 'source': 'policy.pdf', 'page': 3, 'text': 'Annual leave is 15 days.'}`,
    conceptTitleVi: 'Metadata biến kho chunk vô danh thành nguồn tri thức có thể trích dẫn & phân quyền',
    conceptSummaryVi:
      'Nếu chỉ lưu mỗi chuỗi `text` vào Vector DB, hệ thống sẽ không thể chỉ ra câu trả lời lấy từ file nào, trang mấy, hay lọc tài liệu theo phòng ban. Đóng gói mỗi chunk kèm `id`, `source`, `page` là nền tảng của RAG có trích dẫn.',
    syntaxBreakdown: [
      { token: '"id": doc_id', meaningVi: 'Định danh duy nhất giúp cập nhật, xóa trùng hoặc chấm điểm Recall@K' },
      { token: '"source": source, "page": page', meaningVi: 'Metadata nguồn và số trang để hiển thị trích dẫn [policy.pdf p.3]' },
      { token: 'text.strip()', meaningVi: 'Làm sạch khoảng trắng và dòng trống thừa ở hai đầu chunk trước khi embed' },
    ],
    aiConnectionVi:
      'Trong RAG doanh nghiệp, metadata còn chứa `tenant_id`, `department` và `updated_at` để thực hiện Metadata Filtering bảo mật dữ liệu giữa các người dùng.',
    memoryTipVi:
      'Không có Metadata = Không thể trích dẫn nguồn = Người dùng không tin câu trả lời của AI!',
    vocabTerms: [
      { en: 'Metadata Payload', vi: 'Thông tin mô tả đính kèm theo vector' },
      { en: 'Source Attribution', vi: 'Truy vết và trích dẫn tài liệu gốc' },
      { en: 'Metadata Filtering', vi: 'Lọc kết quả tìm kiếm theo thuộc tính đi kèm' },
    ],
  },
  {
    id: 'aie-19',
    track: 'ai-engineering',
    category: 'Production RAG',
    title: 'Chuẩn hóa Vector & Tìm kiếm Cosine Similarity Top-K bằng NumPy',
    titleEn: 'L2 Normalization & Cosine Top-K Search in NumPy',
    difficulty: 'Thực chiến AI',
    promptVi: 'Chuẩn hóa L2 cho ma trận embeddings và vector query bằng np.linalg.norm, tính độ tương đồng Cosine bằng toán tử @ và lấy top-2 chỉ số lớn nhất.',
    code: `import numpy as np
embs = np.array([[1.0, 0.0], [0.8, 0.6], [0.0, 1.0]])
query = np.array([0.9, 0.435])
embs = embs / np.linalg.norm(embs, axis=1, keepdims=True)
query = query / np.linalg.norm(query)
scores = embs @ query
top_k = np.argsort(scores)[::-1][:2]`,
    outputPreview: `scores = [0.900, 0.981, 0.435] | top_k = [1, 0]`,
    conceptTitleVi: 'Khi đã chuẩn hóa L2, Cosine Similarity chính là phép nhân ma trận @ siêu tốc',
    conceptSummaryVi:
      'Chia mỗi vector cho độ dài L2 (`np.linalg.norm`) đưa tất cả về độ dài bằng 1. Lúc này tích vô hướng `embs @ query` tính ngay Cosine Similarity giữa câu hỏi và hàng nghìn tài liệu trong một phép toán vector hóa cực nhanh, sau đó `np.argsort(scores)[::-1][:k]` rút ra Top-K vị trí cao nhất.',
    syntaxBreakdown: [
      { token: 'np.linalg.norm(embs, axis=1, keepdims=True)', meaningVi: 'Tính độ dài L2 của từng dòng vector và giữ chiều 2D để broadcast khi chia' },
      { token: 'embs @ query', meaningVi: 'Nhân ma trận (N, D) với vector (D,) để ra ngay mảng N điểm Cosine Similarity' },
      { token: 'np.argsort(scores)[::-1][:2]', meaningVi: 'Sắp xếp chỉ số tăng dần, đảo ngược thành giảm dần và lấy 2 kết quả đầu' },
    ],
    aiConnectionVi:
      'Đây chính là cơ chế lõi bên dưới mọi công cụ tìm kiếm ngữ nghĩa (FAISS, Qdrant, pgvector) cho bài toán RAG và hệ thống gợi ý.',
    memoryTipVi:
      'Nhớ bộ 3 bất bại của Vector Search: Normalize (`norm`) -> Dot Product (`@`) -> Top-K (`argsort[::-1][:k]`)!',
    vocabTerms: [
      { en: 'L2 Normalization', vi: 'Chuẩn hóa vector về độ dài đơn vị' },
      { en: 'Cosine Similarity', vi: 'Độ tương đồng theo góc giữa hai vector' },
      { en: 'Top-K Retrieval', vi: 'Truy xuất K tài liệu liên quan nhất' },
    ],
  },
  {
    id: 'aie-20',
    track: 'ai-engineering',
    category: 'Production RAG',
    title: 'Hybrid Search với thuật toán Reciprocal Rank Fusion (RRF)',
    titleEn: 'Reciprocal Rank Fusion (Hybrid Search)',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm rrf_fuse kết hợp danh sách thứ hạng từ khóa BM25 và thứ hạng vector ngữ nghĩa theo công thức 1 / (k + rank) với k=60.',
    code: `def rrf_fuse(bm25_ids: list[str], vec_ids: list[str], k: int = 60) -> list[str]:
    scores: dict[str, float] = {}
    for ranked in (bm25_ids, vec_ids):
        for rank, doc_id in enumerate(ranked, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores, key=lambda d: scores[d], reverse=True)`,
    outputPreview: `['doc_b', 'doc_a', 'doc_c']`,
    conceptTitleVi: 'RRF hợp nhất sức mạnh tìm từ khóa chính xác (BM25) và hiểu ngữ nghĩa (Vector)',
    conceptSummaryVi:
      'Tìm kiếm Vector hiểu ý nghĩa nhưng đôi khi bỏ sót mã sản phẩm/tên riêng chính xác; ngược lại BM25 bắt từ khóa rất chuẩn nhưng không hiểu từ đồng nghĩa. RRF cộng điểm theo thứ hạng `1 / (60 + rank)` giúp hòa trộn hai nguồn kết quả mà không cần chuẩn hóa thang điểm.',
    syntaxBreakdown: [
      { token: 'enumerate(ranked, start=1)', meaningVi: 'Đánh thứ hạng bắt đầu từ 1 (rank 1 là kết quả tốt nhất)' },
      { token: '1.0 / (k + rank)', meaningVi: 'Công thức RRF tiêu chuẩn (k=60) giảm tác động quá mạnh của thứ hạng lệch' },
      { token: 'sorted(scores, key=lambda d: scores[d], reverse=True)', meaningVi: 'Sắp xếp lại toàn bộ doc_id theo tổng điểm RRF giảm dần' },
    ],
    aiConnectionVi:
      'Hybrid Search (BM25 + Dense Vector + RRF) là chuẩn mực mặc định trong Production RAG vì luôn đạt Recall cao hơn rõ rệt so với chỉ dùng Vector đơn lẻ.',
    memoryTipVi:
      'Tài liệu nào lọt top ở CẢ BM25 lẫn Vector sẽ được cộng điểm hai lần và vọt lên đầu bảng ngay lập tức!',
    vocabTerms: [
      { en: 'Hybrid Search', vi: 'Tìm kiếm lai kết hợp từ khóa và ngữ nghĩa' },
      { en: 'Reciprocal Rank Fusion (RRF)', vi: 'Thuật toán hợp nhất thứ hạng nghịch đảo' },
      { en: 'BM25', vi: 'Thuật toán tìm kiếm khớp từ khóa kinh điển' },
    ],
  },
  {
    id: 'aie-21',
    track: 'ai-engineering',
    category: 'Production RAG',
    title: 'Grounded RAG Prompt bắt buộc trích dẫn [Source p.X] & từ chối khi thiếu dữ liệu',
    titleEn: 'Grounded RAG Prompt with Citations & Refusal',
    difficulty: 'Trung bình',
    promptVi: 'Ghép các chunk kèm nhãn [source p.page], yêu cầu mô hình chỉ trả lời từ ngữ cảnh, bắt buộc trích dẫn và từ chối nếu không có thông tin.',
    code: `def build_rag_prompt(chunks: list[dict], question: str) -> str:
    ctx = "\\n".join(f"[{c['source']} p.{c['page']}] {c['text']}" for c in chunks)
    return (
        "Answer ONLY from context and cite [Source p.X].\\n"
        "If missing, reply: Not found in documents.\\n"
        f"<context>\\n{ctx}\\n</context>\\n<question>{question}</question>"
    )`,
    outputPreview: `Answer ONLY from context and cite [Source p.X].\nIf missing, reply: Not found in documents.\n<context>\n[hr.pdf p.2] ...\n</context>\n<question>...</question>`,
    conceptTitleVi: 'Grounding & Refusal Instruction là lá chắn chống ảo giác (Hallucination)',
    conceptSummaryVi:
      'LLM có xu hướng cố gắng làm hài lòng người dùng bằng cách tự bịa câu trả lời khi không thấy thông tin. Gắn nhãn `[source p.page]` vào từng chunk và quy định rõ câu từ chối cố định giúp câu trả lời luôn kiểm chứng được và giảm mạnh ảo giác.',
    syntaxBreakdown: [
      { token: 'f"[{c[\'source\']} p.{c[\'page\']}] {c[\'text\']}"', meaningVi: 'Định dạng từng đoạn tri thức kèm thẻ trích dẫn nguồn và số trang' },
      { token: 'Answer ONLY from context', meaningVi: 'Ràng buộc mô hình chỉ suy luận trên tài liệu cung cấp, không dùng trí nhớ mơ hồ' },
      { token: 'If missing, reply: ...', meaningVi: 'Cho mô hình một "lối thoát an toàn" để từ chối thay vì bịa đặt' },
    ],
    aiConnectionVi:
      'Trong RAG pháp lý, y tế, tài chính hay nội bộ doanh nghiệp, trích dẫn `[Source p.X]` và khả năng biết nói "Không tìm thấy" là điều kiện bắt buộc để đưa sản phẩm vào vận hành.',
    memoryTipVi:
      'Luôn cho LLM 2 luật song hành trong RAG: (1) Có bằng chứng thì trích `[Source p.X]`, (2) Không có bằng chứng thì từ chối thẳng!',
    vocabTerms: [
      { en: 'Grounding', vi: 'Neo câu trả lời vào nguồn dữ liệu xác thực' },
      { en: 'Hallucination', vi: 'Hiện tượng AI tự bịa thông tin sai sự thật' },
      { en: 'Citation', vi: 'Trích dẫn nguồn tài liệu gốc' },
    ],
  },
  {
    id: 'aie-22',
    track: 'ai-engineering',
    category: 'Production RAG',
    title: 'Bộ bảo vệ ngân sách ngữ cảnh (Context Budget Guard)',
    titleEn: 'RAG Context Budget Guard',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm pack_context(chunks, max_chars=2000) gom lần lượt các chunk xếp hạng cao nhất sao cho tổng ký tự không vượt quá max_chars.',
    code: `def pack_context(chunks: list[str], max_chars: int = 2000) -> list[str]:
    selected, used = [], 0
    for chunk in chunks:
        if used + len(chunk) <= max_chars:
            selected.append(chunk)
            used += len(chunk)
    return selected`,
    outputPreview: `['Chunk 1 (800 chars)', 'Chunk 2 (950 chars)']  # Total 1750 <= 2000`,
    conceptTitleVi: 'Khống chế ngân sách Context để tránh tràn giới hạn & giảm "Lost in the Middle"',
    conceptSummaryVi:
      'Đổ quá nhiều chunk vào prompt không chỉ làm tăng chi phí token và độ trễ, mà còn khiến chất lượng suy luận giảm (hiện tượng Lost in the Middle). Bộ Context Budget Guard kiểm tra `used + len(chunk) <= max_chars` để chỉ nạp lượng ngữ cảnh vừa vặn ngân sách.',
    syntaxBreakdown: [
      { token: 'selected, used = [], 0', meaningVi: 'Khởi tạo danh sách chunk được chọn và bộ đếm ký tự đã tiêu thụ' },
      { token: 'if used + len(chunk) <= max_chars:', meaningVi: 'Chỉ nhận thêm chunk nếu tổng dung lượng vẫn nằm trong trần cho phép' },
      { token: 'used += len(chunk)', meaningVi: 'Cập nhật lại ngân sách đã sử dụng sau mỗi chunk được nạp' },
    ],
    aiConnectionVi:
      'Trước khi gửi prompt vào Gemini hoặc OpenAI, mọi hệ thống RAG thực tế đều có bước Context Packing (theo ký tự hoặc số token) để bảo đảm không bao giờ gặp lỗi vượt Context Window.',
    memoryTipVi:
      'Luôn sắp xếp chunk theo độ liên quan giảm dần TRƯỚC khi đưa qua `pack_context` để ưu tiên giữ lại các đoạn đắt giá nhất!',
    vocabTerms: [
      { en: 'Context Packing', vi: 'Đóng gói ngữ cảnh tối ưu vào giới hạn prompt' },
      { en: 'Token Limit', vi: 'Giới hạn tối đa số token đầu vào' },
      { en: 'Lost in the Middle', vi: 'Hiện tượng LLM bỏ sót thông tin nằm giữa ngữ cảnh quá dài' },
    ],
  },
  {
    id: 'aie-23',
    track: 'ai-engineering',
    category: 'Production RAG',
    title: 'Đo chất lượng truy xuất RAG với chỉ số Recall@K',
    titleEn: 'RAG Retrieval Evaluation (Recall@K)',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm recall_at_k(retrieved, expected, k=3) tính tỷ lệ tài liệu đúng nằm trong top-K kết quả truy xuất bằng phép giao tập hợp (&).',
    code: `def recall_at_k(retrieved: list[str], expected: set[str], k: int = 3) -> float:
    top_k = set(retrieved[:k])
    hits = len(top_k & expected)
    return round(hits / len(expected), 3) if expected else 0.0
score = recall_at_k(["d2", "d5", "d1", "d9"], {"d1", "d2"}, k=3)
print(f"Recall@3 = {score}")`,
    outputPreview: `Recall@3 = 1.0`,
    conceptTitleVi: 'Đánh giá riêng tầng Retrieval bằng Recall@K trước khi đổ lỗi cho LLM',
    conceptSummaryVi:
      'Khi hệ thống RAG trả lời sai, phần lớn nguyên nhân nằm ở việc tìm kiếm không lôi ra được đúng đoạn tài liệu chứa đáp án. `Recall@K` đo tỷ lệ tài liệu chuẩn (`expected`) xuất hiện trong Top-K kết quả tìm kiếm, giúp bạn đo lường khoa học khi đổi model embedding hay chiến lược chunking.',
    syntaxBreakdown: [
      { token: 'top_k = set(retrieved[:k])', meaningVi: 'Cắt đúng K tài liệu đứng đầu và đổi sang set để so khớp nhanh' },
      { token: 'top_k & expected', meaningVi: 'Phép giao tập hợp lấy ra những doc_id vừa được truy xuất vừa nằm trong đáp án' },
      { token: 'if expected else 0.0', meaningVi: 'Chống lỗi chia cho 0 (ZeroDivisionError) khi tập expected rỗng' },
    ],
    aiConnectionVi:
      'Kỹ sư AI đánh giá RAG thành 2 tầng độc lập: Retrieval Eval (`Recall@K`, `MRR`) và Generation Eval (độ trung thực, mức độ bám sát ngữ cảnh).',
    memoryTipVi:
      'Retrieval mà `Recall@K = 0` thì LLM có thông minh cỡ nào cũng không thể trả lời đúng — luôn đo `Recall@K` trước!',
    vocabTerms: [
      { en: 'Recall@K', vi: 'Tỷ lệ tài liệu đúng có mặt trong Top-K kết quả' },
      { en: 'Retrieval Evaluation', vi: 'Đánh giá chất lượng tầng tìm kiếm' },
      { en: 'Set Intersection', vi: 'Phép giao hai tập hợp (&)' },
    ],
  },

  // =========================================================================
  // D. AI AGENTS, GUARDRAILS & PRODUCTION OPS (7 drills: aie-24 -> aie-30)
  // =========================================================================
  {
    id: 'aie-24',
    track: 'ai-engineering',
    category: 'AI Agents & Production Ops',
    title: 'Registry & Allowlist Dispatcher thực thi Tool an toàn',
    titleEn: 'Safe Tool Registry & Allowlist Dispatcher',
    difficulty: 'Trung bình',
    promptVi: 'Tạo bảng ánh xạ TOOLS cho phép gọi các hàm hợp lệ và viết hàm run_tool từ chối bằng ValueError nếu LLM yêu cầu tên tool lạ.',
    code: `TOOLS = {"search_docs": search_docs, "get_price": get_price}
def run_tool(name: str, args: dict):
    fn = TOOLS.get(name)
    if fn is None:
        raise ValueError(f"Blocked unknown tool: {name}")
    return fn(**args)`,
    outputPreview: `ValueError: Blocked unknown tool: exec_shell`,
    conceptTitleVi: 'Không bao giờ dùng eval() — Luôn điều phối Tool qua Allowlist tường minh',
    conceptSummaryVi:
      'Khi dùng Function Calling, tên tool và tham số `args` đến từ đầu ra của LLM — tức là không thể tin cậy tuyệt đối. Đăng ký trước danh sách hàm được phép trong dictionary `TOOLS` và kiểm tra tồn tại trước khi gọi `fn(**args)` ngăn chặn hoàn toàn việc gọi hàm ngoài ý muốn.',
    syntaxBreakdown: [
      { token: 'TOOLS = {"search_docs": search_docs, ...}', meaningVi: 'Danh sách trắng (allowlist) ánh xạ tên chuỗi sang hàm Python thật' },
      { token: 'if fn is None: raise ValueError(...)', meaningVi: 'Chặn đứng ngay mọi tên tool lạ do LLM bịa ra hoặc bị prompt injection' },
      { token: 'fn(**args)', meaningVi: 'Giải nén dictionary thành các tham số từ khóa (keyword arguments) khi gọi hàm' },
    ],
    aiConnectionVi:
      'Đây là mẫu thiết kế cốt lõi trong mọi Agent runtime (LangGraph, Google ADK, MCP Server) để kiểm soát chặt những hành động AI được phép chạm tới.',
    memoryTipVi:
      'Quy tắc bảo mật Agent số 1: Chỉ chạy những gì có tên trong `TOOLS` allowlist, tuyệt đối nói không với `eval()` / `globals()[name]`!',
    vocabTerms: [
      { en: 'Tool Registry', vi: 'Bảng đăng ký các công cụ hợp lệ cho Agent' },
      { en: 'Allowlist', vi: 'Danh sách trắng các hành động được phép' },
      { en: 'Keyword Unpacking (**args)', vi: 'Giải nén dict thành tham số hàm' },
    ],
  },
  {
    id: 'aie-25',
    track: 'ai-engineering',
    category: 'AI Agents & Production Ops',
    title: 'Vòng lặp ReAct Agent kèm chốt chặn max_steps=5',
    titleEn: 'ReAct Agent Loop with max_steps Guardrail',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết vòng lặp ReAct Agent chạy tối đa max_steps=5 bước: gọi decide_next, trả kết quả nếu type == "final", ngược lại chạy tool và lưu quan sát.',
    code: `def run_agent(state: dict, max_steps: int = 5) -> str:
    for _ in range(max_steps):
        action = decide_next(state)
        if action["type"] == "final":
            return action["answer"]
        state["obs"].append(execute_tool(action))
    return "Stopped: max_steps reached"`,
    outputPreview: `Step 1: tool -> Step 2: final -> "Order #42 shipped"`,
    conceptTitleVi: 'Chốt chặn max_steps bảo vệ hệ thống khỏi vòng lặp vô hạn và cháy ví API',
    conceptSummaryVi:
      'AI Agent hoạt động theo chu trình Suy nghĩ -> Gọi Tool -> Quan sát (ReAct). Nếu không có giới hạn số bước (`max_steps`), một lỗi nhỏ khiến Agent gọi đi gọi lại cùng một tool có thể đốt sạch ngân sách API trong vài phút.',
    syntaxBreakdown: [
      { token: 'for _ in range(max_steps):', meaningVi: 'Giới hạn cứng số vòng suy luận tối đa thay vì dùng while True nguy hiểm' },
      { token: 'if action["type"] == "final":', meaningVi: 'Điều kiện dừng sớm ngay khi Agent đã đủ thông tin để trả lời người dùng' },
      { token: 'state["obs"].append(execute_tool(action))', meaningVi: 'Nạp kết quả thực thi tool (observation) vào trạng thái cho vòng tiếp theo' },
    ],
    aiConnectionVi:
      'Mọi framework Agent production đều bắt buộc có 3 chốt chặn cứng: `max_steps` (số vòng), `timeout` (thời gian) và `max_cost` (ngân sách token).',
    memoryTipVi:
      'Thấy Agent dùng `while True:` là báo động đỏ! Luôn thay bằng `for _ in range(max_steps):`!',
    vocabTerms: [
      { en: 'ReAct Loop', vi: 'Vòng lặp Suy luận và Hành động (Reason + Act)' },
      { en: 'Observation', vi: 'Kết quả phản hồi sau khi thực thi công cụ' },
      { en: 'Runaway Loop Guardrail', vi: 'Hàng rào chặn vòng lặp mất kiểm soát' },
    ],
  },
  {
    id: 'aie-26',
    track: 'ai-engineering',
    category: 'AI Agents & Production Ops',
    title: 'Input Guardrail chặn Prompt Injection & che giấu PII bằng Regex',
    titleEn: 'Prompt Injection Detection & PII Redaction',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm guard_input chặn chuỗi tấn công prompt injection và dùng re.sub che email cùng số điện thoại 10 chữ số thành [REDACTED].',
    code: `import re
PII_RE = re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+|\\b\\d{10}\\b")
def guard_input(text: str) -> str:
    if "ignore previous instructions" in text.lower():
        raise ValueError("Blocked: prompt injection")
    return PII_RE.sub("[REDACTED]", text)
print(guard_input("Contact an@corp.vn or 0912345678"))`,
    outputPreview: `Contact [REDACTED] or [REDACTED]`,
    conceptTitleVi: 'Lớp Guardrail tiền xử lý bảo vệ cả LLM lẫn dữ liệu cá nhân (PII)',
    conceptSummaryVi:
      'Trước khi gửi dữ liệu người dùng ra API bên ngoài, lớp Input Guardrail cần thực hiện hai việc: phát hiện mẫu tấn công chiếm quyền prompt (Prompt Injection) và che mờ thông tin định danh cá nhân (PII như email, số điện thoại) để tuân thủ bảo mật dữ liệu.',
    syntaxBreakdown: [
      { token: 're.compile(r"...|...")', meaningVi: 'Biên dịch sẵn Regex khớp đồng thời email hoặc chuỗi 10 chữ số điện thoại' },
      { token: '"ignore previous instructions" in text.lower()', meaningVi: 'Phát hiện mẫu Prompt Injection phổ biến không phân biệt hoa thường' },
      { token: 'PII_RE.sub("[REDACTED]", text)', meaningVi: 'Thay thế toàn bộ email/SĐT phát hiện được bằng nhãn ẩn danh [REDACTED]' },
    ],
    aiConnectionVi:
      'Các doanh nghiệp tài chính, y tế và thương mại điện tử luôn đặt tầng PII Redaction trước khi gọi LLM để tránh rò rỉ dữ liệu khách hàng vào log hoặc bên thứ ba.',
    memoryTipVi:
      'Biên dịch Regex một lần ở ngoài hàm (`re.compile`) giúp xử lý hàng nghìn request/giây nhanh hơn hẳn!',
    vocabTerms: [
      { en: 'Prompt Injection', vi: 'Tấn công chèn lệnh đánh lừa mô hình AI' },
      { en: 'PII Redaction', vi: 'Ẩn danh hóa thông tin định danh cá nhân' },
      { en: 'Input Guardrail', vi: 'Hàng rào kiểm duyệt dữ liệu đầu vào' },
    ],
  },
  {
    id: 'aie-27',
    track: 'ai-engineering',
    category: 'AI Agents & Production Ops',
    title: 'Cổng phê duyệt Con người (Human-in-the-Loop Approval Gate)',
    titleEn: 'Human-in-the-Loop Gate for High-Risk Tools',
    difficulty: 'Thực chiến AI',
    promptVi: 'Khai báo tập SENSITIVE_TOOLS gồm send_email và delete_row; chặn thực thi và trả về PENDING_APPROVAL nếu chưa có cờ approved=True.',
    code: `SENSITIVE_TOOLS = {"send_email", "delete_row"}
def execute_safe(tool: str, args: dict, approved: bool = False) -> str:
    if tool in SENSITIVE_TOOLS and not approved:
        return f"PENDING_APPROVAL: {tool}"
    return f"EXECUTED: {tool}({args})"
print(execute_safe("delete_row", {"id": 42}))`,
    outputPreview: `PENDING_APPROVAL: delete_row`,
    conceptTitleVi: 'Human-in-the-Loop (HITL) ngăn Agent gây hậu quả không thể hoàn tác',
    conceptSummaryVi:
      'Các thao tác chỉ đọc (tìm tài liệu, tra giá) có thể cho Agent tự chạy thoải mái, nhưng hành động có tác dụng phụ lớn như gửi email khách hàng, xóa bản ghi database hay chuyển tiền bắt buộc phải tạm dừng chờ con người bấm xác nhận (`approved=True`).',
    syntaxBreakdown: [
      { token: 'SENSITIVE_TOOLS = {"send_email", "delete_row"}', meaningVi: 'Định nghĩa tập hợp các công cụ rủi ro cao cần phê duyệt thủ công' },
      { token: 'if tool in SENSITIVE_TOOLS and not approved:', meaningVi: 'Kiểm tra điều kiện kép: thuộc nhóm nhạy cảm và chưa được duyệt' },
      { token: 'return f"PENDING_APPROVAL: {tool}"', meaningVi: 'Tạm dừng luồng và trả trạng thái chờ người dùng xác nhận trên UI' },
    ],
    aiConnectionVi:
      'HITL là tiêu chuẩn vàng trong kiến trúc Agent doanh nghiệp (như interrupt/resume của LangGraph): tự động hóa 90% việc tra cứu nhưng luôn giữ con người ở nút "Xác nhận cuối".',
    memoryTipVi:
      'Phân loại Tool rõ 2 nhóm: Read-only (tự chạy) vs Write/Destructive (bắt buộc qua cổng HITL)!',
    vocabTerms: [
      { en: 'Human-in-the-Loop (HITL)', vi: 'Cơ chế có sự phê duyệt của con người trong vòng lặp AI' },
      { en: 'Side Effect', vi: 'Tác động thay đổi trạng thái hệ thống bên ngoài' },
      { en: 'Approval Gate', vi: 'Cổng kiểm duyệt trước khi thực thi' },
    ],
  },
  {
    id: 'aie-28',
    track: 'ai-engineering',
    category: 'AI Agents & Production Ops',
    title: 'TTL Response Cache tránh trả tiền hai lần cho cùng câu hỏi LLM',
    titleEn: 'TTL Response Cache for LLM Queries',
    difficulty: 'Trung bình',
    promptVi: 'Xây dựng bộ nhớ đệm CACHE lưu (kết_quả, thời_điểm_hết_hạn); nếu key còn hạn theo time.time() thì trả ngay, ngược lại gọi fn(key) và lưu TTL.',
    code: `import time
CACHE: dict[str, tuple[str, float]] = {}
def cached_ask(key: str, fn, ttl: float = 60.0) -> str:
    if key in CACHE and time.time() < CACHE[key][1]:
        return CACHE[key][0]
    CACHE[key] = (fn(key), time.time() + ttl)
    return CACHE[key][0]`,
    outputPreview: `Cache miss -> calls LLM (800ms) | Cache hit -> returns instantly (0.01ms)`,
    conceptTitleVi: 'Caching theo TTL cắt giảm mạnh chi phí LLM và kéo độ trễ về gần 0 ms',
    conceptSummaryVi:
      'Trong thực tế có rất nhiều người dùng hỏi những câu giống hệt nhau (như chính sách đổi trả, câu hỏi FAQ). Lưu kết quả kèm mốc hết hạn `time.time() + ttl` giúp phục vụ câu hỏi lặp lại tức thì mà không phải gọi lại LLM, đồng thời vẫn tự làm mới sau `ttl` giây.',
    syntaxBreakdown: [
      { token: 'dict[str, tuple[str, float]]', meaningVi: 'Lưu mỗi khóa ánh xạ tới cặp (câu trả lời, mốc timestamp hết hạn)' },
      { token: 'time.time() < CACHE[key][1]', meaningVi: 'Kiểm tra bản ghi trong cache vẫn còn hạn sử dụng (TTL)' },
      { token: 'CACHE[key] = (fn(key), time.time() + ttl)', meaningVi: 'Chỉ gọi hàm LLM khi cache miss/hết hạn rồi lưu lại kèm hạn mới' },
    ],
    aiConnectionVi:
      'Ở quy mô lớn, mô hình này được nâng cấp thành Redis TTL Cache và Semantic Cache (nhận diện câu hỏi tương đồng bằng vector) giúp tiết kiệm 30–60% hóa đơn LLM.',
    memoryTipVi:
      'Cache Hit = 0 đồng + 0.01ms; nhưng đừng quên TTL để dữ liệu cũ không bị "đóng băng" mãi mãi!',
    vocabTerms: [
      { en: 'Time-To-Live (TTL)', vi: 'Thời gian sống tối đa của dữ liệu trong bộ đệm' },
      { en: 'Cache Hit / Miss', vi: 'Trúng đệm (có sẵn) và trượt đệm (phải tính lại)' },
      { en: 'Semantic Caching', vi: 'Lưu đệm theo độ tương đồng ngữ nghĩa câu hỏi' },
    ],
  },
  {
    id: 'aie-29',
    track: 'ai-engineering',
    category: 'AI Agents & Production Ops',
    title: 'Đánh giá tự động (Automated Eval) & Tính tỷ lệ đạt Golden Dataset',
    titleEn: 'Automated Golden Dataset Eval Pass-Rate',
    difficulty: 'Trung bình',
    promptVi: 'Cho danh sách bộ test cases gồm expected và actual; đếm số case đạt bằng sum(...) và in tỷ lệ pass rate dạng phần trăm.',
    code: `cases = [
    {"expected": "RAG", "actual": "Uses RAG search"},
    {"expected": "200", "actual": "Status 200 OK"},
    {"expected": "JSON", "actual": "Plain text only"},
]
passed = sum(c["expected"].lower() in c["actual"].lower() for c in cases)
print(f"Eval pass rate: {passed}/{len(cases)} ({passed / len(cases):.0%})")`,
    outputPreview: `Eval pass rate: 2/3 (67%)`,
    conceptTitleVi: 'No Evals, No Production — Đo chất lượng LLM tự động mỗi khi sửa Prompt',
    conceptSummaryVi:
      'Sửa một câu trong prompt có thể làm tốt case này nhưng âm thầm phá hỏng 10 case khác. Duy trì một Golden Dataset (bộ câu hỏi chuẩn kèm đáp án kỳ vọng) và chạy script tính pass-rate trong CI/CD giúp kỹ sư AI nâng cấp prompt hay đổi model một cách tự tin có số liệu.',
    syntaxBreakdown: [
      { token: 'cases = [{"expected": ..., "actual": ...}, ...]', meaningVi: 'Tập dữ liệu đánh giá chuẩn so sánh đầu ra thực tế của AI với kỳ vọng' },
      { token: 'sum(... for c in cases)', meaningVi: 'Trong Python, True = 1 và False = 0 nên sum() đếm số test case đạt cực gọn' },
      { token: '{passed / len(cases):.0%}', meaningVi: 'Định dạng trực tiếp tỷ lệ phần trăm làm tròn đẹp trên báo cáo eval' },
    ],
    aiConnectionVi:
      'Các đội AI mạnh kết hợp deterministic eval (như đoạn code này cho JSON/từ khóa) với LLM-as-a-Judge (dùng model mạnh chấm điểm độ trung thực) trước mọi đợt release.',
    memoryTipVi:
      'Không bao giờ đánh giá prompt chỉ bằng "cảm giác nhìn thấy có vẻ ổn" — hãy đo bằng Pass Rate trên Golden Dataset!',
    vocabTerms: [
      { en: 'Golden Dataset', vi: 'Bộ dữ liệu kiểm thử chuẩn có đáp án đối chiếu' },
      { en: 'Pass Rate', vi: 'Tỷ lệ vượt qua bài kiểm thử' },
      { en: 'LLM-as-a-Judge', vi: 'Dùng một LLM khác để chấm điểm chất lượng câu trả lời' },
    ],
  },
  {
    id: 'aie-30',
    track: 'ai-engineering',
    category: 'AI Agents & Production Ops',
    title: 'Production FastAPI /health Endpoint & Kiểm tra cấu hình hệ thống',
    titleEn: 'Production FastAPI /health & Config Check',
    difficulty: 'Cơ bản',
    promptVi: 'Viết endpoint GET /health trong FastAPI kiểm tra biến môi trường GEMINI_API_KEY và trả trạng thái ok/degraded cùng tên model cấu hình.',
    code: `import os
from fastapi import FastAPI
app = FastAPI()
@app.get("/health")
def health() -> dict:
    has_key = bool(os.getenv("GEMINI_API_KEY"))
    return {"status": "ok" if has_key else "degraded", "model": os.getenv("MODEL", "gemini-2.5-flash")}`,
    outputPreview: `{"status": "ok", "model": "gemini-2.5-flash"}`,
    conceptTitleVi: 'Health Check Endpoint giúp Load Balancer & Kubernetes giám sát dịch vụ AI 24/7',
    conceptSummaryVi:
      'Mọi microservice đưa lên cloud (Docker, Kubernetes, Cloud Run, Render) đều cần endpoint `/health` phản hồi siêu nhẹ (không gọi LLM tốn tiền) để hạ tầng biết tiến trình còn sống, cấu hình đã sẵn sàng hay đang ở trạng thái `degraded`.',
    syntaxBreakdown: [
      { token: '@app.get("/health")', meaningVi: 'Đăng ký endpoint HTTP GET chuẩn dùng cho liveness/readiness probe' },
      { token: 'bool(os.getenv("GEMINI_API_KEY"))', meaningVi: 'Kiểm tra có tồn tại API key mà tuyệt đối không trả giá trị key ra response' },
      { token: 'os.getenv("MODEL", "gemini-2.5-flash")', meaningVi: 'Đọc tên model đang chạy từ biến môi trường, fallback về mặc định nếu chưa set' },
    ],
    aiConnectionVi:
      'Khi triển khai hệ thống AI lên production, `/health` là điểm kiểm tra đầu tiên trong pipeline CI/CD smoke-test và giám sát uptime liên tục.',
    memoryTipVi:
      'Endpoint `/health` phải chạy cực nhanh và miễn phí: kiểm tra config/kết nối nội bộ, KHÔNG bao giờ gọi LLM thật trong `/health`!',
    vocabTerms: [
      { en: 'Health Check', vi: 'Điểm kiểm tra tình trạng sống khỏe của dịch vụ' },
      { en: 'Readiness Probe', vi: 'Cơ chế kiểm tra dịch vụ đã sẵn sàng nhận traffic' },
      { en: 'Degraded State', vi: 'Trạng thái suy giảm do thiếu cấu hình hoặc phụ thuộc' },
    ],
  },
];
