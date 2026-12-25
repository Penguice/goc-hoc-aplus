// Core 2 scenario simulations, part 3: error screens with a command line, customer chat, network zones.
// Load after data-sim-c2b.js. Engine: assets/sim.js. Written for this course. Do not paste real exam items in.
(function () {
  const INK = "#263445";

  // ---------- error screens ----------
  const fixA = ["chkdsk C: /f", "sfc /scannow", "format C: /q", "diskpart, then clean", "gpupdate /force", "net use C: /delete"];
  const fixB = ["net use L: \\\\files01\\labels /persistent:yes", "net use \\\\files01\\labels L:", "net user L: \\\\files01\\labels", "net use L: /delete", "robocopy L: \\\\files01\\labels"];
  SIMS.push({
    core: "Core 2", obj: "3.1", minutes: 9, title: "Two PCs, two error screens",
    q: `<p>Look at the error screen of each PC, then run commands to find the cause (type <code>help</code>). Select the cause and the two commands you would use, <b>in the correct order</b>.</p>`,
    vi: `<p>Xem màn hình lỗi của từng máy, rồi chạy lệnh để tìm nguyên nhân (gõ <code>help</code>). Chọn nguyên nhân và hai lệnh cần dùng, <b>đúng thứ tự</b>.</p>`,
    terms: {
      one: { prompt: "C:\\Windows\\System32>", help: ["chkdsk C:", "sfc /verifyonly", "ipconfig", "winver", "whoami", "cls"], cmds: [
        [/^chkdsk( c:)?$/i, "The type of the file system is NTFS.\nWARNING!  /F parameter not specified.\nRunning CHKDSK in read-only mode.\n\nStage 1: Examining basic file system structure ...\nStage 2: Examining file name linkage ...\n   Index entry report_old.doc is incorrect.\n\nWindows has found errors with the file system.\nRun CHKDSK with the /F (fix) option to correct these.\n\n    0 KB in bad sectors."],
        [/^sfc \/verifyonly$/i, "Windows Resource Protection found integrity violations.\nThe check could not read every file because of file system errors."],
        [/^sfc$/i, "Type sfc /verifyonly to check without changes."],
        [/^ipconfig$/i, "Ethernet adapter Ethernet:\n   IPv4 Address. . . . : 192.168.5.40\n   Default Gateway . . : 192.168.5.1"], [/^winver$/i, "Windows 11 Pro, version 24H2"], [/^whoami$/i, "office\\administrator"]] },
      two: { prompt: "C:\\Users\\packing>", help: ["net use", "ping files01", "dir L:", "ipconfig", "whoami", "cls"], cmds: [
        [/^net use$/i, "New connections will be remembered.\n\nThere are no entries in the list."],
        [/^ping files01$/i, "Pinging files01.example.com [192.168.5.12] with 32 bytes of data:\nReply from 192.168.5.12: bytes=32 time=1ms TTL=128\nReply from 192.168.5.12: bytes=32 time=1ms TTL=128\n\n    Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)"],
        [/^dir l:\\?$/i, "The system cannot find the path specified."],
        [/^ipconfig$/i, "Ethernet adapter Ethernet:\n   IPv4 Address. . . . : 192.168.5.77\n   Default Gateway . . : 192.168.5.1"], [/^whoami$/i, "office\\packing"]] }
    },
    tabs: [
      { name: "PC 1 · Error screen", html: `<div class="sim-crash no-abbr"><div>:(</div><p>Your device ran into a problem and needs to restart.</p><p>100% complete</p><small>Stop code: NTFS FILE SYSTEM</small></div><p class="sim-ticket"><span class="en-t">The building lost power three times last night. This PC has no UPS. It starts, but it crashes when old folders are opened. The drive's SMART status is good.</span><span class="vi-t">Đêm qua toà nhà mất điện ba lần. Máy này không có UPS. Máy vẫn khởi động được nhưng treo khi mở các thư mục cũ. SMART của ổ vẫn tốt.</span></p>` },
      { name: "PC 1 · Commands", html: `{{t:one}}<div class="sim-form wide"><label>Cause {{s:c1}}</label><label>1st command {{s:a1}}</label><label>2nd command {{s:a2}}</label></div>` },
      { name: "PC 2 · Error message", html: `<div class="sim-desk"><div class="sim-dlg"><div class="sim-win-t">LabelPrint</div><div class="sim-dlg-b"><span class="sim-x">✕</span><p>LabelPrint cannot start because <b>L:\\labels.db</b> was not found.</p></div><div class="sim-dlg-f"><span>OK</span></div></div></div><p class="sim-ticket"><span class="en-t">The user got a new Windows profile yesterday. The label database is in the shared folder \\\\files01\\labels. Other PCs print labels normally.</span><span class="vi-t">Hôm qua người dùng này được tạo profile Windows mới. Cơ sở dữ liệu nhãn nằm trong thư mục chia sẻ \\\\files01\\labels. Các máy khác vẫn in nhãn bình thường.</span></p>` },
      { name: "PC 2 · Commands", html: `{{t:two}}<div class="sim-form wide"><label>Cause {{s:c2}}</label><label>1st command {{s:b1}}</label><label>2nd command, to verify {{s:b2}}</label></div>` }
    ],
    answers: {
      c1: { label: "PC 1, cause", a: "The file system was damaged by the power cuts", opts: ["The file system was damaged by the power cuts", "The hard drive has bad sectors", "The PC has a malware infection", "The video driver is faulty", "The memory is not seated"], why: "Stop code nhắc tới NTFS, chkdsk báo lỗi file system nhưng 0 KB bad sectors và SMART tốt: hỏng cấu trúc file, không phải hỏng ổ." },
      a1: { label: "PC 1, 1st command", obj: "1.5", a: fixA[0], opts: fixA, why: "Sửa nền móng trước: chkdsk /f sửa file system. Không có /f thì chkdsk chỉ xem, không sửa." },
      a2: { label: "PC 1, 2nd command", obj: "1.5", a: fixA[1], opts: [fixA[1], ...fixA.filter((x) => x !== fixA[1])], why: "File system lành rồi mới chạy sfc để thay các file Windows bị hỏng. Chạy sfc trước thì nó không đọc hết được file." },
      c2: { label: "PC 2, cause", a: "Drive L: is not mapped in the new profile", opts: ["Drive L: is not mapped in the new profile", "The file server is offline", "The LabelPrint program is damaged", "The PC has no IP address", "The label printer is out of paper"], why: "net use không có mục nào, trong khi ping files01 vẫn tốt. Ổ mạng được map theo từng profile nên profile mới không có." },
      b1: { label: "PC 2, 1st command", obj: "1.5", a: fixB[0], opts: fixB, why: "Cú pháp: net use, rồi ký tự ổ, rồi đường dẫn. /persistent:yes để tự map lại sau khi đăng nhập. net user là lệnh quản lý tài khoản, rất dễ nhầm." },
      b2: { label: "PC 2, 2nd command", obj: "1.5", a: "dir L:", opts: ["dir L:", "chkdsk L: /f", "format L:", "winver", "hostname"], why: "Kiểm chứng nhẹ nhàng nhất là liệt kê ổ L: và thấy labels.db, rồi mở lại LabelPrint." }
    }
  });

  // ---------- chat ----------
  const chat = [
    ["“This is the third time I have asked for help! My laptop lost the internet again and my report is due at three.”", "“Tôi nhờ giúp lần thứ ba rồi! Laptop lại mất mạng, mà ba giờ tôi phải nộp báo cáo.”",
      ["I am sorry this happened again. I will stay with you until it works. May I have your name and ticket number?", "Please calm down. It is only the internet.", "You should start your reports earlier.", "It is probably an AP roaming failure on the 5 GHz SSID.", "Did you read the help page?"], "Câu mở đầu", "Nhận lỗi, đồng cảm, cam kết hỗ trợ rồi hỏi thông tin. Đừng bảo khách bình tĩnh, đừng đổ lỗi, đừng dùng thuật ngữ."],
    ["“Hoa, ticket 2210. It says connected, but no page opens.”", "“Hoa, ticket 2210. Máy báo đã kết nối nhưng không mở được trang nào.”",
      ["When did it start, and what did you do just before that?", "Did you break something?", "Is it still broken?", "I will reinstall Windows now.", "Is your DHCP lease valid?"], "Câu hỏi tìm nguyên nhân", "Câu hỏi mở (when, what) lấy được nhiều thông tin hơn câu hỏi có hoặc không."],
    ["“It started after lunch. I worked in the cafe downstairs, then I came back to my desk.”", "“Bắt đầu sau bữa trưa. Tôi ngồi làm ở quán cà phê dưới nhà rồi quay lại bàn.”",
      ["So it worked before lunch, you used it in the cafe, and now it is connected but no page opens. Is that right?", "You should not work in cafes.", "OK.", "That has nothing to do with it.", "I have another customer. Please be quick."], "Xác nhận đã hiểu", "Nhắc lại vấn đề bằng lời của mình để chắc là hiểu đúng, trước khi sửa."],
    ["“Yes, that is right. The network name here says Cafe Guest.”", "“Đúng vậy. Tên mạng ở đây ghi là Cafe Guest.”",
      ["Please select the Wi-Fi icon, choose Office Staff, and sign in. I will wait here with you.", "Tell me your password and I will do it for you.", "I will restart the router for the whole floor.", "Just use your phone for the report.", "Reset the BIOS and call me back."], "Hướng dẫn xử lý", "Laptop vẫn bám mạng của quán. Hướng dẫn từng bước đơn giản, và không bao giờ hỏi mật khẩu của người dùng."],
    ["“It works now! By the way, my manager Tuan called you yesterday. What was wrong with his laptop?”", "“Chạy rồi! À, hôm qua sếp Tuấn của tôi có gọi cho bạn. Laptop của anh ấy bị gì vậy?”",
      ["I cannot share details of other people's tickets, but I am glad to help with yours.", "He had a virus. Do not tell anyone.", "I will send you his ticket.", "Ask the other technicians, they were laughing about it.", "Why do you want to know?"], "Giữ bí mật thông tin", "Không tiết lộ ticket của người khác, kể cả cho đồng nghiệp. Từ chối lịch sự và quay lại việc của khách."],
    ["“I understand. Thank you for your patience.”", "“Tôi hiểu. Cảm ơn bạn đã kiên nhẫn.”",
      ["You are welcome. I will note the steps in your ticket and check with you tomorrow. Is there anything else?", "Fine. Goodbye.", "Next time, look at the network name first.", "Please give me five stars.", "I am closing the ticket. Do not open it again."], "Kết thúc và theo dõi", "Ghi lại vào ticket và hẹn theo dõi (follow up). Đặc biệt cần thiết vì khách đã phải gọi ba lần."]
  ];
  const C = {}; let talk = "";
  chat.forEach(([en, vi, opts, name, why], n) => {
    talk += `<div class="sim-turn"${n ? ` data-after="r${n - 1}"` : ""}><div class="sim-say"><i>👤</i><div><span class="en-t">${en}</span><span class="vi-t">${vi}</span></div></div><div class="sim-me">{{s:r${n}}}<i>🎧</i></div></div>`;
    C["r" + n] = { label: `Reply ${n + 1} (${name})`, a: opts[0], opts, why };
  });
  SIMS.push({
    core: "Core 2", obj: "4.7", minutes: 5, title: "Live chat with an unhappy customer",
    q: `<p>You answer the support chat. Select the best reply each time. The next message appears after you reply.</p>`,
    vi: `<p>Bạn trực kênh chat hỗ trợ. Mỗi lượt chọn câu trả lời tốt nhất. Trả lời xong thì tin nhắn tiếp theo mới hiện ra.</p>`,
    tabs: [{ name: "Chat", html: `<div class="sim-chat">${talk}</div>` }], answers: C
  });

  // ---------- network zones ----------
  const dev = [
    ["Staff laptop", `<svg viewBox="0 0 44 30"><rect x="9" y="3" width="26" height="17" rx="2" fill="#1b2430"/><rect x="12" y="6" width="20" height="11" fill="#8fb9e8"/><path d="M4 22h36l3 5H1z" fill="#8d99a6"/></svg>`],
    ["File storage", `<svg viewBox="0 0 44 30"><rect x="10" y="3" width="24" height="24" rx="2" fill="#44546a"/><path d="M14 7h16v7H14zM14 16h16v7H14z" fill="#c6ccd3"/><path d="M27 10h1M27 19h1" stroke="#1f7a4d" stroke-width="3"/></svg>`],
    ["Public web server", `<svg viewBox="0 0 44 30"><rect x="4" y="3" width="16" height="24" rx="2" fill="#44546a"/><path d="M7 8h10M7 13h10" stroke="#fff" stroke-width="2"/><circle cx="31" cy="15" r="10" fill="#fff" stroke="#1668c7" stroke-width="2"/><path d="M21 15h20M31 5q-8 10 0 20M31 5q8 10 0 20" fill="none" stroke="#1668c7" stroke-width="1.500"/></svg>`],
    ["Visitor tablet", `<svg viewBox="0 0 44 30"><rect x="12" y="1" width="20" height="28" rx="3" fill="#e08a00"/><rect x="14.500" y="4" width="15" height="20" fill="#fff"/><circle cx="22" cy="26.500" r="1.200" fill="#fff"/></svg>`]
  ].map(([id, svg]) => ({ id, svg }));
  const ip = ["203.0.113.18", "192.168.20.1", "192.168.30.1", "169.254.8.1", "127.0.0.1", "224.0.0.5"], ips = (a) => [a, ...ip.filter((x) => x !== a)];
  const zone = (x, y, t, s, c) => `<circle cx="${x}" cy="${y}" r="92" fill="#fff" stroke="${c}" stroke-width="4"/><text x="${x}" y="${y - 58}" text-anchor="middle" font-weight="700">${t}</text><text x="${x}" y="${y + 74}" text-anchor="middle" font-size="12">${s}</text>`;
  const at = (x, y, w, t) => `<div class="sim-ov" style="left:${x}%;top:${y}%${w ? ";width:" + w + "%" : ""}">${t}</div>`;
  SIMS.push({
    core: "Core 2", obj: "2.10", minutes: 7, title: "Photo studio: LAN, guests and a screened subnet",
    q: `<p>A photo studio shows its gallery on its own web server. Complete the diagram:</p><ul><li>Put each device in the correct zone.</li><li>Internet provider's note: “Your public address is 203.0.113.18.”</li><li>File storage is 192.168.20.15 and the web server is 192.168.30.10. Both use a /24 mask, and each gateway ends in .1.</li><li>The internet may reach <b>only</b> the secure website.</li><li>Staff Wi-Fi: strongest option. There is no authentication server.</li></ul>`,
    vi: `<p>Một studio ảnh tự đặt web server để trưng bày ảnh. Hoàn thành sơ đồ:</p><ul><li>Đặt từng thiết bị vào đúng vùng.</li><li>Ghi chú của nhà mạng: “Địa chỉ public của bạn là 203.0.113.18.”</li><li>File storage là 192.168.20.15, web server là 192.168.30.10. Cả hai dùng mask /24, và địa chỉ gateway đều kết thúc bằng .1.</li><li>Từ Internet <b>chỉ</b> vào được trang web bảo mật.</li><li>Wi-Fi nhân viên: chọn mức mạnh nhất. Không có máy chủ xác thực.</li></ul>`,
    chips: { dev },
    tabs: [{ name: "Diagram", html: `<div class="sim-palbox"><b>Devices</b>{{p:dev}}</div><div class="sim-scroll"><div class="sim-scene sim-net" style="aspect-ratio:900/600"><svg viewBox="0 0 900 600" font-family="sans-serif" font-size="15" fill="${INK}">
        <rect width="900" height="600" fill="#dbe8f7"/><path d="M450 100V250M450 270V330H150V360M450 330V360M450 330H750V360" fill="none" stroke="#e08a00" stroke-width="5"/>
        <path d="M400 96a24 24 0 01-4-47 34 34 0 0164-14 26 26 0 0140 20 21 21 0 01-2 41z" fill="#fff" stroke="#1668c7" stroke-width="3"/><text x="450" y="76" text-anchor="middle" font-weight="700">Internet</text>
        <rect x="355" y="205" width="190" height="80" rx="8" fill="#44546a"/><text x="450" y="238" text-anchor="middle" fill="#fff" font-weight="700">Router and firewall</text><path d="M385 258h16M409 258h16M433 258h16M457 258h16" stroke="#8ff0b0" stroke-width="8"/>
        ${zone(150, 452, "Staff LAN", "192.168.20.0/24", "#1f7a4d")}${zone(450, 452, "Guest Wi-Fi", "internet only", "#e08a00")}${zone(750, 452, "Screened subnet", "192.168.30.0/24", "#b2361f")}
        <text x="650" y="150" font-weight="700" font-size="13">Port forwarding rule</text><text x="255" y="150" text-anchor="end" font-weight="700" font-size="13">Router, internet side (WAN)</text>
        <text x="150" y="312" text-anchor="middle" font-weight="700" font-size="13">Gateway, staff LAN</text><text x="750" y="312" text-anchor="middle" font-weight="700" font-size="13">Gateway, screened subnet</text></svg>
        ${at(16.700, 26.500, 24, "{{s:wan}}")}${at(83, 26.500, 32, "{{s:rule}}")}${at(16.700, 53, 22, "{{s:gwl}}")}${at(83.300, 53, 22, "{{s:gws}}")}
        ${at(11.800, 69, 0, "{{d:l1}}")}${at(21.500, 69, 0, "{{d:l2}}")}${at(50, 69, 0, "{{d:gs}}")}${at(83.300, 69, 0, "{{d:sc}}")}</div></div>
        <p><small>Staff LAN: left box = portable device, right box = always on.</small></p>
        <div class="sim-form"><label>Staff Wi-Fi security {{s:wifi}}</label><label>Traffic from the screened subnet to the staff LAN {{s:iso}}</label></div>` }],
    answers: {
      l1: { kind: "dev", label: "Staff LAN, portable device", a: "Staff laptop", why: "Máy nhân viên nằm trong LAN nội bộ." },
      l2: { kind: "dev", label: "Staff LAN, always-on device", a: "File storage", why: "Kho file chỉ dùng nội bộ, địa chỉ 192.168.20.15 cũng thuộc LAN. Đừng đặt nó ở vùng Internet với tới được." },
      gs: { kind: "dev", label: "Guest Wi-Fi", a: "Visitor tablet", why: "Thiết bị của khách chỉ được ra Internet." },
      sc: { kind: "dev", label: "Screened subnet", a: "Public web server", why: "Screened subnet (tên cũ là DMZ) dành cho máy phải tiếp xúc Internet. Bị tấn công thì cũng không lan thẳng vào LAN." },
      wan: { label: "WAN address", a: ip[0], opts: ips(ip[0]), obj: "2.10", why: "Mặt ngoài router dùng địa chỉ public do nhà mạng cấp. 169.254 là APIPA, 127 là loopback, 224 là multicast." },
      gwl: { label: "Staff LAN gateway", a: ip[1], opts: ips(ip[1]), why: "Cùng dải với 192.168.20.15/24 và kết thúc bằng .1." },
      gws: { label: "Screened subnet gateway", a: ip[2], opts: ips(ip[2]), why: "Cùng dải với web server 192.168.30.10/24. Hai vùng phải khác dải mạng thì firewall mới lọc được giữa hai vùng." },
      rule: { label: "Port forwarding rule", a: "Allow TCP 443 to 192.168.30.10", opts: ["Allow TCP 443 to 192.168.30.10", "Allow TCP 3389 to 192.168.30.10", "Allow TCP 443 to 192.168.20.15", "Allow TCP 445 to 192.168.20.15", "Allow any port to 192.168.30.10"], why: "Trang web bảo mật là HTTPS, cổng 443, tới đúng web server. 445 là SMB, 3389 là RDP: không bao giờ mở ra Internet." },
      wifi: { label: "Staff Wi-Fi security", obj: "2.3", a: "WPA3-Personal", opts: ["WPA3-Personal", "WPA3-Enterprise", "WPA2 (TKIP)", "TLS 1.3", "WEP"], why: "Enterprise cần máy chủ xác thực (RADIUS), mà ở đây không có, nên dùng WPA3-Personal. TLS là mã hoá cho web, không phải cho Wi-Fi." },
      iso: { label: "Screened subnet to staff LAN", a: "Block", opts: ["Block", "Allow all", "Allow TCP 445 only", "Allow TCP 3389 only", "Allow TCP 23 only"], why: "Chặn từ screened subnet vào LAN, để web server bị chiếm thì kẻ tấn công vẫn không vào được mạng nội bộ." }
    }
  });
})();
