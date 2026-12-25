// Drill decks for 220-1201 objectives 2.2 (wireless technologies) and 2.3 (services provided by networked hosts).
// Sources: CompTIA 220-1201 V15 objectives; Professor Messer "Wireless Network Technologies", "Network Services".
window.WIRELESS_SERVICES_DECKS = {
  "Wireless": [
    { q: "Which Wi-Fi frequency band has only three non-overlapping 20 MHz channels?", vi: "Băng tần nào chỉ có 3 kênh 20 MHz không chồng lấn?", a: ["2.4 GHz", "2.4", "2.4GHz"], note: "Dễ nhiễu ở nơi đông đúc" },
    { q: "Which Wi-Fi frequency band offers the most spectrum and channel options?", vi: "Băng tần nào có nhiều phổ tần và lựa chọn kênh nhất?", a: ["6 GHz", "6", "6GHz"], note: "2.4 < 5 < 6 GHz về lượng phổ tần" },
    { q: "What is the widest common Wi-Fi channel width, in MHz?", vi: "Độ rộng kênh Wi-Fi lớn nhất thường gặp là bao nhiêu MHz?", a: ["160", "160 MHz"], note: "20 · 40 · 80 · 160 MHz — kênh rộng hơn = nhanh hơn, ít kênh hơn" },
    { q: "Which IEEE 802.11 standard is marketed as Wi-Fi 5?", vi: "Chuẩn 802.11 nào là Wi-Fi 5?", a: ["802.11ac", "ac"], note: "Wi-Fi 5 = 802.11ac" },
    { q: "Which IEEE 802.11 standard is marketed as Wi-Fi 6?", vi: "Chuẩn 802.11 nào là Wi-Fi 6?", a: ["802.11ax", "ax"], note: "Wi-Fi 6 = 802.11ax; Wi-Fi 6E = ax mở rộng sang 6 GHz" },
    { q: "Which IEEE 802.11 standard is marketed as Wi-Fi 7?", vi: "Chuẩn 802.11 nào là Wi-Fi 7?", a: ["802.11be", "be"], note: "Wi-Fi 7 = 802.11be" },
    { q: "Which Wi-Fi generation extends Wi-Fi 6 into the 6 GHz band?", vi: "Thế hệ Wi-Fi nào mở rộng Wi-Fi 6 sang băng 6 GHz?", a: ["Wi-Fi 6E", "6E", "WiFi 6E"], note: "E = Extended" },
    { q: "What are unlicensed frequencies such as 2.4 GHz called?", vi: "Các tần số không cần giấy phép như 2.4 GHz gọi là gì?", a: ["ISM", "industrial scientific and medical", "industrial scientific medical"], note: "Industrial, Scientific, and Medical" },
    { q: "Which frequency band does Bluetooth use?", vi: "Bluetooth dùng băng tần nào?", a: ["2.4 GHz", "2.4", "2.4GHz"], note: "Cùng băng ISM 2.4 GHz với Wi-Fi" },
    { q: "What is the typical maximum range of consumer Bluetooth devices, in meters?", vi: "Tầm xa tối đa thông thường của Bluetooth dân dụng (mét)?", a: ["10", "10 m", "10 meters", "10m"], note: "≈ 10 m — mạng cá nhân (PAN)" },
    { q: "Which technology uses passive tags with no battery that are powered by the scanner's radio energy?", vi: "Công nghệ nào dùng thẻ thụ động không pin, được cấp năng lượng bởi sóng của máy quét?", a: ["RFID"], note: "Thẻ ra vào, thẻ hàng hoá, chip thú cưng — thường một chiều" },
    { q: "Which technology builds on RFID with two-way communication and is used for mobile payments?", vi: "Công nghệ nào phát triển từ RFID, giao tiếp hai chiều, dùng thanh toán bằng điện thoại?", a: ["NFC", "near field communication"], note: "Near-Field Communication" }
  ],
  "Services": [
    { q: "Which server consolidates log files from routers, switches, servers, and firewalls?", vi: "Máy chủ nào gom file log từ router, switch, server, firewall về một chỗ?", a: ["Syslog", "syslog server"], note: "Cần nhiều dung lượng vì log lưu lâu" },
    { q: "Which system centrally correlates security logs collected from many devices?", vi: "Hệ thống nào phân tích, tương quan log bảo mật tập trung?", a: ["SIEM"], note: "Security Information and Event Manager" },
    { q: "What does AAA stand for?", vi: "AAA viết tắt của gì?", a: ["Authentication, Authorization, and Accounting", "Authentication Authorization Accounting"], note: "Xác thực (là ai) · Phân quyền (được làm gì) · Ghi nhận (đã làm gì)" },
    { q: "Which part of AAA records what a user did and for how long?", vi: "Thành phần nào của AAA ghi lại người dùng đã làm gì?", a: ["Accounting"], note: "Authentication = là ai · Authorization = được làm gì · Accounting = đã làm gì" },
    { q: "Which server keeps clocks on network devices synchronized?", vi: "Máy chủ nào đồng bộ đồng hồ cho các thiết bị?", a: ["NTP", "NTP server", "network time protocol"], note: "Giờ chuẩn cần cho đối chiếu log và mã hoá" },
    { q: "Which language is used to access data on relational database servers?", vi: "Ngôn ngữ nào dùng để truy cập máy chủ cơ sở dữ liệu quan hệ?", a: ["SQL", "structured query language"], note: "Ví dụ: Microsoft SQL Server, MySQL" },
    { q: "Which appliance distributes incoming requests across multiple web servers?", vi: "Thiết bị nào chia yêu cầu đến cho nhiều web server?", a: ["Load balancer", "load balancing"], note: "Server hỏng tự bị loại khỏi vòng" },
    { q: "Which appliance makes requests on behalf of clients and can cache and filter content?", vi: "Thiết bị nào thay mặt client gửi yêu cầu, có thể cache và lọc nội dung?", a: ["Proxy", "proxy server"], note: "Bảo mật, kiểm soát truy cập, cache" },
    { q: "Which all-in-one edge appliance combines firewall, IPS, URL filtering, malware scanning, and VPN?", vi: "Thiết bị tất-cả-trong-một nào gộp firewall, IPS, lọc URL, quét malware, VPN?", a: ["UTM", "unified threat management", "next-generation firewall", "NGFW"], note: "Unified Threat Management" },
    { q: "Which appliance evaluates incoming email and filters out unwanted messages?", vi: "Thiết bị nào lọc thư rác trước khi tới người dùng?", a: ["Spam gateway", "spam filter"], note: "Không chính xác 100%" },
    { q: "Which type of system is used to remotely monitor and control industrial equipment?", vi: "Loại hệ thống nào giám sát và điều khiển thiết bị công nghiệp từ xa?", a: ["SCADA", "ICS"], note: "Supervisory Control and Data Acquisition — mạng phải tách biệt" },
    { q: "Smart thermostats, doorbells, and speakers belong to which category of devices?", vi: "Bộ điều nhiệt, chuông cửa, loa thông minh thuộc nhóm thiết bị nào?", a: ["IoT", "internet of things"], note: "Thường bảo mật yếu → đặt trên mạng riêng" }
  ]
};
