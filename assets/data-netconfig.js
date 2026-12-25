// Drill decks for 220-1201 objective 2.4 (DNS, DHCP, VLAN, VPN).
// Sources: CompTIA 220-1201 V15 objectives (2.4); Professor Messer "DNS Configuration", "DHCP", "VLANs and VPNs".
// Prompts are English (exam language) with a Vietnamese subtitle — see NOTES.md.
window.NETCONFIG_DECKS = {
  "DNS": [
    { q: "Which DNS record maps a hostname to an IPv4 address?", vi: "Bản ghi nào trỏ tên máy tới địa chỉ IPv4?", a: ["A", "A record"], note: "A = Address (IPv4)" },
    { q: "Which DNS record maps a hostname to an IPv6 address?", vi: "Bản ghi nào trỏ tên máy tới địa chỉ IPv6?", a: ["AAAA", "quad A", "AAAA record"], note: "IPv6 dài gấp 4 lần IPv4 → 4 chữ A" },
    { q: "Which DNS record creates an alias that points to another hostname?", vi: "Bản ghi nào tạo bí danh trỏ sang một tên khác?", a: ["CNAME", "CNAME record"], note: "Canonical Name — trỏ TÊN → TÊN, không trỏ tới IP" },
    { q: "Which DNS record identifies the mail server for a domain?", vi: "Bản ghi nào chỉ ra máy chủ mail của tên miền?", a: ["MX", "MX record"], note: "Mail eXchanger" },
    { q: "Which DNS record type stores SPF, DKIM, and DMARC information?", vi: "SPF, DKIM, DMARC được lưu trong loại bản ghi nào?", a: ["TXT", "TXT record", "text"], note: "TXT cũng dùng để xác minh quyền sở hữu tên miền" },
    { q: "Which email authentication method lists the servers allowed to send mail for a domain?", vi: "Cơ chế nào liệt kê các máy chủ được phép gửi mail thay tên miền?", a: ["SPF"], note: "Sender Policy Framework — kiểm tra MÁY CHỦ gửi" },
    { q: "Which email authentication method uses a public key in DNS to verify a message signature?", vi: "Cơ chế nào dùng public key trong DNS để kiểm tra chữ ký thư?", a: ["DKIM"], note: "DomainKeys Identified Mail — kiểm tra CHỮ KÝ thư" },
    { q: "Which email authentication method tells receivers how to handle failed messages and where to send reports?", vi: "Cơ chế nào quy định xử lý thư không đạt kiểm tra và gửi báo cáo?", a: ["DMARC"], note: "DMARC = CHÍNH SÁCH (accept / quarantine / reject) + báo cáo" },
    { q: "Which DNS setting controls how long a record is cached before it is requested again?", vi: "Thiết lập nào quy định bản ghi được cache trong bao lâu?", a: ["TTL", "time to live"], note: "Time To Live" },
    { q: "Which Windows command queries a DNS server for a record?", vi: "Lệnh Windows nào dùng để truy vấn DNS?", a: ["nslookup"], note: "Linux/macOS: dig" }
  ],
  "DHCP": [
    { q: "What is the FIRST step of the DHCP process?", vi: "Bước 1 của DHCP là gì?", a: ["Discover", "DHCP Discover"], note: "Client chưa có IP → broadcast từ 0.0.0.0" },
    { q: "What is the SECOND step of the DHCP process?", vi: "Bước 2 của DHCP là gì?", a: ["Offer", "DHCP Offer"], note: "Server đề nghị một địa chỉ" },
    { q: "What is the THIRD step of the DHCP process?", vi: "Bước 3 của DHCP là gì?", a: ["Request", "DHCP Request"], note: "Client chọn một offer và xin nhận" },
    { q: "What is the FOURTH step of the DHCP process?", vi: "Bước 4 của DHCP là gì?", a: ["Acknowledge", "Acknowledgment", "ACK", "DHCP Acknowledge"], note: "Server xác nhận → địa chỉ được khoá theo thời hạn lease" },
    { q: "Which DHCP setting ties a device's MAC address to a fixed IP address?", vi: "Thiết lập DHCP nào gắn địa chỉ MAC với một IP cố định?", a: ["Reservation", "Reservations", "IP reservation"], note: "Còn gọi là static DHCP" },
    { q: "Which DHCP setting removes addresses from the pool so they are never assigned?", vi: "Thiết lập nào loại địa chỉ khỏi pool để không bao giờ được cấp?", a: ["Exclusion", "Exclusions"], note: "Dùng cho thiết bị đặt IP tĩnh: router, switch" },
    { q: "What is the period during which a client may use its assigned IP address called?", vi: "Khoảng thời gian client được dùng IP đã cấp gọi là gì?", a: ["Lease", "Lease time", "Lease duration"], note: "Thời hạn lease đặt trong scope" },
    { q: "What is the DHCP configuration that holds the address range, subnet mask, gateway, and DNS servers called?", vi: "Cấu hình chứa dải địa chỉ, subnet mask, gateway, DNS gọi là gì?", a: ["Scope", "DHCP scope"], note: "Scope chứa pool + các option" },
    { q: "Which UDP port does a DHCP server listen on?", vi: "DHCP server lắng nghe ở cổng UDP nào?", a: ["67"], note: "Server 67 · Client 68 (nhớ từ Bài 01)" },
    { q: "Which UDP port does a DHCP client use?", vi: "DHCP client dùng cổng UDP nào?", a: ["68"], note: "Server 67 · Client 68" }
  ],
  "VLAN · VPN": [
    { q: "Which technology divides one physical switch into separate broadcast domains?", vi: "Công nghệ nào chia một switch vật lý thành nhiều broadcast domain?", a: ["VLAN", "virtual LAN"], note: "Mỗi VLAN là một broadcast domain riêng" },
    { q: "Which device is required for devices on two different VLANs to communicate?", vi: "Cần thiết bị gì để hai VLAN nói chuyện được với nhau?", a: ["Router", "a router", "layer 3 switch"], note: "Router ngoài hoặc tính năng định tuyến trong switch" },
    { q: "Which technology encrypts traffic between a remote user and the corporate network?", vi: "Công nghệ nào mã hoá lưu lượng giữa người dùng từ xa và mạng công ty?", a: ["VPN", "virtual private network"], note: "Client-to-site VPN" },
    { q: "Which device encrypts and decrypts VPN traffic at the edge of the corporate network?", vi: "Thiết bị nào mã hoá/giải mã lưu lượng VPN ở biên mạng công ty?", a: ["VPN concentrator", "concentrator"], note: "Thường tích hợp trong firewall" },
    { q: "Which type of VPN permanently connects a branch office network to headquarters through firewalls?", vi: "Loại VPN nào nối cố định mạng chi nhánh với trụ sở qua firewall?", a: ["site-to-site", "site to site", "site-to-site VPN"], note: "Khác client-to-site: một người dùng" }
  ]
};
