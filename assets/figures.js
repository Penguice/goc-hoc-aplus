// Hand-drawn SVG figures (connector faces, pinouts, display layers), theme-aware via currentColor and CSS tokens.
// Usage: <div class="fig" data-fig="hdmi"></div>  — optional data-caption="..." adds a caption under the drawing.
// Figures are schematic (shape cues the exam tests), not to scale. Photos live in assets/img/ with credits.
window.Figures = (function () {
  const S = (vb, body, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><title>${label}</title>${body}</svg>`;
  const shell = 'fill="var(--card)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"';
  const inner = 'fill="none" stroke="currentColor" stroke-width="1.5" opacity=".55"';
  const pin = (x, y, r = 3.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  const pinsRow = (n, x0, dx, y, r) => Array.from({ length: n }, (_, i) => pin(x0 + i * dx, y, r)).join("");
  const label = (x, y, t, size = 11) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="${size}" fill="currentColor" opacity=".75">${t}</text>`;
  const gold = "#c9a227";

  const F = {
    hdmi: S("0 0 200 76",
      `<path d="M20 15 H180 V45 L164 66 H36 L20 45 Z" ${shell}/><rect x="40" y="30" width="120" height="14" rx="2" ${inner}/>` +
      `<path d="M180 45 L164 66 M20 45 L36 66" stroke="var(--accent)" stroke-width="3.5" fill="none"/>`,
      "HDMI connector face: both bottom corners indented"),
    displayport: S("0 0 200 76",
      `<path d="M20 15 H180 V50 L164 66 H20 Z" ${shell}/><rect x="38" y="30" width="124" height="14" rx="2" ${inner}/>` +
      `<path d="M180 50 L164 66" stroke="var(--accent)" stroke-width="3.5" fill="none"/>`,
      "DisplayPort connector face: one corner slanted"),
    vga: S("0 0 200 76",
      `<path d="M28 14 H172 L160 66 H40 Z" ${shell} style="fill:#2f5fb3;fill-opacity:.25"/>` +
      pinsRow(5, 60, 20, 28, 3) + pinsRow(5, 65, 17.5, 41, 3) + pinsRow(5, 60, 20, 54, 3),
      "VGA connector: blue D-shaped shell with 15 pins in three rows"),
    dvi: S("0 0 220 76",
      `<path d="M14 14 H206 V58 L196 68 H24 L14 58 Z" ${shell}/>` +
      [24, 38, 52].map((y) => pinsRow(8, 30, 14, y, 2.6)).join("") +
      `<rect x="150" y="36" width="34" height="4" fill="currentColor"/>` + pin(156, 27, 2.6) + pin(178, 27, 2.6) + pin(156, 50, 2.6) + pin(178, 50, 2.6),
      "DVI-I connector: 24-pin grid plus a flat blade surrounded by four analog pins"),
    usbc: S("0 0 200 76",
      `<rect x="45" y="22" width="110" height="36" rx="18" ${shell}/><rect x="68" y="35" width="64" height="10" rx="3" ${inner}/>`,
      "USB-C connector: rounded, reversible"),
    usba: S("0 0 200 76",
      `<rect x="40" y="18" width="120" height="44" rx="2" ${shell}/><rect x="52" y="26" width="96" height="14" fill="currentColor" opacity=".35"/>`,
      "USB Type-A connector"),
    rj45: S("0 0 200 92",
      `<rect x="50" y="20" width="100" height="56" rx="4" ${shell}/>` +
      Array.from({ length: 8 }, (_, i) => `<rect x="${58 + i * 11}" y="26" width="6" height="16" fill="${gold}"/>`).join("") +
      `<rect x="85" y="76" width="30" height="10" ${shell}/>`,
      "RJ45 plug front view: eight gold contacts"),
    rj11: S("0 0 200 92",
      `<rect x="68" y="20" width="64" height="56" rx="4" ${shell}/>` +
      Array.from({ length: 6 }, (_, i) => `<rect x="${75 + i * 9}" y="26" width="5" height="16" fill="${i === 2 || i === 3 ? gold : "none"}" stroke="currentColor" stroke-width="${i === 2 || i === 3 ? 0 : 1}" opacity="${i === 2 || i === 3 ? 1 : .4}"/>`).join("") +
      `<rect x="88" y="76" width="24" height="10" ${shell}/>`,
      "RJ11 plug front view: six positions, two contacts"),
    db9: S("0 0 200 76",
      `<path d="M36 18 H164 L154 62 H46 Z" ${shell}/>` + pinsRow(5, 64, 18, 32, 3.4) + pinsRow(4, 73, 18, 48, 3.4) +
      pin(20, 40, 5) + pin(180, 40, 5),
      "DB-9 serial connector: D-shaped with five plus four pins"),
    ftype: S("0 0 200 104",
      `<polygon points="100,12 136,32 136,72 100,92 64,72 64,32" ${shell}/><circle cx="100" cy="52" r="20" ${inner}/>` + pin(100, 52, 3),
      "F-type coaxial connector: threaded hex nut with a centre conductor"),
    molex: S("0 0 200 92",
      `<path d="M16 14 H184 V62 L170 78 H30 L16 62 Z" ${shell}/>` + [46, 82, 118, 154].map((x) => `<circle cx="${x}" cy="44" r="11" ${inner}/>` + pin(x, 44, 4)).join(""),
      "Molex power connector face: four round pins in a row, two corners cut off"),
    st: S("0 0 160 70",
      `<rect x="20" y="20" width="80" height="34" rx="12" ${shell}/><rect x="100" y="31" width="36" height="12" ${inner}/>` +
      `<path d="M36 20 v-10 h14 v10" fill="none" stroke="var(--accent)" stroke-width="3"/>`,
      "ST fiber connector: round barrel with bayonet lug"),
    sc: S("0 0 160 70",
      `<rect x="30" y="14" width="70" height="44" rx="3" ${shell}/><rect x="100" y="30" width="26" height="12" ${inner}/>` +
      `<path d="M40 24 h50 M40 48 h50" stroke="currentColor" stroke-width="1.5" opacity=".45"/>`,
      "SC fiber connector: square push-pull body"),
    lc: S("0 0 160 70",
      `<rect x="56" y="28" width="40" height="26" rx="2" ${shell}/><rect x="96" y="35" width="16" height="10" ${inner}/>` +
      `<path d="M60 28 l26 -16" stroke="var(--accent)" stroke-width="3" fill="none"/>`,
      "LC fiber connector: small body with a latch clip on top"),
    t568b: (() => {
      const wires = [["#f28c28", true], ["#f28c28", false], ["#3a9b4a", true], ["#2f5fb3", false], ["#2f5fb3", true], ["#3a9b4a", false], ["#8b5a2b", true], ["#8b5a2b", false]];
      const names = [["trắng", "cam"], ["cam", ""], ["trắng", "lá"], ["lam", ""], ["trắng", "lam"], ["lá", ""], ["trắng", "nâu"], ["nâu", ""]];
      const body = wires.map(([c, striped], i) => {
        const x = 20 + i * 32;
        return `<rect x="${x}" y="14" width="20" height="80" rx="3" fill="${striped ? "#f4f4f0" : c}" stroke="currentColor" stroke-width="1"/>` +
          (striped ? [24, 44, 64, 84].map((y) => `<rect x="${x}" y="${y - 5}" width="20" height="7" fill="${c}"/>`).join("") : "") +
          label(x + 10, 108, String(i + 1), 12) + label(x + 10, 122, names[i][0], 8) + label(x + 10, 132, names[i][1], 8);
      }).join("");
      return S("0 0 290 138", body, "T568B pinout 1 to 8: white-orange, orange, white-green, blue, white-blue, green, white-brown, brown");
    })(),
    lcd: S("0 0 320 170",
      [["Đèn nền (LED / huỳnh quang)", "var(--accent)"], ["Kính phân cực", null], ["Tinh thể lỏng (TN · IPS · VA)", null], ["Bộ lọc màu R G B", null], ["Kính phân cực", null], ["Kính + digitizer (nếu cảm ứng)", null]]
        .map(([t, c], i) => `<rect x="20" y="${140 - i * 24}" width="150" height="18" rx="2" fill="${c || "var(--card)"}" fill-opacity="${c ? .35 : 1}" stroke="currentColor" stroke-width="1.5"/>` +
          `<text x="180" y="${153 - i * 24}" font-family="Be Vietnam Pro, sans-serif" font-size="11" fill="currentColor">${t}</text>`).join("") +
      `<path d="M95 12 v-8 M85 8 l10 -6 l10 6" stroke="var(--accent)" stroke-width="2" fill="none"/>`,
      "LCD layers from back to front: backlight, polarizer, liquid crystal, colour filter, polarizer, glass"),
  };

  // ---- Bài 06: RAID, RAM modules, M.2 keys ----
  const blk = (x, y, t, parity) => `<rect x="${x}" y="${y}" width="46" height="20" rx="3" fill="${parity ? "var(--accent)" : "var(--card)"}" fill-opacity="${parity ? .3 : 1}" stroke="currentColor" stroke-width="1.2"/>` +
    `<text class="blk" x="${x + 23}" y="${y + 14}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor">${t}</text>`;
  function raid(cols, groups, title) {
    // cols: array of disks, each an array of block names; names ending in "p"/"q" are parity blocks
    const w = 30 + cols.length * 60 + (groups ? 20 : 0), h = 40 + cols[0].length * 26 + 24;
    let x = 15, body = "";
    cols.forEach((blocks, i) => {
      if (groups && i === groups) x += 20;
      body += `<rect x="${x}" y="18" width="54" height="${cols[0].length * 26 + 14}" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>`;
      blocks.forEach((b, j) => (body += blk(x + 4, 26 + j * 26, b, /[pq]$/.test(b))));
      body += label(x + 27, h - 4, "Ổ " + (i + 1), 10);
      x += 60;
    });
    if (groups) {
      body += `<path d="M14 10 h${groups * 60 - 6} M${34 + groups * 60} 10 h${(cols.length - groups) * 60 - 6}" stroke="var(--accent)" stroke-width="2"/>`;
    }
    return S(`0 0 ${w} ${h}`, body, title);
  }
  Object.assign(F, {
    raid0: raid([["A1", "A3", "A5"], ["A2", "A4", "A6"]], 0, "RAID 0: data striped across two drives, no parity"),
    raid1: raid([["A1", "A2", "A3"], ["A1", "A2", "A3"]], 0, "RAID 1: identical copy on two drives"),
    raid5: raid([["A1", "B1", "Cp"], ["A2", "Bp", "C1"], ["Ap", "B2", "C2"]], 0, "RAID 5: striping with one distributed parity block per stripe"),
    raid6: raid([["A1", "B1", "Cp", "Dq"], ["A2", "Bp", "Cq", "D1"], ["Ap", "Bq", "C1", "D2"], ["Aq", "B2", "C2", "Dp"]], 0, "RAID 6: striping with two parity blocks per stripe"),
    raid10: raid([["A1", "A3"], ["A1", "A3"], ["A2", "A4"], ["A2", "A4"]], 2, "RAID 10: a stripe across two mirrored pairs"),
    dimm: S("0 0 320 150",
      `<rect x="10" y="20" width="300" height="46" rx="3" ${shell}/>` +
      Array.from({ length: 6 }, (_, i) => `<rect x="${28 + i * 46}" y="28" width="30" height="18" fill="currentColor" opacity=".35"/>`).join("") +
      `<rect x="10" y="58" width="300" height="8" fill="${gold}"/><rect x="${10 + 300 * 0.43}" y="56" width="8" height="12" fill="var(--paper)"/>` +
      label(160, 84, "DIMM · máy bàn · dài", 11) +
      `<rect x="85" y="96" width="150" height="40" rx="3" ${shell}/>` +
      Array.from({ length: 3 }, (_, i) => `<rect x="${97 + i * 44}" y="102" width="30" height="16" fill="currentColor" opacity=".35"/>`).join("") +
      `<rect x="85" y="128" width="150" height="8" fill="${gold}"/><rect x="${85 + 150 * 0.39}" y="126" width="7" height="12" fill="var(--paper)"/>` +
      `<path d="M85 116 h-6 M235 116 h6" stroke="var(--accent)" stroke-width="3"/>` + label(160, 150, "SO-DIMM · laptop · ~nửa chiều dài, lẫy kẹp hai bên", 10),
      "DIMM and SO-DIMM memory modules; the notch in the gold edge differs by DDR generation"),
    m2keys: S("0 0 330 120",
      [["B key", 44, null], ["M key", null, 92], ["B + M key", 44, 92]].map(([t, b, m], i) => {
        const x0 = 12 + i * 106;
        const notch = (pos) => (pos == null ? "" : `<rect x="${x0 + pos * 0.9}" y="66" width="8" height="14" fill="var(--paper)"/>`);
        return `<rect x="${x0}" y="14" width="94" height="66" rx="4" ${shell}/><rect x="${x0 + 18}" y="24" width="56" height="26" fill="currentColor" opacity=".3"/>` +
          `<rect x="${x0}" y="70" width="94" height="10" fill="${gold}"/>` + notch(b) + notch(m) + label(x0 + 47, 100, t, 11);
      }).join(""),
      "M.2 edge connectors: B key notch, M key notch, or both"),
  });

  // ---- Bài 07: motherboard form factors, expansion slots, CPU cooling ----
  Object.assign(F, {
    // to scale: ATX 12 × 9.6 in, microATX 9.6 × 9.6 in, mini-ITX 6.7 × 6.7 in (12 px per inch)
    formfactors: S("0 0 340 150",
      `<rect x="10" y="10" width="144" height="115" rx="3" ${shell}/>` + label(82, 72, "ATX", 13) + label(82, 88, "12 × 9.6 in", 9) +
      `<rect x="170" y="10" width="115" height="115" rx="3" ${shell}/>` + label(227, 72, "microATX", 12) + label(227, 88, "9.6 × 9.6 in", 9) +
      `<rect x="298" y="45" width="34" height="34" rx="2" ${shell}/>` + label(315, 96, "mini-ITX", 9) + label(315, 108, "6.7 in", 8) +
      label(170, 144, "Cùng tỉ lệ · lỗ bắt vít tương thích ATX", 9),
      "Motherboard form factors drawn to scale: ATX largest, microATX square, mini-ITX smallest"),
    slots: S("0 0 330 170",
      [["PCIe x1", 40], ["PCIe x4", 90], ["PCIe x8", 150], ["PCIe x16", 250]].map(([t, len], i) => {
        const y = 14 + i * 34;
        return `<rect x="70" y="${y}" width="${len}" height="14" rx="2" fill="var(--card)" stroke="currentColor" stroke-width="2"/>` +
          `<rect x="${70 + 11}" y="${y}" width="3" height="14" fill="var(--paper)"/>` +
          `<text class="lbl" x="62" y="${y + 11}" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="10" fill="currentColor">${t}</text>`;
      }).join("") +
      `<rect x="120" y="150" width="170" height="12" rx="2" fill="var(--card)" stroke="currentColor" stroke-width="2" stroke-dasharray="4 2"/>` +
      `<rect x="245" y="150" width="3" height="12" fill="var(--paper)"/>` +
      `<text class="lbl" x="112" y="160" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="10" fill="currentColor">PCI (cũ)</text>`,
      "PCIe slots x1, x4, x8 and x16 grow longer with more lanes; the old PCI slot has its key far from the board edge"),
    cpustack: S("0 0 260 170",
      [["Quạt (tuỳ chọn)", 18, "var(--card)"], ["Tản nhiệt (heat sink)", 46, "var(--card)"], ["Keo / miếng tản nhiệt", 90, "var(--accent)"], ["CPU", 108, "var(--card)"], ["Socket trên bo mạch", 132, "var(--card)"]]
        .map(([t, y, c], i) => {
          const h = i === 1 ? 40 : i === 2 ? 8 : 18;
          const fins = i === 1 ? Array.from({ length: 9 }, (_, k) => `<path d="M${24 + k * 11} ${y + 2} v${h - 4}" stroke="currentColor" stroke-width="1.5" opacity=".5"/>`).join("") : "";
          return `<rect x="14" y="${y}" width="110" height="${h}" rx="3" fill="${c}" fill-opacity="${i === 2 ? .45 : 1}" stroke="currentColor" stroke-width="1.6"/>` + fins +
            `<text class="lbl" x="134" y="${y + h / 2 + 4}" font-family="Be Vietnam Pro, sans-serif" font-size="11" fill="currentColor">${t}</text>`;
        }).join(""),
      "CPU cooling stack from bottom: socket, CPU, thermal paste or pad, heat sink, optional fan"),
    liquid: S("0 0 330 140",
      `<rect x="14" y="78" width="74" height="40" rx="6" ${shell}/>` + label(51, 102, "Khối tản nước", 9) + label(51, 132, "đặt trên CPU", 9) +
      `<rect x="226" y="14" width="90" height="56" rx="4" ${shell}/>` +
      Array.from({ length: 8 }, (_, k) => `<path d="M${234 + k * 10} 18 v48" stroke="currentColor" stroke-width="1.2" opacity=".5"/>`).join("") +
      label(271, 86, "Bộ toả nhiệt + quạt", 9) +
      `<path d="M88 88 C150 88 160 30 226 30" fill="none" stroke="var(--accent)" stroke-width="3"/>` +
      `<path d="M226 56 C170 56 150 108 88 108" fill="none" stroke="#3b82c4" stroke-width="3"/>` +
      label(150, 46, "nước nóng →", 9) + label(160, 122, "← nước mát quay về", 9),
      "Liquid cooling loop: a block on the CPU sends hot coolant to a radiator with fans, cooled coolant returns"),
  });

  // ---- Bài 08: power supply rails ----
  Object.assign(F, {
    psurails: S("0 0 430 170",
      `<rect x="10" y="40" width="70" height="80" rx="6" ${shell}/>` + label(45, 76, "Ổ cắm", 11) + label(45, 92, "AC", 12) +
      label(45, 136, "110–120 V / 220–240 V", 8) +
      `<path d="M80 80 h30" stroke="currentColor" stroke-width="2"/><path d="M104 74 l8 6 l-8 6" fill="none" stroke="currentColor" stroke-width="2"/>` +
      `<rect x="114" y="30" width="80" height="100" rx="6" ${shell}/>` + label(154, 74, "PSU", 13) + label(154, 92, "AC → DC", 10) +
      [["+12 V", "card đồ hoạ (PCIe), ổ đĩa", 34], ["+5 V", "linh kiện bo mạch đời cũ", 72], ["+3.3 V", "M.2, RAM, bo mạch mới", 110]].map(([v, use, y]) =>
        `<path d="M194 ${y + 10} h22" stroke="var(--accent)" stroke-width="2.5"/>` +
        `<rect x="216" y="${y}" width="50" height="20" rx="4" fill="var(--accent)" fill-opacity=".25" stroke="currentColor" stroke-width="1.5"/>` +
        `<text class="lbl" x="241" y="${y + 14}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor">${v}</text>` +
        `<text class="lbl" x="272" y="${y + 14}" font-family="Be Vietnam Pro, sans-serif" font-size="9" fill="currentColor">${use}</text>`).join("") +
      label(180, 162, "Dây 24 chân (20+4) đưa cả 3.3 V, 5 V và 12 V xuống bo mạch", 9),
      "Power supply converts wall AC to DC rails: +12 V for video cards and drives, +5 V for older parts, +3.3 V for M.2 and RAM"),
  });

  // ---- Bài 09: hypervisor types, cloud service models ----
  const layer = (x, y, w, t, hi) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="4" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .28 : 1}" stroke="currentColor" stroke-width="1.4"/>` +
    `<text class="lbl" x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10" fill="currentColor">${t}</text>`;
  Object.assign(F, {
    hypervisors: S("0 0 440 200",
      label(105, 16, "Type 1 · bare metal", 12) + label(325, 16, "Type 2 · hosted", 12) +
      // Type 1: hardware → hypervisor → VMs
      layer(20, 160, 170, "Phần cứng (hardware)") + layer(20, 130, 170, "Hypervisor", true) +
      [0, 1, 2].map((i) => layer(20 + i * 58, 32, 54, "App") + layer(20 + i * 58, 62, 54, "OS khách") + layer(20 + i * 58, 92, 54, "VM")).join("") +
      // Type 2: hardware → host OS → hypervisor app → VMs
      layer(240, 160, 180, "Phần cứng (hardware)") + layer(240, 130, 180, "Host OS (Windows, macOS…)") +
      layer(240, 100, 116, "Hypervisor (app)", true) + layer(360, 100, 60, "App khác") +
      [0, 1].map((i) => layer(240 + i * 59, 40, 56, "OS khách") + layer(240 + i * 59, 70, 56, "VM")).join(""),
      "Type 1 hypervisor runs directly on hardware; Type 2 hypervisor runs as an application on a host operating system"),
    cloudmodels: S("0 0 420 222",
      ["IaaS", "PaaS", "SaaS"].map((m, c) => {
        const x = 20 + c * 135, mine = [4, 2, 0][c];
        return label(x + 60, 16, m, 13) +
          ["Ứng dụng", "Dữ liệu", "Runtime", "Hệ điều hành", "Ảo hoá", "Server · lưu trữ · mạng"].map((t, r) => layer(x, 26 + r * 28, 120, t, r < mine)).join("");
      }).join("") +
      `<rect x="20" y="202" width="14" height="12" rx="2" fill="var(--accent)" fill-opacity=".28" stroke="currentColor"/>` + label(92, 212, "Khách hàng tự quản lý", 10) +
      `<rect x="200" y="202" width="14" height="12" rx="2" fill="var(--card)" stroke="currentColor"/>` + label(274, 212, "Nhà cung cấp cloud lo", 10),
      "Cloud service models: in IaaS the customer manages OS, runtime, data and apps; in PaaS only data and apps; in SaaS the provider manages everything"),
    // Bài 10: localize a fault by the last boot stage that worked
    bootstages: S("0 0 476 168",
      [["1 · Nguồn", ["Không đèn, không quạt", "→ ổ cắm, công tắc PSU,", "dây nút nguồn, PSU"]],
       ["2 · POST", ["Quạt quay, màn đen,", "tiếng bíp → RAM, CPU,", "card màn hình, bo mạch"]],
       ["3 · Ổ khởi động", ["Bootable device", "not found → boot order,", "cáp, ổ đĩa hỏng"]],
       ["4 · Hệ điều hành", ["BSOD, tắt ngẫu nhiên,", "chậm → nhiệt, RAM,", "driver, nguồn yếu"]]].map(([t, lines], i) => {
        const x = 6 + i * 117;
        return layer(x, 12, 108, t, true) + (i < 3 ? `<path d="M${x + 109} 24 h7" stroke="currentColor" stroke-width="1.6"/><path d="M${x + 112} 20 l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>` : "") +
          `<rect x="${x}" y="48" width="108" height="62" rx="4" fill="var(--card)" stroke="currentColor" stroke-width="1" opacity=".9"/>` +
          lines.map((l, k) => label(x + 54, 64 + k * 15, l, 8.5)).join("");
      }).join("") +
      label(238, 136, "Hỏng ở chặng nào thì nghi linh kiện của chặng đó", 10) +
      label(238, 154, "(chặng trước đã chạy được = phần đó còn tốt)", 9),
      "Boot stages: power, POST, boot device, operating system. The last stage that works tells you where to look"),
    // Bài 11: what a laser print defect looks like → which part to suspect
    printdefects: S("0 0 476 182",
      [["Lines down", "drum trầy/bẩn"], ["Faded", "sắp hết toner"], ["Speckling", "toner vãi, drum"], ["Echo image", "drum chưa xoá sạch"], ["Not fusing", "fuser hỏng"]].map(([t, cause], i) => {
        const x = 10 + i * 93, bar = (r, dy = 0, op = 0.7) => `<rect x="${x + 10}" y="${20 + r * 11 + dy}" width="${54 - (r % 3) * 12}" height="5" rx="1" fill="currentColor" opacity="${op}"/>`;
        let body = [0, 1, 2, 3, 4, 5].map((r) => bar(r, 0, i === 1 ? 0.18 : 0.7)).join("");
        if (i === 0) body += `<path d="M${x + 50} 14 V104" stroke="currentColor" stroke-width="2.4"/>`;
        if (i === 2) body += [[16, 88], [44, 92], [60, 82], [26, 98], [52, 100], [36, 84], [64, 96]].map(([dx, y]) => pin(x + dx, y, 1.6)).join("");
        if (i === 3) body = [0, 1, 2].map((r) => bar(r)).join("") + [0, 1, 2].map((r) => bar(r, 50, 0.22)).join("");
        if (i === 4) body += `<path d="M${x + 8} 62 q30 -10 60 4" stroke="currentColor" stroke-width="12" stroke-linecap="round" fill="none" opacity=".25"/>`;
        return `<rect x="${x}" y="8" width="76" height="102" rx="2" fill="var(--card)" stroke="currentColor" stroke-width="1.6"/>` + body +
          label(x + 38, 128, t, 10.5) + label(x + 38, 144, cause, 8.5);
      }).join("") +
      label(238, 172, "Laser: vạch dọc + đốm + bóng mờ → drum · chạm tay bị nhoè → fuser", 9.5),
      "Laser print defects: vertical lines (drum), faded print (low toner), speckling (loose toner), echo image (drum cleaning), toner not fused (fuser)"),
    // Bài 14: workgroup (each PC keeps its own accounts) vs domain (one central directory)
    domainworkgroup: S("0 0 476 176",
      (() => {
        const box = (x, y, t, sub, hi, w = 76) => `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="32" rx="4" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .2 : 1}" stroke="currentColor" stroke-width="1.4"/>` +
          label(x, y - 2, t, 9.5) + label(x, y + 10, sub, 8);
        const line = (a, b) => `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="currentColor" stroke-width="1.2" opacity=".55"/>`;
        const W = [[118, 40], [50, 120], [186, 120]];
        const D = [[358, 82], [280, 30], [436, 30], [358, 150]];
        return line(W[0], W[1]) + line(W[0], W[2]) + line(W[1], W[2]) +
          W.map(([x, y], i) => box(x, y, "PC " + (i + 1), "tài khoản riêng")).join("") +
          [1, 2, 3].map((i) => line(D[0], D[i])).join("") +
          box(D[0][0], D[0][1], "Active Directory", "domain controller", true, 108) +
          [1, 2, 3].map((i) => box(D[i][0], D[i][1], "PC " + i, "đăng nhập chung")).join("") +
          label(118, 166, "Workgroup: ngang hàng, mỗi máy tự quản", 9.5) + `<path d="M238 8 V170" stroke="currentColor" stroke-width="1" opacity=".3"/>`;
      })(),
      "Workgroup: three peer PCs, each with its own accounts. Domain: PCs sign in through one central Active Directory domain controller"),
    // Bài 13: three performance tools, chosen by the question being asked
    perfladder: S("0 0 476 150",
      [["Task Manager", "Ctrl + Shift + Esc", ["Xem nhanh, ngay bây giờ", "End task app bị treo", "Tắt app khởi động"]],
       ["Resource Monitor", "resmon.exe", ["Chi tiết từng tiến trình", "Ai đang ghi ổ, dùng cổng nào", "Ai đang giữ file"]],
       ["Performance Monitor", "perfmon.msc", ["Ghi số liệu nhiều giờ, nhiều ngày", "Xem lại bằng báo cáo", "Tìm xu hướng"]]].map(([t, cmd, lines], i) => {
        const x = 8 + i * 156;
        return `<rect x="${x}" y="10" width="148" height="112" rx="5" fill="${i === 1 ? "var(--accent)" : "var(--card)"}" fill-opacity="${i === 1 ? .16 : 1}" stroke="currentColor" stroke-width="1.4"/>` +
          label(x + 74, 30, t, 11) + label(x + 74, 46, cmd, 9) + lines.map((l, k) => label(x + 74, 70 + k * 16, l, 8.8)).join("") +
          (i < 2 ? `<path d="M${x + 149} 66 h6" stroke="currentColor" stroke-width="1.6"/><path d="M${x + 152} 62 l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>` : "");
      }).join("") +
      label(238, 142, "Càng sang phải càng chi tiết và càng dài hạn", 10),
      "Performance tools: Task Manager for a quick look now, Resource Monitor for per-process detail now, Performance Monitor for long-term logging and reports"),
    // Bài 12: MBR vs GPT partition layout
    mbrgpt: S("0 0 476 176",
      (() => {
        const seg = (y, parts) => { let x = 18; return parts.map(([t, w, hi]) => { const r = `<rect x="${x}" y="${y}" width="${w}" height="34" rx="3" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .28 : 1}" stroke="currentColor" stroke-width="1.4"/>` + label(x + w / 2, y + 21, t, 9.5); x += w; return r; }).join(""); };
        return label(238, 18, "MBR · BIOS cũ · tối đa 4 phân vùng chính · ổ ≤ 2 TB", 10) +
          seg(28, [["MBR", 44, true], ["Partition 1", 100], ["Partition 2", 100], ["Partition 3", 100], ["Partition 4", 96]]) +
          label(238, 104, "GPT · UEFI · tới 128 phân vùng · ổ > 2 TB", 10) +
          seg(114, [["GPT", 44, true], ["P1", 70], ["P2", 70], ["…", 60], ["P128", 90], ["Bản sao GPT", 106, true]]) +
          label(238, 168, "GPT giữ thêm một bản sao bảng phân vùng ở cuối ổ để dự phòng", 9.5);
      })(),
      "Disk layouts: MBR holds up to four primary partitions on disks up to 2 TB; GPT holds up to 128 partitions in Windows, supports disks over 2 TB, and keeps a backup copy at the end of the disk"),
    // Bài 12: Windows editions as steps; each step adds features
    wineditions: S("0 0 476 206",
      [["Home", 70, ["Workgroup", "RAM 128 GB"]],
       ["Pro", 110, ["+ Domain, RDP host", "+ BitLocker", "+ gpedit.msc", "RAM 2 TB"]],
       ["Pro for Workstations", 140, ["+ ReFS", "+ nhiều CPU", "RAM 6 TB"]],
       ["Enterprise", 150, ["Cấp phép số lượng lớn", "+ quản lý, bảo mật", "RAM 6 TB"]]].map(([t, h, lines], i) => {
        const x = 10 + i * 116, y = 180 - h;
        return `<rect x="${x}" y="${y}" width="108" height="${h}" rx="4" fill="${i ? "var(--card)" : "var(--accent)"}" fill-opacity="${i ? 1 : .2}" stroke="currentColor" stroke-width="1.4"/>` +
          label(x + 54, y + 18, t, i === 2 ? 8.5 : 10) + lines.map((l, k) => label(x + 54, y + 36 + k * 15, l, 8.5)).join("");
      }).join("") +
      label(238, 198, "Đề cương liệt kê Pro for Workstations ở Windows 10; Windows 11: Home, Pro, Enterprise", 9),
      "Windows editions as steps: Home (workgroup, 128 GB RAM), Pro (domain, RDP host, BitLocker, gpedit.msc, 2 TB), Pro for Workstations (ReFS, 6 TB), Enterprise (volume licensing, 6 TB)"),
    // Bài 11: test outward from the PC; the first step that fails is where the problem is
    pingladder: S("0 0 476 160",
      [["1 · ipconfig", ["169.254.x.x?", "→ DHCP, cáp,", "Wi-Fi"]],
       ["2 · ping gateway", ["ping 192.168.1.1", "lỗi → cáp, switch,", "AP, VLAN"]],
       ["3 · ping IP ngoài", ["ping 8.8.8.8", "lỗi → router,", "nhà mạng"]],
       ["4 · ping tên", ["ping google.com", "lỗi (IP vẫn được)", "→ DNS"]]].map(([t, lines], i) => {
        const x = 6 + i * 117;
        return layer(x, 12, 108, t, true) + (i < 3 ? `<path d="M${x + 109} 24 h7" stroke="currentColor" stroke-width="1.6"/><path d="M${x + 112} 20 l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>` : "") +
          `<rect x="${x}" y="48" width="108" height="62" rx="4" fill="var(--card)" stroke="currentColor" stroke-width="1" opacity=".9"/>` +
          lines.map((l, k) => label(x + 54, 66 + k * 15, l, 8.5)).join("");
      }).join("") +
      label(238, 138, "Đi từ máy mình ra ngoài; bước đầu tiên bị lỗi = chỗ cần sửa", 10),
      "Network test ladder: check the IP address, ping the gateway, ping an outside IP, then ping a name. The first failing step shows where the fault is"),
    // Bài 15: Linux permission string -rwxr-xr-- read as owner / group / others and as the number 754
    chmodbits: S("0 0 476 178",
      (() => {
        const cell = (x, t, hi) => `<rect x="${x}" y="34" width="28" height="30" rx="3" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .28 : 1}" stroke="currentColor" stroke-width="1.4"/>` + label(x + 14, 54, t, 13);
        const groups = [[74, "rwx", "Owner (u)", "4+2+1 = 7"], [184, "r-x", "Group (g)", "4+0+1 = 5"], [294, "r--", "Others (o)", "4+0+0 = 4"]];
        return label(238, 20, "ls -l report.sh  →  -rwxr-xr--", 10.5) +
          cell(22, "-") + label(36, 82, "loại", 8.5) + label(36, 94, "- file · d thư mục", 7.5) +
          groups.map(([x, s, name, sum]) => [...s].map((ch, k) => cell(x + k * 30, ch, ch !== "-")).join("") +
            `<path d="M${x} 70 v4 h88 v-4" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".6"/>` +
            label(x + 44, 88, name, 9.5) + label(x + 44, 106, sum, 10)).join("") +
          `<rect x="398" y="34" width="70" height="30" rx="4" fill="var(--accent)" fill-opacity=".2" stroke="currentColor" stroke-width="1.4"/>` + label(433, 53, "chmod 754", 10) +
          label(433, 88, "= cùng quyền", 8.5) +
          label(238, 138, "r = 4 (đọc) · w = 2 (ghi) · x = 1 (chạy) · - = 0", 10.5) +
          label(238, 162, "chmod đổi quyền · chown đổi chủ sở hữu (chown alice report.sh)", 9.5);
      })(),
      "Linux permissions: the string -rwxr-xr-- means a file whose owner can read, write and run it, whose group can read and run it, and whose others can only read it. With r=4, w=2, x=1 this is chmod 754"),
    // Bài 15: Linux folders that the exam asks about, with the five /etc files
    linuxfs: S("0 0 476 206",
      (() => {
        const box = (x, y, t, sub, hi) => `<rect x="${x - 42}" y="${y - 16}" width="84" height="32" rx="4" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .22 : 1}" stroke="currentColor" stroke-width="1.4"/>` +
          label(x, y - 2, t, 10) + label(x, y + 10, sub, 7.8);
        const kids = [[52, "/etc", "file cấu hình", true], [145, "/home", "thư mục người dùng"], [238, "/root", "home của root"], [331, "/boot", "kernel, bootloader"], [424, "/var", "log: /var/log"]];
        const files = [["/etc/passwd", "danh sách tài khoản"], ["/etc/shadow", "mật khẩu đã băm (chỉ root đọc)"], ["/etc/hosts", "tên → IP, xét trước DNS"],
                       ["/etc/fstab", "ổ tự mount khi khởi động"], ["/etc/resolv.conf", "địa chỉ DNS server"]];
        return kids.map(([x]) => `<path d="M238 32 V44 H${x} V56" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/>`).join("") +
          box(238, 18, "/", "thư mục gốc (root)") + kids.map(([x, t, s, hi]) => box(x, 72, t, s, hi)).join("") +
          `<path d="M52 88 V104" stroke="currentColor" stroke-width="1.4"/>` +
          `<rect x="10" y="104" width="456" height="96" rx="5" fill="var(--accent)" fill-opacity=".08" stroke="currentColor" stroke-width="1.2"/>` +
          files.map(([f, m], i) => { const x = i < 3 ? 118 : 352, y = 124 + (i % 3) * 26; return label(x - 62, y, f, 10) + label(x + 48, y, m, 8.5); }).join("") +
          label(352, 176, "đều là file văn bản, sửa bằng nano", 8.5);
      })(),
      "Linux folders: / at the top; /etc holds configuration files such as passwd (accounts), shadow (hashed passwords), hosts (local name to IP), fstab (drives mounted at boot) and resolv.conf (DNS servers); /home holds users' folders, /root is the root user's home, /boot holds the kernel and bootloader, /var holds logs"),
    // Bài 16: the three authentication factor types; MFA needs two different types
    mfafactors: S("0 0 476 186",
      [["Thứ bạn BIẾT", "something you know", ["Mật khẩu", "PIN", "Câu hỏi bảo mật"]],
       ["Thứ bạn CÓ", "something you have", ["Smart card, key fob", "Hardware token", "Điện thoại: app, SMS, TOTP"]],
       ["Thứ bạn LÀ", "something you are", ["Vân tay, lòng bàn tay", "Khuôn mặt, võng mạc", "Giọng nói"]]].map(([t, en, lines], i) => {
        const x = 8 + i * 156;
        return `<rect x="${x}" y="10" width="148" height="112" rx="5" fill="var(--accent)" fill-opacity="${.1 + i * .08}" stroke="currentColor" stroke-width="1.4"/>` +
          label(x + 74, 30, t, 11) + label(x + 74, 45, en, 8.5) + lines.map((l, k) => label(x + 74, 70 + k * 17, l, 9)).join("");
      }).join("") +
      label(238, 146, "MFA = ít nhất 2 nhóm KHÁC nhau: mật khẩu + mã trên điện thoại", 10) +
      label(238, 168, "Mật khẩu + PIN vẫn chỉ là 1 nhóm (đều là thứ bạn biết) → không phải MFA", 9.5),
      "Authentication factors: something you know (password, PIN), something you have (smart card, key fob, hardware token, phone), something you are (fingerprint, face, retina, voice). MFA needs two different factor types"),
    // Bài 16: share and NTFS permissions; over the network both apply and the stricter one wins
    ntfsshare: S("0 0 476 196",
      (() => {
        const gate = (x, t, sub, perm) => `<rect x="${x}" y="40" width="100" height="58" rx="5" fill="var(--card)" stroke="currentColor" stroke-width="1.4"/>` +
          label(x + 50, 60, t, 10.5) + label(x + 50, 74, sub, 8) + label(x + 50, 90, perm, 10);
        const arrow = (x1, x2, y) => `<path d="M${x1} ${y} H${x2}" stroke="currentColor" stroke-width="1.6"/><path d="M${x2 - 4} ${y - 4} l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
        return label(56, 24, "Qua mạng (\\\\pc\\share)", 9.5) +
          `<rect x="8" y="52" width="84" height="34" rx="4" fill="var(--card)" stroke="currentColor" stroke-width="1.4"/>` + label(50, 73, "Người dùng", 9.5) +
          arrow(92, 128, 69) + gate(128, "Share", "cửa vào qua mạng", "Read") + arrow(228, 262, 69) +
          gate(262, "NTFS", "quyền trên file", "Full Control") + arrow(362, 386, 69) +
          `<rect x="386" y="44" width="82" height="50" rx="5" fill="var(--accent)" fill-opacity=".25" stroke="currentColor" stroke-width="1.4"/>` + label(427, 64, "Thực tế", 9.5) + label(427, 82, "Read", 11) +
          label(238, 124, "Qua mạng: đi qua cả hai cửa → lấy quyền CHẶT hơn", 10) +
          label(238, 148, "Ngồi tại máy: chỉ có cửa NTFS → Full Control", 10) +
          label(238, 176, "Trong mỗi loại: quyền các nhóm cộng dồn · Deny thắng Allow", 9.5);
      })(),
      "Share and NTFS permissions: over the network a user passes through both the share permission and the NTFS permission, and the more restrictive one applies (Read and Full Control give Read). Signed in locally, only NTFS applies"),
    // Bài 17: malware grouped by what it wants
    malwaremap: S("0 0 476 214",
      [["Lây lan · giả dạng", ["Virus: bám vào file", "Trojan: giả phần mềm tốt", "Boot sector: chạy trước OS"]],
       ["Ẩn mình", ["Rootkit: quyền sâu nhất", "Fileless: chỉ ở RAM", "→ quét từ ngoài, cài lại OS"]],
       ["Theo dõi", ["Spyware: hoạt động", "Keylogger: từng phím", "Stalkerware: một người"]],
       ["Kiếm tiền", ["Ransomware: khoá file", "Cryptominer: đào coin", "Adware/PUP: quảng cáo"]]].map(([t, lines], i) => {
        const x = 6 + (i % 2) * 234, y = 8 + Math.floor(i / 2) * 98;
        return `<rect x="${x}" y="${y}" width="228" height="90" rx="5" fill="var(--accent)" fill-opacity="${.08 + i * .05}" stroke="currentColor" stroke-width="1.4"/>` +
          label(x + 114, y + 20, t, 11) + lines.map((l, k) => label(x + 114, y + 42 + k * 16, l, 9.5)).join("");
      }).join("") +
      label(238, 208, "Hỏi \"nó muốn gì?\" là ra tên: lây, ẩn, theo dõi hay lấy tiền", 9.5),
      "Malware by goal: spread or disguise (virus, Trojan, boot sector virus), hide (rootkit, fileless), spy (spyware, keylogger, stalkerware), make money (ransomware, cryptominer, adware and PUPs)"),
    // Bài 17: phishing family, by channel and by target
    phishing: S("0 0 476 196",
      (() => {
        const chip = (x, y, w, t, sub, hi) => `<rect x="${x}" y="${y}" width="${w}" height="40" rx="5" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .22 : 1}" stroke="currentColor" stroke-width="1.3"/>` +
          label(x + w / 2, y + 17, t, 10.5) + label(x + w / 2, y + 31, sub, 8.5);
        return label(238, 16, "Theo KÊNH gửi tới", 10) +
          chip(8, 24, 110, "Phishing", "email", true) + chip(124, 24, 110, "Vishing", "voice: gọi điện") + chip(240, 24, 110, "Smishing", "SMS: tin nhắn") + chip(356, 24, 112, "QR phishing", "mã QR giả") +
          label(238, 92, "Theo NGƯỜI bị nhắm", 10) +
          chip(8, 100, 148, "Phishing thường", "gửi hàng loạt") + chip(164, 100, 148, "Spear phishing", "một người, một nhóm", true) + chip(320, 100, 148, "Whaling", "\"cá lớn\": lãnh đạo", true) +
          label(238, 166, "BEC: giả hoặc chiếm email lãnh đạo, đối tác để lừa chuyển tiền", 9.5) +
          label(238, 186, "Chống: email security gateway · antiphishing training · gọi lại số chính thức", 9);
      })(),
      "Phishing family by channel: phishing (email), vishing (voice), smishing (SMS), QR code phishing. By target: mass phishing, spear phishing (a specific person or group), whaling (executives). Business email compromise tricks staff into sending money"),
    // Bài 18: the 10 malware removal steps, in two rows of five
    malwaresteps: S("0 0 476 224",
      (() => {
        const steps = [["Điều tra", "xác nhận triệu chứng"], ["Cách ly", "rút mạng"], ["Tắt", "System Restore"], ["Xử lý", "bắt đầu gỡ"], ["Cập nhật", "anti-malware"],
                       ["Quét, gỡ", "Safe Mode, WinPE"], ["Cài lại", "nếu vẫn còn"], ["Lên lịch quét", "chạy update"], ["Bật lại", "Restore + điểm mới"], ["Dạy", "người dùng"]];
        const box = (i) => {
          const row = i < 5 ? 0 : 1, col = row ? 9 - i : i, x = 6 + col * 94, y = row ? 128 : 24;
          const hi = i === 2 || i === 8;
          return `<rect x="${x}" y="${y}" width="88" height="62" rx="5" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .22 : 1}" stroke="currentColor" stroke-width="1.4"/>` +
            label(x + 44, y + 17, String(i + 1), 12) + label(x + 44, y + 35, steps[i][0], 10) + label(x + 44, y + 50, steps[i][1], 8);
        };
        const arrows = [0, 1, 2, 3].map((c) => { const x = 6 + c * 94 + 88; return `<path d="M${x} 55 h6" stroke="currentColor" stroke-width="1.6"/><path d="M${x + 2} 51 l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>`; }).join("") +
          [1, 2, 3, 4].map((c) => { const x = 6 + c * 94; return `<path d="M${x} 159 h-6" stroke="currentColor" stroke-width="1.6"/><path d="M${x - 2} 155 l-4 4 l4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>`; }).join("") +
          `<path d="M420 86 V128" stroke="currentColor" stroke-width="1.6"/><path d="M416 122 l4 6 l4 -6" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
        return label(238, 14, "Tô màu: tắt System Restore ở bước 3, bật lại ở bước 9", 9.5) + Array.from({ length: 10 }, (_, i) => box(i)).join("") + arrows +
          label(238, 210, "Mẹo: Điều · Cách · Tắt · Xử · Cập · Quét · Cài · Lịch · Bật · Dạy", 9.5);
      })(),
      "Malware removal in 10 steps: investigate and verify, quarantine, disable System Restore, remediate, update anti-malware, scan and remove in Safe Mode or a preinstallation environment, reimage or reinstall, schedule scans and updates, enable System Restore and create a restore point, educate the user"),
    // Bài 18: phone screen locks from weakest to strongest
    screenlocks: S("0 0 476 128",
      [["Swipe", "ai cũng mở"], ["Pattern", "để lại vết tay"], ["PIN", "6 số trở lên"], ["Vân tay", "kèm PIN dự phòng"], ["Khuôn mặt", "kèm PIN dự phòng"]].map(([t, sub], i) => {
        const x = 8 + i * 93, h = 34 + i * 12, y = 96 - h;
        return `<rect x="${x}" y="${y}" width="86" height="${h}" rx="4" fill="var(--accent)" fill-opacity="${.06 + i * .06}" stroke="currentColor" stroke-width="1.3"/>` +
          label(x + 43, y + 16, t, 10.5) + label(x + 43, y + 30, sub, 8);
      }).join("") +
      `<path d="M20 108 H456" stroke="currentColor" stroke-width="1.4"/><path d="M450 104 l6 4 l-6 4" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
      label(238, 122, "yếu → mạnh · thêm device encryption, khoá sau nhiều lần sai, remote wipe", 9),
      "Mobile screen locks from weakest to strongest: swipe, pattern, PIN, fingerprint, facial recognition (biometrics fall back to a PIN)"),
    // Bài 19: reuse the drive (wipe) or destroy it (physical), plus the certificate when outsourced
    datadestroy: S("0 0 476 206",
      (() => {
        const card = (x, y, w, t, sub, hi) => `<rect x="${x}" y="${y}" width="${w}" height="40" rx="5" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .2 : 1}" stroke="currentColor" stroke-width="1.3"/>` +
          label(x + w / 2, y + 17, t, 10.5) + label(x + w / 2, y + 31, sub, 8.3);
        return label(118, 16, "DÙNG LẠI ổ (tặng, bán, cấp máy mới)", 9.5) + label(358, 16, "KHÔNG dùng lại → phá huỷ", 9.5) +
          card(8, 24, 220, "Standard format", "chỉ xoá bảng file → khôi phục ĐƯỢC") +
          card(8, 70, 220, "Low-level format", "ghi lại cả ổ ở mức sâu") +
          card(8, 116, 220, "Erase / wipe", "ghi đè mọi sector · secure erase (SSD)", true) +
          card(248, 24, 106, "Drilling", "khoan lỗ") + card(362, 24, 106, "Shredding", "xé nhỏ · cả SSD", true) +
          card(248, 70, 106, "Degaussing", "nam châm · CHỈ HDD") + card(362, 70, 106, "Incineration", "đốt thành tro") +
          card(248, 116, 220, "Thuê bên thứ ba", "đòi certificate of destruction") +
          `<path d="M238 22 V156" stroke="currentColor" stroke-width="1" opacity=".35"/>` +
          label(238, 178, "Càng xuống dưới càng chắc · SSD: degauss vô tác dụng", 9.5) +
          label(238, 198, "Rác điện tử (pin, màn hình): theo quy định môi trường", 9);
      })(),
      "Data destruction: to reuse a drive, a standard format is not enough (data is recoverable); use low-level format or erase/wipe. To destroy: drilling, shredding (works for SSDs), degaussing (magnetic drives only), incineration. Outsourced destruction comes with a certificate of destruction"),
    // Bài 19: SOHO router settings by side (Internet side, router itself, Wi-Fi)
    sohorouter: S("0 0 476 214",
      (() => {
        const panel = (x, t, lines, hi) => `<rect x="${x}" y="40" width="148" height="128" rx="6" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .14 : 1}" stroke="currentColor" stroke-width="1.4"/>` +
          label(x + 74, 60, t, 11) + lines.map((l, k) => label(x + 74, 82 + k * 17, l, 8.8)).join("");
        return label(82, 26, "Internet", 10) + label(238, 26, "Router", 10) + label(394, 26, "Mạng trong · Wi-Fi", 10) +
          panel(8, "Phía Internet (WAN)", ["Tắt UPnP", "Port forwarding có chủ đích", "Screened subnet (DMZ)", "IP filtering", "Đóng cổng không dùng"]) +
          panel(164, "Chính router", ["Đổi mật khẩu mặc định", "Cập nhật firmware", "Quản trị qua HTTPS, từ LAN", "Content filtering", "Đặt ở chỗ có khoá"], true) +
          panel(320, "Wi-Fi", ["Đổi SSID mặc định", "Ẩn SSID: phụ, không đủ", "WPA3 hoặc WPA2-AES", "Guest network riêng", "Không dùng WPS"]) +
          label(238, 190, "Thứ tự làm với router mới: đổi mật khẩu → cập nhật firmware → mã hoá Wi-Fi", 9.5);
      })(),
      "SOHO router security by area: Internet side (disable UPnP, deliberate port forwarding, screened subnet, IP filtering, close unused ports), the router itself (change default password, update firmware, manage over HTTPS from the LAN, content filtering, secure placement), Wi-Fi (change default SSID, hiding the SSID is not real security, WPA3 or WPA2-AES, separate guest network)"),
    // Bài 20: where Windows startup stops, and the matching symptom and first tool
    bootladder: S("0 0 476 236",
      [["Bật nguồn", "không đèn, không quạt", "nguồn, dây, PSU"],
       ["Firmware, POST", "bíp, màn hình đen", "RAM, card (Core 1)"],
       ["Tìm ổ khởi động", "No OS found", "rút USB, boot order, ổ"],
       ["Bootloader", "boot loop, lỗi BCD", "Startup Repair, bootrec"],
       ["Windows nạp", "BSOD, treo", "Safe Mode, roll back"],
       ["Đăng nhập", "slow profile load", "rebuild profile, giờ"]].map(([t, sym, fix], i) => {
        const y = 8 + i * 36, hi = i >= 2;
        return `<rect x="8" y="${y}" width="128" height="30" rx="4" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .16 + i * .03 : 1}" stroke="currentColor" stroke-width="1.3"/>` +
          label(72, y + 19, (i + 1) + " · " + t, 9.5) +
          `<path d="M140 ${y + 15} h14" stroke="currentColor" stroke-width="1.2" opacity=".6"/>` +
          label(236, y + 19, sym, 9.5) + `<path d="M318 ${y + 15} h14" stroke="currentColor" stroke-width="1.2" opacity=".6"/>` + label(402, y + 19, fix, 9.5) +
          (i < 5 ? `<path d="M72 ${y + 30} v6" stroke="currentColor" stroke-width="1.3"/>` : "");
      }).join("") +
      label(236, 230, "Chặng tô màu là Core 2 · bước nào dừng thì sửa đúng chặng đó", 9.5),
      "Windows startup stages with symptom and first fix: power (PSU), firmware and POST (RAM, video), finding the boot drive (No OS found: remove USB, boot order), bootloader (Startup Repair, bootrec), Windows loading (BSOD: Safe Mode, roll back driver), sign-in (slow profile: rebuild profile, time)"),
    // Bài 20: PC and browser security symptoms mapped to the likely cause
    secsymptoms: S("0 0 476 214",
      [["Pop-up liên tục", "adware, extension lạ"], ["Bị chuyển sang trang giả", "file hosts, DNS, extension"], ["Cảnh báo chứng chỉ", "sai ngày giờ → nếu đúng giờ: on-path"],
       ["\"Antivirus\" lạ đòi tiền", "rogue AV (scareware)"], ["File đổi đuôi, không mở được", "ransomware → cách ly"], ["Mất mạng, update lỗi, AV bị tắt", "malware đổi proxy/DNS, chặn bảo vệ"]].map(([sym, cause], i) => {
        const y = 8 + i * 33;
        return `<rect x="8" y="${y}" width="200" height="27" rx="4" fill="var(--card)" stroke="currentColor" stroke-width="1.2"/>` + label(108, y + 17, sym, 9.5) +
          `<path d="M210 ${y + 13} h22" stroke="currentColor" stroke-width="1.4"/><path d="M228 ${y + 9} l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
          `<rect x="236" y="${y}" width="232" height="27" rx="4" fill="var(--accent)" fill-opacity=".14" stroke="currentColor" stroke-width="1.2"/>` + label(352, y + 17, cause, 9);
      }).join("") +
      label(238, 210, "Đã nghi malware → làm theo 10 bước (Bài 18)", 9.5),
      "PC security symptoms and likely causes: frequent pop-ups (adware, bad extension), redirection (hosts file, DNS, extension), certificate warnings (wrong date and time, otherwise on-path), fake antivirus asking for money (rogue antivirus), renamed files that will not open (ransomware), no network with failed updates and disabled antivirus (malware changing proxy or DNS)"),
    // Bài 21: ticket life from report to knowledge base article
    ticketflow: S("0 0 476 112",
      [["Người dùng báo", "gọi, email, cổng"], ["Tạo ticket", "user, device, mô tả"], ["Tier 1", "category, severity"],
       ["Escalate", "Tier 2 → Tier 3"], ["Đóng ticket", "resolution + KB"]].map(([t, sub], i) => {
        const x = 6 + i * 94;
        return `<rect x="${x}" y="14" width="84" height="40" rx="5" fill="${i === 4 ? "var(--accent)" : "var(--card)"}" fill-opacity="${i === 4 ? .16 : 1}" stroke="currentColor" stroke-width="1.3"/>` +
          label(x + 42, 38, t, 10) + label(x + 42, 70, sub, 8.5) +
          (i < 4 ? `<path d="M${x + 85} 34 h8" stroke="currentColor" stroke-width="1.4"/><path d="M${x + 90} 30 l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/>` : "");
      }).join("") +
      label(238, 98, "Suốt quá trình: progress notes rõ ràng · đóng: problem resolution", 9.5),
      "Ticket flow: user reports by phone, email or portal; ticket created with user info, device info and description; Tier 1 sets category and severity; escalation to Tier 2 then Tier 3; ticket closed with problem resolution and a knowledge base article"),
    // Bài 21: change management steps in order
    changeflow: S("0 0 476 252",
      [["Request form", "purpose · scope · change type · date/time"], ["Risk analysis", "affected systems, impact, risk level"],
       ["Change board (CAB)", "duyệt hoặc từ chối"], ["Sandbox testing", "thử ở môi trường tách biệt"],
       ["Implementation", "có sẵn rollback plan + backup plan"], ["Peer review", "người khác kiểm tra lại"],
       ["End-user acceptance", "người dùng xác nhận → đóng"]].map(([t, d], i) => {
        const y = 6 + i * 33;
        return `<rect x="8" y="${y}" width="150" height="26" rx="4" fill="${i === 2 ? "var(--accent)" : "var(--card)"}" fill-opacity="${i === 2 ? .18 : 1}" stroke="currentColor" stroke-width="1.3"/>` +
          label(83, y + 17, (i + 1) + " · " + t, 9.5) +
          `<path d="M160 ${y + 13} h14" stroke="currentColor" stroke-width="1.2" opacity=".6"/>` + label(320, y + 17, d, 9.5) +
          (i < 6 ? `<path d="M83 ${y + 26} v7" stroke="currentColor" stroke-width="1.3"/>` : "");
      }).join("") +
      label(238, 248, "Không có phê duyệt thì không làm · lỗi thì chạy rollback plan", 9.5),
      "Change management steps: request form with purpose, scope, change type and date; risk analysis of affected systems; change advisory board approval; sandbox testing; implementation with rollback and backup plans; peer review; end-user acceptance"),
    // Bài 21: full + incremental vs full + differential, and what a Friday restore needs
    backuptypes: S("0 0 476 200",
      [["Incremental", ["Full", "Δ T2", "Δ T3", "Δ T4", "Δ T5"], [1, 1, 1, 1, 1], "Khôi phục thứ Sáu: full + cả 4 bản (backup nhanh, khôi phục chậm)"],
       ["Differential", ["Full", "Δ T2", "Δ T2–T3", "Δ T2–T4", "Δ T2–T5"], [1, 0, 0, 0, 1], "Khôi phục thứ Sáu: full + bản cuối (bản lớn dần mỗi ngày)"]].map(([name, cells, need, note], r) => {
        const y = 26 + r * 76;
        return label(44, y + 21, name, 10) + cells.map((c, i) => {
          const x = 92 + i * 76;
          return `<rect x="${x}" y="${y}" width="70" height="32" rx="4" fill="${need[i] ? "var(--accent)" : "var(--card)"}" fill-opacity="${need[i] ? .2 : 1}" stroke="currentColor" stroke-width="${need[i] ? 1.8 : 1.1}"/>` + label(x + 35, y + 20, c, 9.5);
        }).join("") + label(282, y + 50, note, 9.5);
      }).join("") +
      ["CN", "T2", "T3", "T4", "T5"].map((d, i) => label(127 + i * 76, 18, d, 9.5)).join("") +
      label(238, 192, "Ô tô màu = bản cần để khôi phục · synthetic full: ghép full + incremental trên server", 9.5),
      "Backup types over a week: full on Sunday then incremental each day needs the full plus all four incrementals to restore Friday; full then differential each day needs only the full plus the last differential, which grows each day"),
    // Bài 22: incident response when prohibited content is found
    custody: S("0 0 476 112",
      [["Phát hiện", "dừng tay, không xoá"], ["Báo quản lý", "→ pháp luật nếu cần"], ["Copy ổ", "làm trên bản sao"],
       ["Chain of custody", "ai giữ, lúc nào, vì sao"], ["Documentation", "ghi đủ chi tiết"]].map(([t, sub], i) => {
        const x = 6 + i * 94;
        return `<rect x="${x}" y="14" width="84" height="40" rx="5" fill="${i === 3 ? "var(--accent)" : "var(--card)"}" fill-opacity="${i === 3 ? .16 : 1}" stroke="currentColor" stroke-width="1.3"/>` +
          label(x + 42, 38, t, i === 3 ? 8.5 : 10) + label(x + 42, 70, sub, 8.5) +
          (i < 4 ? `<path d="M${x + 85} 34 h8" stroke="currentColor" stroke-width="1.4"/><path d="M${x + 90} 30 l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/>` : "");
      }).join("") +
      label(238, 98, "Không tự điều tra · không xem tiếp · không kể cho người khác", 9.5),
      "Incident response when prohibited content is found: stop and do not delete; inform management, who involves law enforcement if needed; copy the drive and work on the copy; keep a chain of custody of who held the evidence, when and why; document everything"),
    // Bài 22: remote access tools, who uses them, port, security note
    remoteaccess: S("0 0 476 244",
      [["RDP", "phiên desktop Windows", "3389", "sau VPN, MFA"], ["VNC", "chia sẻ màn hình, đa nền tảng", "5900", "mã hoá yếu → qua VPN"],
       ["SSH", "dòng lệnh Linux, thiết bị mạng", "22", "dùng key, tắt Telnet"], ["VPN", "đường hầm vào mạng nội bộ", "—", "MFA, client cập nhật"],
       ["MSRA · Quick Assist", "người dùng mời người giúp", "—", "chỉ khi người dùng mời"], ["RMM", "MSP quản lý nhiều máy", "—", "bảo vệ tài khoản RMM"],
       ["SPICE", "màn hình máy ảo", "—", "dùng trong mạng tin cậy"]].map(([t, use, port, sec], i) => {
        const y = 18 + i * 32;
        const hi = i < 3;
        return `<rect x="6" y="${y}" width="112" height="26" rx="4" fill="${hi ? "var(--accent)" : "var(--card)"}" fill-opacity="${hi ? .16 : 1}" stroke="currentColor" stroke-width="1.3"/>` +
          label(62, y + 17, t, 9.5) + label(206, y + 17, use, 9) + label(306, y + 17, port, 9.5) + label(400, y + 17, sec, 9);
      }).join("") +
      label(206, 11, "Dùng để làm gì", 8.5) + label(306, 11, "Cổng", 8.5) + label(400, 11, "Bảo mật", 8.5),
      "Remote access tools: RDP for Windows desktop sessions on port 3389 behind VPN and MFA; VNC screen sharing on 5900 with weak encryption; SSH command line on 22 with keys; VPN tunnel into the network; Microsoft Remote Assistance and Quick Assist only by user invitation; RMM for managed service providers; SPICE for virtual machine displays"),
    // Bài 22: script file extensions
    scripttypes: S("0 0 476 112",
      [[".bat", "cmd.exe", "Windows"], [".ps1", "PowerShell", "Windows"], [".vbs", "VBScript", "Windows"],
       [".sh", "Bash / zsh", "Linux, macOS"], [".py", "Python", "mọi OS"], [".js", "JavaScript", "web, Node.js"]].map(([ext, lang, os], i) => {
        const x = 6 + i * 78;
        return `<rect x="${x}" y="8" width="72" height="72" rx="6" fill="${i < 3 ? "var(--card)" : "var(--accent)"}" fill-opacity="${i < 3 ? 1 : .14}" stroke="currentColor" stroke-width="1.3"/>` +
          label(x + 36, 36, ext, 15) + label(x + 36, 56, lang, 9) + label(x + 36, 70, os, 8.5);
      }).join("") +
      label(238, 102, "Thử script trong sandbox trước · script lạ có thể mang malware hoặc đổi cài đặt hệ thống", 9.5),
      "Script file types: .bat for cmd.exe, .ps1 for PowerShell, .vbs for VBScript on Windows; .sh for Bash or zsh on Linux and macOS; .py for Python on any OS; .js for JavaScript in web pages and Node.js"),
  });

  function mount(el) {
    const key = el.dataset.fig;
    let svg = F[key];
    if (!svg) { el.textContent = "[missing figure: " + key + "]"; return; }
    // data-hide-label: used in "which connector is shown?" questions — drop every text/title that would give the answer away.
    if (el.hasAttribute("data-hide-label")) {
      svg = svg.replace(/<text class="lbl"[^>]*>[\s\S]*?<\/text>/g, "").replace(/<title>[\s\S]*?<\/title>/, "<title>Figure</title>").replace(/aria-label="[^"]*"/, 'aria-label="Figure"');
    }
    el.innerHTML = `<div class="fig-scroll">${svg}</div><span class="fig-hint" aria-hidden="true">↔ Vuốt ngang để xem hết hình</span>` + (el.dataset.caption ? `<span class="fig-cap">${el.dataset.caption}</span>` : "");
    fitText(el);
  }
  // Phones: --fig-min is the width at which the smallest label is still about 11.5px. course.css uses it on small
  // screens only, where the drawing then scrolls sideways; .scrolls shows the hint while part of it is out of view.
  const watch = window.ResizeObserver && new ResizeObserver((list) => list.forEach(({ target: s }) => s.parentElement?.classList.toggle("scrolls", s.scrollWidth > s.clientWidth + 2)));
  function fitText(el) {
    const box = el.querySelector(".fig-scroll"), svg = box.firstElementChild;
    const sizes = [...svg.querySelectorAll("text")].map((t) => parseFloat(getComputedStyle(t).fontSize)).filter(Boolean);
    if (!sizes.length) return;
    svg.style.setProperty("--fig-min", Math.min(900, Math.round(svg.viewBox.baseVal.width * 11.5 / Math.min(...sizes))) + "px");
    if (watch) watch.observe(box);
  }
  const mountAll = () => document.querySelectorAll(".fig[data-fig]").forEach(mount);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll); else mountAll();
  return { svg: F, mount };
})();
