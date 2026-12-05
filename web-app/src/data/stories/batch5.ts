import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH5_STORIES: RawStoryEntry[] = [
  // ======================== CULTURE (30 stories) ========================
  {
    genre: "culture",
    emoji: "🌧️",
    titleEn: "Encore in the Summer Downpour",
    titleVi: "Khúc hát thêm giữa cơn mưa rào ngoài trời",
    speakers: ["Linh", "Noah"],
    introEn:
      "Rain began pouring right as the headlining indie band stepped onto the open-air stage. Instead of running for cover, Linh and Noah pulled on bright yellow ponchos and sang louder than the thunder.",
    introVi:
      "Mưa bất ngờ trút xuống đúng lúc ban nhạc indie chính bước ra sân khấu ngoài trời. Thay vì chạy tìm chỗ trú, Linh và Noah trùm áo mưa vàng rực rồi hát át cả tiếng sấm.",
    outroEn:
      "Soaked to their sneakers yet glowing with adrenaline, they agreed that wet concerts make the loudest memories.",
    outroVi:
      "Ướt sũng tới tận mũi giày nhưng vẫn rạo rực phấn khích, cả hai công nhận concert dính mưa mới tạo ra kỷ niệm khó quên nhất.",
  },
  {
    genre: "culture",
    emoji: "🎬",
    titleEn: "The Midnight Screening for Two",
    titleVi: "Suất chiếu nửa đêm chỉ có hai khán giả",
    speakers: ["Minh", "Chloe"],
    introEn:
      "Buying tickets for a Tuesday midnight classic meant Minh and Chloe had the entire velvet-red theater to themselves. With warm buttered popcorn balanced between them, every whispered reaction echoed across the empty rows.",
    introVi:
      "Mua vé xem một bộ phim kinh điển lúc nửa đêm thứ Ba giúp Minh và Chloe bao trọn cả khán phòng ghế nhung đỏ. Ôm hộp bắp rang bơ nóng hổi ở giữa, từng lời thì thầm cảm thán của hai đứa vang nhẹ khắp hàng ghế trống.",
    outroEn:
      "When the final credits rolled, they stepped into the quiet street feeling like they had just unlocked a secret club.",
    outroVi:
      "Khi dòng chữ kết phim chạy xong, cả hai bước ra con phố vắng mà thấy như vừa mở khóa được một câu lạc bộ bí mật.",
  },
  {
    genre: "culture",
    emoji: "📚",
    titleEn: "Heated Debates at Page Turners Club",
    titleVi: "Cuộc tranh luận sôi nổi ở câu lạc bộ đọc sách",
    speakers: ["Trang", "Ben"],
    introEn:
      "Half the table loved the novel's ambiguous ending while the other half demanded a sequel immediately. Trang and Ben flipped furiously through sticky-noted pages to defend their favorite characters.",
    introVi:
      "Nửa bàn mê mẩn cái kết mở của cuốn tiểu thuyết còn nửa kia thì đòi tác giả viết ngay phần hai. Trang và Ben lật xoành xoạch mấy trang dán đầy giấy nhớ để bảo vệ nhân vật mình yêu thích.",
    outroEn:
      "By the time the café turned off its sign, nobody had changed sides, yet everyone left with three new books on their list.",
    outroVi:
      "Lúc quán cà phê tắt đèn biển hiệu, chẳng ai chịu đổi phe nhưng ai cũng ra về với thêm ba cuốn sách mới trong danh sách đọc.",
  },
  {
    genre: "culture",
    emoji: "🖼️",
    titleEn: "Decoding Modern Art Without a Map",
    titleVi: "Giải mã triển lãm nghệ thuật đương đại",
    speakers: ["An", "Lucas"],
    introEn:
      "Standing in front of a giant blue canvas with a single silver dot, An and Lucas tried very hard to look like seasoned art critics. Before long, their serious guesses dissolved into playful theories about what the painter had for breakfast.",
    introVi:
      "Đứng trước bức toan xanh khổng lồ chỉ có đúng một chấm bạc, An và Lucas cố tỏ ra thật chuyên nghiệp như nhà phê bình nghệ thuật. Chẳng mấy chốc, những suy đoán nghiêm túc của cả hai lại biến thành loạt giả thuyết hài hước về bữa sáng của họa sĩ.",
    outroEn:
      "Walking out through the gift shop, they realized good art does not need one right answer—just good company to talk it over.",
    outroVi:
      "Bước ra qua quầy lưu niệm, cả hai nhận ra nghệ thuật hay chẳng cần một đáp án duy nhất, chỉ cần người đồng hành hợp cạ để bàn luận.",
  },
  {
    genre: "culture",
    emoji: "🎤",
    titleEn: "Brave Voices at Friday Open-Mic",
    titleVi: "Những giọng ca dũng cảm ở đêm nhạc tự do",
    speakers: ["Huy", "Maya"],
    introEn:
      "The tiny brick basement smelled of roasted coffee and nervous energy as amateur musicians waited for their turn at the microphone. Huy gripped his acoustic guitar while Maya cheered from the front stool to steady his nerves.",
    introVi:
      "Căn hầm gạch nhỏ thơm mùi cà phê rang và phảng phất chút hồi hộp khi các nghệ sĩ nghiệp dư chờ tới lượt cầm mic. Huy nắm chặt cây đàn acoustic còn Maya ngồi ghế đầu cổ vũ để cậu bớt run.",
    outroEn:
      "When the room erupted in warm applause after his final chord, Huy knew he would be signing up again next Friday.",
    outroVi:
      "Khi cả khán phòng vỡ òa tiếng vỗ tay ấm áp sau hợp âm cuối, Huy biết chắc thứ Sáu tuần sau mình sẽ lại đăng ký lên sân khấu.",
  },
  {
    genre: "culture",
    emoji: "🎸",
    titleEn: "Sore Fingertips and the First Clean Chord",
    titleVi: "Đầu ngón tay đau nhức và hợp âm vang tròn đầu tiên",
    speakers: ["Khang"],
    introEn:
      "Every evening this week, Khang sat on the edge of his bed battling the notorious F-major barre chord. Buzzing strings tested his patience until one quiet Thursday night when all six notes finally rang out crisp and clear.",
    introVi:
      "Tối nào tuần này Khang cũng ngồi bên mép giường vật lộn với hợp âm chặn Fa trưởng khó nhằn. Tiếng dây đàn rè rè thử thách sự kiên nhẫn mãi cho tới một tối thứ Năm yên tĩnh, cả sáu dây cuối cùng cũng ngân lên trong trẻo.",
    outroEn:
      "Grinning at his calloused fingers, Khang played the progression ten more times just to prove it was not a fluke.",
    outroVi:
      "Nhìn mấy đầu ngón tay chai sần mà cười tít mắt, Khang đánh đi đánh lại vòng hợp âm đó thêm mười lần để chắc chắn không phải ăn may.",
  },
  {
    genre: "culture",
    emoji: "📹",
    titleEn: "Take Seventeen of My First Vlog",
    titleVi: "Cảnh quay thứ mười bảy cho chiếc vlog đầu đời",
    speakers: ["Vy", "Sam"],
    introEn:
      "Talking naturally to a camera lens turned out to be much harder than Vy expected, especially when a scooter honked during every single intro. With Sam holding a makeshift reflector, they turned the bloopers into the funniest part of the video.",
    introVi:
      "Nói chuyện tự nhiên trước ống kính hóa ra khó hơn Vy tưởng rất nhiều, nhất là khi xe máy cứ bấm còi đúng lúc cô mở lời. Nhờ Sam cầm tấm hắt sáng tự chế phụ họa, cả hai biến luôn mấy cảnh quay hỏng thành đoạn vui nhất video.",
    outroEn:
      "Hitting publish at midnight, Vy felt proud that she had finally traded perfectionism for pressing record.",
    outroVi:
      "Bấm nút đăng tải lúc nửa đêm, Vy thấy tự hào vì cuối cùng đã dám bỏ qua nỗi sợ hoàn hảo để nhấn nút ghi hình.",
  },
  {
    genre: "culture",
    emoji: "🏮",
    titleEn: "Lanterns Drifting Above the Old Quarter",
    titleVi: "Đêm hội đèn lồng rực rỡ trên phố cổ",
    speakers: ["Mai", "Ethan"],
    introEn:
      "Hundreds of silk lanterns painted the cobblestone alleyways in shades of amber, crimson, and gold. Mai and Ethan followed the drumbeat of the lion dancers toward the riverbank where paper boats floated like fallen stars.",
    introVi:
      "Hàng trăm chiếc đèn lồng lụa nhuộm con phố lát đá trong sắc hổ phách, đỏ thẫm và vàng óng. Mai và Ethan đi theo nhịp trống múa lân ra bờ sông, nơi những chiếc hoa đăng giấy trôi lấp lánh như sao sa.",
    outroEn:
      "Before heading home, they tucked a small handwritten wish into a floating lantern and watched it glide into the warm night.",
    outroVi:
      "Trước khi ra về, cả hai gửi gắm một điều ước viết tay vào chiếc đèn hoa đăng rồi ngắm nó trôi nhẹ vào màn đêm ấm áp.",
  },
  {
    genre: "culture",
    emoji: "💿",
    titleEn: "Crates of Gold at the Vintage Vinyl Shop",
    titleVi: "Đãi vàng giữa tiệm đĩa than cổ điển",
    speakers: ["Nam", "Claire"],
    introEn:
      "A brass bell chimed above the door as Nam and Claire stepped into a narrow shop stacked floor to ceiling with classic records. Flicking past soul, city pop, and 1970s rock sleeves felt like traveling through musical time.",
    introVi:
      "Chiếc chuông đồng leng keng vang lên khi Nam và Claire bước vào tiệm đĩa hẹp chất kín đĩa than từ sàn tới trần. Lật từng bìa đĩa soul, city pop và rock thập niên 70 đem lại cảm giác như đang du hành xuyên thời gian âm nhạc.",
    outroEn:
      "They walked out clutching a slightly scratched jazz album that sounded even warmer for its gentle crackle.",
    outroVi:
      "Cả hai rời tiệm với chiếc đĩa jazz hơi xước nhẹ, nhưng chính tiếng lạo xạo dịu dàng ấy lại khiến giai điệu thêm ấm áp.",
  },
  {
    genre: "culture",
    emoji: "🎭",
    titleEn: "Five Minutes to Curtain Call Chaos",
    titleVi: "Năm phút náo loạn sau cánh gà sân khấu kịch",
    speakers: ["Lan", "Owen"],
    introEn:
      "With five minutes left before opening night, the king's cardboard crown had vanished and the spotlight technician was hunting for gaffer tape. Lan and Owen raced behind the velvet curtains patching costumes and whispering forgotten lines.",
    introVi:
      "Chỉ còn năm phút nữa là mở màn đêm diễn đầu tiên mà vương miện giấy của nhà vua bỗng biến mất, còn kỹ thuật viên ánh sáng thì cuống cuồng tìm băng keo đen. Lan và Owen chạy ngược xuôi sau bức rèm nhung vừa sửa trang phục vừa nhắc thoại.",
    outroEn:
      "Somehow the curtain rose right on cue, and the audience never guessed a single second of the backstage scramble.",
    outroVi:
      "Thế nào mà tấm màn vẫn kéo lên đúng từng giây, và khán giả bên dưới chẳng hề hay biết cơn hỗn loạn sau cánh gà.",
  },
  {
    genre: "culture",
    emoji: "📷",
    titleEn: "Chasing Shadows on a Street Photo Walk",
    titleVi: "Săn ánh nắng và bóng đổ trên chuyến dạo phố chụp ảnh",
    speakers: ["Khoa", "Emma"],
    introEn:
      "Golden-hour light sliced between narrow shophouses, turning laundry lines and bicycle wheels into crisp geometric frames. Khoa and Emma wandered four kilometers without checking their watches, trading tips on angles and patience.",
    introVi:
      "Ánh nắng giờ vàng xiên qua những dãy nhà phố hẹp, biến dây phơi đồ và bánh xe đạp thành những khung hình hình học sắc nét. Khoa và Emma đi bộ suốt bốn cây số mà quên cả xem đồng hồ, vừa đi vừa chia sẻ mẹo căn góc và chờ khoảnh khắc.",
    outroEn:
      "Reviewing their favorite shots over iced tea, they saw how differently two lenses can capture the exact same street.",
    outroVi:
      "Ngồi xem lại ảnh đẹp bên ly trà đá, cả hai chợt thấy hai ống kính có thể kể những câu chuyện khác nhau thế nào về cùng một con phố.",
  },
  {
    genre: "culture",
    emoji: "🏺",
    titleEn: "Wobbly Mugs at the Pottery Wheel",
    titleVi: "Chiếc cốc méo mó ở lớp học làm gốm",
    speakers: ["Thao", "Ryan"],
    introEn:
      "Centering wet clay on a spinning wheel looked effortless when the instructor demonstrated it, yet Thao's bowl quickly leaned like a tiny tower. Splattered up to their elbows in gray slip, Thao and Ryan laughed their way through shaping two charmingly uneven mugs.",
    introVi:
      "Đặt khối đất sét ướt vào tâm bàn xoay trông thật nhẹ nhàng khi cô giáo làm mẫu, vậy mà chiếc bát của Thảo nhanh chóng nghiêng ngả như tháp nghiêng tí hon. Bắn đầy đất sét xám lên tận khuỷu tay, Thảo và Ryan vừa cười nghiêng ngả vừa nặn được hai chiếc cốc méo duyên dáng.",
    outroEn:
      "Once glazed and fired, those slightly lopsided cups became their favorite vessels for Sunday morning coffee.",
    outroVi:
      "Sau khi tráng men và nung chín, hai chiếc cốc hơi lệch ấy lại trở thành bộ ly uống cà phê sáng Chủ nhật họ thích nhất.",
  },
  {
    genre: "culture",
    emoji: "🎞️",
    titleEn: "Q&A Night at the Indie Film Festival",
    titleVi: "Đêm giao lưu cùng đạo diễn ở liên hoan phim độc lập",
    speakers: ["Hana", "Duc"],
    introEn:
      "After a shoestring-budget short film moved half the auditorium to tears, the young director stepped onstage looking genuinely surprised. Hana and Duc stayed for the lively Q&A, amazed to learn the climactic scene was filmed on a borrowed phone.",
    introVi:
      "Sau khi bộ phim ngắn kinh phí thấp khiến nửa khán phòng rưng rưng nước mắt, vị đạo diễn trẻ bước lên sân khấu với vẻ bất ngờ thật sự. Hana và Đức ở lại nghe trọn buổi hỏi đáp sôi nổi, kinh ngạc khi biết cảnh cao trào được quay bằng điện thoại mượn.",
    outroEn:
      "Leaving the festival hall, they felt inspired that a sharp story always outshines an expensive camera rig.",
    outroVi:
      "Rời hội trường liên hoan phim, cả hai tràn đầy cảm hứng vì nhận ra câu chuyện sắc sảo luôn tỏa sáng hơn thiết bị đắt tiền.",
  },
  {
    genre: "culture",
    emoji: "🎷",
    titleEn: "Brass Notes Under the Rooftop Fairy Lights",
    titleVi: "Tiếng kèn saxophone dưới ánh đèn dây sân thượng",
    speakers: ["Tuan", "Sophie"],
    introEn:
      "A gentle evening breeze carried the smooth hum of a saxophone and upright bass across the seventh-floor terrace. Tuan and Sophie leaned back in folding chairs while city traffic faded into a soft rhythmic murmur below.",
    introVi:
      "Làn gió tối dịu nhẹ đưa tiếng kèn saxophone mượt mà hòa cùng âm trầm contrabass lan khắp sân thượng tầng bảy. Tuấn và Sophie ngả lưng trên ghế xếp trong khi tiếng xe cộ thành phố bên dưới dịu lại thành nhịp nền êm ả.",
    outroEn:
      "No one checked a single notification until the quartet bowed and the skyline sparkled back in quiet applause.",
    outroVi:
      "Chẳng ai mở điện thoại xem lấy một thông báo nào cho tới khi nhóm tứ tấu cúi chào giữa bầu trời đêm lấp lánh.",
  },
  {
    genre: "culture",
    emoji: "🎨",
    titleEn: "Watercolors on a Park Bench",
    titleVi: "Buổi chiều vẽ màu nước trên ghế đá công viên",
    speakers: ["Ngoc"],
    introEn:
      "Armed with a pocket palette and a jar of slightly muddy water, Ngoc set out to paint the curved footbridge before sunset. Even when the sky pigments bled into the trees, the accidental purple haze looked better than her original plan.",
    introVi:
      "Mang theo hộp màu bỏ túi và lọ nước hơi đục, Ngọc ngồi phác họa cây cầu đi bộ cong cong trước giờ hoàng hôn. Dù màu bầu trời có loang nhẹ sang tán cây, lớp sương tím ngoài ý muốn ấy lại đẹp hơn cả bản nháp ban đầu.",
    outroEn:
      "She clipped the damp page to dry, grateful for an unhurried afternoon spent looking closely at ordinary colors.",
    outroVi:
      "Cô kẹp trang giấy ẩm cho khô, thầm biết ơn buổi chiều thảnh thơi giúp mình ngắm kỹ từng sắc màu bình dị xung quanh.",
  },
  {
    genre: "culture",
    emoji: "📖",
    titleEn: "Treasure Hunting in a Dusty Bookshop",
    titleVi: "Săn kho báu ở hiệu sách cũ phủ bụi",
    speakers: ["Quang", "Nora"],
    introEn:
      "Narrow wooden ladders creaked as Quang and Nora combed through teetering stacks of out-of-print paperbacks. Tucked inside an old travel memoir, they even discovered a handwritten postcard dated forty years earlier.",
    introVi:
      "Những chiếc thang gỗ hẹp kêu cót két khi Quang và Nora lục tìm giữa các chồng sách bìa mềm đã ngừng xuất bản. Kẹp trong cuốn hồi ký du lịch cũ kỹ, hai người còn tình cờ thấy một tấm bưu thiếp viết tay từ bốn mươi năm trước.",
    outroEn:
      "They left the postcard right inside the cover for the next curious reader and carried home a fragrant stack of stories.",
    outroVi:
      "Cả hai giữ nguyên tấm bưu thiếp trong bìa sách cho độc giả tò mò kế tiếp rồi ôm về một chồng truyện thơm mùi giấy cũ.",
  },
  {
    genre: "culture",
    emoji: "🎙️",
    titleEn: "Blanket Fort Podcast Studio",
    titleVi: "Phòng thu podcast tự chế bằng chăn bông",
    speakers: ["Kien", "Zoe"],
    introEn:
      "To stop the bedroom walls from echoing, Kien and Zoe draped thick quilts over two chairs and squeezed inside with a USB microphone. Sweating slightly under their homemade tent, they recorded an honest forty-minute chat about creative burnout.",
    introVi:
      "Để tường phòng ngủ bớt vang, Kiên và Zoe phủ chăn dày lên hai chiếc ghế rồi chui vào trong cùng chiếc micro USB. Hơi nóng nực dưới căn lều tự chế, nhưng cả hai lại thu được cuộc trò chuyện bốn mươi phút thật lòng về chuyện cạn ý tưởng.",
    outroEn:
      "Listening back through headphones, they marveled at how cozy and studio-crisp a couple of blankets could sound.",
    outroVi:
      "Đeo tai nghe kiểm tra lại bản thu, hai đứa trầm trồ chẳng ngờ vài tấm chăn bông lại cho chất âm ấm và rõ như phòng thu thật.",
  },
  {
    genre: "culture",
    emoji: "🎻",
    titleEn: "Breathless Silence at the Violin Recital",
    titleVi: "Sự tĩnh lặng nghẹt thở ở buổi hòa tấu violin",
    speakers: ["Phuong", "Daniel"],
    introEn:
      "When the soloist lifted her bow in the historic conservatory hall, every cough and rustling program vanished at once. Phuong and Daniel sat completely still as soaring strings painted bright landscapes across the ceiling.",
    introVi:
      "Khi nghệ sĩ độc tấu nhấc cây vĩ trong khán phòng nhạc viện cổ kính, mọi tiếng ho hay tiếng sột soạt tờ chương trình lập tức tắt lịm. Phương và Daniel ngồi bất động lắng nghe tiếng đàn vút cao như vẽ nên cả bức tranh rực rỡ.",
    outroEn:
      "The final lingering note held the room suspended for three whole seconds before thunderous cheers broke the spell.",
    outroVi:
      "Nốt nhạc cuối ngân dài giữ cả khán phòng lặng đi trọn ba giây rồi mới vỡ òa trong tràng pháo tay vang dội.",
  },
  {
    genre: "culture",
    emoji: "🖌️",
    titleEn: "Painting the Neighborhood Mural Wall",
    titleVi: "Ngày cùng hàng xóm vẽ bức tranh tường đầu ngõ",
    speakers: ["Dat", "Hannah"],
    introEn:
      "A blank concrete alley wall turned into a community canvas as neighbors of every age picked up rollers and bright acrylics. Dat sketched bold botanical outlines while Hannah mixed custom shades of turquoise and coral.",
    introVi:
      "Bức tường bê tông trống trơn đầu ngõ bỗng biến thành khung tranh cộng đồng khi bà con đủ mọi lứa tuổi cầm con lăn và sơn màu rực rỡ. Đạt phác họa những nét hoa lá phóng khoáng còn Hannah pha sắc xanh ngọc và san hô bắt mắt.",
    outroEn:
      "By dusk, everyone had paint on their jeans, and the once-gray lane felt like a cheerful outdoor gallery.",
    outroVi:
      "Đến chạng vạng, quần jean ai cũng dính sơn nhưng con ngõ xám xịt ngày nào nay bỗng thành phòng tranh ngoài trời tươi vui.",
  },
  {
    genre: "culture",
    emoji: "✍️",
    titleEn: "Snapping Fingers at Poetry Slam Night",
    titleVi: "Tiếng búng tay cổ vũ ở đêm đọc thơ",
    speakers: ["Chi", "Liam"],
    introEn:
      "Instead of loud clapping, the cozy bookshop audience snapped their fingers whenever a poetic line hit close to home. Chi gripped her crumpled notebook pages, surprised by how steady her voice sounded once she reached the second stanza.",
    introVi:
      "Thay vì vỗ tay ầm ĩ, khán giả ở hiệu sách ấm cúng đồng loạt búng tay mỗi khi một câu thơ chạm đúng tâm trạng. Chi cầm trang sổ hơi nhàu, ngạc nhiên thấy giọng mình bỗng vững vàng hẳn từ khổ thơ thứ hai.",
    outroEn:
      "Over chamomile tea afterward, Liam told her that brave honesty always beats fancy rhymes.",
    outroVi:
      "Ngồi nhâm nhi trà hoa cúc sau buổi diễn, Liam bảo với cô rằng sự chân thật dũng cảm luôn lay động hơn vần điệu cầu kỳ.",
  },
  {
    genre: "culture",
    emoji: "🖋️",
    titleEn: "Steady Breathing in Calligraphy Class",
    titleVi: "Giữ nhịp thở đều trong lớp học thư pháp",
    speakers: ["Binh"],
    introEn:
      "Dipping the bamboo brush into glossy black ink, Binh quickly discovered that rushing turns graceful strokes into shaky blobs. Slowing his breath down matched the rhythm of the paper until a single balanced character emerged.",
    introVi:
      "Chấm cây bút lông tre vào nghiên mực đen óng, Bình nhanh chóng nhận ra cứ vội vàng là nét chữ thanh thoát sẽ hóa thành vệt lem run rẩy. Cậu điều chỉnh nhịp thở chậm lại theo độ thấm của giấy cho tới khi một chữ viết cân đối hiện lên.",
    outroEn:
      "He hung the drying sheet by his desk as a quiet reminder that good craft refuses to be hurried.",
    outroVi:
      "Cậu treo tờ giấy đang khô cạnh bàn học như một lời nhắc nhẹ nhàng rằng sự tinh tế chẳng bao giờ đi cùng vội vã.",
  },
  {
    genre: "culture",
    emoji: "🎹",
    titleEn: "Soft Pedal Melody Past Midnight",
    titleVi: "Giai điệu piano êm dịu sau nửa đêm",
    speakers: ["Nhi"],
    introEn:
      "With the silent-mode headphones plugged into her upright piano, Nhi practiced a dreamy waltz while the apartment building slept. Every missed note felt kinder in the glow of a single warm floor lamp.",
    introVi:
      "Cắm tai nghe chế độ im lặng vào chiếc đàn piano cơ, Nhi tập bản valse mơ màng trong khi cả khu chung cư đã say ngủ. Dưới ánh đèn đứng dịu nhẹ, ngay cả những nốt đánh hụt cũng trở nên dễ thương hơn hẳn.",
    outroEn:
      "When she finally played the chorus cleanly from memory, the quiet room felt full of music anyway.",
    outroVi:
      "Khi cuối cùng cũng đánh trôi chảy đoạn điệp khúc mà không cần nhìn bản nhạc, căn phòng im ắng vẫn như ngập tràn thanh âm.",
  },
  {
    genre: "culture",
    emoji: "💬",
    titleEn: "Zines and Stickers at the Indie Comic Fair",
    titleVi: "Săn truyện tranh và ấn phẩm thủ công tại hội chợ",
    speakers: ["Bao", "Mia"],
    introEn:
      "Folding tables stretched across the sunlit warehouse, overflowing with hand-stitched comic zines, risograph prints, and witty pins. Bao and Mia chatted excitedly with illustrators whose doodles they had followed online for years.",
    introVi:
      "Những dãy bàn gấp trải dài khắp nhà kho ngập nắng, chất đầy tập truyện tranh khâu tay, tranh in risograph và huy hiệu hóm hỉnh. Bảo và Mia hào hứng trò chuyện cùng các họa sĩ minh họa mà cả hai đã theo dõi trên mạng nhiều năm.",
    outroEn:
      "Tote bags bulging with colorful art, they promised to sketch a collaborative mini-comic before next year's fair.",
    outroVi:
      "Xách chiếc túi vải căng phồng tranh ảnh rực rỡ, cả hai hẹn nhau sẽ cùng vẽ một tập truyện ngắn trước kỳ hội chợ năm sau.",
  },
  {
    genre: "culture",
    emoji: "💃",
    titleEn: "Counting Eight-Beats Before the Showcase",
    titleVi: "Đếm từng nhịp tám trước đêm diễn nhảy",
    speakers: ["Yen", "Alex"],
    introEn:
      "Sneakers squeaked across the mirrored dance studio as the crew drilled the tricky bridge section for the tenth time. Sweat dripping, Yen and Alex locked eyes in the reflection and nailed the synchronized spin right on beat eight.",
    introVi:
      "Tiếng giày thể thao rít nhẹ trên sàn phòng tập gương khi cả nhóm luyện đoạn chuyển nhịp khó lần thứ mười. Mồ hôi lấm tấm, Yến và Alex nhìn nhau qua gương rồi xoay người đồng bộ chuẩn xác ngay nhịp tám.",
    outroEn:
      "High-fiving across the room, the whole crew felt ready to light up the weekend stage.",
    outroVi:
      "Đập tay ăn mừng khắp phòng tập, cả nhóm đều thấy mình đã sẵn sàng khuấy động sân khấu cuối tuần.",
  },
  {
    genre: "culture",
    emoji: "🎞️",
    titleEn: "Waiting for the 35mm Film Scans",
    titleVi: "Hồi hộp chờ ngày nhận ảnh tráng cuộn phim cũ",
    speakers: ["Hieu", "Clara"],
    introEn:
      "Three months of weekend trips lived inside one tiny metal canister until the photo lab finally emailed the download link. Hieu and Clara crowded around the laptop, gasping at dreamy light leaks and forgotten candid smiles.",
    introVi:
      "Ba tháng du ngoạn cuối tuần gói gọn trong một cuộn phim nhỏ xíu cho tới khi tiệm tráng ảnh gửi đường link tải về. Hiếu và Clara chụm đầu trước màn hình laptop, ồ lên thích thú trước những vệt sáng lọt phim mơ mộng và nụ cười tự nhiên đã quên.",
    outroEn:
      "Even the two blurry frames felt precious because waiting had turned ordinary snapshots into little time capsules.",
    outroVi:
      "Ngay cả hai tấm ảnh hơi nhòe cũng thấy quý giá, bởi sự chờ đợi đã biến khoảnh khắc đời thường thành hộp thời gian nhỏ.",
  },
  {
    genre: "culture",
    emoji: "🪆",
    titleEn: "Water Ripples at the Traditional Puppet Theatre",
    titleVi: "Sóng nước rộn ràng ở nhà hát múa rối truyền thống",
    speakers: ["Thu", "Oliver"],
    introEn:
      "Live bamboo flutes and wooden clappers echoed across the glowing green pool as painted wooden dragons danced over the surface. Oliver leaned forward in fascination while Thu translated the playful folk jokes between scenes.",
    introVi:
      "Tiếng sáo trúc và phách gỗ vang vọng khắp mặt hồ xanh ánh đèn khi những chú rồng gỗ sơn son múa lượn trên mặt nước. Oliver chăm chú nghiêng người theo dõi trong khi Thu dịch lại mấy câu đùa dân gian dí dỏm giữa các màn diễn.",
    outroEn:
      "When the puppeteers finally stepped out waist-deep in water to bow, the entire theater rose to its feet.",
    outroVi:
      "Khi các nghệ nhân bước ra khỏi màn tre, đứng ngang hông dưới nước cúi chào, cả khán phòng đồng loạt đứng dậy vỗ tay.",
  },
  {
    genre: "culture",
    emoji: "🎵",
    titleEn: "Rhyming on Napkins at Two A.M.",
    titleVi: "Viết lời bài hát lên giấy ăn lúc hai giờ sáng",
    speakers: ["Son", "Ella"],
    introEn:
      "A melody refused to let them sleep, so Son hummed voice memos while Ella scribbled chorus ideas across diner napkins. Crossed-out metaphors piled up beside cold fries until one unexpectedly simple line unlocked the whole song.",
    introVi:
      "Một giai điệu cứ ngân vang không chịu cho ngủ, nên Sơn ngân nga ghi âm còn Ella nguệch ngoạc ý tưởng điệp khúc lên giấy ăn. Những câu ẩn dụ gạch xóa chất đầy cạnh đĩa khoai nguội cho tới khi một câu hát giản dị bất ngờ mở khóa cả bài.",
    outroEn:
      "They folded the stained napkin like a contract, certain they had just written their new favorite track.",
    outroVi:
      "Cả hai gấp gọn tờ giấy ăn dính vết trà như báu vật, tin chắc mình vừa viết ra ca khúc tâm đắc nhất từ trước tới nay.",
  },
  {
    genre: "culture",
    emoji: "🏛️",
    titleEn: "Lost in Time with a Museum Audio Guide",
    titleVi: "Lạc bước giữa bảo tàng cùng tai nghe thuyết minh",
    speakers: ["Khai", "Grace"],
    introEn:
      "Pressing track forty-two brought a quiet bronze relic to life with stories of ancient voyages and royal feasts. Khai and Grace lingered twice as long as planned in the ceramic wing, pointing out tiny dragons hidden along teacup rims.",
    introVi:
      "Bấm chọn bản thu số bốn mươi hai lập tức thổi hồn vào hiện vật đồng cổ với chuyện về những chuyến hải trình xưa. Khải và Grace nán lại khu gốm sứ lâu gấp đôi dự tính, chỉ cho nhau xem mấy chú rồng tí hon ẩn quanh vành tách trà.",
    outroEn:
      "Stepping back into afternoon sunshine, they felt like the city's oldest history had just leaned in to say hello.",
    outroVi:
      "Bước trở lại nắng chiều rực rỡ, cả hai thấy như dòng lịch sử trăm năm của thành phố vừa ghé tai kể chuyện.",
  },
  {
    genre: "culture",
    emoji: "🦢",
    titleEn: "A Hundred Paper Cranes on the Dining Table",
    titleVi: "Trăm chú hạc giấy trên chiếc bàn ăn nhỏ",
    speakers: ["My", "Jack"],
    introEn:
      "What started as a relaxing rainy-night origami tutorial quickly turned into a colorful flock of patterned paper cranes. My folded crisp wings with effortless speed while Jack stared bewildered at step seven before finally cracking the crease.",
    introVi:
      "Khởi đầu chỉ là xem video gấp giấy origami giải trí tối mưa, thế mà chẳng mấy chốc trên bàn đã đầy một đàn hạc giấy đủ họa tiết. My gấp đôi cánh sắc nét thoăn thoắt trong khi Jack ngơ ngác nhìn bước số bảy mãi mới hiểu nếp gấp.",
    outroEn:
      "Strung together by the window, the spinning paper birds caught every morning breeze like tiny kinetic sculptures.",
    outroVi:
      "Xâu thành chuỗi treo bên cửa sổ, đàn chim giấy xoay nhẹ theo từng cơn gió sáng như tác phẩm nghệ thuật sống động.",
  },
  {
    genre: "culture",
    emoji: "🚘",
    titleEn: "Popcorn on the Hood at the Outdoor Cinema",
    titleVi: "Bắp rang trên nắp capo ở rạp phim ngoài trời",
    speakers: ["Trung", "Lily"],
    introEn:
      "Blankets spread across the grass and a glowing inflatable screen turned the lakeside park into a nostalgic summer cinema. Trung and Lily shared headphones tuned to the FM broadcast while crickets added their own soundtrack from the bushes.",
    introVi:
      "Trải chăn trên bãi cỏ trước màn chiếu hơi khổng lồ biến công viên ven hồ thành rạp phim mùa hè đầy hoài niệm. Trung và Lily chia nhau tai nghe dò sóng FM trong khi tiếng dế ngoài bụi cây góp thêm phần nhạc nền tự nhiên.",
    outroEn:
      "Under a sky wide enough to rival the movie screen, even an old comedy felt brand-new.",
    outroVi:
      "Dưới bầu trời đêm rộng lớn chẳng kém màn ảnh, ngay cả một bộ phim hài cũ cũng trở nên mới mẻ lạ thường.",
  },

  // ======================== NATURE (30 stories) ========================
  {
    genre: "nature",
    emoji: "🌿",
    titleEn: "The Tiny Balcony Herb Jungle",
    titleVi: "Khu vườn rau thơm tí hon ngoài ban công",
    speakers: ["Linh", "An"],
    introEn:
      "Three terracotta pots of mint, basil, and rosemary turned a narrow fourth-floor balcony into the freshest corner of the apartment. Every morning before breakfast, Linh and An checked for new green shoots with watering cans in hand.",
    introVi:
      "Ba chậu đất nung trồng bạc hà, húng quế và hương thảo đã biến chiếc ban công tầng bốn chật hẹp thành góc tươi mát nhất căn hộ. Sáng nào trước bữa ăn, Linh và An cũng cầm bình tưới ra soi từng chồi xanh mới nhú.",
    outroEn:
      "Snipping fragrant leaves straight into their noon noodle bowls made the city feel a little greener and kinder.",
    outroVi:
      "Hái thẳng vài lá thơm thả vào tô mì bữa trưa khiến phố thị ngoài kia bỗng trở nên xanh mát và dịu dàng hơn hẳn.",
  },
  {
    genre: "nature",
    emoji: "⛈️",
    titleEn: "Petrichor After a Sudden Summer Downpour",
    titleVi: "Mùi đất ẩm sau cơn mưa rào mùa hạ bất chợt",
    speakers: ["Minh", "Sam"],
    introEn:
      "Blue skies flipped to silver-gray in five minutes flat, sending warm raindrops drumming fiercely across tin roofs. Sheltered under a wide banyan canopy, Minh and Sam breathed in the crisp earthy scent rising from the hot pavement.",
    introVi:
      "Bầu trời xanh ngắt chuyển xám bạc chỉ trong năm phút, thả xuống từng hạt mưa ấm gõ rào rào lên mái tôn. Đứng trú dưới tán đa rộng, Minh và Sam hít sâu mùi đất ẩm thanh mát bốc lên từ mặt đường nóng hổi.",
    outroEn:
      "Fifteen minutes later the sun returned, leaving every leaf washed bright and the whole afternoon feeling reset.",
    outroVi:
      "Mười lăm phút sau nắng lại bừng lên, để lại từng tán lá xanh mướt như vừa rửa sạch và cả buổi chiều nhẹ bẫng.",
  },
  {
    genre: "nature",
    emoji: "🌅",
    titleEn: "Tangerine Sunset on the River Bridge",
    titleVi: "Hoàng hôn màu cam rực trên cây cầu bắc qua sông",
    speakers: ["Trang", "Leo"],
    introEn:
      "They parked their bicycles halfway across the pedestrian bridge just as the sky melted into peach, coral, and violet. Leaning against the cool iron railing, Trang and Leo watched slow cargo boats slice shimmering ribbons across the water.",
    introVi:
      "Hai người dựng xe đạp giữa cây cầu đi bộ đúng lúc bầu trời tan ra trong sắc đào, san hô và tím biếc. Tựa vào lan can sắt mát lạnh, Trang và Leo ngắm những chiếc thuyền hàng chậm rãi rẽ nước thành dải sáng lấp lánh.",
    outroEn:
      "For ten quiet minutes, the golden river made every worry from the workday shrink down to pocket size.",
    outroVi:
      "Trong mười phút lặng yên ấy, dòng sông nhuộm vàng khiến mọi âu lo của ngày làm việc thu nhỏ lại chỉ bằng bàn tay.",
  },
  {
    genre: "nature",
    emoji: "🐈",
    titleEn: "The Ginger Visitor on the Front Porch",
    titleVi: "Vị khách mèo mướp ghé thăm hiên nhà",
    speakers: ["Vy"],
    introEn:
      "A fluffy ginger cat with one notched ear began showing up on Vy's wooden porch every evening at six sharp. After a week of cautious sniffing and small bowls of warm milk, it finally curled up right beside her slippers.",
    introVi:
      "Một chú mèo mướp lông xù có chiếc tai sứt nhẹ bắt đầu ghé hiên gỗ nhà Vy đều đặn đúng sáu giờ tối mỗi ngày. Sau một tuần dè dặt ngửi thử và nhận mấy chén sữa ấm, chú cuối cùng cũng cuộn tròn ngay bên đôi dép của cô.",
    outroEn:
      "Listening to its steady engine-like purr, Vy realized she had not found a stray—she had been adopted.",
    outroVi:
      "Nghe tiếng gừ gừ đều đặn như động cơ nhỏ, Vy bật cười nhận ra không phải mình nhận nuôi mèo, mà là chú mèo đã chọn cô.",
  },
  {
    genre: "nature",
    emoji: "🌲",
    titleEn: "First Light Through the Misty Pine Forest",
    titleVi: "Ánh nắng sớm xuyên qua rừng thông mờ sương",
    speakers: ["Huy", "Maya"],
    introEn:
      "Cool mist wrapped around towering pine trunks as Huy and Maya followed a soft carpet of fallen needles at dawn. When the first golden beams broke through the branches, every spiderweb glittered like spun glass.",
    introVi:
      "Làn sương mát lạnh quấn quanh những thân thông cao vút khi Huy và Maya bước trên thảm lá kim êm ái lúc bình minh. Khi những tia nắng vàng đầu tiên rọi xuyên tán cây, từng mạng nhện bỗng lấp lánh như sợi thủy tinh.",
    outroEn:
      "Sipping hot cocoa from a shared thermos, they agreed that waking up at five had never felt so effortless.",
    outroVi:
      "Nhấp ngụm cacao nóng từ chiếc bình giữ nhiệt chung, cả hai thấy việc dậy từ năm giờ sáng chưa bao giờ dễ chịu đến thế.",
  },
  {
    genre: "nature",
    emoji: "🌊",
    titleEn: "Midnight Waves Along the Dark Shore",
    titleVi: "Lắng nghe tiếng sóng biển vỗ trong đêm",
    speakers: ["Khang", "Chloe"],
    introEn:
      "With shoes tied around their necks, Khang and Chloe strolled along the cool wet sand where pale foam glowed faintly under the stars. Every rolling wave erased their footprints and whispered an unhurried rhythm into the night.",
    introVi:
      "Buộc giày vòng qua cổ, Khang và Chloe tản bộ trên bãi cát ướt mát lạnh nơi bọt sóng trắng xóa phát sáng mờ ảo dưới trời sao. Từng con sóng cuộn vào xóa sạch dấu chân rồi thì thầm nhịp điệu khoan thai vào màn đêm.",
    outroEn:
      "Heading back toward the coastal lanterns, they carried the steady calm of the tide long after the beach fell behind.",
    outroVi:
      "Quay bước về phía ánh đèn ven biển, cả hai mang theo sự bình yên sâu lắng của thủy triều mãi sau khi rời bãi cát.",
  },
  {
    genre: "nature",
    emoji: "🌕",
    titleEn: "Tea Under the Harvest Full Moon",
    titleVi: "Thưởng trà dưới ánh trăng tròn mùa thu hoạch",
    speakers: ["Mai", "Duc"],
    introEn:
      "A giant honey-colored moon rose cleanly over the dark treeline, bright enough to cast crisp shadows across the courtyard. Mai and Duc carried out bamboo chairs, roasted peanuts, and a pot of jasmine tea to enjoy the silver light.",
    introVi:
      "Vầng trăng tròn khổng lồ màu mật ong nhô lên khỏi rặng cây tối sẫm, sáng rõ tới mức in bóng sắc nét khắp khoảng sân. Mai và Đức kê ghế tre ra ngoài cùng đĩa lạc rang và ấm trà nhài để tận hưởng ánh trăng bạc.",
    outroEn:
      "Neither of them switched on the porch bulb all evening, letting moonlight handle the whole conversation.",
    outroVi:
      "Suốt cả buổi tối chẳng ai buồn bật đèn hiên, cứ để ánh trăng dịu dàng soi sáng toàn bộ câu chuyện.",
  },
  {
    genre: "nature",
    emoji: "🏡",
    titleEn: "Rain on the Roof of the Stream Cabin",
    titleVi: "Nghe mưa rơi bên căn nhà gỗ cạnh suối",
    speakers: ["Nam", "Claire"],
    introEn:
      "Tucked beside a babbling mountain brook, the tiny cedar cabin smelled of pinewood and roasted ginger. Nam built a gentle hearth fire while Claire opened the wooden shutter just enough to hear water tumbling over smooth stones.",
    introVi:
      "Nép mình bên con suối núi róc rách, căn nhà gỗ tuyết tùng nhỏ thơm lừng mùi gỗ thông và gừng nướng. Nam nhóm bếp lửa ấm còn Claire hé mở khung cửa sổ gỗ vừa đủ nghe tiếng nước chảy qua ghềnh đá nhẵn.",
    outroEn:
      "With zero cell signal and two thick wool blankets, a single weekend stretched out like a full vacation.",
    outroVi:
      "Không sóng điện thoại, chỉ có hai chiếc chăn len dày, một cuối tuần ngắn ngủi bỗng thênh thang như cả kỳ nghỉ dài.",
  },
  {
    genre: "nature",
    emoji: "🌵",
    titleEn: "The Stubborn Cactus That Finally Bloomed",
    titleVi: "Chậu xương rồng khó tính cuối cùng cũng nở hoa",
    speakers: ["Lan"],
    introEn:
      "For two whole years, the spiky little cactus on Lan's windowsill refused to grow even a millimeter, surviving purely on sunshine and quiet stubbornness. One bright Tuesday morning, a tiny coral-pink flower popped open right on its crown.",
    introVi:
      "Suốt hai năm trời, chậu xương rồng đầy gai trên bệ cửa sổ nhà Lan nhất quyết chẳng chịu lớn thêm lấy một milimet, chỉ sống bằng nắng và sự lì lợm. Vậy mà một sáng thứ Ba rực rỡ, bông hoa hồng san hô tí hon bỗng bung nở ngay trên đỉnh.",
    outroEn:
      "Lan snapped five photos in delight, reminded that slow progress is still real growth.",
    outroVi:
      "Lan vui sướng chụp liền năm tấm ảnh, thầm nhắc mình rằng tiến chậm không có nghĩa là không lớn lên.",
  },
  {
    genre: "nature",
    emoji: "🌳",
    titleEn: "Phone-Free Sunday Under the Oak Trees",
    titleVi: "Chủ nhật không điện thoại dưới tán sồi công viên",
    speakers: ["Khoa", "Nora"],
    introEn:
      "They left their phones zipped deep inside their backpacks and spread a checkered blanket under the oldest oak in the park. Without a screen to check, Khoa and Nora noticed squirrels racing overhead, kites dipping in the wind, and dogs chasing bubbles.",
    introVi:
      "Cả hai cất kỹ điện thoại trong đáy ba lô rồi trải tấm khăn caro dưới gốc sồi già nhất công viên. Không có màn hình để bấm, Khoa và Nora chợt thấy sóc rượt nhau trên cành, diều chao liệng trong gió và mấy chú cún đuổi bắt bong bóng.",
    outroEn:
      "By late afternoon, their minds felt unusually spacious—as if someone had finally closed twenty noisy browser tabs.",
    outroVi:
      "Đến xế chiều, đầu óc hai đứa nhẹ tênh lạ thường, cứ như ai đó vừa đóng giúp hai mươi thẻ trình duyệt ồn ào.",
  },
  {
    genre: "nature",
    emoji: "✨",
    titleEn: "Lanterns of the Meadow: Fireflies at Dusk",
    titleVi: "Đom đóm lập lòe trên cánh đồng chạng vạng",
    speakers: ["Thao", "Ethan"],
    introEn:
      "Just after twilight settled over the tall reeds, tiny sparks of green-gold light began blinking above the damp grass. Thao and Ethan stood breathless along the dirt path as dozens of fireflies drifted lazily past their shoulders.",
    introVi:
      "Ngay khi hoàng hôn vừa buông xuống bãi lau cao, những đốm sáng xanh vàng tí hon bắt đầu nhấp nháy trên thảm cỏ ẩm. Thảo và Ethan đứng nín thở bên lối mòn đất nhìn hàng chục chú đom đóm bay chầm chậm ngang vai.",
    outroEn:
      "They never tried to catch a single one, happy just to stand inside a living constellation.",
    outroVi:
      "Cả hai chẳng cố bắt lấy một chú nào, chỉ mãn nguyện đứng giữa chòm sao sống động của riêng mùa hè.",
  },
  {
    genre: "nature",
    emoji: "🌸",
    titleEn: "Petal Snow Along the Spring Avenue",
    titleVi: "Cơn mưa cánh hoa xuân dọc đại lộ",
    speakers: ["Hana", "Noah"],
    introEn:
      "A playful April gust shook the blooming cherry and trumpet trees, sending soft pink and yellow petals swirling down like warm snow. Hana and Noah slowed their pace to catch stray blossoms drifting onto their sleeves.",
    introVi:
      "Cơn gió tháng Tư tinh nghịch lay nhẹ hàng hoa anh đào và chuông vàng, thả từng cánh hoa hồng vàng bay xoay tròn như tuyết ấm. Hana và Noah bước chậm lại để hứng mấy cánh hoa rơi nhẹ lên tay áo.",
    outroEn:
      "Spring always passes quickly, they thought, which is exactly why every sunlit walk matters.",
    outroVi:
      "Mùa xuân lúc nào cũng trôi qua thật nhanh, cả hai thầm nghĩ, và chính vì vậy từng bước dạo dưới nắng đều đáng trân quý.",
  },
  {
    genre: "nature",
    emoji: "💧",
    titleEn: "Diamonds of Morning Dew on the Meadow",
    titleVi: "Giọt sương sớm long lanh trên đồng cỏ",
    speakers: ["Tuan"],
    introEn:
      "Stepping out of the campsite before anyone else woke up, Tuan found the rolling meadow covered in cool silver droplets. Every blade of grass bowed slightly under tiny beads of water catching the pale rose dawn.",
    introVi:
      "Bước ra khỏi khu cắm trại trước khi mọi người thức giấc, Tuấn bắt gặp cả đồng cỏ thoai thoải phủ đầy những giọt sương bạc mát lạnh. Từng ngọn cỏ khẽ cong xuống dưới những hạt nước nhỏ phản chiếu ánh bình minh hồng nhạt.",
    outroEn:
      "Even though his cuffs turned damp, the crisp hush of seven a.m. felt like a private gift.",
    outroVi:
      "Dù ống quần hơi ướt sương, khoảng lặng trong trẻo lúc bảy giờ sáng vẫn giống như một món quà thiên nhiên dành riêng cho cậu.",
  },
  {
    genre: "nature",
    emoji: "🦆",
    titleEn: "Oats and Ripples by the Quiet Lake",
    titleVi: "Cho vịt ăn bên mặt hồ phẳng lặng",
    speakers: ["Ngoc", "Ben"],
    introEn:
      "Sitting on a weathered wooden dock, Ngoc and Ben tossed rolled oats toward a polite line of paddling ducks. Concentric rings spread lazily across the mirror-like lake as weeping willows trailed their green tips in the water.",
    introVi:
      "Ngồi trên cầu gỗ nhuốm màu thời gian, Ngọc và Ben rải chút yến mạch về phía đàn vịt đang bơi thành hàng ngoan ngoãn. Những vòng tròn đồng tâm lan chầm chậm khắp mặt hồ phẳng như gương bên hàng liễu rủ lá chạm nước.",
    outroEn:
      "Watching the ducks waddle back onto the sunlit bank gave both of them an effortless grin.",
    outroVi:
      "Ngắm đàn vịt lạch bạch bước trở lên bờ nắng ấm khiến cả hai bất giác nở nụ cười thật nhẹ nhàng.",
  },
  {
    genre: "nature",
    emoji: "☁️",
    titleEn: "Cloud-Spotting from the Breezy Hilltop",
    titleVi: "Nằm trên đỉnh đồi lộng gió ngắm mây trôi",
    speakers: ["Quang", "Emma"],
    introEn:
      "Flat on their backs in the clover, Quang and Emma took turns naming the giant cumulus clouds sailing overhead. Within ten minutes, a fluffy dragon morphed into a sailboat and then dissolved into a sleepy whale.",
    introVi:
      "Nằm ngửa trên thảm cỏ ba lá, Quang và Emma thay phiên nhau đặt tên cho những đám mây tích khổng lồ trôi ngang bầu trời. Chỉ trong mười phút, chú rồng bông đã hóa thành chiếc thuyền buồm rồi tan dần thành chú cá voi ngái ngủ.",
    outroEn:
      "Doing absolutely nothing for an hour turned out to be the most productive rest of the month.",
    outroVi:
      "Chẳng làm gì cả suốt một tiếng đồng hồ hóa ra lại là khoảng nghỉ hồi sức hiệu quả nhất cả tháng.",
  },
  {
    genre: "nature",
    emoji: "🍂",
    titleEn: "The First Crisp Breeze of Autumn",
    titleVi: "Cơn gió thu se lạnh đầu mùa",
    speakers: ["Kien", "Hannah"],
    introEn:
      "One morning the humid summer air simply vanished, replaced by a cool breeze carrying the sweet scent of dried leaves and milk flowers. Kien and Hannah pulled out their favorite knit sweaters and crunched happily along the golden sidewalk.",
    introVi:
      "Một sáng nọ không khí oi bức mùa hè bỗng tan biến, nhường chỗ cho làn gió se lạnh thoảng hương lá khô và hoa sữa. Kiên và Hannah khoác chiếc áo len yêu thích rồi thích thú bước trên vỉa hè lạo xạo lá vàng.",
    outroEn:
      "Every season has its charm, yet nothing welcomes a fresh start quite like the first cool autumn walk.",
    outroVi:
      "Mùa nào cũng có nét đẹp riêng, nhưng chẳng gì mở đầu dịu dàng bằng chuyến đi bộ đầu tiên trong gió thu mát lành.",
  },
  {
    genre: "nature",
    emoji: "🌌",
    titleEn: "Counting Shooting Stars on the Dark Ridge",
    titleVi: "Đếm sao băng trên sườn đồi đêm quang đãng",
    speakers: ["Phuong", "Lucas"],
    introEn:
      "Far away from city streetlights, the midnight sky unfurled into a dazzling band of silver dust and sharp constellations. Wrapped in sleeping bags on the hillside, Phuong and Lucas cheered softly each time a bright meteor streaked past.",
    introVi:
      "Cách xa ánh đèn phố thị, bầu trời nửa đêm mở ra dải ngân hà lấp lánh bụi bạc và những chòm sao sắc nét. Cuộn mình trong túi ngủ trên sườn đồi, Phương và Lucas khẽ reo lên mỗi lần một vệt sao băng sáng rực vụt qua.",
    outroEn:
      "Staring up at the vast cosmos made daily deadlines look wonderfully tiny and manageable.",
    outroVi:
      "Ngước nhìn vũ trụ bao la khiến bao hạn chót thường ngày bỗng trở nên nhỏ bé và nhẹ nhàng hơn biết mấy.",
  },
  {
    genre: "nature",
    emoji: "🐶",
    titleEn: "Rainy Afternoon Naps with a Sleepy Puppy",
    titleVi: "Buổi chiều mưa ngủ gật cùng chú cún con",
    speakers: ["Dat"],
    introEn:
      "Steady raindrops tapped against the glass while Dat's golden puppy sighed loudly and rested its chin across his ankle. With a half-read novel on his lap and rain humming outside, Dat decided every chore on his list could wait until tomorrow.",
    introVi:
      "Hạt mưa đều đều gõ lên khung cửa kính trong khi chú cún lông vàng nhà Đạt khẽ thở dài rồi gối cằm lên cổ chân cậu. Quyển tiểu thuyết đọc dở đặt trên đùi, ngoài kia tiếng mưa rì rào, Đạt quyết định mọi việc nhà cứ để mai tính.",
    outroEn:
      "Sometimes the wisest teacher of how to relax has four paws and zero calendar alerts.",
    outroVi:
      "Đôi khi người thầy dạy cách thư giãn giỏi nhất lại có bốn bàn chân và chẳng có lấy một lịch hẹn nào.",
  },
  {
    genre: "nature",
    emoji: "🎋",
    titleEn: "Swaying Slowly Under the Bamboo Grove",
    titleVi: "Đung đưa trên võng dưới rặng tre xanh rì",
    speakers: ["Chi", "Owen"],
    introEn:
      "Tall green bamboo stalks knocked gently together in the afternoon breeze, filling the garden with a soothing natural chime. Chi swung lazily in a woven hammock while Owen sliced cool sweet watermelon on the stone table nearby.",
    introVi:
      "Những thân tre xanh cao vút khẽ va vào nhau trong gió chiều, lấp đầy khu vườn bằng thứ âm thanh êm tai tự nhiên. Chi nằm đung đưa thảnh thơi trên chiếc võng lưới còn Owen bổ dưa hấu mát ngọt ngay bàn đá bên cạnh.",
    outroEn:
      "Shaded from the bright sun, they felt time slow down to the unhurried pace of rustling leaves.",
    outroVi:
      "Ngồi dưới bóng râm tránh nắng gắt, cả hai cảm nhận thời gian chậm lại theo đúng nhịp lá tre xào xạc.",
  },
  {
    genre: "nature",
    emoji: "🌾",
    titleEn: "Sunrise Glow Over the Terraced Rice Fields",
    titleVi: "Bình minh rực rỡ trên những thửa ruộng bậc thang",
    speakers: ["Binh", "Sophie"],
    introEn:
      "Low clouds drifted lazily between emerald rice terraces carved along the mountainside like giant curved staircases. As the sun crested the ridge, Binh and Sophie watched every water-filled step flash gold and rose.",
    introVi:
      "Mây trắng lững lờ trôi giữa những thửa ruộng bậc thang xanh ngọc uốn lượn quanh sườn núi như bậc cầu thang khổng lồ. Khi mặt trời nhô lên khỏi đỉnh đồi, Bình và Sophie ngắm từng bậc ruộng ngập nước bừng sáng sắc vàng hồng.",
    outroEn:
      "Neither spoke until the mist cleared completely, letting the valley's quiet beauty speak for itself.",
    outroVi:
      "Chẳng ai lên tiếng cho tới khi sương tan hẳn, để vẻ đẹp bình yên của thung lũng tự kể câu chuyện của mình.",
  },
  {
    genre: "nature",
    emoji: "🐚",
    titleEn: "Tide-Pool Treasures at Low Tide",
    titleVi: "Nhặt vỏ sò và ngắm hồ đá khi thủy triều xuống",
    speakers: ["Nhi", "Ryan"],
    introEn:
      "When the morning tide pulled far back from the rocky headland, clear little pools revealed darting hermit crabs and pastel shells. Nhi and Ryan balanced carefully across mossy stones, admiring each spiral pattern before setting them gently back.",
    introVi:
      "Khi thủy triều buổi sáng rút ra xa khỏi mũi đá, những vũng nước trong veo để lộ mấy chú ốc mượn hồn và vỏ sò màu phấn. Nhi và Ryan khéo léo bước qua mấy tảng đá phủ rêu, ngắm kỹ từng đường xoắn rồi nhẹ nhàng đặt chúng lại chỗ cũ.",
    outroEn:
      "They left the beach with salt on their cheeks, sandy ankles, and pockets full of calm.",
    outroVi:
      "Cả hai rời bãi biển với chút vị mặn trên má, cát dính cổ chân và tâm trí đầy ắp sự thư thái.",
  },
  {
    genre: "nature",
    emoji: "🪴",
    titleEn: "Fresh Soil for the Indoor Ferns",
    titleVi: "Thay chậu đất mới cho mấy khóm dương xỉ",
    speakers: ["Bao"],
    introEn:
      "Newspapers covered the kitchen floor as Bao gently loosened tangled roots and moved his leafy ferns into roomier clay pots. Working with cool dark soil between his fingers felt unexpectedly grounding after a week staring at spreadsheets.",
    introVi:
      "Trải báo kín sàn bếp, Bảo cẩn thận gỡ nhẹ đám rễ xoắn rồi chuyển mấy khóm dương xỉ xanh mướt sang chậu đất nung rộng hơn. Chạm tay vào lớp đất đen mát lành đem lại cảm giác tĩnh tâm bất ngờ sau một tuần nhìn bảng tính.",
    outroEn:
      "Misted with water by the bright window, his little green corners looked ready to thrive all summer.",
    outroVi:
      "Xịt thêm làn sương mỏng bên cửa sổ sáng, góc xanh nhỏ của cậu trông tràn đầy sức sống đón cả mùa hè.",
  },
  {
    genre: "nature",
    emoji: "🐦",
    titleEn: "Morning Birdsong at the Open Window",
    titleVi: "Tiếng chim hót trong trẻo bên cửa sổ sớm mai",
    speakers: ["Yen"],
    introEn:
      "Instead of a harsh phone alarm, a chorus of sparrows and bulbuls perched on the mango tree outside woke Yen gently at six-thirty. She pushed the wooden shutters wide open, letting fresh cool air and dappled sunlight pour across the quilt.",
    introVi:
      "Thay cho tiếng chuông báo thức chói tai, dàn đồng ca chim sẻ và chào mào trên cây xoài ngoài vườn đánh thức Yến nhẹ nhàng lúc sáu giờ rưỡi. Cô mở tung cánh cửa gỗ để gió mát trong lành cùng nắng sớm lốm đốm tràn lên chăn.",
    outroEn:
      "Starting the day with birdsong instead of news headlines shifted her mood before she even made tea.",
    outroVi:
      "Bắt đầu ngày mới bằng tiếng chim hót thay vì lướt tin tức đã làm tâm trạng cô nhẹ nhõm ngay cả trước khi pha trà.",
  },
  {
    genre: "nature",
    emoji: "🌱",
    titleEn: "Barefoot Steps on Cool Garden Grass",
    titleVi: "Đi chân trần trên thảm cỏ vườn mát lạnh",
    speakers: ["Hieu", "Mia"],
    introEn:
      "Right after the garden sprinklers clicked off, Hieu and Mia kicked off their sandals and stepped onto the springy damp lawn. The cool tickle of clover under their soles instantly washed away the stiffness of sitting indoors all day.",
    introVi:
      "Ngay khi vòi tưới cỏ trong vườn vừa tắt, Hiếu và Mia tháo dép bước lên thảm cỏ ẩm êm ái. Cảm giác mát rượi của cỏ non dưới lòng bàn chân lập tức xua tan sự mệt mỏi sau cả ngày ngồi trong nhà.",
    outroEn:
      "Sometimes reconnecting with the earth is as simple as letting your shoes sit by the door for ten minutes.",
    outroVi:
      "Đôi khi kết nối lại với thiên nhiên chỉ đơn giản là bỏ đôi giày ngoài cửa và bước chân trần mười phút.",
  },
  {
    genre: "nature",
    emoji: "🍵",
    titleEn: "Oolong Steam in the Mountain Fog",
    titleVi: "Chén trà nóng bốc khói giữa núi rừng mù sương",
    speakers: ["Thu", "Daniel"],
    introEn:
      "White fog rolled right onto the wooden veranda of the hillside teahouse, turning distant ridges into pale ink brushstrokes. Wrapping both hands around warm ceramic cups, Thu and Daniel watched tea steam curl up to meet the clouds.",
    introVi:
      "Sương trắng trôi thẳng vào hiên gỗ của quán trà lưng đồi, biến những dãy núi xa thành nét vẽ thủy mặc mờ ảo. Ôm trọn tách gốm ấm nóng trong lòng bàn tay, Thu và Daniel ngắm khói trà bay lên hòa cùng mây núi.",
    outroEn:
      "Every slow sip tasted like quiet pine air and unhurried mountain time.",
    outroVi:
      "Từng ngụm trà chậm rãi như mang trọn hương thông mát lành và nhịp sống thư thái của miền sơn cước.",
  },
  {
    genre: "nature",
    emoji: "🌈",
    titleEn: "Double Rainbow Over the Wet Rooftops",
    titleVi: "Cầu vồng đôi rực rỡ sau cơn giông chiều",
    speakers: ["Son", "Clara"],
    introEn:
      "Just when everyone thought the stormy afternoon was ruined, sunlight broke under the retreating dark clouds and painted a vivid double rainbow across the horizon. Neighbors stepped onto balconies alongside Son and Clara, pointing upward like excited kids.",
    introVi:
      "Đúng lúc ai cũng nghĩ buổi chiều giông bão coi như hỏng bét, ánh nắng xuyên qua rìa mây đen vẽ nên chiếc cầu vồng đôi rực rỡ khắp chân trời. Hàng xóm cùng Sơn và Clara đồng loạt bước ra ban công chỉ trỏ hào hứng như trẻ con.",
    outroEn:
      "Even though the bright arc faded in ten minutes, the whole neighborhood stayed smiling well into dusk.",
    outroVi:
      "Dù vòng cung rực rỡ mờ dần chỉ sau mười phút, nụ cười của cả khu phố vẫn còn đọng mãi tới tối.",
  },
  {
    genre: "nature",
    emoji: "🦋",
    titleEn: "Painted Wings in the Botanical Conservatory",
    titleVi: "Cánh bướm rập rờn trong khu vườn thực vật",
    speakers: ["Khai", "Grace"],
    introEn:
      "Inside the sunlit glasshouse, blue morpho and swallowtail butterflies fluttered fearlessly among orchids and hibiscus blooms. Khai froze with a delighted whisper when a bright orange butterfly paused for five seconds right on Grace's straw hat.",
    introVi:
      "Bên trong nhà kính ngập nắng, những cánh bướm xanh và bướm phượng bay lượn dạn dĩ giữa vườn lan và hoa dâm bụt. Khải khẽ nín thở thì thầm thích thú khi một chú bướm cam rực đậu gọn năm giây ngay trên vành mũ cói của Grace.",
    outroEn:
      "Walking softly among delicate wings reminded them how gentle the world feels when you slow your footsteps.",
    outroVi:
      "Bước nhẹ giữa những đôi cánh mong manh nhắc cả hai rằng thế giới quanh ta dịu dàng biết bao khi ta bước chậm lại.",
  },
  {
    genre: "nature",
    emoji: "🔥",
    titleEn: "Crackling Cedar Campfire Under Tall Trees",
    titleVi: "Tiếng lửa trại tí tách dưới tán cây cao",
    speakers: ["My", "Jack"],
    introEn:
      "Sparks danced upward into the cool forest air as dry cedar logs popped softly inside the stone fire ring. My and Jack toasted marshmallows on carved sticks, swapping quiet childhood stories while owls called in the distance.",
    introVi:
      "Tàn lửa nhỏ nhảy múa bay lên giữa không khí rừng đêm se lạnh khi mấy khúc gỗ tuyết tùng khô nổ tí tách trong vòng đá. My và Jack nướng kẹo dẻo trên que gỗ vót tay, kể cho nhau nghe chuyện tuổi thơ giữa tiếng cú gọi xa xa.",
    outroEn:
      "When the embers finally glowed down to soft amber, both felt warmly recharged for the week ahead.",
    outroVi:
      "Khi đống than hồng dịu xuống thành sắc hổ phách ấm áp, cả hai đều thấy mình như được sạc đầy năng lượng cho tuần mới.",
  },
  {
    genre: "nature",
    emoji: "🪷",
    titleEn: "Koi Fish Gliding Beneath Lotus Leaves",
    titleVi: "Ngắm đàn cá koi lượn dưới tán lá sen",
    speakers: ["Trung", "Ella"],
    introEn:
      "Wide green lotus pads swayed over the shaded temple pond while bright orange and white koi drifted calmly underneath. Trung and Ella sat on the stone steps watching beads of rain roll like mercury across the velvety leaves.",
    introVi:
      "Những tán lá sen xanh rộng khẽ đung đưa trên mặt hồ râm mát trong khi đàn cá koi cam trắng bơi lội khoan thai bên dưới. Trung và Ella ngồi trên bậc đá ngắm giọt nước mưa lăn tròn như hạt ngọc trên mặt lá mịn.",
    outroEn:
      "Half an hour slipped by effortlessly, leaving their breathing as smooth and unhurried as the pond.",
    outroVi:
      "Nửa tiếng trôi qua thật êm ái, để lại nhịp thở của cả hai dịu dàng và thong dong chẳng khác nào mặt hồ.",
  },
  {
    genre: "nature",
    emoji: "🚶",
    titleEn: "Evening Stroll Along Cedar Shade Lane",
    titleVi: "Tản bộ chậm rãi trên con đường rợp bóng cây",
    speakers: ["An", "Lily"],
    introEn:
      "As streetlamps flickered awake along the tree-lined lane, cool air spilled out from the leafy canopy above. Walking without a destination, An and Lily listened to cicadas winding down for the night and traded small gratitudes from their week.",
    introVi:
      "Khi đèn đường bật sáng dọc con phố rợp bóng cây, làn gió mát lành từ tán lá cao tỏa xuống thật dễ chịu. Tản bộ không cần đích đến, An và Lily nghe tiếng ve dịu dần cuối ngày và chia sẻ những điều nhỏ bé đáng biết ơn trong tuần.",
    outroEn:
      "By the time they circled back to the corner, the simple evening walk had become their favorite healing ritual.",
    outroVi:
      "Lúc đi vòng trở về góc phố, chuyến tản bộ giản dị mỗi chiều đã trở thành nghi thức chữa lành cả hai yêu thích nhất.",
  },
];

