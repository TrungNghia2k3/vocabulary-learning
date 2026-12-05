import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH5_STORIES: RawStoryEntry[] = [
  // ======================== NATURE / WEATHER & ENVIRONMENT (21 stories) ========================
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌦️",
    titleEn: "Morning Coffee Under a Gentle Drizzle",
    titleVi: "Cà phê sáng dưới làn mưa phùn dịu nhẹ",
    speakers: ["Linh", "Noah"],
    introEn:
      "A fine morning drizzle misted the pine needles along the hillside café as Linh and Noah pulled their chairs beneath the tin awning. Instead of rushing indoors, they watched silver droplets bead on the wooden railing while steam curled from their cups.",
    introVi:
      "Cơn mưa phùn buổi sáng phủ sương mỏng lên những tán thông bên quán cà phê sườn đồi khi Linh và Noah kéo ghế vào dưới mái hiên tôn. Thay vì vội vã vào trong nhà, cả hai ngắm từng hạt nước bạc đọng trên lan can gỗ trong lúc làn khói ấm bốc lên từ tách cà phê.",
    outroEn:
      "By the time the drizzle softened into pale sunlight, they agreed that quiet rainy mornings beat blazing skies every time.",
    outroVi:
      "Khi làn mưa phùn dịu hẳn và nhường chỗ cho nắng nhạt, cả hai đồng ý rằng những buổi sáng mưa êm ả luôn dễ chịu hơn trời nắng gắt.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "☔",
    titleEn: "Sudden Coastal Showers on Two Wheels",
    titleVi: "Cơn mưa rào bất chợt trên cung đường ven biển",
    speakers: ["Minh", "Chloe"],
    introEn:
      "Dark rain clouds swept in off the bay just five minutes after Minh and Chloe biked past the lighthouse. Brief, pelting showers soaked their handlebars before they ducked beneath a breezy fisherman's shelter to wait it out.",
    introVi:
      "Những đám mây đen từ vịnh kéo tới chỉ năm phút sau khi Minh và Chloe đạp xe ngang qua ngọn hải đăng. Cơn mưa rào bất chợt trút xối xả lên tay lái trước khi cả hai kịp tấp vào chòi gỗ thoáng gió của ngư dân để trú tạm.",
    outroEn:
      "Ten minutes later, a crisp rainbow arched across the sparkling sea and made the soaked jerseys totally worth it.",
    outroVi:
      "Mười phút sau, cầu vồng rực rỡ vắt ngang mặt biển lấp lánh khiến bộ quần áo ướt sũng cũng trở nên hoàn toàn xứng đáng.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "⛈️",
    titleEn: "Watching the Summer Thunderstorm Roll In",
    titleVi: "Ngắm cơn giông mùa hè kéo qua sườn đồi",
    speakers: ["Trang", "Ben"],
    introEn:
      "Distant rumbles shook the windowpanes as violet lightning flickered behind the mountain ridge. Trang and Ben brewed ginger tea on the cabin porch, counting the seconds between each bright flash and the booming thunder.",
    introVi:
      "Tiếng sấm xa làm rung nhẹ khung cửa kính khi những tia chớp tím lóe lên sau rặng núi. Trang và Ben pha trà gừng ngoài hiên gỗ, cùng nhau đếm từng giây giữa ánh chớp sáng lòa và tiếng sấm rền vang.",
    outroEn:
      "Once the thunderstorm rolled away toward the coast, the washed-clean air smelled richer than any perfume.",
    outroVi:
      "Khi cơn giông tan dần về phía biển, bầu không khí sạch mát sau mưa thơm dịu hơn bất kỳ mùi hương nào.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌫️",
    titleEn: "Winding Through Thick Mountain Fog",
    titleVi: "Chầm chậm băng qua đèo núi ngập sương mù",
    speakers: ["Huy", "Maya"],
    introEn:
      "A blanket of thick white fog swallowed the winding mountain pass until even the yellow road markers vanished ten meters ahead. Switching on the hazard lights, Huy kept both hands steady on the wheel while Maya watched the cliffside guardrails.",
    introVi:
      "Màn sương mù trắng xóa dày đặc bao trùm con đèo uốn lượn khiến ngay cả vạch kẻ đường màu vàng cách mười mét cũng mờ khuất. Bật đèn cảnh báo, Huy giữ chắc tay lái còn Maya căng mắt quan sát dải hộ lan ven vách núi.",
    outroEn:
      "Breaking out above the fog layer into dazzling blue sky felt like stepping onto the roof of the world.",
    outroVi:
      "Lúc vượt lên khỏi tầng sương mù để chạm tới bầu trời xanh ngắt, cả hai có cảm giác như vừa đặt chân lên nóc nhà thế giới.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🥵",
    titleEn: "Midday Refuge From the Scorching Heat",
    titleVi: "Tránh cái nắng như đổ lửa giữa trưa",
    speakers: ["An", "Lucas"],
    introEn:
      "Heat waves shimmered off the dusty valley road as the thermometer climbed past thirty-nine degrees by noon. Exhausted by the scorching sun, An and Lucas spread their mat under an ancient banyan tree where the shade felt ten degrees cooler.",
    introVi:
      "Hơi nóng bốc lên lấp loáng trên con đường thung lũng bụi bặm khi nhiệt kế vượt quá ba mươi chín độ ngay giữa trưa. Kiệt sức dưới cái nắng như đổ lửa, An và Lucas trải tấm bạt dưới gốc đa cổ thụ, nơi bóng râm mát hẳn đi cả chục độ.",
    outroEn:
      "Sipping cold lime water beneath rustling leaves taught them never to underestimate the power of a single mature shade tree.",
    outroVi:
      "Nhấp ngụm nước chanh mát lạnh dưới tán lá rì rào giúp cả hai hiểu rằng sức mạnh làm mát của một tán cây lâu năm thật kỳ diệu.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "💧",
    titleEn: "Before the Heavy Humidity Finally Breaks",
    titleVi: "Trước khi cơn oi bức ẩm nặng tan biến",
    speakers: ["Vy", "Sam"],
    introEn:
      "The afternoon air hung so thick with tropical humidity that even standing still on the balcony left Vy fanning herself with a notebook. Down on the street, dragonflies dipped low over the grass—a sure sign that the stagnant heat was about to snap.",
    introVi:
      "Không khí buổi chiều ẩm nặng và oi bức đến mức chỉ đứng yên ngoài ban công cũng khiến Vy phải lấy vở quạt liên tục. Dưới sân, từng đàn chuồn chuồn bay là là sát mặt cỏ — dấu hiệu chắc chắn rằng cơn oi ả sắp được giải tỏa.",
    outroEn:
      "When the first cool gust swept through the screen door, both Vy and Sam cheered like their team had scored a winning goal.",
    outroVi:
      "Khi luồng gió mát đầu tiên ùa qua cửa lưới, cả Vy lẫn Sam reo lên vui sướng chẳng khác nào đội nhà vừa ghi bàn quyết định.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "⛰️",
    titleEn: "Sunrise Above the Pine-Covered Summit",
    titleVi: "Bình minh trên đỉnh núi phủ đầy thông xanh",
    speakers: ["Khang", "Emma"],
    introEn:
      "Starting their outdoor hike at four in the morning meant climbing steep rocky switchbacks by the glow of two small headlamps. Every sore calf faded the instant Khang and Emma stepped onto the breezy mountain ridge and watched gold spill over a sea of clouds.",
    introVi:
      "Bắt đầu chuyến leo núi lúc bốn giờ sáng đồng nghĩa với việc phải vượt qua những khúc cua đá dốc đứng dưới ánh đèn pin đội đầu. Mọi cơn mỏi chân lập tức tan biến ngay khoảnh khắc Khang và Emma bước lên đỉnh núi lộng gió và ngắm sắc vàng trải khắp biển mây.",
    outroEn:
      "Sharing warm rice balls on that granite ledge became the kind of mountain memory that stays sharp for years.",
    outroVi:
      "Cùng nhau ăn những nắm cơm ấm trên mỏm đá hoa cương ấy đã trở thành ký ức leo núi khó phai suốt nhiều năm sau.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌊",
    titleEn: "Footsteps Along the Windswept Coastline",
    titleVi: "Dạo bước dọc bờ biển lộng gió",
    speakers: ["Mai", "Ethan"],
    introEn:
      "Turquoise waves crashed into lacy white foam against the rugged sandstone cliffs stretching down the coastline. Mai and Ethan zipped up their windbreakers and followed the narrow bluff path, tasting salt spray on every sea breeze.",
    introVi:
      "Những con sóng xanh ngọc xô vào vách đá sa thạch tạo thành bọt trắng xóa dọc bờ biển hoang sơ. Mai và Ethan kéo khóa áo gió rồi men theo lối mòn trên triền vách, cảm nhận vị mặn của biển trong từng cơn gió thổi qua.",
    outroEn:
      "Standing where the land dropped sharply into the Pacific reminded them how vast and wild the shoreline truly is.",
    outroVi:
      "Đứng nơi dải đất dốc thẳng xuống đại dương khiến cả hai cảm nhận rõ vẻ rộng lớn và hoang dã của đường bờ biển.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🏞️",
    titleEn: "A Quiet Morning in the Emerald Valley",
    titleVi: "Buổi sáng tĩnh lặng giữa thung lũng ngọc bích",
    speakers: ["Nam", "Hannah"],
    introEn:
      "Nestled between two towering limestone ranges, the emerald valley looked untouched by city traffic or rushing schedules. Nam and Hannah crossed a narrow bamboo footbridge while river mist drifted lazily across bright green rice terraces.",
    introVi:
      "Nằm gọn giữa hai dãy núi đá vôi sừng sững, thung lũng xanh màu ngọc bích dường như tách biệt hoàn toàn với khói bụi và nhịp sống hối hả. Nam và Hannah đi qua cây cầu tre nhỏ trong lúc làn sương sông lững lờ trôi trên những thửa ruộng bậc thang xanh mướt.",
    outroEn:
      "Leaving the valley at dusk, they felt as rested as if they had slept for an entire week.",
    outroVi:
      "Rời thung lũng khi hoàng hôn buông xuống, cả hai thấy cơ thể nhẹ nhõm như vừa được nghỉ ngơi trọn vẹn suốt một tuần.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "☀️",
    titleEn: "Switching On Our First Rooftop Solar Panels",
    titleVi: "Ngày đầu bật hệ thống pin mặt trời trên mái nhà",
    speakers: ["Tuấn", "Lan"],
    introEn:
      "After months of comparing energy bills and sun angles, Tuấn and Lan finally watched technicians bolt gleaming blue solar panels onto their south-facing roof. The moment the inverter hummed to life, their home display showed clean sunlight powering the whole house.",
    introVi:
      "Sau nhiều tháng so sánh hóa đơn điện và hướng nắng, Tuấn và Lan cuối cùng cũng chứng kiến đội kỹ thuật lắp xong những tấm pin mặt trời xanh bóng lên mái nhà hướng nam. Ngay khi bộ biến tần khẽ rung lên, màn hình theo dõi báo nguồn điện sạch từ ánh nắng đã cấp cho cả ngôi nhà.",
    outroEn:
      "Checking the live solar app quickly became their favorite sunny-day ritual, right beside morning coffee.",
    outroVi:
      "Mở ứng dụng xem sản lượng điện mặt trời nhanh chóng trở thành thói quen yêu thích mỗi ngày nắng của hai vợ chồng, chỉ sau ly cà phê sáng.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌬️",
    titleEn: "Cycling Beneath the Coastal Wind Turbines",
    titleVi: "Đạp xe dưới những cánh quạt điện gió ven biển",
    speakers: ["Khoa", "Clara"],
    introEn:
      "Row after row of towering white wind turbines turned with slow, hypnotic grace along the breezy southern cape. Pedaling into the steady ocean gusts, Khoa and Clara paused beneath a turbine tower to listen to the soft whoosh of clean energy in motion.",
    introVi:
      "Hàng nối hàng những trụ điện gió trắng muốt sừng sững xoay đều chậm rãi dọc mũi đất lộng gió miền duyên hải. Đạp xe ngược những cơn gió biển bền bỉ, Khoa và Clara dừng chân dưới một trụ quạt khổng lồ để lắng nghe tiếng vù nhẹ của nguồn năng lượng sạch đang vận hành.",
    outroEn:
      "Seeing relentless coastal wind transformed into electricity for thousands of homes made the headwind feel almost friendly.",
    outroVi:
      "Chứng kiến luồng gió biển không ngừng nghỉ được biến thành điện năng cho hàng nghìn hộ dân khiến cơn gió ngược cũng trở nên đáng mến hơn.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "♻️",
    titleEn: "Saturday Morning at the Recycling Hub",
    titleVi: "Sáng thứ Bảy ở trạm tái chế khu phố",
    speakers: ["Thảo", "Daniel"],
    introEn:
      "Every Saturday, neighbors arrived at the corner courtyard carrying rinsed glass jars, flattened cardboard, and tangled e-waste cables. Thảo and Daniel staffed the sorting tables, helping newcomers separate recyclable plastics from everyday compost.",
    introVi:
      "Sáng thứ Bảy nào, người dân trong khu cũng mang lọ thủy tinh đã rửa sạch, thùng bìa gấp gọn và dây cáp điện tử hỏng ra khoảng sân góc phố. Thảo và Daniel phụ trách bàn phân loại, hướng dẫn những người mới đến tách nhựa tái chế khỏi rác hữu cơ ủ phân.",
    outroEn:
      "Watching twelve overflowing bins leave for the recycling plant instead of a landfill gave the whole block a quiet surge of pride.",
    outroVi:
      "Nhìn mười hai thùng rác phân loại đầy ắp được chở thẳng tới nhà máy tái chế thay vì bãi chôn lấp khiến cả khu phố ngập tràn niềm tự hào giản dị.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌱",
    titleEn: "Replanting a Hillside Scarred by Deforestation",
    titleVi: "Trồng lại rừng trên sườn đồi từng bị chặt phá",
    speakers: ["Đức", "Rachel"],
    introEn:
      "Years of illegal deforestation had left the upper slope bare, eroding red soil into the creek after every heavy rain. Armed with muddy shovels and trays of native saplings, Đức and Rachel joined fifty volunteers determined to stitch the forest back together.",
    introVi:
      "Nhiều năm nạn phá rừng trái phép đã để lại sườn đồi trọc lốc, khiến đất đỏ trôi xuống suối sau mỗi trận mưa lớn. Cầm xẻng lấm bùn cùng những khay cây bản địa non, Đức và Rachel hòa vào năm mươi tình nguyện viên quyết tâm vá lại mảng xanh cho cánh rừng.",
    outroEn:
      "Standing back to look at hundreds of staked young trees, they pictured the shaded canopy hikers would walk under twenty years from now.",
    outroVi:
      "Lùi lại ngắm hàng trăm gốc cây non vừa dựng cọc chống, họ hình dung ra tán rừng râm mát mà người đi bộ sẽ bước qua sau hai mươi năm nữa.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🥾",
    titleEn: "Following the Mossy Waterfall Trail",
    titleVi: "Lần theo lối mòn rừng rêu tới thác nước",
    speakers: ["Ngọc", "Leo"],
    introEn:
      "Ferns brushed against their knees as Ngọc and Leo followed a shaded forest trail that crossed the same cold stream three times. The roar of falling water grew louder around every bend until a silver cascade burst through the emerald canopy.",
    introVi:
      "Những tán dương xỉ khẽ chạm vào đầu gối khi Ngọc và Leo men theo con đường rừng râm mát băng qua cùng một dòng suối lạnh tới ba lần. Tiếng nước đổ mỗi lúc một vang dội qua từng khúc quanh cho tới khi dòng thác bạc hiện ra giữa tán cây xanh mướt.",
    outroEn:
      "Dipping their dusty hiking boots beside the misting pool made every uphill kilometer feel effortlessly earned.",
    outroVi:
      "Tháo đôi giày leo núi bám bụi ngồi nghỉ bên hồ nước phả hơi mát khiến từng cây số đường dốc đều trở nên hoàn toàn xứng đáng.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🍂",
    titleEn: "When the First Cold Front Swept the Ridge",
    titleVi: "Khi đợt gió lạnh đầu mùa tràn qua sống núi",
    speakers: ["Bảo", "Sophie"],
    introEn:
      "All afternoon the camp had been warm enough for T-shirts, yet within twenty minutes of sunset a crisp cold front tumbled down the mountain slope. Bảo and Sophie hurriedly staked down the tent flaps and layered wool sweaters as dry leaves swirled past the firepit.",
    introVi:
      "Suốt buổi chiều khu cắm trại vẫn đủ ấm để mặc áo phông, vậy mà chỉ hai mươi phút sau hoàng hôn, đợt không khí lạnh sắc nét đã tràn xuống sườn núi. Bảo và Sophie vội đóng chặt cọc lều rồi khoác thêm áo len khi lá khô xoay tròn quanh bếp lửa.",
    outroEn:
      "Listening to the brisk mountain wind outside a snug canvas tent turned out to be the coziest sleep of the entire year.",
    outroVi:
      "Nằm trong chiếc lều vải ấm áp lắng nghe gió núi thổi rít bên ngoài hóa ra lại mang đến giấc ngủ dễ chịu nhất cả năm.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌿",
    titleEn: "Clearing Plastic From the Mangrove Estuary",
    titleVi: "Chèo kayak nhặt rác nhựa trong rừng ngập mặn",
    speakers: ["Quỳnh", "Owen"],
    introEn:
      "At low tide, tangled plastic bottles and stray fishing nets clung stubbornly to the arching roots of the coastal mangroves. Gliding quietly in two yellow kayaks, Quỳnh and Owen filled mesh sacks while white egrets watched curiously from the branches above.",
    introVi:
      "Lúc thủy triều rút, chai nhựa và lưới đánh cá cũ vướng chặt vào bộ rễ chằng chịt của rừng ngập mặn ven biển. Khẽ khàng lướt đi trên hai chiếc kayak vàng, Quỳnh và Owen gom đầy từng bao lưới trong khi đàn cò trắng tò mò dõi theo từ cành cây phía trên.",
    outroEn:
      "Paddling back with clean water reflecting the tangled green roots felt like giving the shoreline room to breathe again.",
    outroVi:
      "Chèo thuyền trở về giữa làn nước trong phản chiếu hàng rễ xanh mướt mang lại cảm giác như vừa giúp bờ biển thở phào nhẹ nhõm.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌧️",
    titleEn: "The First Rain After a Month-Long Dry Spell",
    titleVi: "Cơn mưa đầu tiên sau một tháng nắng hạn",
    speakers: ["Hải"],
    introEn:
      "Four straight weeks without a drop of rain had turned the neighborhood lawns brittle and coated every window ledge in pale dust. When fat evening droplets finally tapped the rooftops, Hải threw open the balcony shutters to breathe in the unmistakable earthy scent of wet soil.",
    introVi:
      "Bốn tuần liền không một giọt mưa đã khiến bãi cỏ quanh khu phố úa vàng và phủ lớp bụi nhạt lên mọi bậu cửa sổ. Khi những hạt mưa chiều to tròn cuối cùng cũng gõ nhịp lên mái nhà, Hải mở tung cửa chớp ban công để hít căng mùi đất ẩm đặc trưng.",
    outroEn:
      "Watching thirsty garden leaves perk back up within minutes reminded him how deeply every living thing waits on the sky.",
    outroVi:
      "Ngắm những tán lá vườn héo rũ tươi tỉnh trở lại chỉ sau vài phút khiến anh nhận ra mọi sinh vật đều mong ngóng bầu trời đến nhường nào.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌼",
    titleEn: "Wildflowers Across the Sunlit Highland Valley",
    titleVi: "Mùa hoa dại nở rộ khắp thung lũng cao nguyên",
    speakers: ["Yến", "Toby"],
    introEn:
      "Spring showers had transformed the quiet highland valley into a rolling carpet of yellow daisies and wild lavender. Yến and Toby left their phones on airplane mode and wandered along the narrow dirt track while honeybees hummed from blossom to blossom.",
    introVi:
      "Những cơn mưa xuân đã biến thung lũng cao nguyên yên ả thành tấm thảm trải dài hoa cúc vàng và oải hương dại. Yến và Toby bật chế độ máy bay cho điện thoại rồi thong thả đi dọc con đường đất nhỏ giữa tiếng ong mật vo ve từ bông hoa này sang bông hoa khác.",
    outroEn:
      "Neither of them took a single video, yet both remembered the exact shade of gold lighting the meadow before dusk.",
    outroVi:
      "Không ai quay lấy một đoạn video nào, vậy mà cả hai đều nhớ như in sắc vàng rực rỡ phủ lên cánh đồng trước lúc chạng vạng.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌳",
    titleEn: "Mapping Cool Shade in a Concrete Heat Island",
    titleVi: "Đo nhiệt độ bóng cây giữa lòng đô thị nắng gắt",
    speakers: ["Phúc", "Nina"],
    introEn:
      "Equipped with pocket thermometers, Phúc and Nina spent a scorching afternoon comparing bare asphalt intersections against leafy neighborhood parks. Every reading told the same dramatic story: where old tree canopies arched overhead, the pavement stayed dramatically cooler.",
    introVi:
      "Mang theo nhiệt kế bỏ túi, Phúc và Nina dành trọn buổi chiều nắng gắt để so sánh những ngã tư trải nhựa trơ trọi với công viên rợp bóng cây. Từng con số đo được đều cho thấy cùng một kết quả rõ rệt: nơi có tán cây cổ thụ che phủ, mặt đường mát hơn hẳn một cách đáng kinh ngạc.",
    outroEn:
      "Presenting their shade map at the town hall convinced the committee to fund forty new street trees before next summer.",
    outroVi:
      "Bản đồ bóng mát họ trình bày tại cuộc họp phường đã thuyết phục ủy ban duyệt kinh phí trồng thêm bốn mươi cây xanh ven đường trước mùa hè tới.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🌤️",
    titleEn: "Reading the Sky Before Launching the Kayak",
    titleVi: "Đọc dấu hiệu bầu trời trước khi hạ thủy kayak",
    speakers: ["Sơn", "Kate"],
    introEn:
      "The morning water looked glassy and inviting, yet low gray clouds stacked ominously along the western horizon. Trusting the falling barometric reading over their impatience, Sơn and Kate delayed their coastal paddle by two hours until the squall line swept past.",
    introVi:
      "Mặt nước buổi sáng phẳng lặng đầy mời gọi, nhưng những dải mây xám thấp lại xếp tầng đáng ngại nơi chân trời phía tây. Tin vào chỉ số khí áp giảm thay vì sự nóng lòng của mình, Sơn và Kate lùi chuyến chèo kayak ven biển lại hai tiếng cho tới khi dải mưa giông quét qua.",
    outroEn:
      "Gliding out onto calm, sunlit turquoise water proved that respecting the weather always beats racing against it.",
    outroVi:
      "Lướt thuyền ra làn nước xanh ngọc êm ả ngập nắng chứng minh rằng tôn trọng thời tiết luôn khôn ngoan hơn cố chạy đua với thiên nhiên.",
  },
  {
    topic: "Nature / Weather & Environment",
    emoji: "🍃",
    titleEn: "A Zero-Waste Picnic on the Windy Ridge",
    titleVi: "Buổi dã ngoại không rác thải trên đồi gió",
    speakers: ["Hương", "Alex"],
    introEn:
      "Instead of single-use wrappers and plastic forks, Hương and Alex packed sandwiches in beeswax cloth and steel containers for their weekend ridge hike. After lunch, they even picked up stray snack bags left behind by careless visitors near the trail sign.",
    introVi:
      "Thay vì mang hộp xốp và nĩa nhựa dùng một lần, Hương và Alex gói bánh mì bằng vải sáp ong và hộp thép cho chuyến đi bộ cuối tuần lên đồi. Ăn trưa xong, cả hai còn nhặt thêm mấy vỏ gói đồ ăn vặt mà du khách vô ý bỏ lại gần biển chỉ dẫn đường mòn.",
    outroEn:
      "Walking down the hill with an empty snack tin and a full litter bag left them feeling like true stewards of the trail.",
    outroVi:
      "Xuống đồi với hộp đồ ăn rỗng và túi rác thu gom đầy ắp khiến cả hai thấy mình như những người giữ gìn con đường mòn thực thụ.",
  },

  // ======================== EMOTIONS / PERSONALITY & RELATIONSHIPS (20 stories) ========================
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🎉",
    titleEn: "Too Thrilled to Sit Still",
    titleVi: "Vỡ òa hạnh phúc chẳng thể ngồi yên",
    speakers: ["Linh", "Chloe"],
    introEn:
      "Linh had refreshed her inbox thirty times since breakfast, bracing herself for another polite rejection. When the scholarship acceptance email finally popped up in bold letters, she leaped off the sofa so thrilled that she nearly spilled her iced tea.",
    introVi:
      "Từ sau bữa sáng Linh đã tải lại hộp thư ba mươi lần, chuẩn bị sẵn tinh thần đón thêm một lời từ chối lịch sự. Đến khi email thông báo trúng học bổng cuối cùng cũng hiện ra đậm nét, cô bật dậy khỏi ghế sofa mừng rỡ đến suýt làm đổ ly trà đá.",
    outroEn:
      "Calling Chloe to celebrate made the joy feel twice as real—and ten times louder.",
    outroVi:
      "Gọi điện báo tin vui cho Chloe khiến niềm hạnh phúc như nhân đôi sự chân thật — và rộn ràng gấp mười lần.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "😮‍💨",
    titleEn: "When Everything Feels Overwhelming at Once",
    titleVi: "Khi mọi áp lực ập đến cùng một lúc",
    speakers: ["Minh", "Sarah"],
    introEn:
      "Three tight deadlines, a leaking kitchen sink, and a missed family dinner collided in a single exhausting Tuesday. Feeling completely overwhelmed, Minh closed his laptop and finally admitted to Sarah that he could not juggle everything alone.",
    introVi:
      "Ba hạn chót gấp gáp, bồn rửa bát rò nước và bữa cơm gia đình bị lỡ dồn cả vào một ngày thứ Ba kiệt sức. Cảm thấy choáng ngợp hoàn toàn, Minh gập máy tính lại và lần đầu thú nhận với Sarah rằng anh không thể một mình xoay xở hết mọi thứ.",
    outroEn:
      "Breaking the mountain of chores into three small steps over hot noodles reminded him that asking for help is strength, not failure.",
    outroVi:
      "Cùng nhau chia núi việc thành ba bước nhỏ bên tô mì nóng nhắc anh nhớ rằng biết nhờ giúp đỡ là bản lĩnh, chứ không phải yếu đuối.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "😌",
    titleEn: "The Deepest Sigh of Relief",
    titleVi: "Tiếng thở phào nhẹ nhõm nhất năm",
    speakers: ["Trang", "David"],
    introEn:
      "Waiting outside the clinic hallway while her father finished his follow-up scan felt like the longest hour of Trang's life. The moment the doctor stepped out smiling with completely clear results, her tense shoulders dropped in pure, shaky relief.",
    introVi:
      "Ngồi chờ ngoài hành lang phòng khám trong lúc bố chụp kiểm tra lại tưởng như là một tiếng đồng hồ dài nhất cuộc đời Trang. Khoảnh khắc bác sĩ bước ra mỉm cười báo kết quả hoàn toàn bình thường, đôi vai căng cứng của cô thả lỏng trong niềm nhẹ nhõm đến run người.",
    outroEn:
      "Walking out into the bright afternoon sunshine with David, even the ordinary street noise sounded like music.",
    outroVi:
      "Bước ra ánh nắng chiều rực rỡ cùng David, ngay cả tiếng phố xá ồn ã thường ngày cũng nghe êm ái như một bản nhạc.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "😤",
    titleEn: "Pushing Past Stubborn Frustration",
    titleVi: "Vượt qua cơn bực bội khi mọi thứ cứ hỏng hóc",
    speakers: ["Huy", "Ben"],
    introEn:
      "After spending four straight hours fixing the same coding bug only to watch the app crash again, Huy felt frustration boiling right behind his eyes. Before he could slam the keyboard, Ben slid a cold glass of water beside him and insisted on a ten-minute walk outside.",
    introVi:
      "Sau bốn tiếng liên tục sửa đúng một lỗi lập trình để rồi vẫn thấy ứng dụng sập lại, Huy cảm thấy cơn bực bội dâng lên tận cổ. Trước khi anh kịp đập tay xuống bàn phím, Ben đặt ly nước mát bên cạnh rồi nhất quyết kéo anh ra ngoài đi dạo mười phút.",
    outroEn:
      "Coming back with a cooled head let Huy spot the missing comma in thirty seconds flat.",
    outroVi:
      "Quay lại bàn với cái đầu dịu xuống giúp Huy phát hiện ra dấu phẩy bị thiếu chỉ trong đúng ba mươi giây.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "📷",
    titleEn: "A Shoebox Full of Sweet Nostalgia",
    titleVi: "Chiếc hộp giày chất đầy nỗi hoài niệm dịu dàng",
    speakers: ["Mai", "Lan"],
    introEn:
      "Helping her mother clear out the attic, Mai uncovered a faded cardboard shoebox stuffed with handwritten letters, cinema ticket stubs, and blurry summer photos. A warm wave of nostalgia swept over her as she and Lan traced names from primary school.",
    introVi:
      "Phụ mẹ dọn gác mái, Mai tìm thấy chiếc hộp giày bạc màu chứa đầy thư viết tay, cuống vé xem phim và những tấm ảnh mùa hè hơi nhòe. Một làn sóng hoài niệm ấm áp ùa về khi cô và Lan cùng đọc lại từng cái tên thuở tiểu học.",
    outroEn:
      "Though time had carried everyone down different roads, holding those small paper treasures made their younger selves feel close again.",
    outroVi:
      "Dù thời gian đã đưa mỗi người rẽ sang một ngả, cầm trên tay những món kỷ vật giấy nhỏ bé ấy khiến tuổi thơ của họ như ùa về ngay trước mắt.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🙏",
    titleEn: "A Handwritten Note for Quiet Kindness",
    titleVi: "Tấm thiệp viết tay gửi lời cảm ơn lặng thầm",
    speakers: ["An", "Mrs. Hoa"],
    introEn:
      "All month while An recovered from a sprained ankle, Mrs. Hoa next door had quietly left warm soup and fresh oranges on the doorstep without ever waiting for praise. Feeling deeply grateful, An baked a loaf of banana bread and tucked a heartfelt thank-you card beside it.",
    introVi:
      "Suốt một tháng An nghỉ dưỡng vì bong gân cổ chân, cô Hoa hàng xóm lặng lẽ đặt súp nóng và cam tươi trước bậc cửa mà chẳng bao giờ đợi lời khen. Lòng tràn ngập sự biết ơn, An tự tay nướng một ổ bánh chuối và kẹp thêm tấm thiệp cảm ơn chân thành.",
    outroEn:
      "Seeing Mrs. Hoa's eyes crinkle with surprise proved that small expressions of gratitude brighten two hearts at once.",
    outroVi:
      "Nhìn khóe mắt cô Hoa ánh lên niềm bất ngờ đủ chứng minh rằng lời cảm ơn giản dị luôn sưởi ấm cả hai trái tim cùng lúc.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "😔",
    titleEn: "Owning Up After Snapping in Anger",
    titleVi: "Dũng cảm nhận lỗi sau lúc lỡ lời nóng nảy",
    speakers: ["Khang", "Vy"],
    introEn:
      "Exhausted from a bad day at work, Khang had snapped unfairly at Vy over a tiny misplaced receipt. An hour later, feeling deeply ashamed of his sharp tone, he knocked on the study door with no excuses—only a quiet, honest apology.",
    introVi:
      "Mệt mỏi sau một ngày làm việc tệ hại, Khang đã gắt gỏng vô lý với Vy chỉ vì một tờ hóa đơn để lạc chỗ. Một tiếng sau, cảm thấy vô cùng hổ thẹn vì giọng điệu gay gắt của mình, anh gõ cửa phòng đọc mà không biện minh gì — chỉ mang theo lời xin lỗi chân thành.",
    outroEn:
      "Vy's forgiving hug taught him that real maturity is measured by how quickly you repair a hurt, not by pretending you never make mistakes.",
    outroVi:
      "Cái ôm bao dung của Vy giúp anh hiểu rằng sự trưởng thành thực sự nằm ở việc sửa sai nhanh đến đâu, chứ không phải giả vờ mình chưa từng mắc lỗi.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "💚",
    titleEn: "Being Honest About a Pang of Jealousy",
    titleVi: "Thẳng thắn thừa nhận chút chạnh lòng ghen tị",
    speakers: ["Ngọc", "Maya"],
    introEn:
      "When Maya landed the exact creative role Ngọc had dreamed about for two years, Ngọc clapped warmly yet felt an uncomfortable pang of jealousy settle in her chest. Instead of letting resentment grow in silence, she met Maya for coffee and admitted how conflicted she felt.",
    introVi:
      "Khi Maya nhận được đúng vị trí sáng tạo mà Ngọc hằng mơ ước suốt hai năm, Ngọc vỗ tay chúc mừng nồng nhiệt nhưng vẫn thấy chút chạnh lòng ghen tị len lỏi trong ngực. Thay vì để sự khó chịu lớn dần trong im lặng, cô hẹn Maya uống cà phê và thật lòng chia sẻ cảm xúc mâu thuẫn của mình.",
    outroEn:
      "Maya smiled gently, thanked her for the honesty, and offered to review Ngọc's portfolio together that very weekend.",
    outroVi:
      "Maya mỉm cười dịu dàng, cảm ơn sự thành thật của bạn và đề nghị cùng nhau chỉnh sửa hồ sơ năng lực của Ngọc ngay cuối tuần đó.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "☕",
    titleEn: "Quietly Content on a Slow Sunday Evening",
    titleVi: "Bình yên mãn nguyện trong buổi tối Chủ nhật chậm rãi",
    speakers: ["Nam"],
    introEn:
      "No grand promotion had happened that week, and no exotic trip was booked on the calendar, yet sitting by the open window with soft jazz playing, Nam felt unusually content. Warm lamplight, a tidy desk, and a bowl of home-cooked soup were more than enough.",
    introVi:
      "Tuần đó chẳng có đợt thăng chức đình đám nào, lịch cũng không có chuyến du lịch xa hoa, thế mà ngồi bên khung cửa sổ mở cùng điệu nhạc jazz êm dịu, Nam lại thấy lòng mãn nguyện lạ thường. Ánh đèn vàng ấm, chiếc bàn gọn gàng và bát canh tự nấu đã là quá đủ.",
    outroEn:
      "He realized that genuine contentment rarely arrives with fireworks—it slips in quietly whenever you stop chasing the next big thing.",
    outroVi:
      "Anh nhận ra sự mãn nguyện đích thực hiếm khi đến cùng pháo hoa — nó lặng lẽ ghé thăm bất cứ khi nào ta ngừng mải miết chạy theo điều lớn lao kế tiếp.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🌈",
    titleEn: "Traveling With an Unstoppably Optimistic Friend",
    titleVi: "Đi du lịch cùng cô bạn lạc quan vô đối",
    speakers: ["Thảo", "Emma"],
    introEn:
      "Missing the last regional train in the pouring rain would have ruined most people's weekend, yet Emma's sunny, optimistic spirit refused to sink. Within five minutes, she had found a tiny dumpling shop across the square and declared the delay a lucky plot twist.",
    introVi:
      "Lỡ chuyến tàu cuối cùng trong cơn mưa tầm tã đủ làm hỏng cuối tuần của hầu hết mọi người, nhưng tinh thần lạc quan rạng rỡ của Emma nhất quyết không chịu đầu hàng. Chỉ năm phút sau, cô đã tìm ra quán bánh bao nhỏ bên kia quảng trường và tuyên bố sự cố chậm tàu là một bước ngoặt may mắn.",
    outroEn:
      "Sharing steaming dumplings with laughter echoing off the fogged windows made Thảo grateful for friends who carry their own sunshine.",
    outroVi:
      "Cùng nhau ăn bánh bao nóng hổi giữa tiếng cười vang bên ô cửa mờ hơi nước khiến Thảo thấy thật may mắn vì có những người bạn luôn tự tỏa nắng.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🧱",
    titleEn: "Outsmarting My Lovingly Stubborn Grandfather",
    titleVi: "Đấu trí với ông nội cứng đầu mà đầy thương yêu",
    speakers: ["Tuấn", "Ông Nội"],
    introEn:
      "At seventy-eight, Tuấn's wonderfully stubborn grandfather still insisted on climbing ladders to trim the mango tree all by himself. Knowing direct arguments never worked, Tuấn brought two iced teas and asked his grandfather to be the official chief supervisor from the shaded bench below.",
    introVi:
      "Ở tuổi bảy mươi tám, ông nội vốn nổi tiếng cứng đầu của Tuấn vẫn khăng khăng tự trèo thang tỉa cành xoài một mình. Biết tranh cãi trực diện chẳng bao giờ ăn thua, Tuấn mang ra hai ly trà đá rồi mời ông làm tổng chỉ huy giám sát từ chiếc ghế mát bên dưới.",
    outroEn:
      "Grandpa grumbled for exactly ten seconds before proudly directing every single cut from the comfort of his wooden chair.",
    outroVi:
      "Ông nội càu nhàu đúng mười giây rồi tự hào chỉ đạo từng nhát cắt một cách đầy hào hứng từ chiếc ghế gỗ êm ái.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "✨",
    titleEn: "How a Charismatic Leader Won Over a Tense Room",
    titleVi: "Cách người đồng đội duyên dáng làm dịu cả phòng họp căng thẳng",
    speakers: ["Khoa", "Rachel"],
    introEn:
      "The cross-team meeting began with crossed arms and icy silence after a stressful product delay. Then Rachel walked in with her warm, charismatic energy—greeting everyone by name, cracking one self-deprecating joke, and turning blame into curiosity.",
    introVi:
      "Cuộc họp liên nhóm mở đầu bằng những cái khoanh tay và sự im lặng căng thẳng sau đợt trễ tiến độ sản phẩm. Thế rồi Rachel bước vào với phong thái duyên dáng đầy sức hút — chào từng người bằng tên riêng, pha một câu đùa tự trào nhẹ nhàng và chuyển sự đổ lỗi thành tinh thần cùng tìm giải pháp.",
    outroEn:
      "Watching the entire table lean forward with fresh ideas showed Khoa that true charisma comes from making others feel seen.",
    outroVi:
      "Nhìn cả bàn họp hăng hái đóng góp ý tưởng mới giúp Khoa hiểu rằng sức hút thật sự bắt nguồn từ việc khiến người khác cảm thấy được trân trọng.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🌻",
    titleEn: "The Quiet Power of a Humble Colleague",
    titleVi: "Sức mạnh lặng thầm của người đồng nghiệp khiêm nhường",
    speakers: ["Yến", "Mr. Long"],
    introEn:
      "Mr. Long never boasted during team presentations and always credited his juniors whenever a project won praise. Only at his farewell dinner did Yến discover that this remarkably humble engineer had quietly mentored twelve interns and written the company's core handbook.",
    introVi:
      "Anh Long chưa bao giờ khoe khoang trong các buổi họp nhóm và luôn nhường công cho đàn em mỗi khi dự án được khen ngợi. Mãi tới bữa tiệc chia tay, Yến mới biết người kỹ sư vô cùng khiêm nhường ấy đã âm thầm dìu dắt mười hai thực tập sinh và viết nên cuốn cẩm nang cốt lõi của công ty.",
    outroEn:
      "When the entire floor stood to applaud him, his shy smile proved that quiet excellence speaks louder than any spotlight.",
    outroVi:
      "Khi cả tầng văn phòng đứng dậy vỗ tay tri ân, nụ cười bẽn lẽn của anh chứng minh rằng giá trị thầm lặng luôn vang xa hơn mọi ánh đèn sân khấu.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🧭",
    titleEn: "Crossroads Lunch With My Career Mentor",
    titleVi: "Bữa trưa gỡ rối cùng người cố vấn sự nghiệp",
    speakers: ["Đức", "Ms. Hạnh"],
    introEn:
      "Torn between a safe promotion and a risky creative pivot, Đức scribbled pros and cons on a napkin across from his longtime mentor. Ms. Hạnh did not tell him which door to pick; instead, she asked two sharp, compassionate questions that cut straight through his fear.",
    introVi:
      "Phân vân giữa cơ hội thăng chức an toàn và bước ngoặt sáng tạo đầy rủi ro, Đức gạch kín ưu nhược điểm lên tờ giấy ăn trước mặt người cố vấn lâu năm. Chị Hạnh không bảo cậu phải chọn cánh cửa nào; thay vào đó, chị đặt hai câu hỏi sắc sảo mà ấm áp giúp chạm thẳng vào nỗi sợ của cậu.",
    outroEn:
      "Walking back to the subway, Đức felt steady and clear-eyed, grateful to have a mentor who handed him a compass rather than a script.",
    outroVi:
      "Bước lại ra ga tàu điện, Đức thấy lòng vững vàng và sáng rõ, biết ơn người cố vấn đã trao cho mình chiếc la bàn thay vì một kịch bản có sẵn.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "💍",
    titleEn: "Compromise and Laughter With My Fiancé",
    titleVi: "Học cách thỏa hiệp và bật cười cùng vị hôn phu",
    speakers: ["Quỳnh", "Lucas"],
    introEn:
      "Planning the wedding seating chart with her fiancé started smoothly until they clashed over whether to host a tiny garden dinner or invite every distant cousin. Halfway through the heated debate, Lucas drew a ridiculous cartoon of both of them eloping on a scooter, and Quỳnh burst out laughing.",
    introVi:
      "Lên sơ đồ bàn tiệc cưới cùng vị hôn phu ban đầu rất êm xuôi cho tới khi cả hai bất đồng giữa bữa tối nhỏ ngoài vườn hay mời đủ họ hàng xa gần. Giữa lúc tranh luận căng thẳng, Lucas vẽ một bức biếm họa ngớ ngẩn cảnh hai đứa bỏ trốn trên chiếc xe tay ga khiến Quỳnh bật cười nghiêng ngả.",
    outroEn:
      "They finally settled on a sunny afternoon ceremony with cozy long tables—and a promise never to take seating charts too seriously.",
    outroVi:
      "Cuối cùng cả hai thống nhất làm lễ buổi chiều đầy nắng với những dãy bàn ấm cúng — kèm lời hứa sẽ không bao giờ căng thẳng vì sơ đồ chỗ ngồi nữa.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🤝",
    titleEn: "When a Sibling Becomes Your Best Confidant",
    titleVi: "Khi anh chị em ruột trở thành người tri kỷ thân nhất",
    speakers: ["Hải", "Hương"],
    introEn:
      "Growing up, Hải and his younger sister Hương argued endlessly over the television remote and who got the bigger slice of mango. Years later, sitting on cardboard moving boxes in her first apartment, they realized their noisy childhood rivalry had quietly grown into unshakable trust.",
    introVi:
      "Thuở nhỏ, Hải và em gái Hương suốt ngày chí chóe tranh điều khiển tivi lẫn miếng xoài to hơn. Nhiều năm sau, ngồi trên những thùng các-tông dọn nhà ở căn hộ đầu tiên của em, cả hai nhận ra những trận cãi vã ồn ào ngày bé đã âm thầm lớn lên thành niềm tin vững bền.",
    outroEn:
      "Toasting with paper cups of iced coffee, Hải knew no matter how far life took them, his sister would always be in his corner.",
    outroVi:
      "Cụng nhau ly cà phê đá bằng cốc giấy, Hải biết rằng dù cuộc sống có đưa đi xa tới đâu, em gái vẫn luôn đứng về phía mình.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🕰️",
    titleEn: "Seven Years Gone in Five Minutes",
    titleVi: "Bảy năm xa cách tan biến chỉ sau năm phút",
    speakers: ["Sơn", "Noah"],
    introEn:
      "Before meeting his childhood friend Noah at the airport café, Sơn worried that seven years in different countries might leave them making awkward small talk. Yet the second Noah grinned and used their old middle-school nickname, every trace of distance melted away.",
    introVi:
      "Trước lúc gặp lại người bạn thời thơ ấu Noah ở quán cà phê sân bay, Sơn lo rằng bảy năm sống ở hai đất nước khác nhau sẽ khiến cả hai chỉ biết xã giao gượng gạo. Thế nhưng ngay giây Noah cười toe toét và gọi lại biệt danh hồi cấp hai, mọi khoảng cách lập tức tan biến.",
    outroEn:
      "Two hours flew by like ten minutes, proving that real childhood friendships pick up mid-sentence no matter how many calendars turn.",
    outroVi:
      "Hai tiếng đồng hồ trôi qua nhanh như mười phút, chứng minh rằng tình bạn thời thơ ấu đích thực luôn có thể nối tiếp ngay giữa câu chuyện dù bao mùa lịch đã trôi qua.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "💬",
    titleEn: "A Balcony Heart-to-Heart Past Midnight",
    titleVi: "Cuộc tâm sự trải lòng ngoài ban công quá nửa đêm",
    speakers: ["Bảo", "Clara"],
    introEn:
      "For weeks, polite one-word texts had masked a quiet distance between Bảo and Clara after a tense misunderstanding. Sitting side by side on the breezy balcony past midnight, they finally dropped their guard and had the honest heart-to-heart talk they both needed.",
    introVi:
      "Suốt nhiều tuần, những tin nhắn ngắn ngủn lịch sự đã che giấu khoảng cách lặng lẽ giữa Bảo và Clara sau một hiểu lầm căng thẳng. Ngồi cạnh nhau ngoài ban công lộng gió lúc quá nửa đêm, cả hai cuối cùng cũng hạ lớp phòng vệ để có cuộc tâm sự thẳng thắn mà ai cũng cần.",
    outroEn:
      "Neither of them solved every problem in one night, yet going inside felt like unlocking a window in a stuffy room.",
    outroVi:
      "Dù một đêm chẳng thể giải quyết hết mọi khúc mắc, bước trở vào nhà vẫn mang lại cảm giác như vừa mở toang cửa sổ trong căn phòng ngột ngạt.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🫂",
    titleEn: "Sitting Beside a Friend When Words Fall Short",
    titleVi: "Lặng lẽ ngồi bên bạn khi mọi lời an ủi đều quá nhỏ bé",
    speakers: ["Phúc", "Hannah"],
    introEn:
      "When Hannah received heartbreaking family news, Phúc worried about saying the wrong thing or sounding clumsy. Instead of rushing in with cheerful advice, he brought warm chamomile tea and simply sat quietly beside her while she cried and talked at her own pace.",
    introVi:
      "Khi Hannah đón tin buồn từ gia đình, Phúc lo lắng mình sẽ lỡ lời hoặc an ủi vụng về. Thay vì vội vàng đưa ra những lời khuyên sáo rỗng, anh mang tới ấm trà hoa cúc rồi chỉ lặng lẽ ngồi cạnh để cô khóc và tâm sự theo nhịp của riêng mình.",
    outroEn:
      "Later that night, Hannah texted to say his steady, patient presence had meant more than a hundred speeches ever could.",
    outroVi:
      "Khuya hôm đó, Hannah nhắn tin bảo rằng sự hiện diện điềm tĩnh và kiên nhẫn của anh có ý nghĩa hơn cả trăm lời khuyên hoa mỹ.",
  },
  {
    topic: "Emotions / Personality & Relationships",
    emoji: "🎭",
    titleEn: "When an Introvert and an Extrovert Balance Out",
    titleVi: "Khi người hướng nội và người hướng ngoại bổ sung cho nhau",
    speakers: ["Lan", "Toby"],
    introEn:
      "At loud networking parties, lively Toby thrived on mingling with ten strangers in ten minutes while thoughtful Lan preferred one deep conversation in a quiet corner. Instead of trying to change each other's personality, they worked out a playful signal for when it was time to mingle and when it was time to slip out for dessert.",
    introVi:
      "Ở những buổi tiệc giao lưu đông đúc, anh chàng hướng ngoại Toby hào hứng bắt chuyện với mười người lạ trong mười phút, còn Lan sâu sắc lại thích một cuộc trò chuyện chất lượng ở góc yên tĩnh. Thay vì cố thay đổi tính cách của nhau, cả hai đặt ra một ký hiệu vui để biết lúc nào nên hòa nhập và lúc nào nên rủ nhau đi ăn tráng miệng.",
    outroEn:
      "Over cheesecake down the block, they agreed their contrasting rhythms made them a far better team than two identical copies.",
    outroVi:
      "Bên đĩa bánh phô mai ở quán gần đó, cả hai công nhận nhịp sống trái ngược lại khiến họ trở thành bộ đôi ăn ý hơn hẳn hai bản sao giống hệt nhau.",
  },
];

