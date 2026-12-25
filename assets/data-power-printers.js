// Drill decks for 220-1201 objectives 3.6 (power supply), 3.7 (multifunction devices/printers), 3.8 (printer maintenance).
// Sources: CompTIA 220-1201 V15 objectives; Professor Messer "Computer Power", "Multifunction Devices",
// "Laser/Inkjet/Thermal/Impact Printer (Maintenance)". V15 no longer lists the laser imaging process — only maintenance.
window.POWER_PRINTER_DECKS = {
  "Power supply": [
    { q: "What range of AC input voltage is used in the US and Canada?", vi: "Điện lưới ở Mỹ và Canada là bao nhiêu VAC?", a: ["110-120", "110–120", "110 to 120", "120"], note: "Châu Âu: 220–240 VAC" },
    { q: "Which DC output rail powers video cards and hard drives?", vi: "Mức điện DC nào cấp cho card đồ hoạ và ổ cứng?", a: ["12", "+12", "12 V", "+12 V", "12V"], note: "+3.3 V: M.2, RAM · +5 V: linh kiện đời cũ" },
    { q: "Which DC output rail powers M.2 slots and RAM on newer motherboards?", vi: "Mức DC nào cấp cho khe M.2 và RAM trên bo mạch mới?", a: ["3.3", "+3.3", "3.3 V", "+3.3 V", "3.3V"], note: "" },
    { q: "A 24-pin power cable can power an older board with how many pins, by leaving four unconnected?", vi: "Dây 24 chân cắm được bo mạch đời cũ bao nhiêu chân (bỏ trống 4 chân)?", a: ["20", "20-pin"], note: "20+4 pin" },
    { q: "Which type of power supply lets you attach only the cables you need?", vi: "Loại bộ nguồn nào chỉ cần cắm những dây mình dùng?", a: ["modular", "fully modular", "modular power supply"], note: "Fixed: dây gắn liền · hybrid: một phần tháo được" },
    { q: "Servers often have two hot-swappable power supplies that each can carry the full load. What is this called?", vi: "Máy chủ có hai bộ nguồn thay nóng, mỗi bộ gánh được toàn tải. Gọi là gì?", a: ["redundant", "redundant power supply", "redundant PSU"], note: "Bình thường mỗi bộ chạy ~50%" },
    { q: "Watts equal volts multiplied by what?", vi: "Watt bằng volt nhân với gì?", a: ["amps", "amperes", "current", "A"], note: "120 V × 0.5 A = 60 W" },
    { q: "Which 80 Plus tier is the most efficient?", vi: "Hạng 80 Plus nào hiệu suất cao nhất?", a: ["Titanium"], note: "80 Plus < Bronze < Silver < Gold < Platinum < Titanium" }
  ],
  "Printers & MFDs": [
    { q: "Which printer language was created by Hewlett-Packard?", vi: "Ngôn ngữ máy in nào do Hewlett-Packard tạo ra?", a: ["PCL", "printer control language"], note: "PostScript do Adobe tạo ra — dùng driver khớp ngôn ngữ máy in" },
    { q: "Which page description language was originally created by Adobe?", vi: "Ngôn ngữ mô tả trang nào ban đầu do Adobe tạo ra?", a: ["PostScript", "post script"], note: "" },
    { q: "Which Wi-Fi mode connects a printer to the whole network through an access point?", vi: "Chế độ Wi-Fi nào nối máy in vào cả mạng qua access point?", a: ["infrastructure", "infrastructure mode"], note: "Ad hoc: nối thẳng một máy với máy in" },
    { q: "Sharing a printer from one PC stops working when that PC is off. What avoids this?", vi: "Chia sẻ máy in từ một PC sẽ hỏng khi PC đó tắt. Dùng gì để tránh?", a: ["print server", "a print server", "printer server"], note: "Thường tích hợp sẵn trong máy in" },
    { q: "Which setting prints on both sides of the paper?", vi: "Thiết lập nào in hai mặt giấy?", a: ["duplex", "duplexing"], note: "Không phải máy nào cũng hỗ trợ" },
    { q: "Which security feature holds a print job until the user taps an ID badge at the printer?", vi: "Tính năng nào giữ lệnh in cho tới khi người dùng quẹt thẻ tại máy in?", a: ["badging", "badge"], note: "Secured print: nhập PIN tại máy in" },
    { q: "Which scan destination is best for sending large scans to a Windows network share?", vi: "Đích quét nào hợp gửi file quét lớn vào thư mục chia sẻ Windows?", a: ["SMB", "scan to folder", "scan to SMB"], note: "Email: file nhỏ · cloud: Google Drive, Dropbox" },
    { q: "Which scanner part lets you load many pages and scan them in one job?", vi: "Bộ phận nào của máy quét cho nạp nhiều trang và quét một lượt?", a: ["ADF", "automatic document feeder"], note: "Flatbed: đặt từng trang lên kính" }
  ],
  "Maintenance": [
    { q: "Which laser printer kit replaces worn feed rollers and the fuser after a set page count?", vi: "Bộ nào của máy in laser thay con lăn mòn và fuser sau số trang nhất định?", a: ["maintenance kit", "maintenance"], note: "Lắp xong phải reset bộ đếm trang" },
    { q: "Which laser printer part must cool before you touch it?", vi: "Bộ phận nào của máy in laser phải để nguội mới chạm vào?", a: ["fuser", "fuser unit", "the fuser"], note: "Fuser rất nóng khi chạy" },
    { q: "Should compressed air be used inside a laser printer? (yes / no)", vi: "Có nên dùng khí nén thổi bên trong máy in laser không?", a: ["no"], note: "Làm toner bay khắp nơi — dùng máy hút chuyên cho toner" },
    { q: "Toner spilled on your skin should be washed off with what temperature water?", vi: "Toner dính da nên rửa bằng nước nhiệt độ nào?", a: ["cold", "cold water"], note: "Nước nóng làm toner chảy ra" },
    { q: "Color streaks across inkjet output usually mean which part needs cleaning?", vi: "Vệt màu chạy ngang bản in phun thường do bộ phận nào cần làm sạch?", a: ["printhead", "print head", "printheads"], note: "Nhiều máy tự làm sạch ~24 giờ một lần" },
    { q: "After installing new inkjet cartridges, which process lines up the colors?", vi: "Sau khi thay hộp mực in phun, quá trình nào căn thẳng hàng các màu?", a: ["calibration", "alignment", "calibrate"], note: "In trang thử có ô màu và vạch căn" },
    { q: "Which liquid is used to clean a thermal printer's heating element?", vi: "Dung dịch nào dùng để lau bộ phận nhiệt của máy in nhiệt?", a: ["isopropyl alcohol", "IPA", "isopropyl"], note: "Lau nhẹ tay; không dùng máy hút bụi thường (tĩnh điện)" },
    { q: "Which kind of printer requires special heat-sensitive paper?", vi: "Loại máy in nào cần giấy cảm nhiệt đặc biệt?", a: ["thermal", "thermal printer"], note: "Hoá đơn, nhãn vận chuyển" },
    { q: "Which printer type can print carbon-style copies on multipart forms?", vi: "Loại máy in nào in được nhiều liên (multipart) như giấy than?", a: ["impact", "dot-matrix", "dot matrix", "impact printer"], note: "Kim đập qua ruy băng mực" },
    { q: "Faded output on a dot-matrix printer usually means which part should be replaced?", vi: "Bản in kim bị mờ thường cần thay bộ phận nào?", a: ["ribbon", "the ribbon", "ink ribbon"], note: "Đầu in kim nóng — để nguội trước khi thay" }
  ]
};
window.TONER_STEPS = ["Power off the printer", "Open the cover", "Remove the old cartridge", "Remove packing from the new one", "Install the new cartridge", "Close and power on"];
