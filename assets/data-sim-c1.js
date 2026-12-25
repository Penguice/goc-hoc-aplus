// Core 1 scenario simulations for tests/pbq-mo-phong.html (engine: assets/sim.js).
// Every scenario, name and number here is written for this course. Do not paste real exam items in.
window.SIMS = window.SIMS || [];
(function () {
  const INK = "#263445";
  // ---------- small drawings ----------
  const conn = {
    rj11: `<svg viewBox="0 0 44 30"><rect x="8" y="8" width="20" height="14" rx="2" fill="#e8eef5" stroke="${INK}"/><path d="M8 11h7M8 15h7M8 19h7" stroke="#c98a00" stroke-width="1.6"/><rect x="28" y="11" width="13" height="8" fill="#b9c2cc" stroke="${INK}"/><path d="M15 8l8-4" stroke="${INK}" stroke-width="2"/></svg>`,
    rj45: `<svg viewBox="0 0 44 30"><rect x="4" y="4" width="25" height="22" rx="2" fill="#e8eef5" stroke="${INK}"/><path d="M4 6.500h9M4 9h9M4 11.500h9M4 14h9M4 16.500h9M4 19h9M4 21.500h9M4 24h9" stroke="#c98a00" stroke-width="1.200"/><rect x="29" y="9" width="13" height="12" fill="#2f7fd0" stroke="${INK}"/><path d="M14 4l11-3" stroke="${INK}" stroke-width="2"/></svg>`,
    f: `<svg viewBox="0 0 44 30"><path d="M1 15h8" stroke="#c98a00" stroke-width="2.500"/><rect x="8" y="5" width="14" height="20" fill="#c6ccd3" stroke="${INK}"/><path d="M8 9h14M8 13h14M8 17h14M8 21h14" stroke="#7d8894"/><rect x="22" y="8" width="8" height="14" fill="#98a3af" stroke="${INK}"/><rect x="30" y="10" width="12" height="10" fill="#30343a"/></svg>`,
    lc: `<svg viewBox="0 0 44 30"><path d="M1 9h6M1 21h6" stroke="#fff" stroke-width="5"/><path d="M1 9h6M1 21h6" stroke="${INK}"/><rect x="6" y="4" width="20" height="9" fill="#2f7fd0" stroke="${INK}"/><rect x="6" y="17" width="20" height="9" fill="#2f7fd0" stroke="${INK}"/><path d="M26 8.500h17M26 21.500h17" stroke="#e8b800" stroke-width="3"/></svg>`,
    keystone: `<svg viewBox="0 0 44 30"><rect x="6" y="3" width="24" height="24" rx="2" fill="#f4f6f8" stroke="${INK}"/><path d="M11 9h14v9h-4v4h-6v-4h-4z" fill="${INK}"/><rect x="30" y="6" width="9" height="18" fill="#d5dbe2" stroke="${INK}"/><path d="M39 9h4M39 13h4M39 17h4M39 21h4" stroke="#1668c7" stroke-width="1.500"/></svg>`
  };
  const tool = {
    crimp: `<svg viewBox="0 0 44 30"><path d="M16 8L42 3M16 20L42 27" stroke="#d2452c" stroke-width="5" stroke-linecap="round"/><rect x="2" y="4" width="18" height="21" rx="4" fill="${INK}"/><rect x="6" y="9" width="8" height="10" fill="#fff"/><path d="M8 9v4M10 9v4M12 9v4" stroke="${INK}"/></svg>`,
    comp: `<svg viewBox="0 0 44 30"><path d="M22 21L42 26M24 12L42 5" stroke="#1668c7" stroke-width="5" stroke-linecap="round"/><rect x="2" y="8" width="26" height="14" rx="3" fill="${INK}"/><circle cx="10" cy="15" r="4.500" fill="#fff"/><circle cx="10" cy="15" r="1.500" fill="#c98a00"/><rect x="17" y="12" width="9" height="6" fill="#98a3af"/></svg>`,
    punch: `<svg viewBox="0 0 44 30"><rect x="16" y="10" width="26" height="10" rx="5" fill="#eab308" stroke="${INK}"/><rect x="8" y="12" width="8" height="6" fill="#98a3af" stroke="${INK}"/><path d="M1 13h7v4H1z" fill="${INK}"/></svg>`,
    toner: `<svg viewBox="0 0 44 30"><rect x="2" y="6" width="15" height="18" rx="3" fill="#1f7a4d"/><circle cx="9.500" cy="13" r="3" fill="#fff"/><rect x="22" y="11" width="16" height="8" rx="4" fill="#eab308" stroke="${INK}"/><path d="M38 15h5" stroke="${INK}" stroke-width="2"/></svg>`
  };
  const wire = (jacket, left, extra) => `<svg viewBox="0 0 260 60" class="sim-cable">${left.map((c, i) => { const y = 8 + i * (44 / Math.max(1, left.length - 1)); return `<path d="M8 ${y}L60 30M252 ${y}L200 30" stroke="${c}" stroke-width="3.500"/>`; }).join("")}${extra || ""}<rect x="56" y="18" width="148" height="24" rx="4" fill="${jacket}" stroke="${INK}"/></svg>`;
  const pairs = ["#e08a00", "#f3c27a", "#1f7a4d", "#8cc9a8", "#1668c7", "#8fb9e8", "#7a4a26", "#c7a184"];
  const cable = {
    phone: wire("#d9dde2", ["#d2452c", "#1f7a4d", "#e8b800", "#222"]),
    coax: wire("#2b2f35", [], `<path d="M6 30h52M202 30h52" stroke="#c98a00" stroke-width="3.500"/><path d="M24 30h34M202 30h34" stroke="#f4f6f8" stroke-width="12"/><path d="M42 30h16M202 30h16" stroke="#98a3af" stroke-width="16" stroke-dasharray="3 2"/>`),
    utp: wire("#4a8fd8", pairs)
  };
  const row = (n, svg, text, vi) => `<div class="sim-bench"><div class="sim-bench-c"><b>Cable ${n}</b>${svg}<div><span class="en-t">${text}</span><span class="vi-t">${vi}</span></div></div><div><small>End of the cable</small>{{d:c${n}}}</div><div><small>Tool</small>{{d:t${n}}}</div></div>`;
  const ov = (x, y, id, w) => `<div class="sim-ov" style="left:${x}%;top:${y}%${w ? ";width:" + w + "%" : ""}">{{d:${id}}}</div>`;
  const port = (x, y, t, c) => `<rect x="${x}" y="${y}" width="26" height="22" rx="2" fill="${c || INK}"/><text x="${x + 13}" y="${y + 37}" text-anchor="middle" font-size="12">${t}</text>`;

  SIMS.push({
    core: "Core 1", obj: "3.2", minutes: 8, title: "Cable the new travel agency office",
    q: `<p>A travel agency is opening a small office. Finish both steps.</p><ul><li><b>Bench:</b> choose what goes on the end of each cable, and the tool that attaches it.</li><li><b>Office:</b> choose the cable that plugs into each marked port. Internet arrives over a <b>DSL</b> line. The warehouse is <b>300 m</b> away.</li></ul>`,
    vi: `<p>Một đại lý du lịch mở văn phòng nhỏ. Làm cả hai bước.</p><ul><li><b>Bench:</b> chọn đầu nối cho từng sợi cáp và dụng cụ để gắn đầu nối đó.</li><li><b>Office:</b> chọn loại cáp cắm vào từng cổng có dấu hỏi. Internet đi qua đường DSL. Nhà kho cách 300 m.</li></ul>`,
    chips: {
      conn: [{ id: "RJ11 plug", svg: conn.rj11 }, { id: "RJ45 plug", svg: conn.rj45 }, { id: "F-type", svg: conn.f }, { id: "Keystone jack", svg: conn.keystone }, { id: "LC", svg: conn.lc }],
      tool: [{ id: "Modular crimper", svg: tool.crimp }, { id: "Compression tool", svg: tool.comp }, { id: "Punchdown tool", svg: tool.punch }, { id: "Toner probe", svg: tool.toner }],
      cab: [{ id: "Phone cable (RJ11)", svg: conn.rj11 }, { id: "Ethernet cable (RJ45)", svg: conn.rj45 }, { id: "Coaxial cable (F-type)", svg: conn.f }, { id: "Fiber cable (LC)", svg: conn.lc }]
    },
    tabs: [
      { name: "Step 1 · Bench", html: `<div class="sim-palbox"><b>Connectors</b>{{p:conn}}<b>Tools</b>{{p:tool}}</div>` +
        row("A", cable.phone, "Four wires. Plugs into the DSL modem.", "Bốn sợi dây. Cắm vào modem DSL.") +
        row("B", cable.coax, "Solid copper core. Screws onto the TV.", "Lõi đồng đặc. Vặn vào ti vi.") +
        row("C", cable.utp, "Four twisted pairs. Plugs into a laptop dock.", "Bốn cặp xoắn. Cắm vào dock của laptop.") +
        row("D", cable.utp, "Four twisted pairs. Ends inside a wall plate, as a socket.", "Bốn cặp xoắn. Kết thúc trong ổ âm tường, dạng ổ cắm.") },
      { name: "Step 2 · Office", html: `<div class="sim-palbox"><b>Cables</b>{{p:cab}}</div><div class="sim-scroll"><div class="sim-scene" style="aspect-ratio:900/500">
        <svg viewBox="0 0 900 500" font-family="sans-serif" fill="${INK}">
          <rect width="900" height="500" fill="#eef3f8"/><rect y="450" width="900" height="50" fill="#d8cdbd"/>
          <rect x="20" y="60" width="120" height="110" rx="6" fill="#fff" stroke="${INK}"/><text x="80" y="82" text-anchor="middle" font-size="14" font-weight="700">Wall · DSL line</text>${port(67, 96, "")}
          <rect x="20" y="270" width="120" height="110" rx="6" fill="#fff" stroke="${INK}"/><text x="80" y="292" text-anchor="middle" font-size="14" font-weight="700">Wall · cable TV</text><circle cx="80" cy="318" r="12" fill="#c6ccd3" stroke="${INK}"/><circle cx="80" cy="318" r="3" fill="#c98a00"/>
          <rect x="195" y="60" width="190" height="110" rx="10" fill="#cfd8e2" stroke="${INK}"/><text x="290" y="82" text-anchor="middle" font-size="14" font-weight="700">DSL modem</text>${port(225, 96, "Line")}${port(329, 96, "Ethernet")}
          <rect x="440" y="60" width="200" height="110" rx="10" fill="#b9c8d8" stroke="${INK}"/><text x="540" y="82" text-anchor="middle" font-size="14" font-weight="700">Router</text>${port(470, 96, "WAN")}${port(584, 96, "LAN 1")}
          <path d="M460 60l-8-34M620 60l8-34" stroke="${INK}" stroke-width="5"/>
          <rect x="690" y="60" width="195" height="110" rx="4" fill="#44546a" stroke="${INK}"/><g fill="#fff"><text x="787" y="82" text-anchor="middle" font-size="14" font-weight="700">Switch</text><text x="733" y="133" text-anchor="middle" font-size="12">Port 1</text><text x="838" y="133" text-anchor="middle" font-size="12">SFP+</text></g><rect x="720" y="96" width="26" height="22" fill="#111"/><rect x="820" y="98" width="36" height="18" fill="#111" stroke="#cfd8e2"/>
          <rect x="195" y="265" width="210" height="125" rx="6" fill="#1b2430"/><rect x="205" y="275" width="190" height="85" fill="#3b7dbd"/><text x="300" y="322" text-anchor="middle" font-size="15" fill="#fff" font-weight="700">Lobby TV</text><path d="M300 390v30M260 422h80" stroke="${INK}" stroke-width="6"/><circle cx="222" cy="376" r="8" fill="#c6ccd3"/>
          <rect x="500" y="250" width="120" height="180" rx="6" fill="#aeb8c4" stroke="${INK}"/><text x="560" y="274" text-anchor="middle" font-size="14" font-weight="700">Reservation PC</text><circle cx="560" cy="310" r="22" fill="none" stroke="${INK}" stroke-width="3"/>${port(547, 346, "NIC")}
          <rect x="690" y="250" width="195" height="180" fill="#e3d3b8" stroke="${INK}"/><path d="M680 252L787 205l108 47z" fill="#a4563c"/><text x="787" y="345" text-anchor="middle" font-size="14" font-weight="700">Warehouse, 300 m</text>
          <path d="M838 172v35" stroke="#e8b800" stroke-width="4" stroke-dasharray="7 5"/>
        </svg>
        ${ov(8.9, 29, "wall")}${ov(26.4, 29, "mline")}${ov(38, 29, "mlan")}${ov(53.6, 29, "rwan")}${ov(66.4, 29, "rlan")}${ov(81.5, 29, "sw1")}${ov(93.1, 29, "sfp")}${ov(8.9, 70, "tvwall")}${ov(24.6, 78, "tv")}${ov(62.2, 78, "pc")}
      </div></div>` }
    ],
    answers: {
      cA: { kind: "conn", label: "Cable A, connector", a: "RJ11 plug", why: "Dây điện thoại 4 lõi (2 cặp) dùng RJ11, nhỏ hơn RJ45. Đường DSL đi trên dây điện thoại." },
      tA: { kind: "tool", obj: "2.8", label: "Cable A, tool", a: "Modular crimper", why: "Kềm bấm (crimper) ép các chân đồng của đầu RJ11 hoặc RJ45 xuống dây." },
      cB: { kind: "conn", label: "Cable B, connector", a: "F-type", why: "Cáp đồng trục vặn ren vào ti vi hoặc cable modem bằng F-type." },
      tB: { kind: "tool", obj: "2.8", label: "Cable B, tool", a: "Compression tool", why: "F-type được ép bằng kềm nén cho cáp đồng trục. Kềm bấm RJ45 không ép được loại đầu này." },
      cC: { kind: "conn", label: "Cable C, connector", a: "RJ45 plug", why: "Bốn cặp xoắn (8 sợi), cắm vào thiết bị: đầu RJ45." },
      tC: { kind: "tool", obj: "2.8", label: "Cable C, tool", a: "Modular crimper", why: "Đầu cắm (plug) thì bấm bằng crimper." },
      cD: { kind: "conn", label: "Cable D, connector", a: "Keystone jack", why: "Đầu nằm trong tường, dạng ổ cắm, là keystone jack." },
      tD: { kind: "tool", obj: "2.8", label: "Cable D, tool", a: "Punchdown tool", why: "Ổ âm tường và patch panel thì nhấn dây bằng punchdown. Nhớ: plug → crimper, jack → punchdown." },
      wall: { kind: "cab", label: "Wall DSL jack", a: "Phone cable (RJ11)", why: "DSL dùng chung dây điện thoại." },
      mline: { kind: "cab", label: "DSL modem, Line port", a: "Phone cable (RJ11)", why: "Đầu kia của sợi cáp từ ổ tường DSL." },
      mlan: { kind: "cab", label: "DSL modem, Ethernet port", a: "Ethernet cable (RJ45)", why: "Từ modem sang router là Ethernet." },
      rwan: { kind: "cab", label: "Router, WAN port", a: "Ethernet cable (RJ45)", why: "Cổng WAN nhận Internet từ modem." },
      rlan: { kind: "cab", label: "Router, LAN 1 port", a: "Ethernet cable (RJ45)", why: "Cổng LAN nối xuống switch." },
      sw1: { kind: "cab", label: "Switch, port 1", a: "Ethernet cable (RJ45)", why: "Đầu kia của sợi cáp từ router." },
      sfp: { kind: "cab", label: "Switch, SFP+ port to the warehouse", a: "Fiber cable (LC)", why: "Cáp đồng Ethernet chỉ đi tối đa 100 m. Xa 300 m thì dùng cáp quang, module SFP+ dùng đầu LC." },
      tvwall: { kind: "cab", label: "Wall cable TV outlet", a: "Coaxial cable (F-type)", why: "Truyền hình cáp dùng cáp đồng trục." },
      tv: { kind: "cab", label: "Lobby TV input", a: "Coaxial cable (F-type)", why: "Đầu kia của sợi cáp truyền hình." },
      pc: { kind: "cab", label: "Reservation PC, NIC", a: "Ethernet cable (RJ45)", why: "Card mạng có dây của PC dùng RJ45." }
    }
  });

  // ---------- 2. display and mobile ----------
  const issue = ["Failed backlight", "Burn-in", "Keystone distortion", "Overheating", "Wrong input source", "Swollen battery", "Blocked charging port", "Incorrect resolution", "Dead pixels", "Failed digitizer"];
  const fix = ["Replace the display assembly", "Replace the panel and rotate the content", "Straighten the projector or adjust keystone", "Clean the air filter and vents", "Select the correct input", "Stop using the device and replace the battery", "Remove the debris from the port", "Set the native resolution", "Update the BIOS", "Replace the graphics card"];
  const first = (a, x) => [x, ...a.filter((v) => v !== x)];
  const mon = (inner, bg) => `<svg viewBox="0 0 200 140"><rect x="10" y="6" width="180" height="104" rx="6" fill="#1b2430"/><rect x="18" y="14" width="164" height="88" fill="${bg}"/>${inner}<path d="M100 110v16M66 130h68" stroke="#1b2430" stroke-width="8"/></svg>`;
  const lap = (inner, bg) => `<svg viewBox="0 0 200 140"><rect x="30" y="6" width="140" height="94" rx="6" fill="#1b2430"/><rect x="37" y="13" width="126" height="80" fill="${bg}"/>${inner}<path d="M14 104h172l10 20H4z" fill="#8d99a6"/><path d="M34 109h132M30 115h140" stroke="#44546a" stroke-width="3" stroke-dasharray="6 3"/></svg>`;
  const proj = (shape, inner) => `<svg viewBox="0 0 200 140"><path d="M14 8h172" stroke="${INK}" stroke-width="7"/><rect x="20" y="12" width="160" height="96" fill="#fff" stroke="${INK}"/><path d="${shape}" fill="#3b9ea8"/>${inner}<path d="M100 108v14" stroke="${INK}" stroke-width="3"/></svg>`;
  const phone = (inner) => `<svg viewBox="0 0 200 140">${inner}</svg>`;
  const mountains = `<path d="M50 92l34-40 22 24 18-16 26 32z" fill="#1f6b58"/>`;
  const pics = {
    a: [lap(`<g opacity=".28" fill="#8fb9e8"><rect x="46" y="22" width="20" height="16"/><rect x="46" y="46" width="20" height="16"/><rect x="80" y="26" width="70" height="46"/></g>`, "#0a0d12"), "Laptop. The fan runs. With a flashlight you can just see the desktop icons.", "Laptop. Quạt vẫn quay. Soi đèn pin thì thấy mờ mờ biểu tượng trên màn hình.", "Failed backlight", "Replace the display assembly", "Vẫn có hình nhưng không có ánh sáng phía sau, nên hỏng đèn nền. Đèn nền nằm trong cụm màn hình.", "5.3"],
    b: [mon(`<text x="100" y="42" text-anchor="middle" font-size="13" fill="#20415f">Monthly report</text><path d="M34 88V70M56 88V60M78 88V66" stroke="#1668c7" stroke-width="10"/><g opacity=".22"><circle cx="146" cy="72" r="20" fill="none" stroke="#000" stroke-width="7"/><text x="146" y="77" text-anchor="middle" font-size="9" font-weight="700">GATE 4</text></g>`, "#f1f5f9"), "Monitor. It showed an airport sign for two years. The sign still shows faintly over every program.", "Màn hình. Đã chiếu bảng báo ở sân bay hai năm. Hình bảng đó vẫn hiện mờ trên mọi chương trình.", "Burn-in", "Replace the panel and rotate the content", "Hình tĩnh để quá lâu thì in vết vĩnh viễn (burn-in). Không sửa bằng cài đặt được; thay tấm nền và đổi nội dung luân phiên để không bị lại.", "5.3"],
    c: [proj("M62 18h76l36 84H26z", `<text x="100" y="68" text-anchor="middle" font-size="16" fill="#fff" font-weight="700">Q3 plan</text>`), "Projector. It was moved to a low side table before the meeting.", "Máy chiếu. Vừa được dời xuống bàn thấp trước giờ họp.", "Keystone distortion", "Straighten the projector or adjust keystone", "Hình bị hình thang vì máy chiếu không vuông góc với màn. Kê lại máy hoặc chỉnh keystone.", "5.3"],
    d: [proj("M24 16h152v88H24z", `<rect x="24" y="16" width="152" height="88" fill="#10151c"/><rect x="72" y="50" width="56" height="20" rx="4" fill="#d2452c"/><text x="100" y="65" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">TEMP</text>`), "Projector. It turns off after 25 minutes. It works again after a rest. Dust covers the intake.", "Máy chiếu. Chạy 25 phút thì tắt. Để nghỉ thì chạy lại. Bụi phủ kín cửa hút gió.", "Overheating", "Clean the air filter and vents", "Tắt sau một lúc rồi chạy lại khi nguội, kèm đèn TEMP: quá nhiệt. Vệ sinh lưới lọc và khe gió trước khi nghĩ tới thay đèn.", "5.3"],
    e: [mon(`<text x="100" y="54" text-anchor="middle" font-size="16" fill="#fff" font-weight="700">HDMI 2</text><text x="100" y="74" text-anchor="middle" font-size="13" fill="#fff">No signal</text>`, "#0a0d12"), "Monitor. The PC is on. Its cable goes to the DisplayPort input of the monitor.", "Màn hình. PC đang chạy. Cáp của PC cắm vào cổng DisplayPort của màn hình.", "Wrong input source", "Select the correct input", "Màn hình đang chờ tín hiệu ở HDMI 2, còn PC cắm DisplayPort. Chọn đúng nguồn vào bằng nút trên màn hình.", "5.3"],
    f: [phone(`<rect x="60" y="16" width="26" height="108" rx="8" fill="#1b2430"/><path d="M88 18q34 52 0 106" fill="#b9c2cc" stroke="${INK}" stroke-width="2"/><path d="M140 30l-22 14M146 70h-24M140 110l-22-14" stroke="#d2452c" stroke-width="3"/>`), "Phone, side view. The back cover is lifting away from the frame.", "Điện thoại nhìn ngang. Nắp lưng đang bong khỏi khung.", "Swollen battery", "Stop using the device and replace the battery", "Nắp lưng bị đẩy lên là pin phồng, có nguy cơ cháy. Ngừng dùng, ngừng sạc, thay pin và mang pin cũ đi tái chế.", "5.4"],
    g: [phone(`<rect x="66" y="-40" width="68" height="110" rx="10" fill="#1b2430"/><rect x="72" y="-40" width="56" height="98" fill="#3b7dbd"/><rect x="88" y="61" width="24" height="7" rx="3" fill="#a08a66"/><rect x="90" y="88" width="20" height="12" rx="2" fill="#b9c2cc" stroke="${INK}"/><path d="M100 100q0 30 40 34" stroke="${INK}" stroke-width="6" fill="none"/>`), "Phone. It charges on a wireless pad, but the cable will not click in all the way.", "Điện thoại. Sạc không dây được, nhưng cáp cắm không vào hết, không có tiếng tách.", "Blocked charging port", "Remove the debris from the port", "Sạc không dây được nên pin còn tốt. Cáp không vào hết vì xơ vải, bụi trong cổng.", "5.4"],
    h: [mon(`<rect x="18" y="14" width="164" height="88" fill="#f1f5f9"/><g filter="url(#simblur)"><text x="100" y="50" text-anchor="middle" font-size="22" font-weight="700" fill="#20415f">Invoice</text><text x="100" y="78" text-anchor="middle" font-size="17" fill="#20415f">Total 1,280</text></g><defs><filter id="simblur"><feGaussianBlur stdDeviation="1.5"/></filter></defs>`, "#f1f5f9"), "Monitor. The panel is 2560 × 1440. Windows is set to 1366 × 768. Text looks large and soft.", "Màn hình. Tấm nền 2560 × 1440. Windows đang để 1366 × 768. Chữ to và nhoè.", "Incorrect resolution", "Set the native resolution", "Chạy thấp hơn độ phân giải gốc thì màn hình phải phóng hình lên nên nhoè. Đặt lại đúng độ phân giải gốc (native).", "5.3"]
  };
  const ans2 = {}; let cards = "";
  Object.keys(pics).forEach((k, i) => {
    const [svg, en, vi, is, fx, why, obj] = pics[k], n = "Device " + (i + 1);
    cards += `<div class="sim-card">${svg}<b>${n}</b><p><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p><small>Issue</small>{{s:i${k}}}<small>Solution</small>{{s:x${k}}}</div>`;
    ans2["i" + k] = { label: n + ", issue", obj, a: is, opts: first(issue, is), why };
    ans2["x" + k] = { label: n + ", solution", obj, a: fx, opts: first(fix, fx) };
  });
  SIMS.push({
    core: "Core 1", obj: "5.3", minutes: 7, title: "Repair counter: displays and phones",
    q: `<p>Eight devices are waiting at the repair counter. Read each note and look at each picture. Then select the issue and the <b>best</b> solution. Some choices are not used.</p>`,
    vi: `<p>Tám thiết bị đang chờ ở quầy sửa. Đọc ghi chú và nhìn hình, rồi chọn lỗi và cách xử lý <b>tốt nhất</b>. Có lựa chọn không dùng đến.</p>`,
    tabs: [{ name: "Counter", html: `<div class="sim-cards">${cards}</div>` }], answers: ans2
  });

  // ---------- 3. PC hardware ----------
  const hot = (x, y, show, text) => `<button type="button" class="sim-hot" style="left:${x}%;top:${y}%" data-show="${show}">${text}</button>`;
  const tower = `<svg viewBox="0 0 560 400"><rect width="560" height="400" fill="#eef3f8"/><rect x="60" y="20" width="440" height="360" rx="10" fill="#c3ccd6" stroke="${INK}" stroke-width="3"/><rect x="80" y="40" width="400" height="320" fill="#2b3644"/>
    <rect x="96" y="56" width="250" height="210" rx="4" fill="#1f6b58" stroke="#0f3d32"/><rect x="170" y="86" width="60" height="60" fill="#c6ccd3" stroke="${INK}"/><rect x="180" y="96" width="40" height="40" fill="#e8eef5"/>
    <path d="M262 74v110M276 74v110M290 74v110M304 74v110" stroke="#0a0d12" stroke-width="8"/><path d="M276 74v110M304 74v110" stroke="#5fc08f" stroke-width="6"/>
    <rect x="96" y="206" width="236" height="34" rx="3" fill="#44546a" stroke="#0a0d12"/><circle cx="150" cy="223" r="13" fill="#8d99a6"/><circle cx="210" cy="223" r="13" fill="#8d99a6"/><circle cx="270" cy="223" r="13" fill="#8d99a6"/>
    <rect x="96" y="286" width="150" height="62" rx="4" fill="#98a3af" stroke="${INK}"/><circle cx="140" cy="317" r="22" fill="#44546a"/><path d="M185 304h46M185 317h46M185 330h46" stroke="#44546a" stroke-width="4"/>
    <rect x="380" y="52" width="84" height="200" rx="4" fill="#44546a" stroke="#0a0d12"/><circle cx="422" cy="102" r="36" fill="#8d99a6"/><circle cx="422" cy="200" r="36" fill="#8d99a6"/><path d="M200 116C300 30 330 40 384 80M200 126C300 300 350 260 384 230" stroke="#0a0d12" stroke-width="8" fill="none"/>
    <rect x="360" y="286" width="104" height="30" rx="3" fill="#c6ccd3" stroke="${INK}"/></svg>`;
  const tbl = (rows) => `<table class="sim-t">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table>`;
  const parts = [["board", 17.5, 60, "Motherboard"], ["cpu", 35.700, 29, "CPU"], ["ram", 51, 40, "Memory"], ["gpu", 38, 55.500, "Video card"], ["psu", 30, 79, "Power supply"], ["cool", 75.300, 38, "Liquid cooler"], ["ssd", 73.500, 75, "Storage"], ["bios", 88, 6, "Monitor / BIOS"]];
  const comps = ["Liquid cooler", "Power supply", "Memory", "Video card", "CPU", "Storage", "Motherboard"];
  const causes = ["The coolant pump is not running", "The wattage is too low for the load", "The module type is not supported", "The drive is failing", "The thermal limit is set too low", "The firmware is out of date"];
  const fixes = ["Reconnect the pump, or replace the cooler", "Install a higher-wattage power supply", "Install unbuffered DDR4 modules", "Install a larger case fan", "Update the motherboard firmware", "Replace the CPU with a faster model", "Run chkdsk on the SSD"];
  const caseTab = (k, name, en, vi, spec) => ({ name, html: `<p class="sim-ticket"><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p><div class="sim-two"><div class="sim-scroll"><div class="sim-scene sim-pc" style="aspect-ratio:560/400">${tower}${parts.map((p) => hot(p[1], p[2], k + p[0], p[3])).join("")}</div></div>
    <div class="sim-panel"><p class="sim-info" data-panel="none">Click a part to read its details.<br><i>Bấm một linh kiện để xem thông số.</i></p>${parts.map((p) => `<div class="sim-info" data-panel="${k + p[0]}" hidden><b>${p[3]}</b>${tbl(spec[p[0]])}</div>`).join("")}</div></div>
    <div class="sim-form"><label>Component at fault {{s:${k}w}}</label><label>Cause {{s:${k}c}}</label><label>Resolution {{s:${k}r}}</label></div>` });
  const good = {
    board: [["Socket", "LGA1700"], ["Memory", "DDR4 UDIMM, non-ECC, max 64 GB"], ["Form factor", "ATX"], ["Firmware", "Current version"]],
    cpu: [["Model", "8-core, 3.6 GHz"], ["Power", "125 W"], ["Overclocking", "Off"]],
    ram: [["Installed", "2 × 16 GB DDR4-3200 UDIMM"], ["ECC", "No"], ["Last test", "Pass"]],
    gpu: [["Power", "160 W"], ["Fans", "Spinning"], ["Driver", "Current"]],
    psu: [["Rating", "750 W, 80 Plus Gold"], ["Load at full use", "About 390 W"], ["12 V rail", "12.05 V"]],
    cool: [["Radiator", "240 mm"], ["Fans", "1,450 rpm"], ["Pump", "2,700 rpm"]],
    ssd: [["Type", "1 TB NVMe SSD"], ["SMART status", "Good, 96% life left"], ["Free space", "412 GB"]],
    bios: [["CPU temperature, idle", "38 °C"], ["CPU temperature, full load", "71 °C"], ["Event log", "No errors"]]
  };
  const c3 = (k, n, w, c, r, why) => ({
    [k + "w"]: { label: n + ", component", a: w, opts: first(comps, w), why },
    [k + "c"]: { label: n + ", cause", a: c, opts: first(causes, c) },
    [k + "r"]: { label: n + ", resolution", a: r, opts: first(fixes, r) }
  });
  SIMS.push({
    core: "Core 1", obj: "5.1", minutes: 9, title: "Three workstations, three faults",
    q: `<p>Three workstations use the same case and motherboard. Open each PC tab and click the parts to read their details. For each PC, select the component at fault, the cause, and the resolution.</p>`,
    vi: `<p>Ba máy trạm dùng cùng loại vỏ và bo mạch chủ. Mở từng tab PC, bấm vào linh kiện để đọc thông số. Với mỗi máy, chọn linh kiện gây lỗi, nguyên nhân và cách xử lý.</p>`,
    tabs: [
      caseTab("a", "PC 1 · Architect", "“Rendering starts fast, then gets very slow after two minutes. Twice the PC turned off by itself. I changed nothing.”", "“Lúc đầu dựng hình nhanh, hai phút sau thì rất chậm. Hai lần máy tự tắt. Tôi không thay đổi gì.”",
        { ...good, cool: [["Radiator", "240 mm"], ["Fans", "1,900 rpm (maximum)"], ["Pump", "0 rpm"]], cpu: [["Model", "8-core, 3.6 GHz"], ["Speed now", "0.8 GHz (throttled)"], ["Overclocking", "Off"]], bios: [["CPU temperature, idle", "79 °C"], ["CPU temperature, full load", "101 °C"], ["Event log", "Thermal shutdown × 2"]] }),
      caseTab("b", "PC 2 · Game tester", "“Since the new video card went in, the PC turns off the moment a 3D game starts. On the desktop it is fine all day.”", "“Từ khi lắp card màn hình mới, cứ mở game 3D là máy tắt ngay. Chỉ dùng ở desktop thì cả ngày không sao.”",
        { ...good, gpu: [["Installed", "Yesterday"], ["Power", "320 W"], ["Temperature at shutdown", "52 °C"], ["Driver", "Current"]], psu: [["Rating", "450 W"], ["Load at full use", "About 540 W"], ["12 V rail at shutdown", "10.9 V"]], bios: [["CPU temperature, idle", "37 °C"], ["CPU temperature at shutdown", "58 °C"], ["Event log", "Unexpected power loss × 6"]] }),
      caseTab("c", "PC 3 · Accountant", "“I fitted two memory modules from an old server. Now the fans spin, but it beeps and the screen stays black.”", "“Tôi lắp hai thanh RAM lấy từ server cũ. Giờ quạt quay nhưng máy kêu bíp và màn hình đen.”",
        { ...good, ram: [["Installed", "2 × 32 GB DDR4-2666"], ["Type", "Registered (RDIMM), ECC"], ["Seated", "Yes, both latches closed"]], bios: [["Screen", "No display"], ["Beep code", "Memory not detected"], ["Status light", "DRAM (amber)"]] })
    ],
    answers: {
      ...c3("a", "PC 1", "Liquid cooler", "The coolant pump is not running", "Reconnect the pump, or replace the cooler", "Quạt két nước vẫn quay hết cỡ nhưng bơm 0 rpm, nên nước không chạy. CPU lên 101 °C thì tự giảm xung (throttle) rồi tắt."),
      ...c3("b", "PC 2", "Power supply", "The wattage is too low for the load", "Install a higher-wattage power supply", "Tải tối đa khoảng 540 W mà nguồn chỉ 450 W, đường 12 V tụt còn 10,9 V (cho phép ±5%, tức thấp nhất 11,4 V). Nhiệt độ bình thường nên không phải quá nhiệt."),
      ...c3("c", "PC 3", "Memory", "The module type is not supported", "Install unbuffered DDR4 modules", "Bo mạch chỉ nhận UDIMM non-ECC. RAM server là RDIMM: cắm vừa khe DDR4 nhưng máy không POST.")
    }
  });

  // ---------- 4. laser printer ----------
  const prn = ["Pickup roller", "Toner cartridge", "Imaging drum", "Transfer roller", "Fuser", "Duplexer"];
  const psvg = {
    "Pickup roller": `<svg viewBox="0 0 44 30"><rect x="4" y="9" width="36" height="12" rx="6" fill="#30343a"/><path d="M12 9v12M20 9v12M28 9v12" stroke="#777"/></svg>`,
    "Toner cartridge": `<svg viewBox="0 0 44 30"><path d="M4 8h36l-4 15H8z" fill="#30343a"/><rect x="14" y="4" width="16" height="4" fill="#8d99a6"/></svg>`,
    "Imaging drum": `<svg viewBox="0 0 44 30"><rect x="3" y="7" width="38" height="16" rx="8" fill="#1f8a6b"/><path d="M8 11h28" stroke="#9fe0cb" stroke-width="2"/></svg>`,
    "Transfer roller": `<svg viewBox="0 0 44 30"><rect x="8" y="10" width="28" height="10" rx="5" fill="#8d99a6"/><path d="M1 15h7M36 15h7" stroke="${INK}" stroke-width="3"/></svg>`,
    "Fuser": `<svg viewBox="0 0 44 30"><rect x="4" y="3" width="36" height="11" rx="5" fill="#d2452c"/><rect x="4" y="16" width="36" height="11" rx="5" fill="#e08a00"/></svg>`,
    "Duplexer": `<svg viewBox="0 0 44 30"><path d="M8 9h20a7 7 0 010 14H12" fill="none" stroke="#1668c7" stroke-width="4"/><path d="M14 17l-7 6 7 6" fill="#1668c7"/></svg>`
  };
  const sheet = (inner) => `<svg viewBox="0 0 120 150"><rect x="6" y="4" width="108" height="142" fill="#fff" stroke="${INK}"/>${inner}</svg>`;
  const lines = (c, o) => [22, 36, 50, 64, 78, 92, 106, 120].map((y, i) => `<path d="M18 ${y}h${i % 3 === 2 ? 56 : 84}" stroke="${c}" stroke-width="5" opacity="${o || 1}"/>`).join("");
  const pfix = ["Replace the fuser", "Replace the imaging drum", "Clean or replace the pickup roller", "Replace the toner cartridge", "Clear and reseat the duplexer", "Run a color calibration", "Reinstall the printer driver"];
  const prob = {
    a: [sheet(lines("#30343a") + `<path d="M20 58q30 30 80 6" stroke="#777" stroke-width="16" opacity=".45" fill="none"/>`), "The text wipes off with a finger.", "Lấy tay quệt là chữ lem ra.", "Fuser", "Replace the fuser", "Mực chưa được nung chảy vào giấy, nên bộ sấy (fuser) hỏng hoặc không đủ nóng."],
    b: [sheet(lines("#30343a") + `<g fill="#000"><circle cx="88" cy="28" r="6"/><circle cx="88" cy="76" r="6"/><circle cx="88" cy="124" r="6"/></g>`), "The same black dot repeats every 75 mm. Service manual, distance of one turn: drum 75 mm, fuser roller 94 mm, transfer roller 51 mm.", "Một chấm đen lặp lại mỗi 75 mm. Sổ tay kỹ thuật ghi quãng đường một vòng quay: trống 75 mm, con lăn fuser 94 mm, con lăn transfer 51 mm.", "Imaging drum", "Replace the imaging drum", "Vết lặp lại cách nhau 75 mm, đúng bằng chu vi của trống, nên bề mặt trống bị xước. Đo khoảng cách vết lặp là cách tìm ra con lăn hỏng."],
    c: [`<svg viewBox="0 0 120 150"><rect x="8" y="30" width="104" height="90" rx="6" fill="#cfd8e2" stroke="${INK}"/><rect x="18" y="42" width="84" height="30" fill="#10151c"/><text x="60" y="55" text-anchor="middle" font-size="10" fill="#8ff0b0">Tray 2</text><text x="60" y="67" text-anchor="middle" font-size="10" fill="#8ff0b0">No paper feed</text><path d="M18 88h84M18 100h84" stroke="${INK}" stroke-width="5"/></svg>`, "Tray 2 is full of good paper but nothing moves. Tray 1 prints well.", "Khay 2 đầy giấy tốt nhưng giấy không chạy. Khay 1 in bình thường.", "Pickup roller", "Clean or replace the pickup roller", "Chỉ một khay không kéo giấy: con lăn kéo giấy của khay đó bị mòn hoặc bẩn."],
    d: [sheet(lines("#30343a", ".22")), "Every page is evenly pale. The supplies page says 1%.", "Mọi trang đều nhạt đều. Trang báo vật tư ghi còn 1%.", "Toner cartridge", "Replace the toner cartridge", "Nhạt đều cả trang và vật tư còn 1%: hết mực."],
    e: [`<svg viewBox="0 0 120 150"><rect x="8" y="20" width="104" height="110" rx="6" fill="#cfd8e2" stroke="${INK}"/><path d="M22 96l14-16 12 14 14-18 12 16 14-14 10 12v16H22z" fill="#fff" stroke="${INK}"/><text x="60" y="48" text-anchor="middle" font-size="11" fill="${INK}" font-weight="700">Jam: rear</text></svg>`, "Double-sided jobs jam at the back. Single-sided jobs never jam.", "In hai mặt thì kẹt ở phía sau. In một mặt không bao giờ kẹt.", "Duplexer", "Clear and reseat the duplexer", "Chỉ lỗi khi in hai mặt nên khoanh vùng vào duplexer, bộ phận lật giấy."]
  };
  const ans4 = {}, pw = { n1: ["Pickup roller", "kéo từng tờ giấy ra khỏi khay."], n2: ["Toner cartridge", "chứa mực bột và cấp mực cho trống."], n3: ["Imaging drum", "nhận hình ảnh từ tia laser rồi hút mực vào đúng chỗ."], n4: ["Transfer roller", "nằm dưới giấy, tích điện để kéo mực từ trống xuống giấy."], n5: ["Fuser", "dùng nhiệt và lực ép để nung mực dính vào giấy, nằm cuối đường đi của giấy."], n6: ["Duplexer", "lật giấy và đưa ngược lại để in mặt sau."] };
  Object.keys(pw).forEach((k) => { ans4[k] = { kind: "part", obj: "3.8", label: "Printer position " + k[1], a: pw[k][0], why: pw[k][0] + " " + pw[k][1] }; });
  let sheets = "";
  Object.keys(prob).forEach((k, i) => {
    const [svg, en, vi, p, f, why] = prob[k], n = "Report " + (i + 1);
    sheets += `<div class="sim-card">${svg}<b>${n}</b><p><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p><small>Faulty part</small>{{s:p${k}}}<small>Action</small>{{s:f${k}}}</div>`;
    ans4["p" + k] = { label: n + ", part", a: p, opts: first(prn, p), why };
    ans4["f" + k] = { label: n + ", action", a: f, opts: first(pfix, f) };
  });

  // Outside view: exam pictures often show only the closed printer, so practise "which door leads to which part".
  const doors = ["A · Front cover", "B · Rear door, upper", "C · Rear slot, lower", "D · Tray 2", "E · Control panel"];
  const jobs = [["Replace the toner cartridge", 0, "Hộp mực là thứ thay thường xuyên nhất nên nằm ngay sau nắp trước."], ["Remove paper stuck at the fuser", 1, "Fuser ở cuối đường giấy, ngay trước khe ra, nên vào từ cửa sau phía trên. Tắt máy và chờ nguội trước khi chạm vào."], ["Take out the duplexer", 2, "Khối in hai mặt nằm phía sau, bên dưới, chỗ giấy quay ngược lại."], ["Clean the pickup roller of tray 2", 3, "Mỗi khay có con lăn kéo giấy riêng, kéo khay ra là thấy."], ["Print the usage and supplies page", 4, "Trang báo số bản in và vật tư in từ menu trên bảng điều khiển, không cần mở máy."]];
  const tagAt = (x, y, t) => `<circle cx="${x}" cy="${y}" r="16" fill="#1668c7" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${t}</text>`;
  const outsideTab = { name: "Step 3 · Outside view", html: `<p><span class="en-t">The covers are closed. For each job, select where you go first.</span><span class="vi-t">Các nắp đang đóng. Với mỗi việc, chọn chỗ bạn cần mở hoặc thao tác đầu tiên.</span></p><div class="sim-scroll"><div class="sim-scene" style="aspect-ratio:900/380"><svg viewBox="0 0 900 380" font-family="sans-serif" fill="${INK}"><rect width="900" height="380" fill="#eef3f8"/><rect y="345" width="900" height="35" fill="#d8cdbd"/>
    <text x="230" y="28" text-anchor="middle" font-size="16" font-weight="700">Front</text><path d="M90 70q140-34 280 0v275H90z" fill="#e6e9ed" stroke="${INK}" stroke-width="2"/><path d="M130 66q90-18 180 0l-14 16H146z" fill="#b9c2cc"/><rect x="300" y="84" width="58" height="34" rx="4" fill="#1b2430"/><rect x="306" y="90" width="28" height="20" fill="#8fb9e8"/><circle cx="346" cy="100" r="5" fill="#41d77f"/>
    <rect x="104" y="126" width="252" height="92" rx="6" fill="#f7f8fa" stroke="${INK}"/><path d="M205 208h50" stroke="#8d99a6" stroke-width="6"/>
    <rect x="104" y="226" width="252" height="50" rx="4" fill="#dfe3e8" stroke="${INK}"/><text x="120" y="256" font-size="13">Tray 1</text><path d="M205 251h50" stroke="#8d99a6" stroke-width="6"/><rect x="104" y="284" width="252" height="52" rx="4" fill="#dfe3e8" stroke="${INK}"/><text x="120" y="315" font-size="13">Tray 2</text><path d="M205 310h50" stroke="#8d99a6" stroke-width="6"/>
    <text x="660" y="28" text-anchor="middle" font-size="16" font-weight="700">Back</text><path d="M520 70q140-34 280 0v275H520z" fill="#d5dae0" stroke="${INK}" stroke-width="2"/><rect x="545" y="96" width="230" height="100" rx="6" fill="#e6e9ed" stroke="${INK}"/><path d="M560 112h70M560 124h70M560 136h70M560 148h70" stroke="#8d99a6" stroke-width="4"/><path d="M640 186h40" stroke="#8d99a6" stroke-width="6"/>
    <rect x="545" y="208" width="230" height="44" rx="4" fill="#b9c2cc" stroke="${INK}"/><path d="M632 230h56" stroke="${INK}" stroke-width="5"/><rect x="560" y="284" width="26" height="22" fill="${INK}"/><rect x="600" y="286" width="22" height="18" fill="${INK}"/><path d="M720 280h36v26h-36z" fill="#1b2430"/>
    ${tagAt(128, 150, "A")}${tagAt(752, 118, "B")}${tagAt(752, 230, "C")}${tagAt(330, 310, "D")}${tagAt(366, 80, "E")}</svg></div></div><div class="sim-form">${jobs.map((j, i) => `<label>${j[0]} {{s:o${i}}}</label>`).join("")}</div>` };
  jobs.forEach(([t, i, why], n) => { ans4["o" + n] = { label: "Outside, " + t.toLowerCase(), obj: "3.8", a: doors[i], opts: first(doors, doors[i]), why }; });
  SIMS.push({
    core: "Core 1", obj: "5.6", minutes: 10, title: "The laser printer, inside and outside",
    q: `<p>You maintain the laser printer of a law office.</p><ul><li><b>Cutaway:</b> place each part at its position. The blue line is the paper path.</li><li><b>Reports:</b> select the faulty part and the action for each user report.</li><li><b>Outside view:</b> with the covers closed, select where you go for each job.</li></ul>`,
    vi: `<p>Bạn bảo trì máy in laser của một văn phòng luật.</p><ul><li><b>Cutaway:</b> đặt từng bộ phận vào đúng vị trí trong mặt cắt. Đường màu xanh là đường đi của giấy.</li><li><b>Reports:</b> chọn bộ phận hỏng và cách xử lý cho từng báo lỗi.</li><li><b>Outside view:</b> máy đang đóng nắp, chọn chỗ cần mở cho từng việc.</li></ul>`,
    chips: { part: prn.map((id) => ({ id, svg: psvg[id] })) },
    tabs: [
      { name: "Step 1 · Cutaway", html: `<div class="sim-palbox"><b>Parts</b>{{p:part}}</div><div class="sim-scroll"><div class="sim-scene" style="aspect-ratio:900/520"><svg viewBox="0 0 900 520" font-family="sans-serif" font-size="14" fill="${INK}">
        <rect width="900" height="520" fill="#eef3f8"/><path d="M90 60h700q30 0 30 30v400H60V90q0-30 30-30z" fill="#d5dde6" stroke="${INK}" stroke-width="3"/><path d="M250 60q160-50 330 0" fill="#b9c8d8" stroke="${INK}" stroke-width="2"/>
        <rect x="90" y="410" width="560" height="56" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="330" y="444" text-anchor="middle" font-weight="700">Paper tray</text>
        <path d="M650 412Q745 400 735 330Q725 290 640 290H190Q110 290 110 200Q110 90 250 84" fill="none" stroke="#1668c7" stroke-width="5"/><path d="M262 84l-20-9v18z" fill="#1668c7" transform="rotate(180 252 84)"/>
        <path d="M150 300Q150 372 260 372H600Q690 372 716 340" fill="none" stroke="#1668c7" stroke-width="3" stroke-dasharray="9 6"/>
        <circle cx="668" cy="398" r="18" fill="#30343a"/>
        <circle cx="460" cy="245" r="40" fill="#1f8a6b" stroke="${INK}" stroke-width="2"/>
        <circle cx="460" cy="312" r="18" fill="#8d99a6" stroke="${INK}" stroke-width="2"/>
        <path d="M530 150h170l-14 90H540z" fill="#30343a"/><circle cx="522" cy="226" r="14" fill="#666"/>
        <circle cx="205" cy="262" r="24" fill="#d2452c" stroke="${INK}"/><circle cx="205" cy="316" r="24" fill="#e08a00" stroke="${INK}"/>
        <rect x="300" y="100" width="130" height="44" rx="4" fill="#8d99a6" stroke="${INK}"/><text x="365" y="127" text-anchor="middle">Laser unit</text><path d="M400 144L446 206" stroke="#d2452c" stroke-width="3" stroke-dasharray="5 4"/>
        <g font-weight="700" fill="#fff" text-anchor="middle"><g fill="#1668c7"><circle cx="706" cy="428" r="13"/><circle cx="720" cy="160" r="13"/><circle cx="400" cy="232" r="13"/><circle cx="500" cy="332" r="13"/><circle cx="160" cy="250" r="13"/><circle cx="330" cy="372" r="13"/></g><text x="706" y="433">1</text><text x="720" y="165">2</text><text x="400" y="237">3</text><text x="500" y="337">4</text><text x="160" y="255">5</text><text x="330" y="377">6</text></g>
      </svg></div></div><div class="sim-legend">${[1, 2, 3, 4, 5, 6].map((n) => `<div><b>${n}</b>{{d:n${n}}}</div>`).join("")}</div>` },
      { name: "Step 2 · Reports", html: `<div class="sim-cards">${sheets}</div>` },
      outsideTab
    ], answers: ans4
  });

  // ---------- 5. RAID ----------
  const bay = (n, s) => `<div class="sim-bay ${s}"><i></i><b>Bay ${n}</b><span></span></div>`;
  const grid = (head, rows) => `<div class="sim-scroll"><table class="sim-grid"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const dh = ["Bay", "State", "Type", "Size", "Speed", "SMART", "Media errors"];
  const srv = (id, name, bays, sum, drives, log) => `<div class="sim-info" data-panel="${id}" hidden><h4>${name}</h4>${grid(["Layout", "State", "Bus", "Cache policy", "Hot spare"], [sum])}${grid(dh, drives)}<pre class="sim-log no-abbr">${log}</pre></div>`;
  const spare = ["A · 2 TB SAS HDD, 10,000 rpm", "B · 2 TB SATA HDD, 7,200 rpm", "C · 1.2 TB SAS HDD, 10,000 rpm", "D · 960 GB SATA SSD", "E · 480 GB SATA SSD", "F · 8 TB SATA HDD, 7,200 rpm"];
  SIMS.push({
    core: "Core 1", obj: "5.2", minutes: 8, title: "Server room: which drive comes out?",
    q: `<p>Users say the file server has been slow since this morning. Click each server to read its drives and log. Then complete the work order. Choose replacements that keep the original performance. The spare shelf is in the second tab.</p>`,
    vi: `<p>Người dùng báo máy chủ file chậm từ sáng nay. Bấm từng server để xem ổ đĩa và nhật ký, rồi điền phiếu công việc. Chọn ổ thay thế giữ nguyên hiệu năng ban đầu. Kệ ổ dự phòng nằm ở tab thứ hai.</p>`,
    tabs: [
      { name: "Rack", html: `<div class="sim-rack no-abbr">
        <button type="button" data-show="fs"><b>File server</b>${bay(0, "")}${bay(1, "")}${bay(2, "bad")}${bay(3, "")}</button>
        <button type="button" data-show="db"><b>Database server</b>${bay(0, "")}${bay(1, "warn")}</button>
        <button type="button" data-show="bk"><b>Backup server</b>${[0, 1, 2, 3, 4, 5].map((n) => bay(n, "")).join("")}</button></div>
        <p class="sim-info" data-panel="none">Click a server. <i>Bấm vào một server.</i></p>
        ${srv("fs", "File server", 4, ["RAID 5", "<b class='r'>Degraded</b>", "SAS", "Write back", "None"], [["0", "Online", "SAS HDD", "2 TB", "10,000 rpm", "Good", "0"], ["1", "Online", "SAS HDD", "2 TB", "10,000 rpm", "Good", "0"], ["2", "<b class='r'>Failed</b>", "SAS HDD", "2 TB", "10,000 rpm", "Failed", "1,204"], ["3", "Online", "SAS HDD", "2 TB", "10,000 rpm", "Good", "0"]], "06:12  Bay 2: unrecoverable read error\n06:14  Bay 2: drive offline\n06:14  Volume 1: degraded, parity in use for reads")}
        ${srv("db", "Database server", 2, ["RAID 1", "Optimal", "SATA", "Write through", "None"], [["0", "Online", "SATA SSD", "960 GB", "—", "Good, 88% life left", "0"], ["1", "Online", "SATA SSD", "960 GB", "—", "<b class='o'>Predictive failure, 3% life left</b>", "0"]], "02:00  Bay 1: SMART threshold exceeded (wear)\n02:00  Volume 1: optimal")}
        ${srv("bk", "Backup server", 6, ["RAID 6", "Optimal", "SATA", "Write back", "None"], [0, 1, 2, 3, 4, 5].map((n) => [n, "Online", "SATA HDD", "8 TB", "7,200 rpm", "Good", "0"]), "03:30  Patrol read complete: 0 errors\n04:10  Backup job complete: all servers, verified")}` },
      { name: "Spare shelf", html: `<div class="sim-shelf no-abbr">${spare.map((s) => `<div><i></i>${s}</div>`).join("")}</div>` },
      { name: "Work order", html: `<div class="sim-form wide"><label>Repair this server first {{s:first}}</label><label>File server: remove the drive in {{s:fbay}}</label><label>File server: install spare {{s:fsp}}</label><label>Database server: remove the drive in {{s:dbay}}</label><label>Database server: install spare {{s:dsp}}</label><label>Backup server: action {{s:bk}}</label><label>Do this before you pull any drive {{s:pre}}</label><label>More drives the file server can lose right now without data loss {{s:left}}</label><label>Usable capacity of the file server after the rebuild {{s:cap}}</label></div>` }
    ],
    answers: {
      first: { label: "Repair first", a: "File server", opts: ["File server", "Database server", "Backup server", "All three at the same time", "None, wait for the weekend"], why: "RAID 5 đang degraded, hỏng thêm một ổ là mất dữ liệu. Database server chỉ mới cảnh báo sớm." },
      fbay: { label: "File server, drive to remove", a: "Bay 2", opts: ["Bay 2", "Bay 0", "Bay 1", "Bay 3", "All bays"], why: "Rút nhầm ổ còn tốt trong RAID 5 đang degraded là mất cả mảng. Luôn đối chiếu số khay với nhật ký." },
      fsp: { label: "File server, spare", obj: "3.4", a: spare[0], opts: first(spare, spare[0]), why: "Phải cùng giao tiếp SAS, dung lượng không nhỏ hơn 2 TB, và cùng 10.000 rpm để mảng không bị chậm theo ổ chậm nhất." },
      dbay: { label: "Database server, drive to remove", a: "Bay 1", opts: ["Bay 1", "Bay 0", "Both bays", "None, the array is optimal", "Bay 2"], why: "SMART báo predictive failure thì thay chủ động khi ổ còn chạy, đừng đợi hỏng." },
      dsp: { label: "Database server, spare", obj: "3.4", a: spare[3], opts: first(spare, spare[3]), why: "RAID 1 cần ổ thay có dung lượng ít nhất bằng ổ cũ: 960 GB. Ổ 480 GB quá nhỏ, HDD thì làm chậm." },
      bk: { label: "Backup server, action", a: "No drive needs replacement", opts: ["No drive needs replacement", "Replace the drive in bay 4", "Change the layout to RAID 0", "Replace all six drives", "Turn off the patrol read"], why: "Mọi ổ đều Good, 0 lỗi. Đề hay cài một máy khoẻ để thử bạn có thay bừa không." },
      pre: { label: "Before pulling a drive", a: "Confirm that a current backup exists", opts: ["Confirm that a current backup exists", "Initialize the array again", "Format the spare drive as exFAT", "Turn off the other two servers", "Delete old files to speed up the rebuild"], why: "Lúc rebuild các ổ còn lại bị đọc liên tục, dễ hỏng thêm. Nhật ký 04:10 cho thấy backup đã xong và được kiểm tra. Initialize sẽ xoá mảng." },
      left: { label: "Remaining fault tolerance", obj: "3.4", a: "0", opts: ["0", "1", "2", "3", "4"], why: "RAID 5 chỉ chịu được một ổ hỏng, và đã hỏng một ổ rồi." },
      cap: { label: "Usable capacity", obj: "3.4", a: "6 TB", opts: ["6 TB", "8 TB", "4 TB", "2 TB", "7.2 TB"], why: "RAID 5: (4 − 1) × 2 TB = 6 TB." }
    }
  });

  // ---------- 6. network terminals ----------
  const ipc = (o) => `\nWindows IP Configuration\n\nEthernet adapter Ethernet:\n\n   DHCP Enabled. . . . . . . . . . . : ${o.dhcp}\n   ${o.auto ? "Autoconfiguration IPv4 Address. . " : "IPv4 Address. . . . . . . . . . . "}: ${o.ip}\n   Subnet Mask . . . . . . . . . . . : ${o.mask}\n   Default Gateway . . . . . . . . . : ${o.gw}\n   DNS Servers . . . . . . . . . . . : ${o.dns}`;
  const ping = (h, t, lost) => `\nPinging ${h} with 32 bytes of data:\n` + t.map((x) => (x == null ? "Request timed out." : `Reply from ${h}: bytes=32 time=${x}ms TTL=64`)).join("\n") + `\n\nPing statistics for ${h}:\n    Packets: Sent = ${t.length}, Received = ${t.length - lost}, Lost = ${lost} (${Math.round(100 * lost / t.length)}% loss)`;
  const help = ["ipconfig /all", "ipconfig /renew", "ping 192.168.10.1        (the gateway)", "ping 8.8.8.8", "ping intranet.example.com", "nslookup intranet.example.com", "cls"];
  const okgw = ping("192.168.10.1", [1, 1, 1, 1], 0), ok8 = ping("8.8.8.8", [18, 19, 18, 18], 0), srvip = "192.168.10.20";
  const okname = ping("intranet.example.com [" + srvip + "]", [1, 1, 1, 1], 0), oklook = `Server:  dns1.example.com\nAddress:  192.168.10.5\n\nName:    intranet.example.com\nAddress:  ${srvip}`;
  const ncause = ["The switch port is in the wrong VLAN", "The DNS server address is wrong", "The patch cable is damaged", "The default gateway is wrong", "The internet provider is down", "Two PCs use the same IP address"];
  const nfix = ["Move the switch port to VLAN 10", "Set DNS to be obtained automatically", "Replace the patch cable", "Restart the internet router", "Assign a static 169.254 address", "Replace the workstation"];
  SIMS.push({
    core: "Core 1", obj: "5.5", minutes: 10, title: "Command line: three network tickets",
    q: `<p>Three wired users opened tickets. Run commands on each PC (type <code>help</code> to see the list) and read the <b>Switch</b> tab. Then answer the questions. Other users have no problem. The normal network is 192.168.10.0/24.</p>`,
    vi: `<p>Ba người dùng mạng dây mở ticket. Gõ lệnh trên từng PC (gõ <code>help</code> để xem danh sách) và đọc tab <b>Switch</b>, rồi trả lời. Người khác không bị gì. Mạng bình thường là 192.168.10.0/24.</p>`,
    terms: {
      rec: { prompt: "C:\\Users\\reception>", help, cmds: [
        [/^ipconfig( \/all)?$/i, ipc({ dhcp: "Yes", auto: 1, ip: "169.254.77.20", mask: "255.255.0.0", gw: "", dns: "" })],
        [/^ipconfig \/renew$/i, "An error occurred while renewing interface Ethernet : unable to contact your DHCP server. Request has timed out."],
        [/^ping (192\.168\.10\.1|8\.8\.8\.8)$/i, "PING: transmit failed. General failure.\n(4 times)"], [/^ping intranet/i, "Ping request could not find host intranet.example.com. Please check the name and try again."], [/^nslookup /i, "DNS request timed out.\n*** Request to UnKnown timed-out"]] },
      sal: { prompt: "C:\\Users\\sales>", help, cmds: [
        [/^ipconfig( \/all)?$/i, ipc({ dhcp: "No", ip: "192.168.10.61", mask: "255.255.255.0", gw: "192.168.10.1", dns: "192.168.10.250" })],
        [/^ipconfig \/renew$/i, "The operation failed as no adapter is in the state permissible for this operation."],
        [/^ping 192\.168\.10\.1$/i, okgw], [/^ping 8\.8\.8\.8$/i, ok8], [/^ping intranet/i, "Ping request could not find host intranet.example.com. Please check the name and try again."], [/^nslookup /i, "DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress:  192.168.10.250\n\n*** Request to UnKnown timed-out"]] },
      dis: { prompt: "C:\\Users\\dispatch>", help, cmds: [
        [/^ipconfig( \/all)?$/i, ipc({ dhcp: "Yes", ip: "192.168.10.88", mask: "255.255.255.0", gw: "192.168.10.1", dns: "192.168.10.5" })],
        [/^ipconfig \/renew$/i, ipc({ dhcp: "Yes", ip: "192.168.10.88", mask: "255.255.255.0", gw: "192.168.10.1", dns: "192.168.10.5" })],
        [/^ping 192\.168\.10\.1$/i, ping("192.168.10.1", [1, null, 1, null], 2)], [/^ping 8\.8\.8\.8$/i, ping("8.8.8.8", [18, 19, null, 18], 1)], [/^ping intranet/i, ping("intranet.example.com [" + srvip + "]", [null, 1, 1, null], 2)], [/^nslookup /i, oklook]] },
      ok: { prompt: "C:\\Users\\manager>", help, cmds: [
        [/^ipconfig( \/all)?$/i, ipc({ dhcp: "Yes", ip: "192.168.10.42", mask: "255.255.255.0", gw: "192.168.10.1", dns: "192.168.10.5" })],
        [/^ipconfig \/renew$/i, ipc({ dhcp: "Yes", ip: "192.168.10.42", mask: "255.255.255.0", gw: "192.168.10.1", dns: "192.168.10.5" })],
        [/^ping 192\.168\.10\.1$/i, okgw], [/^ping 8\.8\.8\.8$/i, ok8], [/^ping intranet/i, okname], [/^nslookup /i, oklook]] }
    },
    tabs: [
      { name: "Reception", html: `<p class="sim-ticket"><span class="en-t">“No network at all since my desk was moved this morning.”</span><span class="vi-t">“Từ lúc dời bàn sáng nay tôi mất mạng hoàn toàn.”</span></p>{{t:rec}}<div class="sim-form"><label>Type of address this PC has {{s:rt}}</label><label>Cause {{s:rc}}</label><label>First action {{s:rf}}</label></div>` },
      { name: "Sales", html: `<p class="sim-ticket"><span class="en-t">“I cannot open any website or the intranet. The support chat said the internet itself works.”</span><span class="vi-t">“Tôi không mở được trang web nào, cả intranet. Bên hỗ trợ nói Internet vẫn chạy.”</span></p>{{t:sal}}<div class="sim-form"><label>Cause {{s:sc}}</label><label>First action {{s:sf}}</label></div>` },
      { name: "Dispatch", html: `<p class="sim-ticket"><span class="en-t">“Voice calls break up and file copies stop. It is worse when I move the desk.”</span><span class="vi-t">“Gọi thoại bị ngắt quãng, chép file hay dừng. Đụng vào bàn thì tệ hơn.”</span></p>{{t:dis}}<div class="sim-form"><label>The ping results show {{s:dm}}</label><label>Cause {{s:dc}}</label><label>First action {{s:df}}</label></div>` },
      { name: "Manager (works)", html: `<p class="sim-ticket"><span class="en-t">This PC works. Use it to compare.</span><span class="vi-t">PC này bình thường. Dùng để so sánh.</span></p>{{t:ok}}` },
      { name: "Switch", html: grid(["Port", "Connected to", "Status", "Speed", "VLAN", "CRC errors"], [["1", "Router", "Up", "1 Gbps", "10", "0"], ["4", "Manager", "Up", "1 Gbps", "10", "0"], ["7", "Reception", "Up", "1 Gbps", "99 (unused ports)", "0"], ["9", "Sales", "Up", "1 Gbps", "10", "0"], ["12", "Dispatch", "Up", "100 Mbps", "10", "18,442"], ["15", "DNS and DHCP server", "Up", "1 Gbps", "10", "0"]]) }
    ],
    answers: {
      rt: { obj: "2.6", label: "Reception, address type", a: "APIPA", opts: ["APIPA", "Static private", "DHCP reservation", "Public", "Loopback"], why: "169.254.x.x là APIPA: máy tự đặt vì không nhận được địa chỉ từ DHCP." },
      rc: { label: "Reception, cause", a: ncause[0], opts: ncause, why: "Tab Switch: cổng 7 đang Up nhưng nằm ở VLAN 99, trong khi DHCP server ở VLAN 10. Khác VLAN nên không xin được địa chỉ." },
      rf: { label: "Reception, action", a: nfix[0], opts: nfix, why: "Đưa cổng về VLAN 10, rồi chạy ipconfig /renew." },
      sc: { label: "Sales, cause", a: ncause[1], opts: first(ncause, ncause[1]), why: "Ping 8.8.8.8 được nhưng ping bằng tên thì không: lỗi DNS. Máy này trỏ 192.168.10.250, còn máy chạy tốt trỏ 192.168.10.5." },
      sf: { label: "Sales, action", a: nfix[1], opts: first(nfix, nfix[1]), why: "Máy đặt IP tĩnh với DNS cũ. Cho nhận tự động thì sẽ lấy đúng DNS như các máy khác." },
      dm: { label: "Dispatch, measurement", a: "Packet loss", opts: ["Packet loss", "Jitter", "High latency", "A routing loop", "Low bandwidth"], why: "Có gói Request timed out, còn gói về thì đều 1 ms, nên là mất gói. Jitter là khi thời gian trả lời lên xuống thất thường." },
      dc: { label: "Dispatch, cause", a: ncause[2], opts: first(ncause, ncause[2]), why: "Lỗi CRC tăng cao, tốc độ tụt còn 100 Mbps, đụng vào bàn thì tệ hơn: cáp hỏng." },
      df: { label: "Dispatch, action", a: nfix[2], opts: first(nfix, nfix[2]), why: "Thay dây patch: rẻ, nhanh, và nhắm đúng nguyên nhân khả nghi nhất." }
    }
  });
})();
