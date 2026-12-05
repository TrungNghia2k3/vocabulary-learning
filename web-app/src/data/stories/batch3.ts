import { RawStoryEntry, StoryBridge } from "./types";

export const BATCH3_STORIES: RawStoryEntry[] = [
  // =========================================================================
  // MYSTERY (30 stories)
  // =========================================================================
  {
    genre: "mystery",
    emoji: "🧳",
    titleEn: "The Unclaimed Leather Suitcase",
    titleVi: "Chiếc vali da bị bỏ quên",
    speakers: ["Clara", "Owen"],
    introEn:
      "At midnight on Platform 4, Clara and Owen spotted a worn leather suitcase sitting under a flickering lamp with no passenger in sight. Taped neatly to the brass handle was a pocket watch still ticking steadily.",
    introVi:
      "Nửa đêm ở sân ga số 4, Clara và Owen bắt gặp một chiếc vali da sờn cũ nằm dưới ngọn đèn nhấp nháy mà chẳng thấy chủ nhân đâu. Dán ngay ngắn trên tay cầm bằng đồng là một chiếc đồng hồ quả quýt vẫn chạy tích tắc đều đặn.",
    outroEn:
      "When the station master opened the lost-and-found ledger, the exact same suitcase tag had already been signed for ten years ago.",
    outroVi:
      "Khi trưởng ga mở cuốn sổ đồ thất lạc, mã thẻ của chiếc vali ấy hóa ra đã có người ký nhận từ tận mười năm trước.",
  },
  {
    genre: "mystery",
    emoji: "📱",
    titleEn: "Three Words from an Unknown Number",
    titleVi: "Ba từ từ số máy lạ",
    speakers: ["Hana", "Leo"],
    introEn:
      "On Hana's first night in her newly rented apartment, her phone buzzed with a text from an unlisted number: 'Check board three.' Curious and slightly unsettled, she called Leo over to inspect the creaky hallway floor.",
    introVi:
      "Đêm đầu tiên dọn vào căn hộ mới thuê, điện thoại Hana rung lên tin nhắn từ một số máy lạ: 'Kiểm tra tấm ván thứ ba.' Vừa tò mò vừa hơi chột dạ, cô gọi Leo sang xem kỹ lại hành lang gỗ kêu cọt kẹt.",
    outroEn:
      "Beneath the loose oak plank sat a tin box full of vintage sketches—and a friendly note welcoming the next tenant.",
    outroVi:
      "Bên dưới tấm ván sồi lỏng lẻo là một hộp thiếc đầy tranh phác họa cũ — kèm một mẩu giấy thân thiện chào đón người thuê mới.",
  },
  {
    genre: "mystery",
    emoji: "🖼️",
    titleEn: "The Portrait Behind the Attic Wallpaper",
    titleVi: "Bức chân dung sau lớp giấy dán tường gác mái",
    speakers: ["Nora", "Sam"],
    introEn:
      "While clearing out their grandmother's dusty attic, Nora tugged at a peeling strip of floral wallpaper and revealed an oil painting hidden inside the wall. In the bottom corner, someone had painted a date and a tiny golden compass.",
    introVi:
      "Trong lúc dọn căn gác mái đầy bụi của bà ngoại, Nora kéo mảng giấy dán tường hoa đang bong tróc và phát hiện một bức tranh sơn dầu giấu kín trong tường. Ở góc dưới, ai đó đã vẽ một mốc ngày tháng cùng chiếc la bàn vàng tí hon.",
    outroEn:
      "By sunset, they realized the portrait wasn't of a stranger at all—it was the original architect who designed their quiet street.",
    outroVi:
      "Đến lúc hoàng hôn, hai người mới nhận ra nhân vật trong tranh chẳng hề xa lạ — đó chính là vị kiến trúc sư đầu tiên thiết kế con phố yên bình này.",
  },
  {
    genre: "mystery",
    emoji: "🗒️",
    titleEn: "The Half-Torn Field Notebook",
    titleVi: "Trang sổ tay bị xé dở",
    speakers: ["Minh", "Tessa"],
    introEn:
      "Minh bought a vintage trench coat at a weekend flea market and pulled a half-torn notebook page from the inner pocket. Four city addresses were scribbled down in neat blue ink, with the final one underlined twice.",
    introVi:
      "Minh mua một chiếc áo măng tô cũ ở chợ đồ si cuối tuần và rút ra từ túi trong một trang sổ tay bị xé dở. Bốn địa chỉ trong thành phố được viết nắn nót bằng mực xanh, riêng dòng cuối gạch chân hai lần.",
    outroEn:
      "Following the trail led them straight to a tiny courtyard bookshop where the missing second half of the page was framed behind the counter.",
    outroVi:
      "Lần theo dấu vết, cả hai tìm tới một hiệu sách nhỏ trong con hẻm nơi nửa trang giấy còn thiếu đang được đóng khung treo ngay sau quầy.",
  },
  {
    genre: "mystery",
    emoji: "🚪",
    titleEn: "Three Soft Knocks at 2 AM",
    titleVi: "Ba tiếng gõ cửa lúc hai giờ sáng",
    speakers: ["Eli", "Maya"],
    introEn:
      "Rain tapped steadily against the window when three polite, unmistakable knocks echoed through Eli's quiet hallway at 2 AM. Opening the door a crack, Eli and Maya saw an empty porch and a folded cafe napkin weighted down by a shiny coin.",
    introVi:
      "Mưa gõ đều lên khung cửa kính thì ba tiếng gõ cửa nhẹ mà rõ vang khắp hành lang yên ắng nhà Eli lúc hai giờ sáng. Hé cửa nhìn ra, Eli và Maya chỉ thấy hiên nhà trống trơn cùng một tờ khăn giấy quán cà phê đặt dưới đồng xu sáng bóng.",
    outroEn:
      "Inside the napkin was a hasty sketch of a stray puppy—and the address of the baker across the street who needed help catching him.",
    outroVi:
      "Mở tờ khăn giấy ra là nét vẽ vội một chú cún đi lạc — kèm địa chỉ bác thợ bánh bên kia đường đang cần người phụ tìm bé.",
  },
  {
    genre: "mystery",
    emoji: "🗝️",
    titleEn: "The Brass Key in the Sugar Jar",
    titleVi: "Chiếc chìa khóa đồng trong hũ đường",
    speakers: ["June", "Victor"],
    introEn:
      "Helping pack up an old neighborhood bakery before its renovation, June shook a ceramic sugar jar and heard a sharp metallic clink. Out rolled a heavy antique brass key stamped with the number seven.",
    introVi:
      "Khi phụ dọn dẹp tiệm bánh cũ trong khu phố trước ngày sửa sang, June lắc hũ đường bằng gốm và nghe tiếng kim loại va lách cách. Lăn ra từ bên trong là một chiếc chìa khóa đồng cổ khá nặng có khắc số bảy.",
    outroEn:
      "They finally found the matching lock behind the pantry shelf, revealing the founder's handwritten recipe book untouched for forty years.",
    outroVi:
      "Cuối cùng họ tìm thấy ổ khóa tương ứng sau kệ kho, mở ra cuốn sổ công thức viết tay của người sáng lập suốt bốn mươi năm chưa ai chạm tới.",
  },
  {
    genre: "mystery",
    emoji: "🕰️",
    titleEn: "The Clockmaker's Pawnshop",
    titleVi: "Tiệm cầm đồ của người thợ đồng hồ",
    speakers: ["Iris", "Caleb"],
    introEn:
      "Tucked down a foggy cobblestone alley, the corner pawnshop only flipped its open sign after dusk. Stepping inside out of the drizzle, Iris froze when she recognized a silver locket resting quietly inside the glass display case.",
    introVi:
      "Nép mình trong con hẻm lát đá phủ sương, tiệm cầm đồ góc phố chỉ lật biển mở cửa sau khi trời sập tối. Bước vào trú mưa, Iris sững người khi nhận ra chiếc mặt dây chuyền bạc nằm lặng lẽ trong tủ kính.",
    outroEn:
      "The shopkeeper smiled knowingly and admitted he had kept the locket off the sale shelf for months, waiting for someone who knew its tune.",
    outroVi:
      "Ông chủ tiệm mỉm cười đầy ẩn ý rồi thú nhận ông đã cất chiếc dây chuyền khỏi kệ bán suốt nhiều tháng, chỉ chờ người biết giai điệu bên trong nó.",
  },
  {
    genre: "mystery",
    emoji: "📚",
    titleEn: "Pencil Marks in Chapter Nine",
    titleVi: "Những dấu chì mờ ở chương chín",
    speakers: ["Duy", "Rachel"],
    introEn:
      "Borrowing a faded architecture manual from the city library, Duy noticed tiny pencil dots placed deliberately beneath certain letters in Chapter Nine. Over iced tea, he and Rachel began copying the marked letters onto a fresh notepad.",
    introVi:
      "Mượn một cuốn sách kiến trúc ngả màu ở thư viện thành phố, Duy phát hiện những chấm bút chì tí hon đánh dấu rất có chủ ý dưới vài chữ cái ở chương chín. Bên ly trà đá, cậu và Rachel bắt đầu chép các chữ cái ấy sang tờ giấy mới.",
    outroEn:
      "The decoded phrase pointed to the library's top-floor reading alcove, where a hidden time capsule from the class of 1994 rested safely.",
    outroVi:
      "Dòng chữ giải mã chỉ thẳng tới góc đọc sách tầng cao nhất của thư viện, nơi một hộp ký ức thời gian của niên khóa 1994 vẫn nằm nguyên vẹn.",
  },
  {
    genre: "mystery",
    emoji: "💍",
    titleEn: "The Missing Sapphire Heirloom",
    titleVi: "Chiếc nhẫn ngọc bích gia truyền biến mất",
    speakers: ["Linh", "Arthur"],
    introEn:
      "Ten minutes before the family anniversary toast, the navy velvet ring box sitting atop the grand piano was discovered completely empty. Before anyone could panic, Linh and Arthur quietly retraced every guest's footsteps through the parlor.",
    introVi:
      "Mười phút trước màn nâng ly kỷ niệm của gia đình, chiếc hộp nhung xanh đặt trên cây đàn piano bỗng trống không. Trước khi mọi người kịp hoảng hốt, Linh và Arthur lặng lẽ lần lại dấu chân từng vị khách qua phòng khách.",
    outroEn:
      "The mystery ended in bursts of laughter when they spotted the ring sparkling proudly inside the family magpie's nest on the balcony.",
    outroVi:
      "Bí ẩn khép lại bằng những tràng cười giòn tan khi cả hai thấy chiếc nhẫn đang lấp lánh đầy tự hào trong tổ chú chim ác là ngoài ban công.",
  },
  {
    genre: "mystery",
    emoji: "🚆",
    titleEn: "The Passenger in Seat 14B",
    titleVi: "Vị khách kỳ lạ ở ghế 14B",
    speakers: ["Marcus", "Sofia"],
    introEn:
      "On the midnight express winding toward the coast, the polite gentleman in Seat 14B stepped off at a tiny misty stop and never returned. On his folded tray table lay a cream envelope sealed with dark green wax.",
    introVi:
      "Trên chuyến tàu đêm uốn lượn về miền biển, quý ông lịch thiệp ngồi ghế 14B bước xuống một ga nhỏ mù sương rồi không quay lại nữa. Trên bàn gấp trước ghế chỉ còn một phong bì màu kem niêm phong bằng sáp xanh đậm.",
    outroEn:
      "When they handed the envelope to the conductor, he laughed softly—the mysterious passenger was a beloved novelist who left early chapters for lucky travelers.",
    outroVi:
      "Khi cả hai đưa phong bì cho nhân viên soát vé, anh khẽ bật cười — vị khách bí ẩn ấy là một tiểu thuyết gia nổi tiếng hay để lại chương truyện mới cho những hành khách hữu duyên.",
  },
  {
    genre: "mystery",
    emoji: "🗼",
    titleEn: "The Light That Blinked Twice",
    titleVi: "Ngọn hải đăng nháy sáng hai lần",
    speakers: ["Khai", "Elena"],
    introEn:
      "Everyone in the harbor town swore the stone lighthouse on the headland had been locked and powerless for twenty years. Yet at dusk, Khai and Elena stood on the breakwater watching its lantern blink twice, pause, and blink again.",
    introVi:
      "Ai ở thị trấn cảng cũng khẳng định ngọn hải đăng đá ngoài mũi đất đã khóa cửa và mất điện suốt hai mươi năm. Vậy mà lúc chạng vạng, Khai và Elena đứng trên bờ kè vẫn thấy đèn hải đăng nháy hai nhịp, ngừng lại, rồi lại nháy tiếp.",
    outroEn:
      "Hiking up the cliff at dawn revealed an elderly amateur astronomer using a solar mirror to signal his brother across the bay.",
    outroVi:
      "Leo lên vách đá lúc bình minh, cả hai bắt gặp một ông lão mê thiên văn đang dùng gương năng lượng mặt trời để gửi tín hiệu cho em trai bên kia vịnh.",
  },
  {
    genre: "mystery",
    emoji: "📮",
    titleEn: "The Unsigned Postcard from Lisbon",
    titleVi: "Tấm bưu thiếp không ký tên từ Lisbon",
    speakers: ["Chloe", "Daniel"],
    introEn:
      "Every single October for three years, an unsigned postcard arrived in Chloe's mailbox—each from a different port city and each bearing a hand-drawn lighthouse. This year's card from Lisbon finally included a tiny postscript in the margin.",
    introVi:
      "Suốt ba năm liền cứ đúng tháng Mười, một tấm bưu thiếp không ký tên lại nằm trong hòm thư nhà Chloe — mỗi lần từ một thành phố cảng khác nhau và đều vẽ tay một ngọn hải đăng. Riêng tấm năm nay gửi từ Lisbon cuối cùng cũng có dòng tái bút nhỏ bên lề.",
    outroEn:
      "Recognizing the whimsical penmanship at last, Chloe grinned as she realized her globe-trotting aunt was turning her travels into a yearly treasure hunt.",
    outroVi:
      "Cuối cùng cũng nhận ra nét chữ bay bổng quen thuộc, Chloe bật cười khi biết cô của mình đang biến những chuyến chu du thế giới thành trò săn kho báu thường niên.",
  },
  {
    genre: "mystery",
    emoji: "📖",
    titleEn: "The Sliding Oak Bookshelf",
    titleVi: "Kệ sách gỗ sồi tự trượt mở",
    speakers: ["Julian", "Mei"],
    introEn:
      "Reaching for an oversized world atlas in her uncle's study, Mei heard a low wooden click as the entire oak bookshelf swung inward three inches. Inside the hidden alcove stood a small writing desk with two surprisingly fresh coffee rings.",
    introVi:
      "Với tay lấy cuốn tập bản đồ cỡ lớn trong phòng đọc của chú, Mei nghe tiếng gỗ khẽ tách khi cả kệ sách sồi trượt vào trong vài phân. Bên trong căn phòng nhỏ giấu kín là chiếc bàn viết có hai vệt cà phê còn khá mới.",
    outroEn:
      "Her uncle stepped in holding two mugs, laughing that someone had finally discovered his quiet hideaway for writing mystery novels.",
    outroVi:
      "Người chú bước vào với hai tách cà phê trên tay, bật cười vì cuối cùng cũng có người phát hiện ra góc trốn yên tĩnh để ông viết tiểu thuyết trinh thám.",
  },
  {
    genre: "mystery",
    emoji: "🌷",
    titleEn: "Black Tulips with No Sender",
    titleVi: "Bó tulip đen không ghi tên người gửi",
    speakers: ["Vivi", "Gabe"],
    introEn:
      "A sleek paper bundle of rare black tulips was delivered to Vivi's tiny art gallery just before opening hour, with no card attached. Tucked carefully inside the satin ribbon was a polished copper token stamped with an owl.",
    introVi:
      "Một bó tulip đen quý hiếm được giao tới phòng tranh nhỏ của Vivi ngay trước giờ mở cửa mà chẳng kèm tấm thiệp nào. Cài khéo léo trong dải ruy-băng lụa là một đồng xu đồng khắc hình chim cú.",
    outroEn:
      "Later that evening, the mystery collector finally walked in wearing a matching owl lapel pin and offered to fund Vivi's autumn exhibition.",
    outroVi:
      "Tối hôm đó, nhà sưu tập bí ẩn cuối cùng cũng ghé thăm với chiếc ghim cài áo hình cú y hệt và đề nghị tài trợ cho triển lãm mùa thu của Vivi.",
  },
  {
    genre: "mystery",
    emoji: "⏳",
    titleEn: "The Clock That Stopped at 11:47",
    titleVi: "Chiếc đồng hồ dừng đúng 11 giờ 47",
    speakers: ["Henry", "Sora"],
    introEn:
      "During an autumn storm at the cliffside inn, every wall clock in the lobby froze simultaneously at 11:47—except one brass pendulum humming downstairs. Intrigued, Henry and Sora grabbed flashlights to see what made the cellar clock different.",
    introVi:
      "Giữa cơn bão mùa thu ở nhà trọ ven vách đá, mọi chiếc đồng hồ treo tường ở sảnh đồng loạt đứng im lúc 11 giờ 47 — ngoại trừ một chiếc đồng hồ quả lắc vẫn chạy dưới hầm. Tò mò, Henry và Sora cầm đèn pin xuống xem điều gì làm nó khác biệt.",
    outroEn:
      "The culprit turned out to be an old magnetic breaker panel tripped by lightning, leaving only the mechanical heirloom untouched.",
    outroVi:
      "Thủ phạm hóa ra là bảng cầu dao từ cũ kỹ bị sét đánh ngắt điện, chỉ còn duy nhất chiếc đồng hồ cơ gia truyền chẳng hề hấn gì.",
  },
  {
    genre: "mystery",
    emoji: "🗞️",
    titleEn: "The Hidden Message in Sunday's Crossword",
    titleVi: "Thông điệp ẩn trong ô chữ Chủ nhật",
    speakers: ["Arthur"],
    introEn:
      "Sipping black coffee on his porch, retired editor Arthur started filling in the Sunday newspaper crossword and suddenly froze mid-pencil stroke. Every single diagonal answer spelled out the secret café where his old press club used to meet.",
    introVi:
      "Nhấp ngụm cà phê đen ngoài hiên, vị biên tập viên nghỉ hưu Arthur bắt đầu giải ô chữ báo Chủ nhật rồi bỗng khựng lại giữa nét bút chì. Toàn bộ các đáp án đường chéo ghép lại thành tên quán cà phê bí mật nơi hội báo chí cũ từng tụ họp.",
    outroEn:
      "Arriving at that sunlit corner table an hour later, he found five old colleagues grinning behind a surprise retirement cake.",
    outroVi:
      "Đến chiếc bàn góc ngập nắng ấy một tiếng sau, ông thấy năm người đồng nghiệp cũ đang cười rạng rỡ bên chiếc bánh mừng nghỉ hưu bất ngờ.",
  },
  {
    genre: "mystery",
    emoji: "☂️",
    titleEn: "The Wrong Umbrella at the Opera",
    titleVi: "Chiếc ô cầm nhầm ở nhà hát lớn",
    speakers: ["Tuan", "Camille"],
    introEn:
      "Rushing out of the opera house into a sudden downpour, Tuan accidentally grabbed a black umbrella identical to his own. When he twisted the curved wooden handle at home, a tiny hidden cylinder popped open with a rolled-up stage blueprint.",
    introVi:
      "Vội vã bước ra khỏi nhà hát giữa cơn mưa rào bất chợt, Tuấn vô tình cầm nhầm một chiếc ô đen giống hệt của mình. Về tới nhà, khi xoay tay cầm gỗ cong, một ống rỗng nhỏ bật mở để lộ bản vẽ sân khấu cuộn tròn.",
    outroEn:
      "Returning the umbrella the next afternoon earned them front-row seats and a backstage tour from the grateful set designer.",
    outroVi:
      "Chiều hôm sau mang ô đi trả, cả hai được nhà thiết kế sân khấu cảm kích tặng luôn vé hàng ghế đầu kèm chuyến tham quan hậu trường.",
  },
  {
    genre: "mystery",
    emoji: "📻",
    titleEn: "Static on Channel 104.9",
    titleVi: "Tín hiệu lạ trên tần số 104.9",
    speakers: ["Ben", "Yuki"],
    introEn:
      "Driving down a quiet pine-lined mountain road after midnight, Ben nudged the car radio dial and caught a warm voice through the static. Oddly, the announcer was reading crisp coastal weather forecasts from thirty summers ago.",
    introVi:
      "Lái xe dọc con đường đèo rợp thông sau nửa đêm, Ben xoay nhẹ nút dò đài trên xe và bắt được một giọng nói ấm áp giữa tiếng nhiễu sóng. Kỳ lạ là phát thanh viên lại đang đọc bản tin thời tiết vùng biển từ tận ba mươi mùa hè trước.",
    outroEn:
      "At the next overlook, they spotted a tiny hilltop community station airing an overnight nostalgic tape archive for night-shift drivers.",
    outroVi:
      "Tới trạm dừng tiếp theo, họ thấy một đài phát thanh cộng đồng nhỏ xíu trên đồi đang phát lại kho băng thu âm hoài niệm xuyên đêm cho tài xế đường dài.",
  },
  {
    genre: "mystery",
    emoji: "🐈‍⬛",
    titleEn: "The Silver Tag on the Alley Cat",
    titleVi: "Chiếc thẻ bạc trên cổ chú mèo hoang",
    speakers: ["Lana", "Kiet"],
    introEn:
      "Mochi, the neighborhood's favorite tuxedo cat, disappeared for five whole days before strolling casually back onto Lana's windowsill. Gleaming beneath his chin was a brand-new silver tag engraved with a pair of harbor coordinates.",
    introVi:
      "Mochi, chú mèo mướp đen trắng được cả xóm cưng chiều, bỗng mất tích năm ngày liền rồi ung dung nhảy lại lên bậu cửa nhà Lana. Lấp lánh dưới cổ chú là một chiếc thẻ bạc mới tinh khắc tọa độ ngoài bến cảng.",
    outroEn:
      "Following the coordinates led them to a cheerful boatbuilder who had adopted Mochi as his part-time workshop supervisor.",
    outroVi:
      "Lần theo tọa độ, họ tìm tới một anh thợ đóng thuyền vui tính hóa ra đã phong Mochi làm quản đốc bán thời gian cho xưởng mộc.",
  },
  {
    genre: "mystery",
    emoji: "🎶",
    titleEn: "The Melody That Unlocked a Drawer",
    titleVi: "Giai điệu mở khóa ngăn kéo bí mật",
    speakers: ["Grace", "Noah"],
    introEn:
      "Dusting a carved cedar desk inherited from a distant cousin, Grace wound up an old music box resting on the blotter. The instant the final chiming note rang out, a seamless side drawer popped open with a gentle spring.",
    introVi:
      "Lau bụi chiếc bàn gỗ tuyết tùng được thừa kế từ người họ hàng xa, Grace vặn dây cót hộp nhạc cũ đặt trên mặt bàn. Ngay khi nốt chuông cuối cùng ngân vang, một ngăn kéo giấu kín bên hông bật mở nhẹ nhàng.",
    outroEn:
      "Inside rested a bundle of silk-tied letters detailing a century-old love story that spanned two continents.",
    outroVi:
      "Bên trong là một xấp thư buộc ruy-băng lụa kể lại chuyện tình trăm năm vượt qua hai châu lục.",
  },
  {
    genre: "mystery",
    emoji: "🔖",
    titleEn: "The Bookmark from 1988",
    titleVi: "Tấm đánh dấu sách từ năm 1988",
    speakers: ["Trang", "Luke"],
    introEn:
      "Flipping open a secondhand detective paperback, Trang caught a faded bookstore receipt dated October 1988 fluttering to the table. On the reverse side, hasty handwriting read: 'Sorry I missed the train—check locker twelve.'",
    introVi:
      "Lật mở cuốn truyện trinh thám bìa mềm mua cũ, Trang kịp đỡ lấy tờ hóa đơn hiệu sách ngả màu đề tháng Mười năm 1988 rơi xuống bàn. Ở mặt sau là dòng chữ viết vội: 'Xin lỗi đã lỡ chuyến tàu — hãy kiểm tra tủ số mười hai.'",
    outroEn:
      "Though the old station lockers were long gone, the station museum had preserved the contents of Locker Twelve in a glass case—an unopened brass compass.",
    outroVi:
      "Dù dãy tủ gửi đồ cũ đã không còn, bảo tàng nhà ga vẫn lưu giữ món đồ trong tủ số mười hai sau tủ kính — một chiếc la bàn đồng chưa từng mở.",
  },
  {
    genre: "mystery",
    emoji: "🌿",
    titleEn: "Muddy Prints Among the Orchids",
    titleVi: "Dấu chân bùn giữa vườn lan",
    speakers: ["Dr. Lin", "Felix"],
    introEn:
      "Unlocking the botanical garden's glass conservatory at sunrise, Dr. Lin paused at the sight of neat muddy boot prints crossing the tiled aisle. Strangely, the trail ended abruptly beside the stone koi fountain with no return tracks.",
    introVi:
      "Mở khóa nhà kính vườn thực vật lúc bình minh, bác sĩ Lin khựng lại trước hàng dấu giày dính bùn đi thẳng qua lối lát gạch. Lạ lùng là dấu chân dừng đột ngột ngay cạnh đài phun nước đá mà chẳng hề có dấu quay ra.",
    outroEn:
      "Looking up into the glass rafters solved everything: a cheeky apprentice gardener had climbed the trellis to rescue a trapped sparrow.",
    outroVi:
      "Ngước nhìn lên giàn khung kính là mọi thứ sáng tỏ ngay: cậu phụ vườn nghịch ngợm đã trèo lên giàn leo để cứu một chú chim sẻ mắc kẹt.",
  },
  {
    genre: "mystery",
    emoji: "🎨",
    titleEn: "The Almost-Identical Landscape",
    titleVi: "Bức tranh phong cảnh gần như giống hệt",
    speakers: ["Eva", "Roman"],
    introEn:
      "Ten minutes before the evening art auction began, restorer Eva leaned close to the featured harbor painting and caught a faint whiff of fresh linseed oil. A tiny cloud near the lighthouse leaned left—whereas the catalog photo clearly leaned right.",
    introVi:
      "Mười phút trước phiên đấu giá nghệ thuật buổi tối, chuyên gia phục chế Eva ghé sát bức tranh bến cảng tâm điểm và thoảng ngửi thấy mùi dầu lanh mới. Đám mây nhỏ gần ngọn hải đăng nghiêng sang trái — trong khi ảnh danh mục rõ ràng nghiêng sang phải.",
    outroEn:
      "Quietly alerting the curator prevented an embarrassment and uncovered the real canvas resting safely in the wrong shipping crate backstage.",
    outroVi:
      "Âm thầm báo cho giám tuyển đã cứu cả buổi đấu giá khỏi một phen bối rối và tìm thấy bức tranh thật nằm nguyên vẹn trong thùng vận chuyển nhầm ở hậu trường.",
  },
  {
    genre: "mystery",
    emoji: "🚣",
    titleEn: "The Driftwood Skiff at Dawn",
    titleVi: "Con thuyền gỗ trôi dạt lúc rạng đông",
    speakers: ["Nam", "Claire"],
    introEn:
      "Jogging along the quiet morning pier, Nam and Claire noticed an unpainted wooden rowboat bumping gently against the pilings. Its oars were bone dry, a silver thermos of tea was still warm on the bench, yet not a soul was nearby.",
    introVi:
      "Chạy bộ dọc cầu cảng yên tĩnh buổi sớm, Nam và Claire thấy một chiếc thuyền gỗ mộc khẽ chạm vào cột gỗ. Mái chèo khô cong, bình trà bạc trên băng ghế vẫn còn âm ấm, nhưng xung quanh chẳng thấy bóng dáng một ai.",
    outroEn:
      "Five minutes later, a dripping local photographer surfaced beside the ladder, sheepishly admitting he had dived in after dropping his favorite lens cap.",
    outroVi:
      "Năm phút sau, một anh nhiếp ảnh gia địa phương ướt sũng trồi lên cạnh thang cảng, ngượng ngùng thú nhận mình vừa lặn xuống mò nắp ống kính bị rơi.",
  },
  {
    genre: "mystery",
    emoji: "🎟️",
    titleEn: "Ticket Number Zero",
    titleVi: "Tấm vé mang số không",
    speakers: ["Mia", "Jules"],
    introEn:
      "Taped discreetly underneath Mia's favorite cafe table was a heavy gold cinema ticket stamped 'Admit Two — Screening 00.' Following the small address printed along the edge brought her and Jules to a shuttered art-deco theater.",
    introVi:
      "Dán kín đáo dưới mặt bàn cà phê quen thuộc của Mia là một tấm vé xem phim ánh vàng dày dặn in dòng chữ 'Mời hai người — Suất chiếu 00.' Lần theo địa chỉ nhỏ in dọc mép vé, cô và Jules tìm tới một rạp chiếu cổ đã đóng cửa.",
    outroEn:
      "Inside awaited a cozy pop-up film society screening restored silent comedies with live piano music.",
    outroVi:
      "Bên trong là một câu lạc bộ điện ảnh bí mật ấm cúng đang chiếu phim hài câm phục chế kèm tiếng đàn piano sống.",
  },
  {
    genre: "mystery",
    emoji: "☕",
    titleEn: "The Chalkboard Special That Never Existed",
    titleVi: "Món đặc biệt trên bảng phấn không có thật",
    speakers: ["Ryan", "Sonia"],
    introEn:
      "Over three weeks of morning coffees, observant regular Ryan noticed the diner's chalkboard special changed to 'Blueberry Fog' only when a tall woman in a grey coat walked past the window. Nobody at the counter ever actually ordered it.",
    introVi:
      "Suốt ba tuần uống cà phê sáng, vị khách tinh ý Ryan nhận ra món đặc biệt trên bảng phấn của quán chỉ đổi thành 'Sương Việt Quất' đúng lúc một người phụ nữ mặc áo khoác xám đi ngang cửa kính. Chẳng ai tại quầy từng gọi món đó cả.",
    outroEn:
      "When Sonia finally asked the barista, she burst out laughing—it was the baker's secret signal to his sister that fresh blueberry scones were out of the oven.",
    outroVi:
      "Khi Sonia đánh liều hỏi anh pha chế, anh phá lên cười — đó là mật hiệu bí mật ông thợ bánh báo cho em gái biết mẻ bánh nướng việt quất mới vừa ra lò.",
  },
  {
    genre: "mystery",
    emoji: "🪞",
    titleEn: "Steam Letters on the Bathroom Mirror",
    titleVi: "Dòng chữ hiện lên trong hơi nước gương",
    speakers: ["Chloe"],
    introEn:
      "Stepping out of a hot shower in her rented lakeside cabin, Chloe watched crisp letters slowly materialize across the foggy mirror: 'Count twelve steps east of the cedar swing.' Her heart raced as she reached for her sweater.",
    introVi:
      "Bước ra khỏi phòng tắm nóng trong căn nhà gỗ thuê ven hồ, Chloe thấy từng chữ cái rõ nét dần hiện lên trên mặt gương mờ hơi nước: 'Đếm mười hai bước về phía đông chiếc xích đu gỗ.' Tim đập rộn ràng, cô vội khoác áo len chạy ra sân.",
    outroEn:
      "Buried beneath a painted river stone was a waterproof guestbook filled with warm wishes from ten years of previous cabin visitors.",
    outroVi:
      "Giấu dưới viên đá cuội vẽ màu là cuốn sổ lưu bút chống nước đầy ắp lời chúc ấm áp từ suốt mười năm khách ghé thăm trước đó.",
  },
  {
    genre: "mystery",
    emoji: "🏦",
    titleEn: "Vault Box 409",
    titleVi: "Hộp ký gửi số 409",
    speakers: ["David", "An"],
    introEn:
      "Sorting through a stack of neatly bound letters from An's great-aunt, David discovered an old bank receipt for Vault Box 409—paid in full for fifty years. Neither of them had any idea what could be worth guarding for half a century.",
    introVi:
      "Sắp xếp lại xấp thư buộc gọn gàng của bà cô An để lại, David phát hiện tờ biên lai ngân hàng cũ cho hộp ký gửi số 409 — đã đóng phí trọn gói năm mươi năm. Cả hai không tài nào đoán nổi thứ gì đáng được cất giữ suốt nửa thế kỷ.",
    outroEn:
      "Opening the steel box revealed a pristine first-edition botanical atlas and a joyful letter urging them to see the world together.",
    outroVi:
      "Mở chiếc hộp thép ra là một cuốn tập bản đồ thực vật bản in đầu tiên còn mới tinh cùng lá thư đầy vui tươi nhắn hai đứa hãy đi khắp thế giới cùng nhau.",
  },
  {
    genre: "mystery",
    emoji: "🛗",
    titleEn: "The Thirteenth-Floor Chime",
    titleVi: "Tiếng chuông thang máy tầng mười ba",
    speakers: ["Paul", "Nina"],
    introEn:
      "The brass panel inside the Grand Harbor Hotel clearly skipped straight from twelve to fourteen. Yet as Paul and Nina rode up after midnight, the vintage cage slowed gently between floors and chimed open onto a warmly lit corridor.",
    introVi:
      "Bảng nút đồng trong khách sạn Grand Harbor rõ ràng nhảy cóc từ tầng mười hai lên thẳng mười bốn. Ấy vậy mà khi Paul và Nina đi thang máy sau nửa đêm, buồng thang cổ chậm lại giữa hai tầng rồi ngân chuông mở ra một hành lang sáng đèn ấm áp.",
    outroEn:
      "A smiling night manager stepped out to explain it was the hotel's private rooftop conservatory—usually accessible only with the caretaker's key.",
    outroVi:
      "Vị quản lý ca đêm mỉm cười bước ra giải thích đó là nhà kính áp mái riêng của khách sạn — bình thường chỉ mở được bằng chìa khóa của người trông coi.",
  },
  {
    genre: "mystery",
    emoji: "💿",
    titleEn: "The Scratch on Track Four",
    titleVi: "Vết xước bí ẩn ở bài thứ tư",
    speakers: ["Huy", "Mona"],
    introEn:
      "Sliding a rare 1960s jazz vinyl out of its cardboard sleeve, Huy found a crisp typewritten slip warning: 'Do not skip the scratch at two minutes twelve.' Curious, he and Mona lowered the needle and leaned close to the warm speakers.",
    introVi:
      "Rút đĩa than nhạc jazz quý hiếm thập niên 60 ra khỏi vỏ bìa, Huy thấy một mẩu giấy đánh máy sắc nét dặn dò: 'Đừng tua qua vết xước ở phút hai giây mười hai.' Tò mò, cậu và Mona đặt kim đĩa xuống rồi ghé sát chiếc loa ấm tiếng.",
    outroEn:
      "Right past the gentle pop, the pianist whispered a hidden dedication to his newborn daughter—a secret never printed on the album cover.",
    outroVi:
      "Ngay sau tiếng lách tách khẽ khàng, nghệ sĩ dương cầm thì thầm lời đề tặng bí mật gửi cô con gái mới sinh — một điều chưa từng in trên bìa đĩa.",
  },

  // =========================================================================
  // SCI-FI (30 stories)
  // =========================================================================
  {
    genre: "scifi",
    emoji: "🤖",
    titleEn: "My Sarcastic Domestic Robot",
    titleVi: "Chú robot giúp việc siêu xéo xắt",
    speakers: ["Kira", "Pip-4"],
    introEn:
      "Kira upgraded her apartment with Pip-4, the sleekest domestic helper bot on the market. While Pip-4 folded laundry with laser precision, its newly installed 'witty personality patch' came with merciless commentary on Kira's midnight snack habits.",
    introVi:
      "Kira nâng cấp căn hộ với Pip-4, mẫu robot giúp việc xịn xò nhất thị trường. Dù Pip-4 gấp quần áo chuẩn xác từng milimet, bản cập nhật 'tính cách hóm hỉnh' mới cài lại đi kèm những màn cà khịa không thương tiếc thói quen ăn đêm của Kira.",
    outroEn:
      "Despite swearing she would downgrade its humor setting, Kira secretly admitted the apartment felt much livelier with Pip-4 around.",
    outroVi:
      "Dù cứ dọa sẽ hạ mức hài hước của nó xuống, Kira vẫn thầm công nhận căn hộ vui hơn hẳn từ ngày có Pip-4.",
  },
  {
    genre: "scifi",
    emoji: "⏱️",
    titleEn: "The Watch That Paused Tuesday",
    titleVi: "Chiếc đồng hồ tạm dừng ngày thứ Ba",
    speakers: ["Alex", "Zoe"],
    introEn:
      "Pressing the hidden sapphire crown on his thrift-store wristwatch froze raindrops mid-air and silenced the entire downtown intersection. Alex had exactly sixty calm seconds per tap to catch his breath—or share the magic with Zoe.",
    introVi:
      "Bấm vào núm ngọc bích giấu kín trên chiếc đồng hồ đeo tay mua cũ khiến hạt mưa đứng yên giữa không trung và cả ngã tư trung tâm im bặt. Alex có đúng sáu mươi giây bình yên cho mỗi lần bấm để thở dốc — hoặc chia sẻ phép màu ấy với Zoe.",
    outroEn:
      "When time smoothly resumed, nobody on the avenue noticed a thing—except that two spilled coffees had somehow righted themselves.",
    outroVi:
      "Khi thời gian trôi lại êm ru, chẳng ai trên đại lộ hay biết điều gì — ngoại trừ việc hai ly cà phê suýt đổ bỗng đứng ngay ngắn trở lại.",
  },
  {
    genre: "scifi",
    emoji: "🌊",
    titleEn: "Rush Hour in New Atlantis",
    titleVi: "Giờ cao điểm ở thành phố đáy biển",
    speakers: ["Taro", "Maya"],
    introEn:
      "Commuting two kilometers beneath the Atlantic inside transparent rail tubes was usually serene—until a playful pod of whales decided to nap near Junction Six. Taro and Maya leaned against the glass, watching bioluminescent schools drift past the stalled train.",
    introVi:
      "Đi làm ở độ sâu hai cây số dưới lòng Đại Tây Dương trong đường ống tàu trong suốt vốn rất thư thái — cho tới khi một đàn cá voi tinh nghịch nằm ngủ ngay gần ngã sáu. Taro và Maya tựa vào mặt kính, ngắm đàn cá phát sáng lững lờ trôi qua con tàu đang tạm dừng.",
    outroEn:
      "Being fifteen minutes late never bothered anyone in New Atlantis, especially when the official transit excuse was 'whales on the track.'",
    outroVi:
      "Trễ mười lăm phút chưa bao giờ làm ai khó chịu ở New Atlantis, nhất là khi lý do chính thức của nhà ga là 'kẹt cá voi trên đường ray.'",
  },
  {
    genre: "scifi",
    emoji: "🍜",
    titleEn: "Midnight Ramen on Mars",
    titleVi: "Quán mì đêm trên sao Hỏa",
    speakers: ["Kenji", "Sora"],
    introEn:
      "Under the rosy dome of Crater Seven, a tiny neon-lit counter served steaming miso noodles engineered to stay neatly inside low-gravity bowls. After a long solar-panel shift, Kenji and Sora slid onto magnetic stools to swap stories.",
    introVi:
      "Dưới mái vòm ánh hồng của miệng hố số Bảy, một quầy ăn nhỏ rực đèn neon phục vụ tô mì miso nghi ngút khói được thiết kế để nước dùng không bay lơ lửng trong trọng lực thấp. Sau ca trực pin mặt trời dài, Kenji và Sora ngồi lên ghế từ tính vừa ăn vừa tám chuyện.",
    outroEn:
      "Outside the dome, red dust swirled across the canyon, yet inside the diner it felt just like a rainy night back on Earth.",
    outroVi:
      "Ngoài mái vòm, bụi đỏ cuộn bay khắp hẻm núi, nhưng bên trong quán ăn lại ấm cúng hệt như một đêm mưa ở Trái Đất.",
  },
  {
    genre: "scifi",
    emoji: "🕶️",
    titleEn: "The Glasses That Displayed Thoughts",
    titleVi: "Cặp kính đọc thấu suy nghĩ",
    speakers: ["Liam", "Chloe"],
    introEn:
      "Beta-testing a prototype pair of neural smart glasses at a crowded cafe sounded harmless until tiny glowing captions began hovering above everyone's heads. Liam nearly choked on his espresso when he saw what the polite barista actually thought of his order.",
    introVi:
      "Thử nghiệm cặp kính thông minh đọc sóng não trong quán cà phê đông đúc tưởng chừng vô hại cho tới khi những dòng phụ đề phát sáng nhỏ xíu hiện lơ lửng trên đầu mọi người. Liam suýt sặc cà phê khi thấy anh pha chế lịch sự thực ra nghĩ gì về món anh gọi.",
    outroEn:
      "Ten minutes later, Liam happily toggled the feature off—some polite mysteries, he decided, are far better left unread.",
    outroVi:
      "Mười phút sau, Liam vui vẻ tắt phứt tính năng đó đi — cậu kết luận có những sự lịch sự bí ẩn thà đừng đọc được thì hơn.",
  },
  {
    genre: "scifi",
    emoji: "⚡",
    titleEn: "The Commuter Teleporter Glitch",
    titleVi: "Sự cố buồng dịch chuyển giờ đi làm",
    speakers: ["Nadia", "Ben"],
    introEn:
      "Morning teleportation cut Nadia's commute from ninety minutes to two seconds—provided the city relay didn't hiccup in humid weather. Stepping neatly into her office lobby, she and Ben realized their matching umbrellas had materialized somewhere in Iceland.",
    introVi:
      "Dịch chuyển buổi sáng giúp đường đi làm của Nadia rút từ chín mươi phút xuống còn hai giây — miễn là trạm trung chuyển đừng trục trặc lúc trời nồm. Vừa bước gọn vào sảnh công ty, cô và Ben phát hiện hai chiếc ô của họ lại hiện ra tận Iceland.",
    outroEn:
      "By lunchtime, an apologetic teleport drone dropped their umbrellas back onto the balcony dusted with genuine Reykjavik snowflakes.",
    outroVi:
      "Đến giờ trưa, chiếc drone xin lỗi của hãng dịch chuyển thả hai chiếc ô về ban công vẫn còn lấm tấm tuyết thật từ Reykjavik.",
  },
  {
    genre: "scifi",
    emoji: "👨‍🍳",
    titleEn: "Chef Algorithm's Secret Ingredient",
    titleVi: "Nguyên liệu bí mật của đầu bếp AI",
    speakers: ["Elena", "Chef-9"],
    introEn:
      "Chef-9 ran the cleanest Michelin-starred kitchen in the city, calculating every pinch of salt down to the milligram. Yet food critic Elena challenged the gleaming AI to prepare one humble dish that tasted like a grandmother's Sunday soup.",
    introVi:
      "Chef-9 vận hành căn bếp chuẩn sao Michelin sạch bong nhất thành phố, tính toán từng nhúm muối chuẩn tới từng miligam. Thế nhưng nhà phê bình ẩm thực Elena lại thách trí tuệ nhân tạo sáng bóng ấy nấu một món thật giản dị mang hương vị nồi súp Chủ nhật của bà.",
    outroEn:
      "After thirty-two failed simulations, Chef-9 finally succeeded by deliberately burning one tiny corner of the garlic bread—for pure nostalgia.",
    outroVi:
      "Sau ba mươi hai lần mô phỏng thất bại, Chef-9 cuối cùng cũng thành công bằng cách cố tình nướng xém nhẹ một góc bánh mì bơ tỏi — cho đúng hương vị hoài niệm.",
  },
  {
    genre: "scifi",
    emoji: "✉️",
    titleEn: "Postmarked November 2050",
    titleVi: "Dấu bưu điện tháng Mười Một năm 2050",
    speakers: ["Minh", "Grace"],
    introEn:
      "A shimmering silver envelope slipped through Minh's apartment mail slot bearing an unfamiliar holographic stamp dated November 2050. Inside sat a cheerful handwritten note from his future self listing three hilarious mistakes to dodge before Friday.",
    introVi:
      "Một phong bì ánh bạc lấp lánh trượt qua khe thư nhà Minh với con tem ba chiều lạ mắt đóng dấu tháng Mười Một năm 2050. Bên trong là bức thư viết tay vui vẻ từ chính cậu ở tương lai liệt kê ba pha hớ để đời cần né trước thứ Sáu.",
    outroEn:
      "Following the letter's final tip, Minh stepped left on the sidewalk—and narrowly avoided a runaway delivery cart of blueberry pies.",
    outroVi:
      "Làm theo lời dặn cuối thư, Minh bước né sang trái trên vỉa hè — và thoát khỏi xe giao bánh nướng việt quất mất phanh trong gang tấc.",
  },
  {
    genre: "scifi",
    emoji: "🛸",
    titleEn: "Gridlock on Sky-Lane Nine",
    titleVi: "Kẹt xe trên làn bay số Chín",
    speakers: ["Devon", "Linh"],
    introEn:
      "Futurists promised flying cars would erase traffic forever, yet Devon and Linh found themselves hovering bumper-to-bumper four hundred meters above the clouds. Below them stretched a glittering neon skyline while a flock of confused pigeons circled their windshield.",
    introVi:
      "Các nhà tương lai học từng hứa xe bay sẽ xóa sổ kẹt xe mãi mãi, vậy mà Devon và Linh vẫn đang lơ lửng nối đuôi nhau ở độ cao bốn trăm mét trên tầng mây. Bên dưới là đường chân trời rực đèn neon trong khi đàn bồ câu bối rối lượn quanh kính chắn gió.",
    outroEn:
      "Switching to autopilot and turning on jazz radio, they agreed that even in 2075, patience remained the best upgrade on the road.",
    outroVi:
      "Bật chế độ tự lái và mở đài nhạc jazz, cả hai đồng tình rằng kể cả ở năm 2075, sự kiên nhẫn vẫn là bản nâng cấp xịn nhất trên mọi cung đường.",
  },
  {
    genre: "scifi",
    emoji: "☁️",
    titleEn: "Sync Error in My Memory Cloud",
    titleVi: "Lỗi đồng bộ đám mây ký ức",
    speakers: ["Omar", "Tessa"],
    introEn:
      "Everyone backed up their favorite memories to the orbital cloud before bed, just in case. Waking up after a minor overnight server glitch, Omar realized he could suddenly remember ten vivid minutes of surfing in Bali—despite never touching a surfboard.",
    introVi:
      "Ai cũng sao lưu những ký ức đẹp nhất lên đám mây quỹ đạo trước khi ngủ cho chắc ăn. Tỉnh dậy sau một lỗi máy chủ nhẹ ban đêm, Omar chợt nhớ rành rọt mười phút lướt sóng ở Bali — dù cậu chưa từng chạm vào tấm ván nào.",
    outroEn:
      "Calling tech support ended up introducing him to the friendly surfer whose file had swapped with his, and they booked a real lesson together.",
    outroVi:
      "Gọi lên tổng đài hỗ trợ vô tình giúp cậu làm quen với anh chàng lướt sóng bị tráo nhầm tệp ký ức, thế là cả hai đặt luôn một buổi học lướt sóng ngoài đời thật.",
  },
  {
    genre: "scifi",
    emoji: "🪴",
    titleEn: "The Botanical Translator Chip",
    titleVi: "Con chip phiên dịch cho cây cảnh",
    speakers: ["Hana", "Fern"],
    introEn:
      "Hana clipped an experimental bio-translator onto her potted monstera hoping to learn when it needed water. Instead, the tiny speaker crackled to life with a dramatic voice complaining loudly about the living room's indie playlist.",
    introVi:
      "Hana kẹp con chip phiên dịch sinh học thử nghiệm lên chậu trầu bà lá xẻ với hy vọng biết lúc nào cây cần tưới. Ngờ đâu chiếc loa nhỏ rè rè vang lên một giọng đầy kịch tính phàn nàn ầm ĩ về danh sách nhạc indie ngoài phòng khách.",
    outroEn:
      "Switching the stereo to classical cello won the plant's immediate approval—and two fresh green leaves unfurled by Sunday.",
    outroVi:
      "Đổi loa sang nhạc cello cổ điển lập tức lấy lòng được cái cây khó tính — và đến Chủ nhật hai chiếc lá non xanh mướt đã xòe bung.",
  },
  {
    genre: "scifi",
    emoji: "🌙",
    titleEn: "A Long Weekend at Tranquility Resort",
    titleVi: "Kỳ nghỉ cuối tuần ở khu nghỉ dưỡng Mặt Trăng",
    speakers: ["Leo", "Nora"],
    introEn:
      "Snagging last-minute shuttle tickets to Lunar Base Three meant trading beach umbrellas for pressurized domes and one-sixth gravity. Watching blue Earth rise slowly over silver craters, Leo and Nora practiced giant bouncing footsteps along the observation deck.",
    introVi:
      "Săn được vé tàu con thoi phút chót lên Căn cứ Mặt Trăng số Ba đồng nghĩa với việc đổi dù che nắng lấy mái vòm điều áp và trọng lực bằng một phần sáu. Ngắm Trái Đất xanh từ từ mọc lên sau những miệng hố bạc, Leo và Nora tập nhảy những bước khổng lồ dọc đài quan sát.",
    outroEn:
      "The hardest part of the whole holiday turned out to be remembering how heavy a normal suitcase felt back at the Earth spaceport.",
    outroVi:
      "Phần khó nhất của cả kỳ nghỉ hóa ra là phải làm quen lại với độ nặng của chiếc vali bình thường khi đáp xuống cảng vũ trụ Trái Đất.",
  },
  {
    genre: "scifi",
    emoji: "🌦️",
    titleEn: "The Neighborhood Weather Dial",
    titleVi: "Bộ điều chỉnh thời tiết mini khu phố",
    speakers: ["Sam", "Vivi"],
    introEn:
      "Sam's startup built a pocket climate stabilizer meant to keep outdoor picnics pleasantly breezy. Unfortunately, setting the dial to 'crisp autumn afternoon' gave Sam's patio golden sunshine while dusting Vivi's driveway next door with surprise April snow.",
    introVi:
      "Công ty khởi nghiệp của Sam chế tạo thiết bị ổn định khí hậu bỏ túi để giữ buổi dã ngoại luôn mát mẻ. Tiếc là xoay nút sang chế độ 'chiều thu se lạnh' lại cho sân nhà Sam nắng vàng rực rỡ còn lối xe nhà Vivi bên cạnh bỗng phủ tuyết giữa tháng Tư.",
    outroEn:
      "Vivi forgave him immediately once he shared the barbecue—and invited the whole block over for the world's first sunny snowball fight.",
    outroVi:
      "Vivi tha thứ ngay khi cậu chia đồ nướng — rồi rủ cả dãy phố sang chơi trận ném tuyết dưới trời nắng đầu tiên trên thế giới.",
  },
  {
    genre: "scifi",
    emoji: "🎬",
    titleEn: "Rewatching Last Night's Dream",
    titleVi: "Xem lại giấc mơ đêm qua",
    speakers: ["Chloe", "Theo"],
    introEn:
      "Pairing a sleek bedside dream-recorder with the kitchen projector turned foggy midnight adventures into crisp morning cinema. Over buttered toast, Chloe and Theo hit play and burst out laughing at a flying library staffed entirely by penguins.",
    introVi:
      "Kết nối máy ghi giấc mơ đầu giường với máy chiếu phòng bếp biến những chuyến phiêu lưu mơ hồ lúc nửa đêm thành phim chiếu rạp sắc nét buổi sáng. Bên đĩa bánh mì nướng bơ, Chloe và Theo bấm phát rồi cười lăn trước cảnh thư viện bay do toàn chim cánh cụt quản lý.",
    outroEn:
      "Before heading to work, they saved the funniest clip to a shared folder labeled 'Proof That Brains Never Actually Sleep.'",
    outroVi:
      "Trước khi đi làm, cả hai lưu đoạn hài nhất vào thư mục chung đặt tên là 'Bằng chứng cho thấy não chưa bao giờ thực sự ngủ.'",
  },
  {
    genre: "scifi",
    emoji: "🛰️",
    titleEn: "Espresso in Low Earth Orbit",
    titleVi: "Tách espresso trên quỹ đạo Trái Đất",
    speakers: ["An", "Marcus"],
    introEn:
      "Floating inside Orbital Station Horizon's panoramic lounge, engineers An and Marcus tried to enjoy their morning break without letting rogue coffee droplets drift across the viewport. Four hundred kilometers below, sunlit clouds swirled lazily over the Pacific.",
    introVi:
      "Lơ lửng trong phòng nghỉ toàn cảnh của Trạm Quỹ Đạo Horizon, hai kỹ sư An và Marcus cố tận hưởng giờ giải lao sáng mà không để giọt cà phê nào bay lung tung qua cửa kính. Bốn trăm cây số bên dưới, những đám mây rực nắng xoay nhẹ trên Thái Bình Dương.",
    outroEn:
      "Even with drinkable pouches instead of ceramic mugs, they agreed no café on Earth could beat that window view.",
    outroVi:
      "Dù phải uống bằng túi chuyên dụng thay vì tách sứ, cả hai công nhận chẳng quán cà phê nào dưới Trái Đất sánh nổi góc nhìn cửa sổ này.",
  },
  {
    genre: "scifi",
    emoji: "🐕",
    titleEn: "Walking a Hologram in the Rain",
    titleVi: "Dắt chú cún hologram đi dạo dưới mưa",
    speakers: ["Maya", "Pixel"],
    introEn:
      "Pixel, Maya's holographic golden retriever, never tracked mud onto the carpet and happily chased light-beam tennis balls all afternoon. During a sudden spring drizzle, however, his glowing tail began flickering with a tiny low-battery icon.",
    introVi:
      "Pixel, chú chó golden retriever ba chiều của Maya, chẳng bao giờ tha bùn vào thảm và mê mải đuổi theo bóng tennis ánh sáng suốt cả chiều. Vậy mà giữa cơn mưa phùn mùa xuân bất chợt, chiếc đuôi phát sáng của chú lại chớp biểu tượng pin yếu.",
    outroEn:
      "A quick five-minute top-up at the park's solar bench had Pixel bounding cheerfully home through every glowing puddle.",
    outroVi:
      "Sạc nhanh năm phút tại ghế băng năng lượng mặt trời trong công viên là Pixel lại tung tăng chạy về nhà qua từng vũng nước lấp lánh.",
  },
  {
    genre: "scifi",
    emoji: "🎧",
    titleEn: "Lost in Quantum Translation",
    titleVi: "Lạc trôi trong tai nghe dịch lượng tử",
    speakers: ["Duy", "Claire"],
    introEn:
      "Duy's new universal earpiece translated eighty-four languages in real time without missing a single syllable. The only catch was its overly polite academic voice, which turned every casual street-food joke into a solemn university lecture.",
    introVi:
      "Chiếc tai nghe dịch vạn năng mới của Duy dịch trôi chảy tám mươi bốn thứ tiếng theo thời gian thực không sót một âm tiết. Điểm trừ duy nhất là giọng đọc học thuật quá mức lịch sự, biến mọi câu đùa vỉa hè thành bài giảng đại học trang trọng.",
    outroEn:
      "By dessert, Claire was laughing so hard she begged Duy never to install the slang update.",
    outroVi:
      "Đến món tráng miệng, Claire cười chảy nước mắt và năn nỉ Duy đừng bao giờ cài bản cập nhật tiếng lóng.",
  },
  {
    genre: "scifi",
    emoji: "🍓",
    titleEn: "Harvest Day on Floor Eighty-Two",
    titleVi: "Ngày thu hoạch trên tầng tám mươi hai",
    speakers: ["Linh", "Noah"],
    introEn:
      "High above the neon avenues, Floor Eighty-Two of the Spire Tower glowed with pink hydroponic sunlight and rows of hanging strawberries. Tiny humming pollinator drones buzzed gently around Linh and Noah as they tasted the morning harvest.",
    introVi:
      "Cao vút phía trên những đại lộ ánh đèn neon, tầng tám mươi hai của tòa tháp Spire rực ánh đèn thủy canh hồng cùng những luống dâu tây treo lơ lửng. Đàn drone thụ phấn tí hon vo ve nhẹ nhàng quanh Linh và Noah khi cả hai nếm thử mẻ thu hoạch buổi sáng.",
    outroEn:
      "Stepping into the elevator with baskets of warm berries made the whole skyscraper smell like a sunlit summer orchard.",
    outroVi:
      "Bước vào thang máy với những giỏ dâu chín mọng làm cả tòa nhà chọc trời thơm lừng mùi vườn quả mùa hè.",
  },
  {
    genre: "scifi",
    emoji: "⛵",
    titleEn: "Catching Sunlight Past Jupiter",
    titleVi: "Căng buồm ánh sáng lướt qua sao Mộc",
    speakers: ["Sora", "Eli"],
    introEn:
      "Unfurling gossamer golden sails three kilometers wide, rookie skippers Sora and Eli tilted their sleek yacht to catch a crisp stream of solar wind. Out the starboard hatch, Jupiter's swirling storms painted the cockpit in amber light.",
    introVi:
      "Giương rộng cánh buồm vàng mỏng như tơ rộng ba cây số, hai thủy thủ tập sự Sora và Eli nghiêng du thuyền đón luồng gió mặt trời mát rượi. Ngoài cửa mạn phải, những cơn bão xoáy của sao Mộc phủ lên khoang lái ánh sáng màu hổ phách.",
    outroEn:
      "Crossing the finish beacon near Europa proved that sailing didn't need an ocean—just courage and a beam of starlight.",
    outroVi:
      "Cán đích gần mặt trăng Europa chứng minh rằng dong buồm chẳng cần đại dương — chỉ cần lòng dũng cảm và một tia sáng sao.",
  },
  {
    genre: "scifi",
    emoji: "🥤",
    titleEn: "The Vending Machine That Gave Advice",
    titleVi: "Máy bán hàng tự động thích làm cố vấn",
    speakers: ["Felix", "Vend-O"],
    introEn:
      "At 1 AM in the robotics lab, Felix tapped the glowing touchscreen of Vend-O for a double iced coffee. Instead of dropping a can, the quirky AI machine calmly asked whether he had actually drunk any plain water since noon.",
    introVi:
      "Một giờ sáng trong phòng thí nghiệm robot, Felix chạm vào màn hình phát sáng của Vend-O để mua lon cà phê đá đậm. Thay vì nhả hàng, cỗ máy AI kỳ quặc lại điềm tĩnh hỏi xem từ trưa tới giờ cậu đã uống ngụm nước lọc nào chưa.",
    outroEn:
      "Grumbling softly, Felix accepted the complimentary bottle of sparkling water—and silently thanked Vend-O when his headache vanished ten minutes later.",
    outroVi:
      "Vừa lầm bầm, Felix vẫn nhận chai nước khoáng miễn phí — rồi thầm cảm ơn Vend-O khi cơn đau đầu tan biến sau đúng mười phút.",
  },
  {
    genre: "scifi",
    emoji: "⏰",
    titleEn: "Five More Minutes, Literally",
    titleVi: "Thêm đúng năm phút theo nghĩa đen",
    speakers: ["Eva"],
    introEn:
      "Eva's sleek quantum alarm clock didn't merely delay its ringtone; tapping snooze folded a genuine pocket of five extra minutes straight into the morning. While the rest of the neighborhood stayed tucked neatly in 7:00 AM, she sipped tea without rushing.",
    introVi:
      "Chiếc đồng hồ báo thức lượng tử của Eva không chỉ lùi chuông; bấm nút báo lại sẽ mở hẳn một khoảng năm phút thật sự thêm vào buổi sáng. Trong lúc cả khu phố vẫn dừng êm ở 7 giờ đúng, cô thong thả nhấp ngụm trà mà chẳng cần vội vàng.",
    outroEn:
      "The catch was simple: use it twice in a row and the kettle boiled backward, so Eva happily stuck to one peaceful bonus per sunrise.",
    outroVi:
      "Điều kiện rất rõ ràng: bấm hai lần liên tiếp là ấm nước sẽ đun ngược, nên Eva vui vẻ chỉ dùng đúng một lần thưởng yên bình mỗi bình minh.",
  },
  {
    genre: "scifi",
    emoji: "☄️",
    titleEn: "Coffee Break on Asteroid Vesta",
    titleVi: "Giờ giải lao trên tiểu hành tinh Vesta",
    speakers: ["Khai", "Rachel"],
    introEn:
      "While autonomous drills hummed softly beyond the reinforced airlock, planetary geologists Khai and Rachel gathered around a heated core sample on the steel workbench. Beneath the grey dust gleamed a translucent blue crystal humming faintly like a tuning fork.",
    introVi:
      "Trong khi mũi khoan tự hành rì rầm ngoài cửa điều áp, hai nhà địa chất hành tinh Khai và Rachel quây quanh mẫu lõi đá ấm nóng trên bàn thép. Bên dưới lớp bụi xám là một tinh thể xanh trong suốt khẽ ngân vang như âm thoa.",
    outroEn:
      "Before sending the official report back to Mission Control, they celebrated by naming the discovery after their favorite café back home.",
    outroVi:
      "Trước khi gửi báo cáo chính thức về Trung tâm Điều khiển, cả hai ăn mừng bằng cách đặt tên phát hiện mới theo quán cà phê quen ở quê nhà.",
  },
  {
    genre: "scifi",
    emoji: "🪩",
    titleEn: "When My AI Twin Attended the Meeting",
    titleVi: "Khi bản sao AI đi họp thay tôi",
    speakers: ["Luke", "Twin-Luke"],
    introEn:
      "Delegating routine Monday status calls to his polite holographic twin gave Luke two blissful hours to focus on real coding. Everything ran like clockwork until his overly enthusiastic digital twin cheerfully volunteered him to organize the annual company picnic.",
    introVi:
      "Giao các cuộc họp báo cáo sáng thứ Hai cho bản sao ba chiều lịch thiệp giúp Luke có hẳn hai tiếng quý giá để tập trung lập trình. Mọi thứ suôn sẻ hết nấc cho tới khi bản sao quá nhiệt tình ấy vui vẻ xung phong giúp anh lo luôn buổi dã ngoại thường niên của công ty.",
    outroEn:
      "Adjusting the twin's 'agreeableness slider' down to forty percent became Luke's top priority before Tuesday morning.",
    outroVi:
      "Kéo thanh 'mức độ dễ tính' của bản sao xuống còn bốn mươi phần trăm lập tức trở thành việc ưu tiên số một của Luke trước sáng thứ Ba.",
  },
  {
    genre: "scifi",
    emoji: "🌳",
    titleEn: "The Streetlights That Grew on Trees",
    titleVi: "Những ngọn đèn đường mọc trên tán cây",
    speakers: ["Trang", "Julian"],
    introEn:
      "By 2068, harsh electric streetlamps along the riverfront had been replaced by bio-engineered willow trees whose leaves glowed a soft lantern gold after sunset. Strolling beneath the luminous branches, Trang and Julian listened to crickets instead of transformer hums.",
    introVi:
      "Đến năm 2068, những cột đèn điện chói gắt dọc bờ sông đã được thay bằng hàng liễu sinh học có tán lá tỏa ánh vàng dịu như đèn lồng sau hoàng hôn. Tản bộ dưới những cành cây phát sáng, Trang và Julian nghe tiếng dế kêu thay vì tiếng biến áp rè rè.",
    outroEn:
      "Every autumn, children collected the fallen glowing leaves in glass jars to carry gentle starlight all the way home.",
    outroVi:
      "Mỗi mùa thu, lũ trẻ lại nhặt những chiếc lá phát sáng rụng đầy vào lọ thủy tinh để mang ánh sao dịu nhẹ về tận nhà.",
  },
  {
    genre: "scifi",
    emoji: "💃",
    titleEn: "Waltzing Without Gravity",
    titleVi: "Khiêu vũ trong không gian không trọng lực",
    speakers: ["Camille", "Tuan"],
    introEn:
      "Signing up for a zero-gravity waltz class inside the orbital recreation ring sounded effortlessly graceful on the brochure. Five minutes in, Camille and Tuan were spinning gently upside down near the ceiling while giggling uncontrollably.",
    introVi:
      "Đăng ký lớp khiêu vũ không trọng lực trong khu giải trí quỹ đạo nghe trên tờ rơi có vẻ thanh thoát lắm. Năm phút sau, Camille và Tuấn đã xoay lộn ngược êm ru sát trần nhà mà không tài nào nhịn nổi cười.",
    outroEn:
      "Once they stopped fighting the drift and moved with the momentum, their clumsy spins magically turned into weightless flight.",
    outroVi:
      "Khi ngừng chống lại quán tính và thả lỏng theo nhịp trôi, những vòng xoay vụng về của cả hai bỗng hóa thành vũ điệu bay bổng kỳ diệu.",
  },
  {
    genre: "scifi",
    emoji: "🛍️",
    titleEn: "Souvenirs from Three Centuries",
    titleVi: "Tiệm đồ lưu niệm xuyên ba thế kỷ",
    speakers: ["Iris", "Victor"],
    introEn:
      "Wedged quietly between two towering mag-lev stations sat a narrow shop whose shelves mingled Victorian brass compasses with self-lacing sneakers from 2140. Picking up a tiny glass hourglass, Iris asked Victor which decade he would visit for just one afternoon.",
    introVi:
      "Nép mình lặng lẽ giữa hai nhà ga tàu đệm từ cao ngất là một cửa tiệm hẹp bày lẫn la bàn đồng thời Victoria với giày tự thắt dây từ năm 2140. Cầm chiếc đồng hồ cát thủy tinh nhỏ lên, Iris hỏi Victor cậu muốn ghé thăm thập niên nào nếu chỉ có một buổi chiều.",
    outroEn:
      "They left with nothing more than two retro postcards—yet both felt as though they had just traveled across three hundred years.",
    outroVi:
      "Cả hai ra về chỉ với hai tấm bưu thiếp cổ — vậy mà lòng cứ lâng lâng như vừa chu du qua trọn ba trăm năm.",
  },
  {
    genre: "scifi",
    emoji: "🚄",
    titleEn: "Under the Ice to Oslo",
    titleVi: "Chuyến tàu ngầm xuyên băng tới Oslo",
    speakers: ["Henry", "Mei"],
    introEn:
      "Boarding the magnetic sub-liner beneath the Arctic shelf turned a bumpy polar flight into a whisper-quiet glide through deep sapphire water. Through the panoramic dome overhead, translucent sea angels drifted beneath sheets of glowing blue ice.",
    introVi:
      "Lên chuyến tàu ngầm đệm từ dưới thềm băng Bắc Cực biến hành trình bay xóc nảy thành cú lướt êm ru giữa làn nước xanh thẳm. Qua mái vòm toàn cảnh phía trên, những sinh vật biển trong suốt lơ lửng dưới lớp băng xanh phát sáng.",
    outroEn:
      "Stepping out into crisp Oslo sunshine two hours later felt like surfacing from a magnificent dream.",
    outroVi:
      "Bước ra đón nắng Oslo trong lành chỉ hai tiếng sau khiến cả hai có cảm giác như vừa trồi lên từ một giấc mơ kỳ vĩ.",
  },
  {
    genre: "scifi",
    emoji: "🪞",
    titleEn: "The Mirror That Styled Too Hard",
    titleVi: "Chiếc gương phối đồ quá có tâm",
    speakers: ["Sonia", "Mira-OS"],
    introEn:
      "Sonia installed Mira-OS, a holographic wardrobe mirror capable of projecting forty tailored outfits onto her reflection in two seconds flat. Unfortunately, the fashion-obsessed AI sounded a polite chime of disapproval every time she reached for her favorite oversized hoodie.",
    introVi:
      "Sonia lắp đặt Mira-OS, chiếc gương tủ đồ ba chiều có thể chiếu thử bốn mươi bộ cánh vừa vặn lên hình phản chiếu chỉ trong hai giây. Khổ nỗi trí tuệ nhân tạo mê thời trang này lại kêu chuông nhắc nhở đầy lịch sự mỗi lần cô với lấy chiếc áo hoodie rộng quen thuộc.",
    outroEn:
      "They eventually negotiated a fair truce: sharp blazers on weekdays, and judgment-free cozy hoodies all weekend long.",
    outroVi:
      "Cuối cùng cả hai cũng thỏa thuận xong: áo blazer thanh lịch ngày thường, còn cuối tuần thì thoải mái mặc hoodie ấm áp miễn bình luận.",
  },
  {
    genre: "scifi",
    emoji: "🍅",
    titleEn: "The First Red Tomato on Mars",
    titleVi: "Quả cà chua đỏ đầu tiên trên sao Hỏa",
    speakers: ["Dr. Lin", "Jules"],
    introEn:
      "After eight patient months of balancing Martian minerals and LED sunrise cycles, the colony's glass bio-dome finally produced one glossy, vine-ripened crimson tomato. Practically half the base tiptoed in just to snap a celebratory hologram beside the little plant.",
    introVi:
      "Sau tám tháng kiên nhẫn cân bằng khoáng chất sao Hỏa và chu kỳ đèn bình minh, nhà kính sinh học của căn cứ cuối cùng cũng kết được một quả cà chua đỏ mọng chín cây. Gần nửa trạm khẽ khàng kéo vào chỉ để chụp tấm ảnh ba chiều kỷ niệm bên gốc cây nhỏ bé.",
    outroEn:
      "Slicing it into twelve tiny pieces on warm flatbread made it the sweetest banquet ever shared off-world.",
    outroVi:
      "Cắt quả cà chua thành mười hai lát mỏng đặt lên bánh mì nướng ấm nóng biến bữa ấy thành đại tiệc ngọt ngào nhất từng có ngoài Trái Đất.",
  },
  {
    genre: "scifi",
    emoji: "📡",
    titleEn: "Four-Minute Delay from Europa",
    titleVi: "Tin nhắn trễ bốn phút từ mặt trăng Europa",
    speakers: ["Huy", "Zara"],
    introEn:
      "Keeping a conversation lively across half a billion kilometers took creativity when every video message between Earth and Jupiter's icy moon carried a four-minute cosmic delay. Yet Huy and Zara treated the pause like a charming game of interstellar chess.",
    introVi:
      "Giữ cho cuộc trò chuyện luôn rôm rả xuyên qua nửa tỷ cây số đòi hỏi chút khéo léo khi mỗi tin nhắn hình giữa Trái Đất và mặt trăng băng Europa đều trễ bốn phút. Ấy vậy mà Huy và Zara coi khoảng lặng ấy như một ván cờ liên hành tinh thú vị.",
    outroEn:
      "When Zara's delayed laugh finally lit up Huy's desk screen, the vast distance between worlds suddenly felt small enough to cross in a heartbeat.",
    outroVi:
      "Khi nụ cười đến muộn của Zara bật sáng trên màn hình bàn làm việc của Huy, khoảng cách mênh mông giữa hai thế giới bỗng thu nhỏ lại chỉ bằng một nhịp tim.",
  },
];

