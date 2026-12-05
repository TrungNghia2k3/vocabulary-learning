import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH4_STORIES: RawStoryEntry[] = [
  // =========================================================================
  // FOOD (30 stories)
  // =========================================================================
  {
    genre: "food",
    emoji: "🍳",
    titleEn: "Sunday Home Cook-Off",
    titleVi: "Cuộc thi nấu ăn tại gia ngày Chủ nhật",
    speakers: ["Linh", "Minh"],
    introEn:
      "Armed with matching aprons and a strict forty-minute timer, Linh and Minh turned their tiny kitchen into a friendly cooking arena. Every sizzle from the frying pan sparked playful trash talk and sudden bursts of inspiration.",
    introVi:
      "Với hai chiếc tạp dề giống nhau và đồng hồ bấm giờ bốn mươi phút nghiêm ngặt, Linh và Minh biến căn bếp nhỏ thành đấu trường nấu nướng vui nhộn. Mỗi tiếng xèo xèo trên chảo lại khơi mào những màn trêu chọc hào hứng và ý tưởng nêm nếm bất chợt.",
    outroEn:
      "In the end, they declared a tie and happily scraped both plates clean before tackling the mountain of dishes.",
    outroVi:
      "Cuối cùng cả hai tuyên bố hòa nhau và vét sạch cả hai đĩa thức ăn trước khi bắt tay xử lý núi chén bát.",
  },
  {
    genre: "food",
    emoji: "🍜",
    titleEn: "The Hidden Alley Ramen Counter",
    titleVi: "Quầy ramen giấu mình trong con hẻm nhỏ",
    speakers: ["Kenji", "An"],
    introEn:
      "Down a lantern-lit alley barely wide enough for two umbrellas, Kenji and An squeezed onto wooden stools at an eight-seat ramen bar. Clouds of rich pork broth steam drifted over the counter as the chef timed each batch of noodles to the second.",
    introVi:
      "Đi sâu vào con hẻm treo đèn lồng chỉ vừa đủ hai chiếc ô tránh nhau, Kenji và An chen chân lên ghế gỗ ở quán ramen chỉ vỏn vẹn tám chỗ ngồi. Làn khói nghi ngút mùi nước dùng đậm đà lan tỏa khắp quầy trong lúc đầu bếp canh từng giây cho mẻ mì.",
    outroEn:
      "Warm from head to toe, they promised to keep the tiny shop their favorite rainy-night secret.",
    outroVi:
      "Ấm sực từ đầu đến chân, cả hai hẹn nhau giữ kín quán nhỏ này làm bí mật yêu thích cho những tối mưa.",
  },
  {
    genre: "food",
    emoji: "🍞",
    titleEn: "First Sourdough Loaf From Scratch",
    titleVi: "Ổ bánh mì men tự nhiên đầu tay",
    speakers: ["Claire"],
    introEn:
      "After feeding a bubbling jar of starter for ten patient days, Claire finally slid her first scored dough ball into a piping-hot Dutch oven. She spent the next half hour peeking through the oven glass as the kitchen filled with a toasted, tangy aroma.",
    introVi:
      "Sau mười ngày kiên nhẫn nuôi hũ men cái sủi bọt, Claire cuối cùng cũng đưa khối bột đã rạch mặt đầu tiên vào chiếc nồi gang nóng rực. Suốt nửa tiếng sau, cô cứ thấp thỏm ngó qua cửa kính lò nướng khi cả căn bếp ngập mùi thơm chua dịu ấm áp.",
    outroEn:
      "Hearing the golden crust crackle as it cooled made every early morning fold completely worth it.",
    outroVi:
      "Nghe tiếng lớp vỏ vàng ruộm nổ lách tách khi nguội dần khiến mọi buổi sáng dậy sớm gập bột trở nên hoàn toàn xứng đáng.",
  },
  {
    genre: "food",
    emoji: "🧋",
    titleEn: "Grand Opening of the Bubble-Tea Bar",
    titleVi: "Ngày khai trương tiệm trà sữa mới",
    speakers: ["Vy", "Tuan"],
    introEn:
      "The buy-one-get-one sign drew Vy and Tuan into a pastel bubble-tea shop humming with shakers and cheerful chatter. Comparing sugar levels, ice cubes, and warm brown-sugar pearls quickly turned into a serious debate.",
    introVi:
      "Tấm biển mua một tặng một kéo Vy và Tuấn bước vào tiệm trà sữa tông màu dịu mắt rộn rã tiếng lắc bình và chuyện trò. Chuyện chọn mức đường, lượng đá cùng trân châu đường đen nóng hổi nhanh chóng biến thành một cuộc tranh luận nghiêm túc.",
    outroEn:
      "One sip of the roasted oolong milk tea convinced them to grab a stamp card before heading out.",
    outroVi:
      "Chỉ một ngụm trà sữa ô long rang đã đủ thuyết phục cả hai xin ngay thẻ tích điểm trước khi ra về.",
  },
  {
    genre: "food",
    emoji: "🥩",
    titleEn: "Breezy Rooftop Barbecue Night",
    titleVi: "Tiệc nướng sân thượng lộng gió",
    speakers: ["Huy", "Sam"],
    introEn:
      "String lights swayed above the balcony as Huy fanned glowing charcoal and Sam lined up skewers of marinated beef, bell peppers, and corn. The evening breeze carried smoky perfume across the rooftop while music hummed from a portable speaker.",
    introVi:
      "Dây đèn vàng đung đưa trên ban công khi Huy quạt hồng bếp than còn Sam xếp ngay ngắn những xiên thịt bò ướp, ớt chuông và bắp ngọt. Gió tối mang hương khói nướng thơm lừng khắp sân thượng hòa cùng giai điệu êm ái từ chiếc loa nhỏ.",
    outroEn:
      "By midnight, the grill was down to embers and everyone agreed rooftop dinners beat fancy restaurants any day.",
    outroVi:
      "Đến nửa đêm bếp than chỉ còn tro hồng, và ai nấy đều công nhận tiệc nướng sân thượng ăn đứt mọi nhà hàng sang trọng.",
  },
  {
    genre: "food",
    emoji: "🥐",
    titleEn: "Under the Watch of a Strict Pastry Chef",
    titleVi: "Dưới ánh mắt nghiêm khắc của bếp trưởng bánh ngọt",
    speakers: ["Chef Luc", "Mai"],
    introEn:
      "Flour dusted every stainless-steel table at six in the morning while Chef Luc inspected each laminated dough sheet with a ruler. Mai held her breath, determined to fold butter layers crisp enough to earn a rare nod of approval.",
    introVi:
      "Bột mì phủ nhẹ mặt bàn inox từ sáu giờ sáng trong lúc bếp trưởng Luc cầm thước kiểm tra từng tấm bột ngàn lớp. Mai nín thở, quyết tâm cán những lớp bơ thật chuẩn để nhận được cái gật đầu hiếm hoi của thầy.",
    outroEn:
      "When the flaky croissants emerged honey-gold, even Chef Luc cracked a proud smile.",
    outroVi:
      "Khi mẻ bánh sừng bò giòn xốp vàng óng như mật ra lò, ngay cả bếp trưởng Luc cũng nở một nụ cười đầy tự hào.",
  },
  {
    genre: "food",
    emoji: "🍲",
    titleEn: "Unlocking Grandma's Secret Broth",
    titleVi: "Giải mã công thức nước dùng bí truyền của bà",
    speakers: ["Trang", "Grandma"],
    introEn:
      "Grandma never used measuring spoons, so Trang stood beside the stove with a notebook trying to translate a pinch of salt and a splash of fish sauce into real numbers. Every charred shallot and cinnamon stick came with a story from decades ago.",
    introVi:
      "Bà chưa bao giờ dùng muỗng đong nên Trang phải đứng cạnh bếp cầm sổ tay cố quy đổi một nhúm muối hay một chút nước mắm thành định lượng cụ thể. Từng củ hành nướng xém hay thanh quế thơm đều gắn liền với kỷ niệm từ mấy chục năm trước.",
    outroEn:
      "Though Trang's notes looked messy, the fragrant pot tasted unmistakably like coming home.",
    outroVi:
      "Dù trang ghi chép của Trang chằng chịt chữ sửa, nồi nước dùng thơm lừng vẫn mang trọn hương vị thân thương của gia đình.",
  },
  {
    genre: "food",
    emoji: "🌶️",
    titleEn: "The Level-7 Spicy Noodle Dare",
    titleVi: "Thử thách mì cay cấp độ bảy",
    speakers: ["Khoa", "Ben"],
    introEn:
      "Bragging about heat tolerance sounded harmless until two crimson bowls of level-seven spicy noodles hit the table. Khoa and Ben reached for their chopsticks with brave grins while quietly stacking extra napkins and iced milk nearby.",
    introVi:
      "Khoe khoang khả năng ăn cay nghe thật nhẹ nhàng cho đến khi hai tô mì đỏ rực cấp độ bảy được bưng ra bàn. Khoa và Ben cầm đũa cười đầy tự tin nhưng vẫn lặng lẽ xếp sẵn chồng khăn giấy và ly sữa đá kế bên.",
    outroEn:
      "With watery eyes and tingling lips, they celebrated surviving the challenge and swore to order level two next time.",
    outroVi:
      "Mắt cay xè và môi tê rần, cả hai ăn mừng vì vượt qua thử thách rồi thề lần sau chỉ gọi cấp độ hai.",
  },
  {
    genre: "food",
    emoji: "🧺",
    titleEn: "A Lazy Picnic Under the Park Oaks",
    titleVi: "Buổi dã ngoại thảnh thơi dưới tán sồi công viên",
    speakers: ["Emma", "Duc"],
    introEn:
      "Emma spread a checkered blanket under a shady oak tree while Duc unpacked crusty sandwiches, chilled grapes, and homemade lemonade. Sunlight flickered through the leaves as passersby walked their dogs along the gravel path.",
    introVi:
      "Emma trải tấm khăn ca-rô dưới tán sồi râm mát trong khi Đức bày ra bánh mì kẹp giòn rụm, nho ướp lạnh và nước chanh tự pha. Nắng xuyên qua kẽ lá lấp lánh bên lối sỏi rộn tiếng bước chân người dắt cún đi dạo.",
    outroEn:
      "Nothing beats good snacks, fresh air, and an afternoon with zero alarms set.",
    outroVi:
      "Chẳng gì sánh bằng đồ ăn ngon, không khí trong lành và một buổi chiều không hề đặt báo thức.",
  },
  {
    genre: "food",
    emoji: "☕",
    titleEn: "Slow Sips of Old Quarter Egg Coffee",
    titleVi: "Nhâm nhi cà phê trứng phố cổ",
    speakers: ["Ha", "Leo"],
    introEn:
      "Climbing a narrow wooden staircase above a souvenir shop, Ha introduced Leo to a tucked-away Old Quarter balcony famous for velvety egg coffee. Below them, motorbikes braided through tree-lined streets while tiny spoons clinked against warm ceramic cups.",
    introVi:
      "Leo lên cầu thang gỗ hẹp phía trên một cửa hàng lưu niệm, Hà dẫn Leo tới ban công nhỏ giữa phố cổ nổi tiếng với món cà phê trứng béo mịn. Bên dưới, dòng xe đan xen dưới tán cây xanh còn tiếng thìa nhỏ chạm tách sứ ấm vang lên khe khẽ.",
    outroEn:
      "Leo took one spoonful of the sweet golden foam and instantly understood why locals treasure this ritual.",
    outroVi:
      "Leo nếm thử một thìa lớp kem trứng vàng sánh ngọt dịu và lập tức hiểu vì sao người Hà Nội lại trân quý thức uống này đến vậy.",
  },
  {
    genre: "food",
    emoji: "🍚",
    titleEn: "Midnight Wok Fried Rice Rescue",
    titleVi: "Chảo cơm chiên cứu đói lúc nửa đêm",
    speakers: ["Nam", "Kiet"],
    introEn:
      "When late-night hunger struck after a long study session, Nam and Kiet raided the fridge and found cold jasmine rice, two eggs, scallions, and leftover sausage. Within minutes, the cast-iron wok hissed with garlic oil and dancing grains of rice.",
    introVi:
      "Khi cơn đói bất ngờ ập tới sau buổi học khuya, Nam và Kiệt lục tủ lạnh thấy còn cơm nguội, hai quả trứng, hành lá và ít lạp xưởng. Chỉ vài phút sau, chiếc chảo gang đã xèo xèo thơm nức mùi tỏi phi cùng những hạt cơm nhảy lách tách.",
    outroEn:
      "Eating steaming fried rice straight by the counter felt like a five-star feast at one in the morning.",
    outroVi:
      "Đứng bên quầy bếp ăn chén cơm chiên nóng hổi lúc một giờ sáng mà thấy ngon chẳng kém gì đại tiệc năm sao.",
  },
  {
    genre: "food",
    emoji: "🍓",
    titleEn: "Morning Tasting Walk at the Farmers Market",
    titleVi: "Dạo chợ nông sản nếm thử buổi sáng",
    speakers: ["Sophie", "Quynh"],
    introEn:
      "Dew still clung to baskets of strawberries and fragrant basil as Sophie and Quynh wandered past rows of cheerful local growers. Every stall offered a tiny sample—sun-ripened figs, wildflower honey, or warm rosemary focaccia.",
    introVi:
      "Sương sớm vẫn còn đọng trên những rổ dâu tây và bó húng quế thơm nồng khi Sophie và Quỳnh thong thả đi dọc các sạp hàng nông sản địa phương. Quầy nào cũng mời nếm thử một chút: sung chín nắng, mật ong hoa rừng hay bánh mì hương thảo ấm nóng.",
    outroEn:
      "Their canvas totes grew twice as heavy as planned, yet neither of them regretted a single berry.",
    outroVi:
      "Chiếc túi vải của cả hai nặng gấp đôi dự tính ban đầu, nhưng chẳng ai tiếc nuối lấy một quả dâu nào.",
  },
  {
    genre: "food",
    emoji: "🥟",
    titleEn: "Dumpling-Folding Marathon With Friends",
    titleVi: "Buổi tụ tập gói há cảo cùng hội bạn",
    speakers: ["Mei", "Toby"],
    introEn:
      "Mei set out stacks of round wrappers and a giant bowl of ginger-scented filling, challenging Toby to match her neat crescent pleats. Half of Toby's dumplings leaned sideways like sleepy pillows, triggering nonstop laughter around the dining table.",
    introVi:
      "Mei bày ra từng chồng vỏ bánh tròn và tô nhân thơm mùi gừng, thách Toby xếp được những nếp gấp trăng khuyết đều tăm tắp như cô. Một nửa số bánh của Toby nghiêng ngả như những chiếc gối ngái ngủ khiến cả bàn ăn cười nghiêng ngả.",
    outroEn:
      "Once pan-fried to a crispy golden lace, even the lopsided dumplings disappeared in seconds.",
    outroVi:
      "Đến lúc áp chảo vàng giòn rụm, ngay cả những chiếc bánh méo mó nhất cũng biến mất chỉ trong chớp mắt.",
  },
  {
    genre: "food",
    emoji: "🌮",
    titleEn: "Chasing the Best Night Market Tacos",
    titleVi: "Săn lùng xe taco ngon nhất chợ đêm",
    speakers: ["Carlos", "Nhi"],
    introEn:
      "Guided solely by the scent of charred lime and slow-roasted spices, Carlos and Nhi wove through a bustling night market until they spotted a glowing yellow food truck. Corn tortillas puffed on the griddle while bowls of bright salsa awaited their turn.",
    introVi:
      "Chỉ lần theo mùi chanh nướng và gia vị rang thơm phức, Carlos và Nhi len lỏi qua khu chợ đêm đông đúc cho đến khi thấy chiếc xe bán đồ ăn màu vàng rực. Bánh tortilla bắp phồng đều trên chảo phẳng bên cạnh những bát sốt salsa tươi rói.",
    outroEn:
      "Standing curb-side with lime juice on their fingers, they instantly ordered a second round.",
    outroVi:
      "Đứng ngay lề đường với tay còn vương mùi chanh tươi, cả hai lập tức gọi thêm ngay phần thứ hai.",
  },
  {
    genre: "food",
    emoji: "🍕",
    titleEn: "Taming the Backyard Pizza Oven",
    titleVi: "Chinh phục lò nướng pizza củi sau vườn",
    speakers: ["Marco", "Liam"],
    introEn:
      "Launching a stretched pizza off a wooden peel looked effortless in videos, yet Marco and Liam nearly folded their first margherita into an accidental calzone. By the third pie, bubbling mozzarella and blistered crusts finally emerged right on cue.",
    introVi:
      "Đẩy đế bánh pizza từ xẻng gỗ vào lò nhìn trong video rõ dễ, vậy mà Marco và Liam suýt gập đôi chiếc bánh đầu tiên thành bánh gối bất đắc dĩ. Đến chiếc thứ ba, lớp phô mai sôi lăn tăn cùng viền bánh xém giòn cuối cùng cũng ra lò chuẩn chỉnh.",
    outroEn:
      "With smoky dough and fresh basil leaves on top, the backyard smelled like a corner pizzeria in Naples.",
    outroVi:
      "Với vỏ bánh thơm mùi củi và lá húng quế tươi bên trên, khoảng sân sau thơm lừng chẳng khác nào tiệm bánh góc phố ở Naples.",
  },
  {
    genre: "food",
    emoji: "🫕",
    titleEn: "Steaming Hotpot on a Rainy Evening",
    titleVi: "Nồi lẩu nghi ngút khói chiều mưa",
    speakers: ["Phuong", "Dat"],
    introEn:
      "Rain tapped steadily against the windowpane while a bubbling tom yum broth painted the kitchen windows in soft mist. Phuong trimmed fresh mushrooms and greens as Dat arranged thin slices of beef and tofu around the portable burner.",
    introVi:
      "Mưa gõ nhịp đều đều ngoài ô cửa kính trong khi nồi nước lẩu chua cay sôi sùng sục phủ mờ cửa sổ bằng làn hơi ấm. Phương cắt nấm và rau xanh tươi ngon còn Đạt bày những lát thịt bò mỏng cùng đậu hũ quanh bếp nhỏ.",
    outroEn:
      "Passing bowls back and forth through the rising steam turned a dreary downpour into the coziest night of the week.",
    outroVi:
      "Chuyền tay nhau từng bát lẩu nóng giữa làn khói nghi ngút đã biến cơn mưa tầm tã thành buổi tối ấm cúng nhất tuần.",
  },
  {
    genre: "food",
    emoji: "🍨",
    titleEn: "Too Many Flavors at the Gelato Shop",
    titleVi: "Hoa mắt trước tủ kem gelato thủ công",
    speakers: ["Nina", "Oli"],
    introEn:
      "Behind the curved glass counter, thirty pastel tubs of pistachio, blood orange, and salted caramel dared Nina and Oli to narrow their choices down to two scoops. Tiny tasting spoons flew back and forth as they debated sweet versus tart pairings.",
    introVi:
      "Sau tủ kính cong, ba mươi khay kem đủ sắc từ hạt dẻ cười, cam đỏ đến caramel muối thách thức Nina và Oli chọn ra chỉ hai viên. Những chiếc thìa nếm thử nhỏ xíu liên tục được đưa qua lại giữa màn cân nhắc vị ngọt béo hay chua thanh.",
    outroEn:
      "Melting drips raced down their waffle cones faster than they could finish praising the pistachio scoop.",
    outroVi:
      "Những giọt kem chảy dọc theo ốc quế nhanh hơn cả tốc độ hai người tấm tắc khen vị hạt dẻ cười.",
  },
  {
    genre: "food",
    emoji: "🍣",
    titleEn: "Color-Coded Plates at the Sushi Bar",
    titleVi: "Cuộc đua đĩa màu ở quán sushi băng chuyền",
    speakers: ["Yuki", "Phong"],
    introEn:
      "Sitting beside a gliding sushi belt, Yuki and Phong watched salmon nigiri, crispy tempura rolls, and sweet tamago drift past like miniature parade floats. Every grab sparked a quick check of the colored rim to keep their dinner budget loosely intact.",
    introVi:
      "Ngồi cạnh dải băng chuyền trôi đều, Yuki và Phong ngắm những đĩa nigiri cá hồi, cuộn tempura giòn rụm và trứng cuộn ngọt lướt qua như đoàn diễu hành tí hon. Mỗi lần nhấc đĩa cả hai lại liếc nhanh màu viền để giữ ngân sách bữa tối khỏi vượt quá đà.",
    outroEn:
      "When the waiter counted their twin towers of empty plates, they laughed at how fast twenty bites had vanished.",
    outroVi:
      "Khi nhân viên đếm hai chồng đĩa cao ngất trước mặt, cả hai bật cười không ngờ mình vừa đánh bay nhanh đến thế.",
  },
  {
    genre: "food",
    emoji: "🥭",
    titleEn: "Perfecting Mango Sticky Rice at Home",
    titleVi: "Chinh phục món xôi xoài tại nhà",
    speakers: ["Ploy", "Lan"],
    introEn:
      "Ploy showed Lan how a tiny pinch of sea salt transforms warm coconut cream into velvet magic over steamed glutinous rice. Together they sliced ripe golden mangoes into neat fans and toasted sesame seeds until they popped.",
    introVi:
      "Ploy chỉ cho Lan cách một nhúm muối biển nhỏ xíu biến nước cốt dừa ấm thành lớp sốt béo mượt hoàn hảo trên nền xôi nếp dẻo. Cả hai cùng cắt xoài chín vàng thành từng lát quạt đẹp mắt và rang mè thơm lừng đến khi nổ lách tách.",
    outroEn:
      "One spoonful of sweet mango, salty cream, and chewy rice left them plotting their next dessert experiment.",
    outroVi:
      "Chỉ một thìa xoài ngọt, cốt dừa mặn nhẹ cùng hạt nếp dẻo thơm đã khiến cả hai lập tức lên kế hoạch cho món tráng miệng tiếp theo.",
  },
  {
    genre: "food",
    emoji: "🥣",
    titleEn: "Simmering Pho Bones All Afternoon",
    titleVi: "Hầm xương nấu phở suốt cả buổi chiều",
    speakers: ["Thao", "Chris"],
    introEn:
      "Star anise, toasted cardamom, and charred ginger filled the entire apartment with perfume while Thao patiently skimmed the shimmering stockpot. Chris kept sneaking into the kitchen to test the broth, amazed at how deeper the flavor grew every hour.",
    introVi:
      "Hoa hồi, thảo quả rang và gừng nướng thơm ngào ngạt khắp căn hộ trong lúc Thảo kiên nhẫn hớt bọt nồi nước dùng trong veo. Chris cứ lén vào bếp nếm thử, ngạc nhiên thấy vị ngọt thanh cứ đậm đà hơn sau mỗi tiếng đồng hồ.",
    outroEn:
      "Ladling the finished broth over silky rice noodles felt like unveiling a culinary masterpiece.",
    outroVi:
      "Chan muôi nước dùng hoàn chỉnh lên bát bánh phở trắng mềm mang lại cảm giác như vừa trình làng một kiệt tác ẩm thực.",
  },
  {
    genre: "food",
    emoji: "🍫",
    titleEn: "The Blindfold Dark Chocolate Taste Test",
    titleVi: "Màn bịt mắt đoán vị sô-cô-la đen",
    speakers: ["Chloe", "Hieu"],
    introEn:
      "Chloe lined up five single-origin chocolate bars ranging from fruity seventy percent to smoky sea-salt crunch and challenged Hieu to guess each note blindfolded. Concentrating with closed eyes turned ordinary snacking into a miniature sensory adventure.",
    introVi:
      "Chloe bày ra năm thanh sô-cô-la đơn vùng từ loại bảy mươi phần trăm hương trái cây đến vị muối biển giòn nhẹ rồi thách Hiếu bịt mắt đoán từng tầng hương. Nhắm mắt tập trung cảm nhận biến buổi ăn vặt bình thường thành chuyến phiêu lưu vị giác thú vị.",
    outroEn:
      "Hieu missed two origins completely, yet happily claimed the leftover squares as his consolation prize.",
    outroVi:
      "Hiếu đoán trật hai vùng trồng nhưng vẫn vui vẻ gom hết những viên còn lại làm giải khuyến khích.",
  },
  {
    genre: "food",
    emoji: "🥖",
    titleEn: "Early-Morning Queue at the Banh Mi Cart",
    titleVi: "Xếp hàng sáng sớm trước xe bánh mì giòn",
    speakers: ["Tuan", "Alex"],
    introEn:
      "Before seven in the morning, a cheerful line already curved down the sidewalk beside a glowing glass cart stacked with crackling baguettes. Tuan translated Alex's exact request—extra pickled carrots, rich pate, cilantro, and a dash of chili sauce.",
    introVi:
      "Chưa tới bảy giờ sáng mà hàng người vui vẻ đã xếp dài trên vỉa hè cạnh tủ kính chất đầy bánh mì giòn rụm. Tuấn nhanh nhẹn dịch hộ Alex đúng yêu cầu: thêm đồ chua, nhiều pa-tê béo ngậy, rau mùi và một chút tương ớt cay.",
    outroEn:
      "Crumbs dusted their jackets on the walk to the bus stop, proving it was the best breakfast in town.",
    outroVi:
      "Vụn bánh giòn rơi lấm tấm trên áo trên đường ra trạm xe buýt, chứng minh đây đúng là bữa sáng đỉnh nhất thành phố.",
  },
  {
    genre: "food",
    emoji: "🍵",
    titleEn: "Whisking Ceremonial Matcha From Scratch",
    titleVi: "Tự tay đánh bát matcha nghi lễ",
    speakers: ["Hana", "Ngoc"],
    introEn:
      "Using a delicate bamboo chasen, Hana guided Ngoc's wrist in brisk M-shaped strokes until bright jade powder bloomed into creamy microfoam. The quiet rhythm of whisking slowed the noisy afternoon down to a single peaceful breath.",
    introVi:
      "Cầm chiếc chổi tre tinh xảo, Hana hướng dẫn Ngọc lắc cổ tay nhanh theo hình chữ M cho đến khi lớp bột xanh ngọc nổi bọt mịn mượt. Nhịp đánh trà đều đặn làm buổi chiều ồn ã chậm lại chỉ còn một nhịp thở thật êm.",
    outroEn:
      "Balanced with a tiny square of sweet bean jelly, the earthy tea tasted smoother than any cafe latte.",
    outroVi:
      "Thưởng thức cùng miếng thạch đậu ngọt thanh, bát trà đượm hương đất ấy êm dịu hơn mọi ly latte ngoài tiệm.",
  },
  {
    genre: "food",
    emoji: "🥞",
    titleEn: "Cast-Iron Pancakes by the Campfire",
    titleVi: "Bánh kếp chảo gang bên bếp lửa trại",
    speakers: ["Jake", "Nga"],
    introEn:
      "Crisp mountain air drifted over the campsite as Jake poured buttermilk batter onto a sizzling cast-iron skillet balanced over glowing logs. Nga watched for tiny bubbles to pop before flipping each golden pancake with a dramatic flick of the wrist.",
    introVi:
      "Làn gió núi se lạnh lướt qua bãi cắm trại khi Jake rót bột lên chảo gang nóng đặt trên bếp củi hồng. Nga chăm chú chờ những bọt khí nhỏ vỡ ra rồi lật từng chiếc bánh kếp vàng ươm bằng cú hất cổ tay đầy điệu nghệ.",
    outroEn:
      "Drizzled with maple syrup and wild blueberries, the smoky pancakes vanished before the coffee even cooled.",
    outroVi:
      "Rưới thêm si-rô phong và việt quất rừng, đĩa bánh kếp thoảng mùi khói củi đã hết veo trước cả khi cà phê kịp nguội.",
  },
  {
    genre: "food",
    emoji: "🦐",
    titleEn: "Fresh Seafood Straight From the Pier",
    titleVi: "Hải sản nướng tươi rói ngay bến cảng",
    speakers: ["Son", "Maya"],
    introEn:
      "Waves lapped gently against wooden boats while Son and Maya picked tiger prawns, clams, and squid straight from ice-filled baskets by the pier. Minutes later, green scallion oil crackled over charcoal flames beside their plastic seaside table.",
    introVi:
      "Sóng vỗ nhè nhẹ vào mạn thuyền gỗ trong lúc Sơn và Maya chọn tôm sú, nghêu và mực tươi rói từ những thau đá ngay bến cảng. Vài phút sau, mỡ hành xanh mướt đã sôi xèo xèo trên bếp than hồng ngay cạnh chiếc bàn nhựa sát biển.",
    outroEn:
      "Dipping sweet grilled shrimp into chili-lime salt with salt breeze in their hair felt like pure vacation magic.",
    outroVi:
      "Chấm con tôm nướng ngọt thịt vào chén muối ớt xanh giữa làn gió biển mát rượi mang lại cảm giác kỳ nghỉ trọn vẹn nhất.",
  },
  {
    genre: "food",
    emoji: "🍋",
    titleEn: "Saving the Collapsed Lemon Tart",
    titleVi: "Giải cứu chiếc bánh tart chanh bị xẹp",
    speakers: ["Julie", "Khanh"],
    introEn:
      "Ten minutes before guests arrived, Julie opened the fridge to find her lemon tart crust cracked right down the center. Refusing to panic, Khanh whisked whipped cream and arranged fresh raspberries into an artful disguise across the bright yellow curd.",
    introVi:
      "Mười phút trước khi khách đến, Julie mở tủ lạnh và phát hiện đế bánh tart chanh bị nứt đôi ngay chính giữa. Không hề hoảng loạn, Khánh lập tức đánh kem tươi và xếp phúc bồn tử thành lớp trang trí nghệ thuật phủ khéo lên mặt nhân chanh vàng óng.",
    outroEn:
      "Everyone asked for seconds and never guessed the dessert had survived an emergency kitchen rescue.",
    outroVi:
      "Ai nấy đều xin thêm miếng thứ hai mà chẳng hề hay biết chiếc bánh vừa trải qua một màn giải cứu ngoạn mục trong bếp.",
  },
  {
    genre: "food",
    emoji: "🥗",
    titleEn: "Surprised by a Plant-Based Tasting Menu",
    titleVi: "Bất ngờ với thực đơn chay cao cấp",
    speakers: ["Grace", "Long"],
    introEn:
      "Long walked into the cozy plant-based bistro expecting plain salads, yet the first course arrived as crispy lotus-root chips paired with smoky cashew cream. Course by course, Grace watched his skepticism melt into genuine amazement.",
    introVi:
      "Long bước vào nhà hàng chay ấm cúng với suy nghĩ chỉ toàn rau trộn nhạt nhẽo, thế nhưng món khai vị lại là lát củ sen giòn rụm ăn kèm sốt hạt điều hun khói. Hết món này tới món khác, Grace nhìn sự nghi ngờ của anh tan biến thành vẻ trầm trồ thật sự.",
    outroEn:
      "By the roasted-fig dessert, Long was already asking the chef how to recreate the mushroom glaze at home.",
    outroVi:
      "Đến món tráng miệng sung nướng mật, Long đã vội hỏi đầu bếp bí quyết làm nước sốt nấm tại nhà.",
  },
  {
    genre: "food",
    emoji: "🫙",
    titleEn: "Bottling Our First Batch of Chili Oil",
    titleVi: "Làm mẻ sa tế ớt chưng đầu tiên",
    speakers: ["Binh", "Owen"],
    introEn:
      "Armed with dried chili flakes, crispy shallots, garlic chips, and toasted sesame, Binh and Owen prepared to pour shimmering hot oil over their spice bowl. The instant the oil hit the chilies, an irresistible ruby-red sizzle perfumed the entire room.",
    introVi:
      "Chuẩn bị sẵn ớt khô, hành phi giòn, tỏi lát và mè rang, Bình và Owen sẵn sàng rưới chảo dầu nóng bóng lên tô gia vị. Khoảnh khắc dầu chạm ớt, tiếng xèo giòn tan cùng sắc đỏ ruby thơm nức lập tức lan khắp căn phòng.",
    outroEn:
      "They labeled two glass jars with pride, knowing every future noodle bowl had just been upgraded.",
    outroVi:
      "Cả hai tự hào dán nhãn lên hai hũ thủy tinh, biết chắc mọi tô mì sau này đều vừa được nâng tầm hương vị.",
  },
  {
    genre: "food",
    emoji: "🥢",
    titleEn: "Last Bowls at the Sidewalk Pho Stall",
    titleVi: "Những tô phở cuối cùng ở quán vỉa hè",
    speakers: ["Cuong", "Dan"],
    introEn:
      "After a late concert let out, Cuong led Dan down a quiet boulevard where a single glowing bulb marked a beloved midnight pho stall. Sitting on low plastic stools, they squeezed fresh lime over tender beef slices while city traffic faded to a hush.",
    introVi:
      "Sau buổi hòa nhạc tan muộn, Cường dẫn Dan dọc đại lộ vắng nơi bóng đèn vàng đơn độc báo hiệu quán phở đêm quen thuộc. Ngồi trên ghế nhựa thấp, cả hai vắt chanh tươi lên những lát thịt bò mềm ngọt giữa nhịp phố đã chìm vào tĩnh lặng.",
    outroEn:
      "Finishing the last warm spoonful of broth felt like the gentlest lullaby before heading home.",
    outroVi:
      "Húp cạn thìa nước dùng nóng hổi cuối cùng chẳng khác nào khúc hát ru dịu êm trước khi về nhà nghỉ ngơi.",
  },
  {
    genre: "food",
    emoji: "🧇",
    titleEn: "Building a Towering Sunday Waffle Brunch",
    titleVi: "Tháp bánh quế cho bữa brunch Chủ nhật",
    speakers: ["Ruby", "Bao"],
    introEn:
      "Steam puffed from the waffle iron every four minutes as Ruby and Bao stacked crisp pockets high with sliced bananas, toasted pecans, and a swirl of yogurt. Sunlight streamed across the kitchen counter while a pot of fresh filter coffee dripped steadily.",
    introVi:
      "Hơi nóng phả ra từ máy nướng bánh cứ mỗi bốn phút khi Ruby và Bảo xếp chồng những miếng bánh quế giòn lên cao cùng chuối cắt lát, hồ đào rang và sữa chua mịn. Nắng sớm rọi khắp bàn bếp bên cạnh bình cà phê phin đang nhỏ giọt đều đặn.",
    outroEn:
      "Their towering brunch barely stood for a quick photo before forks dove straight in from both sides.",
    outroVi:
      "Tháp bánh brunch hoành tráng chỉ kịp đứng vững đúng một kiểu ảnh trước khi hai chiếc nĩa đồng loạt tấn công từ hai phía.",
  },

  // =========================================================================
  // HEALTH (30 stories)
  // =========================================================================
  {
    genre: "health",
    emoji: "🏋️",
    titleEn: "First Nervous Hour at the Gym",
    titleVi: "Giờ đầu tiên đầy bỡ ngỡ ở phòng gym",
    speakers: ["Minh", "Coach Ray"],
    introEn:
      "Rows of gleaming dumbbells and unfamiliar cable machines made Minh freeze near the locker room door on his very first visit. Luckily, Coach Ray walked over with an easy smile and broke the workout down into four simple, friendly movements.",
    introVi:
      "Những dãy tạ sáng bóng và dàn máy kéo cáp lạ lẫm khiến Minh chững lại ngay cửa phòng thay đồ trong buổi tập đầu tiên. May mắn thay, huấn luyện viên Ray bước tới mỉm cười thân thiện và chia nhỏ buổi tập thành bốn động tác đơn giản dễ nhớ.",
    outroEn:
      "Walking out with shaky arms and a huge boost of confidence, Minh already booked his Wednesday session.",
    outroVi:
      "Bước ra khỏi phòng với cánh tay hơi run nhưng tràn đầy tự tin, Minh lập tức đặt luôn lịch tập thứ Tư.",
  },
  {
    genre: "health",
    emoji: "🏃",
    titleEn: "Crossing the Finish Line of My First 5K",
    titleVi: "Về đích trong giải chạy 5 km đầu tiên",
    speakers: ["Linh", "Noah"],
    introEn:
      "Cool dawn air filled their lungs as Linh and Noah pinned paper race bibs to their shirts and jogged into the starting corral. At kilometer four their legs begged to walk, yet cheering volunteers and steady pacing carried them around the final bend.",
    introVi:
      "Không khí rạng sáng mát lành tràn vào lồng ngực khi Linh và Noah ghim số báo danh lên áo rồi bước vào vạch xuất phát. Đến cây số thứ tư đôi chân đã muốn bỏ cuộc đi bộ, nhưng tiếng cổ vũ của tình nguyện viên cùng nhịp chạy đều đã đẩy họ qua khúc cua cuối.",
    outroEn:
      "Clinking shiny finisher medals over cold bananas, they realized the hardest part had been signing up.",
    outroVi:
      "Cụng hai tấm huy chương hoàn thành lấp lánh bên quả chuối mát, cả hai nhận ra phần khó nhất hóa ra chỉ là lúc dám đăng ký.",
  },
  {
    genre: "health",
    emoji: "🧘",
    titleEn: "Breathing Into a Sunrise Yoga Flow",
    titleVi: "Hít thở sâu trong lớp yoga đón bình minh",
    speakers: ["An", "Priya"],
    introEn:
      "Mats lined the sunlit terrace overlooking the park as Priya guided the morning group from gentle stretches into balanced tree poses. An wobbled twice at first, then fixed her gaze on a distant treetop and let her shoulders drop.",
    introVi:
      "Những tấm thảm xếp đều trên sân thượng ngập nắng nhìn ra công viên khi Priya dẫn dắt cả lớp từ động tác giãn cơ nhẹ đến tư thế cái cây giữ thăng bằng. An hơi chao đảo hai lần lúc đầu, rồi tập trung ánh nhìn vào ngọn cây xa và thả lỏng đôi vai.",
    outroEn:
      "Rolling up her mat at seven-thirty, An felt calmer and taller than she had all month.",
    outroVi:
      "Cuộn tấm thảm lại lúc bảy giờ rưỡi, An cảm thấy tinh thần thư thái và dáng người nhẹ nhõm hơn hẳn cả tháng qua.",
  },
  {
    genre: "health",
    emoji: "🥾",
    titleEn: "Climbing the Misty Ridge Trail",
    titleVi: "Leo con đường mòn sương mù cuối tuần",
    speakers: ["Khoa", "Elena"],
    introEn:
      "Pine needles cushioned every uphill step as Khoa and Elena traded city noise for switchbacks winding into cool mountain mist. Whenever the climb grew steep, they paused to sip water and admire valleys peeking through drifting clouds.",
    introVi:
      "Lá thông rụng êm ái nâng từng bước chân lên dốc khi Khoa và Elena đổi sự ồn ào phố thị lấy những khúc cua uốn lượn giữa sương núi mát lạnh. Mỗi đoạn dốc gắt, cả hai lại dừng uống ngụm nước và ngắm thung lũng ẩn hiện sau mây trôi.",
    outroEn:
      "Reaching the sunlit summit winded yet grinning proved that sore calves fade while mountain views stay forever.",
    outroVi:
      "Chạm đỉnh núi ngập nắng với hơi thở gấp gáp nhưng nụ cười rạng rỡ chứng minh cơn mỏi chân rồi sẽ qua, còn cảnh đẹp thì ở lại mãi.",
  },
  {
    genre: "health",
    emoji: "😴",
    titleEn: "The Seven-Day Early Bedtime Pact",
    titleVi: "Giao kèo đi ngủ sớm trong bảy ngày",
    speakers: ["Vy", "Sam"],
    introEn:
      "Tired of groggy mornings and endless midnight scrolling, Vy and Sam made a seven-day pact to park their phones in the hallway by ten-thirty. Night one felt strangely quiet, yet by night four their eyes started closing right on schedule.",
    introVi:
      "Chán ngấy những buổi sáng lờ đờ vì lướt điện thoại thâu đêm, Vy và Sam lập giao kèo bảy ngày đặt điện thoại ngoài hành lang trước mười giờ rưỡi. Đêm đầu tiên thấy yên ắng đến lạ, nhưng tới đêm thứ tư mí mắt cả hai đã tự động khép lại đúng giờ.",
    outroEn:
      "Waking up five minutes before the alarm on day seven felt like unlocking a brand-new superpower.",
    outroVi:
      "Tự tỉnh giấc trước chuông báo thức năm phút vào ngày thứ bảy đem lại cảm giác như vừa mở khóa một siêu năng lực mới.",
  },
  {
    genre: "health",
    emoji: "🚴",
    titleEn: "Two Laps Around West Lake at Dawn",
    titleVi: "Hai vòng đạp xe quanh Hồ Tây lúc rạng sáng",
    speakers: ["Duc", "Tom"],
    introEn:
      "Before morning traffic woke the avenues, Duc and Tom clipped into their pedals and glided along the breezy lakeside road. Lotus scent drifted over the water while joggers waved from the shaded promenade.",
    introVi:
      "Trước khi dòng xe sáng đánh thức các con phố, Đức và Tom đạp những vòng bánh đầu tiên lướt êm dọc cung đường ven hồ lộng gió. Hương sen thoang thoảng mặt nước trong khi những người chạy bộ vẫy tay chào dọc lối đi rợp bóng cây.",
    outroEn:
      "Stopping for iced lemon tea after thirty kilometers made every pedal stroke feel effortlessly rewarding.",
    outroVi:
      "Dừng chân bên ly trà chanh mát lạnh sau ba mươi cây số khiến từng vòng đạp đều trở nên nhẹ nhàng và xứng đáng.",
  },
  {
    genre: "health",
    emoji: "🏸",
    titleEn: "Tie-Break Drama on the Badminton Court",
    titleVi: "Pha giằng co nghẹt thở trên sân cầu lông",
    speakers: ["Huy", "Quang"],
    introEn:
      "Sneakers squeaked across the polished court as Huy and Quang traded razor-sharp smashes and delicate net drops at twenty points apiece. Sweat dripped from both brows while friends along the sideline cheered every desperate dive.",
    introVi:
      "Tiếng giày rít vang khắp mặt sân bóng loáng khi Huy và Quang ăn miếng trả miếng bằng những cú đập cầu uy lực và pha bỏ nhỏ sát lưới ở tỉ số hai mươi đều. Mồ hôi lăn dài trên trán cả hai trong tiếng hò reo của bạn bè bên ngoài đường biên.",
    outroEn:
      "Win or lose, they fist-bumped across the net and agreed that nothing torches stress faster than a fierce rally.",
    outroVi:
      "Dù thắng hay thua, cả hai chạm tay qua lưới và đồng ý chẳng gì đốt cháy căng thẳng nhanh bằng một trận cầu nảy lửa.",
  },
  {
    genre: "health",
    emoji: "🕊️",
    titleEn: "Ten Quiet Minutes Before the Rush",
    titleVi: "Mười phút thiền tĩnh lặng trước giờ cao điểm",
    speakers: ["Mai"],
    introEn:
      "Instead of checking emails the second she woke up, Mai sat cross-legged beside an open window and set a gentle ten-minute bell. Her to-do list tried to barge in three times, yet each slow exhale nudged the noise back outside.",
    introVi:
      "Thay vì mở hộp thư ngay khi vừa tỉnh giấc, Mai ngồi khoanh chân bên khung cửa sổ mở rộng và hẹn tiếng chuông nhẹ sau mười phút. Danh sách việc cần làm ba lần chực chờ chen vào tâm trí, nhưng mỗi hơi thở ra chậm rãi lại nhẹ nhàng đẩy sự ồn ã lùi xa.",
    outroEn:
      "When the soft chime rang, the busy day ahead suddenly looked manageable instead of overwhelming.",
    outroVi:
      "Khi tiếng chuông dịu êm vang lên, ngày làm việc bận rộn phía trước bỗng trở nên gọn gàng thay vì ngợp thở.",
  },
  {
    genre: "health",
    emoji: "⚽",
    titleEn: "Patience After a Minor Ankle Sprain",
    titleVi: "Kiên nhẫn hồi phục sau pha lật cổ chân nhẹ",
    speakers: ["Nam", "Dr. Hoa"],
    introEn:
      "A clumsy pivot during weekend soccer left Nam on the sidelines with an ice pack and a swollen ankle. Dr. Hoa mapped out a sensible rehab plan of gentle balance drills and resistance bands so he would heal properly without rushing back.",
    introVi:
      "Pha xoay người hụt nhịp trong trận bóng cuối tuần khiến Nam phải ngồi ngoài với túi chườm đá và cổ chân sưng nhẹ. Bác sĩ Hoa vạch ra lộ trình hồi phục hợp lý gồm bài tập thăng bằng nhẹ và dây kháng lực để anh lành hẳn mà không nóng vội.",
    outroEn:
      "Three weeks of steady rehab taught Nam that respecting recovery is just as athletic as scoring goals.",
    outroVi:
      "Ba tuần kiên trì tập phục hồi dạy Nam rằng trân trọng giai đoạn nghỉ ngơi cũng đòi hỏi bản lĩnh thể thao không kém gì lúc ghi bàn.",
  },
  {
    genre: "health",
    emoji: "🥗",
    titleEn: "Color-Coded Containers on Meal-Prep Sunday",
    titleVi: "Ngày Chủ nhật chuẩn bị hộp cơm lành mạnh",
    speakers: ["Trang", "Chloe"],
    introEn:
      "With upbeat music playing, Trang roasted trays of sweet potatoes and broccoli while Chloe seasoned lemon-herb chicken for five weekday lunches. Lining up neat glass containers across the counter turned healthy eating from a chore into an art project.",
    introVi:
      "Bật danh sách nhạc vui tươi, Trang nướng khay khoai lang và bông cải xanh còn Chloe ướp ức gà thảo mộc chanh cho năm bữa trưa trong tuần. Xếp ngay ngắn những hộp thủy tinh đầy màu sắc lên bàn biến chuyện ăn lành mạnh thành một dự án đầy hứng khởi.",
    outroEn:
      "Opening the fridge on Monday morning felt like having a personal nutritionist cheering them on.",
    outroVi:
      "Mở tủ lạnh sáng thứ Hai mang lại cảm giác như có hẳn một chuyên gia dinh dưỡng đang âm thầm tiếp sức cho cả hai.",
  },
  {
    genre: "health",
    emoji: "🍎",
    titleEn: "Breaking Up With Midnight Sugar Cravings",
    titleVi: "Chia tay cơn thèm đồ ngọt lúc nửa đêm",
    speakers: ["Kiet", "Ben"],
    introEn:
      "Every night around eleven, the cookie jar used to call Kiet's name until he and Ben decided to swap sugary snacks for crisp apples, yogurt, and herbal tea. The first three evenings tested their willpower, especially while watching late-night movies.",
    introVi:
      "Cứ tầm mười một giờ đêm hũ bánh quy lại vẫy gọi Kiệt cho đến khi anh và Ben quyết định đổi đồ ngọt sang táo giòn, sữa chua và trà thảo mộc. Ba tối đầu thực sự thử thách ý chí, nhất là lúc ngồi xem phim khuya.",
    outroEn:
      "Two weeks later, steady daytime energy made both of them wonder why they had waited so long to switch.",
    outroVi:
      "Hai tuần sau, nguồn năng lượng ổn định suốt cả ngày khiến cả hai tự hỏi sao mình không thay đổi thói quen này sớm hơn.",
  },
  {
    genre: "health",
    emoji: "🏊",
    titleEn: "Finding a Rhythm in the Lap Pool",
    titleVi: "Tìm lại nhịp thở trong làn bơi đầu tiên",
    speakers: ["Nhi", "Coach Lan"],
    introEn:
      "Splashing awkwardly across the shallow lane, Nhi kept lifting her head too high every time she tried to breathe. Coach Lan tapped the pool deck in a calm three-stroke beat, helping her glide smoothly through the cool turquoise water.",
    introVi:
      "Đạp nước khá lúng túng ở làn bơi nông, Nhi cứ ngẩng đầu quá cao mỗi lần lấy hơi. Huấn luyện viên Lan gõ nhịp ba sải tay đều đặn trên thành bể, giúp cô lướt êm qua làn nước xanh mát.",
    outroEn:
      "Completing her first nonstop fifty-meter lap left Nhi grinning behind her foggy goggles.",
    outroVi:
      "Hoàn thành trọn vẹn năm mươi mét bơi không nghỉ đầu tiên khiến Nhi cười rạng rỡ sau cặp kính bơi mờ hơi nước.",
  },
  {
    genre: "health",
    emoji: "🪑",
    titleEn: "Fixing Desk Slouch One Stretch at a Time",
    titleVi: "Chỉnh lại dáng ngồi làm việc từng động tác giãn cơ",
    speakers: ["Tuan", "Sara"],
    introEn:
      "After noticing both of them hunched toward their laptops like turtles, Tuan and Sara set an hourly chime to stand up, roll their shoulders, and open their chests. Coworkers chuckled on day one, yet half the team joined in by Friday.",
    introVi:
      "Sau khi nhận ra cả hai cứ khom lưng nhìn màn hình như rùa rụt cổ, Tuấn và Sara đặt chuông mỗi tiếng để đứng dậy xoay vai và mở ngực. Đồng nghiệp bật cười vào ngày đầu tiên, nhưng đến thứ Sáu thì nửa văn phòng đã tập cùng.",
    outroEn:
      "Leaving the office without a stiff neck felt like the easiest health upgrade of the year.",
    outroVi:
      "Rời công ty mà cổ vai không còn căng cứng thực sự là nâng cấp sức khỏe nhẹ nhàng nhất trong năm.",
  },
  {
    genre: "health",
    emoji: "🪢",
    titleEn: "Thirty Days of Rooftop Jump Rope",
    titleVi: "Ba mươi ngày nhảy dây trên sân thượng",
    speakers: ["Phong", "Max"],
    introEn:
      "At first, the rope clipped Phong's ankles every fifteen skips while Max coached him to stay light on the balls of his feet. Ten minutes a day on the breezy rooftop gradually turned clumsy hops into a crisp, rhythmic cardio groove.",
    introVi:
      "Lúc mới tập, sợi dây cứ vướng cổ chân Phong sau mỗi mười lăm nhịp trong khi Max nhắc anh tiếp đất thật nhẹ bằng mũi chân. Mười phút mỗi ngày trên sân thượng lộng gió dần biến những cú nhảy lóng ngóng thành nhịp cardio gọn gàng đầy hứng khởi.",
    outroEn:
      "By day thirty, a simple piece of cord had doubled Phong's stamina without a single gym fee.",
    outroVi:
      "Đến ngày thứ ba mươi, chỉ một sợi dây nhảy đơn giản đã giúp sức bền của Phong tăng gấp đôi mà chẳng tốn đồng phí phòng tập nào.",
  },
  {
    genre: "health",
    emoji: "💧",
    titleEn: "Actually Drinking Eight Glasses a Day",
    titleVi: "Thử thách uống đủ hai lít nước mỗi ngày",
    speakers: ["Ha", "Emma"],
    introEn:
      "Realizing she often ran on nothing but iced coffee until afternoon, Ha bought a time-marked bottle and challenged Emma to hit their daily hydration goals together. Fresh cucumber and mint slices made every refill feel like a mini spa break.",
    introVi:
      "Nhận ra mình thường chỉ uống toàn cà phê đá cho tới tận chiều, Hà sắm bình nước chia vạch giờ rồi rủ Emma cùng chinh phục mục tiêu uống đủ nước mỗi ngày. Vài lát dưa leo và lá bạc hà tươi khiến mỗi lần châm nước giống như phút thư giãn ở spa.",
    outroEn:
      "Clearer focus and fewer afternoon headaches proved how much difference simple water can make.",
    outroVi:
      "Đầu óc tỉnh táo hơn và bớt hẳn cơn đau đầu buổi chiều đã chứng minh nước lọc đơn giản lợi hại đến mức nào.",
  },
  {
    genre: "health",
    emoji: "🧗",
    titleEn: "Gripping the First Bouldering Wall",
    titleVi: "Lần đầu bám tường leo núi trong nhà",
    speakers: ["Long", "Zoe"],
    introEn:
      "Chalk puffed into the air as Zoe pointed out a beginner route of bright yellow holds zigzagging up the angled wall. Long realized halfway up that bouldering was less about brute arm strength and more about clever footwork and calm problem-solving.",
    introVi:
      "Bột phấn bay lơ lửng khi Zoe chỉ tuyến leo cơ bản gồm những mấu bám màu vàng tươi uốn lượn lên bức tường nghiêng. Leo được nửa đường, Long nhận ra leo núi trong nhà không chỉ cần sức tay mà quan trọng hơn là cách đặt chân khéo léo và bình tĩnh giải bài toán.",
    outroEn:
      "Tapping the top hold before dropping softly onto the thick mat gave him an instant rush of triumph.",
    outroVi:
      "Chạm tay vào mấu đỉnh rồi thả mình xuống tấm nệm dày mang lại cho anh cảm giác vỡ òa chiến thắng.",
  },
  {
    genre: "health",
    emoji: "🏓",
    titleEn: "Fast Rallies at the Office Ping-Pong Table",
    titleVi: "Trận bóng bàn nảy lửa sau giờ tan làm",
    speakers: ["Bao", "Nick"],
    introEn:
      "The rhythmic pop-pop of a spinning ping-pong ball echoed through the lounge as Bao and Nick turned their post-work break into a lightning-fast reflex workout. Sideways footwork and tricky backspin serves kept both players laughing and breathless.",
    introVi:
      "Tiếng bóng bàn nảy đều vang vọng khắp khu nghỉ giải lao khi Bảo và Nick biến giờ tan làm thành buổi luyện phản xạ siêu tốc. Những bước di chuyển ngang và cú giao bóng xoáy hóc búa khiến cả hai vừa cười vừa thở dốc.",
    outroEn:
      "Twenty lively minutes at the table cleared away screen fatigue faster than any energy drink.",
    outroVi:
      "Hai mươi phút sôi nổi bên bàn bóng xua tan cảm giác mỏi mắt vì màn hình nhanh hơn bất kỳ loại nước tăng lực nào.",
  },
  {
    genre: "health",
    emoji: "🚿",
    titleEn: "Testing a One-Minute Cold Shower Routine",
    titleVi: "Thử thách tắm nước lạnh một phút buổi sáng",
    speakers: ["Son"],
    introEn:
      "Taking a deep breath at the end of his warm shower, Son bravely turned the handle all the way to cold and counted sixty steady seconds. The first ten seconds made him gasp aloud, yet slowing his exhale turned shock into crisp alertness.",
    introVi:
      "Hít một hơi thật sâu vào cuối buổi tắm nước ấm, Sơn mạnh dạn gạt vòi sang hẳn chế độ lạnh và đếm đều sáu mươi giây. Mười giây đầu khiến anh giật mình kêu khẽ, nhưng khi thở chậm lại thì cảm giác buốt chuyển thành sự tỉnh táo sảng khoái.",
    outroEn:
      "Stepping out buzzing with energy, Son felt wide awake before his kettle even started to boil.",
    outroVi:
      "Bước ra với nguồn năng lượng bừng tỉnh, Sơn đã hoàn toàn sảng khoái trước cả khi ấm nước kịp sôi.",
  },
  {
    genre: "health",
    emoji: "🚶",
    titleEn: "Phone-Free Sunset Stroll Around the Block",
    titleVi: "Đi bộ ngắm hoàng hôn không mang điện thoại",
    speakers: ["Phuong", "Leo"],
    introEn:
      "Leaving their phones charging on the kitchen table felt oddly daring as Phuong and Leo headed out for a forty-minute sunset walk. Without notifications buzzing in their pockets, they noticed jasmine blooming over garden fences and kids racing scooters.",
    introVi:
      "Để điện thoại sạc lại trên bàn bếp nghe có vẻ hơi mạo hiểm khi Phương và Leo ra ngoài đi bộ bốn mươi phút lúc hoàng hôn. Không có tiếng thông báo rung trong túi, cả hai chợt thấy hoa nhài nở thơm trên hàng rào và lũ trẻ vui đùa lướt xe trượt.",
    outroEn:
      "Returning home with rosy cheeks and unhurried minds, they vowed to make sunset walks a daily habit.",
    outroVi:
      "Trở về nhà với đôi má ửng hồng và tâm trí thong dong, cả hai hứa sẽ biến buổi đi bộ hoàng hôn thành thói quen mỗi ngày.",
  },
  {
    genre: "health",
    emoji: "🦵",
    titleEn: "Surviving the Soreness After Leg Day",
    titleVi: "Vượt qua cơn đau cơ sau buổi tập chân",
    speakers: ["Dat", "Jake"],
    introEn:
      "Every staircase felt like Mount Everest forty-eight hours after Dat followed Jake through a heavy squat and lunge routine. Armed with foam rollers and plenty of water, they spent half an hour groaning and stretching on the living-room rug.",
    introVi:
      "Mỗi bậc cầu thang bỗng cao như đỉnh Everest sau bốn mươi tám giờ Đạt tập bài squat và chùng chân nặng cùng Jake. Cầm theo con lăn giãn cơ và chai nước lớn, cả hai dành nửa tiếng vừa xuýt xoa vừa ép dẻo trên thảm phòng khách.",
    outroEn:
      "By evening their legs felt looser already, proving that smart recovery keeps momentum alive.",
    outroVi:
      "Đến tối đôi chân đã nhẹ nhõm hơn hẳn, chứng tỏ phục hồi đúng cách chính là chìa khóa giữ vững phong độ.",
  },
  {
    genre: "health",
    emoji: "🤸",
    titleEn: "Discovering Muscles I Never Knew in Pilates",
    titleVi: "Đánh thức nhóm cơ lõi trong buổi tập Pilates",
    speakers: ["Quynh", "Kate"],
    introEn:
      "Slow, tiny leg pulses looked deceptively easy until Quynh felt her core quivering just three minutes into Kate's mat Pilates class. Controlled breathing and crisp alignment turned quiet, low-impact moves into a surprisingly deep workout.",
    introVi:
      "Những nhịp nhấp chân chậm rãi trông tưởng nhẹ hều cho đến khi Quỳnh cảm nhận cơ bụng run lên chỉ sau ba phút trong lớp Pilates thảm của Kate. Hơi thở có kiểm soát cùng tư thế chuẩn xác biến các động tác êm ái thành bài tập thấm sâu bất ngờ.",
    outroEn:
      "Walking out with steadier balance and zero joint strain, Quynh was officially hooked.",
    outroVi:
      "Bước ra khỏi lớp với cảm giác thăng bằng vững vàng mà khớp không hề đau mỏi, Quỳnh chính thức mê tít bộ môn này.",
  },
  {
    genre: "health",
    emoji: "🏀",
    titleEn: "Friendly Three-on-Three at the Park Hoop",
    titleVi: "Trận bóng rổ ba đấu ba ở sân công viên",
    speakers: ["Hieu", "Ryan"],
    introEn:
      "Orange streetlamps flickered on around the asphalt court as Hieu and Ryan joined a pickup game of half-court basketball. Crisp bounce passes and lucky bank shots kept the score neck-and-neck until the very last possession.",
    introVi:
      "Ánh đèn vàng quanh sân nhựa bật sáng khi Hiếu và Ryan nhập cuộc trận bóng rổ nửa sân ngẫu hứng. Những đường chuyền đập đất sắc nét cùng vài pha ném bảng may mắn giữ tỉ số bám đuổi sát nút đến tận lượt bóng cuối cùng.",
    outroEn:
      "Dripping with sweat and high-fiving strangers who felt like teammates, they remembered why play is the best exercise.",
    outroVi:
      "Mồ hôi ướt đẫm và đập tay cùng những người bạn mới quen như đồng đội lâu năm, cả hai nhớ ra vui chơi chính là cách rèn sức khỏe tuyệt nhất.",
  },
  {
    genre: "health",
    emoji: "👀",
    titleEn: "Saving Tired Eyes With the 20-20-20 Rule",
    titleVi: "Cứu đôi mắt mỏi bằng quy tắc 20-20-20",
    speakers: ["Ngoc", "Dan"],
    introEn:
      "After hours of spreadsheets left their eyes dry and strained, Ngoc taught Dan the simple rule of gazing twenty feet away for twenty seconds every twenty minutes. Watching clouds drift past the office tower became their favorite micro-break.",
    introVi:
      "Sau nhiều giờ nhìn bảng tính khiến mắt khô rát, Ngọc chỉ cho Dan quy tắc đơn giản: cứ hai mươi phút lại nhìn xa sáu mét trong hai mươi giây. Ngắm mây trôi qua tòa nhà đối diện bỗng trở thành khoảng nghỉ ngắn yêu thích của cả hai.",
    outroEn:
      "By the end of the week, evening eye strain had faded almost completely.",
    outroVi:
      "Đến cuối tuần, cảm giác nhức mỏi mắt vào buổi tối đã gần như biến mất hoàn toàn.",
  },
  {
    genre: "health",
    emoji: "🌅",
    titleEn: "Ten Minutes of Joint Mobility Before Coffee",
    titleVi: "Mười phút khởi động khớp trước ly cà phê sáng",
    speakers: ["Thao"],
    introEn:
      "Before reaching for the kettle each morning, Thao began rolling her ankles, circling her hips, and twisting gently through her spine on a sunny patch of floor. Creaky stiffness melted away with every slow, deliberate circle.",
    introVi:
      "Trước khi chạm vào ấm đun nước mỗi sáng, Thảo tập thói quen xoay cổ chân, mở khớp hông và vặn nhẹ cột sống ngay trên khoảng sàn đón nắng. Cảm giác cứng khớp buổi sớm tan biến dần theo từng vòng xoay chậm rãi, có chủ đích.",
    outroEn:
      "That humble ten-minute ritual made her whole body feel oiled and ready before the day even began.",
    outroVi:
      "Nghi thức mười phút giản dị ấy giúp cả cơ thể như được tra dầu trơn tru và sẵn sàng trước khi ngày mới kịp bắt đầu.",
  },
  {
    genre: "health",
    emoji: "🚣",
    titleEn: "Holding a Steady Stroke on the Rowing Machine",
    titleVi: "Giữ nhịp chèo đều trên máy tập chèo thuyền",
    speakers: ["Cuong", "Alex"],
    introEn:
      "The whoosh of the flywheel kept steady time as Alex showed Cuong how to drive with his legs first before pulling the handle smoothly to his ribs. Focusing on clean rhythm turned a grueling two-thousand-meter piece into moving meditation.",
    introVi:
      "Tiếng gió rít đều từ bánh đà giữ nhịp khi Alex hướng dẫn Cường đạp mạnh bằng chân trước rồi mới kéo tay cầm mượt về phía sườn. Tập trung vào nhịp điệu gọn gàng biến chặng chèo hai nghìn mét căng thẳng thành một bài thiền chuyển động.",
    outroEn:
      "Checking the monitor for a brand-new personal best left both of them breathless and beaming.",
    outroVi:
      "Nhìn màn hình hiện kỷ lục cá nhân mới khiến cả hai thở dốc nhưng cười tươi không ngớt.",
  },
  {
    genre: "health",
    emoji: "🌧️",
    titleEn: "Splashing Through a Soft-Rain Trail Run",
    titleVi: "Chạy đường mòn dưới cơn mưa phùn dịu mát",
    speakers: ["Khanh", "Liam"],
    introEn:
      "Instead of canceling when drizzle misted the park, Khanh and Liam laced up trail shoes and jogged along the quiet earthen loop. Wet leaves smelled crisp and earthy while every puddle splash brought back carefree childhood energy.",
    introVi:
      "Thay vì hủy buổi chạy khi mưa phùn giăng nhẹ trên công viên, Khánh và Liam xỏ giày địa hình rồi chạy dọc cung đường đất vắng. Lá ướt tỏa mùi đất tươi mát còn mỗi bước dẫm vũng nước lại gợi về nguồn năng lượng hồn nhiên thuở nhỏ.",
    outroEn:
      "Warming up with ginger tea afterward made them feel unstoppable in any forecast.",
    outroVi:
      "Làm ấm người bằng tách trà gừng sau đó khiến cả hai cảm thấy thời tiết nào cũng chẳng thể cản bước.",
  },
  {
    genre: "health",
    emoji: "🍵",
    titleEn: "Swapping Late Espresso for Chamomile Tea",
    titleVi: "Đổi cà phê tối lấy tách trà hoa cúc thư giãn",
    speakers: ["Lan", "Ruby"],
    introEn:
      "For months, afternoon espresso had kept Lan staring at the ceiling past midnight until Ruby gifted her a tin of golden chamomile blossoms. Watching petals swirl in hot water slowly became her favorite signal that the workday was truly over.",
    introVi:
      "Suốt nhiều tháng, ly espresso buổi chiều khiến Lan trằn trọc nhìn trần nhà quá nửa đêm cho đến khi Ruby tặng cô hộp hoa cúc vàng khô. Ngắm những cánh hoa nở xoáy trong nước nóng dần trở thành tín hiệu yêu thích báo hiệu ngày làm việc đã thật sự khép lại.",
    outroEn:
      "Deeper sleep arrived within days, and her mornings suddenly needed half as much caffeine.",
    outroVi:
      "Giấc ngủ sâu quay lại chỉ sau vài ngày, và buổi sáng của cô bỗng chỉ cần một nửa lượng cà phê như trước.",
  },
  {
    genre: "health",
    emoji: "🥊",
    titleEn: "Punching Away a Long Week at Boxing Class",
    titleVi: "Xả hết căng thẳng cả tuần cùng bao cát boxing",
    speakers: ["Binh", "Mia"],
    introEn:
      "Wrapping their knuckles tightly, Binh and Mia stepped up to the heavy bags ready to trade desk tension for crisp jab-cross combinations. Each three-minute round flew by in a blur of footwork, focused breathing, and satisfying leather thuds.",
    introVi:
      "Quấn băng bảo vệ tay gọn gàng, Bình và Mia đứng trước bao cát nặng sẵn sàng đổi mọi căng thẳng văn phòng lấy những tổ hợp đấm thẳng dứt khoát. Từng hiệp ba phút trôi vèo trong bước di chuyển linh hoạt, nhịp thở gọn và tiếng găng chạm bao đầy đã tai.",
    outroEn:
      "Unlacing their gloves afterward, both felt lighter, sharper, and ready for a peaceful weekend.",
    outroVi:
      "Tháo găng ra sau buổi tập, cả hai thấy người nhẹ tênh, đầu óc sắc bén hơn và sẵn sàng cho cuối tuần thảnh thơi.",
  },
  {
    genre: "health",
    emoji: "👟",
    titleEn: "The Friendly Ten-Thousand-Step Rivalry",
    titleVi: "Cuộc đua mười nghìn bước chân vui nhộn",
    speakers: ["Nga", "Chris"],
    introEn:
      "A lighthearted smartwatch challenge soon had Nga taking the stairs to the fifth floor and Chris pacing the courtyard during phone calls. Every evening at eight, screenshots of their step rings sparked cheerful banter and last-minute living-room laps.",
    introVi:
      "Thử thách vui trên đồng hồ thông minh nhanh chóng khiến Nga chọn leo thang bộ lên tầng năm còn Chris đi dạo quanh sân mỗi khi nghe điện thoại. Cứ tám giờ tối, ảnh chụp vòng bước chân của cả hai lại châm ngòi cho màn trêu chọc và vài vòng đi bộ phút chót quanh phòng khách.",
    outroEn:
      "By the end of the month, both had built an effortless walking streak neither wanted to break.",
    outroVi:
      "Đến cuối tháng, cả hai đều đã hình thành chuỗi ngày đi bộ tự nhiên mà chẳng ai nỡ làm đứt quãng.",
  },
  {
    genre: "health",
    emoji: "🛶",
    titleEn: "Steady Paddles Across the Calm Reservoir",
    titleVi: "Chèo kayak rèn sức bền giữa hồ nước phẳng lặng",
    speakers: ["Grace", "Owen"],
    introEn:
      "Life jackets buckled snug, Grace and Owen launched a tandem kayak across mirror-smooth water framed by green hills. Syncing left-and-right strokes took ten comical zigzags before their boat finally sliced straight ahead like an arrow.",
    introVi:
      "Cài chặt áo phao, Grace và Owen đẩy chiếc kayak đôi ra mặt hồ phẳng lặng như gương giữa vòng tay đồi xanh. Đồng bộ nhịp chèo trái phải mất đúng mười cú lượn hình chữ chi hài hước trước khi con thuyền lướt thẳng tắp như mũi tên.",
    outroEn:
      "With tired shoulders and sun-warmed smiles, they agreed outdoor workouts never feel like a chore.",
    outroVi:
      "Đôi vai hơi mỏi nhưng nụ cười rạng rỡ nắng gió, cả hai đồng tình vận động ngoài trời chưa bao giờ mang cảm giác ép buộc.",
  },
];