export const BATCH5_BRIDGES: Record<"culture" | "nature", StoryBridge[]> = {
  culture: [
    {
      en: "Right as the lights dimmed and the crowd quieted down,",
      vi: "Đúng lúc ánh đèn dịu xuống và đám đông im ắng lại,",
    },
    {
      en: "Between songs, someone leaned over with a big grin and remarked:",
      vi: "Giữa hai bài hát, có người ghé sang cười tươi rồi nhận xét:",
    },
    {
      en: "Honestly, that scene stayed in my head all week—just think about it:",
      vi: "Thật sự cảnh đó cứ đọng mãi trong đầu mình cả tuần — nghĩ mà xem:",
    },
    {
      en: "While flipping through the notes from the showcase, one thought popped up:",
      vi: "Lúc xem lại ghi chú từ buổi biểu diễn, một ý nghĩ chợt nảy ra:",
    },
    {
      en: "You could feel the whole room lean in the second they started:",
      vi: "Cả khán phòng như cùng hướng về phía trước ngay giây phút họ bắt đầu:",
    },
    {
      en: "Wait until you hear the funny twist that happened backstage:",
      vi: "Đợi nghe cú bẻ lái hài hước xảy ra sau cánh gà này:",
    },
    {
      en: "Everyone had a different take on the ending, especially when we realized:",
      vi: "Ai cũng có cách hiểu riêng về cái kết, nhất là khi tụi mình nhận ra:",
    },
    {
      en: "That melody totally sparked a new creative idea for me:",
      vi: "Giai điệu đó thực sự khơi dậy một ý tưởng sáng tạo mới trong mình:",
    },
    {
      en: "Even the artist laughed during the Q&A and shared something honest:",
      vi: "Ngay cả nghệ sĩ cũng bật cười trong phần giao lưu rồi chia sẻ thật lòng:",
    },
    {
      en: "Before the encore even began, I turned around and whispered:",
      vi: "Ngay cả trước khi tiết mục hát thêm bắt đầu, mình quay sang thì thầm:",
    },
    {
      en: "Looking closely at the brushstrokes reminded me of a cool detail:",
      vi: "Ngắm thật kỹ từng nét cọ làm mình nhớ ra một chi tiết thú vị:",
    },
    {
      en: "Every creative hobby teaches you patience, and here is proof:",
      vi: "Thú vui sáng tạo nào cũng rèn cho mình sự kiên nhẫn, bằng chứng là:",
    },
    {
      en: "Midway through the rehearsal, we paused to catch our breath and said:",
      vi: "Giữa buổi tập duyệt, cả nhóm dừng lại lấy hơi rồi bảo nhau:",
    },
    {
      en: "That one chapter sparked a twenty-minute debate because:",
      vi: "Chỉ một chương sách đó thôi đã mở ra cuộc tranh luận hai mươi phút vì:",
    },
    {
      en: "Right when I thought my sketch was ruined, something clicked:",
      vi: "Đúng lúc mình tưởng bức vẽ hỏng mất rồi thì có điều gì đó chợt sáng ra:",
    },
    {
      en: "The vinyl crackled softly in the background while we talked it over:",
      vi: "Tiếng đĩa than lạo xạo dịu nhẹ làm nền trong lúc tụi mình bàn chuyện:",
    },
    {
      en: "Standing under the glowing lanterns, it felt natural to say:",
      vi: "Đứng dưới ánh đèn lồng lung linh, tự nhiên lại muốn nói rằng:",
    },
    {
      en: "If you ask me what made the whole night unforgettable,",
      vi: "Nếu hỏi điều gì khiến cả buổi tối hôm ấy khó quên nhất,",
    },
    {
      en: "During the intermission, we grabbed cold drinks and joked:",
      vi: "Giờ giải lao, tụi mình mua nước mát rồi nói đùa với nhau:",
    },
    {
      en: "Sometimes an imperfect first draft turns out better than expected:",
      vi: "Đôi khi bản nháp đầu tiên chưa hoàn hảo lại hay hơn mong đợi:",
    },
    {
      en: "Listening back to the recording gave me goosebumps—seriously,",
      vi: "Nghe lại bản thu mà nổi cả da gà — nói thật luôn,",
    },
    {
      en: "That tiny detail in the second act almost slipped past me, yet:",
      vi: "Chi tiết nhỏ ở hồi hai suýt nữa thì mình bỏ lỡ, vậy mà:",
    },
    {
      en: "On the walk out of the gallery, we kept talking about one thing:",
      vi: "Trên đường rời phòng triển lãm, tụi mình cứ bàn mãi về một điều:",
    },
    {
      en: "Before packing up the instruments for the night, let us remember:",
      vi: "Trước khi cất nhạc cụ kết thúc buổi tối, hãy nhớ một điều:",
    },
  ],
  nature: [
    {
      en: "As a cool breeze swept gently through the trees,",
      vi: "Khi làn gió mát khẽ lùa qua những tán cây,",
    },
    {
      en: "Taking one slow, deep breath outdoors changed my whole mood:",
      vi: "Chỉ cần hít một hơi thật chậm và sâu ngoài trời đã đổi hẳn tâm trạng mình:",
    },
    {
      en: "Just then, sunlight broke through the clouds and I thought:",
      vi: "Đúng lúc ấy, ánh nắng xuyên qua mây khiến mình chợt nghĩ:",
    },
    {
      en: "Listening to the soft rhythm of the rain made me realize:",
      vi: "Lắng nghe nhịp mưa rơi êm dịu làm mình chợt nhận ra:",
    },
    {
      en: "While watching the ripples drift across the water,",
      vi: "Trong lúc ngắm những gợn sóng lăn tăn trôi trên mặt nước,",
    },
    {
      en: "Being away from noisy screens for an hour reminded me:",
      vi: "Rời xa màn hình ồn ào một tiếng đồng hồ nhắc mình nhớ rằng:",
    },
    {
      en: "Out here on the quiet path, everything suddenly feels clear:",
      vi: "Giữa lối mòn yên tĩnh này, mọi thứ bỗng trở nên thật sáng tỏ:",
    },
    {
      en: "Right as the sky turned golden along the horizon,",
      vi: "Đúng lúc chân trời nhuộm một màu vàng rực rỡ,",
    },
    {
      en: "Even the smallest green leaf seems to carry a quiet lesson:",
      vi: "Ngay cả chiếc lá xanh bé nhỏ nhất dường như cũng gửi gắm lời nhắn dịu dàng:",
    },
    {
      en: "Sitting still on the wooden porch, I smiled and noticed:",
      vi: "Ngồi yên trên hiên gỗ, mình khẽ mỉm cười khi để ý thấy:",
    },
    {
      en: "Between sips of warm tea in the morning mist,",
      vi: "Giữa những ngụm trà ấm trong làn sương sớm,",
    },
    {
      en: "Nature never rushes, yet somehow everything arrives right on time:",
      vi: "Thiên nhiên chẳng bao giờ vội vã, thế mà mọi thứ vẫn đến thật đúng lúc:",
    },
    {
      en: "When the evening crickets started singing from the grass,",
      vi: "Khi tiếng dế chiều bắt đầu râm ran từ bãi cỏ,",
    },
    {
      en: "Looking up at the wide open sky helped me put things in perspective:",
      vi: "Ngước nhìn bầu trời rộng mở giúp mình nhìn mọi chuyện nhẹ nhàng hơn:",
    },
    {
      en: "After the storm passed and left the air crisp and clean,",
      vi: "Sau khi cơn mưa đi qua để lại bầu không khí trong lành mát rượi,",
    },
    {
      en: "A peaceful afternoon like this always brings a gentle thought to mind:",
      vi: "Một buổi chiều bình yên thế này luôn gợi lên trong lòng một suy nghĩ dịu êm:",
    },
    {
      en: "Watching the clouds drift by with nowhere to hurry,",
      vi: "Ngắm mây lững lờ trôi mà chẳng cần đi đâu vội,",
    },
    {
      en: "That tiny moment in the garden felt oddly healing—honestly,",
      vi: "Khoảnh khắc nhỏ xíu trong vườn ấy lại thấy chữa lành lạ thường — thật sự luôn,",
    },
    {
      en: "Along the shaded trail, the scent of pine and wet earth reminded us:",
      vi: "Dọc con đường rợp bóng cây, mùi thông và đất ẩm nhắc tụi mình nhớ:",
    },
    {
      en: "When the stars began appearing one by one overhead,",
      vi: "Khi từng ngôi sao bắt đầu lấp ló hiện lên trên đỉnh đầu,",
    },
    {
      en: "Slowing down my footsteps let me notice something wonderful:",
      vi: "Bước chậm lại giúp mình nhận ra một điều thật tuyệt vời:",
    },
    {
      en: "Under the soft shade of the leaves, we shared a quiet truth:",
      vi: "Dưới bóng lá râm mát, tụi mình cùng nhau chia sẻ một điều giản dị:",
    },
    {
      en: "Before the last light faded behind the river hills,",
      vi: "Trước khi tia nắng cuối cùng khuất sau rặng đồi ven sông,",
    },
    {
      en: "Carrying a bit of this calm back into tomorrow, remember:",
      vi: "Mang theo chút bình yên này vào ngày mai, hãy nhớ rằng:",
    },
  ],
};