export const BATCH3_BRIDGES: Record<"mystery" | "scifi", StoryBridge[]> = {
  mystery: [
    {
      en: "Holding the flashlight steady, they noticed something curious:",
      vi: "Giữ chặt ánh đèn pin, họ chợt phát hiện một chi tiết kỳ lạ:",
    },
    {
      en: "Wait a second—look closely at what's written along the edge.",
      vi: "Khoan đã — nhìn kỹ dòng chữ viết dọc mép này xem.",
    },
    {
      en: "Nothing about this coincidence felt accidental anymore.",
      vi: "Chẳng còn điều gì trong sự trùng hợp này có vẻ ngẫu nhiên nữa.",
    },
    {
      en: "Lowering their voice so nobody nearby would overhear, they said:",
      vi: "Hạ giọng xuống để không ai xung quanh nghe thấy, họ nói:",
    },
    {
      en: "Every tiny clue seemed to point in the exact same direction.",
      vi: "Từng manh mối nhỏ dường như đều chỉ về cùng một hướng.",
    },
    {
      en: "Just as the room grew completely quiet, a sudden thought struck:",
      vi: "Ngay khi căn phòng im ắng hẳn, một ý nghĩ chợt lóe lên:",
    },
    {
      en: "Flipping the clue over revealed a detail everyone else had missed.",
      vi: "Lật mặt sau manh mối ra liền lộ một chi tiết mà mọi người đều bỏ sót.",
    },
    {
      en: "Hold on—does that detail match what we heard earlier?",
      vi: "Đợi chút — chi tiết đó có khớp với chuyện tụi mình nghe lúc nãy không?",
    },
    {
      en: "Pacing slowly across the floor, they pieced the timeline together:",
      vi: "Bước chậm qua lại trong phòng, họ bắt đầu ghép nối dòng thời gian:",
    },
    {
      en: "That explains why the lock looked untouched from the outside!",
      vi: "Thảo nào nhìn từ bên ngoài ổ khóa chẳng có vẻ gì là bị đụng vào!",
    },
    {
      en: "Before jumping to conclusions, let's check one more detail:",
      vi: "Trước khi vội kết luận, hãy kiểm tra thêm một chi tiết nữa đã:",
    },
    {
      en: "A faint trail of clues led straight toward the quiet corner.",
      vi: "Một vệt manh mối mờ nhạt dẫn thẳng về phía góc khuất yên ắng.",
    },
    {
      en: "Strange—why would someone leave this behind on purpose?",
      vi: "Lạ thật — tại sao ai đó lại cố tình để lại thứ này chứ?",
    },
    {
      en: "Checking their pocket notebook, they whispered excitedly:",
      vi: "Lật xem cuốn sổ tay bỏ túi, họ hào hứng thì thầm:",
    },
    {
      en: "The deeper they looked, the cleverer the whole puzzle became.",
      vi: "Càng tìm hiểu sâu, cả câu đố lại càng tỏ ra tinh vi hơn nữa.",
    },
    {
      en: "Listen closely—there's a hidden pattern right in front of us:",
      vi: "Nghe kỹ này — có một quy luật ẩn ngay trước mắt chúng ta đấy:",
    },
    {
      en: "At first glance it looked ordinary, yet something felt off.",
      vi: "Thoạt nhìn tưởng bình thường thôi, nhưng vẫn có gì đó sai sai.",
    },
    {
      en: "Connecting the two clues finally made the whole picture click:",
      vi: "Ghép hai manh mối lại với nhau cuối cùng cũng làm bức tranh khớp hoàn toàn:",
    },
    {
      en: "Nobody had mentioned that fact until this exact moment.",
      vi: "Chưa từng có ai nhắc tới chi tiết ấy cho đến đúng giây phút này.",
    },
    {
      en: "With a knowing smile, they pointed toward the next hint:",
      vi: "Nở nụ cười đầy ẩn ý, họ chỉ tay về phía gợi ý tiếp theo:",
    },
    {
      en: "Wait—what if the real secret wasn't hidden, just overlooked?",
      vi: "Khoan — nhỡ bí mật thật sự không hề bị giấu, mà chỉ bị bỏ qua thì sao?",
    },
    {
      en: "Tracing the faint mark with a fingertip, they murmured:",
      vi: "Lần đầu ngón tay theo dấu vết mờ nhạt, họ khẽ lẩm bẩm:",
    },
    {
      en: "One last piece of the riddle was still waiting to fall into place.",
      vi: "Mảnh ghép cuối cùng của câu đố vẫn đang chờ khớp vào đúng vị trí.",
    },
    {
      en: "Before closing the case file tonight, remember this clue:",
      vi: "Trước khi khép hồ sơ vụ việc tối nay, hãy nhớ kỹ manh mối này:",
    },
  ],
  scifi: [
    {
      en: "Tapping the glowing holoscreen, the display flashed a fresh update:",
      vi: "Chạm vào màn hình ba chiều phát sáng, hệ thống liền hiện cập nhật mới:",
    },
    {
      en: "According to the onboard sensor log, something unusual just happened.",
      vi: "Theo nhật ký cảm biến trên khoang, vừa có chuyện bất thường xảy ra.",
    },
    {
      en: "Even with twenty-second-century tech, glitches still keep life exciting!",
      vi: "Dù đã dùng công nghệ thế kỷ hai mươi hai, lỗi nhỏ vẫn làm đời thêm thú vị!",
    },
    {
      en: "Adjusting the frequency dial with a grin, they remarked:",
      vi: "Vừa chỉnh nút tần số vừa cười tươi, họ nhận xét:",
    },
    {
      en: "A tiny status chime echoed across the cabin before the readout appeared:",
      vi: "Một tiếng chuông trạng thái khẽ vang khắp khoang trước khi thông số hiện lên:",
    },
    {
      en: "Believe it or not, the prototype actually handled that part smoothly.",
      vi: "Tin hay không thì tùy, nguyên mẫu thực sự xử lý đoạn đó cực kỳ mượt.",
    },
    {
      en: "Checking the orbital clock, they added with a playful laugh:",
      vi: "Liếc đồng hồ quỹ đạo, họ cười tinh nghịch nói thêm:",
    },
    {
      en: "No manual ever prepared us for this exact scenario:",
      vi: "Chẳng có cuốn hướng dẫn nào từng chuẩn bị cho tình huống y hệt thế này:",
    },
    {
      en: "As the neon horizon hummed softly outside, a bright idea sparked:",
      vi: "Khi đường chân trời đèn neon khẽ ngân bên ngoài, một ý tưởng hay chợt lóe lên:",
    },
    {
      en: "Let's run one quick diagnostic before we switch to manual control.",
      vi: "Chạy nhanh một lượt chẩn đoán trước khi chuyển sang điều khiển thủ công nhé.",
    },
    {
      en: "Strangely enough, the AI sounded almost proud when it announced:",
      vi: "Lạ ở chỗ giọng trí tuệ nhân tạo nghe cứ như đầy tự hào khi thông báo:",
    },
    {
      en: "Who knew living in the future would still feel so delightfully human?",
      vi: "Ai ngờ sống ở tương lai rồi mà mọi thứ vẫn gần gũi đầy tính con người thế này?",
    },
    {
      en: "Zooming in on the starlight projection revealed a neat surprise:",
      vi: "Phóng to hình chiếu ánh sao liền để lộ một điều bất ngờ thú vị:",
    },
    {
      en: "Right on schedule, the automated assistant chimed in politely:",
      vi: "Đúng giờ từng giây, trợ lý tự động lịch sự lên tiếng:",
    },
    {
      en: "Between you and me, the latest firmware update changed everything.",
      vi: "Nói nhỏ nhé, bản cập nhật phần mềm mới nhất đã thay đổi tất cả luôn.",
    },
    {
      en: "Leaning back against the panoramic glass, they reflected aloud:",
      vi: "Tựa lưng vào ô kính toàn cảnh, họ cất tiếng suy ngẫm:",
    },
    {
      en: "Wait until you see what the quantum tracker picked up next:",
      vi: "Đợi xem bộ dò lượng tử vừa bắt được tín hiệu gì tiếp theo này:",
    },
    {
      en: "Every flashing gauge settled calmly into green as they said:",
      vi: "Mọi đồng hồ nhấp nháy đều chuyển êm sang đèn xanh khi họ nói:",
    },
    {
      en: "Sure, the gadget looked futuristic, yet the lesson was timeless.",
      vi: "Đúng là món thiết bị trông đậm chất tương lai, nhưng bài học thì vượt thời gian.",
    },
    {
      en: "Recording a quick voice memo for the mission log, they noted:",
      vi: "Thu nhanh một đoạn ghi âm vào nhật ký hành trình, họ ghi chú:",
    },
    {
      en: "Hold tight—the gravity stabilizer is about to recalibrate!",
      vi: "Bám chắc nhé — bộ ổn định trọng lực sắp hiệu chỉnh lại rồi đấy!",
    },
    {
      en: "Looking out across the glowing skyline, they couldn't help saying:",
      vi: "Nhìn ra đường chân trời rực sáng, họ không kìm được mà thốt lên:",
    },
    {
      en: "Sometimes the smartest algorithm still needs a spark of human curiosity.",
      vi: "Đôi khi thuật toán thông minh nhất vẫn cần một tia tò mò của con người.",
    },
    {
      en: "Before powering down the console for the night, one note stood out:",
      vi: "Trước khi tắt bảng điều khiển đi ngủ, có một dòng ghi chú thật nổi bật:",
    },
  ],
};