export const BATCH4_BRIDGES: Record<"food" | "health", StoryBridge[]> = {
  food: [
    {
      en: "Right as the first aromatic dish landed on the table, someone chimed in:",
      vi: "Đúng lúc món thơm lừng đầu tiên vừa được bưng ra bàn, có người liền lên tiếng:",
    },
    {
      en: "Between crunchy bites, the conversation drifted straight to this:",
      vi: "Giữa những miếng nhai giòn rụm, câu chuyện liền chuyển thẳng sang chuyện này:",
    },
    {
      en: "While waiting for the broth to come to a gentle simmer, I remarked:",
      vi: "Trong lúc chờ nồi nước dùng sôi lăn tăn, mình buột miệng nhận xét:",
    },
    {
      en: "After one curious taste test from the wooden spoon, we laughed and said:",
      vi: "Sau một lần nếm thử đầy tò mò từ chiếc thìa gỗ, cả hai bật cười rồi nói:",
    },
    {
      en: "Passing the dipping sauce across the counter, I couldn't help adding:",
      vi: "Chuyền chén nước chấm qua mặt bàn, mình không nhịn được mà nói thêm:",
    },
    {
      en: "Just as the kitchen timer buzzed, a funny thought popped up:",
      vi: "Ngay khi đồng hồ hẹn giờ bếp kêu tít tít, một ý nghĩ thú vị chợt nảy ra:",
    },
    {
      en: "Savoring the warm steam rising from the bowl, we started talking about it:",
      vi: "Tận hưởng làn khói ấm bốc lên từ bát ăn, tụi mình bắt đầu bàn tán:",
    },
    {
      en: "Honestly, good food always makes people open up—listen to this:",
      vi: "Thật sự đấy, đồ ăn ngon lúc nào cũng khiến người ta dễ mở lòng — nghe này:",
    },
    {
      en: "While chopping fresh herbs side by side, I shared a quick thought:",
      vi: "Trong lúc đứng cạnh nhau thái rau thơm tươi, mình chia sẻ nhanh một suy nghĩ:",
    },
    {
      en: "Before ordering a second round for the table, someone reminded us:",
      vi: "Trước khi gọi thêm lượt món thứ hai cho cả bàn, có người liền nhắc:",
    },
    {
      en: "Taking a slow sip to balance the spice, I smiled and replied:",
      vi: "Nhấp một ngụm chậm rãi cho dịu vị cay, mình mỉm cười đáp lại:",
    },
    {
      en: "That crispy first crunch immediately sparked a lively debate:",
      vi: "Tiếng cắn giòn tan đầu tiên lập tức châm ngòi cho cuộc bàn luận sôi nổi:",
    },
    {
      en: "Wiping a smudge of flour off the apron, I jokingly pointed out:",
      vi: "Phủi vệt bột mì bám trên tạp dề, mình đùa vui chỉ ra rằng:",
    },
    {
      en: "Over clinking glasses and shared plates, we kept the story rolling:",
      vi: "Bên tiếng cụng ly và những đĩa đồ ăn gọi chung, tụi mình tiếp tục câu chuyện:",
    },
    {
      en: "Wait until you hear what came up right before dessert arrived:",
      vi: "Chờ nghe xem chuyện gì vừa được nhắc tới ngay trước khi món tráng miệng ra nhé:",
    },
    {
      en: "Carefully tasting the seasoning one last time, I nodded and said:",
      vi: "Nếm kỹ lại độ đậm đà lần cuối, mình gật gù rồi nói:",
    },
    {
      en: "Looking over the colorful spread on the table, it hit me:",
      vi: "Ngắm nhìn bàn đồ ăn rực rỡ sắc màu trước mặt, mình chợt nghĩ ra:",
    },
    {
      en: "Even the chef behind the counter chuckled when we mentioned this:",
      vi: "Ngay cả đầu bếp sau quầy cũng bật cười khi tụi mình nhắc đến điều này:",
    },
    {
      en: "Folding the menu shut with a satisfied grin, I brought up another point:",
      vi: "Gấp thực đơn lại với nụ cười mãn nguyện, mình nêu thêm một ý nữa:",
    },
    {
      en: "As the sweet aroma filled the whole room, someone leaned in and said:",
      vi: "Khi hương thơm ngọt dịu lan tỏa khắp phòng, có người ghé lại nói nhỏ:",
    },
    {
      en: "Nothing brings friends together like a shared skillet—speaking of which,",
      vi: "Chẳng gì gắn kết bạn bè bằng một chảo đồ ăn chung — nhắc mới nhớ,",
    },
    {
      en: "Halfway through comparing our favorite flavors, we noticed something neat:",
      vi: "Đang dở chừng so sánh những hương vị yêu thích thì tụi mình chợt nhận ra điều hay ho:",
    },
    {
      en: "Setting down the chopsticks for a quick breather, I admitted:",
      vi: "Đặt đũa xuống nghỉ lấy hơi một chút, mình thật thà thừa nhận:",
    },
    {
      en: "Before taking the very last bite on the plate, let's remember this:",
      vi: "Trước khi gắp miếng cuối cùng trên đĩa, nhớ lấy câu này nhé:",
    },
  ],
  health: [
    {
      en: "Catching our breath right after the warm-up, someone jumped in with:",
      vi: "Vừa lấy lại nhịp thở ngay sau phần khởi động, có người liền tiếp lời:",
    },
    {
      en: "Between steady sets and quick sips of water, we talked about this:",
      vi: "Giữa những hiệp tập đều đặn và vài ngụm nước nhanh, tụi mình bàn sang chuyện này:",
    },
    {
      en: "Shaking out our arms during a thirty-second rest, I laughed and said:",
      vi: "Thả lỏng cánh tay trong ba mươi giây nghỉ giữa hiệp, mình bật cười nói:",
    },
    {
      en: "Halfway through the morning route, the crisp air brought this to mind:",
      vi: "Đi được nửa cung đường buổi sáng, bầu không khí trong lành làm mình chợt nhớ:",
    },
    {
      en: "Checking our pace on the watch, we kept our spirits high:",
      vi: "Liếc nhìn nhịp độ trên đồng hồ, tụi mình tiếp tục giữ tinh thần hào hứng:",
    },
    {
      en: "While stretching our shoulders gently on the mat, I remarked:",
      vi: "Trong lúc nhẹ nhàng giãn vai trên thảm tập, mình buột miệng nói:",
    },
    {
      en: "Even when our legs started to burn, we smiled and reminded each other:",
      vi: "Ngay cả khi đôi chân bắt đầu mỏi nhừ, tụi mình vẫn cười và nhắc nhau:",
    },
    {
      en: "Wait—before starting the next round, listen to this quick tip:",
      vi: "Khoan đã — trước khi bắt đầu hiệp tiếp theo, nghe mẹo nhỏ này đã:",
    },
    {
      en: "Wiping sweat off our brows at the water fountain, someone shared:",
      vi: "Lau mồ hôi trên trán bên trụ nước uống, có người liền chia sẻ:",
    },
    {
      en: "Finding a calm, steady breathing rhythm made me realize something:",
      vi: "Tìm được nhịp thở êm và đều khiến mình chợt nhận ra một điều:",
    },
    {
      en: "As the cool-down music softly faded in, we reflected out loud:",
      vi: "Khi tiếng nhạc giãn cơ dịu nhẹ vang lên, tụi mình cùng chia sẻ thành tiếng:",
    },
    {
      en: "Honestly, showing up is half the victory—and speaking of which,",
      vi: "Thật lòng mà nói, chịu bước ra tập đã là thắng một nửa rồi — nhắc mới nhớ,",
    },
    {
      en: "Lacing up our sneakers a little tighter, I jokingly added:",
      vi: "Buộc chặt dây giày thể thao hơn một chút, mình đùa vui nói thêm:",
    },
    {
      en: "Walking slowly to let our heart rates settle, we chatted about it:",
      vi: "Đi bộ chậm rãi để nhịp tim hạ xuống, tụi mình thong thả trò chuyện:",
    },
    {
      en: "Right before the final sprint to the finish, someone shouted:",
      vi: "Ngay trước cú bứt tốc cuối cùng về đích, có người hô vang:",
    },
    {
      en: "Rolling out tight muscles after the session, I admitted honestly:",
      vi: "Lăn giãn nhóm cơ đang căng sau buổi tập, mình thật lòng thú nhận:",
    },
    {
      en: "Seeing our weekly streak grow longer sparked a cheerful thought:",
      vi: "Thấy chuỗi ngày tập đều trong tuần dài thêm khiến một suy nghĩ vui nảy ra:",
    },
    {
      en: "Taking a deep inhale of fresh park air, we agreed right away:",
      vi: "Hít một hơi thật sâu bầu không khí công viên mát lành, cả hai đồng tình ngay:",
    },
    {
      en: "During the quick water break on the sideline, we laughed over this:",
      vi: "Trong phút nghỉ uống nước nhanh ngoài đường biên, tụi mình cười rộ vì chuyện này:",
    },
    {
      en: "Tracking small daily habits really adds up—just think about this:",
      vi: "Duy trì những thói quen nhỏ mỗi ngày tích lũy lên bất ngờ lắm — cứ nghĩ xem:",
    },
    {
      en: "Holding the last pose for five extra seconds, I whispered:",
      vi: "Giữ tư thế cuối cùng thêm năm giây nữa, mình khẽ nói:",
    },
    {
      en: "High-fiving after a tough interval, someone grinned and said:",
      vi: "Đập tay ăn mừng sau lượt chạy biến tốc căng thẳng, có người cười tươi bảo:",
    },
    {
      en: "Packing away our gear with tired yet happy smiles, we noted:",
      vi: "Thu dọn đồ tập với nụ cười tuy mệt nhưng rạng rỡ, tụi mình rút ra:",
    },
    {
      en: "Before we plan tomorrow's workout, let's keep one thing in mind:",
      vi: "Trước khi lên lịch cho buổi tập ngày mai, nhớ giữ vững một điều này nhé:",
    },
  ],
};
