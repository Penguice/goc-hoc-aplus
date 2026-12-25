// Drill decks for 220-1201 objectives 3.1 (display components & attributes) and 3.2 (cables & connectors).
// Sources: CompTIA 220-1201 V15 objectives; Professor Messer 3.1 "Display Types", "Display Attributes";
// 3.2 "Network Cables", "568A and 568B Colors", "Optical Fiber", "Peripheral Cables", "Video Cables",
// "Storage Cables", "Copper Connectors", "Fiber Connectors".
window.DISPLAY_CABLE_DECKS = {
  "Displays": [
    { q: "Which LCD panel type has the fastest response time but colors shift when viewed off-angle?", vi: "Loại LCD nào phản hồi nhanh nhất nhưng màu bị lệch khi nhìn xiên?", a: ["TN", "twisted nematic"], note: "Cũ nhất, rẻ nhất, hợp game" },
    { q: "Which LCD panel type has the best color and suits graphics or video editing?", vi: "Loại LCD nào màu đẹp nhất, hợp chỉnh sửa ảnh/video?", a: ["IPS", "in-plane switching"], note: "Đắt hơn TN" },
    { q: "Which LCD panel type sits between TN and IPS, with good color but slower response than TN?", vi: "Loại LCD nào nằm giữa TN và IPS: màu tốt nhưng phản hồi chậm hơn TN?", a: ["VA", "vertical alignment"], note: "" },
    { q: "Which display type has no backlight because an organic compound emits its own light?", vi: "Loại màn hình nào không có đèn nền vì chất hữu cơ tự phát sáng?", a: ["OLED"], note: "Mỏng, nhẹ, màu tốt nhất" },
    { q: "Which LCD backlight uses many tiny LEDs dimmed in zones for deeper blacks?", vi: "Đèn nền LCD nào dùng nhiều LED nhỏ tắt theo vùng để màu đen sâu hơn?", a: ["Mini-LED", "mini LED", "miniLED"], note: "Đưa LCD gần với OLED" },
    { q: "Which component converts a touch on the screen into coordinates?", vi: "Linh kiện nào chuyển cú chạm thành toạ độ?", a: ["Digitizer"], note: "" },
    { q: "Which component converts DC to AC for an older fluorescent backlight?", vi: "Linh kiện nào đổi DC sang AC cho đèn nền huỳnh quang đời cũ?", a: ["Inverter"], note: "Đèn nền LED không cần inverter" },
    { q: "A laptop screen shows a very faint image. Which part should be suspected first?", vi: "Màn hình laptop hiện hình rất mờ. Nghi linh kiện nào trước?", a: ["Backlight", "backlight or inverter", "inverter"], note: "Đèn nền (hoặc inverter nếu là huỳnh quang)" },
    { q: "Which unit measures pixel density?", vi: "Mật độ điểm ảnh đo bằng đơn vị nào?", a: ["PPI", "pixels per inch"], note: "Số pixel ngang ÷ chiều ngang (inch)" },
    { q: "Which unit measures a display's refresh rate?", vi: "Tần số làm tươi đo bằng đơn vị nào?", a: ["Hz", "hertz"], note: "Màn hình, card, cáp phải cùng hỗ trợ" },
    { q: "What is the resolution of 4K UHD?", vi: "Độ phân giải 4K UHD là bao nhiêu?", a: ["3840x2160", "3840×2160", "3840 by 2160"], note: "HD 1080p = 1920×1080" },
    { q: "What term describes the range of colors a display can reproduce?", vi: "Thuật ngữ nào chỉ dải màu màn hình tái tạo được?", a: ["Color gamut", "gamut", "colour gamut"], note: "sRGB, Adobe RGB, DCI-P3, Rec 709" }
  ],
  "Network cables": [
    { q: "What is the maximum distance of Cat 5e at 1 Gbps, in meters?", vi: "Cat 5e chạy 1 Gbps tối đa bao nhiêu mét?", a: ["100", "100 m", "100m"], note: "" },
    { q: "Which is the minimum unshielded category for 10 Gbps at 100 meters?", vi: "Loại cáp không bọc thấp nhất cho 10 Gbps ở 100 m?", a: ["Cat 6A", "Cat6A", "6A", "Cat 6a"], note: "Cat 6 UTP chỉ ~55 m ở 10 Gbps" },
    { q: "How far can unshielded Cat 6 carry 10 Gbps, in meters?", vi: "Cat 6 UTP chạy 10 Gbps được bao xa (mét)?", a: ["55", "55 m", "55m"], note: "Cat 6 có bọc / Cat 6A: 100 m" },
    { q: "Which cable rating is required in the air space above a drop ceiling used for return air?", vi: "Cáp đi trong khoảng trần dùng để hồi gió phải có loại vỏ nào?", a: ["Plenum", "plenum-rated", "plenum rated"], note: "Vỏ chống cháy, ít khói độc (FEP / low-smoke PVC)" },
    { q: "Which shielded cable type is waterproofed to be buried in the ground?", vi: "Loại cáp có bọc nào chống nước để chôn dưới đất?", a: ["Direct burial", "direct-burial"], note: "Có dây drain để nối đất" },
    { q: "Which wiring standard is most common in the US?", vi: "Chuẩn bấm dây nào phổ biến nhất ở Mỹ?", a: ["T568B", "568B", "B"], note: "Theo chuẩn mạng hiện có; không trộn A với B" },
    { q: "Which type of fiber uses a laser and covers long distances?", vi: "Loại cáp quang nào dùng laser, đi xa?", a: ["Single-mode", "single mode", "singlemode", "SMF"], note: "Lõi hẹp, một đường sáng" },
    { q: "Which type of fiber uses an LED and covers short distances such as within a building?", vi: "Loại cáp quang nào dùng LED, đi gần (trong toà nhà)?", a: ["Multimode", "multi-mode", "multi mode", "MMF"], note: "Lõi rộng, nhiều đường sáng, ~2 km" }
  ],
  "Peripheral, video, storage": [
    { q: "What is the maximum speed of USB 2.0?", vi: "USB 2.0 tối đa bao nhiêu?", a: ["480 Mbps", "480", "480Mbps"], note: "Cáp ~5 m" },
    { q: "What is the speed of USB 3.0 (SuperSpeed)?", vi: "USB 3.0 (SuperSpeed) tốc độ bao nhiêu?", a: ["5 Gbps", "5", "5Gbps"], note: "Cáp ~3 m · 3.1 = 10 Gbps · 3.2 = 20 Gbps" },
    { q: "Which connector do Thunderbolt 3 and 4 use?", vi: "Thunderbolt 3 và 4 dùng đầu cắm nào?", a: ["USB-C", "USB C", "Type-C"], note: "TB 1–2 dùng Mini DisplayPort" },
    { q: "What is the aggregated throughput of Thunderbolt 3 and 4?", vi: "Băng thông tổng của Thunderbolt 3 và 4?", a: ["40 Gbps", "40", "40Gbps"], note: "" },
    { q: "Which video standard is analog only and uses a blue 15-pin connector?", vi: "Chuẩn video nào chỉ analog, đầu 15 chân màu xanh?", a: ["VGA"], note: "DE-15 / DB-15" },
    { q: "Which video standard carries digital audio and video and has indented bottom corners on its connector?", vi: "Chuẩn nào truyền cả âm thanh lẫn hình ảnh số, đầu cắm vát hai góc dưới?", a: ["HDMI"], note: "~20 m" },
    { q: "Which video standard sends audio and video in packets and has a latching connector with one slanted corner?", vi: "Chuẩn nào truyền hình + tiếng theo gói, đầu có lẫy, vát một góc?", a: ["DisplayPort", "DP", "display port"], note: "Adapter thụ động sang HDMI/DVI" },
    { q: "Which DVI variant carries both analog and digital signals?", vi: "Biến thể DVI nào mang cả tín hiệu analog và số?", a: ["DVI-I"], note: "DVI-A analog · DVI-D số · DVI-I cả hai" },
    { q: "What is the maximum speed of SATA revision 3.0?", vi: "SATA 3.0 tối đa bao nhiêu?", a: ["6 Gbps", "6", "6Gbps", "6 Gb/s"], note: "1.0 = 1.5 · 2.0 = 3 · 3.0 = 6 · 3.2 = 16 Gb/s" },
    { q: "What is the approximate maximum length of an eSATA cable, in meters?", vi: "Cáp eSATA dài tối đa khoảng bao nhiêu mét?", a: ["2", "2 m", "2m"], note: "" },
    { q: "Which serial signaling standard is used on DB-9 console ports?", vi: "Chuẩn tín hiệu nối tiếp nào dùng trên cổng console DB-9?", a: ["RS-232", "RS232"], note: "" }
  ],
  "Connectors": [
    { q: "Which connector (6P2C) is used for analog telephone and DSL?", vi: "Đầu nối nào (6P2C) dùng cho điện thoại analog và DSL?", a: ["RJ11", "RJ-11"], note: "Nhỏ hơn RJ45" },
    { q: "Which 8-position, 8-conductor connector is used for Ethernet?", vi: "Đầu nối 8 vị trí 8 tiếp điểm nào dùng cho Ethernet?", a: ["RJ45", "RJ-45"], note: "" },
    { q: "Which threaded coaxial connector is used for cable TV and cable modems?", vi: "Đầu nối đồng trục có ren nào dùng cho truyền hình cáp và cable modem?", a: ["F-type", "F connector", "F"], note: "" },
    { q: "Which fiber connector uses a bayonet push-and-twist lock?", vi: "Đầu cáp quang nào khoá kiểu bayonet: đẩy vào rồi xoay?", a: ["ST", "straight tip"], note: "To nhất trong ba loại" },
    { q: "Which square fiber connector pushes in to lock?", vi: "Đầu cáp quang hình vuông nào đẩy vào là khoá?", a: ["SC", "subscriber connector", "square connector"], note: "Cỡ trung bình" },
    { q: "Which small fiber connector is held by a clip on top?", vi: "Đầu cáp quang nhỏ nào giữ bằng lẫy phía trên?", a: ["LC", "lucent connector", "little connector"], note: "Nhỏ nhất" },
    { q: "Which 4-pin connector supplies 12 V and 5 V to internal fans and drives?", vi: "Đầu 4 chân nào cấp 12 V và 5 V cho quạt, ổ đĩa bên trong?", a: ["Molex"], note: "" },
    { q: "Which Apple proprietary connector can be inserted either way?", vi: "Đầu nối độc quyền Apple nào cắm chiều nào cũng được?", a: ["Lightning"], note: "" },
    { q: "Which 9-pin connector is used for RS-232 console ports?", vi: "Đầu 9 chân nào dùng cho cổng console RS-232?", a: ["DB9", "DB-9", "DE-9", "DE9"], note: "" },
    { q: "Where are twisted-pair wires terminated in large installations using a special tool?", vi: "Dây xoắn đôi được đấu vào đâu trong hệ thống lớn, dùng dụng cụ chuyên dụng?", a: ["Punchdown block", "punch-down block", "punch down block"], note: "Dụng cụ: punchdown tool (Bài 04)" }
  ]
};

window.T568B = ["white/orange", "orange", "white/green", "blue", "white/blue", "green", "white/brown", "brown"];
