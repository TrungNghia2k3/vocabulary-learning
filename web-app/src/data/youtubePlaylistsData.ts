export interface CuratedLessonSummary {
  coreIdea: string;
  keyPoints: string[];
  example?: string;
  keyTerms?: Array<{ en: string; vi: string }>;
}

export interface CuratedPlaylistVideo {
  index: number;
  videoId: string;
  title: string;
  duration: string;
  section: string;
  summary?: CuratedLessonSummary;
}

export interface CuratedYoutubePlaylist {
  key: string; // e.g. 'playlist:ai-for-everyone'
  playlistId: string;
  title: string;
  shortLabel: string;
  channelName: string;
  category: string;
  description: string;
  url: string;
  videos: CuratedPlaylistVideo[];
}

export const CURATED_YOUTUBE_PLAYLISTS: CuratedYoutubePlaylist[] = [
  {
    key: 'playlist:ai-for-everyone',
    playlistId: 'PLGlnBdv9N1PBo-J8UNHVcGkC1H17tD8Tz',
    title: 'AI For Everyone (Coursera)',
    shortLabel: 'AI For Everyone (35 bài)',
    channelName: 'AI For Everyone · Andrew Ng (Coursera)',
    category: 'Khóa học AI',
    description:
      'Khóa học AI For Everyone kinh điển của Andrew Ng (4 tuần · 35 bài giảng): thuật ngữ AI, Machine Learning, Deep Learning, quy trình dự án AI, chiến lược chuyển đổi AI và tác động xã hội.',
    url: 'https://www.youtube.com/playlist?list=PLGlnBdv9N1PBo-J8UNHVcGkC1H17tD8Tz',
    videos: [
      // ==================== WEEK 1 (9 videos) ====================
      {
        index: 1,
        videoId: 'ITH_yHzy_Ag',
        title: 'Week 1 - Video 1 - Introduction',
        duration: '7:41',
        section: 'Week 1',
        summary: {
          coreIdea:
            '“AI is the new electricity” — AI đang chuyển đổi mọi ngành nghề, nên không chỉ kỹ sư mà bất kỳ ai cũng cần hiểu bản chất AI.',
          keyPoints: [
            'Phân biệt ANI (AI hẹp: chuyên làm cực tốt 1 việc như lọc spam, loa thông minh, xe tự lái) và AGI (AI tổng quát: làm mọi thứ như con người — hiện vẫn còn xa).',
            'Phần lớn giá trị kinh tế khổng lồ ngày nay đến từ ANI.',
            'Lộ trình 4 tuần: Bản chất AI → Xây dự án AI → Chiến lược AI doanh nghiệp → AI & Xã hội.',
          ],
          example:
            'Giống như điện năng cách đây 100 năm làm thay đổi nông nghiệp, y tế, giao thông và sản xuất, AI đang tạo ra làn sóng chuyển đổi tương tự.',
          keyTerms: [
            { en: 'Artificial Narrow Intelligence (ANI)', vi: 'AI hẹp (chuyên biệt)' },
            { en: 'Artificial General Intelligence (AGI)', vi: 'AI tổng quát' },
          ],
        },
      },
      {
        index: 2,
        videoId: 'Ch31O_t8OOw',
        title: 'Week 1 - Video 2 - Machine Learning',
        duration: '6:06',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Phần lớn giá trị thực tế của AI hiện nay đến từ Supervised Learning (Học có giám sát) — học ánh xạ từ đầu vào A sang đầu ra B.',
          keyPoints: [
            'Supervised Learning nhận rất nhiều cặp ví dụ (Input A → Output B) để tự học quy luật dự đoán cho dữ liệu mới.',
            'Hai động lực khiến AI bùng nổ: dữ liệu số khổng lồ (Big Data) và năng lực tính toán (GPU) cho phép huấn luyện mạng nơ-ron cỡ lớn.',
            'Thuật toán truyền thống sớm chạm trần hiệu năng, còn Large Neural Network càng nhiều dữ liệu càng thông minh hơn.',
          ],
          example:
            'Email → Spam (0/1); Âm thanh → Văn bản; Quảng cáo + người dùng → Có click không?; Ảnh chụp sản phẩm → Có lỗi không?',
          keyTerms: [
            { en: 'Supervised Learning', vi: 'Học có giám sát (A → B)' },
            { en: 'Input-Output mapping', vi: 'Ánh xạ đầu vào – đầu ra' },
            { en: 'Large Neural Network', vi: 'Mạng nơ-ron cỡ lớn' },
          ],
        },
      },
      {
        index: 3,
        videoId: 'wQiX5_dzRvo',
        title: 'Week 1 - Video 3 - What is data?',
        duration: '11:07',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Dữ liệu là nhiên liệu của AI, nhưng không phải cứ gom càng nhiều càng tốt — phải thu thập đúng dữ liệu sạch cùng đội AI ngay từ sớm.',
          keyPoints: [
            '3 cách thu thập dữ liệu: Gán nhãn thủ công (Manual labeling), Quan sát hành vi người dùng/máy móc, và Tải từ nguồn mở hoặc hợp tác đối tác.',
            'Sai lầm kinh điển: “Gom dữ liệu 3 năm rồi mới thuê đội AI” — cần đưa đội AI vào sớm để phản hồi nên thu thập trường dữ liệu nào.',
            'Garbage in, garbage out: Dữ liệu sai nhãn hoặc thiếu giá trị sẽ khiến mô hình AI vô dụng.',
            'Phân biệt Structured Data (bảng số liệu) và Unstructured Data (ảnh, âm thanh, văn bản — thế mạnh mới của Deep Learning).',
          ],
          example:
            'Bảng dự đoán giá nhà: cột A (diện tích, số phòng ngủ) → cột B (giá bán); chỉ cần nhập sai đơn vị giá là mô hình học lệch ngay.',
          keyTerms: [
            { en: 'Manual labeling', vi: 'Gán nhãn thủ công' },
            { en: 'Structured vs. Unstructured Data', vi: 'Dữ liệu có cấu trúc vs phi cấu trúc' },
            { en: 'Garbage in, garbage out', vi: 'Rác vào thì rác ra (dữ liệu bẩn → AI kém)' },
          ],
        },
      },
      {
        index: 4,
        videoId: 'Syk2yPN4rUc',
        title: 'Week 1 - Video 4 - The terminology of AI',
        duration: '9:53',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Phân biệt rõ mối quan hệ AI > Machine Learning > Deep Learning, và sự khác biệt thực chiến giữa Machine Learning với Data Science.',
          keyPoints: [
            'AI là vòng tròn lớn nhất; Machine Learning nằm trong AI; Deep Learning (Neural Networks) là nhánh mạnh nhất nằm trong ML.',
            'Data Science (Khoa học dữ liệu) giao thoa với cả 3 lĩnh vực trên.',
            'Dự án Machine Learning tạo ra phần mềm chạy tự động (running software); dự án Data Science tạo ra slide phân tích & insight giúp lãnh đạo ra quyết định.',
          ],
          example:
            'ML: hệ thống tự động định giá nhà theo thời gian thực trên web. Data Science: báo cáo phát hiện nhà 3 phòng ngủ có biên lợi nhuận cao nhất để ban giám đốc quyết định xây thêm.',
          keyTerms: [
            { en: 'Machine Learning', vi: 'Học máy (tạo phần mềm tự chạy)' },
            { en: 'Data Science', vi: 'Khoa học dữ liệu (rút ra insight kinh doanh)' },
            { en: 'Deep Learning', vi: 'Học sâu (dùng mạng nơ-ron)' },
          ],
        },
      },
      {
        index: 5,
        videoId: 'nc1oz6gsg80',
        title: 'Week 1 - Video 5 - What makes an AI company?',
        duration: '7:24',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Chạy vài dự án Machine Learning chưa biến tổ chức thành AI Company — giống như mở một trang web chưa biến trung tâm thương mại thành Amazon.',
          keyPoints: [
            'Strategic Data Acquisition: Thu thập dữ liệu có chủ đích chiến lược (thậm chí tung sản phẩm miễn phí để gom dữ liệu quý).',
            'Unified Data Warehouse: Gom dữ liệu về kho thống nhất thay vì chia cắt rải rác ở hàng chục phòng ban (data silos).',
            'Pervasive Automation: Liên tục tìm kiếm cơ hội tự động hóa trên diện rộng.',
            'Bổ sung vai trò mới (ML Engineer, Data Engineer) và thiết kế lại cách phối hợp giữa kinh doanh với kỹ thuật.',
          ],
          example:
            'Các công ty Internet hàng đầu dùng A/B testing liên tục, lặp sản phẩm nhanh và trao quyền cho Product Manager — AI Company cũng cần tư duy tổ chức mới tương tự.',
          keyTerms: [
            { en: 'Unified Data Warehouse', vi: 'Kho dữ liệu hợp nhất' },
            { en: 'Data Silo', vi: 'Dữ liệu bị chia cắt cục bộ từng phòng ban' },
            { en: 'Strategic Data Acquisition', vi: 'Thu thập dữ liệu mang tính chiến lược' },
          ],
        },
      },
      {
        index: 6,
        videoId: 'Dc9adxIUCSo',
        title: 'Week 1 - Video 6 - What machine learning can and cannot do',
        duration: '7:50',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Quy tắc 1 giây (1-Second Rule): Tác vụ nào con người làm trong dưới 1 giây tư duy thì AI ngày nay rất có khả năng tự động hóa được.',
          keyPoints: [
            'ML làm tốt nhất khi: (1) Khái niệm đơn giản (A → B) và (2) Có rất nhiều dữ liệu mẫu.',
            'ML làm kém khi: Phải suy luận dài nhiều bước phức tạp, ít dữ liệu mẫu, hoặc gặp tình huống mới lạ ngoài dữ liệu đã học.',
            'Đừng đánh giá sai năng lực AI chỉ vì tin theo tiêu đề báo chí thổi phồng.',
          ],
          example:
            'Nhận diện vết xước trên ảnh linh kiện (chỉ mất < 1 giây nhìn) → ML làm cực tốt. Viết email xin lỗi giàu cảm xúc cho sự cố hiếm gặp → ML rất dễ hỏng.',
          keyTerms: [
            { en: '1-Second Rule', vi: 'Quy tắc 1 giây đánh giá khả năng tự động hóa' },
            { en: 'Simple concept', vi: 'Khái niệm đơn giản dễ học' },
          ],
        },
      },
      {
        index: 7,
        videoId: 'drndXjw07ks',
        title: 'Week 1 - Video 7 - More examples of what machine learning can and cannot do',
        duration: '8:05',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Đào sâu ranh giới năng lực AI qua các ví dụ đời thực trong xe tự lái, chăm sóc khách hàng và chẩn đoán y khoa.',
          keyPoints: [
            'Xe tự lái: Nhận diện vị trí các xe khác qua camera/radar là việc dễ cho ML, nhưng đoán ý định người đi bộ vẫy tay ra hiệu tinh tế lại cực khó.',
            'Chăm sóc khách hàng: Phân loại email đến đúng phòng ban (hoàn tiền, giao hàng) làm rất tốt; xử lý khiếu nại nhạy cảm phức tạp cần con người.',
            'Y tế: Đọc ảnh X-quang từ hàng chục nghìn hồ sơ mẫu hiệu quả cao, nhưng đọc 1 cuốn sách y khoa mỏng để chẩn đoán bệnh cực hiếm thì ML không làm được.',
          ],
          example:
            'Người đi bộ giơ tay có thể là “mời xe đi trước”, “dừng lại chờ tôi” hoặc đang vẫy bạn — có vô số ngữ cảnh tinh tế mà thiếu dữ liệu mẫu để ML học hết.',
          keyTerms: [
            { en: 'Human gesture / intent', vi: 'Cử chỉ & ý định tinh tế của con người' },
            { en: 'Email routing', vi: 'Phân luồng email tự động' },
          ],
        },
      },
      {
        index: 8,
        videoId: 'ikvgea3HRLE',
        title: 'Week 1 - Video 8 - Non-technical explanation of deep learning (Part 1, optional)',
        duration: '7:06',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Giải mã trực quan cách Mạng nơ-ron (Neural Network) hoạt động mà không cần toán phức tạp thông qua bài toán dự đoán áo thun bán chạy.',
          keyPoints: [
            'Đầu vào (Inputs): Giá bán, phí ship, chi phí marketing, chất liệu.',
            'Các nút ẩn (Hidden Units): Mạng tự hình thành khái niệm trung gian như Khả năng chi trả (Affordability), Độ nhận biết (Awareness), Cảm nhận chất lượng.',
            'Điểm cốt lõi: Ta chỉ đưa cặp (Input, Output), mạng nơ-ron tự học toàn bộ trọng số bên trong mà không cần lập trình cứng quy tắc.',
          ],
          example:
            'Dự đoán xác suất một mẫu áo thun trở thành “Top Seller” dựa trên 4 thông số đầu vào thay vì ngồi viết hàng trăm câu lệnh if/else.',
          keyTerms: [
            { en: 'Neural Network', vi: 'Mạng nơ-ron nhân tạo' },
            { en: 'Hidden Units', vi: 'Các nút/lớp ẩn tự học đặc trưng' },
            { en: 'Affordability / Awareness', vi: 'Khả năng chi trả / Độ nhận biết' },
          ],
        },
      },
      {
        index: 9,
        videoId: 'Z8HXukjjNLY',
        title: 'Week 1 - Video 9 - Non-technical explanation of deep learning (Part 2, optional)',
        duration: '3:49',
        section: 'Week 1',
        summary: {
          coreIdea:
            'Cách Deep Learning hiểu hình ảnh (nhận diện khuôn mặt) từ các con số điểm ảnh thô (pixels) qua nhiều tầng trừu tượng tăng dần.',
          keyPoints: [
            'Máy tính nhìn ảnh như một ma trận số độ sáng điểm ảnh (pixels).',
            'Các lớp đầu phát hiện cạnh/nét cơ bản → lớp giữa ghép thành mắt, mũi, miệng → lớp sâu ghép thành khuôn mặt hoàn chỉnh.',
            'Trong thực tế kinh doanh, “Deep Learning” và “Neural Network” được dùng gần như đồng nghĩa.',
          ],
          example:
            'Hệ thống nhận diện khuôn mặt chấm công hoặc mở khóa điện thoại bằng cách phân tầng đặc trưng ảnh tự động.',
          keyTerms: [
            { en: 'Face Recognition', vi: 'Nhận diện khuôn mặt' },
            { en: 'Pixel brightness values', vi: 'Giá trị độ sáng điểm ảnh' },
          ],
        },
      },

      // ==================== WEEK 2 (8 videos) ====================
      {
        index: 10,
        videoId: '1Xpm5MTBbKs',
        title: 'Week 2 - Video 1 - Introduction',
        duration: '1:33',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Mở đầu Tuần 2: Trải nghiệm cảm giác thực tế khi triển khai dự án AI, cách chọn đúng bài toán và cách phối hợp nhịp nhàng với đội kỹ sư.',
          keyPoints: [
            'Hiểu rõ quy trình 3 bước của dự án Machine Learning và dự án Data Science.',
            'Biết cách đánh giá dự án khả thi về cả kỹ thuật lẫn kinh doanh.',
            'Nắm các nguyên tắc cốt lõi để làm việc ăn ý với đội AI.',
          ],
        },
      },
      {
        index: 11,
        videoId: 'rp9mIK-yTm0',
        title: 'Week 2 - Video 2 - Workflow of a machine learning project',
        duration: '6:55',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Quy trình 3 bước của mọi dự án ML: (1) Collect Data → (2) Train Model (lặp liên tục) → (3) Deploy, Monitor & Maintain.',
          keyPoints: [
            'Bước 1 — Collect data: Thu thập mẫu đầu vào A và nhãn đầu ra B đúng sát thực tế sử dụng.',
            'Bước 2 — Train model: Là quá trình lặp đi lặp lại nhiều vòng (iterative process), hiếm khi thành công ngay ở lần chạy đầu.',
            'Bước 3 — Deploy model: Triển khai xong vẫn phải theo dõi và cập nhật vì dữ liệu thực tế luôn đổi theo thời gian (data drift).',
          ],
          example:
            'Xây tính năng nhận từ khóa “Hey Device” cho loa thông minh: thu âm → huấn luyện nhiều vòng → đưa lên loa rồi tiếp tục cập nhật khi có thêm giọng vùng miền & tạp âm mới.',
          keyTerms: [
            { en: 'Iterative process', vi: 'Quy trình thử nghiệm lặp lại nhiều vòng' },
            { en: 'Deploy & Maintain', vi: 'Triển khai & bảo trì mô hình' },
            { en: 'Data Drift', vi: 'Sự thay đổi dữ liệu ngoài thực tế theo thời gian' },
          ],
        },
      },
      {
        index: 12,
        videoId: 'I3JayII3VxI',
        title: 'Week 2 - Video 3 - Workflow of a data science project',
        duration: '6:45',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Quy trình 3 bước của dự án Data Science: (1) Collect Data → (2) Analyze Data (lặp để tìm insight) → (3) Suggest Hypotheses & Actions.',
          keyPoints: [
            'Không dừng ở việc vẽ biểu đồ đẹp — mục tiêu cuối cùng là đề xuất giả thuyết và hành động kinh doanh cụ thể.',
            'Sau khi triển khai thay đổi kinh doanh, tiếp tục thu thập dữ liệu mới và phân tích lại để đo hiệu quả thực tế.',
          ],
          example:
            'Trang bán cốc cà phê online phân tích phễu mua hàng, phát hiện khách bỏ giỏ hàng vì phí ship bất ngờ → thử nghiệm hiển thị phí ship sớm hoặc điều chỉnh khuyến mãi rồi đo lại tỷ lệ chốt đơn.',
          keyTerms: [
            { en: 'Sales Funnel', vi: 'Phễu bán hàng' },
            { en: 'Hypotheses & Actions', vi: 'Giả thuyết & hành động cải thiện' },
          ],
        },
      },
      {
        index: 13,
        videoId: 'AvfqElSo_mQ',
        title: 'Week 2 - Video 4 - Every job function needs to learn how to use data',
        duration: '6:54',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Không chỉ bộ phận IT — mọi phòng ban (Sales, Sản xuất, Nông nghiệp, Tuyển dụng, Marketing) đều có thể tạo giá trị lớn từ AI & dữ liệu.',
          keyPoints: [
            'Sales: Tối ưu phễu chốt đơn và chấm điểm khách hàng tiềm năng.',
            'Manufacturing: Kiểm tra lỗi tự động bằng camera & dự đoán bảo trì máy móc.',
            'Agriculture: Tối ưu bón phân từ dữ liệu đất/thời tiết & dùng camera diệt cỏ dại chính xác.',
            'Recruiting & Marketing: Sàng lọc hồ sơ ứng viên, phân khúc khách hàng và tối ưu giá bán.',
          ],
          example:
            'Một nông trại hiện đại vừa dùng Data Science phân tích lượng phân bón, vừa dùng ML gắn camera trên máy kéo nhận diện cỏ dại.',
          keyTerms: [
            { en: 'Job Function', vi: 'Phòng ban / chức năng công việc' },
            { en: 'Visual Inspection', vi: 'Kiểm tra chất lượng bằng hình ảnh' },
          ],
        },
      },
      {
        index: 14,
        videoId: 'v7-nzt3kj_g',
        title: 'Week 2 - Video 5 - How to choose an AI project (Part 1)',
        duration: '7:01',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Dự án AI thành công nhất nằm ở giao điểm giữa Hiểu biết AI (kỹ sư) và Hiểu biết nghiệp vụ (kinh doanh), vượt qua cả 2 vòng thẩm định Kỹ thuật & Kinh doanh.',
          keyPoints: [
            'Cần buổi brainstorm chung giữa đội AI (biết AI làm được gì) và đội nghiệp vụ (biết nỗi đau nào đáng tiền nhất).',
            'Technical Diligence: Kiểm tra xem bài toán có khả thi không, dữ liệu có sẵn không, mất bao lâu để đạt độ chính xác yêu cầu.',
            'Business Diligence: Ước lượng rõ tác động doanh thu, tiết kiệm chi phí hoặc lợi thế cạnh tranh.',
          ],
          example:
            'Đội kỹ sư có thể nghĩ ra hệ thống AI cực ngầu nhưng không ai trả tiền; ngược lại đội kinh doanh có thể đề xuất ý tưởng bất khả thi về dữ liệu — phải kết hợp cả hai!',
          keyTerms: [
            { en: 'Technical Diligence', vi: 'Thẩm định tính khả thi kỹ thuật' },
            { en: 'Business Diligence', vi: 'Thẩm định giá trị kinh doanh' },
            { en: 'Domain Knowledge', vi: 'Kiến thức chuyên môn ngành' },
          ],
        },
      },
      {
        index: 15,
        videoId: 'uhcjahIdy04',
        title: 'Week 2 - Video 6 - How to choose an AI project (Part 2)',
        duration: '8:10',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Hãy tư duy “Tự động hóa TÁC VỤ, không phải thay thế cả NGHỀ” (Automate Tasks, NOT Jobs), kèm thẩm định đạo đức và cân nhắc Tự xây vs Mua sẵn.',
          keyPoints: [
            'Chia nhỏ một công việc thành các tác vụ cụ thể và tự động hóa khâu tốn kém/lặp lại nhiều nhất.',
            'Ethical Diligence: Chỉ làm những dự án thực sự giúp người dùng và xã hội tốt đẹp hơn.',
            'Build vs. Buy: Tự xây (Build) những năng lực AI cốt lõi tạo lợi thế riêng; mua sẵn (Buy) các công cụ tiêu chuẩn như nhận diện giọng nói cơ bản hay OCR.',
          ],
          example:
            'Bác sĩ X-quang làm nhiều việc (đọc phim, tư vấn bệnh nhân, hội chẩn) — AI hỗ trợ đọc ảnh nhanh hơn để bác sĩ tập trung chăm sóc bệnh nhân.',
          keyTerms: [
            { en: 'Automate Tasks, not Jobs', vi: 'Tự động hóa tác vụ, không thay thế toàn bộ nghề' },
            { en: 'Ethical Diligence', vi: 'Thẩm định đạo đức dự án' },
            { en: 'Build vs. Buy', vi: 'Tự xây dựng hay mua giải pháp sẵn có' },
          ],
        },
      },
      {
        index: 16,
        videoId: 'Uu40-jpxsUk',
        title: 'Week 2 - Video 7 - Working with an AI team',
        duration: '8:12',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Để phối hợp hiệu quả với đội AI, cần đặt tiêu chí nghiệm thu thực tế (không đòi 100%) và đánh giá khách quan bằng tập kiểm thử độc lập (Test Set).',
          keyPoints: [
            'Acceptance Criteria: Thống nhất mức độ chính xác phù hợp từng bài toán (95% cho gợi ý mua sắm khác với 99.9%+ cho y tế/an toàn).',
            'Training Set (tập học) vs Test Set (tập kiểm tra chưa từng thấy): Luôn chấm điểm AI trên Test Set để tránh ảo tưởng “học vẹt” (overfitting).',
            'Dự án AI không thể giao bản đặc tả 1 lần rồi bỏ mặc 6 tháng — cần phản hồi liên tục cùng đội kỹ sư.',
          ],
          example:
            'Giống như thi thật phải dùng đề mới (Test Set) chứ không lấy đúng bài tập đã làm thuộc lòng ở nhà (Training Set) để chấm điểm.',
          keyTerms: [
            { en: 'Acceptance Criteria', vi: 'Tiêu chí nghiệm thu độ chính xác' },
            { en: 'Training Set / Test Set', vi: 'Tập huấn luyện / Tập kiểm thử độc lập' },
          ],
        },
      },
      {
        index: 17,
        videoId: 'c0AEUOOuf8A',
        title: 'Week 2 - Video 8 - Technical tools for AI teams (optional)',
        duration: '6:34',
        section: 'Week 2',
        summary: {
          coreIdea:
            'Nắm nhanh bản đồ công cụ kỹ thuật (Frameworks, arXiv, GitHub, GPU, Cloud vs On-premise) để tự tin trao đổi với đội ngũ lập trình.',
          keyPoints: [
            'Open-source ML Frameworks phổ biến: TensorFlow, PyTorch, Keras, Scikit-learn, MXNet...',
            'Nguồn tri thức mở của giới AI: bài báo mới trên arXiv và mã nguồn trên GitHub.',
            'Hạ tầng tính toán: GPU xử lý song song cực nhanh cho Deep Learning; Cloud (AWS/GCP/Azure) linh hoạt còn On-premise kiểm soát bảo mật nội bộ.',
          ],
          example:
            'Khi kỹ sư nói “cần thuê thêm GPU trên Cloud để train model PyTorch”, bạn sẽ hiểu ngay lý do chi phí và tốc độ thử nghiệm.',
          keyTerms: [
            { en: 'Open-source Framework', vi: 'Thư viện mã nguồn mở (PyTorch, TensorFlow)' },
            { en: 'Cloud vs. On-premise', vi: 'Đám mây vs Máy chủ tại chỗ' },
          ],
        },
      },

      // ==================== WEEK 3 (10 videos) ====================
      {
        index: 18,
        videoId: '7SYudSCrghc',
        title: 'Week 3 - Video 1 - Introduction',
        duration: '2:37',
        section: 'Week 3',
        summary: {
          coreIdea:
            'Mở đầu Tuần 3: Mổ xẻ 2 sản phẩm AI thực tế phức tạp (Loa thông minh & Xe tự lái) và học cẩm nang 5 bước chuyển đổi doanh nghiệp AI.',
          keyPoints: [
            'Hiểu cách nhiều mô-đun AI ghép nối thành một sản phẩm hoàn chỉnh.',
            'Nắm rõ các vị trí công việc trong đội AI và cách xây chiến lược AI cho tổ chức.',
          ],
        },
      },
      {
        index: 19,
        videoId: 'zqynjRpeqBI',
        title: 'Week 3 - Video 2 - Case study: Smart speaker',
        duration: '9:20',
        section: 'Week 3',
        summary: {
          coreIdea:
            'Một sản phẩm AI như loa thông minh thực chất là chuỗi 4 bước nối tiếp: Kích hoạt → Chuyển giọng thành chữ → Hiểu ý định → Thực thi phần mềm.',
          keyPoints: [
            'Bước 1 — Trigger word detection (AI): Nghe ra từ khóa đánh thức (“Hey Device”).',
            'Bước 2 — Speech Recognition (AI): Chuyển âm thanh thành văn bản (“tell me a joke”).',
            'Bước 3 — Intent Recognition (AI): Phân loại ý định người dùng (kể chuyện cười, hỏi giờ, đặt báo thức).',
            'Bước 4 — Execute (Code truyền thống): Gọi hàm lấy câu chuyện cười và phát lại.',
          ],
          example:
            'Mỗi lệnh mới (hỏi thời tiết, đặt hẹn giờ, mở nhạc) đều đi qua cùng một pipeline 4 bước với các kỹ sư phần mềm truyền thống hỗ trợ bước thực thi.',
          keyTerms: [
            { en: 'Trigger / Wake Word', vi: 'Từ khóa đánh thức thiết bị' },
            { en: 'Speech Recognition', vi: 'Nhận diện giọng nói (Âm thanh → Chữ)' },
            { en: 'Intent Recognition', vi: 'Nhận diện ý định người dùng' },
          ],
        },
      },
      {
        index: 20,
        videoId: 'xyNCXvQ0U_s',
        title: 'Week 3 - Video 3 - Case study: Self-driving car',
        duration: '6:03',
        section: 'Week 3',
        summary: {
          coreIdea:
            'Xe tự lái kết hợp dữ liệu đa cảm biến (Camera, Radar, Lidar) đi qua 3 tầng: Nhận thức môi trường (AI) → Lập lộ trình → Điều khiển xe.',
          keyPoints: [
            'Perception (AI): Phát hiện xe khác, người đi bộ, biển báo, vạch kẻ đường từ hình ảnh và radar.',
            'Motion Planning: Tính toán quỹ đạo di chuyển mượt mà và tránh va chạm.',
            'Control: Chuyển lộ trình thành lệnh xoay vô lăng, tăng ga và đạp phanh theo thời gian thực.',
          ],
          example:
            'Không có một mô hình AI duy nhất nào tự lái trọn gói từ ảnh ra vô lăng trong xe thương mại — hệ thống được chia thành nhiều mô-đun chuyên biệt để đảm bảo an toàn.',
          keyTerms: [
            { en: 'Perception', vi: 'Nhận thức môi trường xung quanh' },
            { en: 'Motion Planning', vi: 'Lập kế hoạch lộ trình di chuyển' },
            { en: 'Radar / Lidar', vi: 'Cảm biến đo khoảng cách bằng sóng/laser' },
          ],
        },
      },
      {
        index: 21,
        videoId: 'Ng7N5muCXM4',
        title: 'Week 3 - Video 4 - Example roles of an AI team',
        duration: '8:44',
        section: 'Week 3',
        summary: {
          coreIdea:
            'Phân biệt chính xác 6 vai trò kỹ thuật + AI Product Manager trong một đội AI hiện đại (từ startup 1 người đến tập đoàn lớn).',
          keyPoints: [
            'Software Engineer: Xây phần mềm truyền thống & tích hợp sản phẩm (thường chiếm tới ~50% công sức!).',
            'Machine Learning Engineer: Xây dựng, huấn luyện và triển khai phần mềm ML.',
            'Machine Learning Researcher & Applied ML Scientist: Nghiên cứu mở rộng giới hạn công nghệ và chuyển giao vào thực tế.',
            'Data Scientist (phân tích insight) vs Data Engineer (xây hệ thống lưu trữ & làm sạch dữ liệu quy mô lớn).',
            'AI Product Manager: Quyết định xây sản phẩm gì để vừa khả thi kỹ thuật vừa mang lại giá trị cho khách hàng.',
          ],
          keyTerms: [
            { en: 'Machine Learning Engineer', vi: 'Kỹ sư học máy' },
            { en: 'Data Engineer', vi: 'Kỹ sư dữ liệu (xây hạ tầng dữ liệu)' },
            { en: 'AI Product Manager', vi: 'Quản lý sản phẩm AI' },
          ],
        },
      },
      {
        index: 22,
        videoId: 'S8brA0Xj-ys',
        title: 'Week 3 - Video 5 - AI Transformation Playbook (Part 1)',
        duration: '10:06',
        section: 'Week 3',
        summary: {
          coreIdea:
            '3 bước đầu tiên trong cẩm nang 5 bước đưa doanh nghiệp truyền thống trở thành AI Company: Thí điểm tạo đà → Xây đội nội bộ → Đào tạo diện rộng.',
          keyPoints: [
            'Bước 1 — Execute pilot projects: Chạy 1–2 dự án thí điểm gọn nhẹ, thành công rõ trong 6–12 tháng để tạo niềm tin cho toàn công ty.',
            'Bước 2 — Build an in-house AI team: Thành lập đội AI tập trung dưới CTO/CIO/CAIO rồi phối hợp ma trận với các phòng ban.',
            'Bước 3 — Provide broad AI training: Đào tạo phân tầng cho Lãnh đạo (~4h), Quản lý bộ phận (~12h) và Kỹ sư AI (~100h+).',
          ],
          example:
            'Dự án thí điểm đầu tiên quan trọng là thành công nhanh và đo được kết quả, không nhất thiết phải là dự án to nhất hay phức tạp nhất.',
          keyTerms: [
            { en: 'Pilot Project', vi: 'Dự án thí điểm tạo đà' },
            { en: 'In-house AI Team', vi: 'Đội ngũ AI nội bộ' },
            { en: 'AI Transformation Playbook', vi: 'Cẩm nang chuyển đổi doanh nghiệp AI' },
          ],
        },
      },
      {
        index: 23,
        videoId: 'h7nck3_dqFs',
        title: 'Week 3 - Video 6 - AI Transformation Playbook (Part 2)',
        duration: '14:13',
        section: 'Week 3',
        summary: {
          coreIdea:
            '2 bước cuối của AI Transformation Playbook: Xây chiến lược AI tạo “Vòng xoáy tích cực” (Virtuous Circle of AI) và truyền thông minh bạch.',
          keyPoints: [
            'Bước 4 — Develop an AI strategy: Xây Virtuous Circle of AI (Sản phẩm tốt → Nhiều người dùng → Nhiều dữ liệu → AI tốt hơn → Sản phẩm tốt hơn nữa).',
            'Đừng đối đầu trực diện các gã khổng lồ công nghệ ở mảng chung chung — hãy đào sâu dữ liệu độc quyền của ngành dọc mình đang làm chủ.',
            'Bước 5 — Internal & external communications: Giao tiếp minh bạch với nhân viên (giảm nỗi lo mất việc), khách hàng, nhà đầu tư và chính phủ.',
          ],
          example:
            'Một công ty tìm kiếm hay thương mại điện tử càng có nhiều người dùng thì dữ liệu hành vi càng lớn, giúp gợi ý càng chính xác và khó bị đối thủ sao chép.',
          keyTerms: [
            { en: 'Virtuous Circle of AI', vi: 'Vòng xoáy tích cực dữ liệu – sản phẩm' },
            { en: 'Network Effects', vi: 'Hiệu ứng mạng lưới' },
            { en: 'Defensible Moat', vi: 'Lợi thế cạnh tranh bền vững' },
          ],
        },
      },
      {
        index: 24,
        videoId: 'bIwsiXbGeFw',
        title: 'Week 3 - Video 7 - AI pitfalls to avoid',
        duration: '2:54',
        section: 'Week 3',
        summary: {
          coreIdea:
            '5 cái bẫy chết người khiến doanh nghiệp đốt tiền vào AI mà thất bại — biết trước để né ngay từ đầu.',
          keyPoints: [
            'Không kỳ vọng AI giải quyết mọi vấn đề như phép màu.',
            'Không thuê vài kỹ sư ML rồi bỏ mặc họ tự bơi mà không có bài toán kinh doanh rõ ràng.',
            'Không áp tiến độ cứng nhắc 100% kiểu phần mềm truyền thống cho dự án AI.',
            'Không làm AI chỉ để khoe công nghệ mà bỏ quên giá trị kinh doanh.',
            'Không ngồi lập kế hoạch 5 năm trên giấy mà không chạy dự án thí điểm thực tế.',
          ],
        },
      },
      {
        index: 25,
        videoId: '9TDA35kLUW0',
        title: 'Week 3 - Video 8 - Taking your first step in AI',
        duration: '4:04',
        section: 'Week 3',
        summary: {
          coreIdea:
            'Bắt đầu từ những bước nhỏ, thực tế ngay tuần này thay vì chờ đến khi mọi thứ hoàn hảo.',
          keyPoints: [
            'Kết bạn với những người làm AI, tham gia nhóm học tập hoặc cộng đồng thực hành.',
            'Brainstorm 5–6 ý tưởng thí điểm nhỏ ngay trong công việc hiện tại của bạn.',
            'Hợp tác với cố vấn/đối tác uy tín hoặc tuyển vài nhân sự nòng cốt đầu tiên nếu bạn là người quản lý.',
          ],
        },
      },
      {
        index: 26,
        videoId: 'aKr29Qs2Aag',
        title: 'Week 3 - Video 9 - Survey of major AI application areas (optional)',
        duration: '17:03',
        section: 'Week 3',
        summary: {
          coreIdea:
            'Bản đồ tổng quan 5 lĩnh vực ứng dụng lớn nhất của AI hiện nay: Computer Vision, NLP, Speech, Robotics và General ML.',
          keyPoints: [
            'Computer Vision: Phân loại ảnh, phát hiện vật thể (Object Detection), nhận diện khuôn mặt, phân đoạn ảnh y tế.',
            'NLP (Xử lý ngôn ngữ tự nhiên): Phân loại văn bản, phân tích cảm xúc (Sentiment Analysis), tìm kiếm thông tin, dịch máy, hỏi đáp.',
            'Speech: Chuyển giọng nói thành chữ (STT), từ khóa đánh thức, tổng hợp giọng nói (TTS).',
            'Robotics: Nhận thức môi trường, lập lộ trình và điều khiển chuyển động.',
            'General ML: Khai thác dữ liệu bảng trong tài chính, dự đoán khách rời bỏ, hệ thống gợi ý.',
          ],
          keyTerms: [
            { en: 'Computer Vision', vi: 'Thị giác máy tính' },
            { en: 'Natural Language Processing (NLP)', vi: 'Xử lý ngôn ngữ tự nhiên' },
            { en: 'Object Detection', vi: 'Phát hiện vị trí vật thể trong ảnh' },
            { en: 'Sentiment Analysis', vi: 'Phân tích cảm xúc văn bản' },
          ],
        },
      },
      {
        index: 27,
        videoId: 'Kv_qJvRDCds',
        title: 'Week 3 - Video 10 - Survey of major AI techniques (optional)',
        duration: '15:21',
        section: 'Week 3',
        summary: {
          coreIdea:
            'Ngoài Supervised Learning, thế giới AI còn 5 kỹ thuật chủ lực: Unsupervised Learning, Transfer Learning, Reinforcement Learning, GANs và Knowledge Graphs.',
          keyPoints: [
            'Unsupervised Learning (Học không giám sát): Tự tìm cấu trúc ẩn & gom cụm khách hàng (Clustering) mà không cần nhãn B.',
            'Transfer Learning (Học chuyển giao): Mượn tri thức học từ bài toán lớn nhiều dữ liệu áp sang bài toán nhỏ ít dữ liệu.',
            'Reinforcement Learning (Học tăng cường): Học qua thưởng/phạt (AlphaGo, game, điều khiển) — cần rất nhiều lượt thử-sai.',
            'GANs: Mạng tạo sinh hình ảnh/nội dung mới tinh cực chân thực.',
            'Knowledge Graphs: Đồ thị tri thức liên kết thực thể và mối quan hệ (dùng mạnh trong tìm kiếm Google).',
          ],
          keyTerms: [
            { en: 'Unsupervised Learning / Clustering', vi: 'Học không giám sát / Phân cụm' },
            { en: 'Transfer Learning', vi: 'Học chuyển giao' },
            { en: 'Reinforcement Learning', vi: 'Học tăng cường (thưởng/phạt)' },
            { en: 'Knowledge Graph', vi: 'Đồ thị tri thức' },
          ],
        },
      },

      // ==================== WEEK 4 (8 videos) ====================
      {
        index: 28,
        videoId: '1kFO90kB2fo',
        title: 'Week 4 - Video 1 - Introduction',
        duration: '2:31',
        section: 'Week 4',
        summary: {
          coreIdea:
            'Mở đầu Tuần 4: Nhìn thẳng vào đạo đức, an toàn, hạn chế kỹ thuật và tác động kinh tế – xã hội của AI một cách khách quan, tỉnh táo.',
          keyPoints: [
            'Cân bằng góc nhìn giữa cơ hội khổng lồ và rủi ro thực sự của AI.',
            'Tìm hiểu về thiên kiến thuật toán, tấn công đối nghịch, lạm dụng AI, nước đang phát triển và tương lai việc làm.',
          ],
        },
      },
      {
        index: 29,
        videoId: '8ZhWtBIl9ts',
        title: 'Week 4 - Video 2 - A realistic view of AI',
        duration: '7:13',
        section: 'Week 4',
        summary: {
          coreIdea:
            'Tránh 2 thái cực sai lầm: quá thổi phồng (lo robot thống trị thế giới ngay lập tức) và quá bi quan (coi AI vô dụng).',
          keyPoints: [
            'Explainability (Tính giải thích): Mạng nơ-ron thường là “hộp đen” (black box), khó giải thích chi tiết lý do ra quyết định.',
            'Hiệu năng dễ giảm mạnh khi môi trường/dữ liệu thay đổi so với lúc huấn luyện (distribution shift).',
            'Nhạy cảm với thiên kiến dữ liệu và tấn công đối nghịch, đồng thời phụ thuộc lớn vào dữ liệu sạch.',
          ],
          keyTerms: [
            { en: 'Explainability', vi: 'Khả năng giải thích quyết định của AI' },
            { en: 'Black Box', vi: 'Hộp đen (khó nhìn bên trong cách suy luận)' },
            { en: 'Distribution Shift', vi: 'Sự dịch chuyển phân phối dữ liệu' },
          ],
        },
      },
      {
        index: 30,
        videoId: '1bGNzboXaD0',
        title: 'Week 4 - Video 3 - Discrimination / Bias',
        duration: '9:25',
        section: 'Week 4',
        summary: {
          coreIdea:
            'AI không tự sinh ra định kiến — nó học và khuếch đại thiên kiến có sẵn trong dữ liệu lịch sử của con người, nhưng hoàn toàn có cách giảm thiểu.',
          keyPoints: [
            'Nếu dữ liệu lịch sử mang định kiến giới tính/chủng tộc, mô hình tuyển dụng hay chấm tín dụng AI sẽ vô tình lặp lại bất công đó.',
            'Giải pháp 1: Áp dụng kỹ thuật khử thiên kiến (debiasing algorithms) vào mô hình.',
            'Giải pháp 2: Dùng dữ liệu đa dạng, kiểm toán minh bạch (auditing) và xây dựng đội ngũ phát triển đa dạng để sớm phát hiện điểm mù.',
          ],
          example:
            'Ví dụ kinh điển trong NLP: mô hình học từ báo chí cũ suy ra “Man : Computer Programmer = Woman : Homemaker (Nội trợ)” — các nhà nghiên cứu đã tạo thuật toán khử thành phần giới tính để sửa lỗi này.',
          keyTerms: [
            { en: 'Algorithmic Bias', vi: 'Thiên kiến thuật toán' },
            { en: 'Debiasing', vi: 'Kỹ thuật khử thiên kiến' },
            { en: 'Auditing Process', vi: 'Quy trình kiểm toán công bằng' },
          ],
        },
      },
      {
        index: 31,
        videoId: 'QpPIj-VRQNQ',
        title: 'Week 4 - Video 4 - Adversarial attacks on AI',
        duration: '7:56',
        section: 'Week 4',
        summary: {
          coreIdea:
            'Tấn công đối nghịch là việc chỉnh sửa cực nhỏ đầu vào (mắt người khó thấy) nhằm đánh lừa hệ thống AI nhận diện sai hoàn toàn.',
          keyPoints: [
            'Gồm 2 dạng: Tấn công số (chỉnh vài pixel trong ảnh) và Tấn công vật lý (dán nhãn/đeo phụ kiện ngoài đời thực).',
            'Tương tự cuộc chiến Spam vs Anti-spam, ngành AI liên tục phát triển kỹ thuật phòng vệ (adversarial defenses) cho các ứng dụng an ninh trọng yếu.',
          ],
          example:
            'Thêm lớp nhiễu vô hình khiến AI nhìn chim ruồi thành cái búa; dán vài miếng sticker lên biển báo STOP khiến xe tự lái tưởng là biển giới hạn tốc độ; đeo cặp kính họa tiết đánh lừa nhận diện khuôn mặt.',
          keyTerms: [
            { en: 'Adversarial Attack', vi: 'Tấn công đối nghịch đánh lừa AI' },
            { en: 'Adversarial Defense', vi: 'Kỹ thuật phòng thủ chống đánh lừa' },
          ],
        },
      },
      {
        index: 32,
        videoId: 'o0o1hR47Bhc',
        title: 'Week 4 - Video 5 - Adverse uses of AI',
        duration: '4:06',
        section: 'Week 4',
        summary: {
          coreIdea:
            'Giống mọi công nghệ mạnh mẽ khác, AI có thể bị kẻ xấu lạm dụng — nhận diện sớm các rủi ro giúp cộng đồng xây hàng rào phòng vệ.',
          keyPoints: [
            'Deepfakes: Giả mạo video/giọng nói y như thật để bôi nhọ hoặc lừa đảo.',
            'Đe dọa dân chủ & giám sát áp bức: Theo dõi người dân quá mức hoặc thao túng dư luận.',
            'Tự động sinh bình luận/đánh giá giả (fake reviews) hàng loạt và tối ưu tấn công mạng lừa đảo.',
          ],
          keyTerms: [
            { en: 'Deepfake', vi: 'Video/giọng nói giả mạo bằng Deep Learning' },
            { en: 'Adverse Uses', vi: 'Hành vi lạm dụng công nghệ vào mục đích xấu' },
          ],
        },
      },
      {
        index: 33,
        videoId: 'oycuLEOP6Kg',
        title: 'Week 4 - Video 6 - AI and developing economies',
        duration: '7:33',
        section: 'Week 4',
        summary: {
          coreIdea:
            'Các nền kinh tế đang phát triển có cơ hội “nhảy cóc” (leapfrogging) bằng cách đưa AI vào chính các ngành thế mạnh bản địa.',
          keyPoints: [
            'Mỹ và Trung Quốc đang dẫn đầu về nghiên cứu nền tảng, nhưng cơ hội ứng dụng thực tế ở các quốc gia đang phát triển vẫn cực kỳ rộng mở.',
            'Tập trung áp dụng AI vào ngành trụ cột bản địa: nông nghiệp, sản xuất, y tế cơ sở, giáo dục trực tuyến.',
            'Tận dụng lợi thế dữ liệu địa phương và đầu tư mạnh vào giáo dục kỹ năng số.',
          ],
          example:
            'Tương tự cách nhiều nước đang phát triển nhảy thẳng từ tiền mặt sang thanh toán di động mà bỏ qua giai đoạn thẻ tín dụng, AI mở ra cơ hội nhảy cóc trong y tế & giáo dục.',
          keyTerms: [
            { en: 'Leapfrogging', vi: 'Phát triển nhảy cóc công nghệ' },
            { en: 'Developing Economies', vi: 'Các nền kinh tế đang phát triển' },
          ],
        },
      },
      {
        index: 34,
        videoId: 'P9VsuBTnONY',
        title: 'Week 4 - Video 7 - AI and jobs',
        duration: '7:13',
        section: 'Week 4',
        summary: {
          coreIdea:
            'AI sẽ tự động hóa nhiều công việc lặp lại nhưng cũng tạo ra nhiều việc làm mới — chìa khóa thích nghi là Học tập suốt đời và lưới an sinh gắn đào tạo lại.',
          keyPoints: [
            'Conditional Basic Income (Thu nhập cơ bản có điều kiện): Hỗ trợ tài chính cho người mất việc gắn với điều kiện tham gia học nghề mới (hiệu quả hơn trợ cấp thụ động).',
            'Lifelong Learning (Học tập suốt đời): Không còn mô hình học đại học 4 năm rồi làm 40 năm — ai cũng cần liên tục nâng cấp kỹ năng.',
            'Cần chính sách xã hội và cộng đồng chung tay để quá trình chuyển dịch công bằng cho tất cả mọi người.',
          ],
          keyTerms: [
            { en: 'Conditional Basic Income', vi: 'Thu nhập cơ bản có điều kiện (gắn học tập)' },
            { en: 'Lifelong Learning', vi: 'Học tập suốt đời' },
            { en: 'Job Displacement', vi: 'Sự dịch chuyển/thay thế việc làm' },
          ],
        },
      },
      {
        index: 35,
        videoId: 'u5UTGbHP9oE',
        title: 'Week 4 - Video 8 - Conclusion',
        duration: '3:46',
        section: 'Week 4',
        summary: {
          coreIdea:
            'Tổng kết hành trình 4 tuần: Bạn đã nắm trọn bức tranh toàn diện về AI (Công nghệ · Dự án · Chiến lược · Đạo đức) để ứng dụng tích cực vào sự nghiệp.',
          keyPoints: [
            'Bạn đã hiểu rõ bản chất ML/Deep Learning/Data Science, cách chọn & chạy dự án AI, chiến lược chuyển đổi doanh nghiệp và trách nhiệm đạo đức.',
            'Dù làm ở bất kỳ ngành nghề nào, sự hiểu biết đúng đắn của bạn sẽ giúp định hướng AI mang lại giá trị tốt đẹp cho cuộc sống và xã hội.',
          ],
        },
      },
    ],
  },
];

export function findCuratedPlaylistByVideoId(videoId: string): {
  playlist: CuratedYoutubePlaylist;
  indexInPlaylist: number;
} | null {
  for (const pl of CURATED_YOUTUBE_PLAYLISTS) {
    const idx = pl.videos.findIndex((v) => v.videoId === videoId);
    if (idx !== -1) {
      return { playlist: pl, indexInPlaylist: idx };
    }
  }
  return null;
}
