import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH2_STORIES: RawStoryEntry[] = [
  // =========================================================================
  // ROAD FEATURES / STREET ELEMENTS (22 stories)
  // =========================================================================
  {
    topic: "Road features / street elements",
    emoji: "🚦",
    titleEn: "First Solo Drive Through the Five-Way Intersection",
    titleVi: "Lần Đầu Tự Lái Xe Qua Ngã Năm Đông Đúc",
    speakers: ["Minh", "Coach Dan"],
    introEn:
      "With his brand-new driver's license tucked in the glovebox, Minh gripped the wheel as five busy lanes converged ahead. Overhead, two sets of traffic lights and glowing left-turn arrows demanded his sharpest focus.",
    introVi:
      "Cất tấm bằng lái mới tinh trong hộc xe, Minh nắm chặt vô lăng khi năm làn đường đông đúc giao nhau ngay phía trước. Phía trên cao, hai cụm đèn giao thông cùng mũi tên rẽ trái sáng rực đòi hỏi anh tập trung cao độ.",
    outroEn:
      "Clearing the intersection smoothly on the first green arrow made Minh feel like a real city driver at last.",
    outroVi:
      "Vượt qua ngã năm mượt mà ngay nhịp đèn mũi tên xanh đầu tiên khiến Minh thấy mình thực sự đã trở thành tài xế phố thị.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🔄",
    titleEn: "Surviving the Giant City Roundabout",
    titleVi: "Vượt Qua Vòng Xuyến Khổng Lồ Giữa Thành Phố",
    speakers: ["Linh", "Claire"],
    introEn:
      "Three concentric rings of scooters and delivery trucks swirled around the monument like a mechanical river. Sitting in the passenger seat, Claire read every painted lane arrow aloud so Linh could pick the third exit cleanly.",
    introVi:
      "Ba vòng xe máy và xe tải giao hàng nối đuôi nhau xoay quanh tượng đài như một dòng sông cơ khí. Ngồi ghế phụ, Claire đọc to từng mũi tên sơn dưới mặt đường để Linh tách ra đúng lối rẽ thứ ba một cách gọn gàng.",
    outroEn:
      "Once they merged onto the quiet tree-lined boulevard, both friends burst out laughing with relief.",
    outroVi:
      "Khi xe nhập êm vào đại lộ rợp bóng cây yên tĩnh, cả hai cô bạn bật cười thở phào nhẹ nhõm.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🚶",
    titleEn: "The Crosswalk Countdown Sprint",
    titleVi: "Cú Chạy Nước Rút Qua Vạch Kẻ Đường Khi Đèn Đếm Ngược",
    speakers: ["Khoa", "Hannah"],
    introEn:
      "Carrying two heavy canvas bags of weekend groceries, Khoa and Hannah reached the curb right as the pedestrian signal began flashing twelve seconds. They glanced both ways down the wide avenue before trotting briskly across the crisp white zebra stripes.",
    introVi:
      "Xách hai túi vải nặng trĩu đồ đi chợ cuối tuần, Khoa và Hannah vừa tới mép vỉa hè đúng lúc đèn người đi bộ nhấp nháy còn mười hai giây. Cả hai ngoái nhìn hai chiều đại lộ rộng rồi bước nhanh qua những vạch sơn trắng sắc nét.",
    outroEn:
      "Stepping onto the opposite sidewalk with three seconds to spare felt like winning a neighborhood relay race.",
    outroVi:
      "Bước lên vỉa hè bên kia khi còn dư đúng ba giây khiến cả hai có cảm giác như vừa thắng một chặng chạy tiếp sức của khu phố.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🚧",
    titleEn: "A Surprise Detour Down the Narrow Alley",
    titleVi: "Lối Rẽ Bất Ngờ Vào Con Hẻm Nhỏ Xinh",
    speakers: ["Tuan", "Sophie"],
    introEn:
      "Bright orange cones and a flashing detour sign blocked the main street right before lunch, nudging Tuan into a tiled back alley he had never noticed before. Potted bougainvillea brushed the brick walls as they followed the winding shortcut past tiny noodle stalls.",
    introVi:
      "Những cọc tiêu màu cam chói và biển chỉ hướng vòng chặn ngang trục đường chính ngay trước giờ trưa, buộc Tuấn rẽ vào một con hẻm lát gạch anh chưa từng để ý. Hoa giấy trồng chậu khẽ chạm tường gạch khi cả hai men theo lối tắt quanh co ngang qua vài quán mì nhỏ.",
    outroEn:
      "They arrived five minutes early and immediately saved the hidden alley as their new favorite route.",
    outroVi:
      "Họ đến sớm hẳn năm phút và lập tức lưu ngay con hẻm bí mật ấy làm tuyến đường yêu thích mới.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🛣️",
    titleEn: "Sunrise Merge onto the Coastal Highway",
    titleVi: "Nhập Làn Cao Tốc Ven Biển Lúc Bình Minh",
    speakers: ["David", "Mai"],
    introEn:
      "Golden morning mist drifted across the asphalt as David accelerated smoothly up the entry ramp onto the coastal highway. Mai checked the green overhead mileage signs while crisp dashed white lines guided them past the harbor cliffs.",
    introVi:
      "Sương sớm ánh vàng bảng lảng trên mặt nhựa đường khi David tăng tốc mượt mà dọc nhánh dẫn nhập vào tuyến cao tốc ven biển. Mai dõi theo tấm biển chỉ dẫn cự ly màu xanh trên cao trong khi vạch kẻ đứt đoạn dẫn xe lướt qua những vách đá bên vịnh.",
    outroEn:
      "With the open highway stretching straight toward the sea, the whole weekend trip felt off to a flawless start.",
    outroVi:
      "Với con đường cao tốc thoáng đãng trải dài thẳng ra biển, chuyến du lịch cuối tuần dường như đã có màn khởi đầu không thể hoàn hảo hơn.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🚲",
    titleEn: "Defending the Morning Bike Lane",
    titleVi: "Giữ Nhịp Đạp Xe Trên Làn Đường Riêng Buổi Sáng",
    speakers: ["Nam", "Rachel"],
    introEn:
      "Fresh emerald paint marked the protected bike lane running all the way from the park to the business district. Nam rang his brass bell politely whenever a distracted pedestrian drifted over the curb, while Rachel kept a steady pace behind him.",
    introVi:
      "Lớp sơn xanh lục mới tinh đánh dấu làn xe đạp riêng kéo dài suốt từ công viên đến khu văn phòng. Nam bấm chuông đồng lịch sự mỗi khi có người đi bộ lơ đễnh bước quá mép vỉa hè, còn Rachel giữ nhịp đạp đều đặn ngay phía sau.",
    outroEn:
      "Locking their bicycles outside the café without sitting in a single traffic jam made the early alarm totally worth it.",
    outroVi:
      "Khóa xe đạp trước quán cà phê mà chẳng phải nhích từng mét trong dòng kẹt xe khiến việc dậy sớm hoàn toàn xứng đáng.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🪧",
    titleEn: "Lost Between Two Almost Identical Street Signs",
    titleVi: "Lạc Lối Giữa Hai Tấm Biển Tên Đường Na Ná Nhau",
    speakers: ["Vy", "Ethan"],
    introEn:
      "Vy swore the bakery was on Cedar Lane, yet the weathered blue street sign above her head clearly read Cedar Avenue. Standing at the corner with a cooling cup of tea, Ethan zoomed in on the neighborhood map and spotted the twin street two blocks south.",
    introVi:
      "Vy chắc mẩm tiệm bánh nằm trên ngõ Cedar, vậy mà tấm biển tên đường màu xanh phai nắng trên đầu cô lại ghi rõ đại lộ Cedar. Đứng nơi góc phố với ly trà đã hơi nguội, Ethan phóng to bản đồ khu vực và phát hiện con đường song sinh nằm cách đó hai dãy nhà về phía nam.",
    outroEn:
      "Ten minutes later, warm croissants in hand, they promised never to skim past a street suffix again.",
    outroVi:
      "Mười phút sau, tay cầm bánh sừng bò nóng hổi, cả hai tự nhủ sẽ không bao giờ đọc lướt phần tên loại đường thêm lần nào nữa.",
  },
  {
    topic: "Road features / street elements",
    emoji: "⚠️",
    titleEn: "The Unmarked Speed Bump Challenge",
    titleVi: "Thử Thách Gờ Giảm Tốc Cùng Chiếc Bánh Sinh Nhật",
    speakers: ["Quang", "Thao"],
    introEn:
      "Balancing a tall strawberry cake on her lap, Thao acted as official road spotter through the quiet residential district. Every hundred meters, yellow-and-black speed bumps rose across the pavement like tiny mountain ridges waiting to test Quang's gentle braking.",
    introVi:
      "Ôm giữ chiếc bánh kem dâu cao tầng trên đùi, Thảo nhận vai trò hoa tiêu chính thức suốt khu dân cư yên tĩnh. Cứ cách một trăm mét, những gờ giảm tốc sơn vàng đen lại nhô lên ngang mặt đường như dãy đồi nhỏ thử thách kỹ thuật phanh êm của Quang.",
    outroEn:
      "When they lifted the cake box lid at the party, every single frosted berry sat perfectly intact.",
    outroVi:
      "Khi mở nắp hộp bánh tại bữa tiệc, từng quả dâu tây phủ kem vẫn nằm nguyên vẹn không hề xô lệch.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🌉",
    titleEn: "Crossing the Wind-Swept Pedestrian Overpass",
    titleVi: "Băng Qua Cầu Vượt Bộ Hành Đầy Gió Chiều",
    speakers: ["An"],
    introEn:
      "Instead of waiting through three noisy light cycles along the eight-lane ring road, An climbed the steel steps of the pedestrian overpass. Halfway across the high walkway, ribbons of white headlights and red taillights flowed underneath like glowing paint.",
    introVi:
      "Thay vì chờ qua ba nhịp đèn ồn ào dọc tuyến đường vành đai tám làn xe, An bước lên bậc thang thép của cầu vượt bộ hành. Đứng giữa lối đi trên cao, những dải đèn pha trắng và đèn hậu đỏ nối nhau trôi phía dưới như vệt màu phát sáng.",
    outroEn:
      "That five-minute bridge walk quickly became An's favorite way to unwind after a long day at work.",
    outroVi:
      "Năm phút tản bộ trên cây cầu vượt ấy nhanh chóng trở thành cách thư giãn yêu thích nhất của An sau ngày dài làm việc.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🌳",
    titleEn: "Navigating the Tree-Root Sidewalk After Rain",
    titleVi: "Dò Bước Trên Vỉa Hè Gồ Ghề Rễ Cây Sau Cơn Mưa",
    speakers: ["Lucas", "Nhi"],
    introEn:
      "Centuries-old banyan roots had nudged the concrete sidewalk slabs into gentle waves all along the old quarter. Lucas held an umbrella steady while Nhi hopped playfully around shiny puddles pooling near the stone gutter.",
    introVi:
      "Những bộ rễ đa lâu năm đã đẩy các tấm lát vỉa hè nhấp nhô như gợn sóng suốt dọc khu phố cổ. Lucas giữ vững chiếc ô trong khi Nhi khẽ nhón chân nhảy qua các vũng nước lóng lánh đọng sát rãnh thoát nước bằng đá.",
    outroEn:
      "By the time they reached the dry bookstore awning, both pairs of sneakers had somehow stayed spotless.",
    outroVi:
      "Khi cả hai kịp bước tới mái hiên khô ráo của hiệu sách, chẳng hiểu sao hai đôi giày thể thao vẫn sạch bong không dính một vệt bùn.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🅿️",
    titleEn: "Parallel Parking Tight Against the Curb",
    titleVi: "Bài Thi Ghép Xe Song Song Sát Mép Vỉa Hè",
    speakers: ["Huy", "Grace"],
    introEn:
      "A single open parking space sat between two gleaming sedans along a sloped street near the market. Watching the side mirror closely, Huy lined up his rear bumper with the painted curb box while Grace gave calm hand signals from the pavement.",
    introVi:
      "Chỉ còn duy nhất một chỗ đỗ trống nằm lọt giữa hai chiếc xe bóng loáng trên con phố hơi dốc gần chợ. Quan sát kỹ gương chiếu hậu bên phụ, Huy căn đuôi xe vào đúng ô kẻ sơn sát mép vỉa hè trong khi Grace đứng trên lề ra hiệu bình tĩnh.",
    outroEn:
      "Tucking the tires ten centimeters from the stone curb on the very first try earned Huy a proud round of applause.",
    outroVi:
      "Đưa bánh xe áp gọn cách mép vỉa hè đúng mười phân ngay lần đầu tiên giúp Huy nhận trọn tràng pháo tay đầy tự hào.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🚥",
    titleEn: "Catching Every Green Wave Down Main Street",
    titleVi: "Lướt Trọn Chuỗi Đèn Xanh Dọc Phố Chính",
    speakers: ["Ben", "Trang"],
    introEn:
      "Early Sunday streets stretched wide and peaceful as Ben cruised steadily along Main Street at forty kilometers an hour. One intersection after another shifted from red to green right before their hood, as if the city's signal controller were cheering them on.",
    introVi:
      "Đường phố sáng Chủ nhật thênh thang yên ả khi Ben cho xe lăn bánh đều đặn dọc phố chính ở tốc độ bốn mươi cây số một giờ. Hết ngã tư này đến ngã tư khác chuyển từ đỏ sang xanh ngay trước mũi xe, cứ như hệ thống đèn tín hiệu cả thành phố đang cổ vũ họ.",
    outroEn:
      "Making it through seven straight junctions without touching the brake felt like pure urban magic.",
    outroVi:
      "Đi xuyên bảy ngã tư liên tiếp mà không phải chạm chân phanh một lần nào thực sự giống như phép màu giữa lòng đô thị.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🚇",
    titleEn: "Driving Through the Echoing River Tunnel",
    titleVi: "Xuyên Qua Hầm Vượt Sông Rực Ánh Đèn",
    speakers: ["Owen", "Huong"],
    introEn:
      "Sunlight vanished abruptly as their hatchback dipped down the concrete approach ramp into the under-river tunnel. Rows of crisp amber lamps and reflective lane studs guided traffic cleanly through the cool tiled tube.",
    introVi:
      "Ánh nắng đột ngột lùi lại phía sau khi chiếc xe đổ dốc qua đoạn đường dẫn bê tông để tiến vào hầm vượt sông. Những hàng đèn vàng sắc nét cùng đinh phản quang phân làn dẫn dòng xe lướt êm qua ống hầm lát gạch mát lạnh.",
    outroEn:
      "Emerging onto the sunlit east-bank boulevard two minutes later saved them an entire half-hour bridge detour.",
    outroVi:
      "Vượt ra đại lộ đầy nắng bên bờ đông chỉ sau hai phút giúp họ tiết kiệm hẳn nửa tiếng đi vòng qua cầu.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🛑",
    titleEn: "The Four-Way Stop Sign Politeness Standoff",
    titleVi: "Màn Nhường Đường Siêu Lịch Sự Ở Ngã Tư Biển Dừng",
    speakers: ["Sam", "Phuong"],
    introEn:
      "Four cautious cars rolled to a dead halt at the neighborhood four-way stop sign on the exact same heartbeat. Through the windshield, Sam and Phuong watched three smiling drivers wave each other forward in synchronized hesitation.",
    introVi:
      "Bốn chiếc xe cẩn trọng cùng dừng bánh hoàn toàn tại ngã tư có biển dừng bốn chiều ngay cùng một nhịp. Qua kính chắn gió, Sam và Phương nhìn ba tài xế vui vẻ đồng loạt vẫy tay nhường nhau đi trước trong sự ngập ngừng ăn khớp đến buồn cười.",
    outroEn:
      "Finally Sam gave a friendly nod, eased across the white stop line, and broke the gentlest traffic jam in town.",
    outroVi:
      "Cuối cùng Sam gật đầu chào thân thiện, nhẹ nhàng lăn bánh qua vạch dừng trắng và hóa giải vụ tắc đường dễ thương nhất khu phố.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🏘️",
    titleEn: "First Two-Wheel Ride in the Quiet Cul-de-Sac",
    titleVi: "Vòng Xe Đạp Hai Bánh Đầu Tiên Trong Con Ngõ Cụt Yên Bình",
    speakers: ["Duc", "Leo"],
    introEn:
      "With no through-traffic to worry about, the wide circular cul-de-sac at the end of Maple Street made an ideal practice loop. Duc trotted beside the saddle while Leo wobbled past garden fences and chalk-drawn lane lines.",
    introVi:
      "Không có xe cộ qua lại ồn ào, khoảng sân tròn cuối con ngõ cụt đường Maple trở thành vòng tập lái lý tưởng. Đức chạy bộ sát bên yên xe trong khi Leo chao đảo lướt qua những hàng rào vườn và vạch kẻ bằng phấn trắng.",
    outroEn:
      "When Leo completed a whole circle around the lamppost all by himself, half the neighbors clapped from their porches.",
    outroVi:
      "Khi Leo tự mình đạp trọn một vòng quanh cột đèn đường, nửa dãy hàng xóm đã vỗ tay chúc mừng ngay từ hiên nhà.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🚌",
    titleEn: "Waiting on the Leafy Center Median Island",
    titleVi: "Chờ Qua Đường Trên Đảo Phân Cách Rợp Bóng Cây",
    speakers: ["Maya", "Kien"],
    introEn:
      "Halfway across the roaring six-lane avenue, the pedestrian signal ran out right as Maya and Kien reached the raised center median. Surrounded by trimmed hibiscus hedges, they caught their breath while express buses glided smoothly into the curbside stop.",
    introVi:
      "Đi được nửa đại lộ sáu làn xe gầm vang, đèn cho người đi bộ vừa hết giờ đúng lúc Maya và Kiên bước lên dải phân cách nổi ở giữa. Đứng cạnh hàng dâm bụt cắt tỉa gọn gàng, cả hai thở đều trong khi những chuyến xe buýt nhanh lướt êm vào trạm dừng sát lề.",
    outroEn:
      "When the second half of the crosswalk chimed green, they reached the bus shelter with plenty of time to spare.",
    outroVi:
      "Khi nửa vạch sang đường còn lại phát tín hiệu xanh, cả hai bước tới nhà chờ xe buýt vẫn còn dư dả thời gian.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🛞",
    titleEn: "Dodging the Famous Corner Pothole",
    titleVi: "Lách Khéo Ổ Gà Trứ Danh Nơi Góc Chợ",
    speakers: ["Kevin", "My"],
    introEn:
      "Every local commuter knew the deep rain-filled pothole hiding right past the turn onto Market Street. Kevin nudged the steering wheel gently inside his lane to miss the splash, only to spot a bright yellow road crew rolling in fresh hot asphalt.",
    introVi:
      "Người đi làm nào trong khu cũng thuộc lòng cái ổ gà sâu chứa đầy nước mưa ẩn ngay sau khúc cua vào phố Chợ. Kevin khẽ đánh lái gọn trong làn để tránh bắn nước, bất ngờ nhìn thấy đội thi công áo vàng rực đang rải nhựa nóng mới tinh.",
    outroEn:
      "Driving home over that smooth black patch the next evening felt like an unexpected gift to the whole neighborhood.",
    outroVi:
      "Lái xe về nhà trên mảng đường đen mịn màng vào tối hôm sau mang lại cảm giác như một món quà bất ngờ dành cho cả khu phố.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🎟️",
    titleEn: "Last-Second Lane Switch Before the Toll Booth",
    titleVi: "Chuyển Làn Kịp Lúc Trước Trạm Thu Phí Cao Tốc",
    speakers: ["Daniel", "Lan"],
    introEn:
      "Two hundred meters ahead of the highway toll plaza, overhead gantries split traffic between automatic pass gates and cash booths. Lan spotted the blue windshield-tag icon just in time for Daniel to signal smoothly and glide into the open green lane.",
    introVi:
      "Cách trạm thu phí cao tốc hai trăm mét, giàn biển báo trên cao chia dòng xe thành làn thu phí tự động và làn trả tiền mặt. Lan nhìn thấy biểu tượng thẻ dán kính màu xanh vừa kịp lúc để Daniel bật xi nhan mượt mà nhập sang làn xanh thông thoáng.",
    outroEn:
      "The barrier arm lifted with a crisp beep, keeping their road trip moving without a second of delay.",
    outroVi:
      "Thanh chắn bật mở kèm tiếng bíp gọn ghẽ, giữ cho chuyến đi chơi của họ tiếp diễn mà không mất thêm một giây chờ đợi.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🚸",
    titleEn: "Morning Drop-Off in the School Crossing Zone",
    titleVi: "Giờ Đưa Con Đi Học Qua Khu Vực Cổng Trường",
    speakers: ["Elena", "Tuan"],
    introEn:
      "Flashing amber beacons warned every car to drop to twenty kilometers an hour as morning backpacks filled the sidewalk outside Oakridge Primary. At the painted school crosswalk, a cheerful crossing guard raised her reflective stop paddle while parents waved from the curb.",
    introVi:
      "Đèn vàng nhấp nháy nhắc mọi chiếc xe giảm xuống hai mươi cây số một giờ khi những chiếc ba lô học sinh phủ kín vỉa hè trước cổng trường tiểu học. Tại vạch qua đường trước trường, bác bảo vệ vui tính giơ cao biển dừng phản quang trong lúc phụ huynh vẫy chào bên lề.",
    outroEn:
      "Everyone moved patiently along the drop-off lane, making the busiest fifteen minutes of the morning feel calm and safe.",
    outroVi:
      "Ai nấy đều di chuyển kiên nhẫn dọc làn trả học sinh, biến mười lăm phút đông đúc nhất buổi sáng trở nên trật tự và an toàn.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🏙️",
    titleEn: "Evening Stroll Down the Newly Paved Boulevard",
    titleVi: "Dạo Bộ Buổi Tối Dọc Đại Lộ Mới Lát Đá",
    speakers: ["Chloe", "Hao"],
    introEn:
      "After months of construction fences, the downtown boulevard finally reopened with wide granite sidewalks, raised curbs, and tactile guide strips for visually impaired walkers. Chloe and Hao strolled beneath warm arched streetlamps as breezes swept off the river.",
    introVi:
      "Sau nhiều tháng quây rào thi công, đại lộ trung tâm cuối cùng cũng mở cửa trở lại với vỉa hè lát đá hoa cương rộng rãi, bó vỉa cao gọn và dải dẫn đường nổi cho người khiếm thị. Chloe và Hào thong thả tản bộ dưới những cột đèn vòm ấm áp khi gió sông thổi mát rượi.",
    outroEn:
      "Even familiar corner shops looked brighter framed by clean street furniture and newly planted shade trees.",
    outroVi:
      "Ngay cả những tiệm nhỏ quen thuộc nơi góc phố cũng trông tươi sáng hơn hẳn giữa hàng cây bóng mát và hạ tầng đường phố mới tinh.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🧭",
    titleEn: "Catching the Highway Exit Ramp in Evening Drizzle",
    titleVi: "Bắt Đúng Lối Ra Cao Tốc Giữa Cơn Mưa Phùn Chiều Tối",
    speakers: ["Marcus", "Linh"],
    introEn:
      "Light drizzle blurred the windshield just as the glowing green sign for Exit 14 appeared above the right-hand shoulder. Marcus clicked his turn signal early, checked his blind spot, and eased cleanly onto the curving off-ramp toward town.",
    introVi:
      "Cơn mưa phùn nhẹ làm nhòe kính lái đúng lúc tấm biển xanh phát sáng báo lối ra số 14 hiện lên bên lề phải. Marcus bật đèn báo rẽ từ sớm, kiểm tra điểm mù rồi đánh lái nhẹ nhàng theo nhánh thoát uốn cong dẫn vào phố.",
    outroEn:
      "Missing that ramp would have added twenty miles, so arriving at dinner dry and on time felt doubly sweet.",
    outroVi:
      "Bỏ lỡ nhánh rẽ đó hẳn sẽ phải đi vòng thêm hơn ba mươi cây số, nên việc đến bữa tối khô ráo và đúng giờ thật ngọt ngào gấp đôi.",
  },
  {
    topic: "Road features / street elements",
    emoji: "🪞",
    titleEn: "Convex Mirrors Along the Lantern-Lit Side Street",
    titleVi: "Chiếc Gương Cầu Lồi Nơi Khúc Cua Phố Nhỏ Treo Đèn Lồng",
    speakers: ["Hoa"],
    introEn:
      "Turning off the roaring ring road, Hoa glided down a narrow stone side street where balconies nearly touched above the lane. At every sharp bend, a polished round convex mirror revealed oncoming bicycles long before anyone reached the corner.",
    introVi:
      "Rẽ khỏi trục đường vành đai ầm ĩ, Hoa lăn bánh vào con phố nhỏ lát đá nơi những ban công gần như chạm vào nhau trên cao. Tại mỗi khúc cua gấp, chiếc gương cầu lồi sáng bóng soi rõ người đi xe đạp ngược chiều từ rất sớm trước khi ai kịp tới góc rẽ.",
    outroEn:
      "A quick glance in the mirror and a friendly nod let neighbors share the tight lane without a single honk.",
    outroVi:
      "Chỉ một ánh nhìn lướt qua gương cùng cái gật đầu thân thiện đủ giúp hàng xóm chia sẻ con đường hẹp mà chẳng cần một tiếng còi xe.",
  },

  // =========================================================================
  // BEDROOM FURNITURE (21 stories)
  // =========================================================================
  {
    topic: "Bedroom Furniture",
    emoji: "🛏️",
    titleEn: "Testing Ten Mattresses in One Afternoon",
    titleVi: "Nằm Thử Mười Tấm Nệm Trong Một Buổi Chiều",
    speakers: ["Minh", "Sarah"],
    introEn:
      "Determined to fix years of stiff morning shoulders, Minh and Sarah spent Saturday drifting from plush pillow-top mattresses to firm orthopedic memory foam across the showroom floor. Every time Sarah lay down on a new display bed, she closed her eyes for a full thirty-second comfort verdict.",
    introVi:
      "Quyết tâm chấm dứt nhiều năm sáng dậy đau vai, Minh và Sarah dành trọn thứ Bảy nằm thử từ nệm lớp bông êm ái đến nệm cao su non nâng đỡ cột sống khắp sàn trưng bày. Mỗi lần đặt lưng lên một chiếc giường mẫu mới, Sarah đều nhắm mắt đủ ba mươi giây để chấm điểm độ êm.",
    outroEn:
      "When they finally found the medium-firm mattress that felt like a supportive cloud, both agreed it was the smartest investment of the year.",
    outroVi:
      "Khi cuối cùng tìm thấy tấm nệm có độ cứng vừa phải êm như đám mây nâng đỡ cơ thể, cả hai đều công nhận đây là khoản đầu tư sáng suốt nhất năm.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🪜",
    titleEn: "Who Gets the Top Bunk Bed?",
    titleVi: "Cuộc Đàm Phán Giành Giường Tầng Trên",
    speakers: ["Khoa", "Nhi"],
    introEn:
      "As soon as the sturdy pine bunk bed stood bolted together against the bedroom wall, both siblings eyed the wooden ladder with unmistakable ambition. Khoa argued that the top bunk had the best ceiling breeze, while Nhi pointed out how cozy the lower bunk would look with fairy lights.",
    introVi:
      "Ngay khi chiếc giường tầng gỗ thông chắc chắn vừa được bắt ốc xong xuôi sát tường phòng ngủ, hai anh em lập tức nhìn chiếc thang gỗ với ánh mắt đầy tham vọng. Khoa bảo tầng trên đón gió trần mát nhất, còn Nhi chỉ ra tầng dưới mà giăng thêm dây đèn nhỏ thì ấm cúng hết ý.",
    outroEn:
      "A friendly rock-paper-scissors match settled the debate—with a written contract to swap bunks every six months.",
    outroVi:
      "Một ván oẳn tù tì vui vẻ đã chốt hạ cuộc tranh luận, kèm theo bản giao kèo viết tay sẽ đổi tầng cho nhau sau mỗi sáu tháng.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🚪",
    titleEn: "The Sliding Wardrobe Assembly Marathon",
    titleVi: "Cuộc Đua Lắp Ráp Chiếc Tủ Quần Áo Cửa Lùa",
    speakers: ["Tuan", "Elena"],
    introEn:
      "Eighty numbered laminate boards, four metal rails, and a tiny hex key covered almost every inch of the bedroom carpet. Tuan sorted the wooden dowels into mugs while Elena decoded the wordless blueprint to align the tall sliding wardrobe doors.",
    introVi:
      "Tám mươi tấm ván đánh số, bốn thanh ray kim loại cùng một chiếc lục giác nhỏ xíu phủ kín gần như từng phân thảm phòng ngủ. Tuấn phân loại chốt gỗ vào mấy chiếc cốc trong khi Elena giải mã bản vẽ không chữ để căn chỉnh hai cánh cửa tủ lùa cao vút.",
    outroEn:
      "Hearing the mirrored door glide shut without a whisper of scrape made all four hours of assembly feel triumphant.",
    outroVi:
      "Nghe cánh cửa gắn gương trượt khép êm ru không một tiếng cọ xát khiến bốn tiếng đồng hồ lắp ráp trở nên vô cùng bõ công.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🌙",
    titleEn: "The Minimalist Nightstand Reset",
    titleVi: "Dọn Gọn Chiếc Tủ Đầu Giường Theo Phong Cách Tối Giản",
    speakers: ["Linh"],
    introEn:
      "For months, Linh's narrow wooden nightstand had buried itself under tangled charging cables, half-empty water glasses, and six unread novels. One rainy Sunday evening, she emptied the top drawer completely and kept only a ceramic lamp, lip balm, and one bookmark-ready paperback.",
    introVi:
      "Suốt nhiều tháng, chiếc tủ đầu giường bằng gỗ hẹp của Linh bị vùi lấp dưới dây sạc rối mù, ly nước uống dở và sáu cuốn tiểu thuyết chưa đọc. Một tối Chủ nhật mưa rả rích, cô dọn sạch ngăn kéo trên cùng và chỉ giữ lại chiếc đèn gốm, son dưỡng cùng đúng một cuốn sách bìa mềm đã kẹp trang.",
    outroEn:
      "Reaching over to switch off the bedside lamp that night felt noticeably calmer than it had in years.",
    outroVi:
      "Với tay tắt chiếc đèn ngủ tối hôm đó mang lại cảm giác bình yên rõ rệt hơn suốt nhiều năm qua.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🪟",
    titleEn: "Hanging Blackout Curtains Before Summer Dawn",
    titleVi: "Treo Rèm Cản Sáng Trước Mùa Nắng Sớm",
    speakers: ["Huy", "Claire"],
    introEn:
      "Every morning in June, blazing sunlight poured straight through the sheer bedroom curtains and woke the whole apartment at five-thirty sharp. Armed with a level and a steel curtain rod, Huy and Claire mounted heavy slate-blue blackout drapes all the way to the baseboard.",
    introVi:
      "Sáng nào trong tháng Sáu, nắng gắt cũng chiếu thẳng qua lớp rèm voan mỏng đánh thức cả căn hộ đúng năm giờ rưỡi. Cầm thước thủy và thanh treo bằng thép, Huy và Claire lắp bộ rèm cản sáng màu xanh đá dày dặn buông dài chạm chân tường.",
    outroEn:
      "The next morning they slept peacefully until eight o'clock and celebrated with slow-brewed coffee in bed.",
    outroVi:
      "Sáng hôm sau cả hai ngủ ngon lành tới tận tám giờ rồi ăn mừng bằng ly cà phê pha chậm ngay trên giường.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "☁️",
    titleEn: "The Great Pillow Firmness Experiment",
    titleVi: "Cuộc Thử Nghiệm Chọn Độ Êm Hoàn Hảo Cho Chiếc Gối",
    speakers: ["Vy", "Noah"],
    introEn:
      "Flattened foam pillows had turned every night into a restless ritual of folding and punching cushions into shape. Vy lined up a contoured memory-foam pillow, a feather bolster, and a cool latex option across the bedspread so Noah could test each neck angle.",
    introVi:
      "Những chiếc gối xẹp lún đã biến mỗi đêm thành nghi thức gập vỗ gối đầy trằn trọc. Vy xếp ngay ngắn một chiếc gối cao su non lượn sóng, một gối ôm lông vũ và một chiếc gối cao su thiên nhiên mát lạnh lên ga giường để Noah nằm thử từng góc nâng cổ.",
    outroEn:
      "Pairing the supportive contour pillow with crisp cotton pillowcases transformed bedtime into their favorite appointment of the day.",
    outroVi:
      "Kết hợp chiếc gối lượn sóng nâng đỡ tốt với bộ vỏ gối cotton mát mịn đã biến giờ đi ngủ thành cuộc hẹn yêu thích nhất trong ngày.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🧥",
    titleEn: "Taming the Overflowing Chest of Drawers",
    titleVi: "Thuần Phục Chiếc Tủ Ngăn Kéo Quá Tải",
    speakers: ["Mai", "Ben"],
    introEn:
      "The bottom drawer of the oak dresser had refused to shut completely since winter, wedged open by rolled sweaters and stray scarves. Mai pulled all five drawers onto the rug, folded every shirt upright in tidy rows, and slipped cedar blocks into the corners.",
    introVi:
      "Ngăn kéo dưới cùng của chiếc tủ gỗ sồi đã không chịu đóng khít suốt từ mùa đông vì kẹt đầy áo len cuộn tròn và khăn choàng. Mai nhấc cả năm ngăn kéo ra thảm, gấp đứng từng chiếc áo thành hàng ngay ngắn rồi đặt thêm vài khối gỗ tuyết tùng vào các góc.",
    outroEn:
      "Sliding every drawer shut with one fingertip made the entire bedroom look twice as spacious.",
    outroVi:
      "Đẩy từng ngăn kéo khép gọn chỉ bằng một đầu ngón tay khiến cả căn phòng ngủ trông rộng rãi gấp đôi.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "📦",
    titleEn: "Turning a Tiny Studio into a Cozy Sleep Nook",
    titleVi: "Biến Căn Hộ Studio Nhỏ Thành Góc Ngủ Ấm Cúng",
    speakers: ["An", "Marcus"],
    introEn:
      "With barely nine square meters for sleeping and storage, An swapped a bulky antique frame for a low platform bed with four sliding drawers tucked underneath. Marcus helped slide woven linen baskets into the base so winter blankets vanished neatly out of sight.",
    introVi:
      "Chỉ có vỏn vẹn chín mét vuông cho cả ngủ nghỉ lẫn cất đồ, An đổi chiếc khung giường cổ cồng kềnh sang mẫu giường bệt có bốn ngăn kéo trượt ngay bên dưới. Marcus phụ đặt thêm những giỏ vải lanh vào gầm giường để chăn mùa đông biến mất gọn gàng khỏi tầm mắt.",
    outroEn:
      "Adding a slim floating shelf beside the headboard proved that small rooms can still feel remarkably restful.",
    outroVi:
      "Gắn thêm một chiếc kệ treo tường mảnh ngay đầu giường đã chứng minh phòng nhỏ vẫn có thể mang lại cảm giác thư thái đến bất ngờ.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🧶",
    titleEn: "Switching to the Heavy Winter Duvet",
    titleVi: "Thay Chăn Bông Mùa Đông Trong Đêm Gió Lạnh Đầu Mùa",
    speakers: ["Phuong", "Sam"],
    introEn:
      "The first crisp November breeze drifted through the window right as Phuong unzipped the vacuum bag holding their thick down duvet. Together they shook the corners into a fresh checkered duvet cover and draped a chunky knit throw blanket across the foot of the bed.",
    introVi:
      "Đợt gió lạnh đầu tháng Mười Một ùa qua khung cửa đúng lúc Phương mở túi hút chân không đựng chiếc chăn lông vũ dày ấm. Cả hai cùng giũ đều bốn góc lồng vào vỏ chăn kẻ ô mới giặt rồi phủ thêm tấm chăn đan sợi to ngang cuối giường.",
    outroEn:
      "Crawling under that freshly fluffed quilt turned an ordinary Tuesday night into a five-star mountain cabin stay.",
    outroVi:
      "Chui vào dưới tấm chăn phồng ấm mới tinh ấy biến một tối thứ Ba bình thường thành kỳ nghỉ dưỡng năm sao giữa vùng núi lạnh.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🪞",
    titleEn: "Setting Up the Corner Vanity Table",
    titleVi: "Sắp Xếp Bàn Trang Điểm Góc Cửa Sổ",
    speakers: ["Thao", "Rachel"],
    introEn:
      "Thao had always done her skincare standing at a cramped bathroom sink until she discovered a slim walnut vanity desk with a flip-up mirror. Rachel helped angle the dressing table right beside the bedroom window where soft daylight highlighted every detail naturally.",
    introVi:
      "Thảo trước giờ vẫn luôn chăm sóc da khi đứng bên bồn rửa chật chội cho đến khi tìm được chiếc bàn trang điểm gỗ óc chó thanh mảnh có gương lật. Rachel giúp kê chiếc bàn ngay cạnh cửa sổ phòng ngủ nơi ánh sáng ban ngày dịu nhẹ chiếu rõ từng đường nét tự nhiên.",
    outroEn:
      "Tucking a cushioned vanity stool underneath gave Thao a peaceful ten-minute morning routine all her own.",
    outroVi:
      "Đặt gọn chiếc đôn ngồi bọc nệm dưới gầm bàn đã mang lại cho Thảo mười phút chăm chút buổi sáng thật thư thái của riêng mình.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🚚",
    titleEn: "Squeezing a Queen-Size Bed Frame Up Narrow Stairs",
    titleVi: "Màn Chuyển Khung Giường Lớn Lên Cầu Thang Hẹp",
    speakers: ["Duc", "Owen"],
    introEn:
      "The solid teak headboard looked effortless in the showroom, yet on the tight landing between floors two and three it seemed to grow twice as wide. Duc held the bottom rail steady while Owen tilted the frame at a precise diagonal angle around the banister.",
    introVi:
      "Tấm đầu giường bằng gỗ tếch nguyên khối trông nhẹ tênh ở cửa hàng, vậy mà đến chiếu nghỉ hẹp giữa tầng hai và tầng ba lại như phình rộng gấp đôi. Đức giữ chắc thanh đáy trong khi Owen nghiêng khung giường theo một góc chéo chuẩn xác vòng qua tay vịn.",
    outroEn:
      "Once the mattress finally dropped into the assembled frame upstairs, they collapsed onto it cheering like mountaineers.",
    outroVi:
      "Khi tấm nệm cuối cùng cũng đặt lọt vào khung giường đã ráp xong trên phòng, cả hai đổ rạp xuống reo hò như vừa chinh phục đỉnh núi.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "✨",
    titleEn: "A Soft-Linen Bedroom Makeover on a Budget",
    titleVi: "F5 Phòng Ngủ Thuê Bằng Bộ Ga Vải Lanh Tiết Kiệm",
    speakers: ["Trang", "Chloe"],
    introEn:
      "Instead of repainting the plain rented walls, Trang transformed the whole bedroom using sage-green linen sheets, a clip-on upholstered headboard cover, and two woven rattan lampshades. Chloe stepped back to the doorway and marveled at how warm the once-bare space suddenly felt.",
    introVi:
      "Thay vì sơn lại bức tường nhà thuê đơn điệu, Trang lột xác cả phòng ngủ bằng bộ ga vải lanh xanh xô thơm, vỏ bọc đầu giường chần bông và hai chao đèn mây đan. Chloe lùi ra ngưỡng cửa trầm trồ trước sự ấm áp bất ngờ của căn phòng vốn trống trải.",
    outroEn:
      "Good textiles and thoughtful bedside symmetry proved you never need a renovation budget to love your bedroom.",
    outroVi:
      "Chất liệu vải êm ái cùng cách bố trí hai bên giường cân đối đã chứng minh chẳng cần ngân sách sửa nhà lớn vẫn có thể yêu phòng ngủ của mình.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🧺",
    titleEn: "The Battle of the Popping Fitted Sheet Corner",
    titleVi: "Cuộc Chiến Với Góc Ga Bọc Nệm Cứ Bật Tung",
    speakers: ["Nam", "Hannah"],
    introEn:
      "Every time Nam stretched the fourth elastic corner of the fresh cotton fitted sheet around the thick mattress, the opposite corner snapped loose with a rebellious twang. Hannah laughed from the doorway, then jumped in to hold the headboard side anchored while he tucked the edges smooth.",
    introVi:
      "Mỗi lần Nam kéo góc chun thứ tư của tấm ga bọc cotton mới giặt trùm xuống tấm nệm dày, góc đối diện lại bật tung lên đầy bướng bỉnh. Hannah đứng ngoài cửa bật cười rồi chạy vào giữ chặt phía đầu giường để anh miết phẳng từng mép vải.",
    outroEn:
      "Discovering deep-pocket fitted sheets the following weekend permanently ended their Sunday laundry wrestling match.",
    outroVi:
      "Tìm ra loại ga bọc bo chun sâu vào cuối tuần sau đó đã chính thức khép lại trận vật lộn mỗi sáng Chủ nhật của họ.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🔑",
    titleEn: "First Night in the New Apartment Before Unpacking",
    titleVi: "Đêm Đầu Tiên Ở Căn Hộ Mới Giữa Rừng Thùng Các-Tông",
    speakers: ["Quang", "My"],
    introEn:
      "Cardboard towers still lined the hallway, so Quang and My made a pact to ignore every kitchen box until the bed frame was standing. Within an hour they had snapped in the wooden slats, unrolled the mattress, and piled fresh pillows against the wall.",
    introVi:
      "Những chồng thùng các-tông vẫn xếp cao dọc hành lang, nên Quang và My giao kèo bỏ qua hết đồ bếp cho tới khi ráp xong giường ngủ. Chỉ trong một tiếng, cả hai đã đặt xong nan gỗ, trải tấm nệm ra và xếp những chiếc gối thơm tho dựa vào tường.",
    outroEn:
      "Eating takeout noodles wrapped in clean blankets on their freshly built bed felt like true home on night one.",
    outroVi:
      "Ngồi quấn chăn sạch ăn mì mua sẵn trên chiếc giường vừa dựng xong mang lại cảm giác thực sự về nhà ngay đêm đầu tiên.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🪵",
    titleEn: "Restoring Grandma's Teak Wardrobe",
    titleVi: "Tân Trang Chiếc Tủ Gỗ Tếch Cổ Của Bà Ngoại",
    speakers: ["Hoa", "David"],
    introEn:
      "Tucked inside the guest room for thirty years, Grandma's hand-carved teak wardrobe had dull varnish and one sticky hinge. Hoa buffed the brass drawer pulls while David brushed warm beeswax oil across the grain until the deep honey wood glowed again.",
    introVi:
      "Đặt gọn trong phòng khách suốt ba mươi năm, chiếc tủ gỗ tếch chạm khắc tay của bà ngoại đã mờ lớp sơn bóng và hơi kẹt một bên bản lề. Hoa đánh bóng tay nắm đồng trong khi David thoa dầu sáp ong lên từng thớ gỗ cho đến khi sắc gỗ mật ong rạng rỡ trở lại.",
    outroEn:
      "Hanging fresh linen dresses inside that fragrant restored closet felt like keeping family history alive.",
    outroVi:
      "Treo những chiếc váy lanh mới vào trong chiếc tủ thơm mùi gỗ vừa hồi sinh mang lại cảm giác như giữ trọn hơi ấm ký ức gia đình.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "💐",
    titleEn: "Preparing the Guest Bedroom for Visiting Parents",
    titleVi: "Chuẩn Bị Phòng Ngủ Cho Bố Mẹ Lên Thăm",
    speakers: ["Huong", "Daniel"],
    introEn:
      "Two hours before the evening train arrived, Huong steamed the linen bedroom curtains while Daniel placed an extra quilted blanket and two crisp reading pillows at the head of the guest bed. A small carafe of water and a lavender sachet went right onto the oak nightstand.",
    introVi:
      "Hai tiếng trước khi chuyến tàu tối cập ga, Hương là phẳng bộ rèm vải lanh còn Daniel đặt thêm một chiếc chăn chần bông và hai gối tựa lưng tinh tươm ở đầu giường phòng khách. Một bình nước nhỏ cùng túi hoa oải hương được bày ngay ngắn trên tủ đầu giường gỗ sồi.",
    outroEn:
      "Seeing her mother smile the second she opened the bedroom door made every tiny finishing touch worthwhile.",
    outroVi:
      "Nhìn mẹ mỉm cười ngay giây phút đẩy cửa phòng ngủ bước vào khiến mọi chăm chút tỉ mỉ đều trở nên vô cùng xứng đáng.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🔌",
    titleEn: "Hiding Every Messy Cord Behind the Bedside Table",
    titleVi: "Giấu Gọn Mọi Dây Điện Rối Sau Tủ Đầu Giường",
    speakers: ["Kevin", "Lan"],
    introEn:
      "A jungle of glowing power bricks and phone cords had been sneaking out from under the bed frame like neon vines. Kevin mounted a sleek cable tray behind the two-drawer nightstand while Lan threaded the bedside lamp wire cleanly through the rear cutout.",
    introVi:
      "Một rừng ổ cắm phát sáng và dây sạc điện thoại cứ lấn ra từ gầm giường như những dây leo lộn xộn. Kevin gắn một khay giữ dây gọn gàng phía sau chiếc tủ đầu giường hai ngăn kéo còn Lan luồn dây đèn ngủ thẳng thớm qua khe khoét phía sau.",
    outroEn:
      "Now the floor around the bed looks spotless, and finding a charger in the dark takes one effortless reach.",
    outroVi:
      "Giờ đây sàn nhà quanh giường trông gọn gàng không tì vết, và lấy dây sạc trong bóng tối chỉ cần đúng một cái với tay nhẹ nhàng.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🛠️",
    titleEn: "Upgrading from a Squeaky Metal Frame to Solid Oak",
    titleVi: "Tạm Biệt Khung Giường Sắt Kêu Cót Két Để Lên Đời Gỗ Sồi",
    speakers: ["Ethan", "Grace"],
    introEn:
      "For three years, Ethan's old metal college bed frame had announced every midnight turn with a theatrical metallic creak. Replacing it with a heavy dovetailed solid-oak bed frame took an afternoon of careful bolting, yet the rock-solid stability was obvious immediately.",
    introVi:
      "Suốt ba năm liền, chiếc khung giường sắt thời sinh viên của Ethan luôn báo động mỗi cú trở mình lúc nửa đêm bằng tiếng cót két đầy kịch tính. Đổi sang khung giường gỗ sồi nguyên khối ghép mộng mất trọn một buổi chiều bắt vít cẩn thận, nhưng độ vững chãi chắc nịch thì cảm nhận thấy ngay lập tức.",
    outroEn:
      "Sleeping through the whole night in absolute silence made Ethan wonder why he had waited so long to upgrade.",
    outroVi:
      "Ngủ một mạch tới sáng trong sự tĩnh lặng tuyệt đối khiến Ethan tự hỏi sao mình lại chần chừ lâu đến vậy mới nâng cấp giường.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "🌬️",
    titleEn: "Switching to Breathable Bamboo Sheets for Summer",
    titleVi: "Đổi Sang Bộ Ga Gối Sợi Tre Mát Lạnh Cho Đêm Hè",
    speakers: ["Sophie", "Hao"],
    introEn:
      "Humid July evenings turned thick cotton bedding into a sauna even with the ceiling fan humming on high. Sophie unpacked silky bamboo-weave sheets and a featherlight summer quilt, smoothing them coolly across the mattress before sunset.",
    introVi:
      "Những tối tháng Bảy oi ả biến bộ ga cotton dày thành phòng xông hơi dù quạt trần vẫn quay vù vù ở số lớn nhất. Sophie mở hộp bộ ga dệt sợi tre mịn mát cùng chiếc chăn hè mỏng nhẹ, trải phẳng phiu lên nệm ngay trước khi trời tắt nắng.",
    outroEn:
      "The cool fabric felt refreshing the instant their heads hit the pillows, cutting the air-conditioner bill in half.",
    outroVi:
      "Lớp vải mát dịu mang lại cảm giác dễ chịu ngay giây phút ngả đầu xuống gối, đồng thời giúp tiền điện điều hòa giảm đi một nửa.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "📐",
    titleEn: "Measuring Twice Before Ordering the Six-Drawer Dresser",
    titleVi: "Đo Đạc Thật Kỹ Trước Khi Đặt Chiếc Tủ Sáu Ngăn Kéo",
    speakers: ["Lucas", "Vy"],
    introEn:
      "Before clicking buy on a handsome mid-century dresser, Lucas and Vy taped brown kraft paper onto the bedroom rug to trace its exact footprint. Testing the closet door swing revealed they needed five extra centimeters so the wardrobe handle would never bump the dresser edge.",
    introVi:
      "Trước khi bấm mua chiếc tủ gỗ sáu ngăn phong cách cổ điển tuyệt đẹp, Lucas và Vy dán giấy nâu lên thảm phòng ngủ để vạch đúng kích thước chiếm chỗ của nó. Thử mở cánh cửa tủ âm tường mới phát hiện họ cần chừa thêm năm phân để tay nắm tủ không bao giờ va vào cạnh tủ ngăn kéo.",
    outroEn:
      "Choosing the slightly slimmer model meant the new dresser fit against the wall as if the room had been built around it.",
    outroVi:
      "Chọn mẫu tủ thon gọn hơn một chút giúp chiếc tủ mới đặt vừa khít sát tường như thể căn phòng được xây riêng cho nó.",
  },
  {
    topic: "Bedroom Furniture",
    emoji: "📚",
    titleEn: "Adding an Upholstered Bench at the Foot of the Bed",
    titleVi: "Đặt Thêm Chiếc Ghế Dài Bọc Vải Ở Cuối Giường",
    speakers: ["Maya"],
    introEn:
      "Tired of tossing coats and extra throw pillows onto the bedroom floor every evening, Maya slid a slim linen-upholstered storage bench right along the foot of her bed. Lifting the padded lid revealed neat compartments for spare bedsheets and folded pajamas.",
    introVi:
      "Chán cảnh tối nào cũng vắt áo khoác và gối trang trí bừa bộn xuống sàn phòng ngủ, Maya kê thêm một chiếc ghế băng bọc vải lanh có hộc chứa ngay cuối giường. Nhấc nắp đệm lên là ngăn chứa gọn gàng cho bộ ga dự phòng và đồ ngủ gấp phẳng.",
    outroEn:
      "Sitting on that cozy bench each morning to lace up her sneakers instantly gave the bedroom a calm boutique-hotel feel.",
    outroVi:
      "Ngồi trên chiếc ghế êm ái ấy mỗi sáng để buộc dây giày lập tức mang lại cho phòng ngủ vẻ thanh lịch như một khách sạn nhỏ ấm cúng.",
  },

  // =========================================================================
  // TABLES AND CHAIRS (21 stories)
  // =========================================================================
  {
    topic: "Tables and Chairs",
    emoji: "🪑",
    titleEn: "Hunting for the Perfect Ergonomic Swivel Chair",
    titleVi: "Hành Trình Tìm Chiếc Ghế Xoay Công Thái Học Chân Ái",
    speakers: ["Minh", "Lucas"],
    introEn:
      "After six months of working remotely from a stiff wooden kitchen chair, Minh's lower back finally demanded a serious upgrade. Across the showroom, he adjusted mesh backrests, tested smooth rolling casters, and bounced gently on cushioned armrests while Lucas timed his posture check.",
    introVi:
      "Sau sáu tháng làm việc tại nhà trên chiếc ghế gỗ nhà bếp cứng ngắc, vùng lưng dưới của Minh cuối cùng cũng lên tiếng đòi nâng cấp. Khắp phòng trưng bày, anh chỉnh từng tựa lưng lưới, thử độ trơn của bánh xe xoay và tựa thử tay vịn êm ái trong lúc Lucas quan sát dáng ngồi.",
    outroEn:
      "Rolling that breathable ergonomic swivel chair under his desk felt like gifting his spine a brand-new lease on life.",
    outroVi:
      "Đẩy chiếc ghế xoay công thái học thoáng khí ấy vào dưới gầm bàn mang lại cảm giác như vừa trao cho cột sống một khởi đầu hoàn toàn mới.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🛋️",
    titleEn: "Falling in Love with the Deep Corner Sofa",
    titleVi: "Phải Lòng Chiếc Ghế Sofa Góc Êm Ái",
    speakers: ["Claire", "Tuan"],
    introEn:
      "One sit on the oatmeal-linen L-shaped sofa was enough to convince Claire that movie nights would never be the same again. Still, Tuan pulled out a yellow tape measure right in the store to double-check both the elevator depth and their apartment hallway turn.",
    introVi:
      "Chỉ cần ngồi thử một lần lên chiếc ghế sofa chữ L bọc vải lanh màu yến mạch, Claire đã tin chắc những tối xem phim sẽ chẳng bao giờ còn như cũ. Dù vậy, Tuấn vẫn rút thước dây màu vàng ra đo kỹ ngay tại cửa hàng để kiểm tra cả độ sâu thang máy lẫn khúc ngoặt hành lang căn hộ.",
    outroEn:
      "Because the sectional arrived in two modular pieces, it slid through the front door cleanly and anchored the whole living room.",
    outroVi:
      "Nhờ thiết kế tách rời thành hai khối mô-đun, chiếc sofa lọt qua cửa chính dễ dàng và trở thành tâm điểm hoàn hảo của cả phòng khách.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🍽️",
    titleEn: "Unfolding the Extendable Dining Table for Twelve",
    titleVi: "Mở Rộng Chiếc Bàn Ăn Thông Minh Đón Mười Hai Người",
    speakers: ["Linh", "Huy"],
    introEn:
      "On ordinary weeknights, the warm oak dining table sat four people comfortably with plenty of breathing room around the kitchen. When twelve relatives confirmed for Sunday dinner, Linh and Huy unlatched the tabletop, unfolded the hidden center leaf, and locked it seamlessly into place.",
    introVi:
      "Vào những tối ngày thường, chiếc bàn ăn gỗ sồi ấm áp kê vừa vặn cho bốn người ngồi rộng rãi thoáng đãng quanh bếp. Khi mười hai người thân báo sẽ tới ăn tối Chủ nhật, Linh và Huy mở khóa mặt bàn, lật tấm nối ẩn ở giữa lên rồi chốt khít không một kẽ hở.",
    outroEn:
      "Seeing three generations pass bowls happily across one unbroken wooden table made it their most treasured piece of furniture.",
    outroVi:
      "Nhìn ba thế hệ vui vẻ chuyền tay nhau từng bát canh quanh một chiếc bàn gỗ liền mạch khiến nó trở thành món nội thất quý giá nhất trong nhà.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "☕",
    titleEn: "Choosing a Coffee Table That Survives Movie Nights",
    titleVi: "Chọn Chiếc Bàn Trà Chịu Được Mọi Đêm Xem Phim",
    speakers: ["Hannah", "Khoa"],
    introEn:
      "Their old glass coffee table showed every fingerprint and wobbled whenever someone set down a popcorn bowl. At the furniture loft, Hannah spotted a sturdy walnut lift-top coffee table with hidden compartments underneath for coasters, chargers, and board-game decks.",
    introVi:
      "Chiếc bàn trà mặt kính cũ lúc nào cũng lộ rõ dấu vân tay và chao đảo mỗi khi có ai đặt bát bỏng ngô lên. Tại cửa hàng nội thất, Hannah phát hiện chiếc bàn trà gỗ óc chó có mặt nâng chắc chắn kèm hộc giấu gọn đế lót ly, dây sạc và bộ trò chơi bên dưới.",
    outroEn:
      "Raising the tabletop to sofa height during Friday takeout dinners quickly became their favorite living-room trick.",
    outroVi:
      "Nâng mặt bàn lên ngang tầm ghế sofa trong những bữa tối đặt đồ ăn về ngày thứ Sáu nhanh chóng trở thành chiêu tủ yêu thích nhất phòng khách.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🍸",
    titleEn: "Perching on Swivel Bar Stools at the Kitchen Island",
    titleVi: "Ngồi Quây Quần Trên Ghế Bar Xoay Quanh Đảo Bếp",
    speakers: ["Rachel", "Nam"],
    introEn:
      "Guests always drifted into the kitchen while Nam was cooking, leaving them leaning awkwardly against the refrigerator. Adding three saddle-leather bar stools with sturdy brass footrests along the marble island instantly turned meal prep into a lively social lounge.",
    introVi:
      "Khách tới chơi lúc nào cũng thích tạt vào bếp đứng chuyện trò trong lúc Nam nấu ăn, khiến ai nấy cứ phải tựa tạm vào tủ lạnh khá bất tiện. Kê thêm ba chiếc ghế bar bọc da yên ngựa có thanh gác chân bằng đồng dọc theo đảo bếp đá hoa cương lập tức biến giờ chuẩn bị bữa tối thành góc hàn huyên rộn rã.",
    outroEn:
      "Now nobody even waits for the dining room—half the appetizers disappear right off the counter stools.",
    outroVi:
      "Giờ chẳng ai thèm chờ ra bàn ăn nữa, một nửa món khai vị cứ thế hết sạch ngay trên mấy chiếc ghế quầy bar.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "📖",
    titleEn: "Claiming the Velvet Reading Armchair by the Window",
    titleVi: "Góc Đọc Sách Với Chiếc Ghế Bành Nhung Bên Cửa Sổ",
    speakers: ["Sophie"],
    introEn:
      "The sunny corner beside the living-room bookcase had stayed empty ever since Sophie moved in, waiting for the right seat. One Saturday morning she brought home a deep mustard-velvet armchair with rolled armrests and tucked a round side table right within tea-reaching distance.",
    introVi:
      "Góc đầy nắng cạnh giá sách phòng khách vẫn bỏ trống suốt từ ngày Sophie dọn về, chỉ chờ một chỗ ngồi thật hợp. Một sáng thứ Bảy, cô rước về chiếc ghế bành nhung màu vàng mù tạt có tay vịn bo tròn rồi đặt thêm chiếc bàn nhỏ vừa tầm với tách trà.",
    outroEn:
      "Curled up in that armchair with afternoon sun across her knees, Sophie finished three novels in a single month.",
    outroVi:
      "Cuộn mình trong chiếc ghế bành ấy giữa vệt nắng chiều rọi ngang gối, Sophie đọc trọn ba cuốn tiểu thuyết chỉ trong một tháng.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🖥️",
    titleEn: "Upgrading to a Height-Adjustable Standing Desk",
    titleVi: "Nâng Cấp Lên Chiếc Bàn Làm Việc Nâng Hạ Độ Cao",
    speakers: ["David", "Vy"],
    introEn:
      "Hunching over a narrow folding desk had left David drained every afternoon by three o'clock. With Vy's help, he assembled a wide walnut standing desk with quiet dual motors and saved two preset heights—one for focused sitting and one for energetic afternoon calls.",
    introVi:
      "Ngồi khom lưng bên chiếc bàn gấp chật hẹp khiến David buổi chiều nào tới ba giờ cũng mệt rã rời. Nhờ Vy phụ tay, anh lắp xong chiếc bàn nâng hạ mặt gỗ óc chó rộng rãi với động cơ kép êm ái và lưu sẵn hai mức độ cao cho lúc ngồi tập trung và lúc đứng họp chiều.",
    outroEn:
      "Pressing one memory button to glide the desk upward completely revived David's late-day energy.",
    outroVi:
      "Bấm một nút nhớ để mặt bàn lướt nhẹ lên cao đã hồi sinh hoàn toàn nguồn năng lượng cuối ngày của David.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "😌",
    titleEn: "Testing the Zero-Gravity Recliner for Dad",
    titleVi: "Thử Chiếc Ghế Thư Giãn Ngả Lưng Cho Bố",
    speakers: ["Quang", "Dad"],
    introEn:
      "Quang's father insisted he did not need any fancy new chair and only came to the furniture showroom out of politeness. Then he pulled the smooth side lever on a padded caramel-leather recliner, felt the footrest glide upward, and let out an involuntary sigh of pure bliss.",
    introVi:
      "Bố Quang cứ khăng khăng mình chẳng cần ghế mới cầu kỳ gì đâu và chỉ đi cửa hàng nội thất cho vui lòng con. Thế rồi ông kéo thử cần gạt bên hông chiếc ghế ngả lưng bọc da màu caramel êm ái, cảm nhận phần gác chân nâng nhẹ lên và bất giác thở phào đầy sảng khoái.",
    outroEn:
      "Five minutes later he was already picking out which corner beside the television belonged to his new throne.",
    outroVi:
      "Năm phút sau ông đã chọn sẵn góc nào bên cạnh tivi sẽ là vị trí trang trọng dành cho chiếc ngai vàng mới của mình.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🔧",
    titleEn: "Fixing the Wobbly Brunch Stools Before Guests Arrive",
    titleVi: "Siết Chặt Mấy Chiếc Ghế Đẩu Lung Lay Trước Giờ Ăn Trưa",
    speakers: ["Ethan", "Mai"],
    introEn:
      "Half an hour before Sunday brunch, Ethan noticed that two of their stackable birch stools rocked slightly every time someone leaned forward. Mai flipped them upside down on the counter while he tightened the cross-braces and pressed soft rubber pads onto all eight feet.",
    introVi:
      "Nửa tiếng trước bữa ăn muộn Chủ nhật, Ethan phát hiện hai chiếc ghế đẩu gỗ bạch dương xếp chồng bị bập bênh nhẹ mỗi khi có người nghiêng người về trước. Mai lật ngửa ghế lên mặt quầy để anh siết chặt thanh giằng chéo và dán đệm cao su mềm vào cả tám chân ghế.",
    outroEn:
      "Every stool sat rock-steady around the table, sparing their friends from a single spilled cup of iced coffee.",
    outroVi:
      "Chiếc ghế đẩu nào cũng đứng vững như bàn thạch quanh bàn, cứu bạn bè họ khỏi mọi pha sánh cà phê đá bất ngờ.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🔄",
    titleEn: "Rearranging the Living Room into a Conversation Circle",
    titleVi: "Sắp Xếp Lại Phòng Khách Thành Vòng Tròn Trò Chuyện",
    speakers: ["Grace", "Ben"],
    introEn:
      "Pushing every sofa and armchair flat against the walls had left a giant awkward gap right in the middle of the room. Grace and Ben pulled the couch two meters forward, angled two woven accent chairs opposite it, and centered a round rattan coffee table in between.",
    introVi:
      "Kê ép hết ghế sofa và ghế bành sát vào tường đã để lại một khoảng trống rộng đến ngượng nghịu ngay giữa phòng. Grace và Ben kéo ghế sofa tiến lên hai mét, đặt chéo hai chiếc ghế điểm nhấn đan mây đối diện rồi kê chiếc bàn trà mây tròn vào chính giữa.",
    outroEn:
      "Without buying a single new item, the whole space suddenly invited everyone to sit down and talk for hours.",
    outroVi:
      "Chẳng cần mua thêm món đồ nào, cả không gian bỗng trở nên ấm áp mời gọi mọi người ngồi xuống chuyện trò hàng giờ liền.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🎉",
    titleEn: "Hosting Eight Friends with Only Four Dining Chairs",
    titleVi: "Đón Tám Người Bạn Khi Chỉ Có Bốn Chiếc Ghế Ăn",
    speakers: ["Nhi", "Owen"],
    introEn:
      "When an impromptu potluck doubled in size from four to eight guests, Nhi surveyed her tiny four-chair dining set with creative determination. Owen hauled in the wooden piano bench, unfolded two sleek metal folding chairs, and positioned a cushioned ottoman at the corner.",
    introVi:
      "Khi bữa tiệc góp món bất ngờ tăng gấp đôi từ bốn lên tám khách, Nhi nhìn bộ bàn ăn bốn ghế nhỏ xíu với quyết tâm sáng tạo cao độ. Owen khiêng chiếc ghế băng đàn piano ra, mở thêm hai chiếc ghế xếp khung kim loại gọn gàng rồi kê chiếc đôn bọc nệm ở góc bàn.",
    outroEn:
      "Nobody minded the mismatched seats—in fact, squeezing shoulder to shoulder around the table made the laughter twice as loud.",
    outroVi:
      "Chẳng ai bận tâm chuyện ghế không đồng bộ, thậm chí ngồi sát vai nhau quanh bàn còn khiến tiếng cười rộn ràng gấp đôi.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🪑",
    titleEn: "Finding a Vintage Rocking Chair at the Sunday Market",
    titleVi: "Săn Được Chiếc Ghế Bập Bênh Cổ Điển Ở Chợ Phiên Chủ Nhật",
    speakers: ["Thao", "Sam"],
    introEn:
      "Tucked behind stacks of old brass lamps at the open-air flea market stood a graceful bentwood rocking chair with a hand-woven cane seat. Thao gave it one gentle push and listened closely—its curved runners rocked smoothly across the bricks without a single creak.",
    introVi:
      "Nằm khuất sau mấy chồng đèn đồng cũ ở khu chợ trời là một chiếc ghế bập bênh gỗ uốn thanh thoát với mặt ngồi đan mây thủ công. Thảo đẩy nhẹ một cái rồi lắng tai nghe kỹ — hai thanh cong lăn êm mượt trên nền gạch mà không phát ra dù chỉ một tiếng cọt kẹt.",
    outroEn:
      "Strapping that lucky find gently into the trunk turned a casual market stroll into their proudest home upgrade.",
    outroVi:
      "Buộc cẩn thận món đồ săn được đầy may mắn ấy vào cốp xe đã biến buổi dạo chợ ngẫu hứng thành lần nâng cấp nhà cửa đáng tự hào nhất.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "📐",
    titleEn: "Fitting Two Study Desks into One Shared Room",
    titleVi: "Bố Trí Hai Chiếc Bàn Học Trong Cùng Một Căn Phòng",
    speakers: ["An", "Marcus"],
    introEn:
      "Sharing a compact home office meant An and Marcus kept bumping swivel-chair wheels every time someone pushed back from a meeting. After sketching three layouts on scrap paper, they placed two slim oak study desks side by side along the window wall with a shared filing cabinet between them.",
    introVi:
      "Dùng chung phòng làm việc nhỏ khiến bánh xe ghế xoay của An và Marcus cứ va vào nhau mỗi lần ai đó đẩy ghế đứng dậy sau cuộc họp. Sau khi phác thảo ba phương án ra giấy nháp, cả hai kê hai chiếc bàn gỗ sồi mảnh song song dọc tường cửa sổ với tủ hồ sơ dùng chung nằm ngăn ở giữa.",
    outroEn:
      "Now both desks catch crisp morning sunlight, and neither chair has collided once all month.",
    outroVi:
      "Giờ cả hai mặt bàn đều đón trọn ánh nắng sớm mai trong trẻo, và hai chiếc ghế chẳng còn đụng nhau thêm lần nào suốt cả tháng.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "⏱️",
    titleEn: "The Five-Minute Sofa Rescue Before Guests Ring",
    titleVi: "Năm Phút Giải Cứu Bộ Ghế Sofa Trước Khi Khách Bấm Chuông",
    speakers: ["Phuong", "Daniel"],
    introEn:
      "Five minutes before their neighbors arrived for tea, the living room sofa still looked like a collapsed fort of crooked cushions and tangled throws. Phuong fluffed and flipped every seat cushion while Daniel wiped faint mug rings off the wooden side table and straightened the armchairs.",
    introVi:
      "Năm phút trước khi hàng xóm sang uống trà, chiếc ghế sofa phòng khách vẫn trông như một pháo đài sụp đổ với đệm lệch và chăn gấp vội. Phương vỗ phồng rồi lật mặt từng tấm đệm ngồi trong khi Daniel lau sạch vệt vòng cốc mờ trên bàn phụ gỗ và kê ngay ngắn hai chiếc ghế bành.",
    outroEn:
      "When the doorbell chimed thirty seconds later, the room looked calm enough for an interior design magazine.",
    outroVi:
      "Khi chuông cửa reo lên ba mươi giây sau đó, căn phòng trông ngăn nắp chẳng kém gì ảnh chụp tạp chí nội thất.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🌿",
    titleEn: "Setting Up Iron Bistro Chairs on the Tiny Balcony",
    titleVi: "Kê Bộ Bàn Ghế Quán Cà Phê Nhỏ Xinh Ngoài Ban Công",
    speakers: ["Chloe", "Hao"],
    introEn:
      "Their apartment balcony was barely a meter wide, yet Chloe refused to let it sit empty as a broom closet. She unfolded two slim sage-green iron bistro chairs around a mosaic-tiled round side table just wide enough for two espresso cups and a plate of pastries.",
    introVi:
      "Ban công căn hộ chỉ rộng vỏn vẹn một mét, nhưng Chloe nhất quyết không chịu để nó trở thành chỗ cất chổi. Cô mở hai chiếc ghế sắt kiểu quán cà phê màu xanh lá dịu đặt quanh chiếc bàn tròn mặt khảm gạch nhỏ xinh vừa đủ cho hai tách espresso và đĩa bánh ngọt.",
    outroEn:
      "Sipping coffee out there at seven in the morning made their tiny fourth-floor balcony feel like a Parisian sidewalk café.",
    outroVi:
      "Nhâm nhi cà phê ngoài đó lúc bảy giờ sáng khiến chiếc ban công tầng bốn bé xíu mang trọn phong vị quán vỉa hè Paris.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🔇",
    titleEn: "Silencing Screaming Dining Chairs with Felt Pads",
    titleVi: "Chấm Dứt Tiếng Ghế Ăn Kéo Két Trên Sàn Gạch Bằng Miếng Dán Nỉ",
    speakers: ["Kevin", "Trang"],
    introEn:
      "Every morning when anyone pulled a dining chair out from the table, its bare wooden legs shrieked across the polished floor loud enough to wake the building. Kevin flipped all six chairs upside down while Trang trimmed thick charcoal felt gliders to stick neatly under every foot.",
    introVi:
      "Sáng nào cứ có ai kéo ghế ăn ra khỏi bàn, bốn chân gỗ trần lại rít lên trên nền gạch bóng loáng đủ đánh thức cả khu nhà. Kevin lật úp cả sáu chiếc ghế xuống thảm còn Trang cắt từng miếng đệm nỉ dày màu xám than dán gọn ghẽ dưới mỗi chân ghế.",
    outroEn:
      "Sliding the chairs back under the table in whisper-soft silence felt like upgrading the entire dining room for five dollars.",
    outroVi:
      "Đẩy mấy chiếc ghế trượt êm ru vào dưới gầm bàn mang lại cảm giác như vừa nâng cấp cả phòng ăn với chi phí chưa tới trăm nghìn.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🎲",
    titleEn: "Board Game Night Around the Wide Farmhouse Table",
    titleVi: "Đêm Chơi Cờ Nhóm Quanh Chiếc Bàn Gỗ Rộng",
    speakers: ["Leo", "My"],
    introEn:
      "Most coffee tables ran out of space the moment six players unfolded a giant strategy map and snack bowls. Clearing the placemats off Leo's long farmhouse dining table gave everyone wide elbows, sturdy high-backed chairs, and a clean sightline to every dice roll.",
    introVi:
      "Hầu hết bàn trà đều hết sạch chỗ ngay khi sáu người chơi mở tấm bản đồ chiến thuật cỡ lớn kèm mấy bát đồ ăn vặt. Dọn hết tấm lót đĩa khỏi chiếc bàn ăn gỗ dài nhà Leo giúp ai nấy đều có chỗ đặt tay rộng rãi, ghế tựa lưng cao thoải mái và nhìn rõ từng cú tung xúc xắc.",
    outroEn:
      "Three hours later, nobody noticed the time—only that the wide wooden table had hosted the best game night of the year.",
    outroVi:
      "Ba tiếng trôi qua mà chẳng ai để ý đồng hồ, chỉ biết chiếc bàn gỗ rộng ấy vừa chứng kiến đêm chơi cờ vui nhất cả năm.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🧰",
    titleEn: "Building the Corner Computer Desk Without Extra Screws",
    titleVi: "Lắp Chiếc Bàn Máy Tính Góc Không Thừa Một Con Ốc",
    speakers: ["Duc", "Elena"],
    introEn:
      "Flat-pack furniture boxes always felt like a test of friendship, especially when an L-shaped corner desk came with forty silver bolts and a keyboard tray. Duc aligned the steel legs patiently while Elena double-checked every diagram step before tightening each corner bracket.",
    introVi:
      "Những thùng nội thất tự lắp ráp lúc nào cũng như bài kiểm tra tình bạn, nhất là khi chiếc bàn máy tính góc chữ L đi kèm bốn mươi con bu-lông bạc và khay bàn phím trượt. Đức kiên nhẫn căn thẳng khung chân thép trong khi Elena rà kỹ từng bước hình vẽ trước khi siết từng ke góc.",
    outroEn:
      "When the last bolt clicked home with zero spare parts left on the rug, they celebrated by placing the monitor on top like a trophy.",
    outroVi:
      "Khi con ốc cuối cùng vặn khít mà chẳng còn dư mảnh linh kiện nào trên thảm, cả hai ăn mừng bằng cách đặt màn hình lên bàn như chiếc cúp chiến thắng.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🧸",
    titleEn: "The Storage Ottoman That Solved Two Problems at Once",
    titleVi: "Chiếc Đôn Ghế Có Hộc Chứa Giải Quyết Đôi Việc Cùng Lúc",
    speakers: ["Lan", "Noah"],
    introEn:
      "Their compact living room needed both an extra seat for movie guests and a home for three stray knit blankets. Lan found a round tufted fabric ottoman that doubled as a comfy footrest in front of the sofa and opened up into a surprisingly deep storage drum.",
    introVi:
      "Phòng khách nhỏ gọn của họ vừa thiếu thêm chỗ ngồi mỗi khi bạn tới xem phim vừa cần chỗ cất ba tấm chăn đan vứt bừa. Lan tìm thấy chiếc đôn vải tròn chần nút vừa làm ghế gác chân êm ái trước sofa vừa mở nắp ra thành khoang chứa sâu đến bất ngờ.",
    outroEn:
      "Adding a flat wooden serving tray on top even let the ottoman moonlight as a handy extra coffee table.",
    outroVi:
      "Đặt thêm một chiếc khay gỗ phẳng lên mặt trên còn giúp chiếc đôn kiêm luôn vai trò bàn trà phụ cực kỳ tiện lợi.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🎨",
    titleEn: "Unifying Four Mismatched Thrift-Store Dining Chairs",
    titleVi: "Hô Biến Bốn Chiếc Ghế Ăn Đồ Cũ Khác Kiểu Thành Một Bộ Ăn Ý",
    speakers: ["Maya", "Huong"],
    introEn:
      "Each secondhand wooden chair Maya rescued had a different backrest silhouette—spindle, slat, ladder, and curved café style. Spending a sunny afternoon sanding and painting all four in the same warm cream satin turned the quirky quartet into an effortlessly curated dining set.",
    introVi:
      "Mỗi chiếc ghế gỗ cũ Maya săn về lại có dáng lưng tựa khác hẳn nhau — nan dọc, thanh ngang, kiểu thang và kiểu quán cà phê uốn cong. Dành trọn buổi chiều nắng đẹp chà nhám và phủ chung một lớp sơn kem ấm mượt mà đã biến bộ tứ lệch pha thành bộ ghế ăn trông đầy chủ ý nghệ thuật.",
    outroEn:
      "Pulled up around their round oak table, every guest asked which boutique furniture studio had designed them.",
    outroVi:
      "Kê quây quần quanh chiếc bàn tròn gỗ sồi, vị khách nào ghé chơi cũng hỏi xưởng nội thất nghệ thuật nào đã thiết kế bộ ghế ấy.",
  },
  {
    topic: "Tables and Chairs",
    emoji: "🏛️",
    titleEn: "Surviving the Giant Furniture Showroom Maze",
    titleVi: "Lạc Bước Trong Mê Cung Phòng Trưng Bày Nội Thất Khổng Lồ",
    speakers: ["Sarah", "Ben"],
    introEn:
      "They only stepped into the massive warehouse showroom to buy one simple oak side table for the armchair. Yet following the painted floor arrows led them past forty mock dining rooms, glowing desk setups, and tempting velvet sofas that begged to be sat in.",
    introVi:
      "Cả hai chỉ định ghé siêu thị nội thất khổng lồ để mua đúng một chiếc bàn phụ gỗ sồi đơn giản đặt cạnh ghế bành. Thế nhưng đi theo mũi tên sơn dưới sàn lại dẫn họ xuyên qua bốn mươi phòng ăn mẫu, góc bàn làm việc sáng đèn và vô số ghế sofa nhung mời gọi ngồi thử.",
    outroEn:
      "Two hours later they walked out proudly carrying the exact side table they came for—plus two matching stools they swore were essential.",
    outroVi:
      "Hai tiếng sau cả hai tự hào bước ra với đúng chiếc bàn phụ định mua ban đầu — kèm thêm hai chiếc ghế đẩu đồng bộ mà họ thề rằng không thể thiếu.",
  },
];

