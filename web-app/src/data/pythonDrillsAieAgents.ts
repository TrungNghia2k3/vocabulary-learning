import type { CodeTypingDrill } from './pythonCodeDrillsData';

export const PYTHON_DRILLS_AIE_AGENTS: Omit<CodeTypingDrill, 'order'>[] = [
  // =========================================================================
  // AI AGENTS, TOOL CALLING, MCP, AGENTIC WORKFLOWS & MEMORY (aie-121 -> aie-150)
  // =========================================================================
  {
    id: 'aie-121',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Truyền hàm Python trực tiếp làm Tool cho Gemini (google-genai)',
    titleEn: 'Direct Python Function Tool in google-genai',
    difficulty: 'Trung bình',
    promptVi: 'Định nghĩa hàm get_stock(ticker: str) có type hint, truyền thẳng vào types.GenerateContentConfig(tools=[get_stock]) và gọi client.models.generate_content với gemini-2.5-flash.',
    code: `from google import genai
from google.genai import types
def get_stock(ticker: str) -> dict:
    return {"ticker": ticker, "price": 182.5}
client = genai.Client()
cfg = types.GenerateContentConfig(tools=[get_stock])
res = client.models.generate_content(model="gemini-2.5-flash", contents="Check NVDA", config=cfg)`,
    outputPreview: `NVDA is currently trading at $182.50.`,
    conceptTitleVi: 'Automatic Function Calling với SDK google-genai hiện đại',
    conceptSummaryVi:
      'Trong SDK `google-genai`, bạn có thể truyền thẳng hàm Python vào danh sách `tools=[...]` của `types.GenerateContentConfig`. SDK tự động đọc chữ ký hàm (type annotations + docstring) để sinh JSON Schema cho Gemini, và mặc định tự thực thi hàm rồi trả kết quả về cho mô hình tổng hợp câu trả lời.',
    syntaxBreakdown: [
      { token: 'from google import genai', meaningVi: 'Import SDK Google GenAI thế hệ mới (gói google-genai)' },
      { token: 'from google.genai import types', meaningVi: 'Import các kiểu cấu hình chuẩn như GenerateContentConfig' },
      { token: 'def get_stock(ticker: str) -> dict:', meaningVi: 'Type hints giúp SDK tự động tạo lược đồ tham số chính xác cho LLM' },
      { token: 'types.GenerateContentConfig(tools=[get_stock])', meaningVi: 'Đăng ký hàm Python làm tool để Gemini gọi khi cần dữ liệu thời gian thực' },
    ],
    aiConnectionVi:
      'Đây là cách nhanh và sạch nhất để biến bất kỳ hàm truy vấn DB, gọi REST API nội bộ hay tra cứu giá cả thành công cụ cho AI Agent dùng Gemini.',
    memoryTipVi:
      'Luôn ghi rõ type hint cho mọi tham số tool — với `google-genai`, type hint chính là bản thiết kế để LLM biết phải điền dữ liệu gì!',
    vocabTerms: [
      { en: 'Tool Calling', vi: 'Gọi công cụ / hàm ngoài từ LLM' },
      { en: 'Type Annotation', vi: 'Chú thích kiểu dữ liệu cho tham số và kết quả' },
      { en: 'Automatic Function Calling', vi: 'Tự động gọi hàm và trả kết quả lại cho mô hình' },
    ],
  },
  {
    id: 'aie-122',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Kiểm duyệt tham số Tool từ LLM bằng Pydantic trước khi chạy',
    titleEn: 'Validating LLM Tool Arguments with Pydantic',
    difficulty: 'Trung bình',
    promptVi: 'Tạo schema Pydantic SearchArgs có query (tối thiểu 2 ký tự) và limit (từ 1 đến 20), sau đó dùng model_validate để kiểm duyệt dict tham số thô từ LLM.',
    code: `from pydantic import BaseModel, Field
class SearchArgs(BaseModel):
    query: str = Field(min_length=2)
    limit: int = Field(default=5, ge=1, le=20)
raw_args = {"query": "refund policy", "limit": 3}
args = SearchArgs.model_validate(raw_args)
print(args.query, args.limit)`,
    outputPreview: `refund policy 3`,
    conceptTitleVi: 'Không bao giờ tin tuyệt đối JSON tham số do LLM sinh ra',
    conceptSummaryVi:
      'LLM đôi khi ảo giác tên trường, truyền chuỗi rỗng, hoặc đặt `limit=99999` gây quá tải cơ sở dữ liệu. Chạy `SearchArgs.model_validate(raw_args)` trước khi thực thi tool giúp chặn dữ liệu sai định dạng ngay lập tức và trả lỗi rõ ràng để Agent tự sửa.',
    syntaxBreakdown: [
      { token: 'Field(min_length=2)', meaningVi: 'Ngăn LLM gọi hàm tìm kiếm với từ khóa rỗng hoặc quá ngắn' },
      { token: 'Field(default=5, ge=1, le=20)', meaningVi: 'Chặn giá trị âm hoặc limit quá lớn gây tốn bộ nhớ/chi phí' },
      { token: 'SearchArgs.model_validate(raw_args)', meaningVi: 'Kiểm tra và ép kiểu dict thô từ tool call sang đối tượng hợp lệ' },
    ],
    aiConnectionVi:
      'Mọi Agent chạy production đều đặt một lớp Pydantic validator trước mỗi tool để ngăn lỗi runtime, bảo vệ DB và chuẩn hóa kiểu dữ liệu.',
    memoryTipVi:
      'Coi tham số từ LLM giống hệt input từ người dùng ngoài Internet: luôn `model_validate()` trước khi đụng vào hệ thống thật!',
    vocabTerms: [
      { en: 'Argument Validation', vi: 'Kiểm duyệt tham số đầu vào' },
      { en: 'Runtime Guard', vi: 'Lớp bảo vệ kiểm tra tại thời điểm chạy' },
      { en: 'Schema Enforcement', vi: 'Ép buộc tuân thủ cấu trúc dữ liệu' },
    ],
  },
  {
    id: 'aie-123',
    track: 'ai-engineering',
    category: 'Agent Safety',
    title: 'Máy tính biểu thức an toàn bằng AST (không dùng eval thô)',
    titleEn: 'Safe Expression Calculator with AST & Whitelist',
    difficulty: 'Trung bình',
    promptVi: 'Dùng ast.parse(..., mode="eval"), ast.literal_eval và bảng whitelist toán tử OPS để tính phép toán hai ngôi an toàn thay vì gọi eval() trực tiếp.',
    code: `import ast, operator
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul}
def safe_calc(expr: str) -> float:
    node = ast.parse(expr, mode="eval").body
    if isinstance(node, ast.BinOp) and type(node.op) in OPS:
        return OPS[type(node.op)](ast.literal_eval(node.left), ast.literal_eval(node.right))
    raise ValueError("Unsupported expression")`,
    outputPreview: `safe_calc("12 * 5") -> 60`,
    conceptTitleVi: 'Phân tích cây cú pháp AST để chống lỗ hổng thực thi mã từ xa (RCE)',
    conceptSummaryVi:
      'Dùng `eval()` trực tiếp trên chuỗi do LLM tạo ra cực kỳ nguy hiểm vì kẻ tấn công prompt injection có thể chèn `__import__("os").system(...)`. Phân tích bằng `ast.parse` kết hợp whitelist toán tử và `ast.literal_eval` chỉ cho phép các phép tính số học thuần túy.',
    syntaxBreakdown: [
      { token: 'OPS = {ast.Add: operator.add, ...}', meaningVi: 'Danh sách trắng (whitelist) các phép toán được phép thực thi' },
      { token: 'ast.parse(expr, mode="eval").body', meaningVi: 'Chuyển chuỗi thành cây cú pháp trừu tượng (AST) mà chưa hề thực thi mã' },
      { token: 'isinstance(node, ast.BinOp)', meaningVi: 'Chỉ chấp nhận phép toán hai ngôi hợp lệ, từ chối lời gọi hàm hay import' },
      { token: 'ast.literal_eval(node.left)', meaningVi: 'Chỉ đánh giá hằng số nguyên/thực an toàn, chặn hoàn toàn thực thi lệnh' },
    ],
    aiConnectionVi:
      'LLM tính nhẩm số học lớn rất hay sai, nên Agent thường cần Calculator tool. Dùng AST whitelist đảm bảo công cụ tính toán vừa chính xác 100% vừa không mở cửa cho RCE.',
    memoryTipVi:
      'Quy tắc vàng bảo mật Python: Thấy `eval()` trong tool của AI Agent -> thay ngay bằng `ast.parse` + whitelist hoặc `ast.literal_eval`!',
    vocabTerms: [
      { en: 'Abstract Syntax Tree (AST)', vi: 'Cây cú pháp trừu tượng' },
      { en: 'Operator Whitelist', vi: 'Danh sách trắng các toán tử cho phép' },
      { en: 'Remote Code Execution (RCE)', vi: 'Lỗ hổng thực thi mã tùy ý từ xa' },
    ],
  },
  {
    id: 'aie-124',
    track: 'ai-engineering',
    category: 'Agent Safety',
    title: 'Lớp bảo vệ SQL chỉ đọc (Read-Only SELECT Guard)',
    titleEn: 'Read-Only SQL Safety Guard',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm validate_readonly_sql kiểm tra câu truy vấn phải bắt đầu bằng SELECT và không chứa bất kỳ từ khóa ghi/xóa nào trong FORBIDDEN (DROP, DELETE, UPDATE, INSERT, ALTER).',
    code: `FORBIDDEN = ("DROP", "DELETE", "UPDATE", "INSERT", "ALTER")
def validate_readonly_sql(sql: str) -> str:
    clean = sql.strip().rstrip(";")
    upper = clean.upper()
    if not upper.startswith("SELECT") or any(k in upper for k in FORBIDDEN):
        raise ValueError("Only read-only SELECT queries are allowed")
    return clean`,
    outputPreview: `ValueError: Only read-only SELECT queries are allowed`,
    conceptTitleVi: 'Chặn phá hủy dữ liệu ở tầng Text-to-SQL Agent',
    conceptSummaryVi:
      'Khi xây dựng Text-to-SQL Agent, mô hình có thể hiểu nhầm yêu cầu hoặc bị prompt injection để sinh ra `DROP TABLE` hay `DELETE FROM`. Ngoài việc cấp tài khoản DB chỉ có quyền đọc (read-only role), kiểm tra chuỗi SQL ở tầng ứng dụng tạo thêm một lớp phòng thủ chiều sâu (defense in depth).',
    syntaxBreakdown: [
      { token: 'sql.strip().rstrip(";")', meaningVi: 'Loại bỏ khoảng trắng thừa và dấu chấm phẩy cuối câu để chuẩn hóa kiểm tra' },
      { token: 'not upper.startswith("SELECT")', meaningVi: 'Bắt buộc câu truy vấn phải mở đầu bằng lệnh đọc SELECT' },
      { token: 'any(k in upper for k in FORBIDDEN)', meaningVi: 'Quét nhanh xem câu SQL có chứa từ khóa thay đổi dữ liệu nguy hiểm hay không' },
    ],
    aiConnectionVi:
      'Các BI Agent và Analytics Copilot đều kết hợp guard kiểm tra SELECT cùng với user DB chỉ đọc và giới hạn thời gian truy vấn (statement_timeout).',
    memoryTipVi:
      'Bảo vệ SQL Agent luôn đi theo cặp: Guard trong code Python (chặn sớm) + tài khoản DB chỉ đọc (khóa chặt ở tầng hạ tầng)!',
    vocabTerms: [
      { en: 'Defense in Depth', vi: 'Phòng thủ nhiều lớp' },
      { en: 'Text-to-SQL', vi: 'Chuyển câu hỏi ngôn ngữ tự nhiên thành truy vấn SQL' },
      { en: 'Read-Only Guard', vi: 'Cơ chế bảo vệ chỉ cho phép đọc dữ liệu' },
    ],
  },
  {
    id: 'aie-125',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Chuẩn hóa phong bì kết quả Tool (Tool Result Envelope)',
    titleEn: 'Standardized Tool Result Envelope',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm run_tool bọc lời gọi hàm trong try/except: thành công trả {"ok": True, "data": ...}, thất bại trả {"ok": False, "error": str(exc)}.',
    code: `def run_tool(fn, **kwargs) -> dict:
    try:
        return {"ok": True, "data": fn(**kwargs)}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}
res = run_tool(lambda x: 10 / x, x=0)
print(res)`,
    outputPreview: `{'ok': False, 'error': 'division by zero'}`,
    conceptTitleVi: 'Đóng gói kết quả nhất quán giúp Agent không bị sập khi Tool lỗi',
    conceptSummaryVi:
      'Nếu một tool ném ngoại lệ chưa được bắt, toàn bộ vòng lặp Agent sẽ dừng đột ngột. Đóng gói đầu ra theo phong bì chuẩn `{"ok": True, "data": ...}` hoặc `{"ok": False, "error": ...}` giúp Agent hiểu rõ tool thất bại vì lý do gì để tự thử lại hoặc chọn phương án khác.',
    syntaxBreakdown: [
      { token: 'def run_tool(fn, **kwargs) -> dict:', meaningVi: 'Wrapper tổng quát nhận bất kỳ hàm tool nào cùng các tham số từ khóa' },
      { token: '{"ok": True, "data": fn(**kwargs)}', meaningVi: 'Định dạng kết quả thành công nhất quán cho mọi tool trong hệ thống' },
      { token: 'except Exception as exc:', meaningVi: 'Bắt ngoại lệ an toàn và chuyển thông báo lỗi thành dữ liệu gửi lại LLM' },
    ],
    aiConnectionVi:
      'Các framework Agent và giao thức MCP đều dùng mô hình envelope tương tự (`isError` + `content`) để mọi phản hồi từ công cụ đều có thể tuần tự hóa sang JSON.',
    memoryTipVi:
      'Tool không nên làm crash Agent — hãy biến Exception thành dict `{"ok": False, "error": ...}` để LLM đọc và xử lý tiếp!',
    vocabTerms: [
      { en: 'Result Envelope', vi: 'Phong bì chuẩn hóa cấu trúc kết quả' },
      { en: 'Graceful Degradation', vi: 'Xử lý lỗi êm ái không làm sập hệ thống' },
      { en: 'Tool Wrapper', vi: 'Hàm bọc quản lý thực thi công cụ' },
    ],
  },
  {
    id: 'aie-126',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Thực thi Async Tool kèm giới hạn Timeout bằng asyncio.wait_for',
    titleEn: 'Async Tool Execution with Timeout',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm async call_tool_safe dùng asyncio.wait_for(coro, timeout=5.0), trả dict ok=True nếu xong kịp và bắt asyncio.TimeoutError để trả lỗi rõ ràng.',
    code: `import asyncio
async def call_tool_safe(coro, timeout: float = 5.0) -> dict:
    try:
        data = await asyncio.wait_for(coro, timeout=timeout)
        return {"ok": True, "data": data}
    except asyncio.TimeoutError:
        return {"ok": False, "error": f"Tool timed out after {timeout}s"}`,
    outputPreview: `{'ok': False, 'error': 'Tool timed out after 5.0s'}`,
    conceptTitleVi: 'Chống treo vòng lặp Agent bằng Timeout cứng cho từng Tool',
    conceptSummaryVi:
      'Tool gọi API ngoài (web search, CRM, database chậm) có thể treo hàng phút làm nghẽn cả phiên chat của người dùng. `asyncio.wait_for` tự động hủy coroutine quá hạn và trả kiểm soát về cho Agent đúng sau `timeout` giây.',
    syntaxBreakdown: [
      { token: 'await asyncio.wait_for(coro, timeout=timeout)', meaningVi: 'Chờ tác vụ bất đồng bộ tối đa số giây quy định rồi hủy nếu quá hạn' },
      { token: 'except asyncio.TimeoutError:', meaningVi: 'Bắt đúng lỗi hết thời gian chờ để báo cho Agent biết tool đang chậm' },
      { token: 'return {"ok": False, "error": ...}', meaningVi: 'Trả phong bì lỗi để Agent có thể thông báo lịch sự hoặc chuyển tool dự phòng' },
    ],
    aiConnectionVi:
      'Trong hệ thống Agent phục vụ người dùng thực, mỗi tool call cần một SLA timeout riêng (ví dụ 3–5 giây) để đảm bảo tổng thời gian phản hồi không bao giờ bị treo vô hạn.',
    memoryTipVi:
      'Gọi tool bất đồng bộ ở production luôn đi kèm `asyncio.wait_for(..., timeout=...)` — đừng bao giờ chờ mãi một API bên thứ ba!',
    vocabTerms: [
      { en: 'Coroutine', vi: 'Hàm bất đồng bộ có thể tạm dừng và tiếp tục' },
      { en: 'Timeout Budget', vi: 'Ngân sách thời gian chờ tối đa' },
      { en: 'Task Cancellation', vi: 'Hủy tác vụ khi vượt quá giới hạn' },
    ],
  },
  {
    id: 'aie-127',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Điều hướng theo ý định (Intent Routing Workflow)',
    titleEn: 'Intent Routing Workflow Dispatcher',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo bảng ánh xạ ROUTES cho các intent ("billing", "tech") và viết hàm route_query dùng dict.get kèm fallback mặc định cho ý định chung.',
    code: `ROUTES = {
    "billing": lambda q: f"[Billing Agent] {q}",
    "tech": lambda q: f"[Tech Support] {q}",
}
def route_query(intent: str, query: str) -> str:
    handler = ROUTES.get(intent, lambda q: f"[General] {q}")
    return handler(query)`,
    outputPreview: `[Billing Agent] Where is my April invoice?`,
    conceptTitleVi: 'Mẫu Routing: Phân loại trước, xử lý chuyên sâu sau',
    conceptSummaryVi:
      'Thay vì nhét toàn bộ hướng dẫn của mọi phòng ban vào một System Prompt khổng lồ, mẫu Routing dùng một bước phân loại nhẹ (rẻ, nhanh) để xác định `intent`, rồi chuyển câu hỏi tới handler hoặc prompt chuyên biệt tương ứng.',
    syntaxBreakdown: [
      { token: 'ROUTES = {"billing": ..., "tech": ...}', meaningVi: 'Bảng dispatch ánh xạ tên ý định sang hàm xử lý chuyên biệt' },
      { token: 'ROUTES.get(intent, fallback)', meaningVi: 'Lấy handler theo ý định; nếu gặp nhãn lạ thì rơi về nhánh General an toàn' },
      { token: 'return handler(query)', meaningVi: 'Gọi nhánh chuyên biệt chỉ với ngữ cảnh phù hợp để tăng độ chính xác' },
    ],
    aiConnectionVi:
      'Routing là workflow hiệu quả nhất cho chatbot chăm sóc khách hàng: tiết kiệm token prompt, giảm nhiễu ngữ cảnh và cho phép chọn model rẻ cho câu hỏi đơn giản.',
    memoryTipVi:
      'Dùng `ROUTES.get(intent, default_handler)` thay cho chuỗi `if/elif` dài — dễ mở rộng và không bao giờ bị `KeyError`!',
    vocabTerms: [
      { en: 'Intent Routing', vi: 'Điều hướng theo ý định người dùng' },
      { en: 'Dispatch Table', vi: 'Bảng ánh xạ điều phối hàm xử lý' },
      { en: 'Fallback Handler', vi: 'Nhánh xử lý dự phòng mặc định' },
    ],
  },
  {
    id: 'aie-128',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Chuỗi Prompt tuần tự (Prompt Chaining: Outline -> Draft -> Review)',
    titleEn: 'Prompt Chaining Workflow',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm run_chain gọi hàm llm tuần tự qua 3 bước: lập dàn ý (outline), viết nháp từ dàn ý (draft), và phản biện/tinh chỉnh bản nháp (review), trả về dict cả 3 kết quả.',
    code: `def run_chain(topic: str, llm) -> dict:
    outline = llm(f"Create a 3-point outline for: {topic}")
    draft = llm(f"Write a short draft from this outline: {outline}")
    review = llm(f"Critique and polish this draft: {draft}")
    return {"outline": outline, "draft": draft, "review": review}`,
    outputPreview: `{'outline': '1. ...', 'draft': '...', 'review': 'Polished text...'}`,
    conceptTitleVi: 'Prompt Chaining — Chia nhỏ tác vụ phức tạp thành pipeline từng bước',
    conceptSummaryVi:
      'Yêu cầu LLM vừa lập cấu trúc, vừa viết nội dung sâu, vừa tự biên tập trong một prompt duy nhất thường cho chất lượng trung bình. Prompt Chaining tách thành chuỗi bước kế tiếp nhau (`outline -> draft -> review`) giúp mỗi bước tập trung vào một mục tiêu rõ ràng và dễ kiểm tra trung gian.',
    syntaxBreakdown: [
      { token: 'outline = llm(...)', meaningVi: 'Bước 1: Ép mô hình chốt cấu trúc ý chính trước khi viết dài' },
      { token: 'draft = llm(f"... {outline}")', meaningVi: 'Bước 2: Truyền đầu ra bước 1 làm ngữ cảnh đầu vào cho bước viết nháp' },
      { token: 'review = llm(f"... {draft}")', meaningVi: 'Bước 3: Đóng vai biên tập viên rà soát và nâng chất lượng bản cuối' },
    ],
    aiConnectionVi:
      'Prompt Chaining cực kỳ hiệu quả cho sinh báo cáo, dịch thuật kỹ thuật, và viết tài liệu vì bạn có thể chèn kiểm tra chất lượng (gate) giữa các bước.',
    memoryTipVi:
      'Đầu ra bước trước = đầu vào bước sau! Chia 1 việc khó thành 3 bước nhỏ giúp chất lượng LLM tăng vọt.',
    vocabTerms: [
      { en: 'Prompt Chaining', vi: 'Xâu chuỗi nhiều lời gọi prompt liên tiếp' },
      { en: 'Task Decomposition', vi: 'Phân rã tác vụ lớn thành bước nhỏ' },
      { en: 'Intermediate Artifact', vi: 'Sản phẩm trung gian giữa các bước' },
    ],
  },
  {
    id: 'aie-129',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Chạy song song 3 bộ phân tích bằng asyncio.gather',
    titleEn: 'Parallelization Workflow with asyncio.gather',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm async analyze_all chạy đồng thời 3 hàm phân tích (sentiment_fn, pii_fn, topic_fn) bằng asyncio.gather và gom kết quả vào một dict.',
    code: `import asyncio
async def analyze_all(text: str, sentiment_fn, pii_fn, topic_fn) -> dict:
    sentiment, pii, topic = await asyncio.gather(
        sentiment_fn(text), pii_fn(text), topic_fn(text)
    )
    return {"sentiment": sentiment, "pii": pii, "topic": topic}`,
    outputPreview: `{'sentiment': 'negative', 'pii': False, 'topic': 'billing'}`,
    conceptTitleVi: 'Parallelization Workflow — Giảm độ trễ gấp 3 lần cho tác vụ độc lập',
    conceptSummaryVi:
      'Khi các bước phân tích (cảm xúc, phát hiện PII, phân loại chủ đề) không phụ thuộc đầu ra của nhau, chạy nối tiếp sẽ cộng dồn độ trễ mạng. `asyncio.gather` phát cả 3 yêu cầu cùng lúc, tổng thời gian chỉ bằng nhánh chậm nhất.',
    syntaxBreakdown: [
      { token: 'await asyncio.gather(...)', meaningVi: 'Khởi chạy đồng thời nhiều coroutine và đợi tất cả hoàn tất' },
      { token: 'sentiment, pii, topic = ...', meaningVi: 'Giải nén kết quả trả về theo đúng thứ tự truyền vào gather' },
      { token: 'return {"sentiment": ..., "pii": ..., "topic": ...}', meaningVi: 'Gộp kết quả từ các nhánh song song thành bản ghi tổng hợp' },
    ],
    aiConnectionVi:
      'Mẫu Parallelization rất phổ biến cho Guardrails (chạy kiểm duyệt an toàn song song với sinh câu trả lời) và Voting/Sectioning trong hệ thống Agent.',
    memoryTipVi:
      'Nhớ phép tính thời gian: Chạy tuần tự = `T1 + T2 + T3`; chạy `asyncio.gather` = `max(T1, T2, T3)`!',
    vocabTerms: [
      { en: 'Parallelization', vi: 'Song song hóa tác vụ' },
      { en: 'Concurrent Execution', vi: 'Thực thi đồng thời' },
      { en: 'Fan-out / Fan-in', vi: 'Tỏa nhánh xử lý rồi gom kết quả' },
    ],
  },
  {
    id: 'aie-130',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Vòng lặp Đánh giá & Tối ưu (Evaluator-Optimizer Loop)',
    titleEn: 'Evaluator-Optimizer Refinement Loop',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm optimize chạy tối đa max_iters=3 vòng: gọi gen(task, feedback) tạo nháp, gọi score_fn(draft) lấy (score, feedback), dừng sớm khi score >= 0.9 hoặc hết vòng.',
    code: `def optimize(task: str, gen, score_fn, max_iters: int = 3) -> str:
    draft, feedback = "", ""
    for step in range(max_iters):
        draft = gen(task, feedback)
        score, feedback = score_fn(draft)
        if score >= 0.9 or step == max_iters - 1:
            return draft`,
    outputPreview: `Polished answer passing score >= 0.9 on iteration 2`,
    conceptTitleVi: 'Evaluator-Optimizer — Tự chấm điểm và tự sửa có giới hạn vòng lặp',
    conceptSummaryVi:
      'Mẫu Evaluator-Optimizer dùng một LLM sinh lời giải (`gen`) và một bộ chấm điểm (`score_fn` có thể là unit test, linter hoặc LLM-as-a-Judge) phản hồi điểm yếu. Giới hạn `max_iters=3` kết hợp ngưỡng dừng sớm `score >= 0.9` giúp tăng chất lượng mà không cháy chi phí.',
    syntaxBreakdown: [
      { token: 'for step in range(max_iters):', meaningVi: 'Giới hạn số lần tự sửa tối đa để tránh lặp vô hạn' },
      { token: 'draft = gen(task, feedback)', meaningVi: 'Sinh phiên bản mới có tiếp thu góp ý từ vòng trước' },
      { token: 'score, feedback = score_fn(draft)', meaningVi: 'Đánh giá định lượng (score) kèm chỉ dẫn sửa cụ thể (feedback)' },
      { token: 'if score >= 0.9 or step == max_iters - 1:', meaningVi: 'Thoát sớm ngay khi đạt chuẩn chất lượng hoặc ở vòng cuối cùng' },
    ],
    aiConnectionVi:
      'Đây là bí quyết đứng sau các Coding Agent (viết code -> chạy pytest -> sửa theo lỗi) và Writing Agent chất lượng cao.',
    memoryTipVi:
      'Luôn có 2 cửa thoát trong vòng lặp tự tối ưu: Đạt ngưỡng điểm (`score >= 0.9`) HOẶC chạm trần vòng (`max_iters`)!',
    vocabTerms: [
      { en: 'Evaluator-Optimizer', vi: 'Mô hình tự đánh giá và tinh chỉnh lặp lại' },
      { en: 'Early Stopping', vi: 'Dừng sớm khi đã đạt tiêu chuẩn' },
      { en: 'Iterative Refinement', vi: 'Cải thiện dần qua nhiều vòng lặp' },
    ],
  },
  {
    id: 'aie-131',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Điều phối viên chia việc cho các Worker (Orchestrator-Worker)',
    titleEn: 'Orchestrator-Worker Task Splitter',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm orchestrate gọi plan_fn(goal) để tách mục tiêu lớn thành danh sách subtasks, tra cứu worker tương ứng theo task["role"] và gom kết quả thực thi.',
    code: `def orchestrate(goal: str, plan_fn, workers: dict) -> list:
    subtasks = plan_fn(goal)
    results = []
    for task in subtasks:
        worker = workers[task["role"]]
        results.append(worker(task["prompt"]))
    return results`,
    outputPreview: `['Research summary...', 'Drafted report...', 'Fact-check OK']`,
    conceptTitleVi: 'Orchestrator-Worker — Lập kế hoạch động và giao việc chuyên môn hóa',
    conceptSummaryVi:
      'Khác với Prompt Chaining cố định số bước, mẫu Orchestrator-Worker để bộ điều phối (`plan_fn`) tự quyết định cần bao nhiêu tác vụ con tùy độ phức tạp của đề bài, rồi phân bổ từng việc nhỏ cho đúng chuyên gia (`workers[role]`).',
    syntaxBreakdown: [
      { token: 'subtasks = plan_fn(goal)', meaningVi: 'Orchestrator phân rã mục tiêu lớn thành danh sách tác vụ con có cấu trúc' },
      { token: 'worker = workers[task["role"]]', meaningVi: 'Chọn đúng hàm/agent chuyên môn (researcher, coder, reviewer) theo vai trò' },
      { token: 'results.append(worker(task["prompt"]))', meaningVi: 'Thực thi từng tác vụ con và thu thập kết quả để bước tổng hợp sử dụng' },
    ],
    aiConnectionVi:
      'Kiến trúc Orchestrator-Worker là lõi của các hệ thống Deep Research và Coding Agent đa vai trò khi không thể biết trước danh sách file hay nguồn tin cần xử lý.',
    memoryTipVi:
      'Orchestrator nghĩ "làm những gì và giao cho ai", Worker chỉ tập trung làm thật tốt đúng phần việc được giao!',
    vocabTerms: [
      { en: 'Orchestrator', vi: 'Bộ điều phối lập kế hoạch và phân công' },
      { en: 'Subtask Decomposition', vi: 'Tách mục tiêu lớn thành tác vụ con' },
      { en: 'Worker Delegation', vi: 'Ủy thác thực thi cho tác tử chuyên trách' },
    ],
  },
  {
    id: 'aie-132',
    track: 'ai-engineering',
    category: 'Agent State & Memory',
    title: 'Định nghĩa AgentState bằng dataclass theo dõi vòng lặp & chi phí',
    titleEn: 'AgentState Dataclass for Loop & Cost Tracking',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo dataclass AgentState chứa messages (list rỗng mặc định qua field(default_factory=list)), steps, tool_calls và cost_usd.',
    code: `from dataclasses import dataclass, field
@dataclass
class AgentState:
    messages: list[dict] = field(default_factory=list)
    steps: int = 0
    tool_calls: int = 0
    cost_usd: float = 0.0`,
    outputPreview: `AgentState(messages=[], steps=0, tool_calls=0, cost_usd=0.0)`,
    conceptTitleVi: 'Quản lý trạng thái Agent tường minh với @dataclass & default_factory',
    conceptSummaryVi:
      'Một AI Agent không chỉ có lịch sử tin nhắn; nó cần theo dõi số bước đã chạy (`steps`), số lần gọi công cụ (`tool_calls`) và chi phí tích lũy (`cost_usd`). Gom mọi thứ vào `@dataclass` giúp code gọn, dễ serialize checkpoint và tránh bẫy biến mutable dùng chung.',
    syntaxBreakdown: [
      { token: '@dataclass', meaningVi: 'Tự động sinh __init__, __repr__ và hỗ trợ chuyển đổi dict bằng asdict()' },
      { token: 'field(default_factory=list)', meaningVi: 'Tạo list mới độc lập cho mỗi instance, tránh lỗi dùng chung list mặc định' },
      { token: 'steps / tool_calls / cost_usd', meaningVi: 'Các bộ đếm telemetry thiết yếu để giám sát và áp đặt giới hạn an toàn' },
    ],
    aiConnectionVi:
      'Mọi Agent Runtime (từ custom Python loop đến LangGraph) đều xoay quanh một đối tượng State duy nhất truyền qua từng node xử lý.',
    memoryTipVi:
      'Trong `@dataclass`, giá trị mặc định là `list` hoặc `dict` LUÔN dùng `field(default_factory=list)` — tuyệt đối không viết `= []`!',
    vocabTerms: [
      { en: 'Agent State', vi: 'Trạng thái hiện tại của Agent' },
      { en: 'Default Factory', vi: 'Hàm khởi tạo giá trị mặc định độc lập cho từng đối tượng' },
      { en: 'Execution Telemetry', vi: 'Chỉ số đo lường quá trình thực thi' },
    ],
  },
  {
    id: 'aie-133',
    track: 'ai-engineering',
    category: 'Agent Safety',
    title: 'Công tắc ngắt khẩn cấp theo trần chi phí (Hard Cost-Cap Kill Switch)',
    titleEn: 'Hard Cost-Cap Kill Switch in Agent Loop',
    difficulty: 'Cơ bản',
    promptVi: 'Viết vòng lặp Agent có giới hạn MAX_STEPS=8 và MAX_COST=0.10: cộng dồn state.steps và state.cost_usd sau mỗi bước, nếu state.cost_usd > MAX_COST thì break ngay.',
    code: `MAX_STEPS, MAX_COST = 8, 0.10
while state.steps < MAX_STEPS:
    step_cost = run_agent_step(state)
    state.steps += 1
    state.cost_usd += step_cost
    if state.cost_usd > MAX_COST:
        break`,
    outputPreview: `Stopped safely after 5 steps at $0.11 (cap: $0.10)`,
    conceptTitleVi: 'Ngăn thảm họa "đốt tiền" API bằng Kill Switch kép (Steps + Cost)',
    conceptSummaryVi:
      'Một Agent bị kẹt trong vòng lặp suy luận với context phình to có thể tiêu tốn hàng chục đô-la chỉ cho một yêu cầu. Đặt trần cứng cho cả số bước (`MAX_STEPS`) lẫn ngân sách tiền (`MAX_COST`) bảo vệ ví tiền và hạ tầng ngay trong vòng lặp chính.',
    syntaxBreakdown: [
      { token: 'MAX_STEPS, MAX_COST = 8, 0.10', meaningVi: 'Khai báo hằng số ngân sách tối đa cho một lượt chạy Agent' },
      { token: 'while state.steps < MAX_STEPS:', meaningVi: 'Điều kiện biên đầu tiên ngăn vòng lặp chạy vô tận' },
      { token: 'if state.cost_usd > MAX_COST: break', meaningVi: 'Công tắc ngắt cứng dừng ngay lập tức khi vượt trần chi phí' },
    ],
    aiConnectionVi:
      'Ở môi trường production phục vụ hàng nghìn người dùng, kill switch chi phí theo từng request và từng tenant là bắt buộc trước khi go-live.',
    memoryTipVi:
      'Vòng lặp Agent không có `MAX_STEPS` và `MAX_COST` giống như xe không có phanh — luôn cài cả hai trước khi chạy thật!',
    vocabTerms: [
      { en: 'Kill Switch', vi: 'Công tắc ngắt khẩn cấp' },
      { en: 'Cost Cap', vi: 'Trần giới hạn chi phí tối đa' },
      { en: 'Runaway Loop', vi: 'Vòng lặp mất kiểm soát' },
    ],
  },
  {
    id: 'aie-134',
    track: 'ai-engineering',
    category: 'Agent Safety',
    title: 'Phát hiện lặp Tool Call vô nghĩa (Repeated Tool-Call Detector)',
    titleEn: 'Repeated Tool-Call Loop Detector',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm is_repeat_call tạo khóa chuẩn hóa (tool, json.dumps(args, sort_keys=True)) và kiểm tra trong tập seen để phát hiện Agent gọi lại đúng tool cùng tham số cũ.',
    code: `import json
def is_repeat_call(seen: set, tool: str, args: dict) -> bool:
    key = (tool, json.dumps(args, sort_keys=True))
    if key in seen:
        return True
    seen.add(key)
    return False`,
    outputPreview: `First call -> False | Duplicate call with reordered keys -> True`,
    conceptTitleVi: 'Phá vỡ vòng lặp "đâm đầu vào tường" bằng chữ ký Tool chuẩn hóa',
    conceptSummaryVi:
      'Lỗi kinh điển của Agent là gọi đi gọi lại cùng một tool với đúng bộ tham số cũ (chỉ khác thứ tự key JSON) khi kết quả không như ý. Dùng `json.dumps(args, sort_keys=True)` biến dict thành chuỗi bất biến để lưu vào `set` và bắt trùng trong thời gian $O(1)$.',
    syntaxBreakdown: [
      { token: 'json.dumps(args, sort_keys=True)', meaningVi: 'Chuẩn hóa dict thành chuỗi bất biến có thứ tự key cố định để so sánh chính xác' },
      { token: 'key = (tool, ...)', meaningVi: 'Tuple hashable kết hợp tên công cụ và tham số làm dấu vân tay cuộc gọi' },
      { token: 'if key in seen: return True', meaningVi: 'Tra cứu $O(1)$ phát hiện cuộc gọi lặp để ép Agent đổi chiến lược hoặc dừng lại' },
    ],
    aiConnectionVi:
      'Khi phát hiện `is_repeat_call == True`, Agent Runtime có thể bơm nhắc nhở "Bạn đã gọi lệnh này rồi, hãy thử cách khác" hoặc ngắt vòng lặp để tiết kiệm token.',
    memoryTipVi:
      'Muốn bỏ `dict` vào `set` để check trùng, nhớ thần chú `json.dumps(args, sort_keys=True)`!',
    vocabTerms: [
      { en: 'Loop Detection', vi: 'Phát hiện vòng lặp lặp lại' },
      { en: 'Canonical Key', vi: 'Khóa định danh đã chuẩn hóa' },
      { en: 'Idempotent Signature', vi: 'Chữ ký nhận diện cuộc gọi giống nhau' },
    ],
  },
  {
    id: 'aie-135',
    track: 'ai-engineering',
    category: 'Agent State & Memory',
    title: 'Bộ nhớ phiên ngắn hạn theo session_id kèm giới hạn số tin nhắn',
    titleEn: 'Short-Term Session Memory Store with Window Cap',
    difficulty: 'Trung bình',
    promptVi: 'Dùng dict SESSIONS ánh xạ session_id sang danh sách tin nhắn; viết hàm append_memory thêm tin nhắn mới và cắt giữ tối đa max_msgs=20 tin gần nhất.',
    code: `SESSIONS: dict[str, list[dict]] = {}
def append_memory(session_id: str, msg: dict, max_msgs: int = 20) -> list:
    history = SESSIONS.setdefault(session_id, [])
    history.append(msg)
    SESSIONS[session_id] = history[-max_msgs:]
    return SESSIONS[session_id]`,
    outputPreview: `Session 'u-42' retains latest 20 messages`,
    conceptTitleVi: 'Sliding Window Memory — Giữ ngữ cảnh hội thoại mà không tràn token',
    conceptSummaryVi:
      'Bộ nhớ ngắn hạn lưu lịch sử hội thoại theo từng `session_id` độc lập để người dùng không bị lẫn dữ liệu của nhau. Cắt cửa sổ trượt `history[-max_msgs:]` đảm bảo kích thước context và chi phí mỗi lượt gửi luôn nằm trong tầm kiểm soát.',
    syntaxBreakdown: [
      { token: 'SESSIONS.setdefault(session_id, [])', meaningVi: 'Lấy lịch sử hiện có của phiên hoặc khởi tạo list rỗng nếu là phiên mới' },
      { token: 'history.append(msg)', meaningVi: 'Nối tin nhắn user/assistant mới nhất vào cuối hội thoại' },
      { token: 'history[-max_msgs:]', meaningVi: 'Giữ lại đúng N tin nhắn gần nhất theo cơ chế cửa sổ trượt (sliding window)' },
    ],
    aiConnectionVi:
      'Trong production, cấu trúc này thường được lưu trên Redis với TTL (thời gian hết hạn) để phục vụ nhiều instance FastAPI chạy song song.',
    memoryTipVi:
      'Cắt cửa sổ trượt trong Python cực gọn với slice âm: `history[-max_msgs:]` luôn an toàn kể cả khi list ngắn hơn `max_msgs`!',
    vocabTerms: [
      { en: 'Short-Term Memory', vi: 'Bộ nhớ ngắn hạn trong phiên hội thoại' },
      { en: 'Sliding Window', vi: 'Cửa sổ trượt giữ N phần tử gần nhất' },
      { en: 'Session Isolation', vi: 'Cô lập dữ liệu theo từng phiên người dùng' },
    ],
  },
  {
    id: 'aie-136',
    track: 'ai-engineering',
    category: 'Agent State & Memory',
    title: 'Hợp nhất bộ nhớ sở thích người dùng dài hạn (Long-Term Profile Merger)',
    titleEn: 'Long-Term User Preference Memory Merger',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm merge_user_prefs sao chép dict profile hiện có, sau đó chỉ ghi đè các trường mới từ extracted nếu giá trị khác None và khác chuỗi rỗng.',
    code: `def merge_user_prefs(profile: dict, extracted: dict) -> dict:
    updated = {**profile}
    for key, val in extracted.items():
        if val is not None and val != "":
            updated[key] = val
    return updated`,
    outputPreview: `{'lang': 'vi', 'tone': 'concise', 'role': 'backend'}`,
    conceptTitleVi: 'Cập nhật hồ sơ dài hạn an toàn — Không để giá trị rỗng xóa mất ký ức cũ',
    conceptSummaryVi:
      'Khi LLM trích xuất thông tin người dùng từ cuộc trò chuyện (ví dụ ngôn ngữ, vai trò, phong cách trả lời), các trường không được nhắc tới thường trả về `None` hoặc `""`. Kiểm tra `val is not None and val != ""` và tạo bản sao `{**profile}` giúp cập nhật bất biến mà không vô tình xóa sạch sở thích đã lưu.',
    syntaxBreakdown: [
      { token: 'updated = {**profile}', meaningVi: 'Tạo bản sao mới của hồ sơ hiện tại để tránh làm biến đổi (mutate) dữ liệu gốc' },
      { token: 'if val is not None and val != "":', meaningVi: 'Chỉ cập nhật những trường có thông tin thực sự mới, bỏ qua giá trị trống' },
      { token: 'updated[key] = val', meaningVi: 'Ghi đè hoặc bổ sung thuộc tính mới vào hồ sơ dài hạn' },
    ],
    aiConnectionVi:
      'Đây là nền tảng của tính năng Personalization Memory trong các trợ lý AI hiện đại: nhớ ngôn ngữ, múi giờ và sở thích xuyên suốt nhiều phiên chat.',
    memoryTipVi:
      'Đừng dùng `profile.update(extracted)` trực tiếp — chỉ một trường `None` từ LLM có thể xóa bay sở thích cũ của người dùng!',
    vocabTerms: [
      { en: 'Long-Term Memory', vi: 'Bộ nhớ dài hạn lưu qua nhiều phiên' },
      { en: 'Non-Destructive Merge', vi: 'Hợp nhất dữ liệu không làm mất thông tin cũ' },
      { en: 'User Profile Extraction', vi: 'Trích xuất hồ sơ sở thích người dùng' },
    ],
  },
  {
    id: 'aie-137',
    track: 'ai-engineering',
    category: 'Agent State & Memory',
    title: 'Lưu và khôi phục Checkpoint trạng thái Agent (Crash Recovery)',
    titleEn: 'Agent State Checkpoint Save & Restore',
    difficulty: 'Trung bình',
    promptVi: 'Dùng dataclasses.asdict và json.dumps để viết save_checkpoint(state), và dùng json.loads kết hợp cls(**...) để viết load_checkpoint khôi phục đối tượng trạng thái.',
    code: `import json
from dataclasses import asdict
def save_checkpoint(state) -> str:
    return json.dumps(asdict(state))
def load_checkpoint(raw: str, cls):
    return cls(**json.loads(raw))`,
    outputPreview: `Restored AgentState(steps=3, tool_calls=2, cost_usd=0.04)`,
    conceptTitleVi: 'Checkpointing giúp Agent chạy tiếp sau sự cố hoặc chờ người duyệt',
    conceptSummaryVi:
      'Các tác vụ Agent kéo dài (như nghiên cứu tài liệu hay chờ quản trị viên bấm duyệt) không thể chỉ giữ trong RAM. Chuyển dataclass thành JSON bằng `asdict` để lưu xuống DB/Redis, rồi tái tạo lại bằng `cls(**json.loads(raw))` giúp hệ thống chịu lỗi (durable execution) cực tốt.',
    syntaxBreakdown: [
      { token: 'asdict(state)', meaningVi: 'Chuyển đối tượng dataclass (kể cả lồng nhau) thành dict Python thuần' },
      { token: 'json.dumps(...)', meaningVi: 'Tuần tự hóa dict thành chuỗi JSON để lưu vào Postgres, Redis hoặc S3' },
      { token: 'cls(**json.loads(raw))', meaningVi: 'Giải mã JSON và truyền làm keyword arguments để dựng lại đúng đối tượng state' },
    ],
    aiConnectionVi:
      'Checkpointing là tính năng cốt lõi của các engine như LangGraph, Temporal và các Agent workflow có bước Human-in-the-Loop kéo dài hàng giờ.',
    memoryTipVi:
      'Cặp đôi hoàn hảo cho Checkpoint: Lưu bằng `json.dumps(asdict(state))` <-> Khôi phục bằng `cls(**json.loads(raw))`!',
    vocabTerms: [
      { en: 'Checkpoint', vi: 'Điểm lưu trạng thái trung gian' },
      { en: 'Serialization', vi: 'Tuần tự hóa đối tượng thành chuỗi lưu trữ' },
      { en: 'Durable Execution', vi: 'Thực thi bền bỉ chịu được lỗi khởi động lại' },
    ],
  },
  {
    id: 'aie-138',
    track: 'ai-engineering',
    category: 'Agent Safety',
    title: 'Cơ chế chờ người duyệt cho hành động nhạy cảm (Human-in-the-Loop)',
    titleEn: 'Human-in-the-Loop Pending Approval Record',
    difficulty: 'Thực chiến AI',
    promptVi: 'Khai báo tập SENSITIVE_TOOLS (refund_order, delete_user) và viết hàm request_approval trả về bản ghi có status="pending_approval" nếu tool thuộc nhóm nhạy cảm, ngược lại "approved".',
    code: `SENSITIVE_TOOLS = {"refund_order", "delete_user"}
def request_approval(tool: str, args: dict) -> dict:
    if tool in SENSITIVE_TOOLS:
        return {"status": "pending_approval", "tool": tool, "args": args}
    return {"status": "approved", "tool": tool, "args": args}`,
    outputPreview: `{'status': 'pending_approval', 'tool': 'refund_order', 'args': {'id': 91}}`,
    conceptTitleVi: 'Human-in-the-Loop (HITL) — Tạm dừng trước hành động không thể hoàn tác',
    conceptSummaryVi:
      'Agent có thể tự động tra cứu thông tin, nhưng với hành động gây tác động tài chính hoặc xóa dữ liệu (`refund_order`, `delete_user`), hệ thống phải tạo bản ghi `pending_approval` để tạm dừng workflow và chờ con người xác nhận trên giao diện.',
    syntaxBreakdown: [
      { token: 'SENSITIVE_TOOLS = {"refund_order", ...}', meaningVi: 'Dùng set để phân loại danh sách các công cụ có rủi ro cao' },
      { token: 'if tool in SENSITIVE_TOOLS:', meaningVi: 'Kiểm tra quyền thực thi tự động trước khi chạy tool thật' },
      { token: '{"status": "pending_approval", ...}', meaningVi: 'Tạo phiếu chờ duyệt lưu kèm tên tool và tham số để người duyệt kiểm tra' },
    ],
    aiConnectionVi:
      'HITL là tiêu chuẩn bắt buộc cho Enterprise AI Agent xử lý hoàn tiền, gửi email hàng loạt, cấp quyền truy cập hoặc deploy hạ tầng.',
    memoryTipVi:
      'Đọc dữ liệu -> tự chạy (`approved`); ghi/xóa/chuyển tiền -> dừng lại chờ người duyệt (`pending_approval`)!',
    vocabTerms: [
      { en: 'Human-in-the-Loop (HITL)', vi: 'Con người tham gia phê duyệt trong vòng lặp AI' },
      { en: 'High-Stakes Action', vi: 'Hành động nhạy cảm có rủi ro cao' },
      { en: 'Approval Gate', vi: 'Cổng kiểm duyệt trước khi thực thi' },
    ],
  },
  {
    id: 'aie-139',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Phản hồi lỗi Tool để Agent tự sửa (Self-Correcting Tool Feedback)',
    titleEn: 'Self-Correcting Tool Error Observation',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm execute_with_feedback chạy fn(**args): nếu thành công tạo chuỗi TOOL_OK, nếu lỗi tạo chuỗi TOOL_ERROR hướng dẫn LLM sửa tham số và nối vào messages.',
    code: `def execute_with_feedback(messages: list, fn, args: dict) -> None:
    try:
        obs = f"TOOL_OK: {fn(**args)}"
    except Exception as exc:
        obs = f"TOOL_ERROR: {exc}. Fix arguments and retry."
    messages.append({"role": "user", "content": obs})`,
    outputPreview: `TOOL_ERROR: Invalid date format. Fix arguments and retry.`,
    conceptTitleVi: 'Biến thông báo lỗi thành Observation để LLM tự khắc phục',
    conceptSummaryVi:
      'Thay vì dừng chương trình khi tool báo lỗi (ví dụ sai định dạng ngày `2026/13/01` hoặc thiếu cột SQL), vòng lặp ReAct đưa chính chuỗi lỗi đó quay lại hội thoại dưới dạng quan sát (`observation`). LLM đọc nguyên nhân cụ thể và tự gọi lại tool với tham số đúng ở bước kế tiếp.',
    syntaxBreakdown: [
      { token: 'obs = f"TOOL_OK: {fn(**args)}"', meaningVi: 'Gắn nhãn rõ ràng cho kết quả thành công để LLM phân biệt trạng thái' },
      { token: 'obs = f"TOOL_ERROR: {exc}. Fix arguments..."', meaningVi: 'Cung cấp thông điệp lỗi mang tính chỉ dẫn hành động (actionable error)' },
      { token: 'messages.append({"role": "user", "content": obs})', meaningVi: 'Nạp quan sát vào lịch sử hội thoại cho vòng suy luận tiếp theo' },
    ],
    aiConnectionVi:
      'Cơ chế self-correction này giúp tỷ lệ hoàn thành tác vụ của SQL Agent, Coding Agent và API Agent tăng mạnh mà không cần con người can thiệp.',
    memoryTipVi:
      'Thông báo lỗi tốt cho Agent phải trả lời 2 câu hỏi: "Sai ở đâu?" (`{exc}`) và "Làm gì tiếp?" (`Fix arguments and retry`).',
    vocabTerms: [
      { en: 'Observation', vi: 'Kết quả quan sát thu được sau khi chạy công cụ' },
      { en: 'Self-Correction', vi: 'Khả năng tự nhận lỗi và điều chỉnh của Agent' },
      { en: 'ReAct Loop', vi: 'Vòng lặp Suy luận (Reason) và Hành động (Act)' },
    ],
  },
  {
    id: 'aie-140',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Khai báo lược đồ MCP Tool chuẩn JSON Schema (inputSchema)',
    titleEn: 'MCP Tool Schema Declaration (inputSchema)',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo dict schema theo JSON Schema (type object, properties query & top_k, required query), gắn vào MCP tool gồm name, description, inputSchema rồi in tên và trường bắt buộc.',
    code: `schema = {
    "type": "object",
    "properties": {"query": {"type": "string"}, "top_k": {"type": "integer"}},
    "required": ["query"],
}
tool = {"name": "search_docs", "description": "Search handbook", "inputSchema": schema}
print(tool["name"], tool["inputSchema"]["required"])`,
    outputPreview: `search_docs ['query']`,
    conceptTitleVi: 'Chuẩn khai báo Tool của Model Context Protocol (MCP)',
    conceptSummaryVi:
      'Trong MCP (Model Context Protocol), mọi MCP Server khi trả lời lệnh `tools/list` đều mô tả từng công cụ bằng 3 trường cốt lõi: `name`, `description` và `inputSchema` (theo chuẩn JSON Schema). Nhờ chuẩn hóa này, mọi AI client đều có thể tự động hiểu và gọi công cụ mà không cần viết code tích hợp riêng.',
    syntaxBreakdown: [
      { token: '"type": "object"', meaningVi: 'MCP yêu cầu tham số đầu vào gốc của mọi tool là một JSON object' },
      { token: '"properties": {...}', meaningVi: 'Định nghĩa tên và kiểu dữ liệu JSON Schema cho từng tham số' },
      { token: '"required": ["query"]', meaningVi: 'Chỉ định tham số bắt buộc phải có khi LLM gọi tool' },
      { token: '"inputSchema": schema', meaningVi: 'Tên trường chuẩn camelCase theo đặc tả chính thức của giao thức MCP' },
    ],
    aiConnectionVi:
      'MCP được ví như "cổng USB-C cho AI Agents": viết một MCP Server với `inputSchema` chuẩn là có thể cắm vào IDE, CLI và nhiều hệ thống Agent khác nhau.',
    memoryTipVi:
      'Nhớ bộ ba bắt buộc của một MCP Tool: `name`, `description`, và `inputSchema` (viết camelCase chữ S hoa)!',
    vocabTerms: [
      { en: 'Model Context Protocol (MCP)', vi: 'Giao thức mở chuẩn hóa kết nối AI với công cụ và dữ liệu' },
      { en: 'JSON Schema', vi: 'Chuẩn mô tả và kiểm định cấu trúc dữ liệu JSON' },
      { en: 'Tool Discovery', vi: 'Cơ chế khám phá danh sách công cụ tự động' },
    ],
  },
  {
    id: 'aie-141',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Tạo gói tin yêu cầu MCP JSON-RPC 2.0 (tools/call)',
    titleEn: 'MCP JSON-RPC 2.0 tools/call Payload Builder',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm build_mcp_call trả về dict yêu cầu chuẩn JSON-RPC 2.0 cho phương thức "tools/call" gồm jsonrpc, id, method và params (name, arguments).',
    code: `def build_mcp_call(req_id: int, tool_name: str, arguments: dict) -> dict:
    return {
        "jsonrpc": "2.0",
        "id": req_id,
        "method": "tools/call",
        "params": {"name": tool_name, "arguments": arguments},
    }`,
    outputPreview: `{'jsonrpc': '2.0', 'id': 1, 'method': 'tools/call', 'params': {'name': 'search_docs', 'arguments': {'query': 'SSO'}}}`,
    conceptTitleVi: 'Giao thức truyền thông JSON-RPC 2.0 bên dưới MCP',
    conceptSummaryVi:
      'MCP giao tiếp giữa Host/Client và MCP Server (qua stdio hoặc Streamable HTTP) bằng bản tin JSON-RPC 2.0. Mỗi lệnh thực thi công cụ dùng `method: "tools/call"`, kèm `id` duy nhất để khớp phản hồi bất đồng bộ và `params` chứa tên tool cùng bộ `arguments`.',
    syntaxBreakdown: [
      { token: '"jsonrpc": "2.0"', meaningVi: 'Bắt buộc khai báo phiên bản giao thức JSON-RPC 2.0 theo đặc tả' },
      { token: '"id": req_id', meaningVi: 'Mã định danh yêu cầu dùng để đối chiếu đúng gói tin phản hồi trả về' },
      { token: '"method": "tools/call"', meaningVi: 'Tên phương thức chuẩn MCP để yêu cầu server thực thi một tool' },
      { token: '"params": {"name": ..., "arguments": ...}', meaningVi: 'Chứa tên công cụ mục tiêu và dict tham số đã được LLM tạo ra' },
    ],
    aiConnectionVi:
      'Hiểu rõ cấu trúc JSON-RPC giúp bạn debug lưu lượng MCP dễ dàng, tự viết MCP Client nhẹ hoặc xây dựng proxy ghi log/kiểm duyệt mọi lệnh gọi tool.',
    memoryTipVi:
      '4 khóa vàng của bản tin MCP Request: `jsonrpc`, `id`, `method`, `params` — riêng gọi tool thì method là `"tools/call"`!',
    vocabTerms: [
      { en: 'JSON-RPC 2.0', vi: 'Giao thức gọi thủ tục từ xa nhẹ dựa trên JSON' },
      { en: 'Request Correlation ID', vi: 'Mã định danh ghép cặp yêu cầu và phản hồi' },
      { en: 'MCP Transport', vi: 'Kênh truyền tải gói tin MCP (stdio / HTTP)' },
    ],
  },
  {
    id: 'aie-142',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Phân tích URI tài nguyên MCP (MCP Resource URI Parser)',
    titleEn: 'MCP Resource URI Parser',
    difficulty: 'Trung bình',
    promptVi: 'Dùng urllib.parse.urlparse viết hàm parse_mcp_uri tách URI "docs://handbook/refund-policy" thành dict gồm scheme, host (netloc) và path đã bỏ dấu "/" ở đầu.',
    code: `from urllib.parse import urlparse
def parse_mcp_uri(uri: str) -> dict:
    p = urlparse(uri)
    return {"scheme": p.scheme, "host": p.netloc, "path": p.path.lstrip("/")}
info = parse_mcp_uri("docs://handbook/refund-policy")
print(info)`,
    outputPreview: `{'scheme': 'docs', 'host': 'handbook', 'path': 'refund-policy'}`,
    conceptTitleVi: 'Định tuyến MCP Resources bằng URI chuẩn (scheme://host/path)',
    conceptSummaryVi:
      'Ngoài Tools, MCP còn cung cấp Resources — dữ liệu chỉ đọc được định danh bằng URI tùy chỉnh như `docs://handbook/refund-policy` hay `postgres://prod/orders`. Dùng `urlparse` tách `scheme`, `netloc` và `path` giúp MCP Server định tuyến chính xác tới kho dữ liệu tương ứng.',
    syntaxBreakdown: [
      { token: 'from urllib.parse import urlparse', meaningVi: 'Thư viện chuẩn Python phân tách URL/URI an toàn theo RFC' },
      { token: 'p.scheme / p.netloc', meaningVi: 'Trích xuất giao thức tùy biến (docs) và không gian tên/máy chủ (handbook)' },
      { token: 'p.path.lstrip("/")', meaningVi: 'Loại bỏ dấu gạch chéo mở đầu để lấy đường dẫn tài nguyên sạch' },
    ],
    aiConnectionVi:
      'Khi Agent gọi `resources/read` trên MCP Server, bộ phân tích URI giúp ánh xạ tài nguyên logic sang file Markdown, bản ghi Notion hoặc dòng dữ liệu DB.',
    memoryTipVi:
      'Không tự cắt URI bằng `.split("://")` dễ lỗi — luôn dùng `urlparse()` chuẩn thư viện Python!',
    vocabTerms: [
      { en: 'MCP Resource', vi: 'Tài nguyên dữ liệu chỉ đọc cung cấp qua MCP' },
      { en: 'URI Scheme', vi: 'Tiền tố định danh loại tài nguyên trong URI' },
      { en: 'Resource Routing', vi: 'Định tuyến yêu cầu đọc tài nguyên theo URI' },
    ],
  },
  {
    id: 'aie-143',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Chuyển giao phiên giữa nhiều Agent (Multi-Agent Handoff Dispatcher)',
    titleEn: 'Multi-Agent Handoff Dispatcher',
    difficulty: 'Thực chiến AI',
    promptVi: 'Khai báo bảng AGENTS và viết hàm resolve_agent: nếu decision.handoff có giá trị và tồn tại trong AGENTS thì trả về AGENTS[decision.handoff], ngược lại giữ nguyên current.',
    code: `AGENTS = {"billing": "BillingAgent", "sales": "SalesAgent"}
def resolve_agent(decision, current: str) -> str:
    if decision.handoff and decision.handoff in AGENTS:
        return AGENTS[decision.handoff]
    return current`,
    outputPreview: `resolve_agent(decision(handoff='billing'), 'TriageAgent') -> 'BillingAgent'`,
    conceptTitleVi: 'Mẫu Handoff — Chuyển quyền điều khiển mượt mà giữa các Agent chuyên biệt',
    conceptSummaryVi:
      'Trong kiến trúc đa tác tử (Multi-Agent), Triage Agent tiếp nhận yêu cầu ban đầu rồi quyết định chuyển giao (`handoff`) sang BillingAgent hoặc SalesAgent. Kiểm tra `decision.handoff in AGENTS` ngăn mô hình ảo giác tên Agent không tồn tại làm vỡ luồng hội thoại.',
    syntaxBreakdown: [
      { token: 'AGENTS = {"billing": ..., "sales": ...}', meaningVi: 'Danh bạ (registry) đăng ký các Agent chuyên môn hợp lệ' },
      { token: 'if decision.handoff and decision.handoff in AGENTS:', meaningVi: 'Xác thực Agent đích có thật trước khi chuyển quyền điều khiển' },
      { token: 'return current', meaningVi: 'Giữ nguyên Agent hiện tại nếu không có yêu cầu chuyển giao hợp lệ' },
    ],
    aiConnectionVi:
      'Handoff là mẫu chuẩn trong các hệ thống đa tác tử (như OpenAI Agents SDK, LangGraph Swarm) giúp tách bạch quyền truy cập tool và prompt giữa các bộ phận.',
    memoryTipVi:
      'Luôn kiểm tra `target in AGENTS` trước khi handoff — phòng khi LLM tự bịa tên một Agent không tồn tại!',
    vocabTerms: [
      { en: 'Agent Handoff', vi: 'Chuyển giao quyền xử lý giữa các Agent' },
      { en: 'Triage Agent', vi: 'Agent tiếp nhận và phân loại ban đầu' },
      { en: 'Agent Registry', vi: 'Danh bạ quản lý các Agent khả dụng' },
    ],
  },
  {
    id: 'aie-144',
    track: 'ai-engineering',
    category: 'Agent State & Memory',
    title: 'Tạo ngữ cảnh cô lập cho Sub-Agent (Isolated Context Builder)',
    titleEn: 'Sub-Agent Isolated Context Builder',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm build_subagent_context chỉ truyền system_role, task_brief và danh sách facts cô đọng vào 2 message (system, user) thay vì nhồi toàn bộ lịch sử hội thoại dài.',
    code: `def build_subagent_context(system_role: str, task_brief: str, facts: list[str]) -> list[dict]:
    context = "; ".join(facts)
    return [
        {"role": "system", "content": system_role},
        {"role": "user", "content": f"Task: {task_brief} | Facts: {context}"},
    ]`,
    outputPreview: `[{'role': 'system', 'content': 'SQL Expert'}, {'role': 'user', 'content': 'Task: Count active users | Facts: table=users; status=active'}]`,
    conceptTitleVi: 'Context Isolation — Giữ Sub-Agent tập trung, nhanh và rẻ',
    conceptSummaryVi:
      'Nếu bạn đổ cả 50 lượt chat lan man của Agent chính sang Sub-Agent, Sub-Agent sẽ tốn gấp nhiều lần token và dễ bị nhiễu (context rot). Chỉ đóng gói đúng vai trò, bản tóm tắt nhiệm vụ (`task_brief`) và các dữ kiện cần thiết (`facts`) giúp Sub-Agent đạt độ chính xác cao nhất.',
    syntaxBreakdown: [
      { token: 'context = "; ".join(facts)', meaningVi: 'Nén các dữ kiện chọn lọc thành một chuỗi ngắn gọn, dễ đọc' },
      { token: '{"role": "system", "content": system_role}', meaningVi: 'Định hình vai trò chuyên biệt riêng cho Sub-Agent' },
      { token: 'f"Task: {task_brief} | Facts: {context}"', meaningVi: 'Chỉ cung cấp đúng thông tin cần thiết để hoàn thành nhiệm vụ con' },
    ],
    aiConnectionVi:
      'Context Engineering cho Multi-Agent tuân theo nguyên tắc tối thiểu hóa: mỗi Sub-Agent chỉ nhìn thấy phần ngữ cảnh tối thiểu cần cho công việc của nó.',
    memoryTipVi:
      'Đừng copy-paste toàn bộ lịch sử cho Sub-Agent! Hãy đưa nó một bản "Task Brief + Facts" sạch sẽ như giao việc cho đồng nghiệp.',
    vocabTerms: [
      { en: 'Context Isolation', vi: 'Cô lập ngữ cảnh cho tác tử con' },
      { en: 'Context Rot', vi: 'Suy giảm chất lượng suy luận do ngữ cảnh quá dài và nhiễu' },
      { en: 'Task Brief', vi: 'Bản tóm tắt yêu cầu nhiệm vụ ngắn gọn' },
    ],
  },
  {
    id: 'aie-145',
    track: 'ai-engineering',
    category: 'Agent Safety',
    title: 'Chống tấn công SSRF cho Web Fetch Tool bằng Domain Allowlist',
    titleEn: 'SSRF-Safe URL Validator with Domain Allowlist',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng urlparse viết hàm validate_url chỉ cho phép giao thức "https" và tên miền (hostname) nằm trong tập ALLOWED, ngược lại ném ValueError.',
    code: `from urllib.parse import urlparse
ALLOWED = {"docs.python.org", "ai.google.dev"}
def validate_url(url: str) -> str:
    parsed = urlparse(url)
    if parsed.scheme != "https" or parsed.hostname not in ALLOWED:
        raise ValueError(f"Blocked URL: {url}")
    return url`,
    outputPreview: `ValueError: Blocked URL: http://169.254.169.254/latest/meta-data/`,
    conceptTitleVi: 'Ngăn lỗ hổng SSRF khi cấp quyền truy cập Web cho AI Agent',
    conceptSummaryVi:
      'Nếu Agent có tool tải nội dung URL mà không kiểm tra đích đến, kẻ tấn công có thể lừa Agent đọc `http://169.254.169.254` (AWS/GCP cloud metadata chứa khóa bí mật) hoặc `http://localhost:8080/admin`. Ép buộc `scheme == "https"` và kiểm tra `parsed.hostname in ALLOWED` khóa chặt bề mặt tấn công SSRF.',
    syntaxBreakdown: [
      { token: 'parsed = urlparse(url)', meaningVi: 'Phân tách chuẩn xác scheme và hostname thay vì kiểm tra chuỗi bằng startswith dễ bị lách' },
      { token: 'parsed.scheme != "https"', meaningVi: 'Chặn file://, gopher:// và kết nối http không mã hóa' },
      { token: 'parsed.hostname not in ALLOWED', meaningVi: 'Chỉ cho phép gọi tới danh sách tên miền tin cậy đã phê duyệt trước' },
    ],
    aiConnectionVi:
      'Mọi Web Research Agent hay MCP Fetch Server triển khai trên cloud đều bắt buộc có kiểm tra SSRF (domain allowlist + chặn dải IP nội bộ).',
    memoryTipVi:
      'Không bao giờ kiểm tra URL bằng `url.startswith("https://docs.python.org")` (dễ bị lách bằng `docs.python.org.evil.com`) — luôn kiểm tra `urlparse(url).hostname`!',
    vocabTerms: [
      { en: 'SSRF (Server-Side Request Forgery)', vi: 'Lỗ hổng giả mạo yêu cầu phía máy chủ' },
      { en: 'Domain Allowlist', vi: 'Danh sách tên miền được phép truy cập' },
      { en: 'URL Parsing', vi: 'Phân tích cấu trúc đường dẫn URL' },
    ],
  },
  {
    id: 'aie-146',
    track: 'ai-engineering',
    category: 'Agent Safety',
    title: 'Đọc file an toàn chống Path Traversal (is_relative_to)',
    titleEn: 'Path-Traversal-Safe File Reader',
    difficulty: 'Thực chiến AI',
    promptVi: 'Dùng pathlib.Path viết hàm read_safe_file: giải chuẩn đường dẫn (BASE_DIR / rel_path).resolve() và kiểm tra target.is_relative_to(BASE_DIR) trước khi đọc file.',
    code: `from pathlib import Path
BASE_DIR = Path("/srv/docs").resolve()
def read_safe_file(rel_path: str) -> str:
    target = (BASE_DIR / rel_path).resolve()
    if not target.is_relative_to(BASE_DIR):
        raise PermissionError("Path traversal detected")
    return target.read_text(encoding="utf-8")`,
    outputPreview: `PermissionError: Path traversal detected (for "../../etc/passwd")`,
    conceptTitleVi: 'Chặn thoát thư mục (Path Traversal) cho File System Agent',
    conceptSummaryVi:
      'Khi cho Agent đọc tài liệu theo đường dẫn `rel_path`, một chuỗi độc hại như `../../.env` hoặc symlink trỏ ra ngoài có thể làm lộ file bí mật của hệ thống. Gọi `.resolve()` để chuẩn hóa mọi `..` và symlink, rồi xác minh `is_relative_to(BASE_DIR)` khóa chặt Agent bên trong thư mục sandbox.',
    syntaxBreakdown: [
      { token: 'BASE_DIR = Path("/srv/docs").resolve()', meaningVi: 'Lấy đường dẫn tuyệt đối đã giải chuẩn của thư mục gốc được phép đọc' },
      { token: '(BASE_DIR / rel_path).resolve()', meaningVi: 'Ghép đường dẫn và rút gọn toàn bộ ký tự ".." lẫn symbolic link' },
      { token: 'if not target.is_relative_to(BASE_DIR):', meaningVi: 'Phương thức Python 3.9+ kiểm tra chắc chắn đích đến nằm trong thư mục gốc' },
    ],
    aiConnectionVi:
      'Đây là lớp phòng thủ cốt lõi cho Coding Agent, Document QA Agent và MCP Filesystem Server khi tương tác với ổ đĩa thật.',
    memoryTipVi:
      'Luôn `.resolve()` cả gốc lẫn đích rồi mới kiểm tra `.is_relative_to(BASE_DIR)` — bỏ `.resolve()` là mất tác dụng chặn `../`!',
    vocabTerms: [
      { en: 'Path Traversal', vi: 'Tấn công leo ngược ra ngoài thư mục cho phép' },
      { en: 'Sandbox Directory', vi: 'Thư mục cô lập giới hạn quyền truy cập' },
      { en: 'Path Resolution', vi: 'Chuẩn hóa đường dẫn tuyệt đối' },
    ],
  },
  {
    id: 'aie-147',
    track: 'ai-engineering',
    category: 'Agentic Workflows',
    title: 'Generator phát sự kiện tiến trình Agent cho giao diện Live UI',
    titleEn: 'Agent Progress Event Generator for Live UI',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm generator run_with_events dùng yield phát ra lần lượt các dict sự kiện: tool_start, tool_end và final (kèm dữ liệu kết quả) để stream lên giao diện.',
    code: `def run_with_events(tool_name: str, fn, args: dict):
    yield {"event": "tool_start", "tool": tool_name}
    result = fn(**args)
    yield {"event": "tool_end", "tool": tool_name, "ok": True}
    yield {"event": "final", "data": result}`,
    outputPreview: `{'event': 'tool_start', 'tool': 'search'} -> {'event': 'tool_end', ...} -> {'event': 'final', ...}`,
    conceptTitleVi: 'Streaming trạng thái thực thi giúp trải nghiệm người dùng mượt mà',
    conceptSummaryVi:
      'Agent thường mất 5–15 giây để gọi nhiều công cụ liên tiếp; nếu màn hình chỉ quay tròn không thông báo gì, người dùng sẽ tưởng ứng dụng bị treo. Dùng Python generator với `yield` phát các sự kiện có cấu trúc (`tool_start`, `tool_end`, `final`) giúp backend đẩy SSE/WebSocket hiển thị "Đang tra cứu tài liệu..." theo thời gian thực.',
    syntaxBreakdown: [
      { token: 'yield {"event": "tool_start", ...}', meaningVi: 'Phát ngay tín hiệu bắt đầu gọi công cụ lên UI trước khi thực thi' },
      { token: 'result = fn(**args)', meaningVi: 'Thực thi công cụ trong khi giao diện đã hiển thị trạng thái đang chạy' },
      { token: 'yield {"event": "final", "data": result}', meaningVi: 'Phát sự kiện kết thúc kèm dữ liệu trả về cho người dùng' },
    ],
    aiConnectionVi:
      'Mọi giao diện AI Chat hiện đại (hiển thị hộp "Thinking...", "Calling search_docs...") đều kết nối FastAPI StreamingResponse (SSE) với một event generator kiểu này.',
    memoryTipVi:
      'Thấy chữ `yield` trong vòng lặp Agent -> nghĩ ngay tới streaming sự kiện tiến trình theo thời gian thực lên Frontend!',
    vocabTerms: [
      { en: 'Event Streaming', vi: 'Truyền phát dòng sự kiện theo thời gian thực' },
      { en: 'Python Generator', vi: 'Hàm sinh dữ liệu từng phần bằng từ khóa yield' },
      { en: 'Server-Sent Events (SSE)', vi: 'Giao thức đẩy dữ liệu một chiều từ server lên trình duyệt' },
    ],
  },
  {
    id: 'aie-148',
    track: 'ai-engineering',
    category: 'Tool Calling & MCP',
    title: 'Thực thi song song nhiều Tool Call độc lập (Parallel Tool Runner)',
    titleEn: 'Parallel Tool-Call Runner with asyncio.gather',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm async run_tools_parallel nhận danh sách calls và dict registry, tạo danh sách coroutine rồi chạy đồng thời bằng asyncio.gather(..., return_exceptions=True).',
    code: `import asyncio
async def run_tools_parallel(calls: list[dict], registry: dict) -> list:
    tasks = [registry[c["name"]](**c["args"]) for c in calls]
    results = await asyncio.gather(*tasks, return_exceptions=True)
    return [{"tool": c["name"], "result": r} for c, r in zip(calls, results)]`,
    outputPreview: `[{'tool': 'get_weather', 'result': '28C'}, {'tool': 'get_fx', 'result': 25400}]`,
    conceptTitleVi: 'Tận dụng Parallel Tool Calling của LLM hiện đại bằng asyncio.gather',
    conceptSummaryVi:
      'Các mô hình Gemini hiện đại có thể yêu cầu gọi 3–5 công cụ cùng lúc trong một lượt trả lời (ví dụ vừa tra thời tiết, vừa tra tỷ giá, vừa tìm khách sạn). Dùng `asyncio.gather(*tasks, return_exceptions=True)` chạy tất cả đồng thời và ngăn một tool lỗi làm hủy mất kết quả của các tool còn lại.',
    syntaxBreakdown: [
      { token: '[registry[c["name"]](**c["args"]) for c in calls]', meaningVi: 'Khởi tạo danh sách coroutine từ bảng đăng ký tool và tham số LLM gửi' },
      { token: 'asyncio.gather(*tasks, return_exceptions=True)', meaningVi: 'Chạy song song mọi tool; nếu 1 tool ném lỗi thì trả lỗi như giá trị thay vì crash tất cả' },
      { token: 'zip(calls, results)', meaningVi: 'Ghép đúng tên từng tool với kết quả tương ứng để gửi trả lại cho LLM' },
    ],
    aiConnectionVi:
      'Parallel Tool Calling cắt giảm mạnh độ trễ cho các trợ lý tổng hợp dữ liệu đa nguồn (tài chính, du lịch, CRM, phân tích vận hành).',
    memoryTipVi:
      'Chạy nhiều tool song song với `asyncio.gather`, luôn thêm `return_exceptions=True` để một nhánh lỗi không kéo sập các nhánh đang thành công!',
    vocabTerms: [
      { en: 'Parallel Tool Calling', vi: 'Gọi đồng thời nhiều công cụ trong một lượt' },
      { en: 'Tool Registry', vi: 'Bảng ánh xạ tên công cụ sang hàm thực thi' },
      { en: 'Fault Isolation', vi: 'Cô lập lỗi không cho lan sang tác vụ khác' },
    ],
  },
  {
    id: 'aie-149',
    track: 'ai-engineering',
    category: 'Agent State & Memory',
    title: 'Định dạng Scratchpad bộ nhớ làm việc tóm gọn các bước đã chạy',
    titleEn: 'Working-Memory Scratchpad Formatter',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm format_scratchpad duyệt qua danh sách tuple (action, obs) bằng enumerate(steps, start=1), cắt gọn mỗi obs tối đa 120 ký tự và nối các dòng bằng ký tự xuống dòng.',
    code: `def format_scratchpad(steps: list[tuple[str, str]]) -> str:
    lines = [
        f"Step {i}: [{action}] -> {obs[:120]}"
        for i, (action, obs) in enumerate(steps, start=1)
    ]
    return "\\n".join(lines)`,
    outputPreview: `Step 1: [search_docs] -> Refund window is 30 days...\nStep 2: [get_order] -> Order #91 paid 10 days ago`,
    conceptTitleVi: 'Agent Scratchpad — Sổ nháp ghi nhớ mạch suy luận qua nhiều bước',
    conceptSummaryVi:
      'Trong vòng lặp giải quyết vấn đề nhiều bước, Agent cần một "sổ nháp" (`scratchpad`) liệt kê ngắn gọn mình đã làm gì và quan sát thấy gì. Đánh số thứ tự rõ ràng bằng `enumerate(..., start=1)` và cắt gọn `obs[:120]` giữ cho sổ nháp gọn gàng, không làm phình token prompt.',
    syntaxBreakdown: [
      { token: 'enumerate(steps, start=1)', meaningVi: 'Đánh số bước từ 1 giúp LLM dễ theo dõi trình tự thời gian' },
      { token: 'obs[:120]', meaningVi: 'Cắt bớt kết quả quan sát quá dài để chống tràn cửa sổ ngữ cảnh' },
      { token: '"\\n".join(lines)', meaningVi: 'Nối từng bước thành khối văn bản nhiều dòng sạch sẽ để chèn vào prompt' },
    ],
    aiConnectionVi:
      'Scratchpad là thành phần cốt lõi giúp ReAct Agent và Plan-and-Execute Agent không quên những phát hiện ở các bước trước đó.',
    memoryTipVi:
      'Scratchpad tốt phải hội tụ 2 yếu tố: Có số thứ tự (`Step 1, 2...`) và có giới hạn độ dài (`obs[:120]`)!',
    vocabTerms: [
      { en: 'Working Memory', vi: 'Bộ nhớ làm việc tạm thời trong lúc giải quyết tác vụ' },
      { en: 'Agent Scratchpad', vi: 'Sổ nháp ghi lại chuỗi hành động và quan sát' },
      { en: 'Context Truncation', vi: 'Cắt gọn dữ liệu dài để tiết kiệm token' },
    ],
  },
  {
    id: 'aie-150',
    track: 'ai-engineering',
    category: 'Agent State & Memory',
    title: 'Ghi vết quỹ đạo Agent có cấu trúc (Structured Trajectory Recorder)',
    titleEn: 'Structured Agent Trajectory Recorder',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm record_step đo thời gian chạy fn(**kw) bằng time.perf_counter(), lưu bản ghi gồm step, thought, tool, latency_ms vào list trace và trả về kết quả output.',
    code: `import time
def record_step(trace: list, step: int, thought: str, tool: str, fn, **kw):
    t0 = time.perf_counter()
    output = fn(**kw)
    ms = round((time.perf_counter() - t0) * 1000, 1)
    trace.append({"step": step, "thought": thought, "tool": tool, "latency_ms": ms})
    return output`,
    outputPreview: `trace[0] -> {'step': 1, 'thought': 'Check stock', 'tool': 'get_stock', 'latency_ms': 48.2}`,
    conceptTitleVi: 'Agent Trajectory — Dữ liệu vàng cho Debug, Observability và Evals',
    conceptSummaryVi:
      'Khác với ứng dụng thông thường, khi AI Agent trả lời sai, bạn cần biết chính xác nó đã "nghĩ" gì (`thought`), gọi tool nào và tool nào gây chậm (`latency_ms`). Ghi lại quỹ đạo từng bước (`trajectory`) vào `trace` cho phép vẽ biểu đồ trace, phát hiện nút thắt cổ chai và chấm điểm Trajectory Eval tự động.',
    syntaxBreakdown: [
      { token: 't0 = time.perf_counter()', meaningVi: 'Ghi mốc thời gian độ chính xác cao trước khi chạy công cụ' },
      { token: 'round((time.perf_counter() - t0) * 1000, 1)', meaningVi: 'Tính độ trễ thực thi theo mili-giây (ms) làm tròn 1 chữ số thập phân' },
      { token: 'trace.append({"step": ..., "thought": ..., "tool": ..., "latency_ms": ms})', meaningVi: 'Lưu bản ghi có cấu trúc để xuất sang Langfuse, Arize Phoenix hoặc bộ Eval' },
    ],
    aiConnectionVi:
      'Trong AI Engineering chuyên nghiệp, bạn không chỉ đánh giá câu trả lời cuối cùng mà còn chạy Trajectory Evaluation để kiểm tra Agent có chọn đúng tool và tối ưu số bước hay không.',
    memoryTipVi:
      'Muốn cải thiện Agent? Hãy ghi lại bộ tứ Trajectory: `step` + `thought` + `tool` + `latency_ms`!',
    vocabTerms: [
      { en: 'Agent Trajectory', vi: 'Quỹ đạo chuỗi bước suy luận và hành động của Agent' },
      { en: 'Trace Observability', vi: 'Giám sát chi tiết luồng thực thi từng bước' },
      { en: 'Trajectory Evaluation', vi: 'Đánh giá chất lượng lộ trình ra quyết định của Agent' },
    ],
  },
];
