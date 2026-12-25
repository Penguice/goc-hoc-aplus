// Core 1 scenario simulation 28: inkjet, thermal and impact printers. Load last. Engine: assets/sim.js. Written for this course.
(function () {
  const INK = "#263445";
  const first = (a, x) => [x, ...a.filter((v) => v !== x)];
  const say = (en, vi) => `<p><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p>`;
  const A = {};

  // ---------- step 1: shops ----------
  const type = ["Thermal", "Impact", "Inkjet", "Laser", "3-D printer"];
  const sup = ["Heat-sensitive paper roll", "Ink ribbon and multipart paper", "CMYK ink cartridges and photo paper", "Toner cartridge and plain paper", "Plastic filament"];
  const shopPic = (c, t, inner) => `<svg viewBox="0 0 200 120"><rect x="30" y="34" width="140" height="78" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M22 34L36 10h128l14 24z" fill="${c}" stroke="${INK}" stroke-width="2"/><text x="100" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${t}</text>${inner}</svg>`;
  const shops = [
    ["Coffee kiosk", shopPic("#7a4a26", "COFFEE", `<rect x="84" y="50" width="32" height="54" fill="#f4f6f8" stroke="${INK}"/><path d="M90 60h20M90 68h20M90 76h14M90 92h20" stroke="${INK}" stroke-width="3"/>`), "Small receipts, one after another. It must be quiet, and staff do not want to change ink.", "In hóa đơn nhỏ liên tục. Phải êm, và nhân viên không muốn thay mực.", 0, "Hóa đơn, êm, không mực: máy in nhiệt. Hình ảnh hiện ra do nhiệt làm đen giấy cảm nhiệt."],
    ["Parts warehouse", shopPic("#44546a", "PARTS", `<g stroke="${INK}"><rect x="78" y="46" width="44" height="50" fill="#f7c6d0"/><rect x="72" y="51" width="44" height="50" fill="#fbe9a8"/><rect x="66" y="56" width="44" height="50" fill="#fff"/></g><path d="M72 66h32M72 75h32M72 84h22" stroke="${INK}" stroke-width="3"/>`), "Each delivery needs a white, a yellow and a pink copy, printed in one pass.", "Mỗi chuyến giao cần ba liên trắng, vàng, hồng, in một lần.", 1, "Chỉ máy in kim đập đủ mạnh để in xuyên giấy nhiều liên. Các loại khác không tạo lực ép."],
    ["Photo shop", shopPic("#b2361f", "PHOTO", `<rect x="58" y="48" width="84" height="56" fill="#8fc7ea" stroke="${INK}"/><path d="M58 104l26-30 18 18 14-12 26 24z" fill="#1f7a4d"/><circle cx="122" cy="62" r="8" fill="#ffd23f"/>`), "Few prints each day, but colors on glossy paper must look excellent. The printer itself must be cheap.", "Mỗi ngày in ít, nhưng màu trên giấy bóng phải thật đẹp. Bản thân máy in phải rẻ.", 2, "Máy phun: máy rẻ, màu ảnh đẹp, hợp in ít. Đổi lại mực đắt và đầu phun dễ tắc nếu để lâu không in."],
    ["Law office", shopPic("#1f7a4d", "LAW", `<path d="M66 100h68M66 94h68M66 88h68M66 82h68M66 76h68" stroke="#8d99a6" stroke-width="4"/><rect x="72" y="46" width="56" height="28" fill="#fff" stroke="${INK}"/><path d="M80 54h40M80 62h40" stroke="${INK}" stroke-width="3"/>`), "20,000 black text pages each month, fast and cheap per page. The pages must not fade.", "20.000 trang chữ đen mỗi tháng, nhanh và rẻ tính theo trang. Trang in không được phai.", 3, "In nhiều, chữ đen, rẻ mỗi trang: máy laser. Giấy nhiệt thì phai dần nên không dùng để lưu hồ sơ."]
  ];
  let s1 = "";
  shops.forEach(([n, pic, en, vi, i, why], k) => {
    s1 += `<div class="sim-card">${pic}<b>${n}</b>${say(en, vi)}<small>Printer type</small>{{s:t${k}}}<small>Supplies</small>{{s:u${k}}}</div>`;
    A["t" + k] = { label: `${n}, printer type`, a: type[i], opts: first(type, type[i]), why };
    A["u" + k] = { label: `${n}, supplies`, a: sup[i], opts: first(sup, sup[i]) };
  });

  // ---------- step 2: parts ----------
  const ico = {
    "Heating element": `<rect x="4" y="10" width="36" height="10" rx="2" fill="#d2452c"/><path d="M9 7q3-3 0-6M20 7q3-3 0-6M31 7q3-3 0-6" stroke="#e08a00" stroke-width="2" fill="none"/>`,
    "Feed roller": `<circle cx="22" cy="15" r="11" fill="#30343a"/><circle cx="22" cy="15" r="3" fill="#c6ccd3"/>`,
    "Ink cartridges": `<rect x="3" y="5" width="8" height="20" fill="#18a5d6"/><rect x="13" y="5" width="8" height="20" fill="#d6307f"/><rect x="23" y="5" width="8" height="20" fill="#f3c90f"/><rect x="33" y="5" width="8" height="20" fill="#222"/>`,
    "Carriage belt": `<rect x="3" y="9" width="38" height="12" rx="6" fill="none" stroke="#30343a" stroke-width="4"/>`,
    "Pin printhead": `<rect x="10" y="3" width="24" height="16" fill="#44546a"/><path d="M14 19v8M18 19v8M22 19v8M26 19v8M30 19v8" stroke="#8d99a6" stroke-width="2"/>`,
    "Ink ribbon": `<circle cx="9" cy="15" r="7" fill="#30343a"/><circle cx="35" cy="15" r="7" fill="#30343a"/><path d="M9 8h26" stroke="#5a2d82" stroke-width="4"/>`,
    "Tractor feed": `<rect x="12" y="2" width="20" height="26" fill="#fff" stroke="${INK}"/><g fill="${INK}"><circle cx="16" cy="7" r="1.800"/><circle cx="16" cy="15" r="1.800"/><circle cx="16" cy="23" r="1.800"/><circle cx="28" cy="7" r="1.800"/><circle cx="28" cy="15" r="1.800"/><circle cx="28" cy="23" r="1.800"/></g>`,
    "Fuser": `<rect x="4" y="3" width="36" height="11" rx="5" fill="#d2452c"/><rect x="4" y="16" width="36" height="11" rx="5" fill="#e08a00"/>`
  };
  const part = Object.keys(ico).map((id) => ({ id, svg: `<svg viewBox="0 0 44 30">${ico[id]}</svg>` }));
  const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="14" fill="#1668c7" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-weight="700" fill="#fff" font-size="15">${n}</text>`;
  const panel = (x, t) => `<rect x="${x}" y="46" width="284" height="336" rx="12" fill="#d5dde6" stroke="${INK}" stroke-width="2"/><text x="${x + 142}" y="32" text-anchor="middle" font-size="17" font-weight="700">${t}</text>`;
  const holes = (x) => Array.from({ length: 9 }, (_, i) => `<circle cx="${x}" cy="${92 + i * 32}" r="4.500" fill="${INK}"/>`).join("");
  const scene = `<svg viewBox="0 0 900 400" font-family="sans-serif" fill="${INK}"><rect width="900" height="400" fill="#eef3f8"/>
    ${panel(8, "Thermal printer")}
    <circle cx="105" cy="285" r="58" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="105" cy="285" r="16" fill="#c6ccd3" stroke="${INK}"/><text x="105" y="364" text-anchor="middle" font-size="13">Paper roll</text>
    <path d="M160 268Q190 220 190 150V60" fill="none" stroke="#fff" stroke-width="10"/><path d="M160 268Q190 220 190 150V60" fill="none" stroke="${INK}" stroke-width="2"/>
    <circle cx="224" cy="150" r="30" fill="#30343a"/><circle cx="224" cy="150" r="8" fill="#c6ccd3"/><rect x="146" y="122" width="38" height="56" rx="4" fill="#d2452c"/><path d="M130 132q-10 6 0 12t0 12" stroke="#e08a00" stroke-width="4" fill="none"/>
    ${num(120, 112, 1)}${num(262, 190, 2)}
    ${panel(308, "Inkjet printer")}
    <rect x="352" y="250" width="196" height="116" fill="#fff" stroke="${INK}"/><path d="M366 268h120M366 284h90" stroke="#8d99a6" stroke-width="5"/>
    <rect x="332" y="140" width="236" height="26" rx="13" fill="none" stroke="#30343a" stroke-width="7"/><circle cx="346" cy="153" r="6" fill="#8d99a6"/><circle cx="554" cy="153" r="6" fill="#8d99a6"/><path d="M326 196h248" stroke="#8d99a6" stroke-width="7"/>
    <rect x="396" y="122" width="108" height="98" rx="5" fill="#44546a"/><rect x="404" y="130" width="22" height="66" fill="#18a5d6"/><rect x="429" y="130" width="22" height="66" fill="#d6307f"/><rect x="454" y="130" width="22" height="66" fill="#f3c90f"/><rect x="479" y="130" width="18" height="66" fill="#111"/><path d="M415 222v14M440 222v14M465 222v14M488 222v14" stroke="#1668c7" stroke-width="3" stroke-dasharray="3 3"/>
    ${num(450, 100, 3)}${num(556, 120, 4)}
    ${panel(608, "Impact printer")}
    <rect x="656" y="70" width="188" height="300" fill="#fff" stroke="${INK}"/><path d="M682 70v300M818 70v300" stroke="#c6ccd3" stroke-dasharray="4 4"/>${holes(669)}${holes(831)}
    <rect x="640" y="150" width="20" height="60" rx="5" fill="#8d99a6"/><rect x="840" y="150" width="20" height="60" rx="5" fill="#8d99a6"/>
    <circle cx="694" cy="270" r="15" fill="#30343a"/><circle cx="806" cy="270" r="15" fill="#30343a"/><path d="M694 255h112" stroke="#5a2d82" stroke-width="9"/>
    <rect x="725" y="292" width="50" height="50" rx="4" fill="#44546a"/><path d="M732 292v-24M741 292v-24M750 292v-24M759 292v-24M768 292v-24" stroke="#8d99a6" stroke-width="3"/><path d="M696 226h70M696 208h100" stroke="${INK}" stroke-width="4" stroke-dasharray="4 3"/>
    ${num(796, 326, 5)}${num(694, 238, 6)}${num(874, 136, 7)}</svg>`;
  const place = [
    ["Heating element", "Thermal, position 1", "Bộ phận nóng lên theo từng chấm, làm đen giấy cảm nhiệt chạm vào nó."],
    ["Feed roller", "Thermal, position 2", "Con lăn cao su ép giấy vào đầu nhiệt và kéo giấy đi."],
    ["Ink cartridges", "Inkjet, position 3", "Bốn màu CMYK. Mực phun ra từ đầu phun ở đáy, nằm ngay trên hộp mực hoặc trên giá đỡ."],
    ["Carriage belt", "Inkjet, position 4", "Dây curoa kéo cụm hộp mực chạy ngang trang giấy. Kẹt hoặc đứt thì đầu in không di chuyển."],
    ["Pin printhead", "Impact, position 5", "Hàng kim nhỏ đập vào ruy băng tạo thành chấm. Khi chạy rất nóng, chờ nguội rồi mới chạm."],
    ["Ink ribbon", "Impact, position 6", "Dải vải thấm mực nằm giữa kim và giấy."],
    ["Tractor feed", "Impact, position 7", "Bánh răng ăn vào lỗ hai mép giấy liên tục, giữ các liên thẳng hàng."]
  ];
  place.forEach(([a, label, why], i) => { A["p" + i] = { kind: "part", label, a, why }; });

  // ---------- step 3: samples ----------
  const act = ["Run the printhead cleaning", "Align the printhead", "Clean the heating element with isopropyl alcohol", "Turn the paper roll over", "Replace the ribbon", "Replace the printhead", "Keep the receipts away from heat and light", "Replace the fuser"];
  const pg = (inner, w = 108) => `<svg viewBox="0 0 120 150"><rect x="${60 - w / 2}" y="4" width="${w}" height="142" fill="#fff" stroke="${INK}"/>${inner}</svg>`;
  const rows = (x, w, c, o) => [26, 44, 62, 80, 98, 116].map((y, i) => `<path d="M${x} ${y}h${i % 3 === 2 ? w * 0.6 : w}" stroke="${c}" stroke-width="8" opacity="${o || 1}"/>`).join("");
  const samples = [
    ["Inkjet printer", pg(`<rect x="18" y="20" width="84" height="104" fill="#3b7dbd"/><path d="M18 40h84M18 60h84M18 80h84M18 100h84" stroke="#fff" stroke-width="3"/>`), "White horizontal lines cross every picture. The printer was not used for a month.", "Vệt trắng ngang cắt qua mọi ảnh. Máy để không cả tháng.", 0, "Mực khô làm tắc lỗ phun. Chạy chương trình làm sạch đầu phun trước khi nghĩ tới thay linh kiện."],
    ["Inkjet printer", pg(`<g font-size="52" font-weight="700" text-anchor="middle"><text x="57" y="92" fill="#18a5d6" opacity=".7">A</text><text x="61" y="95" fill="#d6307f" opacity=".7">A</text><text x="65" y="98" fill="#222" opacity=".75">A</text></g>`), "New cartridges are in. Now every letter has colored edges, as if the colors were printed in different places.", "Vừa thay hộp mực mới. Giờ chữ nào cũng có viền màu, như thể các màu in lệch chỗ nhau.", 1, "Màu lệch nhau sau khi thay hộp mực: căn chỉnh (align hoặc calibrate) đầu in."],
    ["Thermal printer", pg(rows(36, 48, "#30343a") + `<path d="M66 12v128" stroke="#fff" stroke-width="7"/>`, 64), "Each receipt has one blank strip from top to bottom, always in the same place.", "Hóa đơn nào cũng có một dải trắng từ trên xuống dưới, luôn ở cùng một chỗ.", 2, "Một điểm trên đầu nhiệt bị bẩn nên cả dải giấy đi qua đó không được làm nóng. Tắt máy, chờ nguội, lau bằng cồn IPA."],
    ["Thermal printer", pg("", 64), "The paper feeds normally, but every receipt is blank. A new employee changed the roll this morning.", "Giấy chạy bình thường nhưng hóa đơn trắng trơn. Sáng nay nhân viên mới vừa thay cuộn giấy.", 3, "Giấy cảm nhiệt chỉ phủ hóa chất ở một mặt. Lắp ngược thì mặt không phủ chạm vào đầu nhiệt và không hiện chữ."],
    ["Impact printer", pg(rows(18, 84, "#30343a", ".22")), "All text is complete but pale, and it became paler every week.", "Chữ đủ nét nhưng nhạt, và tuần sau nhạt hơn tuần trước.", 4, "Nhạt dần đều là ruy băng cạn mực."],
    ["Impact printer", pg(rows(18, 84, "#30343a") + [26, 44, 62, 80, 98, 116].map((y) => `<path d="M16 ${y + 1.5}h88" stroke="#fff" stroke-width="2"/>`).join("")), "The ribbon is new. Every line of text misses the same thin row of dots.", "Ruy băng mới. Dòng chữ nào cũng thiếu cùng một hàng chấm mảnh.", 5, "Mỗi kim in một hàng chấm. Thiếu đúng một hàng là một kim đã gãy, phải thay đầu in."],
    ["Thermal printer", `<svg viewBox="0 0 120 150"><rect x="28" y="4" width="64" height="142" fill="#4d4d4d" stroke="${INK}"/>${rows(36, 48, "#2a2a2a")}</svg>`, "Printing is good. A driver's receipts turned black after a day on the dashboard in the sun.", "Máy in vẫn tốt. Hóa đơn của tài xế đen kịt sau một ngày để trên táp-lô ngoài nắng.", 6, "Giấy nhiệt đen lại khi gặp nóng và phai dần dưới ánh sáng. Máy không hỏng; cần lưu lâu thì chụp hoặc scan lại."]
  ];
  let s3 = "";
  samples.forEach(([t, pic, en, vi, i, why], k) => {
    s3 += `<div class="sim-card">${pic}<b>Sample ${k + 1} · ${t}</b>${say(en, vi)}<small>Best action</small>{{s:a${k}}}</div>`;
    A["a" + k] = { label: `Sample ${k + 1}, action`, obj: k < 6 ? "5.6" : "3.8", a: act[i], opts: first(act, act[i]), why };
  });

  SIMS.push({
    core: "Core 1", obj: "3.8", minutes: 9, title: "Inkjet, thermal and impact printers",
    q: `<p>You support the printers of several small businesses.</p><ul><li><b>Shops:</b> select the best printer type and its supplies for each shop.</li><li><b>Parts:</b> place each part at its number. One part is not used.</li><li><b>Samples:</b> look at each print sample and select the best action. One action is not used.</li></ul>`,
    vi: `<p>Bạn hỗ trợ máy in cho nhiều cửa hàng nhỏ.</p><ul><li><b>Shops:</b> chọn loại máy in và vật tư phù hợp nhất cho từng nơi.</li><li><b>Parts:</b> đặt từng bộ phận vào đúng số. Có một bộ phận không dùng đến.</li><li><b>Samples:</b> nhìn từng mẫu in và chọn cách xử lý tốt nhất. Có một cách không dùng đến.</li></ul>`,
    chips: { part },
    tabs: [
      { name: "Step 1 · Shops", html: `<div class="sim-cards">${s1}</div>` },
      { name: "Step 2 · Parts", html: `<div class="sim-palbox"><b>Parts</b>{{p:part}}</div><div class="sim-scroll"><div class="sim-scene" style="aspect-ratio:900/400">${scene}</div></div><div class="sim-legend">${place.map((_, i) => `<div><b>${i + 1}</b>{{d:p${i}}}</div>`).join("")}</div>` },
      { name: "Step 3 · Samples", html: `<div class="sim-cards">${s3}</div>` }
    ], answers: A
  });
})();
