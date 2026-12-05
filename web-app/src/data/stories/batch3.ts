import { RawStoryEntry, StoryBridge } from "./types";

export const BATCH3_STORIES: RawStoryEntry[] = [
  // =========================================================================
  // LIGHT (21 stories)
  // =========================================================================
  {
    topic: "Light",
    emoji: "💡",
    titleEn: "The Crystal Chandelier Makeover",
    titleVi: "Màn nâng cấp đèn chùm pha lê",
    speakers: ["Clara", "Owen"],
    introEn:
      "After polishing every glass prism by hand, Clara and Owen stepped off the ladder to switch on their restored dining-room chandelier. A hundred tiny rainbows instantly danced across the freshly painted ceiling.",
    introVi:
      "Sau khi tự tay lau bóng từng viên lăng kính thủy tinh, Clara và Owen bước xuống thang rồi bật chiếc đèn chùm phòng ăn vừa phục chế. Cả trăm cầu vồng nhỏ lập tức nhảy múa khắp trần nhà mới sơn.",
    outroEn:
      "With the centerpiece glowing warmly above the table, the whole dining room finally felt ready for family dinners.",
    outroVi:
      "Khi tâm điểm rực sáng ấm áp phía trên bàn ăn, cả căn phòng cuối cùng cũng sẵn sàng cho những bữa cơm gia đình.",
  },
  {
    topic: "Light",
    emoji: "🔆",
    titleEn: "Setting the Dinner Party Dimmer",
    titleVi: "Chỉnh công tắc chiết áp cho tiệc tối",
    speakers: ["Hana", "Leo"],
    introEn:
      "Ten minutes before their guests arrived, Hana slid the new wall dimmer switch up and down while Leo checked the table from the hallway. Too bright felt like a clinic, yet too dim hid the food.",
    introVi:
      "Mười phút trước giờ khách tới, Hana kéo lên kéo xuống chiếc công tắc chiết áp mới lắp còn Leo đứng ngoài hành lang ngắm bàn ăn. Sáng quá thì giống phòng khám, mà tối quá lại chẳng nhìn rõ món ngon.",
    outroEn:
      "Stopping right at sixty percent gave the whole living room the effortless warm glow they wanted.",
    outroVi:
      "Dừng đúng mức sáu mươi phần trăm đã mang lại cho phòng khách thứ ánh sáng ấm áp tự nhiên đúng ý cả hai.",
  },
  {
    topic: "Light",
    emoji: "🛋️",
    titleEn: "The Reading Corner Floor Lamp",
    titleVi: "Chiếc đèn cây cho góc đọc sách",
    speakers: ["Nora", "Sam"],
    introEn:
      "Nora had spent weeks searching for an arched brass floor lamp tall enough to curve gracefully over her armchair. Once Sam tightened the heavy marble base, they angled the linen shade straight onto an open novel.",
    introVi:
      "Nora đã mất mấy tuần tìm một chiếc đèn cây cần cong bằng đồng đủ cao để vươn mềm mại qua ghế bành. Ngay khi Sam siết chặt chân đế đá cẩm thạch nặng trịch, cả hai chỉnh chao đèn vải lanh chiếu thẳng xuống trang sách đang mở.",
    outroEn:
      "That quiet corner soon became the most contested seat in the apartment every rainy evening.",
    outroVi:
      "Góc nhỏ yên tĩnh ấy chẳng mấy chốc trở thành chỗ ngồi được tranh giành nhiều nhất căn hộ mỗi tối trời mưa.",
  },
  {
    topic: "Light",
    emoji: "✨",
    titleEn: "Balcony Fairy Lights at Dusk",
    titleVi: "Giăng dây đèn cổ tích ngoài ban công lúc chạng vạng",
    speakers: ["Minh", "Tessa"],
    introEn:
      "Armed with clear clips and a tangled spool of warm fairy lights, Minh and Tessa carefully draped twinkling strands along their balcony railing. Every time a knot finally gave way, another meter of tiny bulbs lit up the potted herbs.",
    introVi:
      "Với mấy chiếc kẹp trong suốt và cuộn dây đèn cổ tích ánh vàng bị rối, Minh và Tessa cẩn thận giăng từng dải đèn lấp lánh dọc lan can ban công. Cứ mỗi khi gỡ xong một nút thắt, thêm một đoạn bóng đèn nhỏ lại bừng sáng bên mấy chậu cây gia vị.",
    outroEn:
      "By the time the city skyline darkened, their tiny balcony glowed like a cozy rooftop cafe.",
    outroVi:
      "Đến lúc đường chân trời thành phố tối hẳn, ban công nhỏ của họ lung linh chẳng khác gì một quán cà phê sân thượng ấm cúng.",
  },
  {
    topic: "Light",
    emoji: "🔦",
    titleEn: "Flashlight Ready for the Blackout",
    titleVi: "Đèn pin sẵn sàng giữa cơn mất điện",
    speakers: ["Eli", "Maya"],
    introEn:
      "A sharp clap of summer thunder knocked out the entire block, plunging Eli and Maya's apartment into sudden silence. Without panicking, Eli grabbed his rechargeable LED flashlight from the entryway drawer and bounced its bright beam off the ceiling.",
    introVi:
      "Một tiếng sấm mùa hè đanh gọn làm mất điện cả khu phố, nhấn chìm căn hộ của Eli và Maya trong sự im ắng đột ngột. Chẳng hề cuống quýt, Eli lấy ngay chiếc đèn pin LED sạc điện trong ngăn kéo cửa ra vào rồi chiếu luồng sáng mạnh lên trần nhà.",
    outroEn:
      "Instead of a stressful evening, the soft indirect glow turned the blackout into an impromptu board-game night.",
    outroVi:
      "Thay vì một buổi tối căng thẳng, ánh sáng gián tiếp dịu nhẹ lại biến cơn mất điện thành đêm chơi cờ đầy ngẫu hứng.",
  },
  {
    topic: "Light",
    emoji: "🏮",
    titleEn: "Three Pendant Lights Over the Island",
    titleVi: "Ba chiếc đèn thả trên đảo bếp",
    speakers: ["June", "Victor"],
    introEn:
      "Measuring twice with a yellow tape measure, June and Victor spaced three matte-black pendant lights evenly above their oak kitchen island. The hardest part was matching every braided cord to the exact same drop height.",
    introVi:
      "Đo đi đo lại hai lần bằng thước dây vàng, June và Victor căn đều ba chiếc đèn thả màu đen nhám phía trên đảo bếp gỗ sồi. Công đoạn khó nhất là chỉnh cả ba sợi dây dù sao cho độ dài rủ xuống khớp từng centimet.",
    outroEn:
      "When the warm filament bulbs flickered on, their kitchen instantly looked straight out of an interior magazine.",
    outroVi:
      "Khi những bóng đèn dây tóc ấm áp bật sáng, căn bếp của họ lập tức trông chẳng khác gì ảnh chụp tạp chí nội thất.",
  },
  {
    topic: "Light",
    emoji: "🕯️",
    titleEn: "Wall Sconces Down the Narrow Hallway",
    titleVi: "Đèn tường dọc hành lang hẹp",
    speakers: ["Linh", "Daniel"],
    introEn:
      "Their long apartment hallway had always felt shadowy, so Linh and Daniel mounted two frosted-glass wall sconces at eye level. Unlike bulky ceiling fixtures, the slim sconces washed the cream plaster walls in a gentle upward glow.",
    introVi:
      "Hành lang dài trong căn hộ vốn lúc nào cũng tối tăm, nên Linh và Daniel lắp thêm hai chiếc đèn tường kính mờ ngang tầm mắt. Khác với đèn trần cồng kềnh, hai chiếc đèn tường thanh mảnh hắt ánh sáng dịu nhẹ ngược lên mảng tường kem.",
    outroEn:
      "Walking from the front door to the living room suddenly felt welcoming even after a midnight shift.",
    outroVi:
      "Bước từ cửa chính vào phòng khách bỗng trở nên ấm áp dễ chịu ngay cả sau những ca làm muộn nửa đêm.",
  },
  {
    topic: "Light",
    emoji: "💻",
    titleEn: "Choosing the Right Desk Lamp",
    titleVi: "Chọn chiếc đèn bàn học vừa ý",
    speakers: ["Ben", "Chloe"],
    introEn:
      "Tired of screen glare and aching eyes during late-night study sessions, Ben brought Chloe along to test adjustable LED desk lamps. They checked color temperature modes, flexible swing arms, and shadow-free beam angles one by one.",
    introVi:
      "Chán ngấy cảnh màn hình chói lóa và mỏi mắt mỗi đêm thức khuya học bài, Ben rủ Chloe đi thử các mẫu đèn bàn LED chỉnh góc. Cả hai kiểm tra kỹ từng chế độ nhiệt độ màu, khớp tay xoay linh hoạt và góc chiếu không tạo bóng.",
    outroEn:
      "Back at his desk that evening, the crisp glare-free light made reading dense notes feel effortless.",
    outroVi:
      "Tối đó quay về bàn học, ánh sáng trong trẻo không chói khiến việc đọc tài liệu dày đặc nhẹ nhàng hẳn lên.",
  },
  {
    topic: "Light",
    emoji: "🌃",
    titleEn: "Evening Stroll Under Vintage Streetlamps",
    titleVi: "Dạo tối dưới hàng đèn đường cổ điển",
    speakers: ["Grace", "Noah"],
    introEn:
      "Right at twilight, a row of newly restored cast-iron streetlamps blinked awake along the riverside promenade. Grace and Noah slowed their pace as golden pools of light reflected softly across the damp cobblestones.",
    introVi:
      "Đúng lúc chạng vạng, dãy đèn đường bằng gang vừa được phục chế đồng loạt bật sáng dọc lối dạo ven sông. Grace và Noah bước chậm lại khi từng vệt sáng vàng óng phản chiếu êm dịu trên mặt đá cuội ẩm ướt.",
    outroEn:
      "Neither of them checked their watches once until the whole waterfront walk was behind them.",
    outroVi:
      "Cả hai chẳng một lần nhìn đồng hồ cho tới khi đi hết trọn con đường ven sông.",
  },
  {
    topic: "Light",
    emoji: "🚗",
    titleEn: "Swapping a Dim Car Headlight Bulb",
    titleVi: "Thay bóng đèn pha ô tô bị mờ",
    speakers: ["Marco", "Eva"],
    introEn:
      "Before driving up the winding coastal highway at dusk, Marco noticed their passenger-side headlight shining far dimmer than the other. Popping the hood in the driveway, Eva held a pocket work light while he clipped in a fresh halogen bulb.",
    introVi:
      "Trước khi lái xe lên cung đường ven biển quanh co lúc chiều tà, Marco phát hiện đèn pha bên ghế phụ tối hơn hẳn bên còn lại. Mở nắp ca-pô ngay sân trước, Eva soi đèn cầm tay để anh cài bóng halogen mới vào khớp.",
    outroEn:
      "Two crisp, balanced beams cut cleanly through the evening mist the moment they turned onto the highway.",
    outroVi:
      "Hai luồng sáng sắc nét và cân đều lập tức rẽ tan làn sương chiều ngay khi xe nhập vào quốc lộ.",
  },
  {
    topic: "Light",
    emoji: "⚡",
    titleEn: "Taming the Flickering Ceiling Light",
    titleVi: "Xử lý chiếc đèn trần hay nhấp nháy",
    speakers: ["Kai", "Rachel"],
    introEn:
      "Every time Rachel tried to focus on a spreadsheet, the kitchen ceiling light gave an annoying staccato flicker. After flipping the circuit breaker off, Kai climbed up, swapped the aging ballast for an LED panel, and tightened a loose wire nut.",
    introVi:
      "Cứ hễ Rachel tập trung vào bảng tính là chiếc đèn trần phòng bếp lại nhấp nháy liên hồi đầy khó chịu. Sau khi ngắt cầu dao điện, Kai trèo lên thay chấn lưu cũ bằng tấm đèn LED mới và siết chặt lại đầu nối dây bị lỏng.",
    outroEn:
      "Silence and steady brightness returned in one click, saving both their nerves and their monthly electric bill.",
    outroVi:
      "Sự yên tĩnh và ánh sáng ổn định trở lại chỉ sau một tiếng tách, vừa đỡ nhức đầu vừa tiết kiệm tiền điện hàng tháng.",
  },
  {
    topic: "Light",
    emoji: "🌈",
    titleEn: "Warm White vs. Cool Daylight Bulbs",
    titleVi: "Đèn ánh sáng vàng ấm hay trắng ban ngày",
    speakers: ["Phuong", "Liam"],
    introEn:
      "Standing in front of a dazzling hardware-store display wall, Phuong and Liam debated 2700K warm bulbs versus 5000K cool daylight LEDs. Each flip of the demo switches transformed the same sample paint swatch completely.",
    introVi:
      "Đứng trước bức tường trưng bày bóng đèn rực rỡ trong cửa hàng điện nước, Phương và Liam tranh luận giữa bóng vàng ấm 2700K và đèn LED trắng ban ngày 5000K. Mỗi lần bật công tắc thử, cùng một bảng màu sơn mẫu lại trông khác hẳn.",
    outroEn:
      "They left with warm bulbs for the bedrooms and crisp neutral LEDs for the workspace—problem solved without compromise.",
    outroVi:
      "Họ ra về với bóng vàng ấm cho phòng ngủ và LED trung tính sắc nét cho góc làm việc — vẹn cả đôi đường khỏi cần đắn đo.",
  },
  {
    topic: "Light",
    emoji: "🌿",
    titleEn: "Solar Lanterns Along the Garden Path",
    titleVi: "Đèn năng lượng mặt trời dọc lối vườn",
    speakers: ["Sophia", "Trung"],
    introEn:
      "To stop visitors from tripping on the uneven stepping stones after dark, Sophia and Trung staked eight sleek solar pathway lights beside the rosemary bushes. All afternoon the tiny top panels soaked up direct sunlight.",
    introVi:
      "Để khách khỏi vấp mấy phiến đá lát sân mấp mô khi trời tối, Sophia và Trung cắm tám chiếc đèn lối đi năng lượng mặt trời gọn đẹp cạnh bụi hương thảo. Suốt buổi chiều, những tấm pin nhỏ trên đỉnh đèn nạp đầy nắng.",
    outroEn:
      "Just after sunset, every lantern switched on automatically, outlining the garden path like a runway of warm stars.",
    outroVi:
      "Ngay sau hoàng hôn, từng chiếc đèn tự động bừng sáng, viền dọc lối vườn như một dải sao ấm áp.",
  },
  {
    topic: "Light",
    emoji: "🪜",
    titleEn: "Motion-Sensor Lights on the Stairs",
    titleVi: "Đèn cảm biến chuyển động trên cầu thang",
    speakers: ["David", "Yuki"],
    introEn:
      "Tired of fumbling for the upstairs switch in the dark for a midnight glass of water, David and Yuki stuck slim motion-sensor LED bars under every third stair tread. As soon as a foot touched the bottom step, a soft amber wave cascaded upward.",
    introVi:
      "Ngán cảnh mò mẫm tìm công tắc giữa đêm tối mỗi lần đi uống nước, David và Yuki dán mấy thanh LED cảm biến chuyển động siêu mỏng dưới mỗi ba bậc cầu thang. Vừa đặt chân lên bậc dưới cùng, một dải sáng hổ phách dịu nhẹ liền nối nhau bật sáng.",
    outroEn:
      "No blinding overhead glare, no stubbed toes, and no forgotten switches left burning until morning.",
    outroVi:
      "Không còn đèn trần chói mắt, không sợ vấp chân, mà cũng chẳng lo quên tắt đèn sáng tới tận sáng mai.",
  },
  {
    topic: "Light",
    emoji: "🎨",
    titleEn: "Aiming Gallery Track Spotlights",
    titleVi: "Căn chỉnh đèn rọi ray cho tường tranh",
    speakers: ["Elena", "Jack"],
    introEn:
      "After hanging six framed travel photographs along the living-room wall, Elena and Jack mounted a sleek matte-white track light overhead. Calling directions from the sofa, Elena guided Jack as he swiveled each miniature spotlight to erase glass reflections.",
    introVi:
      "Sau khi treo sáu bức ảnh du lịch đóng khung dọc tường phòng khách, Elena và Jack lắp thêm một thanh đèn rọi ray màu trắng nhám phía trên. Ngồi từ ghế sofa chỉ hướng, Elena nhờ Jack xoay từng đầu đèn rọi nhỏ sao cho hết bóng lóa trên mặt kính.",
    outroEn:
      "Suddenly their hallway felt less like a rental wall and more like a curated downtown gallery.",
    outroVi:
      "Bỗng chốc mảng tường nhà thuê chẳng khác nào một phòng triển lãm nghệ thuật được chăm chút giữa trung tâm.",
  },
  {
    topic: "Light",
    emoji: "⛺",
    titleEn: "Camping Lanterns in the Pine Forest",
    titleVi: "Đèn lồng cắm trại giữa rừng thông",
    speakers: ["Huy", "Megan"],
    introEn:
      "When cool mountain mist rolled across their campsite earlier than expected, Huy clipped a collapsible lantern to the tent ceiling hook while Megan adjusted her headlamp to cook soup. The gentle amber setting kept moths away from the zipper.",
    introVi:
      "Khi màn sương núi lành lạnh ùa qua bãi cắm trại sớm hơn dự kiến, Huy móc chiếc đèn lồng gấp gọn lên đỉnh lều còn Megan chỉnh đèn đội đầu để nấu súp. Chế độ ánh sáng hổ phách dịu nhẹ giúp bướm đêm không bu quanh khóa kéo.",
    outroEn:
      "Tucked inside their warm glowing dome, the dark pine forest outside felt peaceful rather than intimidating.",
    outroVi:
      "Nép mình trong mái lều rực sáng ấm áp, khu rừng thông tối thẫm bên ngoài bỗng hóa bình yên thay vì đáng sợ.",
  },
  {
    topic: "Light",
    emoji: "🏡",
    titleEn: "Replacing the Cracked Porch Light",
    titleVi: "Thay chao đèn hiên nhà bị nứt",
    speakers: ["Arthur", "Nina"],
    introEn:
      "A stray windblown branch had cracked the frosted glass globe on their front porch fixture, leaving the bare bulb exposed to rain. Arthur and Nina picked out a weatherproof bronze lantern with seeded glass that matched the house numbers.",
    introVi:
      "Một cành cây bay trong gió đã làm nứt chao kính mờ của chiếc đèn hiên trước, để lộ bóng đèn trần ra ngoài trời mưa. Arthur và Nina chọn mua chiếc đèn lồng đồng chống nước có kính hạt mưa ton-sur-ton với bảng số nhà.",
    outroEn:
      "That night, their freshly lit doorway stood out as the friendliest welcome on the entire street.",
    outroVi:
      "Tối hôm đó, bậc cửa sáng ấm nhà họ trở thành điểm chào đón thân thiện nhất cả con phố.",
  },
  {
    topic: "Light",
    emoji: "☕",
    titleEn: "Layered Lighting for a Corner Cafe",
    titleVi: "Thiết kế ánh sáng đa tầng cho quán cà phê góc phố",
    speakers: ["Trang", "Lucas"],
    introEn:
      "Before opening their neighborhood coffee shop, Trang and Lucas tested three layers of light together: bright task bulbs behind the espresso bar, woven rattan pendants over booths, and tiny wireless table lamps near the window.",
    introVi:
      "Trước ngày khai trương quán cà phê khu phố, Trang và Lucas thử phối hợp ba tầng ánh sáng: đèn chiếu sáng rõ sau quầy pha chế, đèn thả mây tre phía trên bàn ghế và đèn bàn không dây nhỏ xinh bên ô cửa kính.",
    outroEn:
      "Passersby already paused outside the glass window just to admire how inviting the glow looked from the sidewalk.",
    outroVi:
      "Khách đi ngang đã vội dừng chân bên ô kính chỉ để ngắm thứ ánh sáng ấm mời gọi tỏa ra từ bên trong.",
  },
  {
    topic: "Light",
    emoji: "🖥️",
    titleEn: "Bias Strip Lights Behind the Monitor",
    titleVi: "Dán dải đèn LED hắt tường sau màn hình",
    speakers: ["Alex", "Vy"],
    introEn:
      "Editing video late into the evening always left Alex squinting at a bright screen in a pitch-black room. Vy helped him peel and stick a soft USB bias LED strip along the back edge of his monitor to cast an even halo across the wall.",
    introVi:
      "Dựng video tới khuya lúc nào cũng khiến Alex phải nheo mắt nhìn màn hình sáng rực giữa căn phòng tối om. Vy phụ anh bóc keo dán dải đèn LED hắt tường chạy cổng USB dọc mép sau màn hình để tạo vầng sáng dịu đều lên tường.",
    outroEn:
      "Within ten minutes of editing, his eyes felt noticeably more relaxed and the desk setup looked cleaner than ever.",
    outroVi:
      "Chỉ sau mười phút dựng phim, mắt anh đỡ mỏi hẳn mà góc làm việc trông cũng gọn đẹp hơn bao giờ hết.",
  },
  {
    topic: "Light",
    emoji: "🏺",
    titleEn: "Treasure Hunting at the Vintage Lamp Market",
    titleVi: "Săn đèn cổ ở chợ đồ cũ cuối tuần",
    speakers: ["Claire", "Bao"],
    introEn:
      "Under a striped flea-market canopy, Claire spotted a stained-glass table lamp tucked behind stacks of old brass candlesticks. Bao tested the pull-chain switch on a portable battery pack, and the emerald and amber glass sprang to life.",
    introVi:
      "Dưới mái bạt kẻ sọc của khu chợ đồ cũ, Claire phát hiện một chiếc đèn bàn kính màu giấu sau chồng chân nến đồng cổ. Bao cắm thử vào bộ nguồn di động rồi kéo sợi xích công tắc, khiến mảng kính xanh ngọc và hổ phách bừng sáng rực rỡ.",
    outroEn:
      "Carrying the wrapped shade carefully home felt like rescuing a tiny piece of glowing history.",
    outroVi:
      "Nâng niu bọc chao đèn mang về nhà khiến họ thấy như vừa cứu được một mảnh ký ức biết phát sáng.",
  },
  {
    topic: "Light",
    emoji: "🔋",
    titleEn: "Upgrading Every Bulb to Energy-Saving LEDs",
    titleVi: "Thay toàn bộ bóng cũ sang đèn LED tiết kiệm điện",
    speakers: ["Hannah", "Minh"],
    introEn:
      "With a cardboard box of old incandescent bulbs piling up on the coffee table, Hannah and Minh went room by room swapping every socket to high-efficiency LEDs. Not only did the fixtures run far cooler, they reached full brightness without a single second of delay.",
    introVi:
      "Bên thùng các-tông đựng đầy bóng đèn sợi đốt cũ trên bàn trà, Hannah và Minh đi từng phòng thay toàn bộ đui đèn sang bóng LED tiết kiệm điện. Đèn không chỉ tỏa ít nhiệt hơn hẳn mà còn sáng rõ ngay lập tức không chút trễ nhịp.",
    outroEn:
      "When next month's utility statement arrived, the smaller number made that Saturday afternoon project pay for itself.",
    outroVi:
      "Khi hóa đơn tiền điện tháng sau gửi tới, con số giảm rõ rệt chứng minh buổi chiều thứ Bảy bỏ công hoàn toàn xứng đáng.",
  },

  // =========================================================================
  // BAGS (21 stories)
  // =========================================================================
  {
    topic: "Bags",
    emoji: "🧳",
    titleEn: "Packing a Carry-On for Five Days",
    titleVi: "Xếp hành lý xách tay cho chuyến đi năm ngày",
    speakers: ["Clara", "Owen"],
    introEn:
      "Determined to skip baggage claim on their coastal trip, Clara and Owen laid out five days of outfits beside one sleek hard-shell carry-on suitcase. Rolling every shirt tightly into compression cubes freed up just enough room for spare sneakers.",
    introVi:
      "Quyết tâm không ký gửi hành lý trong chuyến đi biển, Clara và Owen bày đủ quần áo cho năm ngày cạnh một chiếc vali xách tay vỏ cứng gọn nhẹ. Cuộn tròn từng chiếc áo vào túi nén giúp chừa vừa khít chỗ cho đôi giày thể thao dự phòng.",
    outroEn:
      "When the zipper glided shut on the first try without sitting on the lid, they celebrated with iced coffee.",
    outroVi:
      "Khi dây kéo trượt êm ru ngay lần đầu mà chẳng cần đè người lên nắp vali, cả hai vui mừng cụng ly cà phê đá.",
  },
  {
    topic: "Bags",
    emoji: "👜",
    titleEn: "The Structured Handbag for Pitch Day",
    titleVi: "Chiếc túi xách đứng phom cho ngày thuyết trình",
    speakers: ["Hana", "Leo"],
    introEn:
      "Before her biggest client presentation, Hana wanted a polished leather handbag that could hold a tablet, notebook, and cardholder without bulging out of shape. Leo checked the stitching and reinforced handles on three neutral colors before she picked deep espresso.",
    introVi:
      "Trước buổi thuyết trình quan trọng nhất với khách hàng, Hana muốn tìm một chiếc túi da đứng phom đựng vừa máy tính bảng, sổ tay và hộp danh thiếp mà không bị phồng. Leo kiểm tra đường may cùng quai xách gia cố trên ba tông màu trung tính trước khi cô chọn màu nâu cà phê đậm.",
    outroEn:
      "Walking into the conference room with everything organized inside gave her an instant boost of quiet confidence.",
    outroVi:
      "Bước vào phòng họp với mọi thứ ngăn nắp bên trong mang lại cho cô sự tự tin nhẹ nhàng ngay tức khắc.",
  },
  {
    topic: "Bags",
    emoji: "🎒",
    titleEn: "Taming the Daily Commuter Backpack",
    titleVi: "Sắp xếp lại ba lô đi làm mỗi ngày",
    speakers: ["Nora", "Sam"],
    introEn:
      "Nora's commuter backpack had become a black hole of tangled chargers, stray receipts, and loose pens. On Sunday night, Sam helped her sort every daily essential into the padded laptop sleeve, front organizer pockets, and side bottle holder.",
    introVi:
      "Chiếc ba lô đi làm của Nora lâu nay biến thành hố đen chứa đầy dây sạc rối tung, hóa đơn cũ và bút viết vứt lung tung. Tối Chủ nhật, Sam phụ cô xếp lại từng món thiết yếu vào ngăn chống sốc laptop, ngăn phụ mặt trước và túi đựng bình nước bên hông.",
    outroEn:
      "Monday morning's train commute felt half a kilogram lighter before she even left the platform.",
    outroVi:
      "Chuyến tàu đi làm sáng thứ Hai bỗng nhẹ đi như bớt hẳn nửa ký ngay từ khi cô còn đứng trên sân ga.",
  },
  {
    topic: "Bags",
    emoji: "🛍️",
    titleEn: "Canvas Tote Bags at the Sunday Market",
    titleVi: "Túi tote vải bố ở phiên chợ Chủ nhật",
    speakers: ["Minh", "Tessa"],
    introEn:
      "Never one to collect flimsy plastic sacks, Minh pulled three heavy-duty canvas tote bags from his coat pocket as they reached the farmers market. Tessa lined the widest gusseted tote with fresh baguettes, oranges, and a bunch of sunflowers.",
    introVi:
      "Không thích gom túi ni-lông mỏng manh, Minh rút ngay ba chiếc túi tote vải bố dày dặn từ túi áo khoác khi vừa tới chợ nông sản. Tessa xếp bánh mì baguette nóng, cam tươi và một bó hướng dương ngay ngắn vào chiếc túi đáy rộng nhất.",
    outroEn:
      "With sturdy cotton straps resting comfortably on their shoulders, carrying a whole week of produce felt effortless.",
    outroVi:
      "Với quai vải chắc chắn tựa êm trên vai, xách đủ rau củ cho cả tuần cũng thấy nhẹ tênh.",
  },
  {
    topic: "Bags",
    emoji: "👝",
    titleEn: "Hands-Free Crossbody at the Night Market",
    titleVi: "Túi đeo chéo rảnh tay dạo chợ đêm",
    speakers: ["Eli", "Maya"],
    introEn:
      "Knowing the lantern-lit night market would be shoulder-to-shoulder, Maya swapped her bulky purse for a slim water-resistant crossbody bag worn snug across her chest. Eli admired how easily she could pay for skewers while keeping her phone and wallet zipped safe.",
    introVi:
      "Biết chợ đêm rực đèn lồng sẽ đông nghịt người, Maya đổi chiếc túi to cồng kềnh sang mẫu túi đeo chéo chống nước gọn nhẹ ôm sát trước ngực. Eli tấm tắc khen cô vừa rảnh tay trả tiền đồ nướng vừa giữ điện thoại và ví khóa kín an toàn.",
    outroEn:
      "Navigating the crowded stalls with both hands free meant she never missed a single street snack.",
    outroVi:
      "Len lỏi qua các gian hàng đông đúc với đôi tay rảnh rang giúp cô không bỏ lỡ bất kỳ món ăn vặt đường phố nào.",
  },
  {
    topic: "Bags",
    emoji: "🤐",
    titleEn: "Zipper Rescue Ten Minutes Before Boarding",
    titleVi: "Cứu chiếc khóa kéo mười phút trước giờ lên máy bay",
    speakers: ["June", "Victor"],
    introEn:
      "Right at the airport gate, the main zipper on Victor's overloaded backpack split wide open behind the metal slider. Thinking fast, June rubbed a dab of clear lip balm along the teeth and gently coaxed the slider back onto the track.",
    introVi:
      "Ngay tại cửa ra máy bay, khóa kéo chính trên chiếc ba lô nhồi căng của Victor bất ngờ toạc hẳn sau củ khóa kim loại. Nhanh trí, June thoa một chút son dưỡng trong suốt dọc răng khóa rồi khéo léo kéo củ khóa ăn khớp lại vào đường ray.",
    outroEn:
      "The track zipped closed cleanly just as their boarding group was called over the loudspeaker.",
    outroVi:
      "Đường khóa kéo khép lại gọn gàng đúng lúc loa thông báo gọi tới nhóm lên máy bay của hai người.",
  },
  {
    topic: "Bags",
    emoji: "🏋️",
    titleEn: "The All-Purpose Weekend Duffel Bag",
    titleVi: "Chiếc túi trống đa năng cho cuối tuần",
    speakers: ["Linh", "Daniel"],
    introEn:
      "For a quick two-night drive to the countryside, Daniel skipped hard suitcases and packed a soft waxed-canvas duffel bag with a separate ventilated shoe compartment. Linh tossed in two folded hoodies and clipped on the padded shoulder strap.",
    introVi:
      "Cho chuyến lái xe hai đêm về vùng quê, Daniel bỏ qua vali cứng mà xếp đồ vào chiếc túi trống vải sáp mềm có ngăn đựng giày thoáng khí riêng. Linh bỏ thêm hai chiếc áo hoodie gấp gọn rồi móc quai đeo vai có đệm êm vào.",
    outroEn:
      "Squishing neatly into the smallest corner of the car trunk proved why a good duffel never goes out of style.",
    outroVi:
      "Nhét gọn vào góc nhỏ nhất trong cốp xe chứng tỏ vì sao một chiếc túi trống tốt chẳng bao giờ lỗi mốt.",
  },
  {
    topic: "Bags",
    emoji: "✨",
    titleEn: "Picking a Satin Clutch for the Rooftop Wedding",
    titleVi: "Chọn ví cầm tay lụa satin cho tiệc cưới sân thượng",
    speakers: ["Ben", "Chloe"],
    introEn:
      "Chloe loved the champagne satin clutch on the boutique display, but she insisted on testing whether her phone, lipstick, and spare hairpins actually fit inside. Ben watched her snap the pearl clasp shut and try out the hidden gold chain strap.",
    introVi:
      "Chloe mê mẩn chiếc ví cầm tay lụa satin màu sâm panh trên kệ trưng bày, nhưng nhất quyết phải thử nhét điện thoại, thỏi son và kẹp tăm xem có vừa thật không. Ben nhìn cô bấm nút khóa ngọc trai gọn ghẽ rồi thử dây xích vàng giấu bên trong.",
    outroEn:
      "It held every single evening essential without losing its sleek, jewel-like silhouette.",
    outroVi:
      "Chiếc ví đựng đủ mọi món cần thiết cho buổi tiệc mà vẫn giữ nguyên dáng vẻ thanh mảnh như một món trang sức.",
  },
  {
    topic: "Bags",
    emoji: "💼",
    titleEn: "The Handmade Leather Satchel Studio",
    titleVi: "Xưởng làm túi đeo chéo da thủ công",
    speakers: ["Grace", "Noah"],
    introEn:
      "Inside a fragrant leathercraft workshop, Grace and Noah watched an artisan punch neat buckle holes into a cognac-brown satchel. Noah tried the messenger-style bag across his shoulder, feeling how the thick vegetable-tanned leather already softened with every move.",
    introVi:
      "Trong xưởng đồ da thơm mùi da thuộc, Grace và Noah chăm chú xem người thợ đục từng lỗ khóa ngay ngắn lên chiếc túi satchel màu nâu hổ phách. Noah đeo thử túi chéo vai, cảm nhận lớp da thuộc thảo mộc dày dặn mềm theo từng cử động.",
    outroEn:
      "They left knowing this sturdy satchel would look even better five years down the road.",
    outroVi:
      "Họ rời xưởng với niềm tin chiếc túi bền bỉ này năm năm sau nhìn sẽ còn đẹp hơn nữa.",
  },
  {
    topic: "Bags",
    emoji: "👛",
    titleEn: "Slimming Down an Overstuffed Wallet",
    titleVi: "Thu gọn chiếc ví dày cộm",
    speakers: ["Marco", "Eva"],
    introEn:
      "Marco's bifold leather wallet had grown so thick with expired loyalty cards and crumpled coffee receipts that it barely fit in his front pocket. Over breakfast, Eva slid a slim RFID card wallet across the table and helped him keep only the six cards he actually used.",
    introVi:
      "Chiếc ví da gập đôi của Marco phồng to vì thẻ tích điểm hết hạn và hóa đơn cà phê nhàu nhĩ tới mức nhét túi quần trước cũng chật. Trong bữa sáng, Eva đẩy sang một chiếc ví kẹp thẻ mỏng có chống quét RFID rồi phụ anh giữ lại đúng sáu chiếc thẻ hay dùng.",
    outroEn:
      "Sitting down without a brick in his pocket felt like an upgrade he should have made years ago.",
    outroVi:
      "Ngồi xuống mà không còn cộm như mang viên gạch trong túi quần đúng là nâng cấp anh đáng lẽ nên làm từ nhiều năm trước.",
  },
  {
    topic: "Bags",
    emoji: "⚖️",
    titleEn: "The Pre-Flight Luggage Weight Check",
    titleVi: "Cân lại vali trước giờ ra sân bay",
    speakers: ["Kai", "Rachel"],
    introEn:
      "Hooked onto Kai's digital luggage scale, their checked suitcase blinked 23.8 kilograms—almost a full kilo over the airline limit. Rachel quickly shifted two heavy hardcover books and a travel hairdryer into her personal under-seat tote.",
    introVi:
      "Móc lên cân hành lý điện tử của Kai, chiếc vali ký gửi báo 23,8 ký — vượt gần một ký so với mức cho phép của hãng bay. Rachel vội chuyển hai cuốn sách bìa cứng nặng tay cùng máy sấy tóc du lịch sang chiếc túi xách để dưới ghế ngồi.",
    outroEn:
      "On the second lift, the screen settled happily at 21.9 kilograms, dodging an expensive overweight fee.",
    outroVi:
      "Lần nhấc thứ hai, màn hình dừng gọn ở mức 21,9 ký, né đẹp khoản phí hành lý quá cân đắt đỏ.",
  },
  {
    topic: "Bags",
    emoji: "🔑",
    titleEn: "Searching the Bottomless Shoulder Bag",
    titleVi: "Truy tìm chìa khóa trong chiếc túi đeo vai không đáy",
    speakers: ["Phuong", "Liam"],
    introEn:
      "Standing under a dripping awning in a sudden downpour, Phuong rummaged frantically through her oversized shoulder bag for the apartment keys. Liam held the umbrella steady while out came sunglasses, mints, a scarf, and finally the jingling brass key ring.",
    introVi:
      "Đứng dưới mái hiên nhỏ giọt giữa cơn mưa rào bất chợt, Phương lục tung chiếc túi đeo vai cỡ lớn tìm chùm chìa khóa căn hộ. Liam giữ chắc chiếc ô trong khi cô lần lượt lôi ra kính mát, hộp kẹo bạc hà, khăn choàng rồi cuối cùng mới thấy chùm chìa khóa đồng kêu leng keng.",
    outroEn:
      "The very next day, she clipped a bright leather key leash onto the bag's inner ring so it would never happen again.",
    outroVi:
      "Ngay hôm sau, cô gắn thêm sợi dây móc khóa bằng da màu nổi vào khoen bên trong túi để không bao giờ lặp lại cảnh ấy nữa.",
  },
  {
    topic: "Bags",
    emoji: "🧵",
    titleEn: "Replacing a Frayed Messenger Strap",
    titleVi: "Thay quai đeo bị sờn cho chiếc túi đưa thư",
    speakers: ["Sophia", "Trung"],
    introEn:
      "Sophia could not bear to throw away her college messenger bag even after the original webbing strap frayed near the swivel clip. Trung found a thick woven replacement strap with heavy brass snaps that matched the bag's vintage hardware.",
    introVi:
      "Sophia chẳng nỡ bỏ chiếc túi đeo chéo từ thời đại học dù sợi dây đai vải cũ đã sờn rách gần móc xoay. Trung tìm mua được một sợi quai dệt dày dặn kèm khóa bấm đồng cứng cáp khớp y như phụ kiện cổ điển của túi.",
    outroEn:
      "Clicking the fresh strap onto the side D-rings gave her favorite everyday bag a brand-new lease on life.",
    outroVi:
      "Bấm chiếc quai mới vào khoen chữ D hai bên hông lập tức thổi sức sống mới cho chiếc túi thân thuộc mỗi ngày.",
  },
  {
    topic: "Bags",
    emoji: "🏝️",
    titleEn: "Waterproof Dry Bags for the Island Boat",
    titleVi: "Túi chống nước cho chuyến tàu ra đảo",
    speakers: ["David", "Yuki"],
    introEn:
      "Before stepping onto the wooden longtail boat, David and Yuki sealed their cameras, spare shirts, and passports inside bright yellow roll-top dry bags. Folding the top edge down three tight turns trapped an air cushion that even helped the bags float.",
    introVi:
      "Trước khi bước lên con thuyền gỗ ra đảo, David và Yuki cất kín máy ảnh, áo dự phòng và hộ chiếu vào những chiếc túi chống nước cuộn miệng màu vàng nổi bật. Cuộn chặt miệng túi đúng ba vòng giúp tạo lớp đệm khí khiến túi thậm chí nổi được trên mặt nước.",
    outroEn:
      "When salty waves splashed over the bow, every gadget inside stayed bone dry.",
    outroVi:
      "Khi từng đợt sóng mặn tạt qua mũi thuyền, toàn bộ thiết bị bên trong vẫn khô ráo hoàn toàn.",
  },
  {
    topic: "Bags",
    emoji: "🚆",
    titleEn: "The Expandable Train Weekender",
    titleVi: "Chiếc túi du lịch mở rộng đáy cho chuyến tàu cuối tuần",
    speakers: ["Elena", "Jack"],
    introEn:
      "Elena packed light for their mountain train trip, leaving the bottom expansion zipper on her weekender bag neatly closed. By Sunday afternoon, after buying jars of wild honey and knitted socks, Jack unzipped the extra gusset to add thirty percent more space.",
    introVi:
      "Elena xếp hành lý thật gọn cho chuyến tàu lên núi, giữ nguyên khóa kéo mở rộng đáy của chiếc túi du lịch đóng kín. Tới chiều Chủ nhật, sau khi mua thêm mật ong rừng và tất len, Jack mở khóa đáy ra để tăng thêm hẳn ba mươi phần trăm sức chứa.",
    outroEn:
      "Everything tucked smoothly into the overhead luggage rack without needing a single extra shopping bag.",
    outroVi:
      "Mọi món quà đều xếp gọn lên giá hành lý phía trên mà chẳng cần xách thêm bất kỳ túi lẻ nào.",
  },
  {
    topic: "Bags",
    emoji: "🛂",
    titleEn: "The Zippered Travel Document Pouch",
    titleVi: "Chiếc ví đựng giấy tờ du lịch có khóa kéo",
    speakers: ["Huy", "Megan"],
    introEn:
      "Instead of stuffing boarding passes into jacket pockets, Huy and Megan kept two passports, foreign bills, SIM pins, and luggage claim stubs inside one flat zippered travel pouch. Every security checkpoint turned from a frantic scramble into a calm two-second handover.",
    introVi:
      "Thay vì nhét thẻ lên máy bay vào túi áo khoác, Huy và Megan cất gọn hai quyển hộ chiếu, tiền ngoại tệ, que chọc SIM và cuống hành lý trong một chiếc túi dẹt có khóa kéo. Mỗi lượt qua cửa an ninh từ cảnh cuống cuồng lục đồ bỗng thành thao tác gọn lẹ chỉ mất hai giây.",
    outroEn:
      "Slipping the slim organizer back into the backpack pocket felt like unlocking stress-free airport travel.",
    outroVi:
      "Cất chiếc ví phẳng gọn lại vào ngăn ba lô khiến việc đi máy bay bỗng trở nên thảnh thơi hẳn.",
  },
  {
    topic: "Bags",
    emoji: "💻",
    titleEn: "Testing a Padded Laptop Briefcase",
    titleVi: "Thử cặp xách chống sốc cho laptop",
    speakers: ["Arthur", "Nina"],
    introEn:
      "After accidentally bumping his old bag against a subway turnstile, Arthur visited a luggage shop with Nina to pick a structured briefcase with shock-absorbing corner bumpers. He slid his laptop into the fleece-lined sleeve and checked the hidden trolley pass-through strap.",
    introVi:
      "Sau lần vô tình va chiếc túi cũ vào cổng soát vé tàu điện ngầm, Arthur cùng Nina ghé tiệm hành lý chọn một chiếc cặp xách đứng dáng có đệm chống va đập ở góc. Anh trượt thử máy tính vào ngăn lót lông cừu mềm mịn rồi kiểm tra cả đai luồn cần kéo vali phía sau.",
    outroEn:
      "With sleek leather handles and real drop protection, the briefcase balanced boardroom style with daily durability.",
    outroVi:
      "Với quai da thanh lịch và khả năng chống sốc thực thụ, chiếc cặp vừa hợp phòng họp vừa bền bỉ cho lịch di chuyển mỗi ngày.",
  },
  {
    topic: "Bags",
    emoji: "🏖️",
    titleEn: "Woven Straw Totes by the Pier",
    titleVi: "Túi cói đan tay bên bến tàu",
    speakers: ["Trang", "Lucas"],
    introEn:
      "Strolling past a sunny seaside craft stall, Trang admired a handwoven straw beach tote trimmed with sturdy leather straps and a drawstring linen lining. Lucas tested the wide base to make sure two rolled towels, sunscreen, and a paperback would sit upright.",
    introVi:
      "Dạo ngang gian hàng thủ công ngập nắng bên bờ biển, Trang thích thú ngắm chiếc túi cói đan tay phối quai da chắc chắn và lớp lót vải lanh dây rút. Lucas kiểm tra phần đáy rộng để đảm bảo hai chiếc khăn cuộn, kem chống nắng và quyển sách bỏ vào vẫn đứng vững.",
    outroEn:
      "By noon, the breezy tote was already shaking off fine white sand beside their beach umbrella.",
    outroVi:
      "Mới tới trưa, chiếc túi mộc mạc ấy đã nằm gọn bên ô che nắng, dễ dàng giũ sạch lớp cát trắng mịn.",
  },
  {
    topic: "Bags",
    emoji: "🔎",
    titleEn: "The Hidden Pocket in the Thrift-Store Purse",
    titleVi: "Ngăn bí mật trong chiếc túi da đồ cũ",
    speakers: ["Alex", "Vy"],
    introEn:
      "Cleaning out a vintage burgundy leather purse she found at a neighborhood thrift shop, Vy noticed a tiny brass pull tab tucked smoothly into the silk seam. Alex laughed in surprise when she unzipped the secret pocket and discovered an unused suede dust bag folded inside.",
    introVi:
      "Khi lau dọn chiếc túi da cổ điển màu đỏ rượu vang vừa săn được ở tiệm đồ cũ gần nhà, Vy phát hiện một đầu khóa đồng nhỏ xíu giấu khéo dọc đường viền lót lụa. Alex bật cười thích thú khi cô kéo ngăn bí mật ra và thấy một chiếc túi vải chống bụi bằng da lộn còn mới nguyên xếp gọn bên trong.",
    outroEn:
      "Not only was the purse authentic craftsmanship, it even came with its own protective cover for storage.",
    outroVi:
      "Chiếc túi không chỉ có tay nghề chế tác chuẩn xịn mà còn có sẵn cả túi bọc bảo quản đi kèm.",
  },
  {
    topic: "Bags",
    emoji: "🛒",
    titleEn: "Pocket-Sized Foldable Shopping Bags",
    titleVi: "Túi đi chợ gấp gọn bỏ vừa túi áo",
    speakers: ["Claire", "Bao"],
    introEn:
      "Claire used to forget reusable grocery bags in the trunk until Bao clipped two featherlight ripstop nylon pouches onto their keychains. Each palm-sized pouch unfurled in three seconds into a strong shopping tote rated for fifteen kilograms.",
    introVi:
      "Claire trước đây toàn quên túi đi chợ tái sử dụng trong cốp xe cho tới khi Bao móc hai chiếc túi vải dù siêu nhẹ gấp gọn vào chùm chìa khóa. Mỗi chiếc túi nhỏ bằng lòng bàn tay bung ra trong ba giây thành chiếc túi xách chắc chắn chịu được tới mười lăm ký.",
    outroEn:
      "Spontaneous stops at the neighborhood bakery or fruit stand never meant juggling loose paper bags again.",
    outroVi:
      "Những lần ghé đột xuất tiệm bánh hay sạp trái cây khu phố từ nay chẳng còn cảnh ôm đồm túi giấy lỉnh kỉnh nữa.",
  },
  {
    topic: "Bags",
    emoji: "✈️",
    titleEn: "Gliding on Silent Spinner Wheels",
    titleVi: "Trượt êm với bánh xe xoay không tiếng ồn",
    speakers: ["Hannah", "Minh"],
    introEn:
      "After dragging a noisy two-wheeled suitcase down half a kilometer of airport carpet, Hannah finally upgraded to a polycarbonate spinner with four double rubber wheels. Minh nudged it gently beside her in the terminal, and it glided smoothly with barely a whisper.",
    introVi:
      "Sau bao lần kéo lê chiếc vali hai bánh ồn ào suốt nửa cây số thảm sân bay, Hannah cuối cùng cũng nâng cấp lên vali nhựa polycarbonate bốn bánh đôi bọc cao su. Minh đẩy thử nhẹ nhàng bên cạnh cô trong nhà ga, chiếc vali lướt đi êm ru gần như chẳng phát ra tiếng động.",
    outroEn:
      "Turning tight corners between terminal gates suddenly felt effortless even with a coffee cup in her other hand.",
    outroVi:
      "Rẽ qua những góc cua hẹp giữa các cổng ga bỗng nhẹ nhàng hẳn ngay cả khi tay kia vẫn đang cầm ly cà phê.",
  },

  // =========================================================================
  // BATH FIXTURES (22 stories)
  // =========================================================================
  {
    topic: "Bath Fixtures",
    emoji: "🚿",
    titleEn: "Installing the Rainfall Showerhead",
    titleVi: "Lắp vòi sen mưa mới cho phòng tắm",
    speakers: ["Clara", "Owen"],
    introEn:
      "Tired of a sputtering old showerhead with half its nozzles clogged, Clara wrapped fresh white plumber's tape around the shower arm while Owen screwed on a wide brushed-nickel rainfall head. When they turned the chrome handle, a steady, soothing curtain of warm water poured straight down.",
    introVi:
      "Ngán chiếc vòi sen cũ phun yếu ớt vì tắc mất nửa lỗ, Clara quấn lớp băng tan trắng mới quanh ống chờ rồi Owen vặn chiếc bát sen mưa bản rộng màu niken xước vào. Khi họ xoay tay gạt mạ crôm, một màn nước ấm đều đặn và êm ái trút thẳng xuống.",
    outroEn:
      "A twenty-minute Sunday upgrade made their modest apartment shower feel like a boutique spa.",
    outroVi:
      "Chỉ hai mươi phút nâng cấp sáng Chủ nhật đã biến phòng tắm căn hộ giản dị thành không gian spa sang trọng.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🚰",
    titleEn: "Silencing the Dripping Bathroom Faucet",
    titleVi: "Khắc phục vòi rửa mặt bị nhỏ giọt",
    speakers: ["Hana", "Leo"],
    introEn:
      "For three nights straight, a slow plink-plink from the bathroom sink faucet echoed down the hallway like a metronome. Shutting off the under-sink angle valve, Hana and Leo lifted the ceramic cartridge, swapped a worn rubber O-ring, and reassembled the spout.",
    introVi:
      "Suốt ba đêm liền, tiếng nước nhỏ giọt đều đều từ vòi chậu rửa mặt vọng khắp hành lang như máy đếm nhịp. Khóa van góc dưới gầm chậu, Hana và Leo tháo lõi van gốm, thay gioăng cao su đã chai rồi lắp lại thân vòi.",
    outroEn:
      "Turning the water back on brought dead silence—and saved dozens of liters from going down the drain.",
    outroVi:
      "Mở lại nguồn nước mang về sự yên ắng tuyệt đối — đồng thời tiết kiệm cả chục lít nước khỏi chảy phí xuống cống.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🪞",
    titleEn: "Hanging the Backlit Vanity Mirror",
    titleVi: "Treo gương trang điểm có đèn hắt viền",
    speakers: ["Nora", "Sam"],
    introEn:
      "Nora had always struggled with harsh overhead shadows when getting ready at the bathroom sink, so Sam helped her mount a round LED-backlit vanity mirror above the porcelain basin. With one tap on the touch sensor, the built-in defogger and soft halo ring glowed to life.",
    introVi:
      "Nora vốn luôn khó chịu vì bóng tối đổ xuống mặt từ đèn trần mỗi khi sửa soạn bên chậu rửa, nên Sam phụ cô treo chiếc gương tròn có đèn LED hắt viền phía trên bồn sứ. Chỉ một cú chạm vào nút cảm ứng, chức năng sấy gương chống mờ và vòng sáng dịu lập tức hoạt động.",
    outroEn:
      "Even right after a steaming hot shower, the glass stayed crystal clear for the morning routine.",
    outroVi:
      "Ngay cả vừa bước ra khỏi phòng tắm đầy hơi nước nóng, mặt gương vẫn trong veo sẵn sàng cho buổi sáng.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🛁",
    titleEn: "The Deep Soaking Bathtub Retreat",
    titleVi: "Thư giãn trong bồn tắm ngâm sâu lòng",
    speakers: ["Minh", "Tessa"],
    introEn:
      "Checking into a quiet hillside hotel after a long hike, Minh and Tessa opened the bathroom door to find a freestanding white soaking tub beside a frosted garden window. Tessa tested the sleek floor-mounted tub filler as cedar-scented steam curled gently upward.",
    introVi:
      "Nhận phòng tại khách sạn yên tĩnh trên sườn đồi sau chặng leo núi dài, Minh và Tessa mở cửa phòng tắm và bắt gặp chiếc bồn ngâm đặt sàn màu trắng cạnh ô cửa kính mờ hướng vườn. Tessa mở thử chiếc vòi đứng thanh mảnh khi làn hơi ấm thoảng hương gỗ tuyết tùng khẽ bay lên.",
    outroEn:
      "Twenty minutes in that warm tub melted away every sore muscle from the trail.",
    outroVi:
      "Hai mươi phút ngâm mình trong làn nước ấm đã xua tan sạch mọi cơn đau mỏi sau chuyến đi bộ đường dài.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🚽",
    titleEn: "Fixing the Constantly Running Toilet",
    titleVi: "Sửa bồn cầu bị rò nước liên tục",
    speakers: ["Eli", "Maya"],
    introEn:
      "Hearing a faint hiss inside the bathroom wall all morning, Eli lifted the heavy porcelain toilet tank lid to find the old rubber flapper warped and refusing to seal. Maya handed him a five-dollar replacement flapper and adjusted the float chain length so the valve closed cleanly.",
    introVi:
      "Nghe tiếng nước rít khe khẽ suốt buổi sáng, Eli nhấc nắp két nước bằng sứ lên và thấy lá van cao su cũ đã cong vênh không còn đóng kín. Maya đưa cho anh chiếc lá van thay thế giá chỉ vài đô rồi chỉnh lại độ dài dây xích phao để van đóng thật khít.",
    outroEn:
      "One crisp flush later, the refill valve stopped right on cue without another wasted trickle.",
    outroVi:
      "Sau một lần xả gọn gàng, van cấp nước dừng đúng mực mà không còn nhỏ rỉ thêm giọt nào nữa.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🧴",
    titleEn: "Matching Ceramic Soap Dispensers",
    titleVi: "Đồng bộ chai đựng xà phòng bằng gốm",
    speakers: ["June", "Victor"],
    introEn:
      "Cluttered plastic bottles around the sink edge had been bugging June for months, so she and Victor decanted hand wash, lotion, and shampoo into matte-stoneware pump dispensers. They labeled each bottle cleanly and arranged them on a narrow slate vanity tray.",
    introVi:
      "Mấy chai nhựa lộn xộn quanh mép chậu rửa làm June khó chịu suốt mấy tháng, nên cô cùng Victor chiết nước rửa tay, sữa dưỡng và dầu gội sang bộ bình vòi nhấn bằng gốm nhám. Họ dán nhãn gọn đẹp rồi xếp ngay ngắn lên khay đá phiến nhỏ.",
    outroEn:
      "Clearing away visual clutter turned the cramped sink counter into the calmest spot in the apartment.",
    outroVi:
      "Dọn sạch sự rối mắt đã biến mặt bàn lavabo chật hẹp thành góc thư thái nhất căn hộ.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🧖",
    titleEn: "Plush Towels and a Waffle-Weave Mat",
    titleVi: "Khăn tắm dày êm và thảm chân dệt tổ ong",
    speakers: ["Linh", "Daniel"],
    introEn:
      "Refreshing their guest bathroom before family visited, Linh folded thick combed-cotton bath towels onto the chrome wall rack while Daniel rolled out a soft non-slip bathmat outside the shower enclosure. Stepping onto the cushioned cotton weave felt worlds apart from cold tile.",
    introVi:
      "Làm mới phòng tắm cho khách trước ngày gia đình tới chơi, Linh gấp ngay ngắn những chiếc khăn tắm cotton dày mịn lên giá treo crôm còn Daniel trải tấm thảm chân chống trượt êm ái trước cửa kính tắm. Đặt chân lên lớp vải dày dặn khác hẳn cảm giác lạnh buốt của nền gạch.",
    outroEn:
      "Every guest immediately commented on how cozy and hotel-like the little bathroom felt.",
    outroVi:
      "Vị khách nào cũng trầm trồ khen căn phòng tắm nhỏ sao ấm cúng và chuẩn khách sạn đến thế.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🔧",
    titleEn: "Clearing the Sluggish Sink Drain",
    titleVi: "Thông thoát nước cho chậu rửa bị chảy chậm",
    speakers: ["Ben", "Chloe"],
    introEn:
      "When soapy water started pooling stubbornly inside the ceramic basin, Ben set a plastic bucket underneath and unscrewed the curved P-trap pipe by hand. Chloe rinsed out the buildup in the tub and checked the rubber washer before screwing the collar snug again.",
    introVi:
      "Khi nước xà phòng cứ đọng mãi trong lòng chậu sứ chẳng chịu rút, Ben đặt chiếc xô nhựa bên dưới rồi vặn tay tháo ống xi-phông chữ P. Chloe xả sạch cặn bám trong bồn rồi kiểm tra gioăng cao su trước khi vặn chặt khớp nối lại.",
    outroEn:
      "With a satisfying whirlpool, the sink drained clear in seconds without a drop of harsh chemical cleaner.",
    outroVi:
      "Tạo thành vòng xoáy mượt mà, nước trong chậu rút sạch trong vài giây mà chẳng cần tới một giọt hóa chất tẩy rửa mạnh.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🔥",
    titleEn: "The Heated Towel Rail Upgrade",
    titleVi: "Lắp giàn sấy khăn cho mùa đông lạnh",
    speakers: ["Grace", "Noah"],
    introEn:
      "Dreading chilly winter mornings right out of the shower, Grace and Noah mounted a slim stainless-steel heated towel warmer beside the glass partition. A simple timer switch warmed the bars automatically for two hours around morning and evening showers.",
    introVi:
      "Ngại nhất cảm giác lạnh run mỗi sáng mùa đông khi vừa bước khỏi phòng tắm, Grace và Noah lắp thêm một giàn sấy khăn inox thanh mảnh ngay cạnh vách kính. Công tắc hẹn giờ tự động làm ấm thanh treo suốt hai tiếng quanh khung giờ tắm sáng và tối.",
    outroEn:
      "Wrapping up in a toasty, dry towel quickly became their favorite everyday luxury.",
    outroVi:
      "Quấn mình trong chiếc khăn khô ráo ấm sực nhanh chóng trở thành niềm vui nhỏ xa xỉ mỗi ngày của cả hai.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🫧",
    titleEn: "Re-Caulking the Bathtub Edge",
    titleVi: "Đi lại đường keo silicon quanh mép bồn tắm",
    speakers: ["Marco", "Eva"],
    introEn:
      "Spotting peeling gray sealant along the porcelain tub seam, Marco carefully scraped away every bit of old caulk and wiped the tile spotless with rubbing alcohol. Eva taped two crisp painter's-tape lines and smoothed a fresh bead of waterproof white silicone along the joint.",
    introVi:
      "Thấy lớp keo cũ dọc khe bồn tắm bằng sứ bắt đầu bong tróc ngả xám, Marco cẩn thận cạo sạch từng mảng rồi lau khô mép gạch bằng cồn. Eva dán hai đường băng dính giấy thẳng tắp rồi miết một đường keo silicon trắng chống thấm thật đều dọc khe nối.",
    outroEn:
      "Peeling off the tape revealed a razor-sharp waterproof seam that looked freshly installed.",
    outroVi:
      "Bóc lớp băng dính ra liền hiện lên đường keo chống nước sắc nét chẳng khác nào bồn tắm vừa mới lắp.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🖤",
    titleEn: "Choosing a Matte-Black Waterfall Faucet",
    titleVi: "Chọn vòi rửa thác nước màu đen nhám",
    speakers: ["Kai", "Rachel"],
    introEn:
      "At the bathroom showroom, Kai and Rachel compared sleek chrome mixers against a striking matte-black waterfall faucet with a wide open spout. They tested the smooth single-lever handle and checked how easily the finish wiped clean of water spots.",
    introVi:
      "Tại showroom thiết bị vệ sinh, Kai và Rachel so sánh những mẫu vòi gạt mạ crôm truyền thống với chiếc vòi thác nước màu đen nhám miệng rộng cực ấn tượng. Cả hai thử độ mượt của tay gạt đơn và xem lớp sơn nhám lau vết nước đọng có dễ không.",
    outroEn:
      "Paired with their pale terrazzo countertop, the bold black fixture anchored the entire renovation design.",
    outroVi:
      "Kết hợp cùng mặt bàn đá mài sáng màu, chiếc vòi đen sắc sảo trở thành điểm nhấn cho cả thiết kế cải tạo.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "💨",
    titleEn: "A Whisper-Quiet Bathroom Exhaust Fan",
    titleVi: "Quạt hút mùi phòng tắm chạy êm ru",
    speakers: ["Phuong", "Liam"],
    introEn:
      "Their old ceiling exhaust fan rattled like a lawnmower yet still left the mirror fogged for half an hour. Phuong and Liam upgraded to a whisper-quiet humidity-sensing vent fan that kicked on automatically whenever steam levels rose.",
    introVi:
      "Chiếc quạt hút trần cũ kêu rền như máy cắt cỏ mà mặt gương vẫn mờ hơi nước suốt nửa tiếng. Phương và Liam thay sang mẫu quạt hút cảm biến độ ẩm chạy siêu êm, tự động khởi động mỗi khi hơi nước tăng cao.",
    outroEn:
      "The grout stayed dry, the air stayed fresh, and nobody even noticed the fan was running.",
    outroVi:
      "Mạch gạch luôn khô thoáng, không khí dễ chịu mà chẳng ai còn để ý quạt đang chạy.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "💧",
    titleEn: "Comparing Dual-Flush Water-Saving Toilets",
    titleVi: "So sánh bồn cầu xả nhấn hai chế độ tiết kiệm nước",
    speakers: ["Sophia", "Trung"],
    introEn:
      "Planning an eco-friendly bathroom remodel, Sophia and Trung examined skirted dual-flush toilets with sleek concealed trapways. The showroom specialist showed how the split chrome top button cut annual household water use without sacrificing flushing power.",
    introVi:
      "Lên kế hoạch sửa phòng tắm thân thiện môi trường, Sophia và Trung xem kỹ các mẫu bồn cầu thân kín xả nhấn hai chế độ. Nhân viên tư vấn cho thấy nút nhấn crôm chia đôi trên nắp giúp cắt giảm đáng kể lượng nước tiêu thụ cả năm mà lực xả vẫn mạnh mẽ.",
    outroEn:
      "Easier exterior cleaning plus lower water bills made the decision an instant yes.",
    outroVi:
      "Thân bồn dễ lau chùi lại giảm tiền nước hàng tháng khiến cả hai chốt chọn ngay lập tức.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "✨",
    titleEn: "Polishing the Frameless Glass Shower Door",
    titleVi: "Đánh bóng vách kính phòng tắm không khung",
    speakers: ["David", "Yuki"],
    introEn:
      "Weeks of hard-water spray had left cloudy mineral rings across their frameless shower enclosure. David sprayed a warm vinegar-and-soap solution while Yuki buffed the hinges and squeegeed every panel from top to bottom.",
    introVi:
      "Nhiều tuần dính nước cứng đã để lại từng vệt cặn khoáng đục mờ khắp vách kính tắm không khung. David xịt dung dịch giấm ấm pha xà phòng còn Yuki lau sáng phần bản lề rồi gạt sạch từng tấm kính từ trên xuống dưới.",
    outroEn:
      "Hanging a slim silicone squeegee on the shower hook kept the glass sparkling in thirty seconds after every rinse.",
    outroVi:
      "Treo sẵn một chiếc gạt kính silicon gọn nhẹ lên móc vách giúp mặt kính luôn sáng bóng chỉ với ba mươi giây sau mỗi lần tắm.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🛁",
    titleEn: "The Curved Stainless Shower Rod",
    titleVi: "Thanh treo rèm tắm inox uốn cong",
    speakers: ["Elena", "Jack"],
    introEn:
      "Every morning, the damp shower curtain seemed determined to cling to Elena's elbows inside the narrow alcove tub. Jack replaced the rusty straight tension rod with a wall-mounted curved stainless bar that bowed outward by fifteen centimeters.",
    introVi:
      "Sáng nào chiếc rèm tắm ướt lạnh cũng như cố tình dính vào khuỷu tay Elena trong khoang bồn tắm hẹp. Jack thay thanh căng thẳng đã rỉ sét bằng thanh treo inox uốn cong bắt vít vào tường, mở rộng ra ngoài thêm mười lăm centimet.",
    outroEn:
      "That tiny outward curve made the whole shower stall feel twice as spacious overnight.",
    outroVi:
      "Chỉ một đường cong nhẹ hướng ra ngoài đã khiến khoang tắm bỗng rộng rãi gấp đôi chỉ sau một đêm.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🧺",
    titleEn: "Floating Glass Shelves for Daily Toiletries",
    titleVi: "Kệ kính treo tường cho đồ vệ sinh cá nhân",
    speakers: ["Huy", "Megan"],
    introEn:
      "With zero cabinet room around their vintage pedestal sink, Huy and Megan had nowhere to set toothbrushes, cleanser, or cotton jars. Using a tile drill bit and spirit level, Huy anchored two tempered-glass floating shelves with brushed-brass guardrails.",
    introVi:
      "Vì bồn rửa chân đứng cổ điển chẳng có tủ đựng bên dưới, Huy và Megan không có chỗ đặt bàn chải, sữa rửa mặt hay hũ bông tẩy trang. Dùng mũi khoan gạch và thước thủy, Huy bắt chắc hai tầng kệ kính cường lực có thanh chắn bằng đồng xước.",
    outroEn:
      "Every daily bottle finally had a tidy, splash-free perch right within arm's reach.",
    outroVi:
      "Mọi chai lọ dùng hằng ngày cuối cùng cũng có chỗ đứng ngăn nắp, khô ráo ngay trong tầm với.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🌡️",
    titleEn: "Balancing the Shower Mixing Valve",
    titleVi: "Chỉnh lại van trộn nước nóng lạnh",
    speakers: ["Arthur", "Nina"],
    introEn:
      "Whenever someone ran the kitchen sink, their upstairs shower swung wildly from icy cold to scalding hot. Arthur and Nina upgraded to a thermostatic mixing valve that locked their preferred temperature steadily at thirty-nine degrees.",
    introVi:
      "Mỗi lần ai đó mở vòi bếp dưới nhà là vòi sen tầng trên lại nhảy đột ngột từ lạnh buốt sang nóng rát. Arthur và Nina nâng cấp lên củ sen trộn nhiệt tự động giúp khóa ổn định mức nhiệt yêu thích ở ba mươi chín độ.",
    outroEn:
      "Morning showers finally became predictable and relaxing, no matter who else was using water downstairs.",
    outroVi:
      "Giờ tắm sáng cuối cùng cũng ổn định và thư thái dù dưới nhà có ai đang xả nước đi chăng nữa.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🕯️",
    titleEn: "Sunday Spa Night with the Bamboo Bath Caddy",
    titleVi: "Đêm spa Chủ nhật với khay gỗ tre gác bồn tắm",
    speakers: ["Trang", "Lucas"],
    introEn:
      "After a hectic workweek, Trang stretched an extendable bamboo bath caddy across the porcelain rim of the bathtub. Lucas set down a mug of chamomile tea, a small eucalyptus bath-salt jar, and a folded face cloth while the tub filled slowly.",
    introVi:
      "Sau tuần làm việc quay cuồng, Trang kéo chiếc khay gác bồn tắm bằng tre có thể nới dài bắc ngang thành bồn sứ. Lucas đặt lên đó ly trà hoa cúc, hũ muối tắm khuynh diệp nhỏ cùng chiếc khăn mặt gấp gọn trong lúc nước ấm từ từ dâng đầy.",
    outroEn:
      "Sometimes the best weekend getaway was only five steps down their own hallway.",
    outroVi:
      "Đôi khi chuyến nghỉ dưỡng cuối tuần tuyệt nhất chỉ cách phòng khách đúng năm bước chân dọc hành lang nhà mình.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🪥",
    titleEn: "Wall-Mounted Tumbler and Toothbrush Holder",
    titleVi: "Giá treo cốc súc miệng và bàn chải gắn tường",
    speakers: ["Alex", "Vy"],
    introEn:
      "Tired of wiping soapy puddles from under a heavy ceramic toothbrush cup every morning, Alex and Vy mounted a sleek chrome ring holder with a frosted glass tumbler directly beside the mirror. Raising the cup off the countertop left the marble rim open and effortless to wipe.",
    introVi:
      "Ngán cảnh sáng nào cũng phải lau vũng nước xà phòng đọng dưới đáy cốc đựng bàn chải bằng gốm nặng trịch, Alex và Vy gắn chiếc vòng giữ mạ crôm kèm cốc kính mờ trực tiếp lên tường cạnh gương. Nhấc chiếc cốc khỏi mặt bàn khiến viền đá cẩm thạch thông thoáng và lau một đường là sạch.",
    outroEn:
      "One small mounted fixture made daily sink cleanup take five seconds flat.",
    outroVi:
      "Chỉ một phụ kiện gắn tường nhỏ gọn đã rút gọn việc lau dọn chậu rửa mỗi ngày xuống vỏn vẹn năm giây.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🧼",
    titleEn: "The Self-Draining Bamboo Soap Dish",
    titleVi: "Khay đựng xà phòng bằng tre tự thoát nước",
    speakers: ["Claire", "Bao"],
    introEn:
      "Claire loved handmade olive-oil bar soaps, yet her flat porcelain soap dish always turned them soggy within a week. Bao swapped it for a slatted bamboo soap tray angled gently toward the sink basin so excess water ran right off.",
    introVi:
      "Claire rất thích dùng xà phòng bánh dầu ô liu thủ công, nhưng chiếc đĩa sứ đáy phẳng lúc nào cũng làm bánh xà phòng nhũn mềm chỉ sau một tuần. Bao đổi sang chiếc khay tre có khe rãnh nghiêng nhẹ về phía lòng chậu để nước thừa tự thoát hết.",
    outroEn:
      "Every bar stayed firm, fragrant, and neat right down to the very last sliver.",
    outroVi:
      "Bánh xà phòng nào cũng giữ được độ cứng, thơm tho và gọn gàng cho tới tận miếng mỏng cuối cùng.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🛁",
    titleEn: "Checking Every Fixture After Renovation Week",
    titleVi: "Nghiệm thu từng thiết bị sau tuần cải tạo phòng tắm",
    speakers: ["Hannah", "Minh"],
    introEn:
      "When the contractors packed up their last toolbox, Hannah and Minh walked through the newly tiled bathroom with a simple checklist. They tested the rainfall showerhead pressure, checked the vanity faucet drains for leaks, and admired the gleaming chrome towel bars.",
    introVi:
      "Khi đội thợ thu dọn hộp dụng cụ cuối cùng, Hannah và Minh bước vào căn phòng tắm mới ốp lát cùng danh sách kiểm tra ngắn gọn. Họ thử áp lực bát sen mưa, kiểm tra ống thoát chậu rửa xem có rò rỉ không rồi ngắm hàng thanh vắt khăn mạ crôm sáng bóng.",
    outroEn:
      "Every single valve, drain, and mirror passed with flying colors, turning a week of dust into pure pride.",
    outroVi:
      "Từng chiếc van, ống thoát cho tới tấm gương đều đạt chuẩn hoàn hảo, biến cả tuần bụi bặm thành niềm tự hào trọn vẹn.",
  },
  {
    topic: "Bath Fixtures",
    emoji: "🏨",
    titleEn: "Borrowing Ideas from a Boutique Hotel Bathroom",
    titleVi: "Học hỏi ý tưởng từ phòng tắm khách sạn boutique",
    speakers: ["Nora", "Leo"],
    introEn:
      "On vacation, Nora and Leo could not stop admiring how spacious their hotel's tiny bathroom felt thanks to smart fixture choices. From the recessed shower niche for toiletries to the compact wall-hung basin, every centimeter served a clear purpose.",
    introVi:
      "Trong chuyến du lịch, Nora và Leo cứ trầm trồ mãi vì phòng tắm nhỏ xíu của khách sạn lại có cảm giác rộng rãi nhờ cách chọn thiết bị thông minh. Từ hốc tường âm đựng dầu gội trong khoang tắm tới bồn rửa treo tường nhỏ gọn, từng centimet đều có công năng rõ ràng.",
    outroEn:
      "Before checking out, they sketched the entire layout in their notebook for their own future remodel.",
    outroVi:
      "Trước lúc trả phòng, cả hai tranh thủ phác họa lại toàn bộ bố cục vào sổ tay để áp dụng cho lần sửa nhà sắp tới.",
  },
];

