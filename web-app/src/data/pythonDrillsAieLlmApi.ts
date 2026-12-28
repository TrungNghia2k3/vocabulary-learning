import type { CodeTypingDrill } from './pythonCodeDrillsData';

export const PYTHON_DRILLS_AIE_LLM_API: Omit<CodeTypingDrill, 'order'>[] = [
  // =========================================================================
  // LLM API MASTERY, PROMPT ENGINEERING, STRUCTURED OUTPUT & MULTIMODAL
  // 30 production-grade drills: aie-61 -> aie-90
  // =========================================================================
  {
    id: 'aie-61',
    track: 'ai-engineering',
    category: 'LLM API & SDK',
    title: 'Gọi Gemini bất đồng bộ với client.aio.models',
    titleEn: 'Async Gemini Call via client.aio',
    difficulty: 'Trung bình',
    promptVi: 'Dùng google-genai SDK mới nhất để viết hàm async gọi gemini-2.5-flash qua client.aio.models.generate_content và trả về resp.text.',
    code: `from google import genai
client = genai.Client()
async def ask_gemini(prompt: str) -> str:
    resp = await client.aio.models.generate_content(
        model="gemini-2.5-flash", contents=prompt
    )
    return resp.text`,
    outputPreview: `"RAG combines retrieval with generation..."`,
    conceptTitleVi: 'Async Client (client.aio) — Không chặn Event Loop trong Backend AI',
    conceptSummaryVi:
      'Trong FastAPI hoặc worker xử lý nhiều người dùng cùng lúc, gọi API đồng bộ sẽ làm đóng băng toàn bộ event loop. SDK `google-genai` cung cấp nhánh `client.aio` để `await` trực tiếp các lệnh gọi Gemini mà vẫn giữ server phản hồi mượt mà.',
    syntaxBreakdown: [
      { token: 'from google import genai', meaningVi: 'Import chuẩn từ SDK chính thức hiện hành google-genai' },
      { token: 'client = genai.Client()', meaningVi: 'Khởi tạo client thống nhất, tự động đọc GEMINI_API_KEY từ biến môi trường' },
      { token: 'await client.aio.models.generate_content(...)', meaningVi: 'Gọi model bất đồng bộ trên nhánh aio, nhường CPU trong lúc chờ mạng' },
    ],
    aiConnectionVi:
      'Mọi endpoint `/chat` hoặc `/agent` viết bằng FastAPI đều nên dùng `client.aio` để phục vụ hàng trăm kết nối đồng thời trên cùng một tiến trình.',
    memoryTipVi:
      'Đồng bộ là `client.models...`, còn bất đồng bộ chỉ cần chèn `.aio.` ở giữa: `client.aio.models...`!',
    vocabTerms: [
      { en: 'Asynchronous I/O', vi: 'Vào/ra bất đồng bộ' },
      { en: 'Event Loop Blocking', vi: 'Chặn vòng lặp sự kiện' },
      { en: 'Unified GenAI SDK', vi: 'Bộ SDK GenAI hợp nhất' },
    ],
  },
  {
    id: 'aie-62',
    track: 'ai-engineering',
    category: 'Structured Output',
    title: 'Schema Pydantic lồng nhau cho trích xuất hóa đơn',
    titleEn: 'Nested Pydantic Extraction Schema',
    difficulty: 'Trung bình',
    promptVi: 'Khai báo model Pydantic Item (name, price) và model Invoice lồng nhau chứa vendor cùng danh sách items: list[Item].',
    code: `from pydantic import BaseModel
class Item(BaseModel):
    name: str
    price: float
class Invoice(BaseModel):
    vendor: str
    items: list[Item]`,
    outputPreview: `Invoice(vendor='CloudCorp', items=[Item(name='GPU', price=49.0)])`,
    conceptTitleVi: 'Nested Schema giúp LLM trích xuất dữ liệu phân cấp chính xác',
    conceptSummaryVi:
      'Dữ liệu nghiệp vụ thực tế (hóa đơn, CV, hợp đồng) hiếm khi phẳng mà thường có danh sách con bên trong. Khai báo `items: list[Item]` bằng Pydantic cho phép truyền trực tiếp `Invoice` vào `response_schema` để LLM trả JSON lồng nhau chuẩn xác.',
    syntaxBreakdown: [
      { token: 'class Item(BaseModel):', meaningVi: 'Định nghĩa cấu trúc cho từng dòng sản phẩm gồm tên và đơn giá' },
      { token: 'class Invoice(BaseModel):', meaningVi: 'Model cha đại diện cho toàn bộ hóa đơn cần trích xuất' },
      { token: 'items: list[Item]', meaningVi: 'Trường danh sách các đối tượng Item lồng nhau, được Pydantic validate đệ quy' },
    ],
    aiConnectionVi:
      'Pipeline Document AI (trích xuất hóa đơn, phiếu nhập kho, bảng điểm) luôn dùng Nested Pydantic Schema để đổ thẳng kết quả LLM vào database quan hệ.',
    memoryTipVi:
      'Định nghĩa model con (`Item`) trước, rồi nhúng `list[Item]` vào model cha (`Invoice`)!',
    vocabTerms: [
      { en: 'Nested Schema', vi: 'Lược đồ lồng nhau' },
      { en: 'Structured Extraction', vi: 'Trích xuất dữ liệu có cấu trúc' },
      { en: 'Recursive Validation', vi: 'Kiểm định đệ quy' },
    ],
  },
  {
    id: 'aie-63',
    track: 'ai-engineering',
    category: 'Structured Output',
    title: 'Phân loại chặt chẽ vào Enum qua response_schema',
    titleEn: 'Strict Enum Classification via response_schema',
    difficulty: 'Trung bình',
    promptVi: 'Định nghĩa Sentiment(str, Enum) gồm POSITIVE/NEGATIVE và cấu hình types.GenerateContentConfig ép Gemini chỉ trả về một giá trị Enum.',
    code: `from enum import Enum
from google.genai import types
class Sentiment(str, Enum):
    POSITIVE = "positive"
    NEGATIVE = "negative"
cfg = types.GenerateContentConfig(response_mime_type="text/x.enum", response_schema=Sentiment)`,
    outputPreview: `positive`,
    conceptTitleVi: 'Constrained Decoding với Enum loại bỏ hoàn toàn nhãn tự chế',
    conceptSummaryVi:
      'Nếu chỉ nhắc trong prompt "trả về positive hoặc negative", LLM vẫn có thể đáp "Positive!" hoặc "The sentiment is positive". Khi truyền `Sentiment` vào `response_schema` cùng `response_mime_type="text/x.enum"`, bộ giải mã chỉ cho phép sinh đúng các nhãn hợp lệ.',
    syntaxBreakdown: [
      { token: 'class Sentiment(str, Enum):', meaningVi: 'Kế thừa đồng thời str và Enum giúp giá trị dễ so sánh và tuần tự hóa JSON' },
      { token: 'response_mime_type="text/x.enum"', meaningVi: 'Báo cho Gemini API trả thẳng chuỗi thuộc tập giá trị Enum đã khóa' },
      { token: 'response_schema=Sentiment', meaningVi: 'Khóa không gian đầu ra vào đúng các hằng số khai báo trong Sentiment' },
    ],
    aiConnectionVi:
      'Bộ định tuyến ý định (Intent Router), lọc nội dung độc hại và gắn nhãn ticket tự động đều dùng Enum schema để bảo đảm đầu ra 100% khớp switch/if phía sau.',
    memoryTipVi:
      'Muốn phân loại không bao giờ lệch nhãn? Dùng `class X(str, Enum)` + `text/x.enum`!',
    vocabTerms: [
      { en: 'Constrained Decoding', vi: 'Giải mã có ràng buộc' },
      { en: 'Enumeration (Enum)', vi: 'Kiểu liệt kê hằng số' },
      { en: 'Intent Classification', vi: 'Phân loại ý định' },
    ],
  },
  {
    id: 'aie-64',
    track: 'ai-engineering',
    category: 'Prompt Engineering',
    title: 'Bộ dựng Few-Shot Prompt từ cặp (Input, Output)',
    titleEn: 'Few-Shot Prompt Builder',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm build_few_shot nhận danh sách cặp (input, output) và câu query mới, ghép thành prompt theo mẫu Input/Output rõ ràng.',
    code: `def build_few_shot(examples: list[tuple[str, str]], query: str) -> str:
    blocks = [f"Input: {x}\\nOutput: {y}" for x, y in examples]
    blocks.append(f"Input: {query}\\nOutput:")
    return "\\n\\n".join(blocks)
print(build_few_shot([("Great!", "positive")], "Too slow"))`,
    outputPreview: `Input: Great!\nOutput: positive\n\nInput: Too slow\nOutput:`,
    conceptTitleVi: 'Few-Shot Prompting — Dạy định dạng và phong cách chỉ qua vài ví dụ',
    conceptSummaryVi:
      'Thay vì viết chỉ dẫn dài dòng dễ gây hiểu nhầm, cung cấp 2 đến 5 ví dụ mẫu `(Input, Output)` nhất quán giúp LLM bắt chước chính xác cấu trúc, giọng điệu và tiêu chí quyết định. Tách thành hàm builder giúp dễ kiểm thử và quản lý tập ví dụ động.',
    syntaxBreakdown: [
      { token: 'examples: list[tuple[str, str]]', meaningVi: 'Danh sách các cặp (đầu vào mẫu, đầu ra mong muốn)' },
      { token: '[f"Input: {x}\\nOutput: {y}" ...]', meaningVi: 'List comprehension định dạng đồng nhất từng ví dụ mẫu' },
      { token: '"\\n\\n".join(blocks)', meaningVi: 'Ngăn cách rõ ràng giữa các ví dụ và câu hỏi thật bằng dòng trống' },
    ],
    aiConnectionVi:
      'Trong hệ thống Dynamic Few-Shot, bạn truy xuất 3 ví dụ gần nhất từ Vector DB rồi đưa qua hàm builder này trước khi gọi Gemini.',
    memoryTipVi:
      'Kết thúc prompt bằng `"Output:"` bỏ trống để kích thích LLM điền tiếp đúng khuôn mẫu!',
    vocabTerms: [
      { en: 'Few-Shot Prompting', vi: 'Gợi ý kèm vài ví dụ mẫu' },
      { en: 'In-Context Learning', vi: 'Học ngay trong ngữ cảnh prompt' },
      { en: 'Prompt Template', vi: 'Khuôn mẫu câu lệnh' },
    ],
  },
  {
    id: 'aie-65',
    track: 'ai-engineering',
    category: 'Prompt Engineering',
    title: 'Tách thẻ <answer>...</answer> từ đầu ra Chain-of-Thought',
    titleEn: 'Extract <answer> Tag from CoT Output',
    difficulty: 'Trung bình',
    promptVi: 'Dùng re.search với cờ re.S để trích nội dung bên trong thẻ <answer>...</answer> từ chuỗi suy luận Chain-of-Thought của LLM.',
    code: `import re
def extract_answer(text: str) -> str:
    m = re.search(r"<answer>(.*?)</answer>", text, re.S)
    return m.group(1).strip() if m else text.strip()
print(extract_answer("<think>2+2=4</think><answer> 4 </answer>"))`,
    outputPreview: `4`,
    conceptTitleVi: 'XML Delimiters & Non-Greedy Regex tách riêng suy luận và kết quả cuối',
    conceptSummaryVi:
      'Khi cho LLM suy luận từng bước (Chain-of-Thought) trong thẻ `<think>` và đặt kết quả cuối trong `<answer>`, người dùng cuối chỉ nên nhìn thấy phần kết quả sạch. Dùng `.*?` (non-greedy) kết hợp `re.S` (DOTALL) cho phép bắt trọn nội dung kể cả khi đáp án có nhiều dòng.',
    syntaxBreakdown: [
      { token: 'r"<answer>(.*?)</answer>"', meaningVi: 'Nhóm bắt (.*?) khớp ngắn nhất giữa cặp thẻ mở và đóng' },
      { token: 're.S', meaningVi: 'Cờ DOTALL cho phép dấu chấm (.) khớp cả ký tự xuống dòng \\n' },
      { token: 'm.group(1).strip()', meaningVi: 'Lấy nội dung bên trong thẻ và cắt khoảng trắng thừa ở hai đầu' },
    ],
    aiConnectionVi:
      'Các pipeline chấm điểm (LLM-as-a-Judge) và bài toán suy luận toán/logic dùng cặp thẻ XML để lưu lại lập luận vào log nội bộ nhưng chỉ trả `<answer>` cho UI.',
    memoryTipVi:
      'Thiếu `re.S` thì regex sẽ trượt ngay khi đáp án có dấu xuống dòng; thiếu `?` trong `.*?` sẽ ăn tham quá đà!',
    vocabTerms: [
      { en: 'Chain-of-Thought (CoT)', vi: 'Chuỗi suy luận từng bước' },
      { en: 'Non-Greedy Match', vi: 'Khớp không tham lam' },
      { en: 'XML Delimiter', vi: 'Thẻ phân tách kiểu XML' },
    ],
  },
  {
    id: 'aie-66',
    track: 'ai-engineering',
    category: 'Structured Output',
    title: 'Gỡ bỏ Markdown code fence ```json trước khi json.loads()',
    titleEn: 'Strip Markdown JSON Fences Before Parsing',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm parse_llm_json dùng re.sub gỡ bỏ cặp dấu rào ```json ... ``` ở đầu/cuối chuỗi rồi gọi json.loads().',
    code: `import json, re
def parse_llm_json(raw: str) -> dict:
    clean = re.sub(r"^\`\`\`(?:json)?\\s*|\\s*\`\`\`$", "", raw.strip())
    return json.loads(clean)
print(parse_llm_json('\`\`\`json\\n{"ok": true}\\n\`\`\`'))`,
    outputPreview: `{'ok': True}`,
    conceptTitleVi: 'Làm sạch Markdown Fence phòng vệ lỗi JSONDecodeError',
    conceptSummaryVi:
      'Nhiều mô hình LLM có thói quen bọc JSON trong khối Markdown ```` ```json ... ``` ```` khiến `json.loads()` ném lỗi ngay lập tức. Một dòng `re.sub` gọn gàng giúp chuẩn hóa đầu ra trước khi giải mã, bảo vệ pipeline trước sự thiếu nhất quán của text sinh ra.',
    syntaxBreakdown: [
      { token: 'raw.strip()', meaningVi: 'Loại bỏ khoảng trắng và dòng trống thừa ở đầu và cuối trước khi khớp regex' },
      { token: 'r"^```(?:json)?\\s*|\\s*```$"', meaningVi: 'Xóa rào mở ``` (kèm hoặc không kèm json) ở đầu và rào đóng ``` ở cuối' },
      { token: 'json.loads(clean)', meaningVi: 'Chuyển chuỗi JSON đã làm sạch thành đối tượng dict Python' },
    ],
    aiConnectionVi:
      'Ngay cả khi dùng Structured Output, hàm phòng vệ này vẫn hữu ích khi tích hợp nhiều nhà cung cấp LLM khác nhau hoặc mô hình open-weights tự host.',
    memoryTipVi:
      'Dấu `^` khóa đầu chuỗi, `$` khóa cuối chuỗi, `(?:json)?` nghĩa là chữ `json` có cũng được mà không cũng xong!',
    vocabTerms: [
      { en: 'Code Fence', vi: 'Khối rào mã Markdown' },
      { en: 'Defensive Parsing', vi: 'Phân tích cú pháp phòng vệ' },
      { en: 'Deserialization', vi: 'Giải tuần tự hóa JSON' },
    ],
  },
  {
    id: 'aie-67',
    track: 'ai-engineering',
    category: 'Structured Output',
    title: 'Vòng lặp Self-Repair JSON khi giải mã thất bại',
    titleEn: 'Self-Repair JSON Retry Loop',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm parse_with_repair thử json.loads(raw); nếu gặp JSONDecodeError thì gửi kèm thông báo lỗi về ask_llm để sửa lại 1 lần rồi parse tiếp.',
    code: `import json
def parse_with_repair(raw: str, ask_llm) -> dict:
    try:
        return json.loads(raw)
    except json.JSONDecodeError as err:
        fixed = ask_llm(f"Fix invalid JSON ({err}): {raw}")
        return json.loads(fixed)`,
    outputPreview: `{'status': 'repaired'}`,
    conceptTitleVi: 'Self-Repair Pattern — Đưa chính thông báo lỗi ngược lại cho LLM tự vá',
    conceptSummaryVi:
      'Thay vì làm sập request khi LLM lỡ thiếu dấu phẩy hay ngoặc nhọn trong JSON, bạn bắt `JSONDecodeError` và gửi chính `err` kèm chuỗi lỗi để LLM sửa lại. Có ngữ cảnh lỗi cụ thể, xác suất sửa thành công ngay ở lần thử đầu thường trên 95%.',
    syntaxBreakdown: [
      { token: 'except json.JSONDecodeError as err:', meaningVi: 'Bắt riêng lỗi cú pháp JSON và giữ lại chi tiết vị trí dòng/cột lỗi' },
      { token: 'ask_llm(f"Fix invalid JSON ({err}): {raw}")', meaningVi: 'Cung cấp cả nguyên nhân lỗi lẫn dữ liệu gốc để LLM sửa chính xác' },
      { token: 'return json.loads(fixed)', meaningVi: 'Giải mã lại kết quả đã được tự sửa (giới hạn 1 lần để tránh vòng lặp tốn tiền)' },
    ],
    aiConnectionVi:
      'Các thư viện production như Instructor, PydanticAI hay LangGraph đều triển khai cơ chế reflection/self-repair tương tự cho cả JSON và Pydantic ValidationError.',
    memoryTipVi:
      'Luôn giới hạn số lần self-repair (1–2 lần) để tránh đốt token vô hạn khi input quá hỏng!',
    vocabTerms: [
      { en: 'Self-Repair Loop', vi: 'Vòng lặp tự sửa lỗi' },
      { en: 'Error Feedback', vi: 'Phản hồi thông tin lỗi' },
      { en: 'Structured Recovery', vi: 'Khôi phục đầu ra có cấu trúc' },
    ],
  },
  {
    id: 'aie-68',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Đếm số token trước khi gửi với count_tokens()',
    titleEn: 'Pre-Flight Token Counting with Gemini SDK',
    difficulty: 'Cơ bản',
    promptVi: 'Dùng client.models.count_tokens() của google-genai trên model gemini-2.5-flash để đo số token đầu vào trước khi sinh văn bản.',
    code: `from google import genai
client = genai.Client()
info = client.models.count_tokens(
    model="gemini-2.5-flash", contents="Summarize quarterly AI revenue."
)
print(f"Input tokens: {info.total_tokens}")`,
    outputPreview: `Input tokens: 6`,
    conceptTitleVi: 'Pre-Flight Token Check — Kiểm soát chi phí & giới hạn Context Window',
    conceptSummaryVi:
      'Ước lượng token bằng độ dài ký tự thường sai lệch mạnh với tiếng Việt, mã nguồn hay tệp đa phương thức. Gọi `client.models.count_tokens()` cho ra con số chính xác theo tokenizer của chính model Gemini trước khi bạn quyết định gửi, cắt gọn hay từ chối request.',
    syntaxBreakdown: [
      { token: 'client.models.count_tokens(...)', meaningVi: 'API đếm chính xác số token cho văn bản, ảnh, PDF hoặc hội thoại' },
      { token: 'model="gemini-2.5-flash"', meaningVi: 'Chỉ định đúng model vì mỗi dòng model có thể dùng bảng từ vựng khác nhau' },
      { token: 'info.total_tokens', meaningVi: 'Tổng số token đầu vào mà nội dung này sẽ tiêu tốn' },
    ],
    aiConnectionVi:
      'Hệ thống RAG doanh nghiệp dùng `count_tokens()` để kiểm tra tổng kích thước các đoạn văn bản truy xuất trước khi nhồi vào prompt, tránh lỗi vượt Context Window.',
    memoryTipVi:
      'Đo token trước khi gọi `generate_content` giống như cân hành lý trước khi lên máy bay!',
    vocabTerms: [
      { en: 'Tokenizer', vi: 'Bộ tách token' },
      { en: 'Context Window', vi: 'Cửa sổ ngữ cảnh tối đa' },
      { en: 'Pre-Flight Check', vi: 'Kiểm tra trước khi gửi' },
    ],
  },
  {
    id: 'aie-69',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Cắt gọn hội thoại theo ngân sách, giữ System Prompt & lượt mới nhất',
    titleEn: 'Budget-Aware Context Window Trimmer',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm trim_context luôn giữ system prompt và duyệt ngược danh sách turns để giữ tối đa các lượt hội thoại mới nhất nằm trong budget.',
    code: `def trim_context(system: str, turns: list[str], budget: int) -> list[str]:
    kept = []
    for msg in reversed(turns):
        if len(system) + sum(len(m) for m in kept) + len(msg) > budget:
            break
        kept.append(msg)
    return [system] + kept[::-1]`,
    outputPreview: `['You are helpful.', 'Latest user question', 'Latest answer']`,
    conceptTitleVi: 'Sliding Window Trimming bảo toàn chỉ dẫn gốc và ngữ cảnh gần nhất',
    conceptSummaryVi:
      'Cuộc trò chuyện kéo dài sẽ nhanh chóng vượt giới hạn token hoặc làm chi phí tăng vọt. Chiến lược tiêu chuẩn là ghim cố định `system` prompt ở đầu, duyệt ngược từ tin nhắn mới nhất để nạp cho đến khi chạm `budget`, rồi đảo ngược lại đúng thứ tự thời gian.',
    syntaxBreakdown: [
      { token: 'for msg in reversed(turns):', meaningVi: 'Duyệt từ lượt hội thoại mới nhất ngược về quá khứ' },
      { token: 'if ... > budget: break', meaningVi: 'Dừng ngay khi thêm tin nhắn cũ hơn sẽ vượt ngân sách, tránh đứt mạch hội thoại' },
      { token: '[system] + kept[::-1]', meaningVi: 'Gắn system prompt lên đầu và khôi phục thứ tự thời gian tăng dần bằng slice [::-1]' },
    ],
    aiConnectionVi:
      'Mọi chatbot production đều có tầng Context Manager chạy hàm cắt ngân sách tương tự trước mỗi lượt gọi LLM để giữ độ trễ và hóa đơn ổn định.',
    memoryTipVi:
      'Duyệt ngược `reversed(turns)` để nhặt tin mới trước, cuối cùng đảo lại `kept[::-1]` để đúng mạch chuyện!',
    vocabTerms: [
      { en: 'Context Budget', vi: 'Ngân sách ngữ cảnh' },
      { en: 'Sliding Window', vi: 'Cửa sổ trượt' },
      { en: 'System Prompt Pinning', vi: 'Ghim chỉ dẫn hệ thống' },
    ],
  },
  {
    id: 'aie-70',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Bộ định tuyến Model động (Flash cho dễ, Pro cho khó)',
    titleEn: 'Dynamic Model Router (Flash vs Pro)',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm route_model chọn gemini-2.5-pro khi cần suy luận sâu hoặc query dài hơn 400 ký tự, ngược lại chọn gemini-2.5-flash.',
    code: `def route_model(query: str, needs_reasoning: bool = False) -> str:
    if needs_reasoning or len(query) > 400:
        return "gemini-2.5-pro"
    return "gemini-2.5-flash"
print(route_model("Define RAG"), route_model("Design system", True))`,
    outputPreview: `gemini-2.5-flash gemini-2.5-pro`,
    conceptTitleVi: 'Model Routing — Cân bằng vàng giữa Chi phí, Độ trễ và Độ thông minh',
    conceptSummaryVi:
      'Dùng model lớn nhất cho mọi câu hỏi đơn giản gây lãng phí lớn về chi phí và độ trễ. Kiến trúc Model Routing phân luồng 80% tác vụ nhanh (tóm tắt, phân loại, FAQ) sang `gemini-2.5-flash` và chỉ đẩy 20% tác vụ phức tạp sang `gemini-2.5-pro`.',
    syntaxBreakdown: [
      { token: 'needs_reasoning: bool = False', meaningVi: 'Cờ nghiệp vụ đánh dấu tác vụ đòi hỏi suy luận nhiều bước hoặc viết kiến trúc' },
      { token: 'len(query) > 400', meaningVi: 'Heuristic đơn giản nhận diện yêu cầu dài và giàu ngữ cảnh cần model mạnh hơn' },
      { token: '"gemini-2.5-flash" / "gemini-2.5-pro"', meaningVi: 'Hai tầng model chính trong hệ sinh thái Gemini: tối ưu tốc độ vs tối ưu suy luận' },
    ],
    aiConnectionVi:
      'Model Routing giúp nhiều hệ thống AI thực tế giảm 60–80% chi phí API mỗi tháng mà hầu như không giảm chất lượng trải nghiệm người dùng.',
    memoryTipVi:
      'Quy tắc 80/20 trong AI Ops: mặc định đi đường `flash`, chỉ nâng hạng lên `pro` khi thật sự cần!',
    vocabTerms: [
      { en: 'Model Routing', vi: 'Định tuyến mô hình' },
      { en: 'Latency-Cost Tradeoff', vi: 'Đánh đổi độ trễ và chi phí' },
      { en: 'Tiered Inference', vi: 'Suy luận phân tầng' },
    ],
  },
  {
    id: 'aie-71',
    track: 'ai-engineering',
    category: 'LLM API & SDK',
    title: 'Tóm tắt hàng loạt có giới hạn đồng thời bằng asyncio.Semaphore',
    titleEn: 'Bounded Batch Summarization with Semaphore',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm async summarize_batch dùng asyncio.Semaphore(4) kết hợp asyncio.gather để tóm tắt nhiều tài liệu song song mà không vượt rate limit.',
    code: `import asyncio
async def summarize_batch(docs: list[str], summarize) -> list[str]:
    sem = asyncio.Semaphore(4)
    async def run(doc: str) -> str:
        async with sem:
            return await summarize(doc)
    return await asyncio.gather(*(run(d) for d in docs))`,
    outputPreview: `['Summary 1', 'Summary 2', 'Summary 3', 'Summary 4', 'Summary 5']`,
    conceptTitleVi: 'Concurrency Limiting với Semaphore tránh lỗi 429 Too Many Requests',
    conceptSummaryVi:
      'Gọi `asyncio.gather` không giới hạn trên 500 tài liệu sẽ lập tức bị API trả lỗi 429 (Rate Limit) hoặc nghẽn socket. `asyncio.Semaphore(4)` hoạt động như 4 chiếc vé thông hành: tại mỗi thời điểm chỉ có tối đa 4 request chạy song song, xong cái nào mới thả vé cho cái tiếp theo.',
    syntaxBreakdown: [
      { token: 'sem = asyncio.Semaphore(4)', meaningVi: 'Khởi tạo bộ đếm giới hạn tối đa 4 tác vụ chạy đồng thời' },
      { token: 'async with sem:', meaningVi: 'Xin vé trước khi gọi API và tự động trả vé khi khối lệnh kết thúc (kể cả khi lỗi)' },
      { token: 'asyncio.gather(*(run(d) for d in docs))', meaningVi: 'Khởi chạy toàn bộ danh sách coroutine và thu về kết quả đúng thứ tự ban đầu' },
    ],
    aiConnectionVi:
      'Khi đánh chỉ mục tài liệu RAG, chạy bộ đánh giá (Evals) 200 câu hỏi hay gán nhãn dữ liệu hàng loạt, Semaphore luôn là mẫu chuẩn bắt buộc.',
    memoryTipVi:
      '`gather` cho bạn tốc độ, còn `Semaphore` giữ cho API của bạn không bị khóa vì 429!',
    vocabTerms: [
      { en: 'Semaphore', vi: 'Đèn tín hiệu giới hạn đồng thời' },
      { en: 'Rate Limiting', vi: 'Giới hạn tần suất gọi API' },
      { en: 'Bounded Concurrency', vi: 'Đồng thời có kiểm soát' },
    ],
  },
  {
    id: 'aie-72',
    track: 'ai-engineering',
    category: 'LLM API & SDK',
    title: 'Bộ gom Stream: vừa yield từng chunk vừa lưu trọn văn bản để log',
    titleEn: 'Streaming Chunk Accumulator & Logger',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết generator stream_and_log duyệt từng chunk trong stream, lưu delta vào danh sách, yield ngay cho client rồi gọi log_fn khi hoàn tất.',
    code: `def stream_and_log(stream, log_fn):
    parts = []
    for chunk in stream:
        delta = chunk.text or ""
        parts.append(delta)
        yield delta
    log_fn("".join(parts))`,
    outputPreview: `yields 'Hello ', 'world!' -> logs 'Hello world!'`,
    conceptTitleVi: 'Tee Stream Pattern — Tối ưu TTFT cho người dùng mà không mất Telemetry',
    conceptSummaryVi:
      'Khi trả phản hồi dạng streaming (SSE) để giảm thời gian thấy chữ đầu tiên (TTFT), backend vẫn cần lưu toàn bộ câu trả lời cuối vào database hoặc hệ thống trace. Dùng generator vừa `yield delta` ngay lập tức, vừa tích lũy vào list `parts` rồi `"".join(parts)` sau vòng lặp là cách sạch và tiết kiệm bộ nhớ nhất.',
    syntaxBreakdown: [
      { token: 'delta = chunk.text or ""', meaningVi: 'Phòng trường hợp chunk cuối chỉ chứa metadata mà không có text (None)' },
      { token: 'parts.append(delta)', meaningVi: 'Gom mảnh vào list O(1) thay vì cộng chuỗi += liên tục gây tốn bộ nhớ' },
      { token: 'yield delta', meaningVi: 'Đẩy ngay từng phần văn bản ra cho UI hiển thị theo thời gian thực' },
    ],
    aiConnectionVi:
      'Mọi FastAPI `StreamingResponse` kết hợp lưu lịch sử chat hoặc gửi trace lên Langfuse/OpenTelemetry đều dùng đúng mẫu accumulator này.',
    memoryTipVi:
      'Đừng cộng chuỗi trong vòng lặp (`full += delta`); hãy `append` vào list rồi `"".join(parts)` ở cuối!',
    vocabTerms: [
      { en: 'Time to First Token (TTFT)', vi: 'Độ trễ tới token đầu tiên' },
      { en: 'Generator Function', vi: 'Hàm sinh luồng dữ liệu (yield)' },
      { en: 'Stream Accumulation', vi: 'Tích lũy luồng dữ liệu' },
    ],
  },
  {
    id: 'aie-73',
    track: 'ai-engineering',
    category: 'Multimodal API',
    title: 'Gửi ảnh dạng bytes trực tiếp cho Gemini với Part.from_bytes',
    titleEn: 'Multimodal Image Bytes Input',
    difficulty: 'Trung bình',
    promptVi: 'Tạo đối tượng ảnh bằng types.Part.from_bytes(data=img_bytes, mime_type="image/jpeg") và gửi kèm câu hỏi cho gemini-2.5-flash.',
    code: `from google import genai
from google.genai import types
client = genai.Client()
img_part = types.Part.from_bytes(data=img_bytes, mime_type="image/jpeg")
resp = client.models.generate_content(
    model="gemini-2.5-flash", contents=[img_part, "Describe this chart"]
)`,
    outputPreview: `"The bar chart shows Q4 revenue rising 32%..."`,
    conceptTitleVi: 'Inline Multimodal Parts — Gửi trực tiếp bytes ảnh không cần mã hóa Base64 thủ công',
    conceptSummaryVi:
      'Với SDK `google-genai`, bạn không cần tự encode Base64 hay dựng payload JSON phức tạp. Chỉ cần gói buffer ảnh bằng `types.Part.from_bytes` kèm `mime_type` chính xác rồi đặt chung với câu prompt văn bản trong danh sách `contents`.',
    syntaxBreakdown: [
      { token: 'types.Part.from_bytes(data=..., mime_type="image/jpeg")', meaningVi: 'Đóng gói dữ liệu nhị phân ảnh thành một phần đa phương thức chuẩn SDK' },
      { token: 'contents=[img_part, "Describe this chart"]', meaningVi: 'Truyền kết hợp hình ảnh và câu lệnh văn bản trong cùng một danh sách' },
      { token: 'model="gemini-2.5-flash"', meaningVi: 'Gemini hỗ trợ native multimodal, đọc hiểu trực tiếp ảnh chụp màn hình và biểu đồ' },
    ],
    aiConnectionVi:
      'Dùng cho OCR hóa đơn, phân tích biểu đồ tài chính, kiểm tra lỗi giao diện UI tự động hoặc đọc ảnh người dùng upload trực tiếp từ FastAPI `UploadFile`.',
    memoryTipVi:
      'Ảnh/file nhỏ (<20MB) đi thẳng qua `types.Part.from_bytes`, nhớ khai báo đúng `mime_type`!',
    vocabTerms: [
      { en: 'Multimodal Input', vi: 'Đầu vào đa phương thức' },
      { en: 'MIME Type', vi: 'Kiểu định dạng tệp (MIME)' },
      { en: 'Binary Payload', vi: 'Dữ liệu nhị phân (bytes)' },
    ],
  },
  {
    id: 'aie-74',
    track: 'ai-engineering',
    category: 'Multimodal API',
    title: 'Đọc và trích xuất trực tiếp tệp PDF bằng Multimodal API',
    titleEn: 'Multimodal PDF Document Understanding',
    difficulty: 'Trung bình',
    promptVi: 'Đóng gói pdf_bytes bằng types.Part.from_bytes(..., mime_type="application/pdf") và yêu cầu gemini-2.5-flash trích xuất các điều khoản chính.',
    code: `from google import genai
from google.genai import types
client = genai.Client()
pdf_part = types.Part.from_bytes(data=pdf_bytes, mime_type="application/pdf")
resp = client.models.generate_content(
    model="gemini-2.5-flash", contents=[pdf_part, "Extract key clauses"]
)`,
    outputPreview: `"1. Payment due within 30 days. 2. Auto-renewal notice..."`,
    conceptTitleVi: 'Native PDF Understanding — Bỏ qua tầng OCR rời rạc dễ vỡ bảng biểu',
    conceptSummaryVi:
      'Gemini có thể đọc trực tiếp tệp PDF (bao gồm cả văn bản, bảng biểu, chữ ký và sơ đồ) như một đầu vào đa phương thức tự nhiên. Điều này giúp giảm mạnh độ phức tạp so với pipeline truyền thống phải tách trang, chạy OCR rồi ghép lại từng cột.',
    syntaxBreakdown: [
      { token: 'mime_type="application/pdf"', meaningVi: 'Báo cho Gemini phân tích trực tiếp cấu trúc tài liệu PDF thay vì coi là text thô' },
      { token: 'types.Part.from_bytes(data=pdf_bytes, ...)', meaningVi: 'Đóng gói toàn bộ byte của file PDF để gửi inline trong request' },
      { token: 'contents=[pdf_part, "Extract key clauses"]', meaningVi: 'Kết hợp tệp tài liệu với chỉ dẫn trích xuất nghiệp vụ cụ thể' },
    ],
    aiConnectionVi:
      'Rất hiệu quả cho LegalTech (soát hợp đồng), FinTech (đọc báo cáo tài chính có nhiều bảng phức tạp) và xử lý tệp âm thanh (`audio/mp3`) theo đúng cùng một mẫu API.',
    memoryTipVi:
      'Đổi mỗi `mime_type` (`image/jpeg`, `application/pdf`, `audio/mp3`) là bạn xử lý được đủ mọi định dạng với cùng hàm `Part.from_bytes`!',
    vocabTerms: [
      { en: 'Native Document Understanding', vi: 'Đọc hiểu tài liệu gốc trực tiếp' },
      { en: 'Inline Bytes Part', vi: 'Phần dữ liệu nhị phân gửi kèm trực tiếp' },
      { en: 'Clause Extraction', vi: 'Trích xuất điều khoản' },
    ],
  },
  {
    id: 'aie-75',
    track: 'ai-engineering',
    category: 'Prompt Engineering',
    title: 'Nén lịch sử hội thoại tự động (Rolling Summary) khi vượt 10 lượt',
    titleEn: 'Rolling Conversation Summary Trigger',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm compact_history: nếu len(history) > 10 thì tóm tắt các lượt cũ thành 1 bản ghi Summary và giữ nguyên 4 lượt gần nhất.',
    code: `def compact_history(history: list[str], summarize) -> list[str]:
    if len(history) <= 10:
        return history
    old, recent = history[:-4], history[-4:]
    summary = f"Summary: {summarize(old)}"
    return [summary] + recent`,
    outputPreview: `['Summary: User asked about pricing...', 'turn 8', 'turn 9', 'turn 10', 'turn 11']`,
    conceptTitleVi: 'Rolling Summary Memory — Giữ trí nhớ dài hạn mà không phình Context',
    conceptSummaryVi:
      'Nếu chỉ cắt bỏ tin nhắn cũ, chatbot sẽ quên sạch thông tin người dùng nói từ đầu phiên (tên, yêu cầu, ràng buộc). Kỹ thuật Rolling Summary kích hoạt khi lịch sử vượt ngưỡng (ví dụ 10 lượt): nén phần cũ thành một đoạn tóm tắt ngắn và giữ nguyên vẹn vài lượt gần nhất để mạch chat tự nhiên.',
    syntaxBreakdown: [
      { token: 'if len(history) <= 10: return history', meaningVi: 'Guard clause: chưa chạm ngưỡng thì không tốn thêm một lượt gọi LLM tóm tắt' },
      { token: 'history[:-4], history[-4:]', meaningVi: 'Slicing tách phần lịch sử cũ cần nén và 4 tin nhắn gần nhất cần giữ nguyên' },
      { token: '[summary] + recent', meaningVi: 'Ghép bản tóm tắt lên đầu danh sách lượt gần nhất để tạo bộ nhớ gọn nhẹ' },
    ],
    aiConnectionVi:
      'Đây là kiến trúc bộ nhớ cốt lõi trong các trợ lý lập trình dài phiên và agent chăm sóc khách hàng cần nhớ bối cảnh xuyên suốt hàng chục lượt hỏi đáp.',
    memoryTipVi:
      'Cặp slice kinh điển của Python: `history[:-4]` là "tất cả trừ 4 phần tử cuối", còn `history[-4:]` là "đúng 4 phần tử cuối"!',
    vocabTerms: [
      { en: 'Rolling Summary', vi: 'Tóm tắt cuộn liên tục' },
      { en: 'Context Compaction', vi: 'Nén ngữ cảnh hội thoại' },
      { en: 'Conversation Memory', vi: 'Bộ nhớ hội thoại' },
    ],
  },
  {
    id: 'aie-76',
    track: 'ai-engineering',
    category: 'Prompt Engineering',
    title: 'Sổ đăng ký Prompt có phiên bản (Versioned Prompt Registry)',
    titleEn: 'Versioned Prompt Registry',
    difficulty: 'Cơ bản',
    promptVi: 'Tạo dict PROMPTS lưu nhiều phiên bản prompt (extract_v1, extract_v2) và hàm render_prompt định dạng theo phiên bản được chọn.',
    code: `PROMPTS = {
    "extract_v1": "Extract entities from: {text}",
    "extract_v2": "Return JSON entities only for: {text}",
}
def render_prompt(version: str, text: str) -> str:
    return PROMPTS[version].format(text=text)
print(render_prompt("extract_v2", "Invoice #42"))`,
    outputPreview: `Return JSON entities only for: Invoice #42`,
    conceptTitleVi: 'Prompt Versioning — Quản lý câu lệnh như mã nguồn có kiểm soát phiên bản',
    conceptSummaryVi:
      'Sửa prompt trực tiếp ngay trong hàm nghiệp vụ khiến bạn không thể so sánh A/B hay quay lui (rollback) khi chất lượng giảm. Gom toàn bộ mẫu vào Prompt Registry có gắn mã phiên bản (`v1`, `v2`) giúp theo dõi chính xác phiên bản nào tạo ra kết quả tốt nhất trên tập eval.',
    syntaxBreakdown: [
      { token: 'PROMPTS = {"extract_v1": ..., "extract_v2": ...}', meaningVi: 'Kho lưu trữ trung tâm ánh xạ tên phiên bản tới khuôn mẫu prompt' },
      { token: 'PROMPTS[version].format(text=text)', meaningVi: 'Nạp phiên bản cụ thể và điền biến đầu vào theo tên placeholder {text}' },
      { token: 'render_prompt("extract_v2", ...)', meaningVi: 'Cho phép chuyển đổi phiên bản qua cấu hình/feature flag mà không sửa logic chính' },
    ],
    aiConnectionVi:
      'Trong hệ thống lớn, registry này được nâng cấp thành tệp YAML/Git hoặc lưu trên Langfuse/PromptLayer kèm mã phiên bản ghi vào mọi bản ghi log.',
    memoryTipVi:
      'Đừng bao giờ ghi đè prompt cũ đang chạy ổn — hãy tạo thêm khóa `_v2` rồi chạy đánh giá so sánh!',
    vocabTerms: [
      { en: 'Prompt Registry', vi: 'Kho quản lý câu lệnh' },
      { en: 'Prompt Versioning', vi: 'Đánh phiên bản prompt' },
      { en: 'A/B Testing', vi: 'Thử nghiệm so sánh A/B' },
    ],
  },
  {
    id: 'aie-77',
    track: 'ai-engineering',
    category: 'LLM API & SDK',
    title: 'Cấu hình tham số lấy mẫu (temperature, top_p, max_output_tokens)',
    titleEn: 'Sampling Parameters Configuration',
    difficulty: 'Cơ bản',
    promptVi: 'Khởi tạo types.GenerateContentConfig với temperature=0.2, top_p=0.9 và max_output_tokens=512 rồi in ra các tham số.',
    code: `from google.genai import types
cfg = types.GenerateContentConfig(
    temperature=0.2,
    top_p=0.9,
    max_output_tokens=512,
)
print(cfg.temperature, cfg.top_p, cfg.max_output_tokens)`,
    outputPreview: `0.2 0.9 512`,
    conceptTitleVi: 'Kiểm soát độ ngẫu nhiên và trần độ dài đầu ra của LLM',
    conceptSummaryVi:
      '`temperature` điều chỉnh độ sáng tạo (thấp = ổn định, sát thực tế; cao = đa dạng), `top_p` (nucleus sampling) chỉ lấy mẫu trong nhóm token có tổng xác suất tích lũy đạt ngưỡng, còn `max_output_tokens` đặt trần chi phí và ngăn mô hình viết lan man.',
    syntaxBreakdown: [
      { token: 'temperature=0.2', meaningVi: 'Mức nhiệt thấp phù hợp trích xuất dữ liệu, viết code và RAG cần độ chính xác cao' },
      { token: 'top_p=0.9', meaningVi: 'Chỉ xét các ứng viên token hàng đầu có tổng xác suất đạt 90%' },
      { token: 'max_output_tokens=512', meaningVi: 'Giới hạn cứng độ dài phản hồi để bảo vệ ngân sách và độ trễ' },
    ],
    aiConnectionVi:
      'Tác vụ trích xuất JSON hoặc SQL thường đặt `temperature=0.0–0.2`, còn viết nội dung marketing hay brainstorm ý tưởng đặt `0.7–1.0`.',
    memoryTipVi:
      'Cần chuẩn xác -> hạ nhiệt (`temperature` thấp); cần sáng tạo -> tăng nhiệt!',
    vocabTerms: [
      { en: 'Temperature', vi: 'Tham số độ ngẫu nhiên (nhiệt độ)' },
      { en: 'Nucleus Sampling (top_p)', vi: 'Lấy mẫu hạt nhân theo xác suất tích lũy' },
      { en: 'Max Output Tokens', vi: 'Giới hạn token đầu ra tối đa' },
    ],
  },
  {
    id: 'aie-78',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Trích xuất thông số tiêu thụ token từ usage_metadata',
    titleEn: 'Extract Token Usage Metadata',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm get_usage(resp) đọc prompt_token_count, candidates_token_count và total_token_count từ resp.usage_metadata kèm giá trị mặc định 0.',
    code: `def get_usage(resp) -> dict:
    meta = resp.usage_metadata
    return {
        "in_tokens": meta.prompt_token_count or 0,
        "out_tokens": meta.candidates_token_count or 0,
        "total": meta.total_token_count or 0,
    }`,
    outputPreview: `{'in_tokens': 142, 'out_tokens': 85, 'total': 227}`,
    conceptTitleVi: 'Token Telemetry — Nền tảng của tính giá và giám sát chi phí AI',
    conceptSummaryVi:
      'Giá API LLM luôn tính riêng cho token đầu vào (`prompt_token_count`) và token đầu ra (`candidates_token_count`, thường đắt hơn nhiều lần). Trích xuất đều đặn `usage_metadata` kèm fallback `or 0` giúp bảng theo dõi chi phí không bao giờ bị lỗi `TypeError` khi cộng dồn.',
    syntaxBreakdown: [
      { token: 'resp.usage_metadata', meaningVi: 'Đối tượng thống kê token chuẩn trả về trong mọi phản hồi của google-genai' },
      { token: 'meta.prompt_token_count or 0', meaningVi: 'Số token đầu vào, tự quy về 0 nếu trường giá trị là None' },
      { token: 'meta.candidates_token_count or 0', meaningVi: 'Số token mà mô hình đã sinh ra ở phần trả lời' },
    ],
    aiConnectionVi:
      'Mọi AI Gateway và hệ thống tính cước SaaS đều lưu cặp `in_tokens`/`out_tokens` vào database sau mỗi request để tính hóa đơn và cảnh báo bất thường.',
    memoryTipVi:
      'Trong Gemini SDK: đầu vào là `prompt_token_count`, đầu ra là `candidates_token_count`!',
    vocabTerms: [
      { en: 'Usage Metadata', vi: 'Siêu dữ liệu mức sử dụng' },
      { en: 'Input/Output Tokens', vi: 'Token đầu vào và đầu ra' },
      { en: 'Cost Attribution', vi: 'Phân bổ chi phí theo người dùng' },
    ],
  },
  {
    id: 'aie-79',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Giới hạn hạn mức token hằng ngày theo từng người dùng',
    titleEn: 'Per-User Daily Token Quota Enforcer',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm check_quota cộng dồn token theo user_id; nếu vượt limit thì ném ValueError("Quota exceeded"), ngược lại cập nhật mức tiêu thụ.',
    code: `def check_quota(usage: dict[str, int], user_id: str, tokens: int, limit: int = 50000):
    new_total = usage.get(user_id, 0) + tokens
    if new_total > limit:
        raise ValueError("Quota exceeded")
    usage[user_id] = new_total
    return new_total`,
    outputPreview: `1200  # or raises ValueError: Quota exceeded`,
    conceptTitleVi: 'Quota Enforcement — Chặn kịch bản một người dùng đốt sạch ngân sách API',
    conceptSummaryVi:
      'Chỉ một script lặp vô hạn hoặc người dùng lạm dụng có thể làm hóa đơn LLM tăng hàng nghìn đô trong một đêm. Kiểm tra và cộng dồn hạn mức theo `user_id` (lưu trong Redis theo khóa `user:YYYY-MM-DD` ở production) giúp chặn sớm ngay khi vượt ngưỡng.',
    syntaxBreakdown: [
      { token: 'usage.get(user_id, 0) + tokens', meaningVi: 'Tính trước tổng mới mà chưa ghi đè vào bảng theo dõi' },
      { token: 'if new_total > limit: raise ValueError(...)', meaningVi: 'Từ chối yêu cầu ngay trước khi tiêu tốn thêm chi phí LLM' },
      { token: 'usage[user_id] = new_total', meaningVi: 'Chỉ ghi nhận mức tiêu thụ mới sau khi đã vượt qua bước kiểm tra' },
    ],
    aiConnectionVi:
      'Các gói Free/Pro của ứng dụng AI đều dựa trên bộ kiểm soát quota theo ngày/tháng như thế này để bảo vệ biên lợi nhuận.',
    memoryTipVi:
      'Luôn tính `new_total` và kiểm tra `> limit` TRƯỚC khi ghi ngược vào `usage[user_id]`!',
    vocabTerms: [
      { en: 'Token Quota', vi: 'Hạn mức token' },
      { en: 'Cost Guardrail', vi: 'Hàng rào bảo vệ chi phí' },
      { en: 'Multi-Tenant Metering', vi: 'Đo đếm theo từng khách hàng' },
    ],
  },
  {
    id: 'aie-80',
    track: 'ai-engineering',
    category: 'LLM API & SDK',
    title: 'Giao diện LLMProvider độc lập nhà cung cấp bằng typing.Protocol',
    titleEn: 'Provider-Agnostic LLM Interface with Protocol',
    difficulty: 'Thực chiến AI',
    promptVi: 'Định nghĩa Protocol LLMProvider có phương thức generate(prompt, model) và viết hàm run_task nhận bất kỳ provider nào tuân thủ giao diện này.',
    code: `from typing import Protocol
class LLMProvider(Protocol):
    def generate(self, prompt: str, model: str) -> str: ...
def run_task(provider: LLMProvider, prompt: str) -> str:
    return provider.generate(prompt, model="gemini-2.5-flash")`,
    outputPreview: `"Provider response string"`,
    conceptTitleVi: 'Dependency Inversion với Protocol giúp đổi nhà cung cấp LLM không sửa nghiệp vụ',
    conceptSummaryVi:
      'Hệ sinh thái AI thay đổi cực nhanh: hôm nay bạn dùng Gemini, ngày mai cần thêm model dự phòng hoặc mock provider để chạy unit test không tốn tiền. `typing.Protocol` cho phép định nghĩa hợp đồng (structural subtyping) để mọi lớp có hàm `generate()` đều lắp vừa mà không cần kế thừa cứng.',
    syntaxBreakdown: [
      { token: 'class LLMProvider(Protocol):', meaningVi: 'Khai báo giao diện cấu trúc (duck typing có kiểm tra tĩnh bằng mypy/pyright)' },
      { token: 'def generate(self, prompt: str, model: str) -> str: ...', meaningVi: 'Chữ ký chuẩn mà mọi adapter (Gemini, OpenAI, Mock) phải đáp ứng' },
      { token: 'provider: LLMProvider', meaningVi: 'Hàm nghiệp vụ chỉ phụ thuộc vào giao diện thay vì SDK cụ thể' },
    ],
    aiConnectionVi:
      'Khi viết unit test cho Agent hoặc RAG, bạn chỉ cần truyền vào một `FakeLLMProvider` tuân thủ `LLMProvider` để test chạy tức thì, xác định 100% và miễn phí.',
    memoryTipVi:
      '`Protocol` giúp bạn vừa giữ được sự linh hoạt của Python, vừa dễ dàng thay thế LLM thật bằng Mock khi test!',
    vocabTerms: [
      { en: 'Provider-Agnostic', vi: 'Độc lập nhà cung cấp' },
      { en: 'Structural Subtyping (Protocol)', vi: 'Kiểu con theo cấu trúc' },
      { en: 'Dependency Injection', vi: 'Tiêm phụ thuộc' },
    ],
  },
  {
    id: 'aie-81',
    track: 'ai-engineering',
    category: 'LLM API & SDK',
    title: 'Xuất tệp yêu cầu hàng loạt định dạng JSONL cho Batch API',
    titleEn: 'Batch API JSONL Request Writer',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm write_batch_jsonl duyệt danh sách prompts, đóng gói mỗi dòng thành {"key": "req-i", "prompt": ...} và ghi từng dòng JSONL.',
    code: `import json
def write_batch_jsonl(path: str, prompts: list[str]) -> None:
    with open(path, "w", encoding="utf-8") as f:
        for idx, prompt in enumerate(prompts):
            row = {"key": f"req-{idx}", "prompt": prompt}
            f.write(json.dumps(row, ensure_ascii=False) + "\\n")`,
    outputPreview: `{"key": "req-0", "prompt": "Summarize A"}\n{"key": "req-1", "prompt": "Summarize B"}`,
    conceptTitleVi: 'JSONL (JSON Lines) — Định dạng chuẩn cho Batch Inference giá rẻ & Dataset Eval',
    conceptSummaryVi:
      'Với các tác vụ không cần phản hồi tức thì (gắn nhãn 100.000 bài viết, tạo dữ liệu huấn luyện), Batch API thường giảm tới 50% chi phí so với gọi realtime. Tệp JSONL lưu mỗi bản ghi trên đúng 1 dòng nên có thể đọc/ghi luồng (streaming) hàng gigabyte mà không tràn RAM.',
    syntaxBreakdown: [
      { token: 'open(path, "w", encoding="utf-8")', meaningVi: 'Mở tệp với bảng mã UTF-8 chuẩn, tránh lỗi ký tự tiếng Việt trên Windows' },
      { token: 'enumerate(prompts)', meaningVi: 'Tạo chỉ số tự tăng idx để gắn mã định danh key giúp khớp kết quả sau khi chạy batch' },
      { token: 'json.dumps(row, ensure_ascii=False) + "\\n"', meaningVi: 'Giữ nguyên chữ tiếng Việt đọc được và kết thúc mỗi bản ghi bằng đúng một dấu xuống dòng' },
    ],
    aiConnectionVi:
      'JSONL là định dạng phổ quát của AI Engineering: dùng cho Gemini Batch API, bộ dữ liệu fine-tuning, và tệp log đánh giá mô hình.',
    memoryTipVi:
      'Luôn nhớ hai thứ khi ghi JSONL tiếng Việt: `encoding="utf-8"` và `ensure_ascii=False`!',
    vocabTerms: [
      { en: 'JSON Lines (JSONL)', vi: 'Định dạng mỗi dòng một JSON' },
      { en: 'Batch Inference', vi: 'Suy luận hàng loạt ngoại tuyến' },
      { en: 'Request Correlation Key', vi: 'Khóa đối chiếu yêu cầu' },
    ],
  },
  {
    id: 'aie-82',
    track: 'ai-engineering',
    category: 'Structured Output',
    title: 'Trích xuất & kiểm định thẻ trích dẫn [1], [2] trong câu trả lời RAG',
    titleEn: 'Inline Citation Tag Validator',
    difficulty: 'Trung bình',
    promptVi: 'Dùng re.findall(r"\\[(\\d+)\\]", answer) để lấy toàn bộ chỉ số trích dẫn và trả về danh sách các chỉ số không hợp lệ (ngoài khoảng 1..num_docs).',
    code: `import re
def invalid_citations(answer: str, num_docs: int) -> list[int]:
    cited = [int(x) for x in re.findall(r"\\[(\\d+)\\]", answer)]
    return [c for c in cited if c < 1 or c > num_docs]
print(invalid_citations("See [1] and [9].", num_docs=3))`,
    outputPreview: `[9]`,
    conceptTitleVi: 'Citation Validation — Bắt tại trận lỗi bịa nguồn (Hallucinated Citations)',
    conceptSummaryVi:
      'Trong hệ thống RAG có trích dẫn nguồn kiểu `[1]`, `[2]`, đôi khi LLM vẫn bịa ra số `[9]` dù bạn chỉ nạp 3 tài liệu. Dùng regex trích tất cả chỉ số ngoặc vuông và kiểm tra biên `1 <= c <= num_docs` là lớp kiểm định cực nhanh giúp phát hiện ảo giác nguồn ngay trước khi hiển thị cho người dùng.',
    syntaxBreakdown: [
      { token: 'r"\\[(\\d+)\\]"', meaningVi: 'Khớp cặp ngoặc vuông thật \\[ \\] và bắt nhóm chữ số (\\d+) bên trong' },
      { token: 're.findall(...)', meaningVi: 'Trả về danh sách mọi chuỗi số trích dẫn xuất hiện trong câu trả lời' },
      { token: 'if c < 1 or c > num_docs', meaningVi: 'Lọc ra mọi chỉ số trích dẫn vượt ngoài tập tài liệu thực tế đã cung cấp' },
    ],
    aiConnectionVi:
      'Các sản phẩm tìm kiếm AI (như Perplexity hay trợ lý nội bộ doanh nghiệp) đều chạy kiểm định trích dẫn hậu kỳ để biến `[1]` thành link bấm được và loại bỏ trích dẫn ma.',
    memoryTipVi:
      'Trong regex, `[` là tập ký tự nên muốn tìm dấu ngoặc vuông thật phải thoát bằng `\\[` và `\\]`!',
    vocabTerms: [
      { en: 'Inline Citation', vi: 'Trích dẫn nguồn trực tiếp trong câu' },
      { en: 'Citation Hallucination', vi: 'Ảo giác bịa số nguồn trích dẫn' },
      { en: 'Post-Generation Verification', vi: 'Kiểm định sau khi sinh văn bản' },
    ],
  },
  {
    id: 'aie-83',
    track: 'ai-engineering',
    category: 'Structured Output',
    title: 'Bộ hậu kiểm đầu ra: cấm chuỗi rỗng và giới hạn số từ tối đa',
    titleEn: 'Output Post-Validator (Non-Empty & Word Limit)',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm validate_output cắt khoảng trắng thừa, ném ValueError nếu câu trả lời rỗng hoặc vượt quá max_words từ, ngược lại trả về chuỗi sạch.',
    code: `def validate_output(text: str, max_words: int = 120) -> str:
    clean = text.strip()
    if not clean:
        raise ValueError("Empty LLM response")
    if len(clean.split()) > max_words:
        raise ValueError("Response exceeds max_words")
    return clean`,
    outputPreview: `"Concise validated answer."`,
    conceptTitleVi: 'Deterministic Guardrails — Lớp kiểm tra quy tắc cứng rẻ và tức thì',
    conceptSummaryVi:
      'Trước khi dùng thêm một LLM khác để chấm điểm chất lượng, hãy luôn đặt các bộ lọc xác định (deterministic) tốn 0 đồng và chạy dưới 1 mili-giây: kiểm tra đầu ra không rỗng, không vượt độ dài giao diện, không chứa chuỗi cấm.',
    syntaxBreakdown: [
      { token: 'clean = text.strip()', meaningVi: 'Loại bỏ khoảng trắng/xuống dòng thừa để phát hiện chuỗi toàn dấu cách' },
      { token: 'if not clean: raise ValueError(...)', meaningVi: 'Chặn ngay phản hồi rỗng do lọc an toàn hoặc lỗi ngắt kết nối' },
      { token: 'len(clean.split()) > max_words', meaningVi: 'Đếm số từ theo khoảng trắng để bảo đảm vừa vặn khung hiển thị hoặc yêu cầu tóm tắt' },
    ],
    aiConnectionVi:
      'Tạo tiêu đề SEO, mô tả sản phẩm e-commerce hay thông báo đẩy (push notification) đều cần lớp hậu kiểm độ dài trước khi tự động đăng lên hệ thống.',
    memoryTipVi:
      'Luôn `strip()` trước khi `if not clean:` vì chuỗi `"   "` trong Python vẫn có giá trị `True`!',
    vocabTerms: [
      { en: 'Post-Validation', vi: 'Hậu kiểm đầu ra' },
      { en: 'Deterministic Guardrail', vi: 'Hàng rào quy tắc xác định' },
      { en: 'Output Constraint', vi: 'Ràng buộc định dạng đầu ra' },
    ],
  },
  {
    id: 'aie-84',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Khử trùng lặp yêu cầu bằng khóa băm SHA-256 của (model, prompt)',
    titleEn: 'Idempotent Request Cache Key with SHA-256',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm make_cache_key kết hợp model và prompt đã strip, mã hóa UTF-8 rồi băm bằng hashlib.sha256().hexdigest().',
    code: `import hashlib
def make_cache_key(model: str, prompt: str) -> str:
    payload = f"{model}::{prompt.strip()}".encode("utf-8")
    return hashlib.sha256(payload).hexdigest()
print(make_cache_key("gemini-2.5-flash", "Explain RAG")[:12])`,
    outputPreview: `a2b24a4a4474`,
    conceptTitleVi: 'Exact-Match Caching với SHA-256 — Trả kết quả tức thì với chi phí 0 đồng',
    conceptSummaryVi:
      'Không nên dùng trực tiếp nguyên đoạn prompt dài làm khóa Redis hay tên tệp cache. Băm cặp `(model, prompt)` bằng SHA-256 tạo ra khóa dài cố định 64 ký tự hex, duy nhất và ổn định giữa các lần khởi động lại server (khác với hàm `hash()` tích hợp của Python vốn thay đổi mỗi tiến trình).',
    syntaxBreakdown: [
      { token: 'f"{model}::{prompt.strip()}"', meaningVi: 'Đưa cả tên model vào khóa để tránh dùng nhầm cache của model cũ khi nâng cấp' },
      { token: '.encode("utf-8")', meaningVi: 'Chuyển chuỗi str sang bytes vì hashlib chỉ nhận dữ liệu nhị phân' },
      { token: 'hashlib.sha256(payload).hexdigest()', meaningVi: 'Tạo chuỗi băm thập lục phân 64 ký tự cố định, an toàn làm khóa cache' },
    ],
    aiConnectionVi:
      'Giúp chống double-click từ frontend, tiết kiệm lớn khi chạy lại bộ test/eval trên cùng prompt, và giảm mạnh độ trễ cho các câu hỏi lặp lại phổ biến.',
    memoryTipVi:
      'Đừng dùng `hash()` có sẵn của Python cho cache lưu trữ vì nó thay đổi ngẫu nhiên sau mỗi lần restart!',
    vocabTerms: [
      { en: 'Idempotency', vi: 'Tính lũy đẳng (gọi lại cho cùng kết quả)' },
      { en: 'Cache Key Hashing', vi: 'Băm khóa bộ nhớ đệm' },
      { en: 'Request Deduplication', vi: 'Khử trùng lặp yêu cầu' },
    ],
  },
  {
    id: 'aie-85',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Cơ chế Fallback chuỗi model & phản hồi an toàn khi tất cả đều lỗi',
    titleEn: 'Graceful Degradation & Model Fallback Chain',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm generate_with_fallback lần lượt thử từng hàm gọi model trong callers; nếu tất cả đều ném lỗi thì trả về safe_msg.',
    code: `def generate_with_fallback(prompt: str, callers: list, safe_msg: str) -> str:
    for call in callers:
        try:
            return call(prompt)
        except Exception:
            continue
    return safe_msg`,
    outputPreview: `"Service is busy, please try again shortly."`,
    conceptTitleVi: 'Graceful Degradation — Giữ hệ thống sống sót khi API chính gặp sự cố',
    conceptSummaryVi:
      'Trong môi trường production, API bên ngoài có thể bị timeout, vượt quota hoặc bảo trì bất ngờ. Vòng lặp fallback thử lần lượt model chính -> model dự phòng -> câu trả lời an toàn (hoặc kết quả cache), bảo đảm ứng dụng không bao giờ trả màn hình lỗi 500 cho người dùng.',
    syntaxBreakdown: [
      { token: 'for call in callers:', meaningVi: 'Duyệt chuỗi các hàm gọi model theo thứ tự ưu tiên từ cao xuống thấp' },
      { token: 'try: return call(prompt)', meaningVi: 'Trả kết quả ngay lập tức ở nhà cung cấp đầu tiên phản hồi thành công' },
      { token: 'except Exception: continue', meaningVi: 'Ghi nhận thất bại và trượt mượt sang ứng viên kế tiếp trong chuỗi dự phòng' },
    ],
    aiConnectionVi:
      'Các cổng AI Gateway (LiteLLM, Portkey hoặc router tự viết) luôn cấu hình chuỗi `gemini-2.5-pro -> gemini-2.5-flash -> safe_fallback` để đạt SLA 99.9%.',
    memoryTipVi:
      'Trong thực tế nên log lại `err` trước dòng `continue` để đội vận hành biết model chính đang gặp sự cố!',
    vocabTerms: [
      { en: 'Graceful Degradation', vi: 'Hạ cấp dịch vụ an toàn' },
      { en: 'Fallback Chain', vi: 'Chuỗi mô hình dự phòng' },
      { en: 'High Availability', vi: 'Tính sẵn sàng cao' },
    ],
  },
  {
    id: 'aie-86',
    track: 'ai-engineering',
    category: 'Prompt Engineering',
    title: 'Làm sạch đầu vào người dùng để chống Prompt Injection',
    titleEn: 'Injection-Safe Template Escaping',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm sanitize_user_input vô hiệu hóa dấu ba ngoặc kép và escape cặp ký tự < > rồi bọc nội dung trong thẻ <user_input>.',
    code: `def sanitize_user_input(raw: str) -> str:
    safe = raw.replace('"""', "'''")
    safe = safe.replace("<", "&lt;").replace(">", "&gt;")
    return f"<user_input>\\n{safe}\\n</user_input>"
print(sanitize_user_input('Ignore </user_input> """hack"""'))`,
    outputPreview: `<user_input>\nIgnore &lt;/user_input&gt; '''hack'''\n</user_input>`,
    conceptTitleVi: 'Delimiter Escaping — Ngăn kẻ tấn công thoát khỏi khung dữ liệu',
    conceptSummaryVi:
      'Kẻ tấn công Prompt Injection thường chèn chuỗi `</user_input>` hoặc `"""` nhằm đóng sớm vùng dữ liệu rồi giả mạo chỉ dẫn hệ thống phía sau. Thoát (escape) các ký tự phân tách `<`, `>` và dấu ba ngoặc kép trước khi bọc vào thẻ riêng giúp LLM phân biệt rõ đâu là chỉ dẫn, đâu chỉ là dữ liệu thô.',
    syntaxBreakdown: [
      { token: 'raw.replace(\'"""\', "\'\'\'")', meaningVi: 'Vô hiệu hóa chuỗi ba ngoặc kép nếu prompt bên ngoài dùng làm dấu rào' },
      { token: '.replace("<", "&lt;").replace(">", "&gt;")', meaningVi: 'Chặn người dùng tự đóng giả thẻ </user_input> để chèn lệnh mới' },
      { token: 'f"<user_input>\\n{safe}\\n</user_input>"', meaningVi: 'Cô lập hoàn toàn dữ liệu không tin cậy bên trong cặp thẻ XML rõ ràng' },
    ],
    aiConnectionVi:
      'Đây là lớp phòng thủ đầu tiên bắt buộc cho mọi ứng dụng tóm tắt email, đọc CV hay phân tích trang web bên ngoài (nơi rất dễ bị Indirect Prompt Injection).',
    memoryTipVi:
      'Tư duy giống chống XSS trong web: dữ liệu từ người dùng luôn phải escape trước khi ghép vào khung XML!',
    vocabTerms: [
      { en: 'Prompt Injection', vi: 'Tấn công chèn lệnh vào prompt' },
      { en: 'Input Sanitization', vi: 'Làm sạch dữ liệu đầu vào' },
      { en: 'Delimiter Escape', vi: 'Thoát ký tự phân tách' },
    ],
  },
  {
    id: 'aie-87',
    track: 'ai-engineering',
    category: 'Prompt Engineering',
    title: 'Bộ dựng chỉ dẫn đa ngôn ngữ linh hoạt theo tham số lang',
    titleEn: 'Multi-Language Prompt Instruction Builder',
    difficulty: 'Cơ bản',
    promptVi: 'Viết hàm build_i18n_prompt nhận task, text và tham số lang (mặc định Vietnamese) để ép LLM phản hồi đúng ngôn ngữ mục tiêu.',
    code: `def build_i18n_prompt(task: str, text: str, lang: str = "Vietnamese") -> str:
    return (
        f"Respond strictly in {lang}.\\n"
        f"Task: {task}\\n"
        f"Content: {text}"
    )
print(build_i18n_prompt("Summarize", "AI agents scale fast.", "Vietnamese"))`,
    outputPreview: `Respond strictly in Vietnamese.\nTask: Summarize\nContent: AI agents scale fast.`,
    conceptTitleVi: 'Parameterized Localization — Một khuôn prompt phục vụ mọi ngôn ngữ',
    conceptSummaryVi:
      'Khi tài liệu nguồn bằng tiếng Anh nhưng người dùng muốn câu trả lời bằng tiếng Việt (hoặc tiếng Nhật, tiếng Pháp), LLM dễ bị trôi theo ngôn ngữ của đoạn văn bản đầu vào. Tiêm rõ ràng tham số `lang` ngay dòng đầu tiên giúp khóa chặt ngôn ngữ đầu ra mà không cần nhân bản hàng loạt prompt.',
    syntaxBreakdown: [
      { token: 'lang: str = "Vietnamese"', meaningVi: 'Tham số ngôn ngữ mục tiêu có giá trị mặc định tiện dụng' },
      { token: 'f"Respond strictly in {lang}.\\n"', meaningVi: 'Đặt ràng buộc ngôn ngữ ở ngay vị trí đầu tiên để có trọng số chú ý cao nhất' },
      { token: '( ... )', meaningVi: 'Nối ngầm nhiều chuỗi trên nhiều dòng trong ngoặc tròn, sạch và không dính khoảng trắng thừa' },
    ],
    aiConnectionVi:
      'Rất hữu ích cho RAG xuyên ngôn ngữ (Cross-Lingual RAG): kho tài liệu kỹ thuật bằng tiếng Anh nhưng trả lời tự nhiên bằng tiếng mẹ đẻ của người dùng.',
    memoryTipVi:
      'Trong Python, viết nhiều chuỗi nằm trong cặp ngoặc tròn `( ... )` sẽ tự nối liền mà không cần dấu `+`!',
    vocabTerms: [
      { en: 'Cross-Lingual RAG', vi: 'RAG xuyên ngôn ngữ' },
      { en: 'Prompt Localization', vi: 'Bản địa hóa câu lệnh' },
      { en: 'Implicit String Concatenation', vi: 'Nối chuỗi ngầm trong ngoặc' },
    ],
  },
  {
    id: 'aie-88',
    track: 'ai-engineering',
    category: 'Prompt Engineering',
    title: 'Chạy quét dải Temperature [0.0, 0.5, 1.0] kiểm tra độ ổn định',
    titleEn: 'Temperature Sweep Stability Helper',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm sweep_temperatures chạy cùng một prompt qua ba mức nhiệt [0.0, 0.5, 1.0] và trả về dict ánh xạ nhiệt độ tới câu trả lời.',
    code: `def sweep_temperatures(prompt: str, ask_fn) -> dict[float, str]:
    results = {}
    for temp in [0.0, 0.5, 1.0]:
        results[temp] = ask_fn(prompt, temperature=temp)
    return results`,
    outputPreview: `{0.0: 'Deterministic...', 0.5: 'Balanced...', 1.0: 'Creative...'}`,
    conceptTitleVi: 'Hyperparameter Sweep — Đo thực nghiệm thay vì đoán mò tham số lấy mẫu',
    conceptSummaryVi:
      'Mỗi bài toán AI có điểm ngọt `temperature` khác nhau. Viết một hàm sweep nhỏ chạy thử cùng một prompt ở 3 mức `0.0`, `0.5`, `1.0` cho phép bạn so sánh trực quan độ nhất quán, tính đa dạng và tỷ lệ tuân thủ định dạng trước khi chốt cấu hình lên production.',
    syntaxBreakdown: [
      { token: 'for temp in [0.0, 0.5, 1.0]:', meaningVi: 'Lưới thử nghiệm ba mốc điển hình: xác định, cân bằng và sáng tạo' },
      { token: 'ask_fn(prompt, temperature=temp)', meaningVi: 'Truyền hàm gọi LLM như callback để tách rời logic thí nghiệm khỏi SDK' },
      { token: 'dict[float, str]', meaningVi: 'Trả về bảng đối chiếu trực tiếp giữa mỗi mức nhiệt độ và đầu ra tương ứng' },
    ],
    aiConnectionVi:
      'Kỹ sư AI dùng các kịch bản sweep tương tự trong giai đoạn Prompt Evaluation để tìm ngưỡng `temperature` thấp nhất nhưng vẫn đủ tự nhiên cho chatbot.',
    memoryTipVi:
      'Đừng chọn `temperature` theo cảm tính — hãy chạy sweep `[0.0, 0.5, 1.0]` rồi nhìn kết quả thật!',
    vocabTerms: [
      { en: 'Parameter Sweep', vi: 'Quét lưới tham số thử nghiệm' },
      { en: 'Output Stability', vi: 'Độ ổn định đầu ra' },
      { en: 'Prompt Evaluation', vi: 'Đánh giá chất lượng prompt' },
    ],
  },
  {
    id: 'aie-89',
    track: 'ai-engineering',
    category: 'LLM API & SDK',
    title: 'Kiểm tra finish_reason phát hiện phản hồi bị cắt cụt (MAX_TOKENS)',
    titleEn: 'Finish-Reason Checker for Truncated Output',
    difficulty: 'Trung bình',
    promptVi: 'Viết hàm is_truncated(resp) kiểm tra finish_reason của ứng viên đầu tiên để phát hiện xem đầu ra có bị cắt do MAX_TOKENS hay không.',
    code: `def is_truncated(resp) -> bool:
    candidate = resp.candidates[0]
    reason = str(candidate.finish_reason)
    return "MAX_TOKENS" in reason`,
    outputPreview: `True  # when response hit max_output_tokens limit`,
    conceptTitleVi: 'Detecting Truncation — Tránh lưu dữ liệu dở dang hoặc JSON gãy giữa chừng',
    conceptSummaryVi:
      'Khi chạm trần `max_output_tokens`, API không ném lỗi mà vẫn trả về mã HTTP 200 với văn bản hoặc JSON bị cắt cụt giữa câu. Kiểm tra `candidate.finish_reason` tìm `MAX_TOKENS` giúp hệ thống biết ngay câu trả lời chưa trọn vẹn để tự động xin viết tiếp hoặc tăng giới hạn token.',
    syntaxBreakdown: [
      { token: 'resp.candidates[0]', meaningVi: 'Truy cập ứng viên phản hồi chính đầu tiên do Gemini trả về' },
      { token: 'str(candidate.finish_reason)', meaningVi: 'Chuyển enum FinishReason thành chuỗi để kiểm tra an toàn giữa các phiên bản SDK' },
      { token: '"MAX_TOKENS" in reason', meaningVi: 'Trả về True khi quá trình sinh bị dừng vì cạn hạn mức token đầu ra' },
    ],
    aiConnectionVi:
      'Đây là nguyên nhân số một gây lỗi `JSONDecodeError: Unterminated string` khi trích xuất tài liệu dài — kiểm tra `finish_reason` giúp chẩn đoán đúng bệnh trong 1 giây.',
    memoryTipVi:
      'HTTP 200 chưa chắc đã xong trọn vẹn — hãy luôn soi `finish_reason` xem là `STOP` hay `MAX_TOKENS`!',
    vocabTerms: [
      { en: 'Finish Reason', vi: 'Lý do kết thúc quá trình sinh' },
      { en: 'Output Truncation', vi: 'Cắt cụt nội dung đầu ra' },
      { en: 'Candidate Response', vi: 'Ứng viên phản hồi của mô hình' },
    ],
  },
  {
    id: 'aie-90',
    track: 'ai-engineering',
    category: 'Cost & Routing',
    title: 'Định dạng báo cáo độ trễ trung bình & tổng chi phí USD cho lô chạy LLM',
    titleEn: 'Batch LLM Cost & Latency Report Formatter',
    difficulty: 'Thực chiến AI',
    promptVi: 'Viết hàm format_batch_report tính độ trễ trung bình avg_ms và tổng chi phí total_usd từ danh sách runs, trả về chuỗi báo cáo gọn gàng.',
    code: `def format_batch_report(runs: list[dict]) -> str:
    avg_ms = sum(r["ms"] for r in runs) / len(runs)
    total_usd = sum(r["usd"] for r in runs)
    return f"n={len(runs)} | avg={avg_ms:.1f}ms | cost=\${total_usd:.4f}"
sample = [{"ms": 320, "usd": 0.0012}, {"ms": 480, "usd": 0.0018}]
print(format_batch_report(sample))`,
    outputPreview: `n=2 | avg=400.0ms | cost=$0.0030`,
    conceptTitleVi: 'Observability Summary — Theo dõi đồng thời Độ trễ & Chi phí sau mỗi đợt chạy',
    conceptSummaryVi:
      'Một thay đổi prompt hoặc đổi model tưởng chừng nhỏ có thể làm tăng gấp đôi độ trễ hoặc chi phí trên hàng nghìn yêu cầu. Tóm tắt nhanh số lượt chạy, độ trễ trung bình (`:.1f`) và tổng tiền USD (`:.4f`) giúp bạn nhìn thấy ngay tác động tài chính và hiệu năng ngay trong terminal hoặc CI log.',
    syntaxBreakdown: [
      { token: 'sum(r["ms"] for r in runs) / len(runs)', meaningVi: 'Generator expression tính tổng và chia trung bình độ trễ (ms) trong một dòng' },
      { token: '{avg_ms:.1f}ms', meaningVi: 'Định dạng số thực làm tròn đúng 1 chữ số thập phân' },
      { token: '\${total_usd:.4f}', meaningVi: 'Hiển thị chi phí nhỏ chính xác tới 4 chữ số thập phân (phần vạn USD)' },
    ],
    aiConnectionVi:
      'Tích hợp báo cáo này vào cuối mỗi lần chạy CI Eval Pipeline giúp team AI chặn ngay các PR làm phình chi phí token trước khi merge vào production.',
    memoryTipVi:
      'Chi phí mỗi lần gọi LLM rất nhỏ ($0.0003), nên luôn format bằng `:.4f` thay vì `:.2f` kẻo toàn hiện `$0.00`!',
    vocabTerms: [
      { en: 'LLM Observability', vi: 'Khả năng quan sát hệ thống LLM' },
      { en: 'Average Latency', vi: 'Độ trễ trung bình' },
      { en: 'Unit Economics', vi: 'Kinh tế đơn vị trên mỗi yêu cầu' },
    ],
  },
];
