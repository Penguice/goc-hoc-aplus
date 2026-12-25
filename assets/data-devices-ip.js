// Drill decks for 220-1201 objectives 2.5 (devices), 2.6 (SOHO IP addressing), 2.7 (connection & network types), 2.8 (tools).
// Sources: CompTIA 220-1201 V15 objectives; Professor Messer "Network Devices", "IPv4 and IPv6", "Assigning IP Addresses",
// "Internet Connection Types", "Network Types", "Network Tools".
window.DEVICES_IP_DECKS = {
  "Devices": [
    { q: "Which device forwards packets between IP subnets using a routing table?", vi: "Thiết bị nào chuyển gói giữa các subnet IP dựa vào bảng định tuyến?", a: ["Router"], note: "Layer 3 — theo địa chỉ IP" },
    { q: "Which device forwards frames based on the destination MAC address?", vi: "Thiết bị nào chuyển frame dựa vào địa chỉ MAC đích?", a: ["Switch"], note: "Access point cũng chuyển theo MAC nhưng nối có dây ↔ không dây" },
    { q: "Which type of switch supports VLANs, SNMP, and port mirroring?", vi: "Loại switch nào hỗ trợ VLAN, SNMP, port mirroring?", a: ["Managed", "managed switch"], note: "Unmanaged = cắm là chạy, không cấu hình được" },
    { q: "Which device bridges a wired network to a wireless network without routing?", vi: "Thiết bị nào nối mạng có dây với mạng không dây mà không định tuyến?", a: ["Access point", "AP", "WAP", "wireless access point"], note: "Không phải router" },
    { q: "Where do permanent cable runs from desks terminate in the wiring closet?", vi: "Cáp cố định từ bàn làm việc kết thúc ở đâu trong phòng kỹ thuật?", a: ["Patch panel"], note: "Đổi cổng switch chỉ cần đổi dây patch ngắn" },
    { q: "What is a PoE device placed inline between a non-PoE switch and the device called?", vi: "Thiết bị cấp nguồn PoE đặt giữa switch thường và thiết bị gọi là gì?", a: ["Injector", "PoE injector", "midspan"], note: "Switch có PoE sẵn = endspan" },
    { q: "What is the maximum power of the original PoE standard, in watts?", vi: "Công suất tối đa của PoE gốc (W)?", a: ["15.4", "15.4 W", "15.4W"], note: "PoE 15.4 W · PoE+ 25.5 W · PoE++ 51 W hoặc 71.3 W" },
    { q: "What is the maximum power of PoE+, in watts?", vi: "Công suất tối đa của PoE+ (W)?", a: ["25.5", "25.5 W", "25.5W"], note: "PoE+ = 802.3at" },
    { q: "Which device converts a provider's fiber connection to copper at the customer premises?", vi: "Thiết bị nào chuyển cáp quang của nhà mạng sang cáp đồng tại nhà khách hàng?", a: ["ONT", "optical network terminal"], note: "Cũng là điểm phân ranh (demarc)" },
    { q: "Which standard does a cable modem use over coaxial cable?", vi: "Cable modem dùng chuẩn nào trên cáp đồng trục?", a: ["DOCSIS"], note: "Data Over Cable Service Interface Specification" },
    { q: "What unique hardware address does every NIC interface have?", vi: "Mỗi cổng NIC có địa chỉ phần cứng duy nhất nào?", a: ["MAC", "MAC address", "media access control"], note: "Reservation DHCP dựa trên địa chỉ này (Bài 02)" }
  ],
  "IP addressing": [
    { q: "How many bits are in an IPv4 address?", vi: "Địa chỉ IPv4 dài bao nhiêu bit?", a: ["32"], note: "4 octet × 8 bit" },
    { q: "How many bits are in an IPv6 address?", vi: "Địa chỉ IPv6 dài bao nhiêu bit?", a: ["128"], note: "Viết bằng hex, các nhóm 16 bit ngăn bởi dấu :" },
    { q: "Is 10.20.30.40 a private or public address?", vi: "10.20.30.40 là địa chỉ private hay public?", a: ["private"], note: "10.0.0.0 – 10.255.255.255" },
    { q: "Is 172.31.200.1 a private or public address?", vi: "172.31.200.1 là private hay public?", a: ["private"], note: "172.16.0.0 – 172.31.255.255" },
    { q: "Is 172.32.0.1 a private or public address?", vi: "172.32.0.1 là private hay public?", a: ["public"], note: "Bẫy! Dải private chỉ tới 172.31" },
    { q: "Is 192.168.100.25 a private or public address?", vi: "192.168.100.25 là private hay public?", a: ["private"], note: "192.168.0.0 – 192.168.255.255" },
    { q: "A computer shows 169.254.33.7. What type of address is this?", vi: "Máy tính có địa chỉ 169.254.33.7. Đây là loại địa chỉ gì?", a: ["APIPA", "link-local", "link local"], note: "Không liên lạc được DHCP server → kiểm tra DHCP" },
    { q: "What feature lets many private addresses reach the internet through one public address?", vi: "Tính năng nào cho nhiều địa chỉ private ra Internet qua một địa chỉ public?", a: ["NAT", "network address translation"], note: "Network Address Translation" },
    { q: "Which setting is the IP address of the local router used to reach other networks?", vi: "Thiết lập nào là IP của router dùng để ra mạng khác?", a: ["Default gateway", "gateway"], note: "Ví dụ 192.168.1.1" },
    { q: "Which setting, combined with the IP address, defines which subnet a device is on?", vi: "Thiết lập nào kết hợp với IP để xác định máy thuộc subnet nào?", a: ["Subnet mask", "mask"], note: "Ví dụ 255.255.255.0" },
    { q: "What is the default IPv6 subnet prefix length?", vi: "Độ dài prefix mặc định của subnet IPv6?", a: ["/64", "64"], note: "64 bit mạng + 64 bit host" }
  ],
  "Connections & networks": [
    { q: "Which internet connection type is affected by rain fade and needs line of sight?", vi: "Loại kết nối nào bị ảnh hưởng bởi mưa (rain fade) và cần tầm nhìn thẳng?", a: ["Satellite"], note: "Vệ tinh truyền thống ~0.5 s khứ hồi; LEO (Starlink) 25–60 ms" },
    { q: "Which internet connection type runs over telephone lines and slows down with distance from the central office?", vi: "Loại kết nối nào chạy trên dây điện thoại, chậm dần khi xa tổng đài?", a: ["DSL", "ADSL"], note: "Bất đối xứng: tải xuống nhanh hơn tải lên; ~10,000 feet" },
    { q: "Which internet connection type uses the coaxial cable TV network?", vi: "Loại kết nối nào dùng mạng cáp đồng trục truyền hình?", a: ["Cable"], note: "DOCSIS, cable modem" },
    { q: "Which internet connection type uses an outdoor antenna in rural areas with no cable or phone service?", vi: "Loại kết nối nào dùng ăng-ten ngoài trời ở vùng không có cáp hay điện thoại?", a: ["WISP", "wireless ISP", "wireless internet service provider"], note: "Wireless Internet Service Provider" },
    { q: "What is sharing a phone's cellular connection with a single laptop over USB or Bluetooth called?", vi: "Chia sẻ kết nối di động của điện thoại cho một laptop gọi là gì?", a: ["Tethering"], note: "Nhiều thiết bị cùng lúc = mobile hotspot" },
    { q: "Which network type connects devices within one building or floor?", vi: "Loại mạng nào nối thiết bị trong một tòa nhà hoặc một tầng?", a: ["LAN", "local area network"], note: "Nhanh nhất" },
    { q: "Which network type spans cities, countries, or continents?", vi: "Loại mạng nào trải qua nhiều thành phố, quốc gia, châu lục?", a: ["WAN", "wide area network"], note: "Chậm hơn LAN" },
    { q: "Which network type covers a single city, sitting between a LAN and a WAN?", vi: "Loại mạng nào phủ một thành phố, nằm giữa LAN và WAN?", a: ["MAN", "metropolitan area network"], note: "Thường dùng Metro Ethernet" },
    { q: "Which network type links a Bluetooth headset and a smartwatch to a phone?", vi: "Loại mạng nào nối tai nghe Bluetooth, đồng hồ với điện thoại?", a: ["PAN", "personal area network"], note: "Bluetooth, NFC, IR" },
    { q: "Which high-speed network provides block-level access to centralized storage?", vi: "Mạng tốc độ cao nào cho truy cập lưu trữ tập trung ở mức block?", a: ["SAN", "storage area network"], note: "Máy thấy nó như ổ đĩa cục bộ" }
  ],
  "Tools": [
    { q: "Which tool permanently attaches an RJ45 connector to a cable?", vi: "Công cụ nào bấm đầu RJ45 vào dây cáp?", a: ["Crimper", "crimping tool"], note: "" },
    { q: "Which tool removes the outer jacket from a cable?", vi: "Công cụ nào tuốt vỏ ngoài của dây cáp?", a: ["Cable stripper", "wire stripper", "stripper"], note: "" },
    { q: "Which tool seats and trims wires on a punch-down block or patch panel?", vi: "Công cụ nào nhấn và cắt dây vào punch-down block / patch panel?", a: ["Punchdown tool", "punch-down tool", "punch down tool"], note: "" },
    { q: "Which tool traces an unlabeled cable to its other end in a wiring closet?", vi: "Công cụ nào dò đầu kia của sợi cáp không dán nhãn trong phòng kỹ thuật?", a: ["Toner probe", "tone generator", "toner", "tone generator and probe"], note: "Máy phát tone ở một đầu, đầu dò cảm ứng ở đầu kia" },
    { q: "Which tool checks that each pin connects to the matching pin at the other end of a cable?", vi: "Công cụ nào kiểm tra từng chân nối đúng chân ở đầu kia?", a: ["Cable tester"], note: "Chỉ kiểm thông mạch, không kiểm chất lượng tín hiệu" },
    { q: "Which tool shows nearby wireless channels, signal strength, and interference?", vi: "Công cụ nào hiển thị kênh Wi-Fi xung quanh, cường độ tín hiệu, nhiễu?", a: ["Wi-Fi analyzer", "wifi analyzer", "wireless analyzer"], note: "" },
    { q: "Which tool connects an interface's transmit back to its receive to test the port itself?", vi: "Công cụ nào nối chân phát về chân nhận để kiểm tra chính cổng mạng?", a: ["Loopback plug", "loopback"], note: "Kiểm cổng, không phải dây" },
    { q: "Which device is inserted into a link to copy traffic for packet capture?", vi: "Thiết bị nào chèn vào đường truyền để sao chép lưu lượng phục vụ bắt gói?", a: ["Network tap", "tap"], note: "Thay thế: port mirroring (SPAN) trên switch" }
  ]
};

