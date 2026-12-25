// Drill decks for 220-1201 objective 3.5 (motherboards, CPUs, add-on cards, BIOS/UEFI, cooling).
// Sources: CompTIA 220-1201 V15 objectives; Professor Messer 3.5 videos (Motherboard Form Factors, Expansion Slots,
// Connections, Compatibility, The BIOS, BIOS Settings, HSM and TPM, CPU Features, Expansion Cards, Cooling).
window.MOTHERBOARD_DECKS = {
  "Board & slots": [
    { q: "Which motherboard form factor is the largest of ATX, microATX, and mini-ITX?", vi: "Kích cỡ bo mạch nào lớn nhất trong ATX, microATX, mini-ITX?", a: ["ATX"], note: "Nhiều khe nhất; dùng cho máy cần mở rộng" },
    { q: "Which motherboard form factor is smallest and suits a media PC beside a TV?", vi: "Bo mạch cỡ nào nhỏ nhất, hợp máy giải trí đặt cạnh TV?", a: ["mini-ITX", "ITX", "mini ITX"], note: "Vẫn bắt vít được vào thùng ATX" },
    { q: "Which expansion bus uses serial lanes, written x1, x4, x8, x16?", vi: "Bus mở rộng nào dùng các lane nối tiếp, viết x1, x4, x8, x16?", a: ["PCIe", "PCI Express"], note: "Nhiều lane hơn → khe dài hơn, băng thông lớn hơn" },
    { q: "Which older expansion bus is parallel and comes in 32-bit and 64-bit widths?", vi: "Bus mở rộng đời cũ nào truyền song song, có loại 32-bit và 64-bit?", a: ["PCI"], note: "Ra đời 1994" },
    { q: "How many pins does the modern ATX main power connector have?", vi: "Đầu nguồn chính ATX hiện đại có bao nhiêu chân?", a: ["24", "24-pin"], note: "Đời cũ 20 chân · cấp 3.3 V, 5 V, 12 V" },
    { q: "How many watts does an 8-pin PCIe power connector supply?", vi: "Đầu nguồn PCIe 8 chân cấp bao nhiêu W?", a: ["150", "150 W", "150W"], note: "6 chân = 75 W" },
    { q: "Which motherboard pins connect the case power button, reset button, and drive LED?", vi: "Chân cắm nào trên bo mạch nối nút nguồn, nút reset, đèn ổ cứng của thùng máy?", a: ["front panel header", "front panel", "front-panel header"], note: "Header = hàng chân nhô lên, có in nhãn" },
    { q: "Which internal SATA connector shape carries data only, not power?", vi: "Đầu SATA dữ liệu bên trong có hình gì (chỉ mang dữ liệu)?", a: ["L-shaped", "L shape", "L"], note: "Nguồn SATA là đầu riêng" }
  ],
  "CPU & cards": [
    { q: "Can an AMD CPU be installed in an Intel socket? (yes / no)", vi: "CPU AMD có cắm được vào socket Intel không?", a: ["no"], note: "Socket phải đúng hãng (và đúng loại)" },
    { q: "Which type of motherboard holds more than one physical CPU, usually in servers?", vi: "Loại bo mạch nào gắn được nhiều CPU vật lý, thường trong máy chủ?", a: ["multisocket", "multi-socket", "multiple socket"], note: "Thường kèm nhiều khe RAM" },
    { q: "About how much memory can a 32-bit (x86) processor address, in GB?", vi: "CPU 32-bit (x86) quản lý được khoảng bao nhiêu GB bộ nhớ?", a: ["4", "4 GB", "4GB"], note: "2³² byte ≈ 4 GB · x64 lớn hơn rất nhiều" },
    { q: "Can a 32-bit operating system run 64-bit applications? (yes / no)", vi: "Hệ điều hành 32-bit có chạy được ứng dụng 64-bit không?", a: ["no"], note: "Ngược lại thường được: OS 64-bit chạy app 32-bit" },
    { q: "Which power-efficient CPU architecture is used in about 99% of mobile phones?", vi: "Kiến trúc CPU tiết kiệm điện nào có trong khoảng 99% điện thoại?", a: ["ARM"], note: "Ngày càng có trên laptop, máy bàn" },
    { q: "Which expansion card brings video from a camera or another computer INTO the PC?", vi: "Card mở rộng nào đưa hình từ camera hoặc máy khác VÀO máy tính?", a: ["capture card", "video capture card"], note: "Băng thông lớn, cắm PCIe" },
    { q: "A GPU on its own expansion card with its own memory is called what kind of graphics?", vi: "GPU nằm trên card riêng, có bộ nhớ riêng gọi là đồ hoạ loại gì?", a: ["discrete", "dedicated"], note: "Khác: integrated — đồ hoạ tích hợp trong CPU" },
    { q: "Which card adds Ethernet ports, for example four ports in one slot for a server?", vi: "Card nào thêm cổng Ethernet, ví dụ 4 cổng trên một khe cho máy chủ?", a: ["NIC", "network interface card", "network card"], note: "Cài card → khởi động lại → cài driver" }
  ],
  "BIOS · UEFI · cooling": [
    { q: "Which test does the BIOS run on the CPU, memory, and keyboard right after power-on?", vi: "BIOS chạy bài kiểm tra nào ngay sau khi bật máy?", a: ["POST", "power-on self-test", "power on self test"], note: "Lỗi hiện thông báo trên màn hình" },
    { q: "Which UEFI feature checks digital signatures of the bootloader and OS to block malware at startup?", vi: "Tính năng UEFI nào kiểm chữ ký số của bootloader và OS để chặn malware lúc khởi động?", a: ["Secure Boot"], note: "Chỉ có trên UEFI, không có trên BIOS cũ" },
    { q: "Which BIOS password must be entered before the system will boot?", vi: "Mật khẩu BIOS nào phải nhập trước khi máy khởi động?", a: ["boot password", "user password", "power-on password"], note: "Supervisor (BIOS) password: để vào sửa BIOS" },
    { q: "Which BIOS password protects the setup screen from changes?", vi: "Mật khẩu nào bảo vệ màn hình cài đặt BIOS khỏi bị sửa?", a: ["supervisor password", "BIOS password", "administrator password"], note: "Có thể khoá cài đặt USB" },
    { q: "Which chip on the motherboard stores encryption keys for full-disk encryption such as BitLocker?", vi: "Chip nào trên bo mạch lưu khoá mã hoá cho mã hoá toàn ổ (BitLocker)?", a: ["TPM", "trusted platform module"], note: "Một máy · HSM: quản lý khoá cho nhiều hệ thống" },
    { q: "Which device centrally manages and backs up encryption keys for many servers in a data center?", vi: "Thiết bị nào quản lý, sao lưu khoá mã hoá tập trung cho nhiều server?", a: ["HSM", "hardware security module"], note: "Hardware Security Module" },
    { q: "Hardware virtualization on an AMD system is enabled in BIOS under what name?", vi: "Ảo hoá phần cứng trên máy AMD bật trong BIOS dưới tên gì?", a: ["AMD-V", "AMD Virtualization", "SVM"], note: "Intel: Intel VT" },
    { q: "How much thermal paste should be applied between a CPU and its heat sink?", vi: "Nên bôi bao nhiêu keo tản nhiệt giữa CPU và heat sink?", a: ["pea-sized", "pea sized", "a pea", "pea"], note: "Khoảng hạt đậu; ép heat sink là keo tự dàn đều" },
    { q: "Which thermal interface is less messy than paste but must be replaced when the heat sink is reinstalled?", vi: "Vật liệu dẫn nhiệt nào sạch hơn keo nhưng phải thay khi lắp lại heat sink?", a: ["thermal pad", "thermal pads", "pad"], note: "Kém hiệu quả hơn keo một chút" },
    { q: "Which cooling method has no fan and suits quiet set-top boxes?", vi: "Cách làm mát nào không dùng quạt, hợp đầu thu yên tĩnh?", a: ["passive", "passive cooling"], note: "Thường đi kèm heat sink" }
  ]
};
window.CPU_STACK = ["CPU", "Thermal paste / pad", "Heat sink", "Fan"];