export const BATCH5_BRIDGES: Record<
  "Nature / Weather & Environment" | "Emotions / Personality & Relationships",
  StoryBridge[]
> = {
  "Nature / Weather & Environment": [
    {
      en: "Looking up at the shifting sky along the trail, I remarked:",
      vi: "Ngước nhìn bầu trời đang đổi sắc dọc lối mòn, tôi nhận xét:",
    },
    {
      en: "Checking the weather forecast before we headed outdoors, she warned:",
      vi: "Xem dự báo thời tiết trước khi cả hai ra ngoài, cô ấy dặn:",
    },
    {
      en: "Pausing at the mountain overlook to catch our breath, he observed:",
      vi: "Dừng chân ở điểm ngắm cảnh trên núi để lấy hơi, anh ấy nhận xét:",
    },
    {
      en: "As the breeze carried the crisp scent of rain across the valley, we noticed:",
      vi: "Khi làn gió mang theo mùi mưa mát rượi thổi qua thung lũng, chúng tôi để ý thấy:",
    },
    {
      en: "Stepping onto the windy coastline with our jackets zipped up, I said:",
      vi: "Bước ra bờ biển lộng gió với áo khoác kéo kín cổ, tôi nói:",
    },
    {
      en: "Watching dark clouds gather thickly over the ridge, my hiking partner pointed out:",
      vi: "Nhìn những đám mây đen kéo tới dày đặc trên sống núi, bạn đồng hành của tôi chỉ ra:",
    },
    {
      en: "Taking shelter under the wooden porch while the weather shifted, someone mentioned:",
      vi: "Trú tạm dưới hiên gỗ trong lúc thời tiết trở mình, có người nhắc tới:",
    },
    {
      en: "Walking past gleaming solar panels and spinning wind turbines, our guide explained:",
      vi: "Đi ngang qua hàng tấm pin mặt trời sáng loáng và những cánh quạt gió đang quay, hướng dẫn viên giải thích:",
    },
    {
      en: "While sorting glass and cardboard at the local recycling station, we talked about how:",
      vi: "Trong lúc phân loại thủy tinh và bìa cứng ở trạm tái chế địa phương, chúng tôi trò chuyện rằng:",
    },
    {
      en: "Looking across the newly planted hillside and green valley below, she shared:",
      vi: "Phóng tầm mắt nhìn sườn đồi mới trồng cây và thung lũng xanh bên dưới, cô ấy chia sẻ:",
    },
    {
      en: "Feeling the sudden drop in temperature after the afternoon shower, I added:",
      vi: "Cảm nhận nhiệt độ hạ xuống đột ngột sau cơn mưa rào buổi chiều, tôi nói thêm:",
    },
    {
      en: "Stopping beside the misty forest trail to tighten our boots, he reminded me:",
      vi: "Dừng lại bên con đường rừng mờ sương để buộc chặt dây giày, anh ấy nhắc tôi:",
    },
    {
      en: "Reading the environmental notice posted at the trailhead, we learned:",
      vi: "Đọc bảng thông tin môi trường đặt ngay đầu đường mòn, chúng tôi biết thêm rằng:",
    },
    {
      en: "Listening to the steady rhythm of wind and waves along the shore, it struck me:",
      vi: "Lắng nghe nhịp gió và sóng biển đều đặn dọc bờ cát, tôi chợt nhận ra:",
    },
    {
      en: "Stepping out into the crisp, clean air once the thunderstorm moved on, they smiled and said:",
      vi: "Bước ra bầu không khí trong lành mát mẻ khi cơn giông tan dần, họ mỉm cười bảo:",
    },
    {
      en: "Talking over a thermos of hot tea at our hillside campsite, we agreed:",
      vi: "Trò chuyện bên bình trà nóng tại khu cắm trại trên sườn đồi, chúng tôi đồng tình rằng:",
    },
    {
      en: "Noticing how quickly thick fog rolled through the pine trees, our trail leader noted:",
      vi: "Thấy sương mù dày đặc ùa qua rặng thông nhanh đến bất ngờ, trưởng nhóm leo núi lưu ý:",
    },
    {
      en: "Thinking about how everyday green habits protect the planet, I realized:",
      vi: "Nghĩ về cách những thói quen sống xanh hằng ngày bảo vệ hành tinh, tôi chợt hiểu ra:",
    },
  ],
  "Emotions / Personality & Relationships": [
    {
      en: "Opening up during our late-night heart-to-heart talk, she confessed:",
      vi: "Trải lòng trong cuộc trò chuyện sâu lắng lúc đêm muộn, cô ấy thú nhận:",
    },
    {
      en: "Taking a slow breath to put those tangled emotions into words, I admitted:",
      vi: "Hít một hơi thật chậm để gọi tên những cảm xúc rối bời ấy, tôi thừa nhận:",
    },
    {
      en: "Sitting across from me with a warm cup of tea, my mentor gently said:",
      vi: "Ngồi đối diện tôi bên tách trà ấm, người cố vấn dịu dàng nói:",
    },
    {
      en: "Laughing softly as old childhood memories resurfaced, my friend recalled:",
      vi: "Bật cười khẽ khi những ký ức tuổi thơ ùa về, người bạn của tôi nhớ lại:",
    },
    {
      en: "Looking back honestly on what had really been weighing on us, he realized:",
      vi: "Nhìn lại một cách thẳng thắn điều thực sự khiến cả hai trăn trở, anh ấy nhận ra:",
    },
    {
      en: "Trying to understand each other's personality a little better, we talked about how:",
      vi: "Cố gắng thấu hiểu tính cách của nhau thêm một chút, chúng tôi bàn về chuyện:",
    },
    {
      en: "Sharing a quiet walk through the neighborhood after dinner, my sister told me:",
      vi: "Đi dạo chậm rãi quanh khu phố sau bữa tối, chị gái tôi tâm sự:",
    },
    {
      en: "Pausing to check in on how everyone was genuinely holding up, she added warmly:",
      vi: "Dừng lại hỏi thăm xem mọi người thực sự đang ổn không, cô ấy ấm áp nói thêm:",
    },
    {
      en: "Reflecting on the people who shaped who I am today, I wrote in my journal:",
      vi: "Suy ngẫm về những người đã giúp tôi trưởng thành như hôm nay, tôi viết vào nhật ký:",
    },
    {
      en: "After clearing the air with a sincere apology, both of us felt relieved and said:",
      vi: "Sau khi gỡ bỏ hiểu lầm bằng lời xin lỗi chân thành, cả hai thấy nhẹ lòng và bảo:",
    },
    {
      en: "Watching how calmly they handled a tense moment, I could not help thinking:",
      vi: "Nhìn cách họ xử lý khoảnh khắc căng thẳng đầy điềm tĩnh, tôi không khỏi thầm nghĩ:",
    },
    {
      en: "Leaning over the café table with an encouraging smile, my closest friend reminded me:",
      vi: "Nghiêng người qua bàn cà phê với nụ cười khích lệ, người bạn thân nhất nhắc tôi:",
    },
    {
      en: "Talking openly about our hopes and worries for the future, my fiancé shared:",
      vi: "Nói chuyện cởi mở về những kỳ vọng và nỗi lo cho tương lai, vị hôn phu của tôi chia sẻ:",
    },
    {
      en: "Recognizing the quiet strength behind someone's humble attitude, I noticed:",
      vi: "Nhận ra sức mạnh thầm lặng đằng sau thái độ khiêm nhường của một người, tôi để ý thấy:",
    },
    {
      en: "Whenever self-doubt or frustration starts creeping in, I try to remember:",
      vi: "Mỗi khi sự tự ti hay cảm giác bực bội bắt đầu len lỏi, tôi cố nhớ rằng:",
    },
    {
      en: "Hearing their honest perspective helped me let go of stubborn pride and see:",
      vi: "Lắng nghe góc nhìn thẳng thắn của họ giúp tôi bỏ qua cái tôi cứng đầu và thấy rõ:",
    },
    {
      en: "Over coffee with someone who truly knows my quirks, we joked and agreed:",
      vi: "Bên ly cà phê cùng người hiểu rõ từng thói quen kỳ lạ của mình, chúng tôi đùa vui rồi công nhận:",
    },
    {
      en: "Ending the evening with a deep sense of gratitude and closeness, I thought to myself:",
      vi: "Khép lại buổi tối với cảm giác biết ơn và gắn kết sâu sắc, tôi tự nhủ trong lòng:",
    },
  ],
};