// Scenario cards for two pairs that are easy to confuse.
window.CONFUSABLE_CARDS = [
  { q: "A school sends all student web traffic through a device that blocks social media and caches lecture videos. What is it?", vi: "Trường cho mọi truy cập web của học sinh đi qua thiết bị chặn mạng xã hội và cache video. Đó là gì?", a: ["Proxy", "proxy server"], note: "Đứng phía NGƯỜI DÙNG, đi lấy hộ" },
  { q: "An online store spreads customer requests across 20 identical web servers. Which device does this?", vi: "Shop online chia yêu cầu của khách cho 20 web server giống nhau. Thiết bị nào?", a: ["Load balancer"], note: "Đứng phía MÁY CHỦ, chia tải" },
  { q: "Logs from 200 routers, switches, and firewalls must be stored in one central place. Which server?", vi: "Log của 200 router, switch, firewall cần lưu về một nơi. Máy chủ nào?", a: ["Syslog", "syslog server"], note: "THU THẬP log" },
  { q: "A system raises an alert after correlating failed logins on many servers into one attack. What is it?", vi: "Hệ thống phát cảnh báo sau khi đối chiếu đăng nhập sai trên nhiều server thành một cuộc tấn công. Đó là gì?", a: ["SIEM"], note: "PHÂN TÍCH, tương quan log" }
];
