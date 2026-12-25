// Canonical port list for 220-1201 objective 2.1 (source: CompTIA 220-1201 V15 objectives + Professor Messer "Common Ports").
// Shared by every lesson/drill that practises ports, so interleaved reviews stay consistent.
window.PORTS = [
  { port: "20, 21", proto: "FTP",    full: "File Transfer Protocol",              t: "TCP",     vi: "truyền file (20 = dữ liệu, 21 = điều khiển), không mã hoá" },
  { port: "22",     proto: "SSH",    full: "Secure Shell",                        t: "TCP",     vi: "dòng lệnh từ xa CÓ mã hoá" },
  { port: "23",     proto: "Telnet", full: "Telnet",                              t: "TCP",     vi: "dòng lệnh từ xa KHÔNG mã hoá — thường bị chặn" },
  { port: "25",     proto: "SMTP",   full: "Simple Mail Transfer Protocol",       t: "TCP",     vi: "GỬI mail (client → server, server → server)" },
  { port: "53",     proto: "DNS",    full: "Domain Name System",                  t: "UDP/TCP", vi: "đổi tên miền → địa chỉ IP (chủ yếu UDP)" },
  { port: "67, 68", proto: "DHCP",   full: "Dynamic Host Configuration Protocol", t: "UDP",     vi: "tự cấp IP (67 = server, 68 = client)" },
  { port: "80",     proto: "HTTP",   full: "Hypertext Transfer Protocol",         t: "TCP",     vi: "web không mã hoá" },
  { port: "110",    proto: "POP3",   full: "Post Office Protocol 3",              t: "TCP",     vi: "NHẬN mail, tải về một chiều" },
  { port: "137-139",proto: "NetBIOS",full: "NetBIOS / NetBIOS over TCP/IP (NetBT)", t: "UDP/TCP", vi: "Windows đời cũ: 137 tên (UDP), 138 datagram (UDP), 139 phiên (TCP)" },
  { port: "143",    proto: "IMAP",   full: "Internet Message Access Protocol",    t: "TCP",     vi: "NHẬN mail, đồng bộ thư mục trên nhiều thiết bị" },
  { port: "389",    proto: "LDAP",   full: "Lightweight Directory Access Protocol", t: "TCP",   vi: "truy vấn thư mục (Active Directory)" },
  { port: "443",    proto: "HTTPS",  full: "Hypertext Transfer Protocol Secure",  t: "TCP",     vi: "web CÓ mã hoá" },
  { port: "445",    proto: "SMB",    full: "Server Message Block / CIFS",         t: "TCP",     vi: "chia sẻ file & máy in Windows hiện đại" },
  { port: "3389",   proto: "RDP",    full: "Remote Desktop Protocol",             t: "TCP",     vi: "điều khiển màn hình Windows từ xa" }
];

// Drill decks built from PORTS (for drill.js). Prompts are English (exam language) with a Vietnamese subtitle.
window.PORT_DECKS = {
  "Protocol → Port": PORTS.map((p) => ({
    q: "Which port does " + p.proto + " use?",
    vi: p.proto + " dùng cổng nào?",
    a: [p.port, p.port.replace(", ", "/"), p.port.replace(", ", "-")],
    note: p.vi
  })),
  "Port → Protocol": PORTS.map((p) => ({
    q: "Which protocol uses port " + p.port + "?",
    vi: "Cổng " + p.port + " là giao thức gì?",
    a: p.proto === "SMB" ? ["SMB", "CIFS", "SMB/CIFS"] : p.proto === "NetBIOS" ? ["NetBIOS", "NetBT"] : [p.proto],
    note: p.full
  })),
  "TCP or UDP?": PORTS.map((p) => ({
    q: "Does " + p.proto + " (" + p.port + ") use TCP or UDP?",
    vi: p.proto + " (" + p.port + ") chạy trên TCP hay UDP?",
    a: [p.t, p.t.split("/").reverse().join("/"), ...(p.t.includes("/") ? ["both", "cả hai"] : [])],
    note: p.vi
  }))
};
