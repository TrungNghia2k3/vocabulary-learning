import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH11_STORIES: RawStoryEntry[] = [
  // ======================== TRANSPORT & PUBLIC PLACES (10 stories) ========================
  {
    topic: "Transport & Public Places",
    emoji: "🚗",
    titleEn: "Pre-Dawn Road-Trip Car Check",
    titleVi: "Kiểm tra xe trước chuyến đi đường dài lúc rạng sáng",
    speakers: ["Minh", "Noah"],
    introEn:
      "Before pulling out onto the coastal highway at five in the morning, Minh popped the hood while Noah checked the tire pressure gauge at every wheel. They wiped the windshield, tested the headlights, and packed an extra jumper cable beside the spare tire in the trunk.",
    introVi:
      "Trước khi rẽ ra quốc lộ ven biển lúc năm giờ sáng, Minh mở nắp ca-pô còn Noah đo áp suất từng chiếc lốp. Cả hai lau sạch kính chắn gió, kiểm tra đèn pha và xếp thêm dây câu bình cạnh lốp dự phòng trong cốp xe.",
    outroEn:
      "Taking ten careful minutes in the driveway gave them total peace of mind for the next four hundred kilometers.",
    outroVi:
      "Dành mười phút kiểm tra cẩn thận ngay tại sân nhà giúp cả hai hoàn toàn yên tâm suốt bốn trăm cây số phía trước.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "✈️",
    titleEn: "Making Final Boarding at Gate Twelve",
    titleVi: "Kịp giờ lên máy bay tại cửa số mười hai",
    speakers: ["Linh", "Chloe"],
    introEn:
      "After breezing through passport control and airport security, Linh and Chloe rolled their carry-on suitcases briskly down the sunlit terminal corridor. The departures board flashed green for Gate Twelve just as the flight attendants began calling economy passengers.",
    introVi:
      "Sau khi hoàn tất thủ tục xuất cảnh và kiểm tra an ninh sân bay, Linh và Chloe nhanh chóng kéo va li xách tay dọc hành lang nhà ga ngập nắng. Bảng điện tử vừa nhấp nháy đèn xanh cho cửa số mười hai cũng là lúc tiếp viên bắt đầu mời hành khách hạng phổ thông lên máy bay.",
    outroEn:
      "Buckling into their window seats before the cabin doors sealed felt like the best kickoff to their island getaway.",
    outroVi:
      "Thắt dây an toàn tại ghế cạnh cửa sổ trước khi cửa khoang đóng lại thật sự là khởi đầu tuyệt vời nhất cho chuyến du lịch biển đảo.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "🚇",
    titleEn: "First Rush-Hour Ride on the City Metro",
    titleVi: "Chuyến đi tàu điện ngầm giờ cao điểm đầu tiên",
    speakers: ["Huy", "Maya"],
    introEn:
      "Huy tapped his transit card at the silver turnstile and followed Maya down the wide escalator toward the southbound platform. A color-coded subway map above the glass screen doors made it easy to spot the transfer station three stops ahead.",
    introVi:
      "Huy quẹt thẻ giao thông qua cổng soát vé bằng thép sáng rồi theo chân Maya đi thang cuốn xuống sân ga hướng nam. Tấm bản đồ tàu điện phân màu ngay phía trên cửa chắn kính giúp cả hai dễ dàng nhận ra ga chuyển tuyến cách đó ba trạm.",
    outroEn:
      "Gliding beneath city traffic in twelve quiet minutes convinced them to leave the car parked all week.",
    outroVi:
      "Lướt êm bên dưới dòng xe cộ kẹt cứng chỉ trong mười hai phút khiến cả hai quyết định để ô tô ở nhà suốt cả tuần.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "⛴️",
    titleEn: "Golden Hour on the Harbor Ferry",
    titleVi: "Giờ vàng trên chuyến phà ngang vịnh",
    speakers: ["Trang", "Ben"],
    introEn:
      "A low brass horn echoed across the pier as the commuter ferry slipped away from the wooden dock into open harbor water. Trang and Ben leaned against the upper-deck railing, watching cranes, sailboats, and downtown towers turn warm amber in the late sun.",
    introVi:
      "Tiếng còi trầm vang khắp bến tàu khi chiếc phà rời cầu gỗ tiến ra mặt vịnh thoáng rộng. Trang và Ben tựa tay vào lan can tầng trên, ngắm những cần cẩu cảng, thuyền buồm và tòa tháp trung tâm chuyển sang sắc hổ phách dưới nắng chiều.",
    outroEn:
      "Stepping onto the opposite jetty twenty minutes later felt more like a mini-vacation than an ordinary trip across town.",
    outroVi:
      "Đặt chân lên cầu cảng bờ bên kia sau hai mươi phút mang lại cảm giác như một kỳ nghỉ ngắn thay vì chuyến đi lại thường ngày.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "🏛️",
    titleEn: "Rainy Afternoon Inside the City Museum",
    titleVi: "Buổi chiều mưa trong bảo tàng thành phố",
    speakers: ["An", "Emma"],
    introEn:
      "Escaping a sudden downpour, An and Emma picked up two audio guides at the marble reception hall of the national history museum. They wandered quietly past glass display cases of ancient pottery, faded sea charts, and a meticulously restored wooden merchant boat.",
    introVi:
      "Tránh cơn mưa rào bất chợt, An và Emma mượn hai máy thuyết minh tự động tại sảnh đá cẩm thạch của bảo tàng lịch sử quốc gia. Cả hai thong thả dạo qua các tủ kính trưng bày gốm cổ, hải đồ bạc màu và chiếc thuyền buôn bằng gỗ được phục dựng tỉ mỉ.",
    outroEn:
      "By closing time, they realized an unhurried museum afternoon could reveal more about a city than a week of sightseeing.",
    outroVi:
      "Đến giờ đóng cửa, cả hai nhận ra một buổi chiều chậm rãi trong bảo tàng có thể kể nhiều điều về thành phố hơn cả một tuần dạo phố.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "📚",
    titleEn: "Quiet Focus at the Central Public Library",
    titleVi: "Giờ đọc yên tĩnh tại thư viện công cộng trung tâm",
    speakers: ["Vy"],
    introEn:
      "Sunlight poured through the tall arched windows of the central public library as Vy chose a brass-lamped oak table in the reading room. Surrounded by towering bookshelves and the soft rustle of turning pages, she checked out two architecture guides at the self-service kiosk.",
    introVi:
      "Nắng sớm tràn qua những khung cửa vòm cao của thư viện công cộng trung tâm khi Vy chọn một bàn gỗ sồi có đèn đồng trong phòng đọc. Giữa những giá sách cao vút và tiếng lật trang khẽ khàng, cô mượn thêm hai cuốn sách kiến trúc tại quầy tự phục vụ.",
    outroEn:
      "Walking down the stone library steps at noon, Vy felt grateful that such a calm civic sanctuary was open to everyone.",
    outroVi:
      "Bước xuống bậc thềm đá của thư viện vào buổi trưa, Vy thấy thật biết ơn khi một không gian công cộng tĩnh lặng như vậy luôn rộng mở cho tất cả mọi người.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "🚌",
    titleEn: "Top-Deck Views on the Cross-Town Bus",
    titleVi: "Ngắm phố từ tầng trên xe buýt xuyên thành phố",
    speakers: ["Khang", "Lucas"],
    introEn:
      "Khang and Lucas climbed the narrow stairs to the front seats of the double-decker bus right as the driver closed the folding doors. From that high vantage point, every stone bridge, leafy boulevard, and historic clock tower came into clear panoramic view.",
    introVi:
      "Khang và Lucas leo cầu thang hẹp lên hàng ghế đầu tầng hai của chiếc xe buýt ngay lúc tài xế đóng cửa gập. Từ góc nhìn trên cao ấy, từng cây cầu đá, đại lộ rợp bóng cây và tháp đồng hồ cổ kính hiện ra trọn vẹn trước mắt.",
    outroEn:
      "Pressing the stop button near the riverside market, they agreed the public bus beat any pricey tour van.",
    outroVi:
      "Bấm nút dừng gần khu chợ ven sông, cả hai đồng ý rằng đi xe buýt công cộng thú vị hơn nhiều so với thuê xe du lịch đắt đỏ.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "🚂",
    titleEn: "Overnight Sleeper Train Across the Valley",
    titleVi: "Chuyến tàu giường nằm xuyên đêm qua thung lũng",
    speakers: ["Mai", "Ethan"],
    introEn:
      "At the busy railway station, Mai and Ethan found carriage six and tucked their backpacks neatly beneath the lower sleeping berth. As the conductor checked tickets along the narrow aisle, the train eased forward into a steady, comforting rhythm along the steel tracks.",
    introVi:
      "Tại nhà ga đông đúc, Mai và Ethan tìm đúng toa số sáu rồi xếp gọn ba lô dưới gầm giường nằm tầng dưới. Khi nhân viên soát vé đi dọc hành lang hẹp, đoàn tàu từ từ lăn bánh theo nhịp gõ đều đặn êm ái trên đường ray thép.",
    outroEn:
      "Drawing back the curtain at dawn to see terraced green hills racing past made the overnight journey unforgettable.",
    outroVi:
      "Kéo rèm cửa sổ lúc bình minh để ngắm những triền đồi xanh mướt lướt qua khiến chuyến tàu đêm trở thành kỷ niệm khó quên.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "🚲",
    titleEn: "Docking Public Bikes Along the Riverfront",
    titleVi: "Đạp xe công cộng dọc công viên ven sông",
    speakers: ["Nam", "Sofia"],
    introEn:
      "Scanning the QR code at the municipal bike rack near the plaza, Nam and Sofia unlocked two bright blue city bicycles for a breezy afternoon ride. They adjusted the saddles, tested the hand brakes, and merged onto the paved cycling lane running beside the river.",
    introVi:
      "Quét mã QR tại trạm xe đạp công cộng gần quảng trường, Nam và Sofia mở khóa hai chiếc xe màu xanh sáng cho buổi chiều dạo gió. Cả hai chỉnh lại yên xe, thử phanh tay rồi nhập vào làn đường dành riêng cho xe đạp chạy dọc bờ sông.",
    outroEn:
      "Returning the bikes to a docking station outside the botanical garden left them energized without spending more than pocket change.",
    outroVi:
      "Trả xe lại trạm khóa ngay trước cổng vườn bách thảo giúp cả hai tràn đầy năng lượng mà chỉ tốn vài đồng lẻ.",
  },
  {
    topic: "Transport & Public Places",
    emoji: "🏙️",
    titleEn: "Walking Loop Past Historic City Landmarks",
    titleVi: "Tản bộ qua những địa danh lịch sử giữa lòng phố",
    speakers: ["Lan", "Oliver"],
    introEn:
      "Meeting beneath the vaulted ceiling of the old central post office, Lan and Oliver mapped out a two-hour walking loop on a folded tourist brochure. Their route connected the stone cathedral square, the neoclassical opera house, and the shaded courtyard of city hall.",
    introVi:
      "Hẹn gặp nhau dưới mái vòm rộng của bưu điện trung tâm cổ kính, Lan và Oliver vạch ra lộ trình đi bộ hai tiếng trên tấm bản đồ du lịch gấp gọn. Cung đường nối liền quảng trường nhà thờ đá, nhà hát lớn tân cổ điển và khoảng sân rợp bóng cây trước tòa thị chính.",
    outroEn:
      "By the time they paused at a fountain bench for iced coffee, their camera roll looked like a postcard set of the entire capital.",
    outroVi:
      "Đến lúc ngồi nghỉ bên ghế đá cạnh đài phun nước thưởng thức cà phê đá, kho ảnh của cả hai trông hệt như một bộ bưu thiếp thu nhỏ của cả thành phố.",
  },

  // ======================== HEALTH, BODY & MEDICAL (10 stories) ========================
  {
    topic: "Health, Body & Medical",
    emoji: "🩺",
    titleEn: "Annual Checkup at the Neighborhood Clinic",
    titleVi: "Khám sức khỏe định kỳ tại phòng khám khu phố",
    speakers: ["Hoa", "Dr. Daniel"],
    introEn:
      "Sitting on the paper-lined exam table, Hoa rolled up her sleeve while Dr. Daniel wrapped the blood pressure cuff snugly around her upper arm. Next came a careful listen to her lungs and heartbeat with a cold stethoscope, followed by a calm review of her annual blood test chart.",
    introVi:
      "Ngồi trên giường khám trải giấy sạch, Hoa xắn tay áo lên để bác sĩ Daniel quấn vòng đo huyết áp gọn gàng quanh bắp tay. Tiếp đó là bước nghe phổi và nhịp tim kỹ lưỡng bằng ống nghe lạnh mát, rồi hai người cùng xem bảng kết quả xét nghiệm máu định kỳ.",
    outroEn:
      "Hearing that every vital sign looked strong reminded Hoa why preventive checkups beat waiting for symptoms.",
    outroVi:
      "Nghe bác sĩ báo mọi chỉ số sinh tồn đều ổn định giúp Hoa càng thấm thía rằng khám phòng ngừa luôn tốt hơn chờ có triệu chứng mới đi viện.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "🤒",
    titleEn: "Waiting Out a Stubborn Seasonal Cold",
    titleVi: "Nghỉ ngơi vượt qua cơn cảm lạnh kéo dài",
    speakers: ["Tuan", "Linh"],
    introEn:
      "A scratchy sore throat and stuffy nose forced Tuan to stay bundled under a quilt while Linh checked his forehead with a digital thermometer. She set a mug of warm ginger-honey tea, a box of soft tissues, and eucalyptus lozenges neatly on the bedside nightstand.",
    introVi:
      "Cơn đau rát họng và nghẹt mũi khiến Tuấn phải trùm chăn nghỉ ngơi trong lúc Linh dùng nhiệt kế điện tử đo trán cho anh. Cô đặt sẵn ly trà gừng mật ong ấm, hộp khăn giấy mềm và vài viên ngậm khuynh diệp gọn gàng trên tủ đầu giường.",
    outroEn:
      "Two quiet days of hydration and deep naps did far more for Tuan's recovery than trying to power through work.",
    outroVi:
      "Hai ngày yên tĩnh uống đủ nước và ngủ sâu đã giúp Tuấn hồi phục nhanh hơn nhiều so với việc cố gắng gượng làm việc.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "🩹",
    titleEn: "Tending a Mild Ankle Sprain After a Trail Run",
    titleVi: "Chăm sóc cổ chân bong gân nhẹ sau buổi chạy bộ",
    speakers: ["Phuc", "Sam"],
    introEn:
      "When Phuc misstepped on a loose tree root and twisted his right ankle, Sam helped him hobble back to the bench and examine the swelling. At home, they applied a cloth-wrapped ice pack for fifteen minutes before wrapping an elastic compression bandage gently around the joint.",
    introVi:
      "Khi Phúc hụt chân trên rễ cây trồi lên và bị trẹo cổ chân phải, Sam dìu anh về băng ghế gần đó để kiểm tra vết sưng. Về tới nhà, cả hai chườm túi đá bọc khăn trong mười lăm phút rồi quấn băng thun cố định nhẹ nhàng quanh khớp cổ chân.",
    outroEn:
      "Elevating the foot on two firm pillows kept the throbbing down and put Phuc back on steady footing within a week.",
    outroVi:
      "Kê cao chân trên hai chiếc gối chắc chắn giúp giảm đau nhức rõ rệt và giúp Phúc đi lại vững vàng trở lại chỉ sau một tuần.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "🧰",
    titleEn: "Restocking the Family First-Aid Kit",
    titleVi: "Kiểm tra và bổ sung hộp sơ cứu gia đình",
    speakers: ["Quynh", "Hannah"],
    introEn:
      "Spreading the red plastic first-aid box open on the dining table, Quynh and Hannah sorted through sterile gauze pads, antiseptic wipes, tweezers, and waterproof bandages. They tossed two expired ointments and added fresh saline eye wash and a small pair of medical scissors.",
    introVi:
      "Mở hộp sơ cứu màu đỏ trên bàn ăn, Quỳnh và Hannah phân loại từng gói gạc vô trùng, khăn sát khuẩn, nhíp và băng dán chống thấm. Hai người bỏ đi hai tuýp thuốc mỡ quá hạn rồi bổ sung nước muối sinh lý nhỏ mắt cùng một chiếc kéo y tế nhỏ.",
    outroEn:
      "Snapping the organized kit shut gave them confidence that minor scrapes or burns at home could be handled right away.",
    outroVi:
      "Đóng nắp chiếc hộp gọn gàng giúp cả hai yên tâm rằng những vết trầy xước hay bỏng nhẹ trong nhà đều có thể xử lý ngay lập tức.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "🦴",
    titleEn: "Reviewing Human Anatomy Before Lab Practical",
    titleVi: "Ôn tập giải phẫu cơ thể người trước giờ thực hành",
    speakers: ["Duc", "Clara"],
    introEn:
      "Standing beside a life-size classroom skeleton model, Duc and Clara quizzed each other on the collarbone, ribcage, vertebrae, and major leg tendons. Whenever one mixed up a wrist bone or shoulder muscle, the other pointed directly to the diagram to lock the name in memory.",
    introVi:
      "Đứng cạnh mô hình bộ xương người kích thước thật trong phòng học, Đức và Clara đố nhau tên xương đòn, lồng ngực, đốt sống và các gân chân chính. Mỗi khi một người nhầm xương cổ tay hay nhóm cơ vai, người kia lập tức chỉ vào sơ đồ để khắc sâu tên gọi.",
    outroEn:
      "Connecting every anatomical term to real body movement turned a dry memorization list into something surprisingly intuitive.",
    outroVi:
      "Gắn từng thuật ngữ giải phẫu với chuyển động thực tế của cơ thể đã biến danh sách học thuộc khô khan thành kiến thức vô cùng trực quan.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "🦷",
    titleEn: "Six-Month Cleaning at the Dental Clinic",
    titleVi: "Lấy cao răng định kỳ sáu tháng tại phòng nha",
    speakers: ["Thao", "Dr. Leo"],
    introEn:
      "Thao leaned back in the cushioned dental chair under the bright overhead light while Dr. Leo checked her gums and back molars with a tiny angled mirror. After a quick ultrasonic scaling and gentle polish, he demonstrated an easier flossing angle for tight spaces between teeth.",
    introVi:
      "Thảo ngả người trên ghế nha khoa êm ái dưới ánh đèn trắng sáng trong khi bác sĩ Leo dùng chiếc gương nhỏ kiểm tra nướu và răng hàm trong. Sau bước lấy cao răng bằng sóng siêu âm và đánh bóng nhẹ nhàng, bác sĩ hướng dẫn cô góc dùng chỉ nha khoa thuận tiện hơn cho các kẽ răng khít.",
    outroEn:
      "Leaving with zero cavities and spotless enamel made Thao smile wide all the way to the bus stop.",
    outroVi:
      "Rời phòng khám mà không có chiếc răng sâu nào cùng men răng sạch bóng khiến Thảo mỉm cười rạng rỡ suốt dọc đường ra trạm xe buýt.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "🧘",
    titleEn: "Morning Mobility Stretch for Stiff Shoulders",
    titleVi: "Bài giãn cơ buổi sáng cho đôi vai cứng mỏi",
    speakers: ["Minh"],
    introEn:
      "After weeks of hunching over a laptop left his neck and lower back aching, Minh unrolled a textured exercise mat beside the sunlit balcony door. Moving slowly through shoulder rolls, spine twists, and deep diaphragmatic breaths, he felt tight knots along his upper back begin to release.",
    introVi:
      "Sau nhiều tuần khom lưng trước máy tính khiến cổ và thắt lưng đau mỏi, Minh trải thảm tập bên cánh cửa ban công đầy nắng. Chầm chậm thực hiện các động tác xoay vai, vặn cột sống và hít thở sâu bằng cơ hoành, anh cảm nhận những điểm căng cứng dọc lưng trên dần thả lỏng.",
    outroEn:
      "Just fifteen unhurried minutes of stretching every morning brought more energy than a double espresso.",
    outroVi:
      "Chỉ mười lăm phút giãn cơ thong thả mỗi sáng mang lại nguồn năng lượng dồi dào hơn cả một ly cà phê đặc.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "💊",
    titleEn: "Checking Dosage Instructions at the Pharmacy",
    titleVi: "Hỏi kỹ hướng dẫn dùng thuốc tại hiệu thuốc",
    speakers: ["Vy", "Pharmacist Mai"],
    introEn:
      "Handing her clinic prescription across the spotless pharmacy counter, Vy asked Pharmacist Mai to walk through each label carefully. Together they circled which tablets needed to be taken after meals, noted possible drowsiness, and confirmed there were no conflicts with her daily vitamins.",
    introVi:
      "Đưa đơn thuốc của phòng khám qua quầy dược phẩm sáng sạch, Vy nhờ dược sĩ Mai giải thích cẩn thận từng nhãn thuốc. Hai người cùng khoanh tròn loại viên nào cần uống sau bữa ăn, lưu ý tác dụng gây buồn ngủ và xác nhận không tương tác với vitamin hằng ngày của cô.",
    outroEn:
      "Writing exact morning and evening times on the pill sleeve removed all guesswork once Vy got home.",
    outroVi:
      "Ghi rõ giờ uống sáng và tối ngay trên túi thuốc giúp Vy hoàn toàn không còn băn khoăn khi về đến nhà.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "🏋️",
    titleEn: "Steady Progress in Knee Physiotherapy",
    titleVi: "Tiến triển đều đặn trong buổi vật lý trị liệu đầu gối",
    speakers: ["Khang", "Ben"],
    introEn:
      "Inside the sunlit physical therapy studio, Ben looped a green resistance band around Khang's legs to guide slow, controlled knee extensions. They tracked joint stability and muscle balance with each repetition, stopping right before any sharp discomfort could appear.",
    introVi:
      "Trong phòng vật lý trị liệu ngập nắng, Ben vòng dây kháng lực màu xanh quanh chân Khang để hướng dẫn các nhịp duỗi gối chậm và có kiểm soát. Cả hai theo dõi độ vững của khớp và sự cân bằng cơ qua từng lần tập, dừng lại ngay trước khi xuất hiện cảm giác đau nhói.",
    outroEn:
      "Climbing the clinic stairs afterward without a single twinge proved how powerfully patient rehabilitation pays off.",
    outroVi:
      "Bước lên cầu thang phòng khám sau buổi tập mà không còn chút nhói đau nào chứng minh sự kiên trì phục hồi chức năng đáng giá đến nhường nào.",
  },
  {
    topic: "Health, Body & Medical",
    emoji: "😴",
    titleEn: "Resetting Sleep Habits for Stronger Immunity",
    titleVi: "Thiết lập lại thói quen ngủ để tăng sức đề kháng",
    speakers: ["An"],
    introEn:
      "Tired of waking up groggy with dull headaches, An committed to dimming every screen an hour before bedtime and cooling his bedroom air. Swapping late-night scrolling for chamomile tea and ten pages of a paperback let his racing heart rate settle naturally by eleven.",
    introVi:
      "Mệt mỏi vì thức dậy trong trạng thái uể oải kèm cơn đau đầu âm ỉ, An quyết tâm tắt hết màn hình một tiếng trước giờ ngủ và giữ phòng mát thoáng. Thay thói quen lướt điện thoại khuya bằng tách trà hoa cúc và mười trang sách giấy giúp nhịp tim anh dịu lại tự nhiên trước mười một giờ.",
    outroEn:
      "After one consistent week of full rest, An's morning focus and overall stamina felt noticeably sharper.",
    outroVi:
      "Sau một tuần duy trì giấc ngủ trọn vẹn đều đặn, khả năng tập trung buổi sáng và sức bền cơ thể của An cải thiện rõ rệt.",
  },

  // ======================== OFFICE, STUDY & PERSONAL FINANCE (10 stories) ========================
  {
    topic: "Office, Study & Personal Finance",
    emoji: "📎",
    titleEn: "Restocking Stationery Before the New Quarter",
    titleVi: "Sắp xếp lại văn phòng phẩm trước quý làm việc mới",
    speakers: ["Linh", "Emma"],
    introEn:
      "Before Monday's kickoff meeting, Linh and Emma cleared the shared supply cabinet and sorted binder clips, sticky notes, gel pens, and color-coded folders into clear desktop trays. They labeled every hanging file neatly and refilled the stapler and tape dispenser so nothing would slow the team down.",
    introVi:
      "Trước cuộc họp khởi động đầu tuần, Linh và Emma dọn lại tủ đồ chung rồi phân loại kẹp bướm, giấy ghi chú, bút gel và bìa hồ sơ theo màu vào từng khay trong suốt. Hai người dán nhãn gọn gàng cho từng tập tài liệu treo và lắp thêm ghim bấm cùng cuộn băng keo để cả nhóm không bị gián đoạn công việc.",
    outroEn:
      "Stepping back to admire a spotless desk made even the busiest Monday morning feel calm and manageable.",
    outroVi:
      "Lùi lại ngắm góc làm việc tinh tươm khiến ngay cả sáng thứ Hai bận rộn nhất cũng trở nên nhẹ nhàng và dễ kiểm soát.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "🏦",
    titleEn: "Opening a First High-Yield Savings Account",
    titleVi: "Mở tài khoản tiết kiệm lãi suất cao đầu tiên",
    speakers: ["Nam", "Advisor Chloe"],
    introEn:
      "Seated at a quiet glass desk inside the neighborhood bank branch, Nam reviewed interest rates, minimum balance rules, and withdrawal terms with Advisor Chloe. After signing the digital deposit form, he linked his checking account to transfer a fixed portion of every monthly paycheck automatically.",
    introVi:
      "Ngồi tại bàn tư vấn kính yên tĩnh trong chi nhánh ngân hàng gần nhà, Nam cùng chuyên viên Chloe đối chiếu mức lãi suất, quy định số dư tối thiểu và điều khoản rút tiền. Sau khi ký biểu mẫu mở sổ điện tử, anh liên kết tài khoản thanh toán để tự động trích một phần cố định mỗi kỳ nhận lương.",
    outroEn:
      "Watching his emergency fund officially begin with that first deposit gave Nam a deep sense of financial relief.",
    outroVi:
      "Nhìn quỹ dự phòng của mình chính thức khởi đầu từ khoản gửi đầu tiên mang lại cho Nam cảm giác an tâm tài chính sâu sắc.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "📊",
    titleEn: "Balancing Monthly Bills Over Sunday Coffee",
    titleVi: "Cân đối hóa đơn hằng tháng bên ly cà phê Chủ nhật",
    speakers: ["Trang", "Lucas"],
    introEn:
      "With laptops open beside two mugs of black coffee, Trang and Lucas logged rent, electricity bills, groceries, and transit passes into their shared monthly budget sheet. Spotting three unused streaming subscriptions immediately freed up extra cash they could redirect toward travel savings.",
    introVi:
      "Mở máy tính xách tay cạnh hai tách cà phê đen, Trang và Lucas nhập tiền thuê nhà, hóa đơn điện, thực phẩm và vé xe hằng tháng vào bảng ngân sách chung. Việc phát hiện ra ba gói dịch vụ giải trí không còn dùng tới lập tức giúp họ tiết kiệm thêm một khoản để chuyển sang quỹ du lịch.",
    outroEn:
      "Turning money talk into a relaxed thirty-minute weekly habit removed all end-of-month surprises.",
    outroVi:
      "Biến việc rà soát chi tiêu thành thói quen thư thả ba mươi phút mỗi tuần đã xóa bỏ hoàn toàn những khoản bất ngờ cuối tháng.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "📝",
    titleEn: "Taking Crisp Notes in the Amphitheater Lecture",
    titleVi: "Ghi chép mạch lạc trong giảng đường lớn",
    speakers: ["Huy", "Maya"],
    introEn:
      "Rows of students filled the tiered university lecture hall as the economics professor projected real-world inflation charts onto the wide screen. Huy outlined core formulas in his spiral notebook while Maya highlighted textbook citations to double-check during office hours.",
    introVi:
      "Các dãy ghế trong giảng đường đại học kín chỗ khi giáo sư kinh tế chiếu biểu đồ lạm phát thực tế lên màn hình lớn. Huy tóm tắt các công thức cốt lõi vào cuốn sổ lò xo còn Maya đánh dấu những đoạn trích giáo trình để hỏi lại trong giờ tiếp sinh viên.",
    outroEn:
      "Comparing their summaries for five minutes in the hallway locked the toughest concepts right into memory.",
    outroVi:
      "So sánh lại bản tóm tắt trong năm phút ngoài hành lang giúp cả hai ghi nhớ ngay những khái niệm hóc búa nhất.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "🧪",
    titleEn: "Precision Measurements in the Chemistry Lab",
    titleVi: "Đo đạc chính xác trong phòng thí nghiệm hóa học",
    speakers: ["Duc", "Noah"],
    introEn:
      "Slipping on safety goggles and white lab coats, Duc and Noah measured clear liquid reagents carefully into tall glass beakers using a graduated pipette. As the mixture shifted to pale violet over the warm plate, Noah recorded every timestamp and temperature reading in their lab manual.",
    introVi:
      "Đeo kính bảo hộ và khoác áo choàng trắng, Đức và Noah dùng ống hút chia vạch đong từng lượng dung dịch trong suốt vào cốc thủy tinh cao. Khi hỗn hợp chuyển sang sắc tím nhạt trên bếp gia nhiệt, Noah ghi lại đầy đủ từng mốc thời gian và nhiệt độ vào sổ thí nghiệm.",
    outroEn:
      "Matching their theoretical curve within half a percent earned a rare approving nod from the teaching assistant.",
    outroVi:
      "Kết quả thực nghiệm khớp với đồ thị lý thuyết sai lệch chưa tới nửa phần trăm đã mang về cái gật đầu khen ngợi hiếm hoi từ trợ giảng.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "💳",
    titleEn: "Auditing a Credit Card Statement Line by Line",
    titleVi: "Đối soát sao kê thẻ tín dụng từng dòng một",
    speakers: ["Mai"],
    introEn:
      "Every Friday before the billing cycle closed, Mai opened her banking app and matched each credit card transaction against her saved paper and email receipts. After verifying her cashback points and spotting no duplicate charges, she scheduled full payment before the due date to avoid interest fees.",
    introVi:
      "Mỗi thứ Sáu trước ngày chốt sao kê, Mai mở ứng dụng ngân hàng và đối chiếu từng giao dịch thẻ tín dụng với hóa đơn giấy lẫn biên lai email đã lưu. Sau khi kiểm tra điểm hoàn tiền và chắc chắn không có khoản trừ trùng, cô đặt lịch thanh toán toàn bộ dư nợ trước hạn để tránh phí lãi suất.",
    outroEn:
      "Treating a credit card like debit kept Mai's credit score climbing while earning steady rewards all year.",
    outroVi:
      "Sử dụng thẻ tín dụng kỷ luật như thẻ ghi nợ giúp điểm tín dụng của Mai tăng đều mà vẫn tích lũy ưu đãi quanh năm.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "🗂️",
    titleEn: "Assembling Handouts Before the Client Briefing",
    titleVi: "Chuẩn bị tài liệu trước buổi họp với khách hàng",
    speakers: ["Phuc", "Sofia"],
    introEn:
      "Ten minutes before the quarterly review, Phuc loaded crisp heavy paper into the office printer while Sofia collated twelve sets of bound financial summaries. They arranged whiteboard markers, fresh notepads, and glasses of chilled water along the polished conference table.",
    introVi:
      "Mười phút trước buổi báo cáo quý, Phúc nạp giấy in dày mịn vào máy in văn phòng còn Sofia sắp xếp mười hai bộ tóm tắt tài chính đóng gáy gọn gàng. Cả hai bày bút viết bảng, sổ ghi chú mới và những ly nước mát dọc theo chiếc bàn họp sáng bóng.",
    outroEn:
      "When the clients walked in early, the poised room setup set a confident tone before the first slide even appeared.",
    outroVi:
      "Khi khách hàng đến sớm hơn dự kiến, không gian phòng họp chỉn chu đã tạo ấn tượng chuyên nghiệp ngay cả trước khi trang trình chiếu đầu tiên hiện lên.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "📖",
    titleEn: "Final Exam Study Sprint in Room 3B",
    titleVi: "Buổi ôn thi cuối kỳ tập trung tại phòng học 3B",
    speakers: ["Quynh", "Sam"],
    introEn:
      "Booking a glass-walled campus study room for the afternoon, Quynh and Sam covered the whiteboard with clean timelines, accounting ratios, and color-coded mind maps. They set a forty-five-minute countdown timer for timed practice essays, taking brisk water breaks between each round.",
    introVi:
      "Đặt trước một phòng tự học vách kính trong khuôn viên trường suốt buổi chiều, Quỳnh và Sam phủ kín bảng trắng bằng các mốc thời gian, chỉ số kế toán và sơ đồ tư duy phân màu. Hai người bấm đồng hồ bốn mươi lăm phút để luyện viết bài luận đúng giờ, xen kẽ những quãng nghỉ uống nước ngắn giữa mỗi vòng.",
    outroEn:
      "Walking out with wiped boards and crisp revision cards made the upcoming exam feel far less intimidating.",
    outroVi:
      "Rời phòng học với tấm bảng đã xóa sạch và xấp thẻ ôn tập cô đọng khiến kỳ thi sắp tới bớt áp lực đi rất nhiều.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "🧾",
    titleEn: "Organizing Freelance Invoices Ahead of Tax Season",
    titleVi: "Sắp xếp hóa đơn tự do trước mùa quyết toán thuế",
    speakers: ["Tuan"],
    introEn:
      "Instead of scrambling in April, Tuan spent a calm Saturday morning scanning client invoices, workspace receipts, and equipment warranties into cloud folders sorted by quarter. Calculating his deductible business expenses in one clean ledger showed exactly how much to leave untouched in his tax reserve.",
    introVi:
      "Thay vì cuống cuồng chạy đua vào tháng Tư, Tuấn dành một sáng thứ Bảy thư thả để quét hóa đơn khách hàng, biên lai thuê chỗ làm việc và phiếu bảo hành thiết bị vào các thư mục đám mây chia theo quý. Tổng hợp khoản chi phí hợp lệ trong một sổ cái rõ ràng giúp anh biết chính xác số tiền cần giữ nguyên trong quỹ nộp thuế.",
    outroEn:
      "Closing the spreadsheet ahead of schedule proved that tidy bookkeeping buys peace of mind as much as money.",
    outroVi:
      "Đóng bảng tính trước thời hạn chứng minh rằng sổ sách ngăn nắp mang lại sự nhẹ nhõm quý giá chẳng kém tiền bạc.",
  },
  {
    topic: "Office, Study & Personal Finance",
    emoji: "🎓",
    titleEn: "Tossing Caps Outside the Graduation Auditorium",
    titleVi: "Tung mũ cử nhân trước hội trường lễ tốt nghiệp",
    speakers: ["Hoa", "Oliver"],
    introEn:
      "Adjusting each other's navy graduation gowns and bright tassels outside the brick university hall, Hoa and Oliver laughed at how quickly four years of seminars and late-night essays had flown by. Holding rolled diplomas wrapped in crimson ribbon, they posed beneath the courtyard oak trees with proud families cheering nearby.",
    introVi:
      "Chỉnh lại áo lễ tốt nghiệp màu xanh đậm và tua mũ cho nhau bên ngoài hội trường gạch đỏ của trường đại học, Hoa và Oliver bật cười khi thấy bốn năm học chuyên đề và thức khuya viết tiểu luận trôi qua thật nhanh. Cầm tấm bằng cuộn buộc ruy băng đỏ thắm, cả hai chụp ảnh dưới tán sồi giữa sân trường trong tiếng reo hò tự hào của gia đình.",
    outroEn:
      "As dozens of mortarboards soared into the blue sky, their next chapter felt wide open and full of promise.",
    outroVi:
      "Khi hàng chục chiếc mũ cử nhân tung cao lên nền trời xanh, chặng đường mới phía trước mở ra rộng lớn và tràn đầy hứa hẹn.",
  },
];

