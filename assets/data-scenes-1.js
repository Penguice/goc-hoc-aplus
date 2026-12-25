// Scenes for the Core 1 lessons (format: see scene.js).
window.SCENES = Object.assign(window.SCENES || {}, {
  ports: {
    title: "Một địa chỉ IP, nhiều cánh cửa",
    nodes: {
      pc: ["pc", 0, 3, "Máy của bạn", "192.168.1.10", "Client: bên mở kết nối trước."],
      fw: ["firewall", 2, 3, "Tường lửa", "chặn cổng 23", "Cho qua hoặc chặn dựa vào số cổng."],
      web: ["block", 4, 0, "HTTPS", "TCP 443", "Trang web có mã hoá.", { glyph: "443", c: "green" }],
      dns: ["block", 4, 3, "DNS", "UDP 53", "Đổi tên miền thành địa chỉ IP.", { glyph: "53", c: "blue" }],
      ssh: ["block", 6, 1.5, "SSH", "TCP 22", "Dòng lệnh từ xa, có mã hoá.", { glyph: "22", c: "green" }],
      tel: ["block", 4, 6, "Telnet", "TCP 23", "Dòng lệnh từ xa, không mã hoá: ai nghe lén cũng đọc được.", { glyph: "23", c: "red" }],
      rdp: ["block", 6, 4.6, "RDP", "TCP 3389", "Màn hình Windows từ xa.", { glyph: "3389", c: "yellow" }]
    },
    links: ["pc-fw", "fw-web", "fw-dns", "fw-ssh", "fw-tel", "fw-rdp"],
    hud: [["to", "Đang gõ cửa", "—"], ["how", "Kiểu gửi", "—"]],
    steps: [
      { t: "Năm cửa, một máy chủ", h: "Năm khối bên phải nằm trên <strong>cùng một máy chủ</strong>. Địa chỉ IP dẫn bạn tới toà nhà, còn <strong>số cổng</strong> cho biết gõ cửa phòng nào." },
      { t: "TCP bắt tay 3 bước", f: "pc fw web", s: { web: "on" }, m: [["pc>fw>web", "SYN"], ["web>fw>pc", "SYN-ACK"], ["pc>fw>web", "ACK", "ok"]], e: { web: "ok" }, d: { to: "443", how: "TCP, có bắt tay" }, h: "TCP hỏi trước rồi mới gửi: “Nghe không?” → “Nghe, bạn nghe tôi không?” → “Nghe”. Mất gói nào thì gửi lại gói đó." },
      { t: "UDP gửi luôn", f: "pc fw dns", s: { web: "-", dns: "on" }, m: [["pc>fw>dns", "example.com?"], ["dns>fw>pc", "203.0.113.20", "ok"]], e: { dns: "ok" }, d: { to: "53", how: "UDP, không bắt tay" }, h: "UDP không bắt tay. Nhanh hơn, nhưng mất gói thì thôi. Hợp với câu hỏi ngắn như DNS, hoặc gọi thoại, xem trực tiếp." },
      { t: "Chọn cửa an toàn", s: { dns: "-" }, q: ["You need an encrypted command line on this server. Which port do you use?", "Bạn cần gõ lệnh từ xa, có mã hoá. Dùng cửa nào?"], a: "ssh", m: [["pc>fw>ssh", "lệnh đã mã hoá", "ok"]], e: { ssh: "ok" }, d: { to: "22", how: "TCP, mã hoá" }, h: "<strong>SSH, cổng 22</strong>. Telnet (23) cũng là dòng lệnh nhưng gửi cả mật khẩu dưới dạng chữ thường." },
      { t: "Cửa bị tường lửa chặn", f: "pc fw tel", s: { ssh: "-" }, m: [["pc>fw", "gõ cổng 23", "drop"]], e: { tel: "off" }, d: { to: "23", how: "bị chặn" }, h: "Tường lửa đóng cổng 23, nên gói tin không tới được máy chủ. Vì thế khi “ping được mà ứng dụng không vào được”, hãy nghĩ tới <strong>cổng bị chặn</strong>." },
      { t: "Đoán nốt cửa này", q: ["A user must see the full Windows desktop of this server. Which port must be open?", "Người dùng cần thấy cả màn hình Windows của máy chủ. Phải mở cổng nào?"], a: "rdp", m: [["pc>fw>rdp", "màn hình, chuột", "ok"]], e: { rdp: "ok" }, d: { to: "3389", how: "TCP" }, h: "<strong>RDP, cổng 3389</strong>. SSH chỉ cho dòng lệnh, còn RDP cho cả màn hình." }
    ]
  },

  dhcp: {
    title: "Vừa cắm dây mạng, máy lấy IP ở đâu ra?",
    nodes: {
      pc: ["pc", 0, 3, "Máy mới", "0.0.0.0", "Client: chưa có IP nên chưa biết hỏi ai, phải gọi cả mạng."],
      sw: ["switch", 2, 3, "Switch", "", "Chuyển broadcast tới mọi máy trong mạng."],
      srv: ["server", 4, .4, "DHCP server", "192.168.1.2", "Giữ danh sách IP còn trống và cho thuê có thời hạn."],
      pc2: ["pc", 2, 6.2, "Máy khác", "192.168.1.31", "Cũng nghe thấy broadcast nhưng bỏ qua."],
      rt: ["router", 4, 4, "Router", "192.168.1.1", "Default gateway: cửa ra khỏi mạng. Router không chuyển tiếp broadcast."],
      dns: ["server", 6, 2, "DNS server", "8.8.8.8", "Đổi tên miền thành IP.", { c: "blue" }],
      web: ["cloud", 6, 5.6, "example.com", "203.0.113.10", "Trang web bạn muốn mở."]
    },
    links: ["pc-sw", "sw-srv", "sw-pc2", "sw-rt", "rt-dns", "rt-web"],
    hud: [["ip", "IP của máy mới", "chưa có"], ["to", "Gửi tới", "—"]],
    steps: [
      { t: "Máy chưa có địa chỉ", f: "pc sw srv pc2 rt", s: { pc: "bad" }, h: "Máy mới chưa có IP và cũng không biết DHCP server ở đâu. Nó chỉ còn cách <strong>gọi to cho cả mạng nghe</strong>." },
      { t: "D · Discover", f: "pc sw srv pc2 rt", s: { pc: "on" }, m: [["pc>sw", "Discover"], ["sw>srv", "Discover"], ["+sw>pc2", "Discover"], ["+sw>rt", "Discover"]], d: { to: "255.255.255.255" }, h: "“Có DHCP server nào không?” Đây là <strong>broadcast</strong>: switch chuyển tới mọi máy. Chỉ DHCP server trả lời." },
      { t: "O · Offer", f: "pc sw srv", s: { srv: "on" }, m: [["srv>sw>pc", "192.168.1.50?"]], d: { ip: "được mời .50", to: "máy mới" }, h: "“Tôi có <code>192.168.1.50</code>, bạn lấy không?” Đây mới là lời mời, máy <strong>chưa được dùng</strong> địa chỉ này." },
      { t: "R · Request", f: "pc sw srv pc2 rt", m: [["pc>sw", "Xin .50"], ["sw>srv", "Xin .50"], ["+sw>pc2", "Xin .50"], ["+sw>rt", "Xin .50"]], d: { to: "255.255.255.255" }, h: "“Tôi lấy <code>.50</code>.” Vẫn là broadcast, để những DHCP server khác (nếu có) biết lời mời của họ không được chọn." },
      { t: "A · Acknowledge", f: "pc sw srv", m: [["srv>sw>pc", "OK, thuê 8 ngày", "ok"]], e: { pc: "ok|192.168.1.50", srv: "-" }, d: { ip: "192.168.1.50", to: "máy mới" }, h: "Xong. Máy nhận đủ bộ: IP, subnet mask, gateway, DNS server, kèm thời hạn thuê (<strong>lease</strong>)." },
      { t: "Mở example.com", s: { pc: "-" }, q: ["You type example.com. Which device must answer first?", "Bạn gõ example.com. Thiết bị nào phải trả lời trước?"], a: "dns", m: [["pc>sw>rt>dns", "example.com?"], ["dns>rt>sw>pc", "203.0.113.10", "ok"], ["pc>sw>rt>web", "mở trang"], ["web>rt>sw>pc", "nội dung", "ok"]], e: { pc: "ok" }, d: { to: "DNS, rồi web" }, h: "Máy chỉ gửi được tới <strong>số IP</strong>, nên phải hỏi DNS trước. DNS hỏng thì vào bằng IP được, bằng tên thì không." },
      { t: "Nếu DHCP server chết?", f: "pc sw srv", s: { srv: "off", pc: "-|đang xin lại…" }, m: [["pc>sw>srv", "Discover", "drop"]], e: { pc: "bad|169.254.7.21" }, d: { ip: "169.254.7.21", to: "không ai trả lời" }, h: "Không ai trả lời, máy tự đặt <strong>169.254.x.x</strong> (APIPA): không ra Internet được. Thấy số này, nghĩ ngay “không liên lạc được DHCP”." }
    ]
  },

  wifi: {
    title: "Ba băng tần đi qua một bức tường",
    nodes: {
      b2: ["block", 0, 0, "2.4 GHz", "xa, dễ nhiễu", "Chỉ có 3 kênh 20 MHz không chồng lấn: 1, 6, 11.", { glyph: "2.4", c: "yellow" }],
      b5: ["block", 2, 0, "5 GHz", "nhanh, nhiều kênh", "Nhiều kênh hơn hẳn, yếu nhanh khi qua tường.", { glyph: "5", c: "green" }],
      b6: ["block", 4, 0, "6 GHz", "cần Wi-Fi 6E", "Rộng nhất, thiết bị phải hỗ trợ Wi-Fi 6E trở lên.", { glyph: "6", c: "blue" }],
      ap: ["ap", 2, 3.4, "Access point", "", "Trạm phát Wi-Fi, một chiếc có thể phát cả ba băng tần."],
      lap: ["pc", 0, 5.6, "Laptop cùng phòng", "", "Ở gần, không vướng tường."],
      wall: ["wall", 4, 4.4, "Tường", "", "Tần số càng cao càng khó xuyên qua vật cản."],
      ph: ["phone", 6, 6.2, "Điện thoại phòng xa", "", "Ở sau bức tường."],
      mw: ["oven", 6, 2.4, "Lò vi sóng", "phát sóng 2.4 GHz", "Khi chạy, nó gây nhiễu đúng băng 2.4 GHz."]
    },
    links: ["b2-ap", "b5-ap", "b6-ap", "ap~lap", "ap~ph", "ap~mw"],
    start: { "ap~mw": "off", mw: "off" },
    hud: [["b", "Băng tần", "—"], ["s", "Tín hiệu phòng xa", "—"]],
    steps: [
      { t: "Một trạm, ba băng tần", h: "Tần số thấp đi <strong>xa</strong>, tần số cao đi <strong>nhanh</strong>. Hãy xem cùng một căn nhà với từng băng tần." },
      { t: "2.4 GHz: tới được xa", f: "b2 ap wall ph lap", s: { b2: "on" }, m: [["ap>lap", "2.4", "ok"], ["+ap>wall>ph", "2.4", "ok"]], e: { ph: "ok|có sóng, chậm" }, d: { b: "2.4 GHz", s: "có, chậm" }, h: "Sóng 2.4 GHz xuyên tường tốt nên tới được phòng xa, đổi lại tốc độ thấp hơn." },
      { t: "5 GHz: nhanh nhưng ngại tường", f: "b5 ap wall ph lap", s: { b2: "-", b5: "on", ph: "-|" }, m: [["ap>lap", "5 GHz", "ok"], ["+ap>wall", "5 GHz", "drop"]], e: { lap: "ok|rất nhanh", ph: "bad|sóng yếu" }, d: { b: "5 GHz", s: "yếu" }, h: "Laptop cùng phòng chạy rất nhanh. Điện thoại sau tường nhận sóng yếu: hãy lại gần, hoặc đặt thêm access point." },
      { t: "6 GHz: cần thiết bị mới", f: "b6 ap lap", s: { b5: "-", b6: "on", lap: "-|chỉ có Wi-Fi 6" }, m: [["ap>lap", "6 GHz", "drop"]], e: { lap: "bad|không thấy mạng" }, d: { b: "6 GHz", s: "—" }, h: "Laptop này là Wi-Fi 6 thường, nên <strong>không thấy</strong> mạng 6 GHz. Phải từ <strong>Wi-Fi 6E</strong> trở lên." },
      { t: "Bật lò vi sóng", s: { b6: "-", lap: "-|", ph: "-|", mw: "on", "ap~mw": "bad" }, q: ["The microwave is on and Wi-Fi drops. Which band is affected?", "Bật lò vi sóng thì Wi-Fi rớt. Băng tần nào bị ảnh hưởng?"], a: "b2", m: [["mw>ap", "nhiễu", "bad"]], e: { b2: "bad|bị nhiễu" }, d: { b: "2.4 GHz", s: "chập chờn" }, h: "Lò vi sóng phát ở quanh <strong>2.4 GHz</strong>. Cách xử lý: chuyển thiết bị sang 5 GHz." },
      { t: "Chung cư đông mạng", s: { mw: "off", "ap~mw": "off", b2: "-|kênh 1, 6, 11" }, q: ["Many neighbours use Wi-Fi, and every device supports Wi-Fi 5. Which band is the best choice?", "Hàng xóm rất nhiều Wi-Fi, mọi thiết bị hỗ trợ Wi-Fi 5. Chọn băng nào?"], a: "b5", e: { b5: "ok" }, d: { b: "5 GHz", s: "tuỳ tường" }, h: "<strong>5 GHz</strong> có nhiều kênh nên dễ tránh hàng xóm. 6 GHz còn thoáng hơn, nhưng thiết bị Wi-Fi 5 không dùng được." }
    ]
  },

  nat: {
    title: "Hai máy trong nhà, một địa chỉ ra Internet",
    nodes: {
      a: ["pc", 0, .6, "Laptop", "192.168.1.10", "Địa chỉ private, chỉ dùng trong nhà."],
      b: ["phone", 0, 5, "Điện thoại", "192.168.1.11", "Địa chỉ private, chỉ dùng trong nhà."],
      prn: ["printer", 2.4, 6.2, "Máy in", "192.168.1.20", "Cùng mạng với laptop nên không cần qua router."],
      sw: ["switch", 2, 2.8, "Switch", "", "Nối các máy trong cùng mạng, dựa vào địa chỉ MAC."],
      rt: ["router", 4, 2.8, "Router", "trong: 192.168.1.1", "Default gateway. Đổi địa chỉ private sang public (NAT)."],
      web: ["server", 6, .6, "Trang web", "198.51.100.20", "Chỉ nhìn thấy địa chỉ public của nhà bạn."]
    },
    links: ["a-sw", "b-sw", "prn-sw", "sw-rt", "rt-web"],
    hud: [["src", "Nguồn ghi trên gói", "—"], ["dst", "Đích", "—"]],
    steps: [
      { t: "Mạng nhà bạn", h: "Mọi máy trong nhà dùng dải <strong>private</strong> 192.168.x.x. Hàng triệu nhà khác cũng dùng y hệt, nên địa chỉ này không ra Internet được." },
      { t: "In trong nhà", f: "a sw prn", m: [["a>sw>prn", "file in", "ok"]], e: { prn: "ok" }, d: { src: "192.168.1.10", dst: "192.168.1.20" }, h: "Cùng subnet thì đi thẳng qua switch. <strong>Router không tham gia</strong>, nên mất Internet vẫn in được." },
      { t: "Muốn ra ngoài: tìm gateway", f: "a sw rt", s: { prn: "-", rt: "on" }, m: [["a>sw>rt", "từ .10"]], d: { src: "192.168.1.10", dst: "198.51.100.20" }, h: "Đích nằm ngoài subnet, nên laptop đưa gói tin cho <strong>default gateway</strong>, tức là router." },
      { t: "NAT đổi địa chỉ nguồn", f: "rt web", s: { rt: "on|ngoài: 203.0.113.7" }, m: [["rt>web", "từ 203.0.113.7", "ok"]], d: { src: "203.0.113.7" }, h: "Router xoá <code>192.168.1.10</code>, ghi <strong>địa chỉ public</strong> của nhà bạn vào, và ghi nhớ gói này của ai." },
      { t: "Trả lời về đúng máy", f: "a sw rt web", m: [["web>rt", "tới 203.0.113.7"], ["rt>sw>a", "tới .10", "ok"]], e: { a: "ok" }, d: { src: "198.51.100.20", dst: "203.0.113.7 → .10" }, h: "Trang web trả lời cho địa chỉ public. Router tra bảng NAT rồi chuyển đúng về laptop." },
      { t: "Hai máy cùng lúc", s: { a: "-" }, m: [["a>sw>rt", "từ .10"], ["+b>sw>rt", "từ .11"], ["rt>web", "từ 203.0.113.7", "ok"]], d: { src: "203.0.113.7", dst: "198.51.100.20" }, h: "Trang web thấy <strong>cùng một địa chỉ</strong> cho cả hai. Nhờ vậy cả nhà dùng chung một IP public." },
      { t: "Bắt lỗi", s: { rt: "-|trong: 192.168.1.1", a: "bad" }, q: ["The laptop can print but cannot reach any website, even by IP. Which device's address should you check in its Gateway setting?", "Laptop in được nhưng không vào được web nào, kể cả bằng IP. Ô Gateway phải là địa chỉ của thiết bị nào?"], a: "rt", m: [["a>sw>rt>web", "đã thông", "ok"]], e: { a: "ok", rt: "ok" }, d: { src: "203.0.113.7" }, h: "Trong mạng chạy, ra ngoài không: nghi <strong>gateway sai</strong>. Gateway phải là IP phía trong của router, <code>192.168.1.1</code>." }
    ]
  },

  cable: {
    title: "Chọn cáp cho một toà nhà",
    hint: "Từ bước 3, bạn là người chọn: bấm vào loại cáp ở hàng dưới.",
    nodes: {
      ceil: ["block", 2, 0, "Trần hồi gió", "plenum", "Khoảng trần dùng để hút gió về: khói ở đây lan khắp toà nhà.", { glyph: "≋", c: "sand" }],
      off: ["pc", 4, .6, "Văn phòng", "cách 80 m", "Trong giới hạn 100 m của cáp đồng."],
      sw: ["switch", 0, 1.6, "Phòng máy chủ", "", "Nơi mọi sợi cáp bắt đầu."],
      mot: ["fan", 3, 3.4, "Mô-tơ thang máy", "gây nhiễu điện từ", "Mô-tơ lớn sinh nhiễu điện từ (EMI)."],
      wh: ["block", 6, 2.6, "Nhà kho", "cách 300 m", "Quá xa cho cáp đồng.", { glyph: "KHO", c: "grey" }],
      utp: ["block", 0, 6.8, "Cat 6A UTP", "đồng, không bọc", "Rẻ, 10 Gbps tới 100 m, không chống nhiễu.", { glyph: "UTP", c: "blue" }],
      stp: ["block", 2, 6.8, "Cat 6A STP", "đồng, có bọc", "Lớp bọc chống nhiễu quanh cáp hoặc từng đôi.", { glyph: "STP", c: "yellow" }],
      ple: ["block", 4, 6.8, "Plenum", "vỏ chống cháy", "Vỏ ít khói độc, dùng cho trần hồi gió.", { glyph: "CMP", c: "red" }],
      fib: ["block", 6, 6.8, "Cáp quang", "truyền bằng ánh sáng", "Đi xa, không bị nhiễu điện từ.", { glyph: "LED", c: "green" }]
    },
    links: ["sw-ceil", "sw-off", "sw-mot", "sw-wh"],
    steps: [
      { t: "80 m: cáp đồng là đủ", f: "sw off", m: [["sw>off", "80 m", "ok"]], e: { off: "ok", "sw-off": "ok" }, h: "Cáp đồng xoắn đôi (Cat 5e, 6, 6A) chạy tối đa <strong>100 m</strong> cho mỗi đoạn. Văn phòng cách 80 m nên ổn." },
      { t: "300 m: tín hiệu tắt dọc đường", f: "sw wh mot off", s: { off: "-", "sw-off": "-" }, m: [["sw>wh", "300 m", "drop"]], e: { wh: "bad", "sw-wh": "bad" }, h: "Cũng loại cáp đó, kéo tới nhà kho thì tín hiệu quá yếu. Cần loại cáp khác." },
      { t: "Cứu nhà kho", q: ["The warehouse is 300 m away. Which cable do you run?", "Nhà kho cách 300 m. Kéo loại cáp nào?"], a: "fib", m: [["sw>wh", "ánh sáng", "ok"]], e: { wh: "ok", "sw-wh": "ok", fib: "ok" }, h: "<strong>Cáp quang</strong>. Multimode đi khoảng 2 km, single-mode đi hàng chục km. 300 m thì multimode là đủ và rẻ hơn." },
      { t: "Đi sát mô-tơ", s: { wh: "-", "sw-wh": "-", fib: "-", mot: "bad" }, q: ["A short copper run must pass next to the elevator motor. Which cable do you choose?", "Một đoạn cáp đồng ngắn phải đi sát mô-tơ thang máy. Chọn cáp nào?"], a: "stp", m: [["sw>mot", "có lớp bọc", "ok"]], e: { stp: "ok", mot: "ok|hết ảnh hưởng", "sw-mot": "ok" }, h: "<strong>STP</strong>: lớp bọc kim loại chặn nhiễu điện từ. Cáp quang cũng miễn nhiễm, nhưng đề đã nói cáp đồng." },
      { t: "Luồn trên trần", s: { stp: "-", mot: "-|gây nhiễu điện từ", "sw-mot": "-", ceil: "bad" }, q: ["The cable runs through the air-return space above the ceiling. Which cable is required?", "Cáp chạy trong khoảng trần hồi gió. Bắt buộc dùng loại nào?"], a: "ple", m: [["sw>ceil", "ít khói độc", "ok"]], e: { ple: "ok", ceil: "ok", "sw-ceil": "ok" }, h: "<strong>Plenum-rated</strong>. Cháy ở đây thì khói theo luồng gió đi khắp toà nhà, nên vỏ cáp phải chống cháy và ít khói độc." },
      { t: "Ba câu hỏi khi chọn cáp", s: { ple: "-", ceil: "-", "sw-ceil": "-" }, h: "Đọc đề, hỏi lần lượt:<br>1. Có <strong>xa hơn 100 m</strong> không? → cáp quang.<br>2. Có <strong>nguồn gây nhiễu</strong> không? → STP hoặc quang.<br>3. Có đi qua <strong>plenum</strong> không? → cáp plenum." }
    ]
  },

  raid: {
    title: "Một ổ cứng chết, dữ liệu có sống không?",
    nodes: {
      file: ["doc", 0, 0, "File ảnh cưới", "khối A, B", "Dữ liệu được cắt thành từng khối."],
      ctl: ["chip", 2, 0, "RAID controller", "", "Quyết định khối nào ghi lên ổ nào.", { glyph: "RAID" }],
      d1: ["disk", 0, 3.4, "Ổ 1", "trống", "Một ổ trong nhóm RAID."],
      d2: ["disk", 2, 3.4, "Ổ 2", "trống", "Một ổ trong nhóm RAID."],
      d3: ["disk", 4, 3.4, "Ổ 3", "trống", "Một ổ trong nhóm RAID."],
      bk: ["nas", 6, 1.6, "Bản sao lưu", "cất nơi khác", "Backup: bản chép riêng, không dính tới nhóm RAID.", {}]
    },
    links: ["file-ctl", "ctl-d1", "ctl-d2", "ctl-d3"],
    start: { bk: "gone" },
    hud: [["lv", "Mức RAID", "—"], ["die", "Chịu hỏng", "—"], ["cap", "Dùng được", "—"]],
    steps: [
      { t: "RAID 0: chia ra cho nhanh", f: "file ctl d1 d2", s: { d3: "gone" }, m: [["file>ctl", "A, B"], ["ctl>d1", "A"], ["+ctl>d2", "B"]], e: { d1: "|A", d2: "|B" }, d: { lv: "RAID 0", die: "0 ổ", cap: "100%" }, h: "Mỗi ổ giữ <strong>một nửa</strong> file. Hai ổ cùng làm nên nhanh nhất, nhưng không có bản dự phòng." },
      { t: "RAID 0 mất một ổ", f: "file ctl d1 d2", s: { d2: "bad|chết" }, m: [["d1>ctl", "A"], ["ctl>file", "thiếu B", "drop"]], e: { file: "bad|mất hết" }, h: "Còn A mà thiếu B thì file vô dụng. RAID <strong>0</strong> = chịu hỏng <strong>0</strong> ổ." },
      { t: "RAID 1: soi gương", f: "file ctl d1 d2", s: { file: "-|khối A, B", d1: "-|trống", d2: "-|trống" }, m: [["file>ctl", "A, B"], ["ctl>d1", "A, B"], ["+ctl>d2", "A, B"]], e: { d1: "|A B", d2: "|A B" }, d: { lv: "RAID 1", die: "1 ổ", cap: "50%" }, h: "Hai ổ giống hệt nhau. Hỏng một ổ vẫn chạy, nhưng mua hai ổ chỉ dùng được một." },
      { t: "RAID 5: thêm parity", s: { d1: "-|trống", d2: "-|trống", d3: "-|trống", bk: "gone" }, f: "file ctl d1 d2 d3", m: [["file>ctl", "A, B"], ["ctl>d1", "A"], ["+ctl>d2", "B"], ["+ctl>d3", "parity"]], e: { d1: "|A", d2: "|B", d3: "|parity A+B" }, d: { lv: "RAID 5", die: "1 ổ", cap: "2 trên 3 ổ" }, h: "<strong>Parity</strong> giống một phép cộng: biết tổng và một số thì suy ra số còn lại. Thực tế parity rải đều trên cả ba ổ." },
      { t: "RAID 5 mất ổ 2", f: "ctl d1 d2 d3 file", s: { d2: "bad|chết" }, m: [["d1>ctl", "A"], ["+d3>ctl", "parity"], ["ctl>file", "tính ra B", "ok"]], e: { file: "ok|vẫn mở được" }, h: "Lấy parity trừ A là ra B. Máy chạy tiếp nhưng chậm hơn, trạng thái này gọi là <strong>degraded</strong>." },
      { t: "Thay ổ và dựng lại", f: "ctl d1 d2 d3", s: { d2: "on|ổ mới, trống", file: "-|khối A, B" }, m: [["d1>ctl", "A"], ["+d3>ctl", "parity"], ["ctl>d2", "B", "ok"]], e: { d2: "ok|B (rebuild xong)" }, h: "Cắm ổ mới, controller tự tính lại phần thiếu (<strong>rebuild</strong>). Trong lúc này mà hỏng thêm một ổ là mất hết." },
      { t: "Ransomware mã hoá file", s: { d1: "bad|bị mã hoá", d2: "bad|bị mã hoá", d3: "bad|bị mã hoá", file: "bad|bị mã hoá", bk: "-|cất nơi khác" }, q: ["Ransomware encrypted the files on the RAID 5 array. What gets them back?", "Ransomware mã hoá file trên RAID 5. Cái gì cứu được?"], a: "bk", m: [["bk>file", "bản hôm qua", "ok"]], e: { file: "ok|đã khôi phục", bk: "ok" }, d: { lv: "không giúp được" }, h: "RAID ghi lại y nguyên file đã bị mã hoá. <strong>RAID không phải là backup</strong>: nó cứu khi hỏng ổ, không cứu khi hỏng dữ liệu." }
    ]
  },

  pcflow: {
    title: "Bấm mở game: dữ liệu chạy qua những đâu?",
    nodes: {
      ssd: ["block", 0, 2.4, "SSD NVMe", "khe M.2", "Nơi cất game lâu dài, tắt máy không mất.", { glyph: "M.2", c: "green" }],
      ram: ["ram", 2, 0, "RAM", "hai thanh, dual-channel", "Bàn làm việc tạm, tắt máy là mất."],
      cpu: ["chip", 2, 3.8, "CPU", "45 °C", "Tính toán mọi thứ."],
      fan: ["fan", 0, 6.2, "Tản nhiệt", "quạt + keo", "Keo tản nhiệt lấp khe hở giữa CPU và tản nhiệt."],
      gpu: ["gpu", 4, 2.6, "Card đồ hoạ", "khe PCIe x16", "Vẽ hình, có quạt và bộ nhớ riêng."],
      mon: ["monitor", 6, 1, "Màn hình", "", "Phải cắm vào card rời, không cắm vào cổng trên bo mạch."],
      psu: ["psu", 4, 6.2, "Bộ nguồn", "đầu 24 chân, 8 chân", "Cấp điện cho cả bo mạch và card đồ hoạ."]
    },
    links: ["ssd-ram", "ram-cpu", "cpu-gpu", "gpu-mon", "fan-cpu", "psu-cpu", "psu-gpu"],
    hud: [["w", "Dữ liệu đang ở", "SSD"], ["t", "Nhiệt độ CPU", "45 °C"]],
    steps: [
      { t: "Cấp điện", f: "psu cpu gpu", m: [["psu>cpu", "8 chân"], ["+psu>gpu", "PCIe 8 chân"]], h: "Card đồ hoạ mạnh cần <strong>dây nguồn riêng</strong> từ bộ nguồn. Quên cắm dây này là lỗi hay gặp khi lắp máy." },
      { t: "SSD → RAM", f: "ssd ram cpu", m: [["ssd>ram", "game 8 GB"]], e: { ram: "on" }, d: { w: "RAM" }, h: "CPU không chạy game thẳng từ ổ. Game phải <strong>nạp vào RAM</strong> trước. Màn hình “Loading…” chính là lúc này: SSD càng nhanh, chờ càng ít." },
      { t: "RAM ↔ CPU", f: "ram cpu", s: { ram: "-", cpu: "on" }, m: [["ram>cpu", "kênh A"], ["+ram>cpu", "kênh B"], ["cpu>ram", "kết quả", "ok"]], d: { w: "CPU" }, h: "Hai thanh RAM giống nhau, cắm <strong>khe cùng màu</strong>, mở hai làn cùng lúc (dual-channel)." },
      { t: "CPU → card đồ hoạ", f: "cpu gpu", s: { cpu: "-", gpu: "on" }, m: [["cpu>gpu", "vẽ cảnh này"]], d: { w: "GPU" }, h: "CPU ra lệnh, card đồ hoạ vẽ hình. Card nằm ở khe <strong>PCIe x16</strong>, khe dài nhất trên bo mạch." },
      { t: "Lên màn hình", f: "gpu mon", s: { gpu: "-" }, m: [["gpu>mon", "60 hình/giây", "ok"]], e: { mon: "ok" }, d: { w: "Màn hình" }, h: "Cắm cáp vào cổng của <strong>card rời</strong>. Cắm nhầm cổng trên bo mạch thì card rời ngồi chơi, hoặc màn hình đen." },
      { t: "Chơi 10 phút thì giật", s: { mon: "-", cpu: "bad|96 °C" }, d: { t: "72 °C" }, q: ["After 10 minutes the CPU hits 96 °C and slows down. Which part do you check first?", "Sau 10 phút CPU lên 96 °C và chạy chậm lại. Kiểm tra bộ phận nào trước?"], a: "fan", m: [["fan>cpu", "hút nhiệt", "ok"]], e: { cpu: "ok|72 °C", fan: "ok" }, h: "CPU quá nóng thì tự giảm tốc (<strong>throttling</strong>). Kiểm tra quạt có quay, bụi, và keo tản nhiệt đã khô chưa." }
    ]
  },

  printers: {
    title: "Nghe triệu chứng, chỉ đúng máy in",
    hint: "Mỗi bước là một cuộc gọi. Bấm vào máy in mà khách đang nói tới.",
    nodes: {
      las: ["printer", 0, 0, "Laser", "toner + fuser", "Bột mực được fuser nóng ép chảy dính vào giấy."],
      ink: ["printer", 3, 0, "Inkjet", "hộp mực CMYK", "Phun giọt mực li ti qua đầu phun.", { c: "blue" }],
      the: ["printer", 0, 3.8, "Thermal", "giấy cảm nhiệt", "Không có mực: nhiệt làm đen giấy.", { c: "yellow" }],
      imp: ["printer", 3, 3.8, "Impact", "kim + ruy băng", "Kim đập qua ruy băng mực, in được giấy nhiều liên.", { c: "red" }]
    },
    hud: [["n", "Cuộc gọi", "0/5"]],
    steps: [
      { t: "Bốn máy, bốn cách in", h: "Laser <strong>nung chảy</strong> bột · inkjet <strong>phun</strong> mực · thermal <strong>làm nóng</strong> giấy · impact <strong>đập</strong> kim. Nhớ động từ là đoán được lỗi." },
      { t: "Chữ bị lem khi chạm tay", q: ["The printed text rubs off with a finger. Which printer is it?", "Chữ in xong lấy tay quệt là bong ra. Máy nào?"], a: "las", e: { las: "ok" }, d: { n: "1/5" }, h: "<strong>Laser</strong>, bộ phận nghi ngờ là <strong>fuser</strong>: không đủ nóng nên bột toner không dính vào giấy." },
      { t: "Ảnh có vệt màu ngang", s: { las: "-" }, q: ["Photos show missing horizontal lines in one colour. Which printer is it?", "Ảnh bị mất những vệt ngang ở một màu. Máy nào?"], a: "ink", e: { ink: "ok" }, d: { n: "2/5" }, h: "<strong>Inkjet</strong>, đầu phun bị tắc. Chạy chức năng <strong>làm sạch đầu phun</strong> trước khi nghĩ tới thay hộp mực." },
      { t: "Hoá đơn trắng trơn", s: { ink: "-" }, q: ["A shop put in a new paper roll, and now receipts come out blank. Which printer is it?", "Cửa hàng vừa thay cuộn giấy, giờ hoá đơn ra trắng trơn. Máy nào?"], a: "the", e: { the: "ok" }, d: { n: "3/5" }, h: "<strong>Thermal</strong>. Cuộn giấy lắp ngược mặt, hoặc mua nhầm giấy thường. Giấy phải là loại cảm nhiệt." },
      { t: "Phiếu ba liên bị mờ", s: { the: "-" }, q: ["Three-part carbon forms are printing faintly. Which printer is it?", "Phiếu giấy than ba liên in bị mờ. Máy nào?"], a: "imp", e: { imp: "ok" }, d: { n: "4/5" }, h: "<strong>Impact</strong>: chỉ máy đập kim mới hằn được qua nhiều liên. In mờ thì <strong>thay ruy băng</strong>." },
      { t: "Báo “Perform maintenance”", s: { imp: "-" }, q: ["The office printer shows a maintenance message after 200,000 pages. Which printer is it?", "Máy in văn phòng báo bảo trì sau 200.000 trang. Máy nào?"], a: "las", e: { las: "ok" }, d: { n: "5/5" }, h: "<strong>Laser</strong>: thay <strong>maintenance kit</strong> (fuser, con lăn) rồi nhớ <strong>reset bộ đếm</strong>, nếu không thông báo vẫn còn." }
    ]
  },

  cloud: {
    title: "Shop online ngày thường và ngày sale",
    nodes: {
      u: ["person", 0, 3.2, "Khách hàng", "50 người", "Vào shop qua Internet."],
      lb: ["cloud", 2, 3.2, "Cloud", "nhà cung cấp lo phần cứng", "Nhà cung cấp lo toà nhà, điện, máy chủ thật."],
      v1: ["server", 4, 0, "Máy ảo 1", "OS + web shop", "Với IaaS, OS và ứng dụng bên trong là việc của bạn."],
      v2: ["server", 6, 2.4, "Máy ảo 2", "bản sao", "Tạo từ cùng một image với máy ảo 1.", { c: "blue" }],
      v3: ["server", 4, 6.2, "Máy ảo 3", "vùng khác", "Đặt ở trung tâm dữ liệu khác.", { c: "green" }]
    },
    links: ["u-lb", "lb-v1", "lb-v2", "lb-v3"],
    start: { v2: "gone", v3: "gone" },
    hud: [["n", "Số máy ảo", "1"], ["c", "Tiền mỗi giờ", "1 đồng xu"], ["l", "Tải", "30%"]],
    steps: [
      { t: "Ngày thường", f: "u lb v1", m: [["u>lb>v1", "xem hàng"], ["v1>lb>u", "trang web", "ok"]], h: "50 khách, một máy ảo là đủ. Máy ảo chạy trên máy chủ thật của nhà cung cấp, nhờ phần mềm <strong>hypervisor</strong>." },
      { t: "0 giờ ngày sale", f: "u lb v1", s: { u: "|5.000 người" }, m: [["u>lb>v1", "mua!"], ["+u>lb>v1", "mua!"], ["u>lb>v1", "mua!", "drop"]], e: { v1: "bad|quá tải" }, d: { l: "100%" }, h: "Một máy không chịu nổi 5.000 khách. Nếu là máy chủ tự mua, bạn phải đặt hàng rồi chờ cả tuần." },
      { t: "Elasticity: tự nở ra", s: { v1: "-|OS + web shop", v2: "on|bản sao", v3: "on|vùng khác" }, m: [["u>lb>v1", "mua!", "ok"], ["+u>lb>v2", "mua!", "ok"], ["+u>lb>v3", "mua!", "ok"]], e: { v2: "ok", v3: "ok" }, d: { n: "3", c: "3 đồng xu", l: "40%" }, h: "Cloud tự thêm máy ảo khi tải tăng. Đó là <strong>elasticity</strong> (co giãn)." },
      { t: "Metered: dùng bao nhiêu trả bấy nhiêu", f: "u lb v1", s: { u: "|50 người", v2: "gone", v3: "gone" }, d: { n: "1", c: "1 đồng xu", l: "30%" }, h: "Hết sale, máy thừa tự tắt và <strong>ngừng tính tiền</strong>. Đó là <strong>metered utilization</strong>." },
      { t: "Một trung tâm mất điện", f: "u lb v1 v3", s: { v1: "bad|mất điện", v3: "on|vùng khác" }, m: [["u>lb>v3", "xem hàng"], ["v3>lb>u", "vẫn chạy", "ok"]], e: { v3: "ok" }, d: { n: "1" }, h: "Khách được chuyển sang máy ở vùng khác. Đó là <strong>high availability</strong>." },
      { t: "Ai phải vá lỗi Windows?", s: { v1: "-|OS + web shop", v3: "gone" }, q: ["The shop uses IaaS. Click the part whose operating system YOU must patch.", "Shop thuê IaaS. Bấm vào phần mà BẠN phải tự vá hệ điều hành."], a: "v1", e: { v1: "ok" }, h: "IaaS cho thuê <strong>hạ tầng</strong>: hệ điều hành trong máy ảo là việc của bạn. PaaS thì nhà cung cấp lo cả OS, SaaS thì họ lo hết." }
    ]
  },

  bootcase: {
    title: "Thám tử phần cứng: máy dừng ở chặng nào?",
    hint: "Đọc triệu chứng rồi bấm vào bộ phận đáng nghi nhất.",
    nodes: {
      out: ["outlet", 0, 0, "Ổ điện", "", "Thứ dễ kiểm tra nhất: cắm thử một cái đèn."],
      psu: ["psu", 2, 0, "Bộ nguồn (PSU)", "", "Đổi điện nhà thành 12 V, 5 V, 3.3 V."],
      mb: ["chip", 4, 0, "Bo mạch + CPU", "chạy POST", "POST: tự kiểm tra phần cứng khi bật máy.", { glyph: "POST" }],
      cmos: ["battery", 6, 1.2, "Pin CMOS", "CR2032", "Nuôi đồng hồ và cài đặt BIOS khi rút điện."],
      ram: ["ram", 0, 3.6, "RAM", "", "Lỏng hoặc hỏng thì POST không qua."],
      gpu: ["gpu", 2, 3.6, "Card đồ hoạ", "", "Không có nó thì không có hình."],
      ssd: ["disk", 4, 3.6, "Ổ đĩa", "chứa Windows", "Nơi máy tìm hệ điều hành."],
      mon: ["monitor", 6, 4.8, "Màn hình", "", "Kiểm tra nguồn, cáp, đúng input."]
    },
    links: ["out-psu", "psu-mb", "mb-ram", "mb-gpu", "mb-ssd", "mb-cmos", "gpu-mon"],
    steps: [
      { t: "Đường đi của một lần bật máy", m: [["out>psu>mb", "điện"], ["mb>ram", "kiểm tra"], ["+mb>gpu>mon", "logo"], ["mb>ssd", "tìm Windows"], ["ssd>mb", "khởi động", "ok"]], h: "Nguồn → POST → tìm ổ khởi động → Windows. <strong>Chặng cuối còn chạy được</strong> cho biết phần nào còn tốt." },
      { t: "Ca 1: không đèn, không quạt", s: { mb: "off", ram: "off", gpu: "off", ssd: "off", mon: "off" }, q: ["The PC is completely dead: no lights, no fans. What do you check FIRST?", "Máy chết hẳn: không đèn, không quạt. Kiểm tra gì TRƯỚC?"], a: "out", m: [["out>psu", "có điện?"]], e: { out: "ok" }, h: "Cái <strong>đơn giản nhất trước</strong>: ổ cắm, công tắc, dây nguồn. Sau đó mới đo bộ nguồn." },
      { t: "Ca 2: bíp liên tục", s: { out: "-", mb: "-", ram: "-", gpu: "-", ssd: "-", mon: "-|không có hình" }, q: ["Right after someone added memory, the PC beeps repeatedly with no picture. Which part?", "Vừa lắp thêm bộ nhớ, máy bíp liên tục, không có hình. Bộ phận nào?"], a: "ram", m: [["mb>ram", "không trả lời", "drop"]], e: { ram: "bad" }, h: "<strong>RAM</strong> cắm chưa chặt hoặc không hợp. Tháo ra, cắm lại, thử từng thanh. Ý nghĩa tiếng bíp thì tra tài liệu bo mạch." },
      { t: "Ca 3: “No boot device”", s: { ram: "-", mon: "-|No boot device" }, q: ["POST passes and the logo appears, then: 'No boot device found'. Which part?", "Qua POST, thấy logo, rồi báo “No boot device found”. Bộ phận nào?"], a: "ssd", m: [["mb>ssd", "Windows đâu?", "drop"]], e: { ssd: "bad" }, h: "RAM, card hình, màn hình đều tốt vì đã thấy logo. Kiểm tra <strong>thứ tự khởi động</strong>, cáp ổ, rồi mới tới ổ hỏng." },
      { t: "Ca 4: đồng hồ về 2019", s: { ssd: "-", mon: "-|01/01/2019" }, q: ["The clock resets every time the PC is unplugged. Which part?", "Mỗi lần rút điện là ngày giờ bị đặt lại. Bộ phận nào?"], a: "cmos", e: { cmos: "ok|đã thay" }, h: "<strong>Pin CMOS</strong> cạn. Thay pin CR2032 rồi chỉnh lại giờ trong BIOS." },
      { t: "Ca 5: tắt khi chơi game nặng", s: { cmos: "-|CR2032", mon: "-|" }, q: ["Temperatures are normal, but the PC shuts off whenever the new, bigger graphics card is under load. Which part?", "Nhiệt độ bình thường, nhưng máy tắt mỗi khi card đồ hoạ mới (mạnh hơn) chạy nặng. Bộ phận nào?"], a: "psu", m: [["psu>mb", "hụt điện", "drop"]], e: { psu: "bad" }, h: "<strong>Bộ nguồn</strong> không đủ công suất cho card mới. Nguồn yếu ít khi “chết hẳn”, nó hay tắt ngẫu nhiên lúc tải nặng." }
    ]
  },

  pingcase: {
    title: "Ping từng nấc để khoanh vùng lỗi mạng",
    nodes: {
      pc: ["pc", 0, 3, "Máy của khách", "192.168.1.50", "Nơi bạn gõ lệnh."],
      sw: ["switch", 2, 3, "Cáp + switch", "", "Dây mạng và switch trong văn phòng."],
      rt: ["router", 4, 3, "Router", "192.168.1.1", "Default gateway."],
      net: ["cloud", 6, .6, "Internet", "8.8.8.8", "Đường truyền của nhà mạng và thế giới bên ngoài."],
      dns: ["server", 6, 5.2, "DNS server", "192.168.1.5", "Đổi tên thành IP.", { c: "blue" }]
    },
    links: ["pc-sw", "sw-rt", "rt-net", "rt-dns"],
    hud: [["cmd", "Lệnh", "—"], ["ok", "Đã chắc chắn tốt", "—"]],
    steps: [
      { t: "Nấc 1: chính mình", f: "pc sw", m: [["pc>pc", "ping 127.0.0.1", "ok"]], e: { pc: "ok" }, d: { cmd: "127.0.0.1", ok: "TCP/IP trong máy" }, h: "<strong>Loopback</strong>: gói tin không ra khỏi máy. Lỗi ở đây là phần mềm mạng trong Windows hỏng." },
      { t: "Nấc 2: gateway", f: "pc sw rt", m: [["pc>sw>rt", "ping 192.168.1.1"], ["rt>sw>pc", "reply", "ok"]], e: { sw: "ok", rt: "ok" }, d: { cmd: "192.168.1.1", ok: "cáp, switch, IP" }, h: "Tới được router nghĩa là cáp, switch và địa chỉ IP đều ổn." },
      { t: "Nấc 3: ra Internet bằng IP", f: "pc sw rt net", m: [["pc>sw>rt>net", "ping 8.8.8.8"], ["net>rt>sw>pc", "reply", "ok"]], e: { net: "ok" }, d: { cmd: "8.8.8.8", ok: "cả đường Internet" }, h: "Dùng <strong>số IP</strong> để chưa phải nhờ tới DNS." },
      { t: "Nấc 4: bằng tên", m: [["pc>sw>rt>dns", "example.com?"], ["dns>rt>sw>pc", "203.0.113.10", "ok"]], e: { dns: "ok" }, d: { cmd: "example.com", ok: "cả DNS" }, h: "Nấc cuối thêm DNS. Nấc nào <strong>hỏng đầu tiên</strong>, lỗi nằm ở phần vừa được thêm vào." },
      { t: "Ca 1", s: { pc: "bad", sw: "-", rt: "-", net: "-", dns: "-" }, q: ["ping 8.8.8.8 works, but ping example.com fails. Where is the fault?", "ping 8.8.8.8 được, ping example.com không được. Lỗi ở đâu?"], a: "dns", m: [["pc>sw>rt>net", "8.8.8.8", "ok"], ["pc>sw>rt>dns", "example.com?", "drop"]], e: { dns: "bad" }, d: { cmd: "example.com", ok: "tất cả trừ DNS" }, h: "IP được, tên không được: <strong>DNS</strong>. Kiểm tra địa chỉ DNS server bằng <code>ipconfig /all</code>." },
      { t: "Ca 2", s: { dns: "-" }, q: ["Everyone can ping 192.168.1.1, but nobody can ping 8.8.8.8. Where is the fault?", "Ai cũng ping được 192.168.1.1, không ai ping được 8.8.8.8. Lỗi ở đâu?"], a: "net", m: [["pc>sw>rt", "192.168.1.1", "ok"], ["rt>net", "8.8.8.8", "drop"]], e: { net: "bad" }, d: { cmd: "8.8.8.8", ok: "tới router" }, h: "Trong mạng tốt, ra ngoài thì đứt với <strong>mọi máy</strong>: đường Internet. Xem đèn modem, rồi gọi nhà mạng." },
      { t: "Ca 3", s: { net: "-", pc: "bad|169.254.8.3" }, q: ["Only this PC is offline. It cannot ping the gateway, and the link light is off. Where is the fault?", "Chỉ máy này mất mạng, không ping được gateway, đèn cổng mạng tắt. Lỗi ở đâu?"], a: "sw", m: [["pc>sw", "không có tín hiệu", "drop"]], e: { sw: "bad" }, d: { cmd: "192.168.1.1", ok: "chỉ trong máy" }, h: "Đèn tắt là lỗi vật lý: <strong>cáp hoặc cổng switch</strong>. Đổi cáp trước, rồi thử cổng khác." }
    ]
  }
});