export const BATCH3_BRIDGES: Record<"Light" | "Bags" | "Bath Fixtures", StoryBridge[]> = {
  Light: [
    {
      en: "Flipping the wall switch to test the brightness, they remarked:",
      vi: "Bật công tắc tường lên thử độ sáng, họ nhận xét:",
    },
    {
      en: "Adjusting the lampshade to soften the glare, someone pointed out:",
      vi: "Chỉnh lại chao đèn cho đỡ chói mắt, một người liền chỉ ra:",
    },
    {
      en: "Right as the warm bulbs lit up the corner, a neat detail stood out:",
      vi: "Ngay khi ánh đèn vàng thắp sáng góc phòng, một chi tiết thú vị liền hiện ra:",
    },
    {
      en: "Good lighting really transforms a room faster than fresh paint!",
      vi: "Ánh sáng đẹp thật sự biến đổi cả căn phòng nhanh hơn cả sơn lại tường!",
    },
    {
      en: "Checking the wattage label on the LED box, they added:",
      vi: "Xem thông số công suất trên vỏ hộp bóng LED, họ nói thêm:",
    },
    {
      en: "Even a tiny bedside glow can change the whole evening mood.",
      vi: "Chỉ một ngọn đèn ngủ nhỏ cũng đủ thay đổi hẳn không khí buổi tối.",
    },
    {
      en: "Stepping back to admire how the light hit the ceiling, they said:",
      vi: "Lùi lại ngắm vệt sáng hắt lên trần nhà, họ cất tiếng nói:",
    },
    {
      en: "Wait until you see how much brighter this fixture looks after dark:",
      vi: "Đợi trời tối xem chiếc đèn này sáng rực cỡ nào nhé:",
    },
    {
      en: "Sliding the dimmer down a notch for a cozier vibe, they noted:",
      vi: "Kéo chiết áp dịu xuống một nấc cho thêm ấm cúng, họ ghi chú:",
    },
    {
      en: "Nobody appreciates a reliable flashlight until the power flickers out.",
      vi: "Chẳng mấy ai để ý chiếc đèn pin tốt cho tới tận lúc mất điện.",
    },
    {
      en: "Aiming the beam toward the shadowy wall, they observed:",
      vi: "Hướng luồng sáng về phía mảng tường khuất bóng, họ quan sát thấy:",
    },
    {
      en: "Between warm amber and crisp daylight, every fixture plays its own role.",
      vi: "Giữa sắc vàng hổ phách và ánh sáng trắng ban ngày, mỗi chiếc đèn đều có vai trò riêng.",
    },
    {
      en: "Tightening the socket gently before testing it again, they chuckled:",
      vi: "Vặn chặt lại đui đèn trước khi bật thử lần nữa, họ bật cười:",
    },
    {
      en: "Look closely at the glow along the hallway—it says it all:",
      vi: "Nhìn kỹ vầng sáng dọc hành lang xem — mọi thứ quá rõ ràng luôn:",
    },
    {
      en: "As dusk settled outside the window, one lighting lesson became clear:",
      vi: "Khi hoàng hôn buông xuống ngoài khung cửa, một kinh nghiệm về ánh sáng trở nên thật rõ:",
    },
    {
      en: "With the flickering finally gone, they leaned back and smiled:",
      vi: "Khi ánh đèn hết hẳn cảnh nhấp nháy, họ ngả lưng mỉm cười:",
    },
    {
      en: "Sometimes all a quiet evening needs is the right pool of light:",
      vi: "Đôi khi tất cả những gì một buổi tối yên bình cần chỉ là một khoảng sáng vừa vặn:",
    },
    {
      en: "Before turning off the last lamp for the night, they reminded each other:",
      vi: "Trước khi tắt ngọn đèn cuối cùng đi ngủ, họ nhắc nhau:",
    },
  ],
  Bags: [
    {
      en: "Zipping up the side pocket to test the fit, they remarked:",
      vi: "Kéo khóa ngăn hông lại để thử độ vừa vặn, họ nhận xét:",
    },
    {
      en: "Checking how comfortable the shoulder strap felt, someone pointed out:",
      vi: "Thử xem quai đeo vai có êm không, một người liền chỉ ra:",
    },
    {
      en: "Packing smart always starts with choosing the right bag for the day.",
      vi: "Xếp đồ thông minh lúc nào cũng bắt đầu từ việc chọn đúng chiếc túi cho chuyến đi.",
    },
    {
      en: "Lifting the handles to gauge the weight, they added:",
      vi: "Nhấc quai túi lên ước lượng độ nặng, họ nói thêm:",
    },
    {
      en: "A well-placed inner pocket can save you ten minutes at the doorstep!",
      vi: "Một ngăn phụ bố trí hợp lý có thể tiết kiệm hẳn mười phút đứng tìm đồ trước cửa!",
    },
    {
      en: "Sliding everything neatly into the main compartment, they noted:",
      vi: "Xếp gọn mọi thứ vào ngăn chính, họ ghi chú:",
    },
    {
      en: "Wait until you see how much this compact bag actually holds:",
      vi: "Đợi xem chiếc túi gọn gàng này thật ra đựng được bao nhiêu đồ này:",
    },
    {
      en: "Testing the smooth metal zipper back and forth, they observed:",
      vi: "Kéo thử đường khóa kim loại qua lại cho mượt, họ nhận ra:",
    },
    {
      en: "Nothing beats a sturdy strap when you have a full day on your feet.",
      vi: "Chẳng gì tuyệt hơn một chiếc quai chắc chắn khi phải đi bộ cả ngày dài.",
    },
    {
      en: "Setting the suitcase upright beside the door, they said with a grin:",
      vi: "Dựng thẳng chiếc vali ngay cạnh cửa, họ cười tươi nói:",
    },
    {
      en: "Tucking the travel pouch safely inside, they reminded themselves:",
      vi: "Cất gọn chiếc túi đựng giấy tờ vào bên trong, họ tự nhủ:",
    },
    {
      en: "Good stitching and strong hardware always show their worth on busy trips.",
      vi: "Đường may chắc và phụ kiện bền lúc nào cũng phát huy giá trị trong những chuyến đi bận rộn.",
    },
    {
      en: "Comparing the size against their everyday essentials, they murmured:",
      vi: "Ướm kích cỡ túi với những món đồ mang hằng ngày, họ khẽ nói:",
    },
    {
      en: "Once every cable and notebook had its own pocket, everything clicked:",
      vi: "Khi từng sợi cáp và cuốn sổ đều có ngăn riêng, mọi thứ khớp đâu vào đấy:",
    },
    {
      en: "Swinging the bag over one shoulder with ease, they laughed:",
      vi: "Khoác nhẹ chiếc túi lên vai một cách thoải mái, họ bật cười:",
    },
    {
      en: "Before heading out the door, one quick bag check made all the difference:",
      vi: "Trước khi bước ra khỏi nhà, một lượt kiểm tra túi thật nhanh đã tạo nên khác biệt:",
    },
    {
      en: "Look how clean and structured that silhouette stays even when full:",
      vi: "Nhìn phom túi vẫn đứng dáng gọn gàng ngay cả lúc đựng đầy đồ xem:",
    },
    {
      en: "Zipping the final latch shut, they summed up the whole trip:",
      vi: "Đóng nốt chốt khóa cuối cùng, họ tóm gọn cả chuyến đi:",
    },
  ],
  "Bath Fixtures": [
    {
      en: "Turning the chrome faucet handle to test the flow, they remarked:",
      vi: "Mở tay gạt vòi nước mạ crôm để thử dòng chảy, họ nhận xét:",
    },
    {
      en: "Wiping a drop of water off the porcelain edge, someone pointed out:",
      vi: "Lau giọt nước vương trên mép sứ, một người liền chỉ ra:",
    },
    {
      en: "One small bathroom upgrade can make every morning routine feel calmer.",
      vi: "Chỉ một nâng cấp nhỏ trong phòng tắm cũng đủ khiến mỗi buổi sáng thêm thư thái.",
    },
    {
      en: "Checking the water pressure and drain speed together, they added:",
      vi: "Kiểm tra cùng lúc áp lực nước và tốc độ thoát sàn, họ nói thêm:",
    },
    {
      en: "Nothing ruins a quiet evening faster than a leaky tap or foggy mirror!",
      vi: "Chẳng gì làm cụt hứng buổi tối yên bình nhanh bằng chiếc vòi rò nước hay tấm gương mờ hơi!",
    },
    {
      en: "Stepping back to check the mirror alignment above the sink, they noted:",
      vi: "Lùi lại ngắm độ cân đối của tấm gương phía trên chậu rửa, họ ghi chú:",
    },
    {
      en: "Wait until you feel how smooth and steady the hot water runs now:",
      vi: "Đợi thử cảm giác dòng nước ấm giờ chảy êm và đều cỡ nào nhé:",
    },
    {
      en: "Inspecting the seal underneath the basin with a flashlight, they observed:",
      vi: "Soi đèn kiểm tra khớp nối bên dưới gầm chậu rửa, họ nhận thấy:",
    },
    {
      en: "Fresh towels and shiny fixtures instantly give a bathroom that spa feel.",
      vi: "Khăn sạch thơm và thiết bị sáng bóng lập tức mang lại cho phòng tắm cảm giác như spa.",
    },
    {
      en: "Lining up the soap dispenser neatly beside the basin, they smiled:",
      vi: "Đặt ngay ngắn chai xà phòng cạnh lòng chậu rửa, họ mỉm cười:",
    },
    {
      en: "Adjusting the showerhead angle by just a notch, they commented:",
      vi: "Chỉnh góc bát sen nghiêng thêm đúng một nấc, họ bình luận:",
    },
    {
      en: "Good plumbing is the kind you never have to worry about twice.",
      vi: "Hệ thống ống nước tốt là thứ bạn chẳng bao giờ phải lo sửa tới lần thứ hai.",
    },
    {
      en: "Testing the flush button and listening closely, they said:",
      vi: "Nhấn thử nút xả rồi lắng nghe thật kỹ, họ nói:",
    },
    {
      en: "Once the clutter was cleared off the vanity counter, one thought stood out:",
      vi: "Khi đồ đạc lộn xộn trên mặt bàn rửa đã dọn sạch, một ý nghĩ hiện lên rõ rệt:",
    },
    {
      en: "Hanging a fresh towel neatly over the chrome rail, they chuckled:",
      vi: "Vắt ngay ngắn chiếc khăn mới lên thanh treo mạ crôm, họ bật cười:",
    },
    {
      en: "Even a compact bathroom feels luxurious when every fixture works smoothly:",
      vi: "Ngay cả phòng tắm nhỏ gọn cũng thấy sang trọng khi mọi thiết bị đều vận hành trơn tru:",
    },
    {
      en: "Giving the glass door one quick pass with the squeegee, they observed:",
      vi: "Gạt nhanh vách kính một lượt cho trong veo, họ nhận xét:",
    },
    {
      en: "Before closing the bathroom door behind them, they summed it up:",
      vi: "Trước khi khép cửa phòng tắm lại, họ chốt một câu:",
    },
  ],
};