export const BATCH11_BRIDGES: Record<
  | "Transport & Public Places"
  | "Health, Body & Medical"
  | "Office, Study & Personal Finance",
  StoryBridge[]
> = {
  "Transport & Public Places": [
    {
      en: "Checking the departures screen right before heading to the gate, I noted:",
      vi: "Liếc nhìn bảng giờ khởi hành ngay trước khi tiến về cửa ra máy bay, tôi lưu ý:",
    },
    {
      en: "Scanning the transit map on the sunlit metro platform, my friend pointed out:",
      vi: "Xem lướt bản đồ tuyến tàu trên sân ga ngập nắng, bạn tôi chỉ ra:",
    },
    {
      en: "Before turning the ignition for our long highway drive, we double-checked:",
      vi: "Trước khi nổ máy bắt đầu chặng đường cao tốc dài, chúng tôi kiểm tra lại:",
    },
    {
      en: "Strolling quietly through the echoing museum hall, our guide mentioned:",
      vi: "Tản bộ chậm rãi qua sảnh bảo tàng vang vọng, hướng dẫn viên nhắc rằng:",
    },
    {
      en: "Leaning over the breezy upper deck railing of the harbor ferry, she remarked:",
      vi: "Tựa tay lên lan can tầng trên lộng gió của chuyến phà vịnh, cô ấy nhận xét:",
    },
    {
      en: "Tucking our tickets safely into our front pockets at the railway station, he said:",
      vi: "Cất gọn vé tàu vào túi áo trước tại nhà ga, anh ấy nói:",
    },
    {
      en: "Waiting under the glass canopy at the central bus stop, a commuter reminded us:",
      vi: "Đứng đợi dưới mái kính tại trạm xe buýt trung tâm, một hành khách nhắc chúng tôi:",
    },
    {
      en: "Pausing by the stone fountain in the historic city square, we noticed:",
      vi: "Dừng chân bên đài phun nước bằng đá ở quảng trường cổ, chúng tôi để ý thấy:",
    },
    {
      en: "Adjusting our helmets before pedaling onto the riverside bike path, I added:",
      vi: "Chỉnh lại mũ bảo hiểm trước khi đạp vào làn xe đạp ven sông, tôi nói thêm:",
    },
    {
      en: "Whispering near the towering oak shelves of the public library, she explained:",
      vi: "Nói khẽ bên những giá sách gỗ sồi cao vút của thư viện công cộng, cô ấy giải thích:",
    },
    {
      en: "Rolling our suitcases past the airport baggage claim carousel, we realized:",
      vi: "Kéo va li đi qua băng chuyền nhận hành lý tại sân bay, chúng tôi chợt nhận ra:",
    },
    {
      en: "Looking down over city landmarks from the top deck of the bus, he grinned and said:",
      vi: "Ngắm nhìn các địa danh thành phố từ tầng trên xe buýt, anh ấy cười tươi bảo:",
    },
  ],
  "Health, Body & Medical": [
    {
      en: "Reviewing the routine checkup chart in the bright clinic room, the doctor explained:",
      vi: "Xem lại bảng kết quả khám định kỳ trong phòng khám sáng sủa, bác sĩ giải thích:",
    },
    {
      en: "Taking a slow, steady breath while wrapping the compression bandage, she advised:",
      vi: "Hít một hơi thật chậm trong lúc quấn băng thun cố định, cô ấy khuyên:",
    },
    {
      en: "Reading the medicine label carefully at the pharmacy counter, I made sure to remember:",
      vi: "Đọc kỹ nhãn thuốc tại quầy dược phẩm, tôi ghi nhớ cẩn thận rằng:",
    },
    {
      en: "Sorting bandages and antiseptic wipes into our first-aid kit, we double-checked:",
      vi: "Sắp xếp băng gạc và khăn sát khuẩn vào hộp sơ cứu, chúng tôi kiểm tra kỹ:",
    },
    {
      en: "Tracing the joints and muscle groups on the anatomy diagram, my study partner noted:",
      vi: "Chỉ theo các khớp và nhóm cơ trên sơ đồ giải phẫu, bạn học cùng tôi lưu ý:",
    },
    {
      en: "Sipping warm ginger tea while resting off a stubborn cold, he admitted:",
      vi: "Nhấp ngụm trà gừng ấm trong lúc nghỉ ngơi cho khỏi cơn cảm lạnh, anh ấy thừa nhận:",
    },
    {
      en: "Stretching stiff shoulders beside the sunlit window after waking up, I realized:",
      vi: "Giãn đôi vai cứng mỏi bên khung cửa ngập nắng sau khi thức dậy, tôi nhận ra:",
    },
    {
      en: "Listening closely to our physical therapist's recovery pointers, we learned:",
      vi: "Lắng nghe kỹ những hướng dẫn phục hồi của chuyên viên vật lý trị liệu, chúng tôi hiểu ra:",
    },
    {
      en: "Checking my posture and daily hydration habits during a busy week, I reminded myself:",
      vi: "Tự kiểm tra tư thế ngồi và lượng nước uống mỗi ngày giữa tuần bận rộn, tôi tự nhắc:",
    },
    {
      en: "Stepping out of the dental clinic with a clean bill of health, she smiled and said:",
      vi: "Bước ra khỏi phòng khám nha khoa với kết quả hoàn toàn ổn định, cô ấy mỉm cười nói:",
    },
    {
      en: "Tracking how seven full hours of sleep transformed my energy, I noticed:",
      vi: "Theo dõi cách bảy tiếng ngủ trọn vẹn thay đổi mức năng lượng của mình, tôi thấy rõ:",
    },
    {
      en: "Keeping a calm eye on minor symptoms before they grow worse, the nurse emphasized:",
      vi: "Theo dõi bình tĩnh các triệu chứng nhẹ trước khi chúng trở nặng, y tá nhấn mạnh:",
    },
  ],
  "Office, Study & Personal Finance": [
    {
      en: "Reviewing our monthly budget spreadsheet over Sunday coffee, we discovered:",
      vi: "Rà soát bảng ngân sách hằng tháng bên ly cà phê Chủ nhật, chúng tôi phát hiện:",
    },
    {
      en: "Comparing interest rates and savings terms at the bank desk, the advisor clarified:",
      vi: "So sánh mức lãi suất và điều khoản tiết kiệm tại quầy ngân hàng, chuyên viên làm rõ:",
    },
    {
      en: "Sorting fresh folders, highlighters, and paper clips across the desk, she remarked:",
      vi: "Sắp xếp bìa hồ sơ, bút dạ quang và kẹp giấy mới trên mặt bàn, cô ấy nhận xét:",
    },
    {
      en: "Comparing lecture outlines right outside the crowded university hall, my classmate said:",
      vi: "Đối chiếu đề cương bài giảng ngay ngoài giảng đường đông đúc, bạn cùng lớp nói:",
    },
    {
      en: "Checking every credit card transaction before the billing due date, I realized:",
      vi: "Kiểm tra từng giao dịch thẻ tín dụng trước ngày đến hạn thanh toán, tôi nhận ra:",
    },
    {
      en: "Logging reaction measurements neatly in our chemistry lab notebook, he pointed out:",
      vi: "Ghi chép gọn gàng số liệu phản ứng vào sổ phòng thí nghiệm hóa học, anh ấy chỉ ra:",
    },
    {
      en: "Stapling printed financial handouts right before the client pitch, we agreed:",
      vi: "Bấm ghim các bản tóm tắt tài chính ngay trước buổi gặp khách hàng, chúng tôi đồng tình:",
    },
    {
      en: "Mapping key formulas on the study-room whiteboard before finals, she suggested:",
      vi: "Vẽ sơ đồ các công thức trọng tâm lên bảng phòng tự học trước kỳ thi, cô ấy gợi ý:",
    },
    {
      en: "Filing quarterly receipts and freelance invoices into labeled folders, I noted:",
      vi: "Lưu hóa đơn quý và biên lai công việc tự do vào các thư mục gắn nhãn, tôi ghi chú:",
    },
    {
      en: "Setting up an automatic transfer from paycheck to emergency fund, he explained:",
      vi: "Thiết lập lệnh chuyển tiền tự động từ lương sang quỹ dự phòng, anh ấy giải thích:",
    },
    {
      en: "Adjusting our graduation gowns outside the sunlit auditorium, we laughed and said:",
      vi: "Chỉnh lại áo lễ tốt nghiệp bên ngoài hội trường ngập nắng, chúng tôi bật cười bảo:",
    },
    {
      en: "Looking back at how small daily study and saving habits compound, I concluded:",
      vi: "Nhìn lại cách những thói quen học tập và tiết kiệm nhỏ mỗi ngày tích lũy, tôi kết luận:",
    },
  ],
};
