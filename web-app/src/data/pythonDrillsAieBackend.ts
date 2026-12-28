import type { CodeTypingDrill } from './pythonCodeDrillsData';

export const PYTHON_DRILLS_AIE_BACKEND: Omit<CodeTypingDrill, 'order'>[] = [
  // =========================================================================
  // 1. PYDANTIC VALIDATION (aie-31 -> aie-34)
  // =========================================================================
  {
    id: 'aie-31',
    track: 'ai-engineering',
    category: 'Pydantic Validation',
    title: 'Làm sạch prompt với Pydantic v2 @field_validator',
    titleEn: 'Pydantic v2 @field_validator Prompt Sanitization',
    difficulty: 'Trung bình',
    promptVi: 'Tạo schema ChatInput dùng @field_validator("prompt") để loại khoảng trắng thừa và từ chối prompt rỗng hoặc dài quá 2000 ký tự.',
    code: `from pydantic import BaseModel, field_validator
class ChatInput(BaseModel):
    prompt: str
    @field_validator("prompt")
    def clean_prompt(cls, v: str) -> str:
        if not v.strip() or len(v) > 2000: raise ValueError("Invalid prompt")
        return v.strip()`,
    outputPreview: `ChatInput(prompt='Explain RAG')`,
    conceptTitleVi: 'Custom Validation với @field_validator trong Pydantic v2',
    conceptSummaryVi:
      'Ngoài các ràng buộc có sẵn như `min_length`, Pydantic v2 cung cấp `@field_validator` để bạn tự viết logic chuẩn hóa (strip khoảng trắng, lọc ký tự rác) và kiểm tra nghiệp vụ ngay khi dữ liệu đi vào hệ thống.',
    syntaxBreakdown: [
      { token: '@field_validator("prompt")', meaningVi: 'Đăng ký hàm kiểm tra và chuẩn hóa riêng cho trường prompt' },
      { token: 'v.strip()', meaningVi: 'Xóa khoảng trắng và ký tự xuống dòng thừa ở hai đầu chuỗi' },
      { token: 'raise ValueError("Invalid prompt")', meaningVi: 'Pydantic bắt ValueError và tự động chuyển thành HTTP 422 trong FastAPI' },
    ],
    aiConnectionVi:
      'Chặn sớm prompt toàn dấu cách hoặc quá dài giúp tiết kiệm token, tránh tràn context window và bảo vệ endpoint LLM khỏi spam.',
    memoryTipVi:
      'Trong Pydantic v2 luôn dùng `@field_validator` (thay cho `@validator` cũ ở v1) và ném `ValueError` khi dữ liệu không hợp lệ.',
    vocabTerms: [
      { en: 'Input Sanitization', vi: 'Làm sạch dữ liệu đầu vào' },
      { en: 'Field Validator', vi: 'Hàm kiểm định cấp trường' },
      { en: 'Context Window', vi: 'Cửa sổ ngữ cảnh của mô hình' },
    ],
  },
  {
    id: 'aie-32',
    track: 'ai-engineering',
    category: 'Pydantic Validation',
    title: 'Schema lồng nhau (Nested Pydantic Models) cho RAG Citation',
    titleEn: 'Nested Pydantic Schema for Citations & Answers',
    difficulty: 'Trung bình',
    promptVi: 'Định nghĩa model Citation (doc_id, score) lồng bên trong model Answer (text và danh sách citations mặc định rỗng).',
    code: `from pydantic import BaseModel
class Citation(BaseModel):
    doc_id: str
    score: float
class Answer(BaseModel):
    text: str
    citations: list[Citation] = []`,
    outputPreview: `Answer(text='RAG uses retrieval.', citations=[Citation(doc_id='doc-1', score=0.92)])`,
    conceptTitleVi: 'Nested Schema giúp chuẩn hóa JSON có cấu trúc đa tầng',
    conceptSummaryVi:
      'Pydantic cho phép dùng một `BaseModel` làm kiểu dữ liệu bên trong `BaseModel` khác. Khi parse JSON, Pydantic tự động kiểm tra đệ quy toàn bộ các cấp lồng nhau và chuyển dict con thành đối tượng typed hoàn chỉnh.',
    syntaxBreakdown: [
      { token: 'class Citation(BaseModel):', meaningVi: 'Model con mô tả nguồn trích dẫn kèm điểm tương đồng' },
      { token: 'list[Citation] = []', meaningVi: 'Danh sách các đối tượng Citation; Pydantic tự tạo bản sao list mới cho mỗi instance' },
    ],
    aiConnectionVi:
      'Hệ thống RAG production luôn trả về câu trả lời kèm danh sách trích dẫn có cấu trúc (doc_id, score) để frontend highlight nguồn và giảm ảo giác.',
    memoryTipVi:
      'Pydantic xử lý an toàn `= []` trên field (tự copy mỗi instance), không bị lỗi shared mutable default như class Python thuần.',
    vocabTerms: [
      { en: 'Nested Schema', vi: 'Lược đồ lồng nhau' },
      { en: 'Citation', vi: 'Nguồn trích dẫn' },
      { en: 'Structured Output', vi: 'Đầu ra có cấu trúc' },
    ],
  },
  {
    id: 'aie-33',
    track: 'ai-engineering',
    category: 'Pydantic Validation',
    title: 'Giới hạn giá trị bằng Literal & xuất JSON với model_dump_json()',
    titleEn: 'Pydantic Literal Enum & model_dump_json()',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng Literal["flash", "pro"] để giới hạn trường tier trong ModelConfig, khởi tạo với "pro" và in chuỗi JSON bằng model_dump_json().',
    code: `from typing import Literal
from pydantic import BaseModel
class ModelConfig(BaseModel):
    tier: Literal["flash", "pro"] = "flash"
cfg = ModelConfig(tier="pro")
print(cfg.model_dump_json())`,
    outputPreview: `{"tier":"pro"}`,
    conceptTitleVi: 'Chặn sai tên model bằng Literal & Serialize tốc độ cao bằng Rust',
    conceptSummaryVi:
      '`Literal["flash", "pro"]` ép trường chỉ chấp nhận đúng các hằng số cho phép, ngăn lỗi gõ nhầm chuỗi. `model_dump_json()` của Pydantic v2 chạy lõi Rust giúp chuyển object sang chuỗi JSON nhanh vượt trội so với `json.dumps()`.',
    syntaxBreakdown: [
      { token: 'Literal["flash", "pro"]', meaningVi: 'Chỉ cho phép một trong hai giá trị chuỗi chính xác là "flash" hoặc "pro"' },
      { token: '= "flash"', meaningVi: 'Đặt giá trị mặc định là tier tiết kiệm chi phí khi client không truyền' },
      { token: 'cfg.model_dump_json()', meaningVi: 'Serialize trực tiếp model Pydantic v2 ra chuỗi JSON chuẩn' },
    ],
    aiConnectionVi:
      'Rất hữu ích cho Model Routing (chọn giữa Gemini Flash nhanh-rẻ và Gemini Pro suy luận sâu) hoặc ép LLM chỉ trả về nhãn phân loại cố định.',
    memoryTipVi:
      'Muốn dict Python dùng `model_dump()`, muốn chuỗi JSON sẵn sàng gửi qua mạng/Redis dùng `model_dump_json()`.',
    vocabTerms: [
      { en: 'Literal Type', vi: 'Kiểu giá trị hằng cố định' },
      { en: 'Model Routing', vi: 'Điều hướng chọn mô hình' },
      { en: 'JSON Serialization', vi: 'Tuần tự hóa sang JSON' },
    ],
  },
  {
    id: 'aie-34',
    track: 'ai-engineering',
    category: 'Pydantic Validation',
    title: 'Quản lý cấu hình ứng dụng bằng pydantic-settings',
    titleEn: 'Typed Env Config with pydantic_settings.BaseSettings',
    difficulty: 'Trung bình',
    promptVi: 'Tạo lớp Settings kế thừa BaseSettings đọc tự động GEMINI_API_KEY, model_name và timeout_sec từ biến môi trường.',
    code: `from pydantic_settings import BaseSettings
class Settings(BaseSettings):
    gemini_api_key: str
    model_name: str = "gemini-2.5-flash"
    timeout_sec: float = 15.0
settings = Settings()`,
    outputPreview: `Settings(gemini_api_key='AIza...', model_name='gemini-2.5-flash', timeout_sec=15.0)`,
    conceptTitleVi: 'BaseSettings — Nạp & Ép kiểu biến môi trường tập trung',
    conceptSummaryVi:
      'Thay vì gọi `os.getenv()` rải rác khắp codebase và tự ép kiểu `float()`, `BaseSettings` tự động ánh xạ tên trường sang biến môi trường (không phân biệt hoa thường), ép kiểu chính xác và báo lỗi ngay nếu thiếu biến bắt buộc.',
    syntaxBreakdown: [
      { token: 'class Settings(BaseSettings):', meaningVi: 'Tự động đọc giá trị từ environment variables và file .env' },
      { token: 'gemini_api_key: str', meaningVi: 'Biến bắt buộc; nếu thiếu GEMINI_API_KEY sẽ báo ValidationError ngay lúc khởi động' },
      { token: 'timeout_sec: float = 15.0', meaningVi: 'Tự ép chuỗi env (ví dụ "20.5") thành float hoặc dùng mặc định 15.0' },
    ],
    aiConnectionVi:
      'Mọi microservice AI chuẩn production đều gom API key, tên model, timeout, URL Vector DB vào một đối tượng `Settings` duy nhất.',
    memoryTipVi:
      'Tên field viết `snake_case` thường (`gemini_api_key`), `BaseSettings` tự khớp với env `GEMINI_API_KEY` viết HOA.',
    vocabTerms: [
      { en: 'Configuration Management', vi: 'Quản lý cấu hình' },
      { en: 'Type Coercion', vi: 'Ép kiểu tự động' },
      { en: 'Twelve-Factor App', vi: 'Chuẩn kiến trúc ứng dụng 12 yếu tố' },
    ],
  },

  // =========================================================================
  // 2. FASTAPI & BACKEND PRODUCTION (aie-35 -> aie-40)
  // =========================================================================
  {
    id: 'aie-35',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Trả mã lỗi 429 & 503 chuẩn REST với HTTPException',
    titleEn: 'FastAPI HTTPException for 429 & 503 Status Codes',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm handle_llm_error kiểm tra status: nếu 429 ném HTTPException(429), nếu >= 500 ném HTTPException(503).',
    code: `from fastapi import HTTPException
def handle_llm_error(status: int) -> None:
    if status == 429:
        raise HTTPException(status_code=429, detail="Rate limit exceeded")
    if status >= 500:
        raise HTTPException(status_code=503, detail="LLM provider unavailable")`,
    outputPreview: `HTTP 429 {"detail": "Rate limit exceeded"} / HTTP 503 {"detail": "LLM provider unavailable"}`,
    conceptTitleVi: 'Ánh xạ lỗi thượng nguồn sang HTTP Status Code rõ nghĩa',
    conceptSummaryVi:
      'Không nên để lỗi từ nhà cung cấp LLM biến thành 500 Internal Server Error mù mờ. Dùng `HTTPException` để trả đúng 429 (quá tải quota) hoặc 503 (dịch vụ tạm gián đoạn) giúp frontend hiển thị thông báo thân thiện và kích hoạt cơ chế retry đúng cách.',
    syntaxBreakdown: [
      { token: 'raise HTTPException(status_code=429, ...)', meaningVi: 'Ngắt xử lý route ngay và trả response lỗi 429 Too Many Requests' },
      { token: 'status_code=503', meaningVi: 'Báo Service Unavailable khi nhà cung cấp AI phía sau gặp sự cố 5xx' },
      { token: 'detail="..."', meaningVi: 'Thông điệp an toàn cho client, không làm lộ stack trace nội bộ' },
    ],
    aiConnectionVi:
      'API của Gemini/OpenAI thường trả 429 khi chạm RPM/TPM limit và 500/503 khi quá tải; gateway AI cần dịch lỗi này sạch sẽ cho client.',
    memoryTipVi:
      '429 = gọi quá nhanh (Rate Limit); 503 = dịch vụ bên kia tạm nghỉ (Service Unavailable).',
    vocabTerms: [
      { en: 'Rate Limit', vi: 'Giới hạn tần suất gọi' },
      { en: 'Upstream Provider', vi: 'Nhà cung cấp dịch vụ thượng nguồn' },
      { en: 'Status Code', vi: 'Mã trạng thái HTTP' },
    ],
  },
  {
    id: 'aie-36',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Xác thực API Key qua Header bằng FastAPI Depends',
    titleEn: 'API-Key Auth via Header & FastAPI Depends',
    difficulty: 'Trung bình',
    promptVi: 'Viết dependency verify_key đọc header X-API-Key, trả 401 nếu sai, rồi tiêm vào endpoint ask bằng Depends(verify_key).',
    code: `from fastapi import Depends, Header, HTTPException
def verify_key(x_api_key: str = Header(...)) -> str:
    if x_api_key != "secret-ai-key":
        raise HTTPException(status_code=401, detail="Invalid API key")
    return x_api_key
async def ask(key: str = Depends(verify_key)) -> dict:
    return {"authorized": True, "key_prefix": key[:6]}`,
    outputPreview: `{'authorized': True, 'key_prefix': 'secret'}`,
    conceptTitleVi: 'Dependency Injection (Depends) để tái sử dụng lớp bảo mật',
    conceptSummaryVi:
      'Hệ thống `Depends()` của FastAPI cho phép tách logic xác thực ra hàm riêng và gắn vào bất kỳ endpoint nào. Tham số `x_api_key` tự động ánh xạ từ HTTP Header `X-API-Key` (FastAPI tự chuyển dấu gạch dưới thành dấu gạch ngang).',
    syntaxBreakdown: [
      { token: 'Header(...)', meaningVi: 'Đánh dấu HTTP header bắt buộc (dấu ... nghĩa là required, thiếu sẽ trả 422)' },
      { token: 'status_code=401', meaningVi: 'Trả mã Unauthorized khi API key không hợp lệ' },
      { token: 'Depends(verify_key)', meaningVi: 'FastAPI chạy verify_key trước rồi truyền kết quả vào tham số key của endpoint' },
    ],
    aiConnectionVi:
      'Mọi AI Gateway đều cần lớp xác thực API Key để tính phí token theo từng khách hàng (tenant) và ngăn người lạ đốt quota LLM.',
    memoryTipVi:
      'Python viết `x_api_key` (gạch dưới), HTTP gửi `X-API-Key` (gạch ngang) — FastAPI tự nối hai bên giúp bạn.',
    vocabTerms: [
      { en: 'Dependency Injection', vi: 'Tiêm phụ thuộc' },
      { en: 'Authentication', vi: 'Xác thực danh tính' },
      { en: 'Request Header', vi: 'Tiêu đề yêu cầu HTTP' },
    ],
  },
  {
    id: 'aie-37',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Quản lý vòng đời httpx.AsyncClient bằng FastAPI lifespan',
    titleEn: 'FastAPI Lifespan Context Manager for Shared HTTP Client',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết async context manager lifespan khởi tạo 1 httpx.AsyncClient(timeout=15.0) dùng chung vào app.state.http và tự đóng khi tắt server.',
    code: `from contextlib import asynccontextmanager
import httpx
@asynccontextmanager
async def lifespan(app):
    async with httpx.AsyncClient(timeout=15.0) as client:
        app.state.http = client
        yield`,
    outputPreview: `Shared httpx.AsyncClient opened at startup and closed cleanly at shutdown`,
    conceptTitleVi: 'Connection Pooling với lifespan thay cho startup/shutdown cũ',
    conceptSummaryVi:
      'Tạo mới `httpx.AsyncClient` trong mỗi request sẽ phải bắt tay TLS lại từ đầu, làm tăng độ trễ hàng trăm mili-giây. Dùng `lifespan` giúp mở duy nhất một connection pool lúc khởi động, gắn vào `app.state`, và tự đóng gọn gàng sau `yield` khi server tắt.',
    syntaxBreakdown: [
      { token: '@asynccontextmanager', meaningVi: 'Biến async generator có yield thành trình quản lý ngữ cảnh bất đồng bộ' },
      { token: 'app.state.http = client', meaningVi: 'Lưu client dùng chung trên app.state để mọi route truy cập' },
      { token: 'yield', meaningVi: 'Điểm ranh giới: code trước yield chạy khi boot, thoát khối async with chạy khi shutdown' },
    ],
    aiConnectionVi:
      'Dùng chung connection pool cho LLM API, Vector DB và Embedding service giúp giảm độ trễ TTFB và tránh cạn kiệt file descriptor dưới tải cao.',
    memoryTipVi:
      'Trước `yield` = Khởi động (Startup). Sau `yield` = Dọn dẹp (Shutdown).',
    vocabTerms: [
      { en: 'Lifespan Event', vi: 'Sự kiện vòng đời ứng dụng' },
      { en: 'Connection Pooling', vi: 'Tái sử dụng nhóm kết nối' },
      { en: 'Graceful Shutdown', vi: 'Tắt máy chủ an toàn không rơi kết nối' },
    ],
  },
  {
    id: 'aie-38',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Ghi log token không chặn phản hồi với BackgroundTasks',
    titleEn: 'FastAPI BackgroundTasks for Non-Blocking LLM Telemetry',
    difficulty: 'Trung bình',
    promptVi: 'Dùng bg.add_task(log_usage, user_id, 420) trong endpoint chat để ghi nhận số token sau khi đã trả kết quả cho người dùng.',
    code: `from fastapi import BackgroundTasks
def log_usage(user_id: str, tokens: int) -> None:
    print(f"[USAGE] user={user_id} tokens={tokens}")
async def chat_endpoint(user_id: str, bg: BackgroundTasks) -> dict:
    bg.add_task(log_usage, user_id, 420)
    return {"reply": "Done"}`,
    outputPreview: `Response: {'reply': 'Done'} -> Background: [USAGE] user=u1 tokens=420`,
    conceptTitleVi: 'Tách tác vụ phụ khỏi đường phản hồi chính bằng BackgroundTasks',
    conceptSummaryVi:
      'Khi người dùng chờ câu trả lời AI, họ không cần phải đợi server ghi log token vào database hay gửi trace lên Langfuse. `BackgroundTasks` cho phép FastAPI gửi response về client ngay rồi mới thực thi tác vụ phụ ở hậu trường.',
    syntaxBreakdown: [
      { token: 'bg: BackgroundTasks', meaningVi: 'FastAPI tự động cấp đối tượng quản lý hàng đợi tác vụ nền cho request' },
      { token: 'bg.add_task(log_usage, user_id, 420)', meaningVi: 'Đăng ký hàm và các đối số sẽ chạy sau khi response được gửi đi' },
    ],
    aiConnectionVi:
      'Ứng dụng AI dùng `BackgroundTasks` để lưu lịch sử hội thoại, ghi nhận chi phí token, gửi dữ liệu đánh giá (evals) mà không làm tăng độ trễ người dùng cảm nhận.',
    memoryTipVi:
      'Truyền tên hàm `log_usage` KHÔNG có dấu ngoặc `()` vào `add_task`, tham số truyền nối tiếp phía sau.',
    vocabTerms: [
      { en: 'Background Task', vi: 'Tác vụ chạy nền' },
      { en: 'Non-Blocking', vi: 'Không chặn luồng phản hồi' },
      { en: 'Telemetry', vi: 'Thu thập chỉ số vận hành' },
    ],
  },
  {
    id: 'aie-39',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Cấu hình CORSMiddleware cho ứng dụng Web AI',
    titleEn: 'FastAPI CORSMiddleware Configuration',
    difficulty: 'Cơ bản',
    promptVi: 'Gắn CORSMiddleware vào FastAPI app chỉ cho phép origin https://app.example.com với các phương thức GET, POST.',
    code: `from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
app.add_middleware(
    CORSMiddleware, allow_origins=["https://app.example.com"],
    allow_methods=["GET", "POST"], allow_headers=["*"],
)`,
    outputPreview: `Access-Control-Allow-Origin: https://app.example.com`,
    conceptTitleVi: 'Kiểm soát quyền truy cập chéo tên miền (CORS) an toàn',
    conceptSummaryVi:
      'Trình duyệt chặn frontend gọi API ở domain/port khác nếu backend không trả về header CORS hợp lệ. Trên môi trường production, luôn khai báo danh sách `allow_origins` cụ thể thay vì mở toang `["*"]` để tránh bị web lạ gọi ké API.',
    syntaxBreakdown: [
      { token: 'app.add_middleware(CORSMiddleware, ...)', meaningVi: 'Đăng ký lớp trung gian tự động xử lý preflight OPTIONS và gắn header CORS' },
      { token: 'allow_origins=[...]', meaningVi: 'Danh sách tên miền frontend được phép gọi API (không có dấu / ở cuối)' },
      { token: 'allow_methods=["GET", "POST"]', meaningVi: 'Chỉ mở đúng các HTTP method mà ứng dụng AI cần dùng' },
    ],
    aiConnectionVi:
      'Khi tách React/Next.js frontend chạy ở Vercel và FastAPI AI backend chạy ở Cloud Run, cấu hình CORS chuẩn là bước bắt buộc để streaming/chat hoạt động.',
    memoryTipVi:
      'Origin trong CORS không có dấu gạch chéo cuối (`https://app.example.com`, KHÔNG phải `https://app.example.com/`).',
    vocabTerms: [
      { en: 'CORS (Cross-Origin Resource Sharing)', vi: 'Chia sẻ tài nguyên khác nguồn gốc' },
      { en: 'Middleware', vi: 'Phần mềm trung gian xử lý request/response' },
      { en: 'Preflight Request', vi: 'Yêu cầu kiểm tra OPTIONS trước khi gọi thật' },
    ],
  },
  {
    id: 'aie-40',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Kiểm tra định dạng & dung lượng file PDF với UploadFile',
    titleEn: 'FastAPI UploadFile PDF Type & Size Validation',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm async validate_pdf nhận UploadFile, chặn nếu content_type khác application/pdf (415) hoặc dung lượng vượt 5MB (413).',
    code: `from fastapi import HTTPException, UploadFile
async def validate_pdf(file: UploadFile, max_bytes: int = 5_000_000) -> bytes:
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=415, detail="PDF required")
    data = await file.read()
    if len(data) > max_bytes: raise HTTPException(status_code=413, detail="Too large")
    return data`,
    outputPreview: `Returns PDF bytes or raises 415 Unsupported Media Type / 413 Payload Too Large`,
    conceptTitleVi: 'Bảo vệ pipeline nạp tài liệu RAG khỏi file sai loại & quá khổ',
    conceptSummaryVi:
      'Endpoint upload tài liệu rất dễ bị tràn RAM hoặc lỗi parser nếu người dùng gửi file ảnh, video hay PDF nặng hàng trăm MB. Kiểm tra `content_type` và giới hạn kích thước byte giúp từ chối sớm với mã HTTP 415 và 413 chuẩn mực.',
    syntaxBreakdown: [
      { token: 'file.content_type != "application/pdf"', meaningVi: 'Kiểm tra MIME type của tệp tải lên có đúng PDF hay không' },
      { token: 'await file.read()', meaningVi: 'Đọc toàn bộ nội dung tệp bất đồng bộ thành đối tượng bytes' },
      { token: '5_000_000', meaningVi: 'Dấu gạch dưới trong số Python giúp đọc nhanh 5 triệu byte (~5MB)' },
    ],
    aiConnectionVi:
      'Là cổng kiểm soát đầu tiên trong mọi hệ thống RAG "Chat with PDF" trước khi chuyển file sang bộ tách văn bản và tạo embedding.',
    memoryTipVi:
      'Nhớ cặp mã lỗi upload: 415 = sai định dạng (Unsupported Media Type), 413 = quá nặng (Payload Too Large).',
    vocabTerms: [
      { en: 'MIME Type', vi: 'Định danh kiểu nội dung tệp' },
      { en: 'Document Ingestion', vi: 'Quy trình nạp tài liệu vào hệ thống' },
      { en: 'Payload Limit', vi: 'Giới hạn dung lượng dữ liệu gửi lên' },
    ],
  },

  // =========================================================================
  // 3. ASYNC & CONCURRENCY (aie-41 -> aie-43, aie-50, aie-59)
  // =========================================================================
  {
    id: 'aie-41',
    track: 'ai-engineering',
    category: 'Async & Concurrency',
    title: 'Giới hạn số luồng gọi LLM đồng thời với asyncio.Semaphore',
    titleEn: 'Concurrency Throttling with asyncio.Semaphore',
    difficulty: 'Trung bình',
    promptVi: 'Tạo asyncio.Semaphore(5) và dùng async with sem bên trong call_llm để tối đa chỉ 5 request chạy song song cùng lúc.',
    code: `import asyncio
sem = asyncio.Semaphore(5)
async def call_llm(prompt: str) -> str:
    async with sem:
        await asyncio.sleep(0.1)
        return f"Done: {prompt}"`,
    outputPreview: `Done: Summarize doc 1 (max 5 concurrent calls)`,
    conceptTitleVi: 'Kiểm soát độ song song (Bounded Concurrency) tránh lỗi 429',
    conceptSummaryVi:
      'Nếu bạn dùng `asyncio.gather()` bắn 200 prompt cùng lúc vào LLM API, gần như chắc chắn sẽ dính lỗi 429 Rate Limit. `asyncio.Semaphore(5)` đóng vai trò cổng soát vé: tại mỗi thời điểm chỉ tối đa 5 coroutine được phép vào vùng gọi API, các coroutine còn lại tự xếp hàng chờ.',
    syntaxBreakdown: [
      { token: 'asyncio.Semaphore(5)', meaningVi: 'Khởi tạo bộ đếm cho phép tối đa 5 tác vụ đi qua đồng thời' },
      { token: 'async with sem:', meaningVi: 'Tự động lấy 1 suất khi vào và trả lại suất khi ra (kể cả khi xảy ra lỗi)' },
    ],
    aiConnectionVi:
      'Cực kỳ quan trọng khi chạy batch evaluation, tạo embedding cho hàng nghìn chunk hoặc gọi LLM phân loại dữ liệu hàng loạt.',
    memoryTipVi:
      'Nghĩ về `Semaphore(5)` như bãi đỗ xe chỉ có 5 chỗ: xe thứ 6 phải đợi 1 xe ra mới được vào.',
    vocabTerms: [
      { en: 'Semaphore', vi: 'Đèn hiệu giới hạn truy cập đồng thời' },
      { en: 'Bounded Concurrency', vi: 'Song song có giới hạn ngưỡng' },
      { en: 'Throttling', vi: 'Điều tiết lưu lượng' },
    ],
  },
  {
    id: 'aie-42',
    track: 'ai-engineering',
    category: 'Async & Concurrency',
    title: 'Đặt trần thời gian chờ với asyncio.wait_for & TimeoutError',
    titleEn: 'Async Timeout Handling with asyncio.wait_for',
    difficulty: 'Trung bình',
    promptVi: 'Bọc coroutine trong asyncio.wait_for(coro, timeout=10.0) và bắt asyncio.TimeoutError để trả thông báo fallback gọn gàng.',
    code: `import asyncio
async def safe_generate(coro, timeout: float = 10.0) -> str:
    try:
        return await asyncio.wait_for(coro, timeout=timeout)
    except asyncio.TimeoutError:
        return "Request timed out, please retry."`,
    outputPreview: `Request timed out, please retry.`,
    conceptTitleVi: 'Chống treo hệ thống (Hanging Requests) bằng Hard Timeout',
    conceptSummaryVi:
      'Các lời gọi LLM đôi khi bị treo vô thời hạn do mạng hoặc phía provider quá tải. `asyncio.wait_for()` sẽ tự động hủy coroutine nếu quá số giây quy định và ném `asyncio.TimeoutError` để bạn chuyển sang model dự phòng hoặc báo người dùng thử lại.',
    syntaxBreakdown: [
      { token: 'asyncio.wait_for(coro, timeout=timeout)', meaningVi: 'Chờ tối đa timeout giây; quá hạn sẽ tự cancel task và báo lỗi' },
      { token: 'except asyncio.TimeoutError:', meaningVi: 'Bắt đúng lỗi quá thời gian để trả thông điệp fallback an toàn' },
    ],
    aiConnectionVi:
      'Trong hệ thống AI Agent đa bước (tool calling, web search, rerank), mọi bước đều phải có timeout để 1 tool chậm không kéo sập toàn bộ phiên chat.',
    memoryTipVi:
      'Trong Python 3.11+, `asyncio.TimeoutError` là alias của `TimeoutError` chuẩn, nên bắt `asyncio.TimeoutError` luôn tương thích tốt.',
    vocabTerms: [
      { en: 'Timeout', vi: 'Giới hạn thời gian chờ' },
      { en: 'Fallback Response', vi: 'Phản hồi dự phòng khi lỗi' },
      { en: 'Task Cancellation', vi: 'Hủy tác vụ bất đồng bộ' },
    ],
  },
  {
    id: 'aie-43',
    track: 'ai-engineering',
    category: 'Async & Concurrency',
    title: 'Worker bất đồng bộ với asyncio.Queue cho tác vụ lập chỉ mục',
    titleEn: 'Async Producer/Consumer Worker with asyncio.Queue',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm index_worker nhận asyncio.Queue[str], liên tục lấy tài liệu bằng await queue.get(), xử lý rồi gọi queue.task_done().',
    code: `import asyncio
async def index_worker(queue: asyncio.Queue[str]) -> None:
    while True:
        doc = await queue.get()
        print(f"Indexed: {doc}")
        queue.task_done()`,
    outputPreview: `Indexed: handbook.pdf`,
    conceptTitleVi: 'Mô hình Producer-Consumer tách luồng nhận và luồng xử lý',
    conceptSummaryVi:
      '`asyncio.Queue` cho phép các producer đẩy công việc vào hàng đợi ngay lập tức trong khi một nhóm cố định các worker âm thầm rút việc ra xử lý. Gọi `queue.task_done()` là bắt buộc để `await queue.join()` biết toàn bộ hàng đợi đã hoàn tất.',
    syntaxBreakdown: [
      { token: 'asyncio.Queue[str]', meaningVi: 'Hàng đợi FIFO bất đồng bộ chứa các chuỗi tên/nội dung tài liệu' },
      { token: 'await queue.get()', meaningVi: 'Tạm nghỉ không tốn CPU khi hàng đợi rỗng, tự thức dậy ngay khi có phần tử mới' },
      { token: 'queue.task_done()', meaningVi: 'Báo hiệu mục vừa lấy ra đã xử lý xong để đồng bộ với queue.join()' },
    ],
    aiConnectionVi:
      'Dùng rộng rãi cho pipeline nền tách chunk, tạo embedding và đẩy vector vào Qdrant/pgvector mà không làm nghẽn API phục vụ người dùng.',
    memoryTipVi:
      'Cứ mỗi một lần `queue.get()` bắt buộc phải đi kèm đúng một lần `queue.task_done()` (thường đặt trong `finally`).',
    vocabTerms: [
      { en: 'Producer-Consumer', vi: 'Mô hình sản xuất - tiêu thụ' },
      { en: 'Async Queue', vi: 'Hàng đợi bất đồng bộ' },
      { en: 'Document Indexing', vi: 'Lập chỉ mục tài liệu' },
    ],
  },

  // =========================================================================
  // 4. HTTP & RESILIENCE (aie-44 -> aie-45, aie-51)
  // =========================================================================
  {
    id: 'aie-44',
    track: 'ai-engineering',
    category: 'HTTP & Resilience',
    title: 'Gọi API bất đồng bộ bằng httpx.AsyncClient & Bearer Token',
    titleEn: 'httpx.AsyncClient POST with Bearer Auth & Timeout',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng httpx.AsyncClient(timeout=15.0) gửi POST JSON kèm header Authorization Bearer, gọi raise_for_status() và trả về res.json().',
    code: `import httpx
async def post_prompt(url: str, token: str, prompt: str) -> dict:
    headers = {"Authorization": f"Bearer {token}"}
    async with httpx.AsyncClient(timeout=15.0) as client:
        res = await client.post(url, json={"prompt": prompt}, headers=headers)
        res.raise_for_status()
        return res.json()`,
    outputPreview: `{'id': 'resp_01', 'text': 'Hello from LLM API'}`,
    conceptTitleVi: 'Giao tiếp HTTP bất đồng bộ chuẩn công nghiệp với httpx',
    conceptSummaryVi:
      'Khác với thư viện `requests` (chạy đồng bộ, làm đứng cả event loop FastAPI), `httpx.AsyncClient` hỗ trợ `async/await` tự nhiên, HTTP/2 và timeout rõ ràng. Luôn gọi `res.raise_for_status()` để phát hiện lỗi 4xx/5xx ngay lập tức thay vì parse nhầm JSON lỗi.',
    syntaxBreakdown: [
      { token: '{"Authorization": f"Bearer {token}"}', meaningVi: 'Header chuẩn Bearer Token dùng bởi hầu hết API AI và cloud' },
      { token: 'httpx.AsyncClient(timeout=15.0)', meaningVi: 'Client bất đồng bộ có đặt giới hạn 15 giây cho kết nối/đọc dữ liệu' },
      { token: 'res.raise_for_status()', meaningVi: 'Tự động ném HTTPStatusError nếu mã phản hồi là 4xx hoặc 5xx' },
    ],
    aiConnectionVi:
      'Dùng khi tích hợp các dịch vụ AI chưa có SDK riêng, gọi reranker (Cohere/Jina), Vector DB REST API hoặc webhook trong backend async.',
    memoryTipVi:
      'Trong hàm `async def` tuyệt đối dùng `httpx.AsyncClient`, KHÔNG dùng `requests.post()` kẻo làm nghẽn toàn bộ server!',
    vocabTerms: [
      { en: 'Bearer Token', vi: 'Mã xác thực mang theo trong header' },
      { en: 'Event Loop', vi: 'Vòng lặp sự kiện bất đồng bộ' },
      { en: 'HTTP Client', vi: 'Trình khách gửi yêu cầu HTTP' },
    ],
  },
  {
    id: 'aie-45',
    track: 'ai-engineering',
    category: 'HTTP & Resilience',
    title: 'Mẫu Circuit Breaker ngắt mạch sau 3 lỗi liên tiếp',
    titleEn: 'Simple Circuit Breaker Pattern for LLM Providers',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết lớp CircuitBreaker đếm số lần lỗi liên tiếp (failures); khi đạt ngưỡng limit=3 thì is_open() trả về True để ngắt gọi provider đang sập.',
    code: `class CircuitBreaker:
    def __init__(self, limit: int = 3) -> None:
        self.failures, self.limit = 0, limit
    def record_failure(self) -> None:
        self.failures += 1
    def is_open(self) -> bool:
        return self.failures >= self.limit`,
    outputPreview: `cb.is_open() -> False, False, True (after 3 failures)`,
    conceptTitleVi: 'Circuit Breaker — Ngắt cầu dao tự động để tránh sụp đổ dây chuyền',
    conceptSummaryVi:
      'Khi một LLM provider đang sập, việc tiếp tục gửi hàng nghìn request chờ timeout sẽ làm cạn kiệt tài nguyên backend của chính bạn. Circuit Breaker đếm lỗi liên tiếp và "mở cầu dao" (open) khi vượt ngưỡng để trả lỗi nhanh hoặc chuyển ngay sang provider dự phòng.',
    syntaxBreakdown: [
      { token: 'self.failures, self.limit = 0, limit', meaningVi: 'Khởi tạo bộ đếm lỗi bằng 0 và ngưỡng ngắt mạch mặc định 3 lần' },
      { token: 'record_failure(self)', meaningVi: 'Tăng bộ đếm mỗi khi lời gọi provider thất bại hoặc timeout' },
      { token: 'return self.failures >= self.limit', meaningVi: 'Mạch mở (True) báo hiệu tạm ngưng gọi provider chính để bảo vệ hệ thống' },
    ],
    aiConnectionVi:
      'Các AI Gateway production kết hợp Circuit Breaker với Multi-Provider Failover (ví dụ tự chuyển từ model chính sang model dự phòng khi gặp 3 lỗi 503 liên tiếp).',
    memoryTipVi:
      'Nhớ ngược nghĩa điện học: Mạch MỞ (`is_open() == True`) = cầu dao ngắt, KHÔNG cho dòng request đi qua.',
    vocabTerms: [
      { en: 'Circuit Breaker', vi: 'Bộ ngắt mạch bảo vệ hệ thống' },
      { en: 'Failover', vi: 'Chuyển đổi dự phòng khi lỗi' },
      { en: 'Cascading Failure', vi: 'Lỗi lan truyền dây chuyền' },
    ],
  },

  // =========================================================================
  // 5. OBSERVABILITY, API DESIGN & STREAMING (aie-46 -> aie-56)
  // =========================================================================
  {
    id: 'aie-46',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Middleware gắn Request-ID ngắn bằng uuid4 cho mọi yêu cầu',
    titleEn: 'Request-ID Middleware with uuid.uuid4().hex[:8]',
    difficulty: 'Trung bình',
    promptVi: 'Viết middleware add_request_id sinh mã uuid.uuid4().hex[:8], lưu vào request.state.request_id và trả kèm header X-Request-ID.',
    code: `import uuid
async def add_request_id(request, call_next):
    req_id = uuid.uuid4().hex[:8]
    request.state.request_id = req_id
    response = await call_next(request)
    response.headers["X-Request-ID"] = req_id
    return response`,
    outputPreview: `Header: X-Request-ID: a3f9c210`,
    conceptTitleVi: 'Truy vết Request đầu-cuối (End-to-End Correlation ID)',
    conceptSummaryVi:
      'Khi hàng trăm người dùng cùng chat song song, log server sẽ đan xen hỗn loạn. Gắn một `request_id` duy nhất ngay từ middleware vào cả `request.state` lẫn `response.headers` giúp bạn lọc chính xác toàn bộ log của một lượt hỏi-đáp chỉ trong vài giây.',
    syntaxBreakdown: [
      { token: 'uuid.uuid4().hex[:8]', meaningVi: 'Sinh chuỗi hex ngẫu nhiên 8 ký tự gọn gàng, dễ đọc trên log' },
      { token: 'request.state.request_id = req_id', meaningVi: 'Gắn ID vào trạng thái request để các route và hàm log bên dưới cùng dùng' },
      { token: 'response.headers["X-Request-ID"] = req_id', meaningVi: 'Trả ID về client để người dùng gửi kèm khi báo lỗi' },
    ],
    aiConnectionVi:
      'Liên kết mượt mà log backend FastAPI với trace của LLM (prompt, retrieval chunks, latency, token usage) khi debug câu trả lời sai.',
    memoryTipVi:
      '`uuid4().hex` đã bỏ sẵn dấu gạch ngang `-`, lấy `[:8]` là đủ ngắn gọn để đọc bằng mắt thường.',
    vocabTerms: [
      { en: 'Correlation ID', vi: 'Mã định danh truy vết xuyên suốt' },
      { en: 'Observability', vi: 'Khả năng quan sát hệ thống' },
      { en: 'Request State', vi: 'Trạng thái gắn theo từng yêu cầu' },
    ],
  },
  {
    id: 'aie-47',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Chuẩn hóa cấu trúc phản hồi lỗi (Structured Error Envelope)',
    titleEn: 'Structured API Error Envelope Helper',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm error_envelope nhận code, message, request_id và trả về dict chuẩn gồm 3 khóa error_code, message, request_id.',
    code: `def error_envelope(code: str, message: str, request_id: str) -> dict:
    return {
        "error_code": code,
        "message": message,
        "request_id": request_id,
    }`,
    outputPreview: `{'error_code': 'LLM_TIMEOUT', 'message': 'Model timed out', 'request_id': 'a3f9c210'}`,
    conceptTitleVi: 'Hợp đồng lỗi đồng nhất giữa Backend và Frontend',
    conceptSummaryVi:
      'Thay vì mỗi endpoint trả lỗi theo một kiểu chuỗi khác nhau, bọc lỗi trong một "phong bì" (envelope) cố định gồm `error_code` (cho code máy đọc), `message` (cho người đọc) và `request_id` (để hỗ trợ kỹ thuật tra cứu log) giúp frontend xử lý lỗi cực kỳ sạch sẽ.',
    syntaxBreakdown: [
      { token: '"error_code": code', meaningVi: 'Mã lỗi ổn định dạng hằng số (VD: RATE_LIMITED, CONTEXT_TOO_LONG) để UI rẽ nhánh' },
      { token: '"message": message', meaningVi: 'Mô tả dễ hiểu, an toàn, không chứa thông tin nhạy cảm' },
      { token: '"request_id": request_id', meaningVi: 'Mã đối chiếu giúp kỹ sư tìm đúng log của lỗi này trên server' },
    ],
    aiConnectionVi:
      'Giúp giao diện AI Chat phân biệt rõ lỗi hết quota, lỗi bị guardrail chặn nội dung hay lỗi mất kết nối để hiện nút bấm phù hợp.',
    memoryTipVi:
      'Bộ 3 vàng của mọi JSON lỗi production: `error_code` (cho code), `message` (cho user), `request_id` (cho dev).',
    vocabTerms: [
      { en: 'Error Envelope', vi: 'Cấu trúc bọc thông tin lỗi chuẩn' },
      { en: 'API Contract', vi: 'Hợp đồng giao tiếp API' },
      { en: 'Machine-Readable Code', vi: 'Mã lỗi cho phần mềm đọc tự động' },
    ],
  },
  {
    id: 'aie-48',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Hàm phân trang (Pagination) tính offset & cắt lát dữ liệu',
    titleEn: 'Offset-Based Pagination Helper',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm paginate(items, page=1, limit=10) tính offset = (page - 1) * limit, cắt lát items và trả về dict chứa page, total, items.',
    code: `def paginate(items: list, page: int = 1, limit: int = 10) -> dict:
    offset = (page - 1) * limit
    batch = items[offset : offset + limit]
    return {"page": page, "total": len(items), "items": batch}`,
    outputPreview: `{'page': 2, 'total': 25, 'items': ['item11', ..., 'item20']}`,
    conceptTitleVi: 'Công thức phân trang Offset/Limit chuẩn cho API danh sách',
    conceptSummaryVi:
      'Không bao giờ trả toàn bộ hàng nghìn bản ghi lịch sử chat hay tài liệu trong một lần gọi API. Tính `offset = (page - 1) * limit` và cắt lát `items[offset : offset + limit]` kèm tổng số `total` giúp frontend vẽ thanh chuyển trang dễ dàng.',
    syntaxBreakdown: [
      { token: 'offset = (page - 1) * limit', meaningVi: 'Chuyển số trang bắt đầu từ 1 sang chỉ mục mảng bắt đầu từ 0' },
      { token: 'items[offset : offset + limit]', meaningVi: 'Cắt đúng tối đa limit phần tử; Python slicing an toàn không lỗi khi vượt cuối mảng' },
      { token: '"total": len(items)', meaningVi: 'Trả tổng số mục để frontend tính tổng số trang' },
    ],
    aiConnectionVi:
      'Dùng trong các endpoint liệt kê lịch sử hội thoại, danh sách tài liệu đã nạp vào Knowledge Base, hoặc bảng kết quả đánh giá (Eval Runs).',
    memoryTipVi:
      'Trang 1 có `offset = 0`, trang 2 có `offset = limit` — luôn nhớ `(page - 1) * limit`!',
    vocabTerms: [
      { en: 'Pagination', vi: 'Phân trang dữ liệu' },
      { en: 'Offset', vi: 'Độ lệch vị trí bắt đầu' },
      { en: 'List Slicing', vi: 'Cắt lát danh sách' },
    ],
  },
  {
    id: 'aie-49',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'StreamingResponse định dạng SSE an toàn lỗi (data: {...}\\n\\n)',
    titleEn: 'Error-Safe SSE Formatter with FastAPI StreamingResponse',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết async generator sse_gen xuất từng chunk dạng data: JSON\\n\\n, bắt Exception để đẩy sự kiện error, rồi bọc trong StreamingResponse.',
    code: `import json
from fastapi.responses import StreamingResponse
async def sse_gen(chunks):
    try:
        for c in chunks: yield f"data: {json.dumps({'delta': c})}\\n\\n"
    except Exception as e: yield f"data: {json.dumps({'error': str(e)})}\\n\\n"
resp = StreamingResponse(sse_gen(["Hi", "!"]), media_type="text/event-stream")`,
    outputPreview: `data: {"delta": "Hi"}\n\ndata: {"delta": "!"}\n\n`,
    conceptTitleVi: 'Server-Sent Events (SSE) chống sập stream giữa chừng',
    conceptSummaryVi:
      'Khi `StreamingResponse` đã bắt đầu gửi HTTP 200 cho client, bạn không thể đổi sang HTTP 500 nữa nếu LLM lỗi giữa chừng. Bọc vòng lặp trong `try/except` và yield một frame JSON `{"error": ...}` đúng chuẩn SSE (`data: ...\\n\\n`) giúp frontend nhận biết lỗi mượt mà.',
    syntaxBreakdown: [
      { token: 'f"data: {json.dumps(...)}\\n\\n"', meaningVi: 'Định dạng bắt buộc của giao thức SSE: tiền tố data: và kết thúc bằng 2 dấu xuống dòng' },
      { token: 'except Exception as e: yield ...', meaningVi: 'Gửi sự kiện lỗi có cấu trúc trong stream thay vì ngắt kết nối đột ngột' },
      { token: 'media_type="text/event-stream"', meaningVi: 'Báo trình duyệt và proxy (Nginx/Cloudflare) đây là luồng SSE cần đẩy ngay' },
    ],
    aiConnectionVi:
      'Đây là kỹ thuật cốt lõi tạo hiệu ứng chữ hiện dần từng token (giống ChatGPT/Gemini) trên mọi ứng dụng AI web hiện đại.',
    memoryTipVi:
      'Chuẩn SSE chỉ cần nhớ 3 chi tiết: `data: ` ở đầu, `\\n\\n` ở cuối, và `text/event-stream` ở media_type.',
    vocabTerms: [
      { en: 'SSE (Server-Sent Events)', vi: 'Sự kiện đẩy một chiều từ máy chủ' },
      { en: 'Token Streaming', vi: 'Phát trực tiếp từng token đầu ra' },
      { en: 'Event Stream', vi: 'Luồng sự kiện liên tục' },
    ],
  },
  {
    id: 'aie-50',
    track: 'ai-engineering',
    category: 'Async & Concurrency',
    title: 'Async Generator chia lô (Batching) theo kích thước N',
    titleEn: 'Async Generator Batching Helper of Size N',
    difficulty: 'Trung bình',
    promptVi: 'Viết async generator batch_stream(items, size) có kiểu trả về AsyncIterator[list[str]] để yield từng lô tối đa size phần tử.',
    code: `from collections.abc import AsyncIterator
async def batch_stream(items: list[str], size: int) -> AsyncIterator[list[str]]:
    for i in range(0, len(items), size):
        yield items[i : i + size]`,
    outputPreview: `['c1', 'c2'] -> ['c3', 'c4'] -> ['c5']`,
    conceptTitleVi: 'Chia lô (Batching) để tối ưu Embedding API & bộ nhớ',
    conceptSummaryVi:
      'Gửi từng đoạn văn bản đơn lẻ để tạo embedding vừa chậm vừa tốn overhead mạng, còn gửi cả 10.000 đoạn một lúc lại vượt giới hạn API. Async generator dùng `range(0, len(items), size)` giúp nhả ra từng lô vừa vặn (ví dụ 32 hoặc 64 chunk) để xử lý tuần tự với `async for`.',
    syntaxBreakdown: [
      { token: 'AsyncIterator[list[str]]', meaningVi: 'Chú thích kiểu chuẩn cho hàm async generator yield ra từng list chuỗi' },
      { token: 'range(0, len(items), size)', meaningVi: 'Nhảy bước đều theo kích thước lô size (0, size, 2*size, ...)' },
      { token: 'yield items[i : i + size]', meaningVi: 'Trả từng lô nhỏ mà không cần tạo danh sách lồng nhau chiếm RAM' },
    ],
    aiConnectionVi:
      'Dùng trực tiếp khi gọi `embed_content` theo lô hoặc upsert từng batch vector vào Pinecone/Qdrant/Milvus.',
    memoryTipVi:
      'Tham số thứ 3 của `range(start, stop, step)` là bước nhảy — cực kỳ tiện để chia batch trong 2 dòng code.',
    vocabTerms: [
      { en: 'Async Generator', vi: 'Trình sinh dữ liệu bất đồng bộ' },
      { en: 'Batch Processing', vi: 'Xử lý theo lô' },
      { en: 'Memory Footprint', vi: 'Lượng bộ nhớ tiêu thụ' },
    ],
  },
  {
    id: 'aie-51',
    track: 'ai-engineering',
    category: 'HTTP & Resilience',
    title: 'Bộ giới hạn tốc độ cửa sổ trượt (Sliding-Window Rate Limiter)',
    titleEn: 'In-Memory Sliding-Window Rate Limiter',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm allow_request(hits, limit=5, window=60.0) dùng time.monotonic() lọc bỏ các dấu thời gian cũ hơn window giây rồi kiểm tra ngưỡng limit.',
    code: `import time
def allow_request(hits: list[float], limit: int = 5, window: float = 60.0) -> bool:
    now = time.monotonic()
    hits[:] = [t for t in hits if now - t < window]
    if len(hits) >= limit: return False
    hits.append(now)
    return True`,
    outputPreview: `True (1..5), False (6th call within 60s)`,
    conceptTitleVi: 'Sliding Window Rate Limiting bảo vệ chi phí LLM theo người dùng',
    conceptSummaryVi:
      'Thuật toán cửa sổ trượt lưu mốc thời gian các request gần nhất trong `window` giây. Trước mỗi request mới, hệ thống xóa các mốc đã hết hạn; nếu số mốc còn lại chưa chạm `limit` thì ghi nhận và cho phép đi qua.',
    syntaxBreakdown: [
      { token: 'time.monotonic()', meaningVi: 'Đồng hồ đơn điệu luôn tăng, không bị nhảy ngược khi hệ điều hành chỉnh giờ NTP' },
      { token: 'hits[:] = [...]', meaningVi: 'Cập nhật danh sách tại chỗ (in-place) để giữ nguyên tham chiếu list của caller' },
      { token: 'if len(hits) >= limit: return False', meaningVi: 'Từ chối ngay khi người dùng đã dùng hết số lượt trong cửa sổ thời gian' },
    ],
    aiConnectionVi:
      'Ngăn một người dùng hoặc bot gọi liên tục làm cạn ngân sách API Gemini; khi mở rộng nhiều server sẽ chuyển cấu trúc tương tự sang Redis ZSET.',
    memoryTipVi:
      'Đo khoảng thời gian trôi qua luôn dùng `time.monotonic()`, KHÔNG dùng `time.time()` vì đồng hồ hệ thống có thể bị chỉnh lùi.',
    vocabTerms: [
      { en: 'Sliding Window', vi: 'Cửa sổ trượt thời gian' },
      { en: 'Monotonic Clock', vi: 'Đồng hồ đơn điệu' },
      { en: 'Rate Limiter', vi: 'Bộ giới hạn tần suất' },
    ],
  },
  {
    id: 'aie-52',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Cache cấu hình hoặc Tokenizer nặng 1 lần với @lru_cache',
    titleEn: 'Singleton Caching with functools.lru_cache',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng decorator @lru_cache(maxsize=1) cho hàm get_config() để chỉ khởi tạo cấu hình/tài nguyên nặng đúng 1 lần duy nhất.',
    code: `from functools import lru_cache
@lru_cache(maxsize=1)
def get_config() -> dict:
    print("Loading config once...")
    return {"model": "gemini-2.5-flash", "max_tokens": 1024}
cfg = get_config()`,
    outputPreview: `Loading config once...\n{'model': 'gemini-2.5-flash', 'max_tokens': 1024}`,
    conceptTitleVi: 'Pattern Singleton siêu gọn cho FastAPI Depends với @lru_cache',
    conceptSummaryVi:
      'Tài liệu chính thức của FastAPI khuyên dùng `@lru_cache(maxsize=1)` để cache đối tượng `Settings`, bộ tokenizer (`tiktoken`) hoặc mô hình nhẹ. Lần gọi đầu tiên chạy thân hàm; tất cả các lần sau trả ngay kết quả từ bộ nhớ đệm trong nano-giây.',
    syntaxBreakdown: [
      { token: '@lru_cache(maxsize=1)', meaningVi: 'Bộ đệm Least Recently Used giữ lại 1 kết quả duy nhất (Singleton pattern)' },
      { token: 'def get_config() -> dict:', meaningVi: 'Hàm nhà máy (factory) có thể truyền thẳng vào Depends(get_config) trong FastAPI' },
    ],
    aiConnectionVi:
      'Tránh việc đọc lại file `.env` hoặc nạp lại bảng từ vựng tokenizer hàng trăm lần mỗi giây khi phục vụ traffic AI thực tế.',
    memoryTipVi:
      'Khi viết unit test muốn xóa cache của hàm, chỉ cần gọi `get_config.cache_clear()`.',
    vocabTerms: [
      { en: 'Memoization', vi: 'Ghi nhớ kết quả hàm để tái sử dụng' },
      { en: 'Singleton Pattern', vi: 'Mẫu thiết kế chỉ tồn tại 1 thực thể' },
      { en: 'Cold Start', vi: 'Độ trễ lần khởi chạy đầu tiên' },
    ],
  },
  {
    id: 'aie-53',
    track: 'ai-engineering',
    category: 'Pydantic Validation',
    title: 'Khóa bất biến cấu hình LLM với @dataclass(frozen=True)',
    titleEn: 'Immutable LLM Config Snapshot with @dataclass(frozen=True)',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo dataclass bất biến LLMConfig(frozen=True) chứa model, temperature=0.2, max_tokens=512 và khởi tạo snapshot cho gemini-2.5-flash.',
    code: `from dataclasses import dataclass
@dataclass(frozen=True)
class LLMConfig:
    model: str
    temperature: float = 0.2
    max_tokens: int = 512
cfg = LLMConfig(model="gemini-2.5-flash")`,
    outputPreview: `LLMConfig(model='gemini-2.5-flash', temperature=0.2, max_tokens=512)`,
    conceptTitleVi: 'Immutability chống lỗi sửa nhầm cấu hình ở môi trường bất đồng bộ',
    conceptSummaryVi:
      '`@dataclass(frozen=True)` tạo ra một đối tượng chỉ-đọc (read-only): mọi cố gắng gán đè `cfg.temperature = 0.9` sẽ lập tức ném `FrozenInstanceError`. Ngoài ra, đối tượng bất biến còn có thể hash được để làm key trong `dict` hoặc `@lru_cache`.',
    syntaxBreakdown: [
      { token: '@dataclass(frozen=True)', meaningVi: 'Tự sinh __init__, __repr__, __eq__, __hash__ và khóa không cho sửa thuộc tính' },
      { token: 'temperature: float = 0.2', meaningVi: 'Khai báo trường có kiểu rõ ràng kèm giá trị mặc định an toàn' },
    ],
    aiConnectionVi:
      'Rất phù hợp để lưu "ảnh chụp cấu hình" (config snapshot) cho từng lượt thí nghiệm AI/Eval, đảm bảo cấu hình không bị biến đổi giữa các coroutine.',
    memoryTipVi:
      'Nhớ `frozen=True` = "đóng băng" object: không sửa được, nhưng lại dùng làm key cho `dict`/`set` và cache được!',
    vocabTerms: [
      { en: 'Immutable Object', vi: 'Đối tượng bất biến không thể sửa đổi' },
      { en: 'Config Snapshot', vi: 'Bản chụp cấu hình cố định' },
      { en: 'Hashable', vi: 'Có thể băm để làm khóa từ điển' },
    ],
  },
  {
    id: 'aie-54',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Đọc file an toàn & kiểm tra phần mở rộng bằng pathlib.Path',
    titleEn: 'Safe Document Loading & Extension Check with pathlib.Path',
    difficulty: 'Trung bình',
    promptVi: 'Dùng Path(filepath).resolve() kiểm tra path.suffix.lower() có thuộc tập ALLOWED (txt, md, pdf) trước khi đọc văn bản UTF-8.',
    code: `from pathlib import Path
ALLOWED = {".txt", ".md", ".pdf"}
def load_doc_text(filepath: str) -> str:
    path = Path(filepath).resolve()
    if path.suffix.lower() not in ALLOWED:
        raise ValueError(f"Unsupported file type: {path.suffix}")
    return path.read_text(encoding="utf-8")`,
    outputPreview: `Loaded UTF-8 document text or ValueError for unsupported extension`,
    conceptTitleVi: 'Xử lý đường dẫn đa nền tảng & chuẩn hóa với pathlib.Path',
    conceptSummaryVi:
      '`pathlib.Path` hiện đại hơn hẳn `os.path`, chạy nhất quán trên cả Windows và Linux. Dùng `.resolve()` chuẩn hóa đường dẫn tuyệt đối (giúp kiểm tra path traversal) và `.suffix.lower()` để so khớp phần mở rộng không phân biệt hoa thường (`.MD`, `.Txt`).',
    syntaxBreakdown: [
      { token: 'Path(filepath).resolve()', meaningVi: 'Chuẩn hóa đường dẫn tuyệt đối và giải quyết các ký tự .. hoặc symlink' },
      { token: 'path.suffix.lower()', meaningVi: 'Lấy phần đuôi tệp (gồm dấu chấm, VD: ".md") và chuyển về chữ thường' },
      { token: 'path.read_text(encoding="utf-8")', meaningVi: 'Đọc toàn bộ tệp văn bản với mã hóa UTF-8 tường minh (tránh lỗi tiếng Việt trên Windows)' },
    ],
    aiConnectionVi:
      'Mọi bộ nạp tài liệu cục bộ (Knowledge Base Loader) cần xác thực đuôi tệp và ép `encoding="utf-8"` để không lỗi font tiếng Việt trước khi chunking.',
    memoryTipVi:
      'Trên Windows luôn truyền tường minh `encoding="utf-8"` vào `read_text()` kẻo mặc định dùng `cp1252` gây lỗi tiếng Việt.',
    vocabTerms: [
      { en: 'Path Normalization', vi: 'Chuẩn hóa đường dẫn tệp' },
      { en: 'Allowlist', vi: 'Danh sách trắng được phép' },
      { en: 'UTF-8 Encoding', vi: 'Bảng mã ký tự UTF-8' },
    ],
  },
  {
    id: 'aie-55',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Thiết lập logging chuẩn production với mốc thời gian ISO',
    titleEn: 'Production Logging Setup with ISO Timestamps',
    difficulty: 'Cơ bản',
    promptVi: 'Cấu hình logging.basicConfig mức INFO với định dạng gồm thời gian ISO (%Y-%m-%dT%H:%M:%S), level, tên logger và tạo logger "ai_api".',
    code: `import logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    datefmt="%Y-%m-%dT%H:%M:%S",
)
logger = logging.getLogger("ai_api")`,
    outputPreview: `2026-05-10T09:15:00 | INFO | ai_api | Server started`,
    conceptTitleVi: 'Thay print() bằng module logging có cấp độ và mốc thời gian chuẩn',
    conceptSummaryVi:
      '`print()` không có timestamp, không phân cấp mức độ (INFO/WARNING/ERROR) và không lọc được trên hệ thống tập trung. Cấu hình `logging` với timestamp ISO-8601 giúp các công cụ như Datadog, Cloud Logging hay Loki phân tích và đặt cảnh báo chính xác.',
    syntaxBreakdown: [
      { token: 'level=logging.INFO', meaningVi: 'Chỉ ghi nhận từ mức INFO trở lên (bỏ qua DEBUG chi tiết trên production)' },
      { token: 'datefmt="%Y-%m-%dT%H:%M:%S"', meaningVi: 'Định dạng thời gian chuẩn ISO-8601 dễ sắp xếp và tìm kiếm' },
      { token: 'logging.getLogger("ai_api")', meaningVi: 'Tạo logger có tên riêng giúp phân biệt log của service bạn với log thư viện ngoài' },
    ],
    aiConnectionVi:
      'Giúp theo dõi độ trễ từng bước (retrieve, rerank, generate), cảnh báo khi fallback model kích hoạt và điều tra sự cố production.',
    memoryTipVi:
      'Nguyên tắc vàng production: dùng `logger.info()` / `logger.error()`, nói KHÔNG với `print()` rải rác trong code.',
    vocabTerms: [
      { en: 'Structured Logging', vi: 'Ghi nhật ký có cấu trúc' },
      { en: 'Log Level', vi: 'Cấp độ nghiêm trọng của log' },
      { en: 'ISO-8601 Timestamp', vi: 'Dấu thời gian chuẩn quốc tế ISO' },
    ],
  },
  {
    id: 'aie-56',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Hàm bật/tắt tính năng bằng biến môi trường (Feature Flag)',
    titleEn: 'Environment Variable Feature-Flag Helper',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm is_enabled(flag) đọc os.getenv(flag, "false").lower() == "true" rồi kiểm tra cờ ENABLE_RERANK.',
    code: `import os
def is_enabled(flag: str) -> bool:
    return os.getenv(flag, "false").lower() == "true"
use_rerank = is_enabled("ENABLE_RERANK")
print(f"Rerank enabled: {use_rerank}")`,
    outputPreview: `Rerank enabled: False`,
    conceptTitleVi: 'Bật/tắt nhánh AI linh hoạt không cần deploy lại code',
    conceptSummaryVi:
      'Biến môi trường luôn là kiểu chuỗi (`str`), nên `bool("false")` trong Python lại trả về `True` — một cái bẫy kinh điển! So sánh `.lower() == "true"` giúp chuyển đổi an toàn chuỗi sang boolean cho các công tắc tính năng (feature flags).',
    syntaxBreakdown: [
      { token: 'os.getenv(flag, "false")', meaningVi: 'Đọc giá trị cờ, mặc định là "false" (tắt an toàn) nếu chưa khai báo' },
      { token: '.lower() == "true"', meaningVi: 'Chấp nhận cả "true", "TRUE", "True" và tránh bẫy bool("false") == True' },
    ],
    aiConnectionVi:
      'Cực kỳ hữu ích để bật/tắt nhanh bước Reranker, Web Search hay Guardrail nâng cao khi cần giảm chi phí hoặc xử lý sự cố khẩn cấp.',
    memoryTipVi:
      'Cẩn thận bẫy Python: `bool("false")` là `True` vì chuỗi không rỗng! Luôn so sánh `.lower() == "true"`.',
    vocabTerms: [
      { en: 'Feature Flag', vi: 'Cờ bật/tắt tính năng động' },
      { en: 'Safe Default', vi: 'Giá trị mặc định an toàn' },
      { en: 'Kill Switch', vi: 'Công tắc ngắt nhanh khi gặp sự cố' },
    ],
  },

  // =========================================================================
  // 6. TESTING AI API & PARTIAL RESILIENCE (aie-57 -> aie-60)
  // =========================================================================
  {
    id: 'aie-57',
    track: 'ai-engineering',
    category: 'Testing AI API',
    title: 'Kiểm thử endpoint /health bằng FastAPI TestClient & pytest',
    titleEn: 'Testing FastAPI /health Endpoint with TestClient',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm test_health_endpoint dùng TestClient(app) gọi GET /health và khẳng định mã trạng thái trả về là 200.',
    code: `from fastapi.testclient import TestClient
from main import app
def test_health_endpoint():
    client = TestClient(app)
    res = client.get("/health")
    assert res.status_code == 200`,
    outputPreview: `1 passed in 0.12s`,
    conceptTitleVi: 'Kiểm thử API trực tiếp trong bộ nhớ không cần bật server thật',
    conceptSummaryVi:
      '`TestClient` (xây trên `httpx`) cho phép chạy các request HTTP giả lập trực tiếp vào ứng dụng FastAPI ngay trong tiến trình `pytest` mà không cần mở cổng mạng hay khởi chạy `uvicorn`, giúp bộ test chạy nhanh và ổn định trên CI/CD.',
    syntaxBreakdown: [
      { token: 'TestClient(app)', meaningVi: 'Khởi tạo trình khách kiểm thử gắn trực tiếp vào đối tượng FastAPI app' },
      { token: 'client.get("/health")', meaningVi: 'Gửi yêu cầu GET tới endpoint kiểm tra sức khỏe dịch vụ' },
      { token: 'assert res.status_code == 200', meaningVi: 'Khẳng định server trả HTTP 200 OK; sai sẽ làm pytest báo FAIL' },
    ],
    aiConnectionVi:
      'Là bài test khói (smoke test) bắt buộc trong pipeline CI để đảm bảo code mới không làm hỏng khả năng khởi động của AI backend.',
    memoryTipVi:
      'Hàm test trong `pytest` bắt buộc bắt đầu bằng tiền tố `test_` để trình chạy tự động nhận diện.',
    vocabTerms: [
      { en: 'Smoke Test', vi: 'Kiểm thử khói xác minh hệ thống chạy được' },
      { en: 'Test Client', vi: 'Trình khách giả lập để kiểm thử API' },
      { en: 'Assertion', vi: 'Câu lệnh khẳng định điều kiện đúng' },
    ],
  },
  {
    id: 'aie-58',
    track: 'ai-engineering',
    category: 'Testing AI API',
    title: 'Giả lập lời gọi LLM bất đồng bộ với unittest.mock.AsyncMock',
    titleEn: 'Mocking Async LLM Calls with AsyncMock & pytest',
    difficulty: 'Trung bình',
    promptVi: 'Viết bài test async với @pytest.mark.asyncio dùng AsyncMock(return_value="RAG answer") giả lập lời gọi LLM và kiểm tra kết quả.',
    code: `from unittest.mock import AsyncMock
import pytest
@pytest.mark.asyncio
async def test_mock_llm():
    llm_call = AsyncMock(return_value="RAG answer")
    result = await llm_call("What is RAG?")
    assert result == "RAG answer"`,
    outputPreview: `1 passed in 0.04s (0 API cost)`,
    conceptTitleVi: 'Unit Test logic AI miễn phí, siêu nhanh và xác định bằng AsyncMock',
    conceptSummaryVi:
      'Gọi LLM thật trong unit test vừa tốn tiền, vừa chậm, vừa cho kết quả dao động khiến CI hay fail ngẫu nhiên. `AsyncMock` tạo một hàm bất đồng bộ giả có thể `await` được và luôn trả đúng `return_value` bạn chỉ định.',
    syntaxBreakdown: [
      { token: '@pytest.mark.asyncio', meaningVi: 'Đánh dấu để pytest-asyncio chạy hàm kiểm thử trong một event loop' },
      { token: 'AsyncMock(return_value="RAG answer")', meaningVi: 'Tạo đối tượng giả lập hỗ trợ await và luôn trả chuỗi định sẵn' },
      { token: 'await llm_call("What is RAG?")', meaningVi: 'Gọi thử như hàm async thật để kiểm chứng luồng xử lý của bạn' },
    ],
    aiConnectionVi:
      'Cho phép kiểm thử triệt để các kịch bản hiếm gặp như LLM trả JSON sai cấu trúc, bị 429 hay timeout mà không tốn 1 đồng API.',
    memoryTipVi:
      'Mock hàm thường dùng `MagicMock`, mock hàm `async def` PHẢI dùng `AsyncMock` để `await` không bị lỗi TypeError.',
    vocabTerms: [
      { en: 'Mocking', vi: 'Giả lập thành phần phụ thuộc khi kiểm thử' },
      { en: 'Deterministic Test', vi: 'Bài kiểm thử có kết quả nhất quán' },
      { en: 'Unit Test', vi: 'Kiểm thử đơn vị' },
    ],
  },
  {
    id: 'aie-59',
    track: 'ai-engineering',
    category: 'Async & Concurrency',
    title: 'Thu thập kết quả thành công một phần với asyncio.gather',
    titleEn: 'Partial-Success Collection with asyncio.gather(return_exceptions=True)',
    difficulty: 'Thực chiến AI',
    promptVi: 'Gọi asyncio.gather(*tasks, return_exceptions=True), tách riêng danh sách ok và errors bằng isinstance(..., Exception) rồi trả về ok.',
    code: `import asyncio
async def fetch_all(tasks: list) -> list:
    results = await asyncio.gather(*tasks, return_exceptions=True)
    ok = [r for r in results if not isinstance(r, Exception)]
    errors = [r for r in results if isinstance(r, Exception)]
    print(f"OK={len(ok)}, Failed={len(errors)}")
    return ok`,
    outputPreview: `OK=4, Failed=1`,
    conceptTitleVi: 'Chịu lỗi một phần (Graceful Degradation) khi chạy nhiều tác vụ song song',
    conceptSummaryVi:
      'Mặc định, `asyncio.gather()` sẽ vứt bỏ toàn bộ kết quả nếu chỉ 1 trong 10 tác vụ bị lỗi. Đặt `return_exceptions=True` giúp gom tất cả lại: tác vụ thành công trả giá trị, tác vụ hỏng trả đối tượng `Exception` để bạn lọc ra và vẫn trả dữ liệu tốt cho người dùng.',
    syntaxBreakdown: [
      { token: 'return_exceptions=True', meaningVi: 'Không để 1 lỗi đơn lẻ làm sập cả nhóm gather; trả lỗi như một phần tử bình thường' },
      { token: 'isinstance(r, Exception)', meaningVi: 'Phân loại phần tử nào là ngoại lệ lỗi, phần tử nào là dữ liệu thành công' },
    ],
    aiConnectionVi:
      'Rất thực chiến trong Multi-Source RAG (tìm song song ở Vector DB, BM25 và Web Search): nếu Web Search lỗi, hệ thống vẫn trả câu trả lời tốt từ 2 nguồn còn lại.',
    memoryTipVi:
      'Quên `return_exceptions=True` = "một con sâu làm rầu nồi canh" (1 task chết là mất sạch kết quả các task khác).',
    vocabTerms: [
      { en: 'Graceful Degradation', vi: 'Suy giảm nhẹ nhàng vẫn phục vụ được' },
      { en: 'Partial Success', vi: 'Thành công một phần' },
      { en: 'Fan-Out / Fan-In', vi: 'Tỏa ra chạy song song rồi gom kết quả' },
    ],
  },
  {
    id: 'aie-60',
    track: 'ai-engineering',
    category: 'FastAPI & Backend',
    title: 'Endpoint /ready kiểm tra độ sẵn sàng DB & API Key',
    titleEn: 'FastAPI /ready Readiness Probe Checking DB & API Key',
    difficulty: 'Trung bình',
    promptVi: 'Tạo route GET /ready kiểm tra đồng thời kết nối DB (db_ok) và biến môi trường GEMINI_API_KEY; nếu thiếu trả HTTP 503, đủ trả {"status": "ready"}.',
    code: `import os
from fastapi import FastAPI, HTTPException
app = FastAPI()
@app.get("/ready")
async def ready(db_ok: bool = True) -> dict:
    if not (db_ok and os.getenv("GEMINI_API_KEY")): raise HTTPException(503, "Not ready")
    return {"status": "ready"}`,
    outputPreview: `200 {"status": "ready"} or 503 {"detail": "Not ready"}`,
    conceptTitleVi: 'Phân biệt Liveness (/health) và Readiness (/ready) trên Cloud/K8s',
    conceptSummaryVi:
      '`/health` chỉ hỏi "tiến trình còn sống không?", còn `/ready` hỏi "service đã đủ điều kiện nhận traffic thật chưa?" (đã kết nối DB, đã có API key, đã nạp xong model). Khi `/ready` trả 503, Load Balancer sẽ tạm không điều hướng người dùng vào container lỗi.',
    syntaxBreakdown: [
      { token: '@app.get("/ready")', meaningVi: 'Endpoint chuẩn mà Kubernetes / Cloud Run gọi định kỳ để kiểm tra sẵn sàng' },
      { token: 'db_ok and os.getenv("GEMINI_API_KEY")', meaningVi: 'Xác minh mọi phụ thuộc trọng yếu đều khả dụng trước khi nhận khách' },
      { token: 'HTTPException(503, "Not ready")', meaningVi: 'Mã 503 báo cho Load Balancer tạm loại instance này khỏi vòng quay traffic' },
    ],
    aiConnectionVi:
      'Ngăn tình trạng zero-downtime deployment đẩy người dùng vào container AI mới khởi động chưa kịp tải embedding model hoặc thiếu secret.',
    memoryTipVi:
      'Nhớ cặp probe hạ tầng: `/health` = "còn thở" (sống), `/ready` = "sẵn sàng làm việc" (đủ DB & API key).',
    vocabTerms: [
      { en: 'Readiness Probe', vi: 'Đầu dò kiểm tra trạng thái sẵn sàng' },
      { en: 'Liveness Probe', vi: 'Đầu dò kiểm tra tiến trình còn sống' },
      { en: 'Load Balancer', vi: 'Bộ cân bằng tải' },
    ],
  },
];