export const BATCH2_BRIDGES: Record<
  "Road features / street elements" | "Bedroom Furniture" | "Tables and Chairs",
  StoryBridge[]
> = {
  "Road features / street elements": [
    {
      en: "Glancing ahead at the busy intersection, my driving instructor reminded me:",
      vi: "Nhìn thẳng về phía ngã tư đông đúc phía trước, thầy dạy lái nhắc mình:",
    },
    {
      en: "Right as the traffic light shifted and cars began rolling forward,",
      vi: "Ngay khi đèn giao thông chuyển nhịp và dòng xe bắt đầu lăn bánh,",
    },
    {
      en: "Standing at the curb before stepping onto the crosswalk, we noticed:",
      vi: "Đứng sát mép vỉa hè trước khi bước xuống vạch sang đường, tụi mình nhận ra:",
    },
    {
      en: "Halfway down the narrow side street, a clear sign caught our eye:",
      vi: "Đi được nửa con phố nhỏ, một chi tiết rõ ràng ven đường liền thu hút ánh nhìn:",
    },
    {
      en: "If you commute along this avenue every morning, you quickly learn one thing:",
      vi: "Nếu sáng nào bạn cũng đi qua đại lộ này, bạn sẽ rất nhanh rút ra một kinh nghiệm:",
    },
    {
      en: "Checking the side mirror before changing lanes on the highway,",
      vi: "Kiểm tra gương chiếu hậu trước khi chuyển làn trên đường cao tốc,",
    },
    {
      en: "Slowing down gently for the street markings ahead, I pointed out:",
      vi: "Giảm tốc nhẹ nhàng trước vạch kẻ đường phía trước, mình chỉ tay bảo:",
    },
    {
      en: "While pedaling steadily inside the painted bike lane,",
      vi: "Trong lúc đạp xe đều đặn bên trong làn đường dành riêng cho xe đạp,",
    },
    {
      en: "Rounding the wide roundabout smoothly on the second try, we laughed and observed:",
      vi: "Ôm cua qua vòng xuyến rộng mượt mà ở lần thứ hai, cả hai bật cười nhận xét:",
    },
    {
      en: "Every neighborhood walker knows this exact corner by heart:",
      vi: "Người đi bộ nào trong khu phố cũng thuộc lòng đúng góc đường này:",
    },
    {
      en: "Before merging from the ramp onto the fast-moving boulevard,",
      vi: "Trước khi nhập từ đường dẫn vào đại lộ xe chạy nhanh,",
    },
    {
      en: "Walking along the newly paved sidewalk beneath the streetlamps, she remarked:",
      vi: "Dạo bước dọc vỉa hè mới lát dưới ánh đèn đường, cô ấy nhận xét:",
    },
    {
      en: "Right past the detour barrier where the alley opens up,",
      vi: "Ngay sau rào chắn phân luồng nơi con hẻm mở rộng ra,",
    },
    {
      en: "To keep everyone safe around the school zone and zebra crossing,",
      vi: "Để giữ an toàn cho mọi người quanh khu vực trường học và vạch qua đường,",
    },
    {
      en: "Watching the evening traffic glide cleanly beneath the overpass, we agreed:",
      vi: "Ngắm dòng xe buổi tối lướt êm bên dưới cầu vượt, cả hai đều đồng ý:",
    },
    {
      en: "Reading the overhead street sign through the windshield just in time,",
      vi: "Đọc kịp tấm biển chỉ dẫn trên cao qua kính chắn gió vừa đúng lúc,",
    },
    {
      en: "What really makes a city street pleasant to navigate is simple:",
      vi: "Điều thực sự giúp một con phố dễ đi lại hóa ra lại rất giản dị:",
    },
    {
      en: "Pulling neatly along the curb at the end of the drive, we smiled and said:",
      vi: "Tấp xe gọn gàng sát mép vỉa hè khi kết thúc chặng đường, tụi mình mỉm cười bảo nhau:",
    },
  ],
  "Bedroom Furniture": [
    {
      en: "Stepping into the bright bedroom showroom, the first thing we noticed was:",
      vi: "Bước vào khu trưng bày nội thất phòng ngủ sáng sủa, điều đầu tiên tụi mình chú ý là:",
    },
    {
      en: "While measuring the empty wall space beside the bed frame,",
      vi: "Trong lúc đo khoảng tường trống ngay cạnh khung giường,",
    },
    {
      en: "Sitting on the edge of the mattress to test how supportive it felt, I said:",
      vi: "Ngồi thử lên mép tấm nệm để kiểm tra độ nâng đỡ, mình liền nói:",
    },
    {
      en: "Before hanging the new blackout curtains across the window,",
      vi: "Trước khi treo bộ rèm cản sáng mới ngang khung cửa sổ,",
    },
    {
      en: "Opening the smooth sliding wardrobe doors to check the shelf layout,",
      vi: "Mở nhẹ cánh cửa tủ quần áo dạng lùa để xem cách chia ngăn kệ,",
    },
    {
      en: "If you want a bedroom that feels calm the second you walk in, remember this:",
      vi: "Nếu bạn muốn phòng ngủ mang lại cảm giác thư thái ngay khi bước vào, hãy nhớ điều này:",
    },
    {
      en: "Straightening the crisp linen pillowcases and folded blanket on the bed,",
      vi: "Vuốt thẳng vỏ gối vải lanh tinh tươm cùng chiếc chăn gấp gọn trên giường,",
    },
    {
      en: "Glancing at the compact wooden nightstand right beside the reading lamp, she added:",
      vi: "Liếc nhìn chiếc tủ đầu giường bằng gỗ gọn gàng ngay cạnh đèn đọc sách, cô ấy nói thêm:",
    },
    {
      en: "As soon as we lined up the six-drawer dresser against the far wall,",
      vi: "Ngay khi tụi mình kê ngay ngắn chiếc tủ sáu ngăn kéo sát bức tường phía xa,",
    },
    {
      en: "Checking the assembly diagram with a tiny hex key in hand, we realized:",
      vi: "Soi kỹ bản vẽ lắp ráp với chiếc lục giác nhỏ trên tay, cả hai chợt nhận ra:",
    },
    {
      en: "After unpacking the final moving box in our new sleeping nook,",
      vi: "Sau khi mở thùng chuyển nhà cuối cùng trong góc ngủ mới,",
    },
    {
      en: "Fluffing the soft duvet and stacking the extra cushions neatly, I smiled and thought:",
      vi: "Vỗ phồng chiếc chăn bông êm ái rồi xếp gọn mấy chiếc gối phụ, mình mỉm cười nghĩ:",
    },
    {
      en: "Comparing the bunk bed ladder with the low platform frame next to it,",
      vi: "So sánh chiếc thang giường tầng với mẫu giường bệt đặt ngay bên cạnh,",
    },
    {
      en: "One small detail around the headboard makes bedtime noticeably cozier:",
      vi: "Chỉ một chi tiết nhỏ quanh đầu giường cũng đủ khiến giờ đi ngủ ấm cúng hơn hẳn:",
    },
    {
      en: "Pulling out the woven under-bed storage drawer to tuck away winter sheets,",
      vi: "Kéo hộc chứa đồ gầm giường ra để cất gọn bộ ga mùa đông,",
    },
    {
      en: "Setting a fresh glass of water beside the bedside table before turning off the lights,",
      vi: "Đặt ly nước mát ngay cạnh tủ đầu giường trước khi tắt đèn đi ngủ,",
    },
    {
      en: "Looking back from the doorway at our freshly arranged bedroom, we both agreed:",
      vi: "Đứng từ ngưỡng cửa ngắm lại căn phòng ngủ vừa sắp xếp xong, cả hai đều gật gù:",
    },
    {
      en: "Nothing beats ending a long day in a comfortable bedroom where you can say:",
      vi: "Chẳng gì tuyệt bằng khép lại một ngày dài trong phòng ngủ êm ái để tự nhủ rằng:",
    },
  ],
  "Tables and Chairs": [
    {
      en: "Testing the lumbar support on the ergonomic swivel chair, I immediately noticed:",
      vi: "Ngồi thử phần tựa lưng trên chiếc ghế xoay công thái học, mình nhận ra ngay:",
    },
    {
      en: "Pulling up an extra wooden chair around the wide dining table,",
      vi: "Kéo thêm một chiếc ghế gỗ đặt quanh chiếc bàn ăn rộng rãi,",
    },
    {
      en: "Sinking back into the plush corner sofa after a busy week, we smiled and said:",
      vi: "Ngả lưng vào chiếc ghế sofa góc êm ái sau một tuần bận rộn, tụi mình mỉm cười bảo:",
    },
    {
      en: "Right as we adjusted the height of the standing desk to elbow level,",
      vi: "Ngay khi tụi mình chỉnh độ cao mặt bàn làm việc vừa đúng tầm khuỷu tay,",
    },
    {
      en: "Sliding a round coffee table cleanly between the couch and the window armchair,",
      vi: "Đẩy chiếc bàn trà tròn vào gọn gàng giữa ghế sofa và chiếc ghế bành bên cửa sổ,",
    },
    {
      en: "Perching on the leather bar stools beside the kitchen island, our friend remarked:",
      vi: "Ngồi lên mấy chiếc ghế bar bọc da cạnh đảo bếp, người bạn của tụi mình nhận xét:",
    },
    {
      en: "Before choosing between the folding chairs and the padded bench for dinner,",
      vi: "Trước khi chọn giữa mấy chiếc ghế xếp và chiếc ghế băng bọc đệm cho bữa tối,",
    },
    {
      en: "Leaning back in the leather recliner with the footrest lifted up, he admitted:",
      vi: "Ngả người trên chiếc ghế thư giãn bọc da với phần gác chân nâng lên, anh ấy thừa nhận:",
    },
    {
      en: "If you host friends often, one rule about tables and seating always proves true:",
      vi: "Nếu bạn hay mời bạn bè tới nhà chơi, có một nguyên tắc về bàn ghế lúc nào cũng đúng:",
    },
    {
      en: "Sticking soft felt pads under every chair leg so nothing scratches the floor,",
      vi: "Dán miếng đệm nỉ mềm dưới từng chân ghế để không làm xước mặt sàn,",
    },
    {
      en: "Walking down the bright showroom aisle lined with oak desks and velvet seats,",
      vi: "Dạo dọc lối đi sáng đèn trong phòng trưng bày đầy bàn gỗ sồi và ghế bọc nhung,",
    },
    {
      en: "Setting two mugs down on the sturdy walnut side table, she pointed out:",
      vi: "Đặt hai chiếc cốc lên mặt bàn phụ gỗ óc chó chắc chắn, cô ấy chỉ ra:",
    },
    {
      en: "While unfolding the hidden center leaf to extend the wooden dining table,",
      vi: "Trong lúc lật tấm gỗ nối ẩn ở giữa để mở rộng chiều dài chiếc bàn ăn,",
    },
    {
      en: "A well-proportioned armchair changes the mood of a reading corner instantly:",
      vi: "Một chiếc ghế bành có tỷ lệ vừa vặn sẽ thay đổi hẳn không khí góc đọc sách ngay lập tức:",
    },
    {
      en: "Tightening the last bolt on the wobbly wooden stool before brunch began,",
      vi: "Siết chặt con ốc cuối cùng trên chiếc ghế đẩu gỗ lung lay trước khi bữa trưa bắt đầu,",
    },
    {
      en: "Rearranging the study chairs so both desks had plenty of legroom, we realized:",
      vi: "Sắp xếp lại mấy chiếc ghế học để cả hai bàn đều có chỗ duỗi chân thoải mái, tụi mình nhận ra:",
    },
    {
      en: "Setting a flat tray onto the tufted ottoman to make an instant snack table,",
      vi: "Đặt chiếc khay phẳng lên mặt đôn chần nút để biến thành bàn để đồ ăn nhẹ tức thì,",
    },
    {
      en: "Looking around the cozy living room full of inviting seats, everyone agreed:",
      vi: "Nhìn quanh phòng khách ấm cúng đầy những chỗ ngồi dễ chịu, ai nấy đều đồng tình:",
    },
  ],
};
