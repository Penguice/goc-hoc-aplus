// Core 1 scenario simulations, part 2: build two PCs, choose storage. Load after data-sim-c1.js. Engine: assets/sim.js.
// Written for this course. Do not paste real exam items in.
(function () {
  const INK = "#263445";
  const first = (a, x) => [x, ...a.filter((v) => v !== x)];
  const grid = (head, rows) => `<div class="sim-scroll"><table class="sim-grid"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;

  // ---------- build two PCs ----------
  const board = ["A · ATX, LGA1700, DDR5", "B · Mini-ITX, AM5, DDR5", "C · microATX, LGA1700, DDR4", "D · ATX, LGA1200, DDR4", "E · Server board, RDIMM"];
  const cpu = ["A · 24 cores, LGA1700", "B · 4 cores, LGA1700, graphics", "C · 16 cores, AM5, graphics", "D · 10 cores, LGA1200, graphics", "E · 4 cores, LGA1700, no graphics"];
  const ram = ["A · 2 × 32 GB DDR5 DIMM", "B · 4 × 16 GB DDR5 DIMM", "C · 1 × 16 GB DDR4 DIMM", "D · 2 × 8 GB DDR4 DIMM", "E · 2 × 8 GB DDR4 SODIMM"];
  const gpu = ["A · 24 GB card, 350 W", "B · 8 GB card, 160 W", "C · 4 GB card, 50 W", "D · 16 GB card, 285 W", "No card, use integrated graphics"];
  const boot = ["A · 2 TB NVMe SSD", "B · 2 TB SATA SSD", "C · 500 GB SATA SSD", "D · 1 TB HDD", "E · 500 GB NVMe SSD"];
  const arc = ["4 × 8 TB HDD, RAID 5", "3 × 8 TB HDD, RAID 5", "3 × 8 TB HDD, RAID 0", "4 × 8 TB HDD, RAID 10", "2 × 12 TB HDD, RAID 1"];
  const psu = ["A · 300 W", "B · 550 W", "C · 750 W", "D · 1,000 W, no PCIe connectors", "E · 1,000 W, PCIe connectors"];
  const pcsvg = (w, h, glow) => `<svg viewBox="0 0 200 140" style="height:9rem;width:100%"><rect x="${100 - w / 2}" y="${130 - h}" width="${w}" height="${h}" rx="5" fill="#1b2430" stroke="${INK}"/><rect x="${106 - w / 2}" y="${136 - h}" width="${w - 12}" height="${h - 12}" rx="3" fill="${glow ? "#24405f" : "#44546a"}"/>${glow ? `<circle cx="100" cy="42" r="15" fill="none" stroke="#5fb0ff" stroke-width="4"/><circle cx="100" cy="80" r="15" fill="none" stroke="#5fb0ff" stroke-width="4"/><rect x="72" y="104" width="56" height="8" fill="#5fb0ff"/>` : `<circle cx="100" cy="${150 - h}" r="4" fill="#8ff0b0"/><path d="M84 116h32" stroke="#8d99a6" stroke-width="4"/>`}</svg>`;
  const lab = (t, id) => `<label>${t} {{s:${id}}}</label>`;
  const A = {}, add = (k, who, name, list, right, why, obj) => { A[k] = { label: `${who}, ${name}`, obj, a: right, opts: first(list, right), why }; };
  add("vb", "Video workstation", "motherboard", board, board[0], "Cần 4 khe RAM và vỏ rộng nên lấy ATX. Bo D cũng ATX, 4 khe, nhưng không có CPU LGA1200 nào đủ 16 nhân.");
  add("vc", "Video workstation", "CPU", cpu, cpu[0], "Ít nhất 16 nhân và đúng socket LGA1700. CPU C đủ nhân nhưng là AM5, mà bo AM5 duy nhất chỉ có 2 khe RAM.");
  add("vr", "Video workstation", "memory", ram, ram[0], "64 GB, dual-channel, còn trống hai khe để nâng cấp. Bộ 4 × 16 GB cũng 64 GB nhưng chiếm hết khe.", "3.3");
  add("vg", "Video workstation", "video card", gpu, gpu[0], "Yêu cầu ít nhất 20 GB bộ nhớ video, chỉ card 24 GB đạt.");
  add("vs", "Video workstation", "system drive", boot, boot[0], "Cần 2 TB và trên 3.000 MB/s, nên phải là NVMe. SATA SSD dừng ở khoảng 550 MB/s dù dung lượng bằng nhau.", "3.4");
  add("va", "Video workstation", "archive array", arc, arc[0], "RAID 5: (4 − 1) × 8 = 24 TB, chịu được hỏng một ổ. 3 ổ RAID 5 và 4 ổ RAID 10 đều chỉ 16 TB, RAID 0 không chịu được hỏng ổ nào.", "3.4");
  add("vp", "Video workstation", "power supply", psu, psu[4], "Tải 700 W, thêm 25% dự phòng là 875 W, nên cần 1.000 W. Card rời lớn còn cần dây nguồn PCIe.", "3.6");
  add("fb", "Front desk PC", "motherboard", board, board[2], "Vỏ nhỏ chỉ nhận microATX hoặc nhỏ hơn. Bo B vừa vỏ nhưng đắt hơn, và CPU AM5 cũng đắt.");
  add("fc", "Front desk PC", "CPU", cpu, cpu[1], "Không lắp card rời thì CPU phải có đồ hoạ tích hợp. CPU E rẻ hơn nhưng không có đồ hoạ, cắm màn hình vào sẽ không lên hình.");
  add("fr", "Front desk PC", "memory", ram, ram[3], "Bo C dùng DDR4, thanh DIMM cỡ thường. Hai thanh cho dual-channel. SODIMM là của laptop, không vừa khe.", "3.3");
  add("fg", "Front desk PC", "video card", gpu, gpu[4], "Chạy web và văn phòng trên hai màn hình thì đồ hoạ tích hợp đủ, bo C có sẵn HDMI và DisplayPort.");
  add("fs", "Front desk PC", "system drive", boot, boot[2], "Không có bộ phận chuyển động nên loại HDD. Trong hai SSD 500 GB, SATA rẻ hơn và vẫn đủ nhanh cho văn phòng.", "3.4");
  add("fp", "Front desk PC", "power supply", psu, psu[0], "Tải 110 W, thêm 25% là khoảng 140 W, nên 300 W dư sức và rẻ nhất.", "3.6");
  SIMS.push({
    core: "Core 1", obj: "3.5", minutes: 12, title: "Build two PCs from one parts shelf",
    q: `<p>A media company orders two PCs. Read both orders and the <b>Parts shelf</b>. Choose parts that are compatible and meet every requirement. When more than one part works, choose the <b>cheapest</b>.</p>`,
    vi: `<p>Một công ty truyền thông đặt hai máy. Đọc cả hai đơn và tab <b>Parts shelf</b>. Chọn linh kiện tương thích với nhau và đạt mọi yêu cầu. Nếu nhiều món đều đạt, chọn món <b>rẻ nhất</b>.</p>`,
    tabs: [
      { name: "Video workstation", html: `<div class="sim-two"><div><ul class="sim-ul"><li>Large tower case. Any board size up to ATX fits.</li><li>CPU: at least 16 cores.</li><li>Memory: 64 GB, dual-channel, with <b>two slots left free</b>.</li><li>Video card: at least 20 GB of video memory.</li><li>System drive: at least 2 TB, faster than 3,000 MB/s.</li><li>Archive: at least 20 TB usable. It must survive one failed drive.</li><li>Expected load: 700 W. Add at least 25% extra.</li></ul></div><div>${pcsvg(86, 122, 1)}</div></div><div class="sim-form">${lab("Motherboard", "vb")}${lab("Processor", "vc")}${lab("Memory", "vr")}${lab("Video", "vg")}${lab("System drive", "vs")}${lab("Archive", "va")}${lab("Power supply", "vp")}</div>` },
      { name: "Front desk PC", html: `<div class="sim-two"><div><ul class="sim-ul"><li>Small case. It holds microATX or smaller.</li><li>Web, email and office programs on two monitors. No gaming.</li><li>Memory: 16 GB, dual-channel.</li><li>System drive: at least 500 GB, no moving parts.</li><li>Expected load: 110 W. Add at least 25% extra.</li><li>Lowest total price.</li></ul></div><div>${pcsvg(70, 78)}</div></div><div class="sim-form">${lab("Motherboard", "fb")}${lab("Processor", "fc")}${lab("Memory", "fr")}${lab("Video", "fg")}${lab("System drive", "fs")}${lab("Power supply", "fp")}</div>` },
      { name: "Parts shelf", html: `<h4>Motherboards</h4>${grid(["", "Size", "Socket", "Memory slots", "M.2 / SATA", "Video outputs", "Price"], [["A", "ATX", "LGA1700", "4 × DDR5 DIMM", "3 / 6", "HDMI", "$260"], ["B", "Mini-ITX", "AM5", "2 × DDR5 DIMM", "1 / 4", "HDMI, DisplayPort", "$230"], ["C", "microATX", "LGA1700", "2 × DDR4 DIMM", "1 / 4", "HDMI, DisplayPort", "$95"], ["D", "ATX", "LGA1200", "4 × DDR4 DIMM", "1 / 6", "HDMI", "$140"], ["E", "E-ATX", "LGA4677", "8 × DDR5 RDIMM", "2 / 8", "VGA", "$720"]])}
        <h4>Processors</h4>${grid(["", "Cores", "Socket", "Integrated graphics", "Price"], [["A", "24", "LGA1700", "No", "$540"], ["B", "4", "LGA1700", "Yes", "$130"], ["C", "16", "AM5", "Yes", "$560"], ["D", "10", "LGA1200", "Yes", "$290"], ["E", "4", "LGA1700", "No", "$105"]])}
        <h4>Memory</h4>${grid(["", "Kit", "Type", "Price"], [["A", "2 × 32 GB", "DDR5 DIMM", "$190"], ["B", "4 × 16 GB", "DDR5 DIMM", "$180"], ["C", "1 × 16 GB", "DDR4 DIMM", "$34"], ["D", "2 × 8 GB", "DDR4 DIMM", "$36"], ["E", "2 × 8 GB", "DDR4 SODIMM", "$33"]])}
        <h4>Video cards</h4>${grid(["", "Video memory", "Power", "Price"], [["A", "24 GB", "350 W", "$1,500"], ["B", "8 GB", "160 W", "$300"], ["C", "4 GB", "50 W", "$90"], ["D", "16 GB", "285 W", "$900"]])}
        <h4>System drives</h4>${grid(["", "Drive", "Speed", "Price"], [["A", "2 TB NVMe SSD, PCIe 4.0", "7,000 MB/s", "$150"], ["B", "2 TB SATA SSD", "550 MB/s", "$120"], ["C", "500 GB SATA SSD", "550 MB/s", "$40"], ["D", "1 TB HDD, 7,200 rpm", "180 MB/s", "$38"], ["E", "500 GB NVMe SSD, PCIe 3.0", "3,500 MB/s", "$55"]])}
        <h4>Power supplies</h4>${grid(["", "Rating", "PCIe power connectors", "Price"], [["A", "300 W", "None", "$35"], ["B", "550 W", "1", "$60"], ["C", "750 W", "2", "$95"], ["D", "1,000 W", "None", "$120"], ["E", "1,000 W", "4", "$170"]])}` }
    ], answers: A
  });

  // ---------- storage counter ----------
  const pic = {
    hdd: `<svg viewBox="0 0 44 30"><rect x="6" y="2" width="32" height="26" rx="2" fill="#c6ccd3" stroke="${INK}"/><circle cx="20" cy="14" r="9" fill="#f4f6f8" stroke="${INK}"/><circle cx="20" cy="14" r="2.500" fill="${INK}"/><path d="M34 24L22 15" stroke="${INK}" stroke-width="2"/></svg>`,
    sas: `<svg viewBox="0 0 44 30"><rect x="9" y="4" width="26" height="22" rx="2" fill="#98a3af" stroke="${INK}"/><circle cx="20" cy="14" r="7" fill="#f4f6f8" stroke="${INK}"/><path d="M31 6v18" stroke="#d2452c" stroke-width="3"/></svg>`,
    ssd: `<svg viewBox="0 0 44 30"><rect x="7" y="4" width="30" height="22" rx="2" fill="#30343a" stroke="${INK}"/><path d="M12 11h20M12 16h13" stroke="#fff" stroke-width="2"/><path d="M12 26v3M17 26v3M22 26v3M27 26v3" stroke="#c98a00" stroke-width="2.500"/></svg>`,
    m2: (c, two) => `<svg viewBox="0 0 44 30"><rect x="2" y="9" width="40" height="12" rx="1" fill="${c}" stroke="${INK}"/><path d="M12 11h8v8h-8zM23 11h8v8h-8z" fill="#10151c"/><path d="M39 9.500v3M39 15v2M39 19v1.500" stroke="#e8b800" stroke-width="5"/>${two ? `<path d="M36 12h6M36 18h6" stroke="#fff" stroke-width="2"/>` : `<path d="M36 17.500h6" stroke="#fff" stroke-width="2"/>`}</svg>`
  };
  const drv = [["2.5-inch SATA SSD", pic.ssd], ["M.2 SATA SSD (B+M key)", pic.m2("#1f6b58", 1)], ["M.2 NVMe SSD (M key)", pic.m2("#1668c7")], ["3.5-inch SATA HDD, 7,200 rpm", pic.hdd], ["2.5-inch SAS HDD, 15,000 rpm", pic.sas], ["2.5-inch SATA HDD, 5,400 rpm", pic.hdd]].map(([id, svg]) => ({ id, svg }));
  const spd = ["At most 60 MB/s", "About 200 MB/s", "About 550 MB/s", "About 3,500 MB/s", "About 7,000 MB/s"].map((id) => ({ id }));
  const cust = [
    ["a", "“My old laptop is slow. It has one 2.5-inch SATA bay and no M.2 slot.”", "“Laptop cũ của tôi chậm. Máy có một khay SATA 2,5 inch và không có khe M.2.”", 0, "Khay 2,5 inch SATA: thay HDD bằng SATA SSD là cách tăng tốc rõ nhất cho máy cũ."],
    ["b", "“I edit 4K video. My desktop has a free M.2 slot, M key, PCIe 4.0 ×4.”", "“Tôi dựng video 4K. Máy bàn còn một khe M.2, khoá M, PCIe 4.0 ×4.”", 2, "Khe M key chạy PCIe ×4 thì dùng NVMe để có tốc độ cao nhất."],
    ["c", "“The manual says my M.2 slot is B key and accepts SATA only.”", "“Sổ tay ghi khe M.2 của tôi là khoá B và chỉ nhận SATA.”", 1, "M.2 là hình dạng, không phải tốc độ. Khe chỉ nhận SATA thì cắm NVMe vào sẽ không chạy."],
    ["d", "“I store camera video. I need 16 TB at the lowest price. Speed is not important.”", "“Tôi lưu video camera. Cần 16 TB với giá thấp nhất. Tốc độ không quan trọng.”", 3, "HDD 3,5 inch rẻ nhất tính theo mỗi TB và có dung lượng lớn. HDD 2,5 inch không có cỡ 16 TB."],
    ["e", "“Our server has a SAS backplane. Policy says hard disks only. We want the fastest disk.”", "“Server có backplane SAS. Quy định chỉ dùng ổ đĩa cơ. Chúng tôi muốn ổ nhanh nhất.”", 4, "HDD quay càng nhanh càng truy cập nhanh. 10.000 và 15.000 rpm là ổ SAS cho server; 5.400 và 7.200 rpm là ổ máy tính thường."]
  ];
  const speed = [["USB 2.0 flash drive", 0, "USB 2.0 tối đa 480 Mbps, chia 8 là 60 MB/s.", "3.2"], ["3.5-inch HDD, 7,200 rpm", 1, "HDD bị giới hạn bởi đĩa quay, khoảng 150–250 MB/s."], ["2.5-inch SATA SSD", 2, "SATA III 6 Gbps, thực tế khoảng 550 MB/s. M.2 SATA cũng bằng vậy."], ["NVMe SSD, PCIe 3.0 ×4", 3, "PCIe 3.0 ×4 khoảng 3.500 MB/s, nhanh hơn SATA hơn 6 lần."], ["NVMe SSD, PCIe 4.0 ×4", 4, "Mỗi đời PCIe nhanh gấp đôi đời trước: 3.0 → 3.500, 4.0 → 7.000."]];
  const S = {};
  cust.forEach(([k, , , i, why], n) => { S["d" + k] = { kind: "drv", label: `Customer ${n + 1}, drive`, a: drv[i].id, why }; });
  speed.forEach(([n, i, why, obj], k) => { S["s" + k] = { kind: "spd", label: n + ", speed", obj, a: spd[i].id, why }; });
  SIMS.push({
    core: "Core 1", obj: "3.4", minutes: 6, title: "The storage counter: which drive, how fast?",
    q: `<p>You work at a parts counter.</p><ul><li><b>Customers:</b> give each customer the best drive. One drive is not used.</li><li><b>Speed labels:</b> put the correct top speed on each device.</li></ul>`,
    vi: `<p>Bạn đứng quầy bán linh kiện.</p><ul><li><b>Customers:</b> đưa cho mỗi khách ổ phù hợp nhất. Có một ổ không dùng đến.</li><li><b>Speed labels:</b> dán đúng tốc độ tối đa cho từng thiết bị.</li></ul>`,
    chips: { drv, spd },
    tabs: [
      { name: "Step 1 · Customers", html: `<div class="sim-palbox"><b>Drives</b>{{p:drv}}</div>` + cust.map(([k, en, vi], n) => `<div class="sim-tk sim-cust"><p><b>Customer ${n + 1}</b><br><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p>{{d:d${k}}}</div>`).join("") },
      { name: "Step 2 · Speed labels", html: `<div class="sim-palbox"><b>Speeds</b>{{p:spd}}</div>` + speed.map(([n], k) => `<div class="sim-tk sim-cust"><p><b>${n}</b></p>{{d:s${k}}}</div>`).join("") }
    ], answers: S
  });
})();
