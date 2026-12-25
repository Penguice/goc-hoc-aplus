// 3D hardware models with named parts (format: see m3d.js). Shapes are schematic: they show what to recognise, not exact scale.
// A part's description must not contain its own name: the "Đố bộ phận" game shows the description and asks for the part.
(function () {
  const D = M3D.def, R = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const jack = (g, x, y, z, c = "bk", w = .24, h = .2) => g.c("g2").box(w + .06, h + .06, .05, x, y - .03, z).c(c).box(w, h, .03, x, y, z + .03);
  const led = (g, x, y, z, c = "#6fe08a") => g.c(c).box(.05, .05, .03, x, y, z);
  const chip = (g, w, h, d, x, y, z, t) => { g.c("bk").box(w, h, d, x, y, z); if (t) g.txt(t, Math.min(d * .5, w * 1.5 / t.length), x, y + h, z, "top", "g1"); };
  const cable = (g, c, r, ...pts) => g.c(c).tube(pts, r);
  const gold = (g, n, x0, dx, y, z, w, d, h = .015) => { g.c("gold"); g.edges = false; R(n, (i) => g.box(w, h, d, x0 + i * dx, y, z)); g.edges = true; };

  // ---------- network devices ----------
  D("rack", { t: "Tủ rack", cam: [-24, 14], parts: [
    ["Khung tủ 19 inch", "Giữ mọi thiết bị thẳng hàng, có lỗ vít chuẩn hai bên.", (g) => { g.c("g3").box(3.2, .12, 1.6, 0, 0, 0).box(3.2, .12, 1.6, 0, 4.3, 0); for (const x of [-1.52, 1.52]) for (const z of [-.72, .72]) g.box(.14, 4.2, .14, x, .1, z); }],
    ["Patch panel", "Điểm cuối của cáp chạy ngầm từ bàn làm việc. Không cần điện, không xử lý dữ liệu, chỉ là chỗ cắm.", (g) => { g.c("dk").box(2.86, .42, .5, 0, 3.6, .5); R(12, (i) => jack(g, -1.2 + i * .218, 3.7, .75, "bk", .14, .16)); }, { ex: [0, 0, 1.2] }],
    ["Switch", "Nối mọi máy trong LAN, nhìn địa chỉ MAC để chuyển dữ liệu đúng cổng.", (g) => { g.c("blue").box(2.86, .46, 1.2, 0, 2.5, .15); R(12, (i) => { jack(g, -1.2 + i * .218, 2.6, .75, "bk", .14, .16); led(g, -1.2 + i * .218, 2.86, .75); }); }, { ex: [0, 0, 1.2] }],
    ["Dây patch", "Dây mạng ngắn, nối từng cổng ở trên xuống từng cổng ở dưới.", (g) => R(6, (i) => { const x = -1.2 + i * .436; cable(g, ["red", "yel", "green", "org", "sky", "lil"][i], .045, [x, 3.78, .8], [x, 3.6, 1.1], [x + .02, 3.1, 1.16], [x, 2.75, 1.08], [x, 2.68, .8]); }), { ex: [0, 0, 1.9] }],
    ["Router", "Nối mạng công ty với mạng khác, chọn đường theo địa chỉ IP.", (g) => { g.c("g1").box(2.86, .42, 1.2, 0, 1.6, .15); R(4, (i) => jack(g, -.9 + i * .3, 1.7, .75)); g.c("red").box(.5, .1, .03, .9, 1.76, .75); }, { ex: [0, 0, 1.2] }],
    ["UPS", "Bình ắc quy: giữ điện vài phút khi cúp để kịp tắt máy an toàn.", (g) => { g.c("bk").box(2.86, .9, 1.4, 0, .25, .05); g.c("mint").box(.7, .4, .03, 0, .5, .75); g.txt("100%", .2, 0, .7, .78); }, { ex: [0, 0, 1.2] }]
  ] });
  D("ap", { t: "Access point", cam: [-30, 30], parts: [
    ["Thân máy", "Nối mạng có dây sang không dây. Không định tuyến, không cấp IP.", (g) => { g.c("pap").slab(2.4, .4, 2.4, .5, 0, .1, 0); g.c("g1").slab(1.9, .1, 1.9, .4, 0, 0, 0); g.c("w").ring(.55, .45, .03, 0, .5, 0); }],
    ["Ăng-ten", "Phát và thu sóng Wi-Fi. Thường dựng thẳng đứng để phủ đều quanh phòng.", (g) => { for (const x of [-1, 1]) g.c("g2").at(x, .35, -1, { z: x * -12 }, (q) => q.cyl(.09, 1.7, 0, 0, 0)); }],
    ["Đèn trạng thái", "Xanh là đang chạy. Nhấp nháy là đang có dữ liệu.", (g) => R(3, (i) => g.c(["#6fe08a", "#6fe08a", "sky"][i]).box(.16, .04, .1, -.3 + i * .3, .5, .85))],
    ["Dây mạng có điện (PoE)", "Một sợi vừa đưa dữ liệu vừa cấp điện, nên không cần ổ điện trên trần.", (g) => { cable(g, "blue", .08, [0, .3, 1.2], [.1, .3, 1.8], [.6, .25, 2], [1.4, .12, 1.8]); g.c("sky").box(.3, .22, .35, 0, .18, 1.25); }]
  ] });
  D("modem", { t: "Cable modem", cam: [148, 24], parts: [
    ["Vỏ máy", "Đổi tín hiệu truyền hình cáp (chuẩn DOCSIS) thành mạng Ethernet.", (g) => { g.c("dk").slab(2.6, .7, 1.8, .15, 0, .06, 0); g.c("g3"); g.edges = false; R(9, (i) => g.box(2, .02, .06, 0, .76, -.6 + i * .15)); g.edges = true; }],
    ["Cổng đồng trục (F-type)", "Cáp truyền hình vặn ren vào đây. Lỏng chỗ này là mạng chập chờn.", (g) => { g.c("gold").cyl(.17, .3, -.8, .4, -1.2, "z"); g.c("w").cyl(.03, .12, -.8, .4, -1.3, "z"); cable(g, "bk", .11, [-.8, .4, -1.25], [-.8, .4, -1.8], [-1.2, .2, -2.1]); }],
    ["Cổng Ethernet", "Nối ra router hoặc thẳng vào máy tính.", (g) => { g.c("yel").box(.42, .38, .06, 0, .2, -.92); g.c("bk").box(.3, .24, .04, 0, .26, -.95); }],
    ["Cổng nguồn", "Rút ra 30 giây rồi cắm lại là cách khởi động lại nhanh nhất.", (g) => { g.c("bk").cyl(.14, .1, .8, .38, -.98, "z"); g.c("gold").cyl(.04, .14, .8, .38, -1, "z"); }],
    ["Đèn báo", "Xem đèn Online: tắt hoặc nháy mãi là nhà mạng chưa có tín hiệu.", (g) => R(5, (i) => g.c(i ? "#6fe08a" : "org").box(.08, .22, .03, -.5 + i * .25, .3, .91))]
  ] });
  D("ont", { t: "ONT: đầu cuối cáp quang", cam: [-18, 22], parts: [
    ["Hộp treo tường", "Biến ánh sáng thành tín hiệu điện cho các thiết bị trong nhà.", (g) => { g.c("g1").box(3.4, 2.6, .12, 0, 0, -.4); for (const [w, h, x, y] of [[3.4, .1, 0, 0], [3.4, .1, 0, 2.5], [.1, 2.6, -1.65, 0], [.1, 2.6, 1.65, 0]]) g.box(w, h, .7, x, y, 0); }],
    ["Bo mạch", "Chứa chip đổi quang sang điện.", (g) => { g.c("pcb").box(2.9, 1.3, .06, 0, 1.05, -.28); chip(g, .5, .1, .1, .1, 1.4, -.2); g.c("bk").box(.6, .5, .08, .3, 1.4, -.2); }],
    ["Cáp quang vào", "Đường ánh sáng từ nhà mạng, sợi mảnh, không được bẻ gập.", (g) => { g.c("green").box(.22, .2, .4, -1.2, 1.3, -.05); cable(g, "yel", .05, [-1.2, 1.35, .1], [-1.2, 1, .3], [-1.1, .3, .2], [-1.1, -.5, .1]); }],
    ["RJ45 (data)", "Cổng mạng 8 chân, nối ra router.", (g) => { jack(g, -.45, 1.9, -.2, "yel", .32, .28); cable(g, "sky", .07, [-.45, 2, -.1], [-.4, 1.2, .3], [-.35, .2, .2], [-.35, -.5, .1]); }],
    ["RJ11 (voice)", "Cổng điện thoại bàn, nhỏ hơn cổng mạng.", (g) => { jack(g, .55, 1.95, -.2, "bk", .22, .22); jack(g, .9, 1.95, -.2, "bk", .22, .22); }],
    ["Đầu F đồng trục (video)", "Ra truyền hình, đầu tròn vặn ren.", (g) => { g.c("gold").cyl(.13, .35, 1.3, 1.5, -.2, "z"); cable(g, "w", .09, [1.3, 1.5, .15], [1.3, 1, .3], [1.3, .2, .2], [1.3, -.5, .1]); }],
    ["Dãy đèn", "Power, Network, Link: nhìn đây trước khi gọi nhà mạng.", (g) => R(5, (i) => g.c(i === 2 ? "red" : "#6fe08a").box(.1, .08, .04, 0, 1.2 + i * .18, -.22))]
  ] });
  D("poe", { t: "PoE injector", cam: [-28, 24], parts: [
    ["Khối cấp điện", "Đứng giữa switch thường và thiết bị (midspan) để thêm điện vào dây mạng.", (g) => g.c("dk").slab(2.6, .7, 1.2, .15, 0, 0, 0)],
    ["Cổng Data in", "Nhận dây mạng từ switch thường, chỉ có dữ liệu.", (g) => { g.c("g2").box(.5, .46, .05, -.6, .12, .6); g.c("bk").box(.34, .28, .04, -.6, .2, .63); g.txt("LAN", .2, -.6, .705, .3, "top", "w"); cable(g, "sky", .08, [-.6, .34, .62], [-.6, .3, 1.2], [-1, .1, 1.7]); }],
    ["Cổng Data + Power out", "Đưa cả dữ liệu lẫn điện tới camera, access point, điện thoại IP.", (g) => { g.c("g2").box(.5, .46, .05, .6, .12, .6); g.c("bk").box(.34, .28, .04, .6, .2, .63); g.txt("PoE", .2, .6, .705, .3, "top", "yel"); cable(g, "org", .08, [.6, .34, .62], [.6, .3, 1.2], [1, .1, 1.7]); }],
    ["Dây điện vào", "Lấy điện từ ổ cắm.", (g) => { g.c("bk").box(.3, .3, .1, 0, .2, -.63); cable(g, "bk", .1, [0, .35, -.65], [0, .3, -1.1], [.6, .1, -1.5]); }]
  ] });
  D("router", { t: "Router gia đình", cam: [150, 26], parts: [
    ["Ăng-ten", "Phát Wi-Fi, vì loại này kiêm luôn access point.", (g) => { for (const x of [-1.2, -.4, .4, 1.2]) g.c("bk").at(x, .4, -.75, { z: x * -8 }, (q) => q.box(.14, 1.7, .08, 0, 0, 0)); }],
    ["Thân router", "Nối hai mạng khác nhau và chọn đường theo địa chỉ IP. Là default gateway của cả nhà.", (g) => { g.c("dk").slab(3, .45, 1.6, .2, 0, 0, 0); g.c("g3").box(1.2, .02, .5, 0, .45, .1); }],
    ["Cổng WAN", "Nối ra modem hoặc ONT, tức là phía Internet. Thường khác màu.", (g) => { g.c("yel").box(.4, .34, .05, -1, .06, -.8); g.c("bk").box(.27, .2, .04, -1, .12, -.83); }],
    ["Bốn cổng LAN", "Cắm dây cho máy tính, TV, máy in trong nhà.", (g) => R(4, (i) => { g.c("sky").box(.36, .34, .05, -.45 + i * .4, .06, -.8); g.c("bk").box(.25, .2, .04, -.45 + i * .4, .12, -.83); })],
    ["Nút reset", "Giữ 10 giây là về mật khẩu mặc định, nên phải đặt router ở chỗ có khoá.", (g) => g.c("red").cyl(.07, .05, 1.3, .2, -.85, "z")]
  ] });
  D("switch", { t: "Switch", cam: [-24, 24], parts: [
    ["Dãy cổng RJ45", "Mỗi máy một cổng. Dữ liệu đi thẳng tới đúng cổng của máy nhận.", (g) => R(16, (i) => jack(g, -1.35 + (i % 8) * .3, .14 + (i > 7 ? .28 : 0), .72, "bk", .2, .17))],
    ["Thân switch", "Nhớ địa chỉ MAC nào nằm ở cổng nào. Nối các máy trong cùng một LAN.", (g) => g.c("blue").box(3.6, .7, 1.4, 0, 0, 0)],
    ["Cổng SFP", "Khe cắm mô-đun quang, dùng để nối lên switch khác ở xa.", (g) => R(2, (i) => g.c("g1").box(.32, .24, .05, 1.2, .1 + i * .3, .71).c("bk").box(.24, .15, .04, 1.2, .14 + i * .3, .74))],
    ["Cổng console", "Kỹ thuật viên cắm cáp vào đây để cấu hình bằng dòng lệnh.", (g) => g.c("sky").box(.26, .24, .05, 1.6, .1, .71).c("bk").box(.18, .15, .04, 1.6, .14, .74)],
    ["Đèn link", "Sáng là cáp nối tốt. Tắt hẳn thì kiểm tra cáp trước.", (g) => R(8, (i) => led(g, -1.35 + i * .3, .63, .71))]
  ] });
  D("firewall", { t: "Tường lửa", cam: [-30, 20], parts: [
    ["Bức tường", "Chặn hoặc cho qua theo địa chỉ, số cổng, và cả ứng dụng.", (g) => R(5, (r) => { R(5, (i) => { const x = -1.4 + i * .7 + (r % 2 ? .35 : 0); if (r < 3 && Math.abs(x) < .5) return; if (x > 1.45) return; g.c(i % 2 ? "red" : "#c2553f").box(.66, .4, .5, x, r * .44, 0); }); })],
    ["Cửa được phép", "Chỉ lưu lượng khớp quy tắc mới đi qua, ví dụ cổng 443.", (g) => { g.c("green").box(.85, 1.28, .3, 0, 0, 0); g.txt("443", .36, 0, .75, .15, "front", "w"); }],
    ["Gói bị chặn", "Lưu lượng không khớp quy tắc nào thì bị bỏ.", (g) => { g.c("bk").box(.5, .4, .4, -1.2, 0, 1); g.txt("23", .26, -1.2, .2, 1.2, "front", "red"); }]
  ] });
  D("nic", { t: "Card mạng (NIC)", cam: [-38, 24], parts: [
    ["Bo mạch", "Gắn trong máy tính. Địa chỉ MAC được ghi sẵn từ nhà máy lên linh kiện này.", (g) => g.c("pcb").box(3, 1.6, .08, 0, .35, 0)],
    ["Cổng RJ45", "Cắm dây mạng.", (g) => { g.c("g2").box(.7, .6, .6, -1.35, .9, .3); g.c("bk").box(.04, .36, .36, -1.71, 1, .3); }],
    ["Chip mạng", "Đổi dữ liệu thành tín hiệu trên dây và ngược lại.", (g) => { g.c("bk").box(.7, .7, .1, .1, .8, .08); g.txt("MAC", .22, .1, 1.15, .135, "front", "w"); }],
    ["Chân PCIe x1", "Cắm vào khe ngắn trên bo mạch chủ.", (g) => { g.c("gold").box(.9, .35, .06, .1, 0, 0); }],
    ["Thanh chắn sau (bracket)", "Bắt vít vào thùng máy để card không lung lay.", (g) => g.c("g1").box(.06, 2.3, .9, -1.66, .1, .2)]
  ] });
  D("server", { t: "Máy chủ", cam: [-30, 18], parts: [
    ["Khay ổ đĩa hot-swap", "Rút ổ hỏng, cắm ổ mới khi máy vẫn chạy.", (g) => R(4, (i) => { g.c("g3").box(1.5, .3, .1, 0, 1.5 + i * .36, .95); g.c("g1").box(.2, .16, .05, .55, 1.57 + i * .36, 1); led(g, -.6, 1.63 + i * .36, 1); })],
    ["Vỏ máy chủ", "Chạy liên tục để phục vụ nhiều máy khác qua mạng.", (g) => g.c("dk").box(1.9, 3.2, 1.9, 0, 0, 0)],
    ["Nút nguồn", "Có đèn xanh khi đang chạy. Đừng bấm nhầm: nhiều người đang dùng.", (g) => g.c("#6fe08a").cyl(.12, .06, -.6, 1.05, .95, "z")],
    ["Hai bộ nguồn (sau)", "Nguồn dự phòng: hỏng một cái thì cái kia vẫn nuôi máy.", (g) => R(2, (i) => { g.c("g1").box(.75, .6, .06, -.42 + i * .84, .2, -.98); g.c("bk").cyl(.2, .03, -.42 + i * .84, .5, -1.02, "z"); })],
    ["Khe thoáng", "Hút gió mát từ phía trước vào.", (g) => { g.c("bk"); R(6, (i) => g.box(1.4, .05, .04, 0, .2 + i * .12, .95)); }]
  ] });

  // ---------- tools ----------
  const plier = (g, c) => { for (const s of [-1, 1]) g.c(c).at(s * .24, 1.35, 0, { z: s * 10 }, (q) => q.ext([[-.16, -1.9], [.16, -1.9], [.18, 0], [-.14, .1]], .3, 0, 0, -.15)); };
  D("crimper", { t: "Crimper: kìm bấm đầu", cam: [-26, 14], parts: [
    ["Tay cầm", "Bóp hết cỡ mới đủ lực.", (g) => plier(g, "blue")],
    ["Khuôn 8 chân (RJ45)", "Đặt đầu Ethernet vào đây, bóp là 8 tiếp điểm đâm xuyên vỏ dây.", (g) => { g.c("g2").box(1.5, .7, .34, 0, 1.6, 0); g.c("bk").box(.5, .3, .36, -.35, 1.8, 0); }],
    ["Khuôn 6 chân (RJ11)", "Dành cho đầu điện thoại, nhỏ hơn.", (g) => g.c("bk").box(.34, .26, .36, .35, 1.82, 0)],
    ["Lưỡi cắt", "Cắt ngang sợi cáp cho phẳng trước khi luồn vào đầu.", (g) => { g.c("g1").box(1.1, .22, .2, 0, 2.32, 0); g.c("red").box(1.1, .06, .22, 0, 2.52, 0); }],
    ["Đầu cắm đang bấm", "Dây phải chạm hết đáy đầu cắm trước khi bóp.", (g) => { g.c("sky").box(.42, .24, .5, -.35, 1.83, .4); cable(g, "blue", .1, [-.35, 1.95, .6], [-.4, 1.9, 1.1], [-.8, 1.3, 1.6]); }]
  ] });
  D("stripper", { t: "Cable stripper: dao tuốt vỏ", cam: [-26, 20], parts: [
    ["Tay kẹp", "Kẹp vừa đủ rồi xoay quanh cáp.", (g) => plier(g, "yel")],
    ["Lưỡi tuốt", "Cắt lớp vỏ ngoài mà không phạm vào dây đồng bên trong.", (g) => { g.c("g2").box(1, .6, .3, 0, 1.6, 0); R(3, (i) => g.c("bk").cyl(.06 + i * .03, .32, -.3 + i * .3, 1.9, -.16, "z")); }],
    ["Cáp đã tuốt", "Lộ ra 4 đôi dây xoắn, sẵn sàng để bấm đầu.", (g) => { cable(g, "blue", .13, [.3, 1.9, .1], [.3, 1.9, 1.4]); ["org", "green", "navy", "#8b5a2b"].forEach((c, i) => cable(g, c, .04, [.25 + (i % 2) * .1, 1.85 + (i > 1 ? .1 : 0), .1], [.1 + i * .13, 1.9, -.4], [0 + i * .2, 1.95, -.9])); }]
  ] });
  D("punchdown", { t: "Punchdown tool", cam: [-30, 24], parts: [
    ["Cán có lò xo", "Ấn mạnh tới khi nghe tiếng “tách”.", (g) => { g.c("yel").cyl(.32, 1.8, 0, 1.6, 0); g.c("bk").cyl(.34, .25, 0, 3.4, 0); }],
    ["Lưỡi dao", "Vừa nhấn dây vào khe, vừa cắt phần thừa.", (g) => { g.c("g1").cyl(.1, .7, 0, .95, 0); g.c("g2").box(.32, .35, .08, 0, .62, 0); }],
    ["Khối 110 / mặt sau patch panel", "Khe kim loại hình chữ V cắn vào dây, không cần tuốt vỏ.", (g) => { g.c("pap").box(3, .3, 1, 0, 0, 0); R(9, (i) => g.c("w").box(.12, .32, .5, -1.2 + i * .3, .3, 0)); }],
    ["Dây đang ép", "Đặt đúng khe màu trước khi nhấn.", (g) => ["org", "sky", "green", "navy"].forEach((c, i) => cable(g, c, .045, [-1.05 + i * .3 + (i > 2 ? .15 : 0), .5, -.5], [-1.05 + i * .3 + (i > 2 ? .15 : 0), .48, .5], [-1.1 + i * .3, .2, 1.1]))]
  ] });
  D("tester", { t: "Cable tester", cam: [-24, 28], parts: [
    ["Khối chính (master)", "Lần lượt gửi tín hiệu qua từng chân.", (g) => { g.c("blue").slab(1.2, .5, 2.2, .15, -1.1, 0, 0); jack(g, -1.1, .15, -1.13, "bk"); }],
    ["Khối phụ (remote)", "Đặt ở đầu cáp bên kia, có khi ở phòng khác.", (g) => g.c("sky").slab(1, .4, 1.5, .15, 1.2, 0, 0)],
    ["Dãy đèn 1–8", "Hai bên sáng cùng thứ tự là cáp tốt. Đèn nào không sáng là dây đó đứt.", (g) => { R(8, (i) => { g.c("#6fe08a").box(.16, .05, .12, -1.35, .5, -.85 + i * .23); g.txt(i + 1, .16, -1.05, .5, -.85 + i * .23, "top", "w"); }); R(8, (i) => g.c("#6fe08a").box(.12, .05, .08, 1.05, .4, -.58 + i * .165)); }],
    ["Sợi cáp cần thử", "Chỉ kiểm tra thông mạch và đúng thứ tự, không đo tốc độ.", (g) => cable(g, "g2", .09, [-1.1, .25, -1.15], [-.9, .25, -1.7], [.2, .15, -1.7], [1.1, .2, -1.4], [1.2, .2, -.75])]
  ] });
  D("toner", { t: "Toner probe: dò cáp", cam: [-24, 26], parts: [
    ["Máy phát tone", "Kẹp vào một đầu dây, phát ra tín hiệu âm thanh.", (g) => { g.c("yel").slab(1, .45, 1.6, .15, 1.3, 0, 0); g.c("bk").cyl(.22, .06, 1.3, .45, .1); g.txt("TONE", .22, 1.3, .46, .55, "top"); }],
    ["Kẹp và dây", "Kẹp vào dây đồng, hoặc cắm đầu RJ45.", (g) => { cable(g, "red", .05, [1.2, .25, -.8], [1.1, .3, -1.3], [.5, .1, -1.6]); cable(g, "bk", .05, [1.4, .25, -.8], [1.4, .3, -1.4], [.9, .1, -1.9]); g.c("red").box(.3, .14, .12, .4, .05, -1.62); g.c("bk").box(.3, .14, .12, .8, .05, -1.92); }],
    ["Đầu dò (probe)", "Rà dọc bó cáp, tới đúng sợi thì kêu to nhất. Dùng khi cả bó không dán nhãn.", (g) => g.at(-1.1, .25, .2, { x: 78, y: 0, z: 8 }, (q) => { q.c("blue").cyl(.24, 1.6, 0, -.4, 0); q.c("bk").cone(.2, .05, .7, 0, -1.1, 0); })]
  ] });
  D("loopback", { t: "Loopback plug", cam: [-30, 26], parts: [
    ["Đầu cắm", "Cắm thẳng vào cổng mạng của máy cần thử.", (g) => { g.c("sky").box(1.1, .9, 1.4, 0, 0, 0); g.c("gold"); R(8, (i) => g.box(.07, .06, .4, -.42 + i * .12, .9, -.45)); }],
    ["Dây vòng ngược", "Nối chân phát sang chân thu, nên máy tự nghe lại tín hiệu của mình. Thu được là cổng còn tốt.", (g) => { cable(g, "org", .08, [-.3, .5, .7], [-.4, .6, 1.5], [.3, .6, 1.6], [.25, .5, .7]); cable(g, "green", .08, [-.1, .35, .7], [-.2, .3, 1.2], [.1, .3, 1.25], [.08, .35, .7]); }]
  ] });
  D("tap", { t: "Network tap", cam: [-26, 26], parts: [
    ["Hộp chia", "Chép một bản của mọi gói tin mà không làm gián đoạn đường chính.", (g) => { g.c("green").slab(1.8, .6, 1.3, .12, 0, 0, 0); g.txt("TAP", .4, 0, .6, 0, "top", "w"); }],
    ["Đường mạng chính", "Vẫn chạy bình thường qua hộp.", (g) => { cable(g, "blue", .1, [-.9, .3, 0], [-2.2, .3, 0]); cable(g, "blue", .1, [.9, .3, 0], [2.2, .3, 0]); }],
    ["Cổng giám sát", "Nối vào máy có phần mềm bắt gói để phân tích.", (g) => cable(g, "red", .1, [0, .3, .65], [0, .3, 1.3], [.7, .12, 1.9])]
  ] });

  // ---------- plugs (plug face towards the viewer) ----------
  const T568B = [["w", "org"], ["org"], ["w", "green"], ["navy"], ["w", "navy"], ["green"], ["w", "#8b5a2b"], ["#8b5a2b"]];
  const wire = (g, i, x, y, z1, z2) => { const [a, b] = T568B[i]; g.c(a).cyl(.05, z2 - z1, x, y, z1, "z"); if (b) { g.edges = false; for (let z = z1 + .08; z < z2 - .1; z += .3) g.c(b).cyl(.054, .14, x, y, z, "z"); g.edges = true; } };
  D("t568b", { t: "T568B: thứ tự 8 dây", cam: [0, 52], parts: [
    ["", "", (g) => { g.c("sky").box(1.3, .1, 1.5, 0, 0, -.6); g.c("blue").cyl(.42, 1, 0, .25, 1.6, "z"); g.c("gold"); R(8, (i) => g.box(.08, .08, .5, -.49 + i * .14, .36, -1.05)); }],
    ...["trắng cam", "cam", "trắng lá", "lam", "trắng lam", "lá", "trắng nâu", "nâu"].map((n, i) => [`${i + 1} · ${n}`, ["Chân đầu tiên bên trái, sọc cam.", "Đứng ngay cạnh sọc cam, cùng một đôi.", "Sọc lá, đứng thứ ba. Người bạn của nó bị tách ra xa.", "Đôi nằm giữa: màu đậm đứng trước màu sọc.", "Đôi nằm giữa: sọc lam đứng sau màu lam.", "Nửa còn lại của đôi lá, nhảy tới vị trí thứ sáu.", "Sọc nâu, gần cuối.", "Chân cuối cùng, màu đậm."][i], (g) => { const x = -.49 + i * .14, o = (i - 3.5) * .16; wire(g, i, x, .28, -1.2, .35); const [a, b] = T568B[i]; g.c(b || a).tube([[x, .28, .35], [x + o * .7, .3, .9], [x * .5, .28, 1.6]], .05); g.txt(i + 1, .2, x + o * .9, .36, -1.5, "top"); }])
  ] });
  D("rj45", { t: "Đầu RJ45", cam: [-152, 32], parts: [
    ["8 tiếp điểm", "Tám chân mạ vàng, dùng cho Ethernet. Đếm số chân để phân biệt với đầu điện thoại.", (g) => { g.c("gold"); R(8, (i) => g.box(.08, .1, .5, -.49 + i * .14, .72, -.85)); }],
    ["Vỏ nhựa trong", "Nhìn xuyên qua để kiểm tra thứ tự màu dây.", (g) => g.c("sky").box(1.3, .75, 1.7, 0, 0, -.25), { al: .5 }],
    ["Lẫy khoá", "Nghe tiếng “tách” là khoá. Gãy lẫy thì đầu cắm hay tuột.", (g) => g.c("sky").at(0, -.05, .5, { x: -10 }, (q) => q.box(.34, .08, 1.4, 0, -.08, -.75))],
    ["Tám dây màu", "Bốn đôi xoắn, xếp theo T568B.", (g) => R(8, (i) => wire(g, i, -.49 + i * .14, .5, -.9, .4))],
    ["Cáp mạng", "Cáp xoắn đôi, tối đa 100 m mỗi đoạn.", (g) => cable(g, "blue", .3, [0, .4, .4], [0, .4, 1.6], [.3, .35, 2.4])]
  ] });
  D("rj11", { t: "Đầu RJ11", cam: [-152, 32], parts: [
    ["2 tiếp điểm (6 vị trí)", "Ít chân hơn hẳn đầu mạng: dùng cho điện thoại bàn và DSL.", (g) => { g.c("gold"); R(2, (i) => g.box(.09, .1, .45, -.08 + i * .16, .66, -.7)); }],
    ["Vỏ nhựa hẹp", "Hẹp hơn đầu mạng, cắm lọt vào cổng mạng nhưng không khớp.", (g) => { g.c("sky").box(.85, .7, 1.4, 0, 0, -.2); }, { al: .55 }],
    ["Lẫy khoá", "Giống đầu mạng, giữ cho khỏi tuột.", (g) => g.c("sky").box(.28, .08, 1, 0, -.12, -.2)],
    ["Dây điện thoại", "Dây dẹt, 2 hoặc 4 sợi bên trong.", (g) => { g.c("g3").slab(.55, .22, 2, .1, 0, .25, 1.4); }]
  ] });
  const plug = (id, t, shell, face, cab, extra = [], cam = [-30, 18]) => D(id, { t, cam, parts: [[...shell], [...face], [cab[0], cab[1], (g) => { g.c(cab[2] || "bk").slab(1.7, .8, 1.3, .15, 0, .02, -1); cable(g, cab[2] || "bk", .22, [0, .42, -1.6], [0, .42, -2.4], [.5, .2, -3]); }], ...extra] });
  plug("hdmi", "HDMI", ["Vỏ hai góc dưới vát", "Cả hai góc dưới đều cắt chéo, nên trông như cái chén.", (g) => { g.c("g1").ext([[-.95, .82], [.95, .82], [.95, .45], [.7, .12], [-.7, .12], [-.95, .45]], .8, 0, 0, -.35); }],
    ["19 chân bên trong", "Mang cả hình lẫn tiếng, tín hiệu số.", (g) => { g.c("bk").box(1.45, .28, .04, 0, .42, .45); gold(g, 12, -.6, .11, .53, .47, .05, .03, .06); }], ["Cáp HDMI", "Dùng cho TV, màn hình, máy chiếu. Đầu cắm không có khoá."]);
  plug("displayport", "DisplayPort", ["Vỏ một góc vát", "Chỉ một góc bị cắt chéo, ba góc còn lại vuông.", (g) => { g.c("g1").ext([[-.95, .82], [.95, .82], [.95, .4], [.68, .12], [-.95, .12]], .8, 0, 0, -.35); }],
    ["20 chân bên trong", "Gửi dữ liệu theo gói, mang cả hình lẫn tiếng.", (g) => { g.c("bk").box(1.45, .28, .04, -.05, .42, .45); gold(g, 12, -.66, .11, .53, .47, .05, .03, .06); }], ["Cáp DisplayPort", "Hay gặp ở màn hình máy tính, card đồ hoạ."], [["Hai móc giữ", "Móc nhỏ phía trên: muốn rút phải bấm nút trên đầu cắm.", (g) => { for (const x of [-.5, .5]) g.c("g3").box(.14, .1, .3, x, .82, .2); }]]);
  const dshell = (w1, w2, h) => [[-w1, h], [w1, h], [w2, 0], [-w2, 0]];
  const screws = ["Hai ốc vặn", "Vặn chặt hai bên cho khỏi tuột.", (g) => { for (const x of [-1.25, 1.25]) { g.c("g2").cyl(.13, 1.6, x, .45, -.9, "z"); g.c("bk").cyl(.2, .5, x, .45, -1.4, "z"); } }];
  plug("vga", "VGA", ["Vỏ hình chữ D màu xanh", "Cạnh trên dài hơn cạnh dưới, nên chỉ cắm được một chiều. Màu xanh dương là dấu hiệu nhận ra.", (g) => { g.c("g1").box(2.9, .95, .1, 0, 0, -.35); g.at(0, .1, 0, (q) => q.c("blue").ext(dshell(.85, .72, .74), .5, 0, 0, -.25)); }],
    ["15 chân, 3 hàng", "Tín hiệu analog, chỉ có hình, không có tiếng.", (g) => { g.c("gold"); R(3, (r) => R(5, (i) => g.cyl(.045, .16, -.52 + i * .26 - (r === 1 ? .08 : 0), .27 + r * .2, .25, "z"))); }], ["Cáp VGA", "Đời cũ, hình có thể mờ khi cáp dài."], [screws]);
  plug("dvi", "DVI", ["Vỏ chữ D màu trắng", "Rộng hơn hẳn các đầu khác, thường màu trắng.", (g) => { g.c("g1").box(3.1, 1, .1, 0, 0, -.35); g.c("w").box(2.1, .8, .5, 0, .1, -.25); }],
    ["24 chân số", "Ba hàng tám chân, mang hình kỹ thuật số.", (g) => { g.c("gold"); R(3, (r) => R(8, (i) => g.cyl(.04, .14, -.85 + i * .16, .28 + r * .2, .25, "z"))); }], ["Cáp DVI", "Chỉ có hình, không có tiếng."],
    [["Lưỡi dẹt và 4 chân analog", "Có thêm 4 chân quanh lưỡi là loại DVI-I, dùng được cả analog.", (g) => { g.c("gold").box(.4, .06, .14, .72, .46, .32); for (const [x, y] of [[.6, .32], [.84, .32], [.6, .64], [.84, .64]]) g.cyl(.04, .14, x, y, .25, "z"); }], screws]);
  plug("usbc", "USB-C", ["Vỏ bầu dục", "Tròn đều hai đầu nên cắm chiều nào cũng được.", (g) => g.c("g1").slab(1.05, .75, .42, .2, 0, .42, -.3, "z")],
    ["24 chân đối xứng", "Hai hàng chân giống nhau. Đi được dữ liệu, hình và sạc.", (g) => { g.c("bk").box(.76, .14, .04, 0, .35, .44); gold(g, 8, -.3, .086, .4, .465, .04, .02, .05); }], ["Cáp USB-C", "Cùng hình dạng nhưng có thể là USB, Thunderbolt hoặc DisplayPort: xem ký hiệu trên cáp.", "g3"]);
  plug("usba", "USB-A", ["Vỏ chữ nhật", "Hình chữ nhật dẹt, chỉ cắm được một chiều.", (g) => { g.c("g1").box(1.2, .06, .9, 0, .62, 0).box(1.2, .06, .9, 0, .12, 0).box(.06, .5, .9, -.6, .15, 0).box(.06, .5, .9, .6, .15, 0); }],
    ["Lưỡi nhựa", "Màu xanh dương thường là USB 3.0, màu đen hoặc trắng là USB 2.0.", (g) => { g.c("blue").box(1.08, .2, .8, 0, .4, 0); gold(g, 4, -.36, .24, .385, .2, .12, .35, .02); }], ["Cáp USB", "Vừa truyền dữ liệu vừa cấp điện 5 V."]);
  plug("db9", "DB-9 (serial)", ["Vỏ chữ D nhỏ", "Giống VGA nhưng nhỏ hơn và chỉ có hai hàng chân.", (g) => { g.c("g1").box(2.7, .9, .1, 0, 0, -.35); g.at(0, .14, 0, (q) => q.c("g2").ext(dshell(.72, .6, .62), .5, 0, 0, -.25)); }],
    ["9 chân: 5 trên, 4 dưới", "Chuẩn RS-232, dùng để cấu hình switch, router qua cổng console.", (g) => { g.c("gold"); R(5, (i) => g.cyl(.05, .18, -.48 + i * .24, .6, .25, "z")); R(4, (i) => g.cyl(.05, .18, -.36 + i * .24, .34, .25, "z")); }], ["Cáp serial", "Chậm và cũ, nhưng thiết bị mạng vẫn còn dùng."], [screws]);
  D("ftype", { t: "Đầu F-type", cam: [-38, 18], parts: [
    ["Đai ốc có ren", "Vặn vào cổng, không phải cắm.", (g) => { g.c("gold").ext(Array.from({ length: 6 }, (_, i) => [.55 * Math.cos(i * Math.PI / 3), .55 * Math.sin(i * Math.PI / 3)]), .7, 0, .6, .1, "z"); g.c("g2").ring(.42, .3, .72, 0, .6, .1, "z"); }],
    ["Lõi đồng ở giữa", "Chính là lõi của sợi cáp thò ra. Cong hay gãy là mất tín hiệu.", (g) => g.c("cop").cyl(.06, 1.2, 0, .6, 0, "z")],
    ["Cáp đồng trục", "Dùng cho truyền hình cáp và cable modem.", (g) => { g.c("g1").cyl(.36, .6, 0, .6, -.5, "z"); cable(g, "bk", .3, [0, .6, -.5], [0, .6, -1.8], [.4, .4, -2.6]); }]
  ] });
  D("st", { t: "Đầu quang ST", cam: [-40, 20], parts: [
    ["Vòng khoá xoay", "Ống kim loại tròn: đẩy vào rồi xoay (bayonet). Nhớ: S-T, Stick and Twist.", (g) => { g.c("g2").ring(.42, .22, .8, 0, .5, .1, "z"); g.c("bk"); R(8, (i) => { const a = i * Math.PI / 4; g.box(.05, .05, .6, Math.cos(a) * .42, .475 + Math.sin(a) * .42, .5); }); g.c("red").box(.12, .1, .2, 0, .9, .55); }],
    ["Ống sứ (ferrule)", "Giữ sợi thuỷ tinh đúng tâm. Bẩn ở đây là mất tín hiệu.", (g) => { g.c("w").cyl(.13, 1.5, 0, .5, .1, "z"); g.c("sky").cyl(.03, 1.52, 0, .5, .1, "z"); }],
    ["Cáp quang", "Truyền ánh sáng, không bị nhiễu điện từ.", (g) => { g.c("bk").cone(.2, .3, .9, 0, .5, -.8, "z"); cable(g, "org", .12, [0, .5, -.8], [0, .5, -1.8], [.4, .3, -2.6]); }]
  ] });
  D("sc", { t: "Đầu quang SC", cam: [-40, 20], parts: [
    ["Thân vuông", "Nhựa, vuông vức: đẩy vào là khoá, kéo ra là mở. Nhớ: S-C, Square Connector.", (g) => { g.c("blue").box(.95, .85, 1.5, 0, .1, 0); g.c("navy").box(.6, .06, .9, 0, .95, -.1); }],
    ["Ống sứ (ferrule)", "Giữ sợi quang đúng tâm.", (g) => { g.c("w").cyl(.15, 1.1, 0, .52, .5, "z"); g.c("sky").cyl(.03, 1.12, 0, .52, .5, "z"); }],
    ["Cáp quang", "Màu vàng thường là single-mode, màu cam hoặc xanh ngọc là multimode.", (g) => { g.c("bk").cone(.18, .28, .8, 0, .52, -1.55, "z"); cable(g, "yel", .12, [0, .52, -1.5], [0, .5, -2.3], [.4, .3, -3]); }]
  ] });
  D("lc", { t: "Đầu quang LC", cam: [-40, 24], parts: [
    ["Hai thân nhỏ", "Nhỏ nhất trong ba loại quang, hay đi thành cặp. Nhớ: L-C, Little Connector.", (g) => { for (const x of [-.32, .32]) g.c("sky").box(.42, .45, 1.2, x, .1, 0); g.c("g1").box(1.1, .2, .4, 0, .2, -.6); }],
    ["Lẫy kẹp phía trên", "Bấm xuống mới rút ra được, giống đầu mạng RJ45.", (g) => { for (const x of [-.32, .32]) g.c("blue").at(x, .58, .4, { x: 14 }, (q) => q.box(.2, .06, 1.1, 0, 0, -.55)); }],
    ["Ống sứ (ferrule)", "Chỉ to bằng một nửa hai loại kia.", (g) => { for (const x of [-.32, .32]) g.c("w").cyl(.08, .8, x, .32, .5, "z"); }],
    ["Hai sợi quang", "Một sợi gửi, một sợi nhận.", (g) => { for (const x of [-.32, .32]) { g.c("bk").cone(.1, .17, .6, x, .32, -1.2, "z"); cable(g, "cyan", .08, [x, .32, -1.1], [x * .8, .3, -1.8], [x + .4, .2, -2.5]); } }]
  ] });
  D("molex", { t: "Molex 4 chân", cam: [-32, 24], parts: [
    ["Vỏ nhựa vát hai góc", "Hai góc cắt để không cắm ngược.", (g) => { g.c("pap").ext([[-1.1, .1], [1.1, .1], [1.1, .6], [.9, .8], [-.9, .8], [-1.1, .6]], 1.2, 0, 0, -.5); }],
    ["4 chân tròn", "Cấp điện cho quạt và ổ đĩa đời cũ, không mang dữ liệu.", (g) => R(4, (i) => { g.c("bk").cyl(.17, .03, -.75 + i * .5, .42, .7, "z"); g.c("g2").cyl(.1, .06, -.75 + i * .5, .42, .7, "z"); })],
    ["Dây vàng: 12 V", "Điện áp cao nhất trong bốn dây.", (g) => cable(g, "yel", .09, [-.75, .42, -.5], [-.75, .42, -1.3], [-.9, .3, -2])],
    ["Hai dây đen: đất", "Đường về của dòng điện.", (g) => { for (const x of [-.25, .25]) cable(g, "bk", .09, [x, .42, -.5], [x, .42, -1.3], [x, .3, -2]); }],
    ["Dây đỏ: 5 V", "Điện áp thấp hơn, cho mạch điện tử.", (g) => cable(g, "red", .09, [.75, .42, -.5], [.75, .42, -1.3], [.9, .3, -2])]
  ] });
  D("lightning", { t: "Lightning, micro-USB, mini-USB", cam: [-26, 26], parts: [
    ["Lightning", "Của Apple đời cũ: chân nằm lộ hai mặt, cắm chiều nào cũng được.", (g) => { g.c("w").slab(.7, .35, .8, .12, -1.5, 0, -.5); g.c("g1").slab(.42, .12, .7, .05, -1.5, .12, .2); gold(g, 6, -1.65, .06, .24, .3, .035, .3); }],
    ["Micro-USB", "Hình thang dẹt, chỉ cắm một chiều. Android và phụ kiện đời cũ.", (g) => { g.c("bk").slab(.7, .35, .8, .12, 0, 0, -.5); g.c("g1").ext([[-.3, .06], [.3, .06], [.24, -.07], [-.24, -.07]], .6, 0, .18, -.1); }],
    ["Mini-USB", "Dày hơn micro, gặp ở máy ảnh và ổ cứng ngoài đời cũ.", (g) => { g.c("bk").slab(.75, .45, .8, .12, 1.5, 0, -.5); g.c("g1").ext([[-.32, .14], [.32, .14], [.32, .02], [.22, -.12], [-.22, -.12], [-.32, .02]], .6, 1.5, .23, -.1); }]
  ] });
  D("sata", { t: "SATA: dây dữ liệu và dây nguồn", cam: [-30, 26], parts: [
    ["Đầu dữ liệu 7 chân", "Ngắn, hình chữ L, nối ổ với bo mạch. Mỗi ổ một dây.", (g) => { g.c("red").box(.9, .4, .7, -1, 0, 0); g.c("bk").box(.6, .1, .05, -1, .15, .35).box(.1, .2, .05, -1.25, .15, .35); cable(g, "red", .14, [-1, .2, -.3], [-1, .25, -1.2], [-.4, .2, -2]); }],
    ["Đầu nguồn 15 chân", "Dài gấp đôi đầu kia, cũng hình chữ L, lấy điện từ bộ nguồn.", (g) => { g.c("bk").box(1.7, .4, .7, .7, 0, 0); g.c("g3").box(1.3, .1, .05, .75, .15, .35).box(.1, .2, .05, .12, .15, .35); ["yel", "bk", "red", "bk", "org"].forEach((c, i) => cable(g, c, .06, [.2 + i * .25, .2, -.3], [.2 + i * .25, .25, -1.2], [.4 + i * .2, .2, -2])); }]
  ] });

  // ---------- cables ----------
  const twist = (g, x, y, a, b, r, z1, z2) => { for (const [c, ph] of [[a, 0], [b, Math.PI]]) { const p = []; for (let z = z1; z <= z2; z += .16) p.push([x + Math.cos(z * 7 + ph) * r, y + Math.sin(z * 7 + ph) * r, z]); g.c(c).tube(p, r * .85, 6); } };
  const pairs = [[-.2, .3, "org", "w"], [.2, .3, "green", "w"], [-.2, .62, "navy", "w"], [.2, .62, "#8b5a2b", "w"]];
  D("utp", { t: "Cáp xoắn đôi UTP", cam: [-48, 22], parts: [
    ["Vỏ ngoài", "Nhựa PVC, không có lớp kim loại nào bên trong.", (g) => g.c("blue").cyl(.5, 2.2, 0, .46, -2.2, "z")],
    ["4 đôi dây xoắn", "Hai dây xoắn vào nhau để tự triệt nhiễu. Mỗi đôi xoắn một nhịp khác.", (g) => pairs.forEach(([x, y, a, b]) => twist(g, x, y, a, b, .075, 0, 1.6)), { ex: [0, 0, .9] }]
  ] });
  D("stp", { t: "Cáp xoắn đôi có bọc STP", cam: [-48, 22], parts: [
    ["Vỏ ngoài", "Dày hơn loại thường. Loại chôn đất còn chống nước.", (g) => g.c("g3").cyl(.56, 1.8, 0, .56, -2.4, "z")],
    ["Lưới kim loại", "Chặn nhiễu điện từ từ mô-tơ, đèn huỳnh quang, thang máy.", (g) => { g.c("g2").cyl(.48, .6, 0, .56, -.6, "z"); g.c("g3"); R(8, (i) => { const a = i * Math.PI / 4; g.box(.04, .04, .6, Math.cos(a) * .48, .54 + Math.sin(a) * .48, -.3); }); }, { ex: [0, 0, .5] }],
    ["Dây drain", "Dây trần nối đất, đưa nhiễu đi chỗ khác.", (g) => cable(g, "cop", .04, [.1, .95, 0], [.3, 1.1, .6], [.5, 1.3, 1.2]), { ex: [0, 0, .9] }],
    ["Giấy bạc và 4 đôi dây", "Mỗi đôi có thể được bọc riêng thêm một lớp.", (g) => pairs.forEach(([x, y, a, b]) => { g.c("g1").cyl(.17, .5, x, y + .1, 0, "z"); twist(g, x, y + .1, a, b, .075, .5, 1.6); }), { ex: [0, 0, 1.4] }]
  ] });
  D("coax", { t: "Cáp đồng trục", cam: [-48, 22], parts: [
    ["Vỏ nhựa", "Lớp ngoài cùng.", (g) => g.c("bk").cyl(.55, 1.6, 0, .55, -2.2, "z")],
    ["Lưới chống nhiễu", "Vừa chắn nhiễu vừa làm dây đất.", (g) => g.c("g2").cyl(.46, .7, 0, .55, -.6, "z"), { ex: [0, 0, .5] }],
    ["Lớp cách điện", "Nhựa trắng giữ lõi đứng đúng giữa.", (g) => g.c("w").cyl(.32, .7, 0, .55, .1, "z"), { ex: [0, 0, 1] }],
    ["Lõi đồng", "Một sợi duy nhất ở tâm, mang tín hiệu truyền hình cáp.", (g) => g.c("cop").cyl(.08, 1, 0, .55, .8, "z"), { ex: [0, 0, 1.5] }]
  ] });
  const fiber = (id, t, r, c, d1, d2, src) => D(id, { t, cam: [-48, 22], parts: [
    ["Vỏ cáp", "Vàng thường là single-mode, cam hoặc xanh ngọc là multimode.", (g) => g.c(c).cyl(.5, 1.5, 0, .55, -2.2, "z")],
    ["Sợi chịu lực", "Chịu kéo thay cho sợi thuỷ tinh mỏng manh.", (g) => { g.c("yel").cyl(.4, .5, 0, .55, -.7, "z"); }, { ex: [0, 0, .4] }],
    ["Lớp phản xạ (cladding)", "Giữ ánh sáng dội ngược vào trong, không cho thoát ra.", (g) => g.c("sky").cyl(.3, .8, 0, .55, -.2, "z"), { ex: [0, 0, .8], al: .5 }],
    [d1, d2, (g) => g.c("w").cyl(r, 1.7, 0, .55, -.2, "z"), { ex: [0, 0, 1.2] }],
    [src, r < .1 ? "Nguồn sáng mạnh, thẳng: đi hàng chục km." : "Nguồn sáng rẻ: đi khoảng 2 km, dùng trong toà nhà.", (g) => { g.c("bk").box(.7, .7, .4, 0, .2, 2.3); g.c(r < .1 ? "red" : "org").cone(.05, r < .1 ? .05 : .22, .6, 0, .55, 1.7, "z"); }, { ex: [0, 0, 1.6] }]
  ] });
  fiber("fibersm", "Cáp quang single-mode", .05, "yel", "Lõi rất hẹp", "Ánh sáng chỉ đi một đường thẳng nên không bị nhoè.", "Laser");
  fiber("fibermm", "Cáp quang multimode", .17, "cyan", "Lõi rộng", "Nhiều tia sáng dội nhiều đường, tới nơi lệch nhau nên không đi xa được.", "Đèn LED");
  D("plenum", { t: "Cáp trong trần hồi gió (plenum)", cam: [-26, 14], parts: [
    ["Trần bê tông", "Sàn của tầng trên.", (g) => g.c("g2").box(4, .3, 2, 0, 2.7, 0)],
    ["Khoảng hồi gió", "Không khí của cả toà nhà chạy qua đây. Khói ở đây lan đi khắp nơi.", (g) => { g.c("sky"); R(3, (i) => g.at(-1.4 + i * 1.1, 1.75, .3, (q) => q.ext([[0, .08], [.6, .08], [.6, .2], [.85, 0], [.6, -.2], [.6, -.08], [0, -.08]], .1, 0, 0, 0))); }],
    ["Cáp plenum-rated", "Vỏ chống cháy, ít khói độc. Bắt buộc dùng ở khoảng này.", (g) => cable(g, "red", .13, [-2, 1.2, -.3], [-.8, 1.25, -.3], [.6, 1.15, -.3], [2, 1.2, -.3])],
    ["Trần giả", "Tấm trần bạn nhìn thấy trong văn phòng.", (g) => R(4, (i) => g.c("pap").box(.95, .1, 2, -1.5 + i, .8, 0))],
    ["Người ở dưới", "Cáp PVC thường mà cháy trên trần thì khói độc xuống đây.", (g) => { g.c("blue").cyl(.15, .4, 0, 0, 0); g.c("skin").ball(.13, 0, .52, 0); }]
  ] });

  // ---------- memory and storage ----------
  const stick = (g, w, n, notch, c = "pcb") => { g.c(c).ext([[-w / 2, 0], [notch - .06, 0], [notch - .06, .16], [notch + .06, .16], [notch + .06, 0], [w / 2, 0], [w / 2, 1.1], [-w / 2, 1.1]], .08, 0, 0, -.04); };
  D("dimm", { t: "RAM: DIMM và SO-DIMM", cam: [-22, 18], parts: [
    ["DIMM (máy bàn)", "Thanh dài, cắm đứng trên bo mạch máy bàn.", (g) => g.at(0, 0, -.7, (q) => { stick(q, 4.2, 8, .35); })],
    ["Chip nhớ", "Dữ liệu nằm ở đây, tắt điện là mất.", (g) => { R(8, (i) => g.c("bk").box(.36, .55, .06, -1.75 + i * .5, .35, -.63)); R(4, (i) => g.c("bk").box(.36, .5, .06, -.8 + i * .53, .35, .97)); }],
    ["Tiếp điểm vàng", "Hai mặt có hai dãy riêng, nên gọi là dual in-line.", (g) => { gold(g, 40, -2.02, .1, 0, -.645, .07, .02, .15); gold(g, 24, -1.12, .098, 0, .955, .07, .02, .15); }],
    ["Khấc", "Vị trí khác nhau giữa DDR3, DDR4, DDR5: cắm nhầm đời là không vừa.", (g) => { g.c("red").box(.13, .18, .1, .35, 0, -.7).box(.13, .18, .1, .25, 0, .9); }],
    ["SO-DIMM (laptop)", "Ngắn khoảng một nửa, cắm nằm ngang trong máy xách tay.", (g) => g.at(0, 0, .9, (q) => stick(q, 2.4, 4, .25))]
  ] });
  D("sodimm", { t: "SO-DIMM", cam: [-26, 40], parts: [
    ["Khe cắm", "Nằm ngang để máy mỏng. Cắm nghiêng rồi ấn xuống.", (g) => g.c("bk").box(3, .35, .5, 0, 0, -1.1)],
    ["Thanh nhớ laptop", "Ngắn khoảng nửa thanh của máy bàn.", (g) => { g.c("pcb").box(2.7, .08, 1.7, 0, .18, 0); R(4, (i) => g.c("bk").box(.5, .06, .9, -.95 + i * .63, .26, .1)); g.txt("DDR5", .3, 0, .33, .1, "top", "w"); }, { ex: [0, .9, 0] }],
    ["Hai lẫy kim loại", "Bật ra hai bên là thanh nhớ tự nảy lên.", (g) => { for (const x of [-1.45, 1.45]) g.c("g1").box(.1, .4, 1.6, x, 0, -.1); }]
  ] });
  const hdd = (crash) => ({ t: crash ? "HDD bị head crash" : "Bên trong ổ cứng HDD", cam: [-30, 42], parts: [
    ["Vỏ kín", "Giữ bụi ở ngoài: một hạt bụi cũng đủ làm xước mặt đĩa.", (g) => { g.c("g2").box(3, .15, 4.2, 0, 0, 0); for (const [w, d, x, z] of [[.15, 4.2, -1.43, 0], [.15, 4.2, 1.43, 0], [3, .15, 0, -2.03], [3, .15, 0, 2.03]]) g.box(w, .5, d, x, .1, z); }],
    [crash ? "Mặt đĩa bị cào" : "Đĩa từ (platter)", crash ? "Vòng xước do đầu đọc chạm vào: dữ liệu ở đó mất hẳn, ổ kêu lách cách." : "Quay 5.400 đến 15.000 vòng/phút. Dữ liệu ghi bằng từ tính trên mặt đĩa.", (g) => { R(3, (i) => g.c(i === 2 ? "g1" : "g2").ring(1.3, .3, .05, 0, .22 + i * .1, -.6)); if (crash) { g.c("#8a4b36").ring(.95, .8, .012, 0, .47, -.6).ring(.62, .55, .012, 0, .47, -.6); } else g.c("w").box(.7, .006, .05, .8, .472, -.6); }, { spin: ["y", crash ? .15 : .5, 0, 0, -.6], ex: [0, 1.1, 0] }],
    ["Trục quay", "Mô-tơ quay đĩa. Kẹt là ổ không khởi động được.", (g) => g.c("g3").cyl(.3, .5, 0, .15, -.6), { ex: [0, .4, 0] }],
    ["Tay đòn", "Đưa đầu đọc ra vào, nhanh như con lắc.", (g) => { g.at(1, .4, 1.1, { y: 32 }, (q) => q.c("w").ext([[-.18, .3], [.18, .3], [.07, -1.7], [-.07, -1.7]], .12, 0, 0, 0, "y")); g.c("g3").cyl(.22, .35, 1, .2, 1.1); }, { ex: [0, 1.7, 0] }],
    ["Đầu đọc/ghi", "Bay cách mặt đĩa vài nanomet. Rơi máy lúc đang chạy là nó chạm đĩa.", (g) => g.c("red").at(1, .4, 1.1, { y: 32 }, (q) => q.box(.18, .08, .22, 0, .02, -1.75)), { ex: [0, 1.7, 0] }],
    ["Nam châm điều khiển", "Đẩy tay đòn sang trái, sang phải.", (g) => g.c("dk").box(.9, .35, .8, .85, .15, 1.6), { ex: [0, .6, 0] }]
  ] });
  D("hdd", hdd(false)); D("hddcrash", hdd(true));
  D("hddsize", { t: "Ổ cứng 3.5-inch và 2.5-inch", cam: [-30, 32], parts: [
    ["3.5-inch", "Cho máy bàn, dày và nặng, cần cả điện 12 V.", (g) => { g.c("g2").box(2.3, .6, 3.2, -.9, 0, 0); g.c("w").box(1.8, .02, 1.6, -.9, .6, -.3); g.txt("3.5\"", .6, -.9, .62, -.3, "top"); }],
    ["2.5-inch", "Cho laptop, mỏng và nhẹ, chỉ cần điện 5 V.", (g) => { g.c("g3").box(1.6, .25, 2.2, 1.5, 0, .5); g.c("w").box(1.2, .02, 1, 1.5, .25, .4); g.txt("2.5\"", .45, 1.5, .27, .4, "top"); }]
  ] });
  D("ssd", { t: "SSD SATA 2.5-inch", cam: [-32, 34], parts: [
    ["Vỏ 2.5-inch", "Cùng cỡ với ổ cứng laptop nên lắp thay thế được ngay.", (g) => { g.c("dk").slab(2.4, .12, 3.2, .08, 0, .5, 0); g.txt("SSD", .7, 0, .62, 0, "top", "w"); }, { ex: [0, 1, 0] }],
    ["Chip flash", "Giữ dữ liệu khi tắt điện. Không có gì chuyển động nên nhanh và êm.", (g) => R(4, (i) => g.c("bk").box(.8, .1, .7, -.5 + (i % 2) * 1, .28, -.9 + (i > 1 ? .9 : 0))), { ex: [0, .5, 0] }],
    ["Chip điều khiển", "Chia đều lượt ghi để chip nhớ không mòn một chỗ.", (g) => { g.c("g2").box(.7, .1, .7, 0, .28, .8); }, { ex: [0, .5, 0] }],
    ["Bo mạch và đáy", "Nhẹ hơn ổ cứng nhiều.", (g) => { g.c("dk").slab(2.4, .1, 3.2, .08, 0, 0, 0); g.c("pcb").box(2.1, .06, 2.8, 0, .2, 0); }],
    ["Cổng SATA", "Dùng cùng cáp dữ liệu và cáp nguồn với ổ cứng, tối đa 6 Gb/s.", (g) => { g.c("bk").box(1.6, .22, .25, 0, .1, 1.55); gold(g, 14, -.7, .108, .25, 1.6, .06, .16); }]
  ] });
  D("m2", { t: "SSD M.2 NVMe trên bo mạch", cam: [-30, 36], parts: [
    ["Khe M.2", "Khe nhỏ nằm sát bo mạch, không cần cáp.", (g) => g.c("bk").box(.9, .3, .3, 0, .1, -1.75)],
    ["Thanh SSD", "Rộng 22 mm. Hình dạng này có thể là NVMe hoặc SATA: phải xem thông số.", (g) => { g.c("#2b2e36").box(.8, .06, 3.1, 0, .3, -.1); g.c("bk").box(.6, .08, .7, 0, .36, .7).box(.6, .08, .7, 0, .36, -.1); g.c("g2").box(.5, .08, .4, 0, .36, -.85); g.txt("NVMe", .22, 0, .45, .7, "top", "w"); }, { ex: [0, .8, .3] }],
    ["Một con vít", "Chỉ cần một vít giữ đầu kia.", (g) => g.c("g1").cyl(.14, .2, 0, .25, 1.5), { ex: [0, 1.3, .3] }],
    ["Bo mạch chủ", "Dữ liệu đi thẳng qua PCIe tới CPU nên rất nhanh.", (g) => { g.c("board").box(3, .1, 4, 0, 0, 0); R(4, (i) => g.c("bk").box(.12, .4, 2.6, .9 + i * .16, .1, 0)); }]
  ] });
  const key = (g, x, w, cuts, t) => { const pts = [[-w / 2, 1.9], [-w / 2, 0]]; cuts.forEach(([a, b]) => pts.push([a, 0], [a, .3], [b, .3], [b, 0])); pts.push([w / 2, 0], [w / 2, 1.9]); g.c("pcb").ext(pts, .07, x, 0, 0); g.c("bk").box(w * .6, .6, .08, x, .9, .04); g.txt(t, .32, x, 1.2, .125, "front", "w"); };
  D("m2keys", { t: "Khấc của M.2: B, M, B+M", cam: [-14, 14], parts: [
    ["B key", "Một khấc bên trái. Thường là SATA hoặc PCIe x2.", (g) => key(g, -1.5, 1.05, [[-.36, -.24]], "B")],
    ["M key", "Một khấc bên phải. Thường là NVMe dùng PCIe x4, nhanh nhất.", (g) => key(g, 0, 1.05, [[.24, .36]], "M")],
    ["B + M key", "Hai khấc: cắm được cả hai loại khe, nhưng tốc độ theo loại chậm hơn.", (g) => key(g, 1.5, 1.05, [[-.36, -.24], [.24, .36]], "B+M")]
  ] });
  D("msata", { t: "mSATA và M.2", cam: [-26, 30], parts: [
    ["mSATA", "Rộng và ngắn, hai lỗ vít. Có trước M.2, nay ít gặp.", (g) => { g.c("pcb").box(1.5, .07, 2.5, -1.1, 0, 0); g.c("bk").box(.6, .08, .9, -1.45, .07, 0).box(.6, .08, .9, -.75, .07, 0); gold(g, 12, -1.7, .11, .07, 1.15, .07, .2); }],
    ["M.2", "Hẹp 22 mm và dài, một lỗ vít.", (g) => { g.c("board").box(.9, .07, 3.3, .8, 0, 0); g.c("bk").box(.65, .08, .8, .8, .07, .4).box(.65, .08, .8, .8, .07, -.6); gold(g, 9, .45, .088, .07, 1.55, .05, .2); }]
  ] });
  D("usbflash", { t: "USB flash drive", cam: [-34, 30], parts: [
    ["Đầu USB-A", "Cắm vào máy, dùng để cài Windows hoặc chép file.", (g) => { g.c("g1").box(.9, .34, .9, 0, .15, 1.4); g.c("bk").box(.7, .1, .05, 0, .2, 1.86); }],
    ["Thân nhựa", "Chỉ là vỏ bảo vệ.", (g) => g.c("blue").slab(1.2, .6, 2.4, .2, 0, 0, -.2), { al: .35 }],
    ["Chip flash", "Nhớ được khi rút điện, nhưng số lần ghi có giới hạn.", (g) => g.c("bk").box(.8, .12, 1, 0, .3, -.6)],
    ["Chip điều khiển", "Nói chuyện với máy tính qua USB.", (g) => { g.c("pcb").box(.95, .06, 2, 0, .24, -.1); g.c("g3").box(.45, .1, .45, 0, .3, .4); }]
  ] });
  D("sdcard", { t: "Thẻ SD và microSD", cam: [-24, 36], parts: [
    ["Thẻ SD", "Cho máy ảnh, laptop.", (g) => { g.c("blue").ext([[-.9, -1.2], [.9, -1.2], [.9, .8], [.55, 1.2], [-.9, 1.2]].map(([x, z]) => [x, -z]), .16, -.8, 0, 0, "y"); g.txt("SD", .6, -.8, .16, .2, "top", "w"); }],
    ["Khoá chống ghi", "Gạt xuống là không ghi, không xoá được nữa.", (g) => g.c("yel").box(.1, .14, .35, -1.73, .02, -.3)],
    ["microSD", "Nhỏ bằng móng tay, dùng cho điện thoại, camera.", (g) => { g.c("dk").ext([[-.4, -.55], [.3, -.55], [.4, -.35], [.4, .55], [-.4, .55]], .08, 1.2, 0, .5, "y"); g.txt("micro", .24, 1.2, .08, .6, "top", "w"); }]
  ] });
  D("disc", { t: "Đĩa quang", cam: [-30, 46], parts: [
    ["Mặt đĩa", "Laser đọc các vết lõm li ti. Ghi được loại R một lần, loại RW nhiều lần.", (g) => { g.c("g1").ring(1.8, .3, .06, 0, .1, 0); g.c("lil").ring(1.7, .95, .01, 0, .16, 0); g.c("sky").ring(.95, .6, .01, 0, .16, 0); }, { spin: ["y", .25, 0, 0, 0] }],
    ["Dung lượng", "CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB mỗi lớp.", (g) => { [["CD", .35], ["DVD", .75], ["BD", 1.7]].forEach(([t, h], i) => { g.c(["yel", "org", "blue"][i]).box(.5, h, .5, 2.4 + i * .6, 0, 0); g.txt(t, .2, 2.4 + i * .6, h, 0, "top"); }); }]
  ] });
  const raid = (id, t, cols, tone, names) => D(id, { t, cam: [-20, 16], parts: cols.map((c, i) => [names[i][0], names[i][1], (g) => {
    const x = (i - (cols.length - 1) / 2) * 1.5; g.c("g2").cyl(.62, .22, x, 0, 0).cyl(.62, .18, x, .24 + c.length * .46, 0);
    c.forEach((b, r) => { g.c(tone(b)).cyl(.6, .42, x, .24 + (c.length - 1 - r) * .46, 0); g.txt(b, .34, x, .45 + (c.length - 1 - r) * .46, .62); });
  }]) });
  const tn = (b) => (/[pq]$/.test(b) ? "yel" : { A: "blue", B: "green", C: "org", D: "pur" }[b[0]]);
  raid("raid0", "RAID 0: chia dải", [["A1", "A3", "A5"], ["A2", "A4", "A6"]], tn, [["Ổ 1", "Giữ các khối lẻ. Ổ này chết là mất toàn bộ."], ["Ổ 2", "Giữ các khối chẵn. Hai ổ cùng làm nên nhanh nhất."]]);
  raid("raid1", "RAID 1: soi gương", [["A1", "A2", "A3"], ["A1", "A2", "A3"]], tn, [["Ổ 1 (bản gốc)", "Giữ đủ mọi khối."], ["Ổ 2 (bản gương)", "Giống hệt ổ bên cạnh. Chết một ổ vẫn chạy, nhưng chỉ dùng được 50% dung lượng."]]);
  raid("raid5", "RAID 5: chia dải + 1 parity", [["A1", "B1", "Cp"], ["A2", "Bp", "C1"], ["Ap", "B2", "C2"]], tn, [["Ổ 1", "Hai khối dữ liệu, một khối parity (màu vàng) của hàng C."], ["Ổ 2", "Parity nằm ở hàng B. Parity rải đều nên không ổ nào bị quá tải."], ["Ổ 3", "Parity nằm ở hàng A. Mất bất kỳ một ổ nào cũng tính lại được."]]);
  raid("raid6", "RAID 6: chia dải + 2 parity", [["A1", "B1", "Cp", "Dq"], ["A2", "Bp", "Cq", "D1"], ["Ap", "Bq", "C1", "D2"], ["Aq", "B2", "C2", "Dp"]], tn, [["Ổ 1", "Mỗi hàng ngang có hai khối vàng (p và q)."], ["Ổ 2", "Cần ít nhất 4 ổ."], ["Ổ 3", "Chịu được hai ổ chết cùng lúc."], ["Ổ 4", "Dung lượng dùng được là số ổ trừ 2."]]);
  raid("raid10", "RAID 10: chia dải trên các cặp gương", [["A1", "A3"], ["A1", "A3"], ["A2", "A4"], ["A2", "A4"]], tn, [["Ổ 1", "Cặp gương thứ nhất, bản gốc."], ["Ổ 2", "Bản gương của ổ bên trái."], ["Ổ 3", "Cặp gương thứ hai, giữ nửa dữ liệu còn lại."], ["Ổ 4", "Bản gương cuối. Mỗi cặp còn một ổ sống là vẫn chạy."]]);
  D("nas", { t: "Bộ lưu trữ nhiều ổ", cam: [-30, 20], parts: [
    ["Các khay ổ", "Rút từng ổ ra thay được. Đánh số để không rút nhầm.", (g) => R(4, (i) => { g.c("g3").box(.55, 1.5, .1, -.96 + i * .64, .3, .8); g.c("g1").box(.3, .12, .06, -.96 + i * .64, 1.5, .86); g.txt(i + 1, .3, -.96 + i * .64, .6, .855, "front", "w"); })],
    ["Đèn trạng thái ổ", "Xanh là tốt. Hổ phách hoặc đỏ là ổ hỏng, đọc tài liệu để biết đèn nào của ổ nào.", (g) => R(4, (i) => g.c(i === 2 ? "red" : "#6fe08a").box(.12, .12, .05, -.96 + i * .64, 1.05, .86))],
    ["Hộp và RAID controller", "Gộp nhiều ổ thành một khối, kêu bíp khi có ổ chết.", (g) => g.c("dk").box(2.8, 2.1, 1.6, 0, 0, 0)]
  ] });

  // ---------- motherboard ----------
  const mb = (g) => g.c("board").box(4.2, .1, 5.2, 0, 0, 0);
  const pcie = (g, len, x, y, z, c = "bk") => { g.c(c).box(len, .3, .2, x, y, z); g.c("g2").box(len * .94, .02, .05, x, y + .3, z); };
  D("mb", { t: "Bo mạch chủ ATX", cam: [-24, 48], parts: [
    ["", "", mb],
    ["Socket CPU", "Chỗ đặt bộ xử lý. Intel dùng LGA, chân nằm trên bo mạch.", (g) => { g.c("g1").box(1.05, .14, 1.05, -.35, .1, -1.35); g.c("bk").box(.75, .06, .75, -.35, .24, -1.35); g.c("g2").box(.05, .1, 1, .25, .24, -1.35); }],
    ["4 khe RAM", "Cắm vào hai khe cùng màu để chạy dual-channel.", (g) => R(4, (i) => { g.c(i % 2 ? "blue" : "bk").box(.13, .3, 2, .75 + i * .22, .1, -1.35); })],
    ["Đầu nguồn 24 chân", "Cấp điện chính cho cả bo mạch, nằm ở mép phải.", (g) => { g.c("pap").box(.34, .4, 1.2, 1.85, .1, -.9); g.c("bk"); R(6, (i) => g.box(.09, .02, .09, 1.78, .5, -1.4 + i * .2).box(.09, .02, .09, 1.93, .5, -1.4 + i * .2)); }],
    ["Đầu nguồn CPU 8 chân", "Nằm ở góc trên, cấp điện riêng cho bộ xử lý. Quên cắm là máy không lên.", (g) => g.c("pap").box(.7, .38, .3, -.9, .1, -2.35)],
    ["Khe PCIe x16", "Khe dài nhất, dành cho card đồ hoạ.", (g) => pcie(g, 2.4, -.5, .1, .35, "g1")],
    ["Khe PCIe x1", "Khe ngắn, cho card mạng, card âm thanh.", (g) => { pcie(g, .7, -1.35, .1, .85); pcie(g, .7, -1.35, .1, 1.3); }],
    ["Khe M.2", "Cắm SSD NVMe nằm sát bo mạch.", (g) => { g.c("bk").box(.16, .16, .5, -.35, .1, 1.1); g.c("pcb").box(1.2, .05, .4, .35, .17, 1.1); g.c("bk").box(.45, .06, .3, .35, .22, 1.1); }],
    ["Pin CMOS", "Pin tròn CR2032, giữ đồng hồ khi rút điện.", (g) => { g.c("bk").cyl(.32, .06, -.1, .1, 1.85); g.c("g1").cyl(.27, .08, -.1, .16, 1.85); g.txt("+", .3, -.1, .24, 1.85, "top"); }],
    ["Chipset", "Điều phối USB, SATA, mạng. Thường nằm dưới miếng tản nhiệt.", (g) => { g.c("g3").box(.85, .22, .85, 1.1, .1, 1.05); R(5, (i) => g.c("g2").box(.85, .05, .06, 1.1, .32, .75 + i * .15)); }],
    ["Cổng SATA", "Cắm cáp dữ liệu của ổ cứng, SSD 2.5-inch.", (g) => R(3, (i) => { g.c("red").box(.3, .24, .32, 1.92, .1, .75 + i * .4); g.c("bk").box(.03, .1, .2, 2.08, .17, .75 + i * .4); })],
    ["Header mặt trước", "Cắm dây nút nguồn, đèn, USB của thùng máy.", (g) => { g.c("bk").box(.7, .06, .25, 1.4, .1, 2.35); g.c("gold"); R(5, (i) => g.box(.04, .22, .04, 1.14 + i * .13, .14, 2.3).box(.04, .22, .04, 1.14 + i * .13, .14, 2.41)); }],
    ["Cổng phía sau (I/O)", "USB, mạng, âm thanh, hình của card tích hợp.", (g) => { g.c("g1").box(.5, .55, .5, -1.9, .1, -2.05).box(.5, .7, .5, -1.9, .1, -1.45).box(.5, .5, .4, -1.9, .1, -.9); g.c("sky").box(.05, .3, .3, -2.16, .25, -1.45); ["green", "sky", "pink"].forEach((c, i) => g.c(c).cyl(.08, .08, -2.2, .2 + i * .15, -.55, "x")); }]
  ] });
  const board = (g, x, w, d, n, t) => { g.c("board").box(w, .08, d, x, 0, (d - 4.8) / 2); const z0 = -2.4; g.c("g1").box(.7, .1, .7, x - .1, .08, z0 + .9); R(n > 1 ? 4 : 2, (i) => g.c("blue").box(.09, .2, 1.1, x + w / 2 - .7 + i * .14, .08, z0 + .9)); R(n, (i) => g.c("bk").box(Math.min(1.9, w * .7), .16, .12, x - w * .08, .08, z0 + 1.95 + i * .42)); g.txt(t, .42, x, .02, (d - 4.8) / 2 + d / 2 + .35, "top"); };
  D("formfactors", { t: "Kích cỡ bo mạch, cùng tỉ lệ", cam: [-16, 56], parts: [
    ["ATX", "12 × 9.6 inch, nhiều khe mở rộng nhất.", (g) => board(g, -3.1, 3.84, 4.8, 6, "ATX")],
    ["microATX", "9.6 × 9.6 inch, vuông. Lắp vừa thùng ATX vì cùng lỗ vít.", (g) => board(g, 1, 3.84, 3.84, 4, "microATX")],
    ["mini-ITX", "6.7 × 6.7 inch, chỉ một khe mở rộng. Cho máy nhỏ gọn.", (g) => board(g, 4.6, 2.68, 2.68, 1, "mini-ITX")]
  ] });
  D("slots", { t: "Khe PCIe và PCI", cam: [-18, 44], parts: [
    ["", "", (g) => g.c("board").box(4.6, .1, 3.8, 0, 0, 0)],
    ["PCIe x1", "Ngắn nhất, một lane. Card mạng, card âm thanh.", (g) => { pcie(g, .55, -1.7, .1, -1.5); g.txt("x1", .26, -.95, .1, -1.5, "top", "w"); }],
    ["PCIe x4", "Bốn lane. SSD tốc độ cao, card mạng 10 Gb.", (g) => { pcie(g, 1.1, -1.42, .1, -.85); g.txt("x4", .26, -.4, .1, -.85, "top", "w"); }],
    ["PCIe x8", "Tám lane. RAID controller.", (g) => { pcie(g, 1.9, -1.02, .1, -.2); g.txt("x8", .26, .4, .1, -.2, "top", "w"); }],
    ["PCIe x16", "Dài nhất, mười sáu lane. Card đồ hoạ.", (g) => { pcie(g, 3.2, -.37, .1, .5, "g1"); g.c("dk").box(.18, .34, .26, 1.32, .1, .5); g.txt("x16", .26, 1.75, .1, .5, "top", "w"); }],
    ["PCI (cũ)", "Đời trước, màu trắng, khấc nằm lệch: card PCIe không cắm vừa.", (g) => { g.c("w").box(2.3, .3, .24, -.3, .1, 1.3); g.c("bk").box(2.1, .02, .06, -.3, .4, 1.3); g.c("w").box(.1, .34, .24, .55, .1, 1.3); g.txt("PCI", .26, 1.25, .1, 1.3, "top", "w"); }]
  ] });
  D("atx24", { t: "Đầu nguồn 24 chân", cam: [-34, 28], parts: [
    ["20 + 4 chân", "Tách được 4 chân để vừa bo mạch cũ 20 chân.", (g) => { g.c("pap").box(3, .9, .75, -.3, 0, 0); g.c("pap").box(.6, .9, .75, 1.55, 0, 0); g.c("bk"); R(2, (r) => R(10, (i) => g.box(.18, .03, .18, -1.65 + i * .3, .9, -.18 + r * .36))); R(2, (r) => R(2, (i) => g.box(.18, .03, .18, 1.42 + i * .28, .9, -.18 + r * .36))); }],
    ["Lẫy giữ", "Bấm vào đây mới rút ra được. Đừng giật dây.", (g) => g.c("g1").box(.5, 1, .12, -.3, .15, .46)],
    ["Bó dây", "Đưa 3.3 V, 5 V và 12 V xuống bo mạch.", (g) => ["yel", "red", "org", "bk", "yel", "red", "org", "bk"].forEach((c, i) => cable(g, c, .08, [-1.5 + i * .42, 0, 0], [-1.4 + i * .4, -.6, 0], [-1 + i * .3, -1.3, -.3]))]
  ] });
  D("tpm", { t: "Module TPM", cam: [-30, 40], parts: [
    ["Chip TPM", "Giữ khoá mã hoá riêng của máy này. BitLocker cần nó.", (g) => { g.c("pcb").box(1.5, .08, 1.5, 0, .7, 0); g.c("bk").box(.7, .12, .7, 0, .78, .1); g.txt("TPM", .24, 0, .9, .1, "top", "w"); }, { ex: [0, .8, 0] }],
    ["Chân cắm (header)", "Bo mạch đời mới thường có sẵn chip nên không cần cắm rời.", (g) => { g.c("bk").box(1.3, .15, .5, 0, .1, -.3); g.c("gold"); R(7, (i) => g.box(.05, .5, .05, -.48 + i * .16, .15, -.4).box(.05, .5, .05, -.48 + i * .16, .15, -.2)); }],
    ["Bo mạch chủ", "Bật chức năng này trong UEFI. Windows 11 bắt buộc có bản 2.0.", (g) => g.c("board").box(3, .1, 3, 0, 0, 0)]
  ] });
  D("lga", { t: "Socket Intel (LGA)", cam: [-30, 44], parts: [
    ["CPU với mặt dưới phẳng", "Mặt dưới chỉ có các điểm tiếp xúc, không có chân.", (g) => { g.c("pcb").box(1.7, .1, 1.7, 0, .3, 0); g.c("g1").slab(1.3, .14, 1.3, .1, 0, .4, 0); g.txt("CPU", .42, 0, .54, 0, "top"); gold(g, 1, 0, 0, .28, 0, 1.4, 1.4, .02); }, { ex: [0, 1.5, 0] }],
    ["Chân trên socket", "Hàng trăm chân lò xo nhỏ xíu. Cong một chân là hỏng bo mạch.", (g) => { g.c("bk").box(1.9, .12, 1.9, 0, .1, 0); g.c("gold"); g.edges = false; R(11, (i) => R(11, (j) => g.box(.05, .1, .05, -.7 + i * .14, .22, -.7 + j * .14))); g.edges = true; }],
    ["Khung và cần gạt", "Hạ cần xuống để ép bộ xử lý. Không cần ấn tay.", (g) => { for (const [w, d, x, z] of [[2.3, .15, 0, -1.08], [2.3, .15, 0, 1.08], [.15, 2.3, -1.08, 0], [.15, 2.3, 1.08, 0]]) g.c("g2").box(w, .25, d, x, .1, z); g.c("g1").tube([[1.3, .3, -1.1], [1.35, .35, .9], [1.6, .4, 1.1]], .05); }],
    ["Bo mạch", "Mỗi đời CPU một loại socket, xem tài liệu trước khi mua.", (g) => g.c("board").box(3.4, .1, 3.4, 0, 0, 0)]
  ] });
  D("pga", { t: "Socket AMD AM4 (PGA)", cam: [-30, 40], parts: [
    ["CPU với chân bên dưới", "Chân nằm trên CPU, nên cầm rơi là cong chân.", (g) => { g.c("pcb").box(1.7, .1, 1.7, 0, .55, 0); g.c("g1").slab(1.35, .14, 1.35, .1, 0, .65, 0); g.txt("AMD", .4, 0, .79, 0, "top"); g.c("gold"); g.edges = false; R(9, (i) => R(9, (j) => g.box(.04, .22, .04, -.68 + i * .17, .33, -.68 + j * .17))); g.edges = true; }, { ex: [0, 1.4, 0] }],
    ["Socket có lỗ", "Thả chân vào lỗ là lọt, không cần ấn.", (g) => { g.c("pap").box(2, .22, 2, 0, .1, 0); g.c("bk"); g.edges = false; R(9, (i) => R(9, (j) => g.box(.06, .01, .06, -.68 + i * .17, .32, -.68 + j * .17))); g.edges = true; }],
    ["Cần gạt", "Kéo lên để tháo, hạ xuống để giữ chặt chân.", (g) => g.c("g1").tube([[1.15, .3, -1], [1.18, .32, .9], [1.4, .35, 1.1]], .05)],
    ["Bo mạch", "Socket AM5 đời mới đã chuyển sang kiểu LGA.", (g) => g.c("board").box(3.2, .1, 3.2, 0, 0, 0)]
  ] });
  D("cpu", { t: "CPU nhiều nhân", cam: [-30, 44], parts: [
    ["Nắp kim loại", "Đưa nhiệt từ lõi lên tản nhiệt.", (g) => { g.c("g1").slab(1.7, .16, 1.7, .15, 0, .55, 0); g.txt("CPU", .55, 0, .71, 0, "top"); }, { ex: [0, 1.2, 0] }],
    ["Các nhân (core)", "Mỗi nhân làm một việc cùng lúc. Nhân hỗ trợ đa luồng (SMT) nhận hai việc.", (g) => R(4, (i) => { const x = -.4 + (i % 2) * .55, z = -.35 + (i > 1 ? .55 : 0); g.c("blue").box(.48, .1, .48, x, .26, z); g.txt(i + 1, .26, x, .36, z, "top", "w"); }), { ex: [0, .5, 0] }],
    ["Bộ nhớ đệm (cache)", "Nhớ sẵn thứ hay dùng, nhanh hơn RAM nhiều lần.", (g) => g.c("org").box(.25, .1, 1.05, .55, .26, -.08), { ex: [0, .5, 0] }],
    ["Đế và tiếp điểm", "Khớp với đúng một loại socket.", (g) => { g.c("pcb").box(2.2, .14, 2.2, 0, .1, 0); g.c("gold").box(1.8, .04, 1.8, 0, .06, 0); }]
  ] });
  const fins = (g, x, y, z, w, d, h, n) => { g.edges = false; R(n, (i) => g.c("g1").box(.05, h, d, x - w / 2 + i * w / (n - 1), y, z)); g.edges = true; };
  const blades = (g, r, x, y, z, n = 7, c = "g2") => R(n, (i) => g.at(x, y, z, { y: i * 360 / n }, (q) => q.at(r * .55, 0, 0, { x: 28 }, (k) => k.c(c).box(r * .75, .03, r * .55, 0, 0, 0))));
  D("cooler", { t: "Chồng tản nhiệt CPU", open: true, cam: [-32, 20], parts: [
    ["Quạt", "Thổi gió qua các lá kim loại. Tản nhiệt passive thì không có bộ phận này.", (g) => { g.c("dk").ring(1.05, .95, .4, 0, 2.05, 0); g.c("bk").cyl(.28, .4, 0, 2.05, 0); blades(g, .95, 0, 2.25, 0); }, { ex: [0, 1.5, 0], spin: ["y", .5, 0, 0, 0] }],
    ["Heat sink", "Nhiều lá nhôm hoặc đồng, tăng diện tích toả nhiệt.", (g) => { fins(g, 0, .75, 0, 1.9, 1.9, 1.2, 15); g.c("cop").box(1.1, .22, 1.1, 0, .53, 0); }, { ex: [0, 1, 0] }],
    ["Keo tản nhiệt", "Lấp khe hở li ti giữa hai mặt kim loại. Chỉ cần cỡ hạt đậu.", (g) => g.c("g1").slab(.7, .04, .7, .3, 0, .48, 0), { ex: [0, .55, 0] }],
    ["CPU", "Nguồn nhiệt. Quá nóng thì tự giảm tốc rồi tắt.", (g) => { g.c("pcb").box(1.3, .1, 1.3, 0, .28, 0); g.c("g2").slab(1, .1, 1, .1, 0, .38, 0); }, { ex: [0, .2, 0] }],
    ["Socket trên bo mạch", "Giữ bộ xử lý và là chỗ bắt vít tản nhiệt.", (g) => { g.c("board").box(3, .1, 3, 0, 0, 0); g.c("bk").box(1.6, .18, 1.6, 0, .1, 0); }]
  ] });
  D("dusty", { t: "Tản nhiệt bám bụi", cam: [-32, 34], parts: [
    ["Lớp bụi", "Bịt kín các khe nên gió không qua được: máy nóng, chậm, tự tắt.", (g) => { g.c("#9a8f80"); [[-.6, -.3, .3], [.1, .2, .42], [.65, -.4, .28], [-.2, -.7, .3], [.5, .5, .32], [-.7, .55, .3]].forEach(([x, z, r]) => g.ball(r, x, 1.35, z, .45)); }, { ex: [0, .9, 0] }],
    ["Lá tản nhiệt", "Vệ sinh bằng khí nén khi máy đã tắt và rút điện.", (g) => { fins(g, 0, .3, 0, 2, 2, 1, 14); g.c("cop").box(1.2, .2, 1.2, 0, .1, 0); }],
    ["Quạt kẹt bụi", "Kêu to hoặc quay chậm. Giữ cánh lại khi thổi khí nén.", (g) => { g.c("dk").ring(1.15, 1.05, .35, 0, 1.6, 0); g.c("bk").cyl(.3, .35, 0, 1.6, 0); blades(g, 1, 0, 1.78, 0, 7, "g3"); }, { ex: [0, 1.7, 0], spin: ["y", .1, 0, 0, 0] }]
  ] });
  D("paste", { t: "Bôi keo tản nhiệt", cam: [-28, 40], parts: [
    ["Hạt keo", "Một chấm cỡ hạt đậu ở giữa. Nhiều quá sẽ tràn, ít quá thì nóng.", (g) => g.c("g1").ball(.2, 0, .5, 0, .6)],
    ["Mặt CPU", "Lau sạch keo cũ bằng cồn IPA trước khi bôi mới.", (g) => { g.c("pcb").box(2, .12, 2, 0, .1, 0); g.c("g2").slab(1.6, .2, 1.6, .15, 0, .22, 0); }],
    ["Ống keo", "Dẫn nhiệt, không phải để dán.", (g) => g.at(1.1, .85, .7, { z: -40, y: 30 }, (q) => { q.c("w").cyl(.2, 1.4, 0, .3, 0); q.c("blue").cyl(.22, .5, 0, .7, 0); q.c("g1").cone(.03, .14, .35, 0, -.05, 0); })]
  ] });
  D("liquid", { t: "Tản nhiệt nước", cam: [-28, 20], parts: [
    ["Khối nước trên CPU", "Nước chảy qua đây hút nhiệt. Thường có luôn máy bơm.", (g) => { g.c("board").box(1.8, .1, 1.8, -1.8, 0, .4); g.c("dk").slab(1.1, .5, 1.1, .2, -1.8, .1, .4); g.c("sky").cyl(.35, .04, -1.8, .6, .4); }],
    ["Ống nước nóng", "Mang nhiệt đi ra ngoài.", (g) => cable(g, "red", .12, [-1.6, .45, .1], [-1.2, 1.4, -.4], [0, 2.2, -.6], [.9, 2.3, -.5])],
    ["Bộ toả nhiệt (radiator)", "Các lá mỏng nhả nhiệt ra không khí.", (g) => { g.c("g3").box(2.6, .2, .4, 1.6, .1, -.4).box(2.6, .2, .4, 1.6, 2.5, -.4); g.edges = false; R(18, (i) => g.c("g2").box(.05, 2.2, .36, .4 + i * .14, .3, -.4)); g.edges = true; }],
    ["Quạt", "Thổi gió qua các lá.", (g) => { g.c("dk").ring(1, .9, .3, 1.6, 1.4, -.15, "z"); g.at(1.6, 1.4, 0, { x: 90 }, (q) => { q.c("bk").cyl(.25, .2, 0, -.1, 0); blades(q, .88, 0, 0, 0); }); }, { spin: ["z", .5, 1.6, 1.4, 0] }],
    ["Ống nước mát", "Nước đã nguội quay về.", (g) => cable(g, "blue", .12, [.9, .4, -.3], [.2, .3, .5], [-.7, .3, .9], [-1.4, .4, .6])]
  ] });
  D("gpu", { t: "Card đồ hoạ", cam: [-30, 26], parts: [
    ["Quạt và vỏ", "Làm mát chip đồ hoạ. Card mạnh cần thùng máy thoáng.", (g) => { g.c("dk").box(3.8, 1.5, .5, 0, .45, .35); for (const x of [-.95, .95]) { g.c("g3").ring(.66, .58, .04, x, 1.2, .6, "z"); } }, { ex: [0, 0, .9] }],
    ["Cánh quạt", "Không quay khi máy nhàn rỗi là bình thường.", (g) => { for (const x of [-.95, .95]) g.at(x, 1.2, .62, { x: 90 }, (q) => { q.c("bk").cyl(.16, .08, 0, -.04, 0); blades(q, .56, 0, 0, 0); }); }, { ex: [0, 0, 1.2] }],
    ["Bo mạch và chip GPU", "Vẽ hình, có bộ nhớ riêng (VRAM).", (g) => { g.c("pcb").box(3.8, 1.5, .08, 0, .45, 0); g.c("bk").box(.8, .8, .1, 0, .8, .05); }],
    ["Chân PCIe x16", "Cắm vào khe dài nhất trên bo mạch.", (g) => g.c("gold").box(2, .4, .07, -.5, .05, 0)],
    ["Cổng xuất hình", "Cắm màn hình vào đây, đừng cắm vào cổng trên bo mạch chủ.", (g) => { g.c("g1").box(.06, 2, .9, -1.95, .1, .25); R(3, (i) => g.c("bk").box(.04, .32, .16, -1.99, .6 + i * .42, .25)); }],
    ["Đầu nguồn 8 chân", "Lấy điện 12 V thẳng từ bộ nguồn.", (g) => { g.c("bk").box(.6, .25, .25, 1.4, 1.95, .05); cable(g, "yel", .07, [1.3, 2.2, .05], [1.3, 2.7, -.1], [1.8, 2.8, -.6]); cable(g, "bk", .07, [1.5, 2.2, .05], [1.5, 2.6, -.1], [2, 2.7, -.6]); }]
  ] });
  D("soundcard", { t: "Sound card", cam: [-150, 24], parts: [
    ["Lỗ xanh lá: ra loa", "Tai nghe, loa cắm vào đây.", (g) => g.c("green").cyl(.16, .12, -1.72, 1.65, 0, "x")],
    ["Lỗ hồng: micro", "Micro cắm vào đây.", (g) => g.c("pink").cyl(.16, .12, -1.72, 1.2, 0, "x")],
    ["Lỗ xanh dương: line in", "Nhận tiếng từ thiết bị khác để thu.", (g) => g.c("blue").cyl(.16, .12, -1.72, .75, 0, "x")],
    ["Bo mạch", "Xử lý âm thanh, ít nhiễu hơn loại tích hợp.", (g) => { g.c("pcb").box(3.2, 1.5, .08, 0, .45, 0); g.c("g1").box(.06, 2.1, .7, -1.6, .1, 0); g.c("bk").box(.6, .6, .1, .3, .9, .05); R(4, (i) => g.c("navy").cyl(.09, .28, -.9 + i * .3, 1.5, .04, "z")); g.c("gold").box(.8, .35, .06, -.6, .12, 0); }]
  ] });
  D("capture", { t: "Capture card", cam: [-150, 24], parts: [
    ["Cổng HDMI vào", "Nhận hình TỪ máy chơi game, máy quay.", (g) => g.c("bk").box(.12, .2, .5, -1.66, 1.4, 0)],
    ["Bo mạch", "Đưa hình vào máy để ghi lại hoặc phát trực tiếp. Ngược chiều với card đồ hoạ.", (g) => { g.c("board").box(3.2, 1.5, .08, 0, .45, 0); g.c("g1").box(.06, 2.1, .7, -1.6, .1, 0); g.c("gold").box(.8, .35, .06, -.6, .12, 0); g.c("red").box(1, .6, .12, .4, .9, .05); g.txt("REC", .36, .4, 1.2, .175, "front", "w"); }],
    ["Hướng tín hiệu", "Hình đi vào máy tính, không phải đi ra.", (g) => g.c("yel").at(-2.6, 1.5, 0, (q) => q.ext([[0, .1], [.5, .1], [.5, .25], [.85, 0], [.5, -.25], [.5, -.1], [0, -.1]], .12, 0, 0, -.06))]
  ] });
  D("postcard", { t: "POST card", cam: [-28, 22], parts: [
    ["Hai chữ số", "Mã của bước kiểm tra đang chạy. Máy dừng ở mã nào thì tra mã đó.", (g) => { g.c("bk").box(1.1, .75, .12, .5, 1.05, .05); g.txt("C1", .7, .5, 1.42, .175, "front", "red"); }],
    ["Bo mạch", "Dùng khi màn hình đen hoàn toàn, không có hình để đọc lỗi.", (g) => g.c("pcb").box(2.8, 1.6, .08, 0, .4, 0)],
    ["Chân cắm", "Cắm vào khe mở rộng của máy hỏng.", (g) => g.c("gold").box(1.4, .4, .06, -.4, 0, 0)],
    ["Đèn điện áp", "Sáng là các mức 3.3 V, 5 V, 12 V đều có.", (g) => R(3, (i) => g.c("#6fe08a").box(.12, .12, .06, -1 + i * .25, 1.5, .05))]
  ] });
  D("cap", { t: "Tụ phồng", cam: [-30, 26], parts: [
    ["Tụ tốt", "Đỉnh phẳng.", (g) => { for (const x of [-1.2, -.45]) { g.c("navy").cyl(.27, .9, x, .1, 0); g.c("g1").cyl(.25, .03, x, 1, 0); } }],
    ["Tụ phồng", "Đỉnh cong lên hoặc rỉ nước nâu: phải thay linh kiện hoặc thay cả bo mạch.", (g) => { for (const x of [.4, 1.15]) { g.c("navy").cyl(.27, .9, x, .1, 0); g.c("g1").ball(.25, x, 1, 0, .8); g.c("#8b5a2b").ball(.1, x + .05, 1.2, .05, .5); } }],
    ["Bo mạch", "Triệu chứng: treo, tắt ngẫu nhiên, không lên.", (g) => g.c("board").box(3.4, .1, 1.8, 0, 0, 0)]
  ] });
  D("cmos", { t: "Pin CMOS CR2032", cam: [-30, 38], parts: [
    ["Viên pin", "3 V, nuôi đồng hồ và cài đặt BIOS khi rút điện. Hết pin thì sai ngày giờ.", (g) => { g.c("g1").cyl(.8, .22, 0, .3, 0); g.txt("+", .5, 0, .52, -.25, "top"); g.txt("CR2032", .28, 0, .52, .25, "top"); }, { ex: [0, 1, 0] }],
    ["Khay giữ", "Có lẫy nhỏ, gạt nhẹ là viên pin bật lên.", (g) => { g.c("bk").ring(.98, .82, .32, 0, .1, 0); g.c("g2").box(.3, .5, .1, 0, .1, .95); }],
    ["Bo mạch", "Tháo ra vài phút cũng là cách xoá cài đặt BIOS.", (g) => g.c("board").box(3, .1, 3, 0, 0, 0)]
  ] });

  // ---------- power ----------
  const psuBox = (g, x = 0) => { g.c("dk").box(2.4, 1.4, 2, x, 0, 0); };
  D("psu", { t: "Bộ nguồn ATX", cam: [142, 24], parts: [
    ["Quạt", "Hút khí nóng ra. Quạt chết là nguồn nóng rồi tự tắt.", (g) => { g.c("g3").ring(.85, .78, .05, 0, 1.4, 0); g.at(0, 1.42, 0, (q) => { q.c("bk").cyl(.2, .06, 0, 0, 0); blades(q, .75, 0, .03, 0); }); }, { spin: ["y", .4, 0, 0, 0] }],
    ["Vỏ kim loại", "Đổi điện xoay chiều (AC) thành một chiều (DC). Không bao giờ mở ra: tụ bên trong còn điện.", (g) => psuBox(g)],
    ["Lỗ cắm điện AC", "Dây từ ổ tường cắm vào đây.", (g) => { g.c("bk").box(.6, .5, .05, .6, .3, -1.02); g.c("g1"); R(3, (i) => g.box(.06, .16, .06, .42 + i * .18, .47, -1.07)); }],
    ["Công tắc I / O", "I là bật, O là tắt. Máy “chết” đôi khi chỉ vì công tắc này.", (g) => { g.c("red").box(.32, .5, .08, -.1, .3, -1.03); g.txt("I", .18, -.1, .67, -1.07, "back", "w"); g.txt("O", .18, -.1, .42, -1.07, "back", "w"); }],
    ["Gạt 115 / 230 V", "Chỉ có ở nguồn cũ. Để sai điện áp là cháy.", (g) => g.c("yel").box(.3, .16, .05, -.75, .9, -1.02)],
    ["Bó dây ra", "Các mức 12 V, 5 V và 3.3 V cho linh kiện.", (g) => ["yel", "red", "org", "bk", "yel"].forEach((c, i) => cable(g, c, .08, [-.7 + i * .15, .8, 1], [-.7 + i * .2, .8, 1.6], [-1 + i * .4, .1, 2.2]))]
  ] });
  D("psumod", { t: "Modular và fixed", cam: [-26, 22], parts: [
    ["Modular", "Dây tháo rời: chỉ cắm dây cần dùng, thùng máy gọn và thoáng.", (g) => { psuBox(g, -1.7); R(6, (i) => g.c("bk").box(.5, .28, .06, -2.4 + (i % 3) * .7, .35 + (i > 2 ? .5 : 0), 1.02)); cable(g, "bk", .13, [-2.4, .5, 1.05], [-2.4, .5, 1.6], [-2, .1, 2.2]); }],
    ["Fixed (non-modular)", "Dây hàn liền: rẻ hơn, dây thừa phải nhét vào góc.", (g) => { psuBox(g, 1.7); ["yel", "red", "org", "bk", "yel", "red", "bk", "org"].forEach((c, i) => cable(g, c, .08, [1.4 + (i % 4) * .14, .5 + (i > 3 ? .16 : 0), 1], [1.4 + i * .1, .5, 1.6], [.7 + i * .28, .08, 2.3])); }]
  ] });
  D("outlet", { t: "Ổ điện và dây nguồn", cam: [-26, 18], parts: [
    ["Ổ điện tường", "110–120 V hoặc 220–240 V tuỳ nước. Kiểm tra bằng cách cắm thử cái đèn.", (g) => { g.c("pap").slab(1.6, .15, 2.2, .15, 0, 1.2, -.2, "z"); for (const y of [.75, 1.65]) for (const x of [-.2, .2]) g.c("bk").cyl(.09, .03, x, y, -.05, "z"); }],
    ["Phích cắm", "Rút phích trước khi mở máy.", (g) => { g.c("bk").box(.8, .5, .6, 0, .5, .5); cable(g, "bk", .1, [0, .75, .8], [.1, .7, 1.5], [.9, .1, 1.8]); }]
  ] });
  D("ups", { t: "UPS: bộ lưu điện", cam: [-30, 20], parts: [
    ["Ắc quy", "Giữ máy chạy thêm vài phút khi mất điện để kịp lưu và tắt.", (g) => g.c("red").box(1.2, .9, 1.6, 0, .15, 0), { ex: [0, 0, 2] }],
    ["Vỏ và ổ cắm", "Cắm máy tính và màn hình vào đây. Đừng cắm máy in laser vì ngốn điện.", (g) => { g.c("dk").box(1.6, 2.4, 2.2, 0, 0, -.1); g.c("mint").box(.9, .5, .05, 0, 1.6, 1); g.txt("ON", .3, 0, 1.85, 1.03, "front"); }]
  ] });

  // ---------- printers ----------
  D("mfd", { t: "Máy in đa năng", cam: [-30, 20], parts: [
    ["ADF", "Đặt cả xấp giấy vào, máy tự kéo từng tờ để quét.", (g) => { g.c("g1").slab(2.4, .35, 1.7, .15, 0, 2.55, -.1); g.c("w").at(.2, 2.95, -.1, { z: 14 }, (q) => q.box(1.3, .06, 1.2, 0, 0, 0)); }, { ex: [0, 1, 0] }],
    ["Mặt kính quét (flatbed)", "Đặt sách, thẻ hoặc tờ giấy nhàu lên đây. Bẩn là có vệt trên mọi bản quét.", (g) => { g.c("g2").box(2.4, .2, 1.8, 0, 2.3, 0); g.c("sky").box(1.9, .03, 1.3, 0, 2.5, 0); }, { ex: [0, .4, 0] }],
    ["Màn hình điều khiển", "Nhập mã PIN hoặc quẹt thẻ để lấy bản in bảo mật.", (g) => { g.c("dk").at(-.7, 2.05, 1.05, { x: -30 }, (q) => { q.box(1, .5, .12, 0, 0, 0); q.c("sky").box(.8, .34, .03, 0, .08, .07); }); }],
    ["Khay ra giấy", "Bản in xong nằm ở đây.", (g) => { g.c("bk").box(1.9, .4, .1, 0, 1.6, .88); g.c("w").box(1.4, .05, 1, 0, 1.62, .9); }],
    ["Thân máy", "Bên trong là bộ in laser hoặc phun mực.", (g) => g.c("pap").box(2.4, 1.3, 1.8, 0, 1, 0)],
    ["Các khay giấy", "Chọn đúng khay và đúng cỡ giấy trong driver, nếu không máy báo lỗi.", (g) => R(2, (i) => { g.c("g1").box(2.4, .46, 1.8, 0, .02 + i * .49, 0); g.c("g3").box(.7, .1, .06, 0, .22 + i * .49, .93); })]
  ] });
  D("laser", { t: "Bên trong máy in laser", cam: [-24, 14], parts: [
    ["Vỏ máy", "Tắt máy, để nguội rồi mới mở.", (g) => { g.c("pap").box(3.8, .15, 1.8, 0, 0, 0).box(3.8, .15, 1.8, 0, 2.7, 0).box(3.8, 2.7, .1, 0, 0, -.9); }],
    ["Hộp toner", "Chứa bột mực mịn. Sắp hết thì chữ mờ. Dính da rửa bằng nước lạnh.", (g) => { g.c("blue").box(1.1, .6, 1.4, -.9, 1.6, 0); g.txt("TONER", .24, -.9, 1.9, .7, "front", "w"); }, { ex: [-.6, 1.3, .3] }],
    ["Drum (trống quang)", "Nhạy sáng, giữ hình trang in. Trầy ở đây là vạch dọc trên mọi trang.", (g) => g.c("green").cyl(.38, 1.5, -.2, 1.15, -.75, "z"), { ex: [0, 1.4, .8] }],
    ["Con lăn chuyển (transfer)", "Hút bột mực từ trống xuống giấy.", (g) => g.c("bk").cyl(.18, 1.5, -.2, .55, -.75, "z"), { ex: [0, -.2, 1] }],
    ["Fuser", "Hai trục nung chảy bột cho dính vào giấy. Rất nóng. Hỏng thì chữ quệt là bong.", (g) => { g.c("red").cyl(.28, 1.5, 1.15, 1.02, -.75, "z"); g.c("org").cyl(.24, 1.5, 1.15, .48, -.75, "z"); }, { ex: [.7, .5, .8] }],
    ["Con lăn kéo giấy (pickup)", "Kéo từng tờ khỏi khay. Mòn thì giấy không vào hoặc vào hai tờ.", (g) => g.c("dk").cyl(.2, 1, -1.5, .55, -.5, "z"), { ex: [-.6, 0, .8] }],
    ["Tờ giấy", "Đi từ trái qua phải, qua từng bộ phận.", (g) => g.c("w").box(3.6, .03, 1.3, 0, .74, 0), { ex: [0, 0, .5] }]
  ] });
  D("inkjet", { t: "Máy in phun mở nắp", cam: [-24, 28], parts: [
    ["4 hộp mực CMYK", "Lục lam, hồng cánh sen, vàng, đen. Hết một màu là ảnh sai màu.", (g) => ["cyan", "#d6458f", "yel", "bk"].forEach((c, i) => g.c(c).box(.28, .6, .6, -.45 + i * .3, 1.15, 0)), { ex: [0, 1.1, 0] }],
    ["Đầu phun", "Hàng trăm lỗ nhỏ hơn sợi tóc. Tắc thì mất vệt ngang: chạy chức năng làm sạch.", (g) => { g.c("dk").box(1.3, .25, .75, 0, .9, 0); g.c("gold").box(1, .05, .3, 0, .86, 0); }, { ex: [0, .5, 0] }],
    ["Thanh trượt và dây curoa", "Đưa cụm mực chạy qua chạy lại. Lệch thì chữ bị so le: chạy căn chỉnh.", (g) => { g.c("g1").cyl(.07, 3.4, -1.7, 1, -.3, "x"); g.c("bk").box(3.4, .06, .04, 0, 1.2, -.42); }],
    ["Con lăn giấy", "Kéo giấy tiến từng nấc.", (g) => g.c("g3").cyl(.16, 2.6, -1.3, .45, .15, "x")],
    ["Giấy và ảnh in", "Màu lên từng dải ngang.", (g) => { g.c("w").at(0, .55, .5, { x: 10 }, (q) => { q.box(2, .03, 2, 0, 0, .2); q.c("sky").box(1.5, .01, .3, 0, .03, 0).c("pink").box(1.5, .01, .3, 0, .03, .35).c("yel").box(1.5, .01, .3, 0, .03, .7); }); }],
    ["Khung máy", "Để hở nắp khi thay mực để cụm mực chạy ra giữa.", (g) => { g.c("dk").box(3.8, .35, 1.6, 0, 0, -.1).box(.2, 1.4, 1.6, -1.8, 0, -.1).box(.2, 1.4, 1.6, 1.8, 0, -.1); }]
  ] });
  D("thermal", { t: "Máy in nhiệt", cam: [-28, 22], parts: [
    ["Cuộn giấy cảm nhiệt", "Gặp nóng thì đen. Lắp ngược mặt hoặc dùng giấy thường là ra trắng trơn.", (g) => { g.c("w").cyl(.65, 1.5, -.75, .95, -.4, "x"); g.c("g2").cyl(.15, 1.6, -.8, .95, -.4, "x"); }, { ex: [0, 1.1, -.4] }],
    ["Đầu nhiệt", "Các điểm nóng nhỏ xếp hàng ngang. Lau bằng cồn IPA khi máy nguội.", (g) => g.c("red").box(1.6, .2, .15, 0, 1.35, .55), { ex: [0, 1, .4] }],
    ["Trục cao su", "Kéo giấy ra. Máy này không có mực hay ruy băng.", (g) => g.c("bk").cyl(.13, 1.6, -.8, 1.15, .62, "x"), { ex: [0, .4, .7] }],
    ["Hoá đơn", "In êm, nhanh, để lâu ngoài nắng sẽ phai.", (g) => { g.c("w").at(0, 1.4, .75, { x: -18 }, (q) => { q.box(1.4, 1.5, .03, 0, 0, 0); q.c("dk"); R(5, (i) => q.box(i % 2 ? .7 : 1, .06, .01, -.1, 1.2 - i * .22, .02)); }); }],
    ["Thân máy", "Hay gặp ở quầy thu ngân, in nhãn gửi hàng.", (g) => { g.c("dk").box(2, .4, 2.2, 0, 0, 0).box(.15, 1.2, 2.2, -.95, 0, 0).box(.15, 1.2, 2.2, .95, 0, 0); }]
  ] });
  D("impact", { t: "Máy in kim", cam: [-24, 26], parts: [
    ["Đầu kim", "Hàng kim nhỏ đập vào giấy. Nóng khi chạy, để nguội mới thay.", (g) => { g.c("dk").box(.6, .5, .5, -.3, 1, .35); g.c("g1"); R(5, (i) => g.box(.03, .03, .2, -.3, 1.05 + i * .09, .05)); }, { ex: [0, .2, 1.1] }],
    ["Ruy băng mực", "Dải vải thấm mực. Bản in mờ thì thay cái này.", (g) => { g.c("bk").box(3, .3, .04, 0, 1.1, -.02); g.c("red").box(.7, .4, .6, -1.6, 1.05, .2).box(.7, .4, .6, 1.6, 1.05, .2); }, { ex: [0, .9, .5] }],
    ["Giấy nhiều liên", "Lực đập hằn qua nhiều tờ: chỉ loại máy này in được giấy than.", (g) => ["w", "pink", "yel"].forEach((c, i) => g.c(c).at(0, .5, -.12 - i * .06, { x: 6 }, (q) => q.box(2.2, 2, .02, 0, 0, 0)))],
    ["Bánh răng kéo giấy (tractor feed)", "Móc vào hàng lỗ hai bên mép giấy.", (g) => { for (const x of [-1.05, 1.05]) { g.c("g2").cyl(.3, .12, x - .06, .8, -.3, "x"); g.c("bk"); R(8, (i) => { const a = i * Math.PI / 4; g.box(.08, .08, .08, x, .76 + Math.sin(a) * .33, -.3 + Math.cos(a) * .33); }); } }],
    ["Thân máy", "Rất ồn. Còn dùng ở kho hàng, ngân hàng, hoá đơn nhiều liên.", (g) => { g.c("pap").box(3.8, .45, 1.8, 0, 0, 0); g.c("g3").cyl(.15, 3.4, -1.7, .7, .5, "x"); }]
  ] });
  D("printhead", { t: "Đầu in kim phóng to", cam: [-34, 22], parts: [
    ["Hàng kim", "9 hoặc 24 kim, mỗi kim một chấm. Gãy một kim là mất một vạch ngang trong chữ.", (g) => { g.c("g1"); R(9, (i) => g.cyl(.05, .5, 0, .35 + i * .17, .6, "z")); }],
    ["Nam châm điện", "Bật từng kim ra rồi thu về, hàng nghìn lần mỗi giây.", (g) => { g.c("cop"); R(8, (i) => { const a = i * Math.PI / 4; g.cyl(.18, .6, Math.cos(a) * .65, 1 + Math.sin(a) * .65, -.5, "z"); }); }],
    ["Thân có cánh tản nhiệt", "Đập liên tục nên rất nóng.", (g) => { g.c("dk").cyl(1, .5, 0, 1, .1, "z"); R(4, (i) => g.c("g3").ring(1.1, .95, .05, 0, 1, -.45 + i * .15, "z")); }]
  ] });
  D("tractor", { t: "Giấy liên tục", cam: [-26, 34], parts: [
    ["Hàng lỗ hai mép", "Bánh răng của máy in kim móc vào đây để kéo.", (g) => { g.c("bk"); g.edges = false; for (const x of [-1.25, 1.25]) R(9, (i) => g.cyl(.06, .02, x, .42, -1.2 + i * .3)); g.edges = true; }],
    ["Tờ giấy có đường xé", "Các trang nối liền nhau, xé rời sau khi in.", (g) => { R(5, (i) => g.c(i % 2 ? "g1" : "w").box(2.8, .06, 2.8, 0, .06 + i * .07, 0)); g.c("mint"); g.edges = false; R(4, (i) => g.box(2.1, .01, .22, 0, .41, -.9 + i * .55)); g.edges = true; }]
  ] });
  D("tonercart", { t: "Hộp toner laser màu", cam: [-28, 26], parts: [["Đen (K)", "Dùng nhiều nhất nên hết nhanh nhất.", "bk"], ["Lục lam (C)", "Cyan, màu xanh ngả lam.", "cyan"], ["Cánh sen (M)", "Magenta, màu hồng tím.", "#d6458f"], ["Vàng (Y)", "Mỗi màu một khe riêng, lắp nhầm khe là không vào.", "yel"]].map(([n, d, c], i) => [n, d, (g) => { const x = -1.35 + i * .9; g.c(c).box(.6, .55, 2.6, x, .15, 0); g.c("g2").cyl(.24, 2.4, x, .2, -1.2, "z"); g.c("dk").box(.3, .3, .3, x, .3, 1.4); }]) });
  D("drum", { t: "Drum: trống quang dẫn", cam: [-24, 28], parts: [
    ["Mặt trống nhạy sáng", "Không chạm tay, không để ngoài ánh sáng mạnh.", (g) => g.c("green").cyl(.5, 3, -1.5, .6, 0, "x")],
    ["Vết xước", "Một vết ở đây là một vạch dọc trên mọi trang in.", (g) => g.c("red").ring(.51, .49, .05, .5, .6, 0, "x")],
    ["Bánh răng", "Quay đều với giấy.", (g) => { g.c("dk").cyl(.4, .25, 1.5, .6, 0, "x"); R(10, (i) => { const a = i * Math.PI / 5; g.box(.2, .12, .12, 1.62, .54 + Math.sin(a) * .42, Math.cos(a) * .42); }); }],
    ["Khung giữ", "Cầm vào hai đầu này khi thay.", (g) => { g.c("g3").box(.15, .9, 1.2, -1.65, .1, 0); g.box(3.4, .12, 1.3, 0, 0, 0); }]
  ] });
  const sheet = (g, x, fn) => { g.c("w").at(x, 0, 0, { x: -12 }, (q) => { q.box(1.05, 1.5, .04, 0, 0, 0); q.edges = false; q.c("g2"); R(6, (i) => q.box(i % 3 === 2 ? .5 : .8, .06, .01, i % 3 === 2 ? -.15 : 0, 1.25 - i * .2, .025)); fn(q); q.edges = true; }); };
  D("printdefects", { t: "Năm lỗi in laser", cam: [-10, 10], parts: [
    ["Vạch dọc", "Do drum bị trầy hoặc bẩn.", (g) => sheet(g, -2.6, (q) => q.c("bk").box(.05, 1.5, .01, .2, 0, .035).box(.03, 1.5, .01, -.25, 0, .035))],
    ["Chữ mờ", "Sắp hết toner.", (g) => { g.c("w").at(-1.3, 0, 0, { x: -12 }, (q) => { q.box(1.05, 1.5, .04, 0, 0, 0); q.edges = false; q.c("#eceae2"); R(6, (i) => q.box(.8, .06, .01, 0, 1.25 - i * .2, .025)); q.edges = true; }); }],
    ["Đốm li ti", "Bột mực vãi trong máy, hoặc drum bẩn.", (g) => sheet(g, 0, (q) => { q.c("bk"); R(22, (i) => q.box(.04, .04, .01, ((i * 37) % 90) / 100 - .45, ((i * 53) % 135) / 100 + .05, .035)); })],
    ["Bóng mờ lặp lại", "Drum chưa xoá sạch hình trước.", (g) => sheet(g, 1.3, (q) => { q.c("dk").box(.3, .3, .012, -.2, 1.05, .03); q.c("g1").box(.3, .3, .012, -.2, .6, .035).box(.3, .3, .012, -.2, .15, .035); })],
    ["Quệt là bong", "Fuser không đủ nóng nên bột chưa chảy.", (g) => { sheet(g, 2.6, (q) => q.c("g3").box(.7, .3, .01, .1, .6, .035)); g.c("skin").at(2.9, .75, .35, { z: 35 }, (q) => q.slab(.2, .2, .7, .09, 0, 0, 0)); }]
  ] });

  // ---------- laptop, phone ----------
  D("laptop", { t: "Bên trong laptop (lật úp)", cam: [-22, 46], parts: [
    ["", "", (g) => { g.c("g2").slab(5, .15, 3.4, .2, 0, 0, 0); g.c("board").box(4.4, .06, 1.6, 0, .15, -.7); }],
    ["Pin", "Khối lớn nhất. Tháo dây nối của nó TRƯỚC khi đụng vào linh kiện khác.", (g) => { R(3, (i) => g.c("bk").box(1.1, .2, 1.1, -1.2 + i * 1.2, .15, .95)); g.txt("Li-ion", .3, 0, .35, .95, "top", "w"); }, { ex: [0, .7, .9] }],
    ["RAM SO-DIMM", "Hai thanh ngắn nằm ngang. Một số máy hàn chết, không thay được.", (g) => R(2, (i) => { g.c("pcb").box(1.3, .06, .45, .1, .24 + i * .02, -1.05 + i * .5); g.c("bk").box(.3, .05, .3, -.2, .3, -1.05 + i * .5).box(.3, .05, .3, .4, .3, -1.05 + i * .5); }), { ex: [0, .9, 0] }],
    ["SSD M.2", "Thanh dài hẹp, giữ bằng một con vít.", (g) => { g.c("#2b2e36").box(1.1, .06, .32, 1.5, .24, -.35); g.c("bk").box(.35, .05, .24, 1.3, .3, -.35).box(.35, .05, .24, 1.75, .3, -.35); }, { ex: [.3, .9, 0] }],
    ["Card Wi-Fi", "Miếng nhỏ có hai sợi dây ăng-ten đen và xám cắm vào.", (g) => { g.c("green").box(.5, .06, .4, 1.8, .24, -1.1); g.c("g1").box(.3, .05, .22, 1.8, .3, -1.1); cable(g, "bk", .025, [1.7, .36, -1.1], [1.9, .4, -1.4], [2.4, .3, -1.6]); cable(g, "g1", .025, [1.9, .36, -1.1], [2.1, .4, -1.3], [2.45, .3, -1.4]); }, { ex: [.7, .9, -.3] }],
    ["Quạt và ống đồng", "Ống đồng chở nhiệt từ CPU ra quạt. Bụi ở đây là máy nóng.", (g) => { g.c("dk").cyl(.5, .2, -1.8, .15, -.9); g.c("g2").cyl(.42, .02, -1.8, .35, -.9); cable(g, "cop", .07, [-1.6, .36, -.7], [-1.1, .36, -.6], [-.9, .34, -1]); g.c("cop").box(.45, .08, .45, -.85, .28, -1.05); }, { ex: [-.4, .9, 0] }],
    ["Bàn di chuột (mặt dưới)", "Pin phồng sẽ đẩy bộ phận này nhô lên.", (g) => g.c("g1").box(1.3, .08, .3, 0, .15, 1.55)]
  ] });
  D("wificard", { t: "Card Wi-Fi laptop", cam: [-26, 40], parts: [
    ["Card M.2 nhỏ", "Thay được để lên chuẩn Wi-Fi mới. Có luôn Bluetooth.", (g) => { g.c("green").box(1.6, .08, 2, 0, .3, 0); g.c("g1").box(1.2, .14, 1, 0, .38, .1); g.txt("Wi-Fi", .34, 0, .52, .1, "top"); }, { ex: [0, .7, 0] }],
    ["Hai đầu MAIN / AUX", "Bấm dây ăng-ten xuống tới khi nghe tách. Quên cắm là sóng rất yếu.", (g) => { for (const x of [-.45, .45]) { g.c("gold").cyl(.11, .1, x, .38, -.8); } }, { ex: [0, .7, 0] }],
    ["Dây ăng-ten", "Chạy qua bản lề lên hai bên màn hình.", (g) => { cable(g, "bk", .05, [-.45, .5, -.8], [-.6, .8, -1.3], [-1.6, .3, -1.6]); cable(g, "g1", .05, [.45, .5, -.8], [.5, .9, -1.4], [-1.4, .4, -2]); }, { ex: [0, 1.1, 0] }],
    ["Khe trên bo mạch", "Khe M.2 loại A/E, khác khe của SSD.", (g) => { g.c("board").box(3, .1, 3.4, 0, 0, 0); g.c("bk").box(1.6, .3, .3, 0, .1, 1.15); }]
  ] });
  D("lcdlid", { t: "Nắp màn hình laptop", cam: [-20, 12], parts: [
    ["Tấm nền LCD / OLED", "Phần hiện hình. Vỡ kính thì thay cả tấm.", (g) => { g.c("bk").box(3.6, 2.2, .08, 0, .35, 0); g.c("scr").box(3.4, 2, .02, 0, .45, .05); }, { ex: [0, 0, .6] }],
    ["Webcam và micro", "Nằm giữa viền trên. Một số máy có nắp che.", (g) => { g.c("pcb").box(.9, .12, .06, 0, 2.62, .02); g.c("bk").cyl(.06, .05, 0, 2.68, .06, "z"); }, { ex: [0, .3, .6] }],
    ["Dây ăng-ten Wi-Fi", "Dán dọc hai bên màn hình để bắt sóng tốt nhất.", (g) => { cable(g, "bk", .035, [-1.2, .1, -.05], [-1.92, .4, -.05], [-1.92, 2.4, -.05], [-1.3, 2.7, -.05]); cable(g, "g1", .035, [1.2, .1, -.05], [1.92, .4, -.05], [1.92, 2.4, -.05], [1.3, 2.7, -.05]); }],
    ["Nắp lưng", "Giữ toàn bộ cụm.", (g) => g.c("g2").box(4.1, 2.8, .1, 0, .05, -.15), { ex: [0, 0, -.5] }],
    ["Hai bản lề", "Dây hình và dây ăng-ten luồn qua đây. Gập nhiều có thể đứt.", (g) => { for (const x of [-1.3, 1.3]) g.c("g3").cyl(.12, .6, x - .3, .02, -.05, "x"); }]
  ] });
  D("battery", { t: "Pin laptop Li-ion", cam: [-26, 32], parts: [
    ["Các cell pin", "Mỗi cell khoảng 3.7 V, ghép lại thành bộ.", (g) => R(6, (i) => { g.c("green").cyl(.24, 1.3, -1.35 + (i % 3) * 1.35 - .6, .3 + (i > 2 ? .5 : 0), 0, "x"); }), { ex: [0, .9, 0] }],
    ["Mạch bảo vệ", "Ngăn sạc quá mức, đo số lần sạc.", (g) => g.c("pcb").box(3, .06, .3, 0, .1, -.4)],
    ["Đầu nối", "Đời cũ tháo ngoài được, đời mới nằm bên trong máy.", (g) => { g.c("bk").box(.8, .2, .2, 0, .1, -.72); gold(g, 6, -.25, .1, .2, -.83, .05, .03, .08); }],
    ["Vỏ", "Phồng lên là dừng dùng ngay, không chọc, không vứt thùng rác.", (g) => g.c("dk").box(4.2, .1, 1.2, 0, 0, 0)]
  ] });
  D("swollen", { t: "Pin phồng", cam: [-28, 18], parts: [
    ["Cell phồng", "Khí tích bên trong, có thể cháy. Ngừng sạc, ngừng dùng ngay.", (g) => { g.c("g2").ball(1.2, 0, .75, .4, .38); g.txt("!", .6, 0, .85, 1.5, "front", "red"); }],
    ["Bàn di chuột bị đẩy lên", "Dấu hiệu dễ thấy nhất từ bên ngoài.", (g) => g.c("g1").at(0, 1.32, .5, { x: 6 }, (q) => q.box(1.2, .08, .8, 0, 0, 0))],
    ["Thân máy", "Đưa pin tới nơi thu gom rác điện tử.", (g) => { g.c("dk").slab(4, .3, 2.8, .2, 0, 0, 0); }]
  ] });
  D("fingerprint", { t: "Đầu đọc vân tay", cam: [-26, 40], parts: [
    ["Mặt cảm biến", "Quét đường vân. Tay ướt hoặc bẩn là không nhận.", (g) => { g.c("dk").slab(1.4, .16, 1.4, .3, 0, .2, .4); g.c("sky"); R(4, (i) => g.ring(.14 + i * .13, .1 + i * .13, .015, 0, .36, .4)); }],
    ["Bo mạch nhỏ", "Thay được riêng khi hỏng.", (g) => { g.c("pcb").box(2, .08, 1.7, 0, .1, .4); }],
    ["Cáp dẹt (ribbon)", "Nối về bo mạch chủ. Mỏng, nhấc lẫy trước khi rút.", (g) => { g.c("org").at(0, .12, -.4, (q) => q.box(.6, .03, 1.6, 0, 0, -.8)); }]
  ] });
  D("dock", { t: "Docking station", cam: [-28, 22], parts: [
    ["Laptop", "Cắm một sợi là có đủ màn hình, mạng, bàn phím.", (g) => { g.c("g2").box(2.6, .12, 1.8, -.2, .5, .1); g.at(-.2, .62, -.8, { x: -14 }, (q) => { q.c("dk").box(2.6, 1.7, .1, 0, 0, 0); q.c("scr").box(2.4, 1.5, .02, 0, .1, .06); }); }],
    ["Đế dock", "Thường có thêm khe mở rộng và sạc. Port replicator thì chỉ thêm cổng.", (g) => g.c("dk").slab(3, .45, 2.2, .15, -.2, 0, 0)],
    ["Dãy cổng phía sau", "Mạng, HDMI, DisplayPort, USB, âm thanh.", (g) => { ["yel", "bk", "blue", "bk", "green"].forEach((c, i) => g.c(c).box(.3, .2, .05, -1.2 + i * .5, .13, -1.12)); }],
    ["Màn hình ngoài", "Hiện hình qua dock.", (g) => { g.c("g3").box(.8, .06, .6, 2.6, 0, -.4).box(.12, .7, .12, 2.6, .05, -.5); g.c("dk").box(1.9, 1.2, .1, 2.6, .7, -.4); g.c("sky").box(1.75, 1.05, .02, 2.6, .78, -.34); }]
  ] });
  D("trackpoint", { t: "Track point", cam: [-20, 44], parts: [
    ["Núm đỏ", "Đẩy nhẹ theo hướng nào chuột đi hướng đó, không cần nhấc tay khỏi phím.", (g) => { g.c("red").cyl(.13, .22, 0, .3, 0); g.ball(.14, 0, .52, 0, .5); }],
    ["Phím G, H, B quanh núm", "Núm nằm giữa ba phím này.", (g) => [["G", -.35, -.3], ["H", .35, -.3], ["B", 0, .42]].forEach(([t, x, z]) => { g.c("dk").slab(.6, .22, .6, .1, x, .12, z); g.txt(t, .32, x, .34, z - .1, "top", "w"); })],
    ["Các phím khác", "Bàn phím laptop nối bằng cáp dẹt.", (g) => { [[-1.05, -.3], [1.05, -.3], [-.7, .42], [.7, .42], [-1.4, .42], [1.4, .42]].forEach(([x, z]) => g.c("g3").slab(.6, .2, .6, .1, x, .12, z)); g.c("bk").box(3.6, .12, 2, 0, 0, 0); }]
  ] });
  D("tablet", { t: "Bảng vẽ và bút stylus", cam: [-26, 38], parts: [
    ["Bút stylus", "Loại chủ động có pin và đo lực nhấn, loại thụ động chỉ như ngón tay.", (g) => g.at(.6, .22, .3, { z: -48, y: 35 }, (q) => { q.c("w").cyl(.07, 1.8, 0, .2, 0); q.c("bk").cone(.01, .07, .2, 0, 0, 0); })],
    ["Vùng vẽ (digitizer)", "Đọc vị trí và lực của bút.", (g) => g.c("dk").box(2.6, .03, 1.7, .15, .15, 0)],
    ["Khung và nút tắt", "Nối máy bằng USB hoặc Bluetooth.", (g) => { g.c("g1").slab(3.4, .15, 2.2, .15, 0, 0, 0); R(4, (i) => g.c("g3").box(.2, .04, .3, -1.5, .15, -.6 + i * .4)); }]
  ] });
  D("sim", { t: "SIM nhiều cỡ", cam: [-20, 48], parts: [
    ["Nano-SIM", "Nhỏ nhất, điện thoại ngày nay dùng cỡ này.", (g) => { g.c("w").box(.9, .08, .7, 0, .02, 0); g.c("gold").box(.6, .02, .5, 0, .1, 0); g.line([-.1, .125, -.25], [-.1, .125, .25]).line([.1, .125, -.25], [.1, .125, .25]); }, { ex: [0, .9, 0] }],
    ["Khung micro-SIM", "Cỡ giữa, điện thoại đời 2012.", (g) => { for (const [w, d, x, z] of [[1.4, .15, 0, .48], [1.4, .15, 0, -.48], [.2, .8, -.58, 0], [.2, .8, .58, 0]]) g.c("sky").box(w, .07, d, x, .02, z); }, { ex: [0, .45, 0] }],
    ["Khung SIM thường", "Cỡ cũ. eSIM thì không có thẻ, nạp bằng mã QR.", (g) => { for (const [w, d, x, z] of [[2.6, .4, 0, .78], [2.6, .4, 0, -.78], [.6, 1.2, -1, 0], [.6, 1.2, 1, 0]]) g.c("blue").box(w, .06, d, x, .02, z); }]
  ] });
  const phone = (g, scr = "scr") => { g.c("bk").slab(1.7, .16, 3.2, .25, 0, 0, 0); g.c(scr).slab(1.52, .02, 2.98, .18, 0, .16, 0); };
  D("phone", { t: "Điện thoại", cam: [-28, 50], parts: [
    ["Màn hình cảm ứng", "Lớp digitizer nhận ngón tay nằm trên tấm nền hiện hình.", (g) => { phone(g); ["blue", "green", "org", "pur", "yel", "red", "cyan", "pink", "g2"].forEach((c, i) => g.c(c).slab(.34, .03, .34, .09, -.45 + (i % 3) * .45, .18, -.9 + Math.floor(i / 3) * .5)); }],
    ["Camera trước", "Dùng cho mở khoá khuôn mặt, gọi video.", (g) => g.c("dk").cyl(.07, .02, 0, .18, -1.35)],
    ["Cổng sạc", "Dính bụi vải là sạc chập chờn. Vệ sinh nhẹ bằng tăm khi đã tắt máy.", (g) => g.c("g1").box(.4, .08, .05, 0, .04, 1.6)],
    ["Nút cạnh", "Nguồn, âm lượng. Giữ tổ hợp phím để khởi động lại khi treo.", (g) => g.c("g2").box(.05, .08, .4, .87, .04, -.5).box(.05, .08, .5, -.87, .04, -.5)]
  ] });
  D("cracked", { t: "Vỡ kính màn hình", cam: [-28, 52], parts: [
    ["Vết nứt", "Còn hiện hình thì sao lưu ngay, vết nứt sẽ lan.", (g) => { phone(g); g.c("bk"); const c = [.3, .19, -.4]; [[-.7, -1.4], [.7, -1.2], [.72, .3], [-.5, .9], [-.72, -.2], [.4, 1.3], [.1, -1.45]].forEach(([x, z]) => g.tube([c, [x * .5 + .1, .19, (z + c[2]) / 2 + .12], [x, .19, z]], .014, 4)); g.ring(.3, .28, .01, .3, .185, -.4).ring(.55, .535, .01, .3, .185, -.4); }]
  ] });
  D("lci", { t: "Miếng báo dính nước (LCI)", cam: [-26, 44], parts: [
    ["Chưa dính nước", "Còn màu trắng.", (g) => { g.c("dk").slab(1.4, .15, 2, .2, -1.1, 0, 0); g.c("w").cyl(.28, .04, -1.1, .15, 0); }],
    ["Đã dính nước", "Đổi sang đỏ hoặc hồng: hãng từ chối bảo hành.", (g) => { g.c("dk").slab(1.4, .15, 2, .2, 1.1, 0, 0); g.c("red").cyl(.28, .04, 1.1, .15, 0); }],
    ["Giọt nước", "Tắt máy ngay, không sạc, tháo pin nếu được.", (g) => { g.c("sky").ball(.2, 1.6, .75, .3); g.cone(.17, .01, .3, 1.6, .84, .3); }]
  ] });

  // ---------- displays ----------
  D("lcd", { t: "Các lớp của màn hình LCD", open: true, cam: [-52, 16], parts: [
    ["Đèn nền", "LCD không tự sáng, phải có lớp này chiếu từ phía sau. OLED thì không cần.", "yel", "Hỏng thì hình rất mờ, soi đèn pin mới thấy."], ["Kính phân cực 1", "Chỉ cho ánh sáng rung theo một hướng đi qua.", "g2"],
    ["Tinh thể lỏng", "Xoay để chặn hoặc cho ánh sáng qua. TN, IPS, VA là ba cách xoay khác nhau.", "sky"], ["Bộ lọc màu R G B", "Tô đỏ, lục, lam cho từng điểm nhỏ.", "rgb"],
    ["Kính phân cực 2", "Lớp thứ hai, kết hợp với lớp đầu để tạo sáng tối.", "g2"], ["Kính và digitizer", "Lớp ngoài cùng, nhận cảm ứng nếu là màn hình chạm.", "w"]
  ].map(([n, d, c, x], i) => [n, d + (x ? " " + x : ""), (g) => { const z = -.5 + i * .2; if (c === "rgb") { R(12, (k) => g.c(["red", "green", "blue"][k % 3]).box(.25, 1.9, .08, -1.375 + k * .25, 0, z)); } else g.c(c).box(3, 1.9, .08, 0, 0, z); if (!i) { g.c("w"); R(5, (k) => g.box(2.7, .12, .02, 0, .2 + k * .35, z + .05)); } if (i === 2) { g.c("blue"); R(7, (k) => R(4, (m) => g.at(-1.2 + k * .4, .25 + m * .45, z + .05, { z: k * 25 }, (q) => q.box(.22, .06, .03, 0, 0, 0)))); } }, { ex: [0, 0, (i - 2.5) * .62] }]) });
  const mon = (g, c = "scr", w = 3.2, h = 1.9) => { g.c("g3").box(1.1, .08, .8, 0, 0, 0).box(.2, .7, .15, 0, .05, -.1); g.c("bk").box(w + .2, h + .2, .16, 0, .6, 0); g.c(c).box(w, h, .02, 0, .7, .09); };
  D("monitor", { t: "Màn hình", cam: [-26, 14], parts: [["Tấm nền", "Phần hiện hình.", (g) => { mon(g); g.c("blue").box(1.2, .8, .02, -.7, 1.4, .11).c("green").box(.9, .5, .02, .8, 1.6, .11).c("org").box(.9, .5, .02, .8, .95, .11); }], ["Cổng tín hiệu (sau)", "HDMI, DisplayPort. Nhớ chọn đúng input trong menu.", (g) => g.c("g2").box(1, .25, .06, 0, .8, -.1)]] });
  D("bsod", { t: "BSOD: màn hình xanh", cam: [-18, 10], parts: [["Dòng stop code", "Chép lại dòng này để tra cứu nguyên nhân.", (g) => { g.c("yel").box(1.7, .22, .01, -.5, .85, .11); g.txt("CRITICAL_PROCESS_DIED", .15, -.5, .96, .12); }], ["Màn hình xanh", "Windows gặp lỗi nặng nên tự dừng để tránh hỏng dữ liệu.", (g) => { mon(g, "#2a6fc9"); g.txt(":(", .6, -1.1, 2.15, .1, "front", "w"); g.c("w").box(2.2, .06, .01, -.3, 1.6, .105).box(1.7, .06, .01, -.55, 1.45, .105); }]] });
  D("kpanic", { t: "Kernel panic trên Mac", cam: [-18, 10], parts: [["Thông báo khởi động lại", "Bản macOS mới chỉ tự khởi động lại rồi báo lỗi. Tương đương màn hình xanh của Windows.", (g) => { g.c("dk").slab(2, .03, 1.2, .1, 0, 1.65, .1, "z"); g.txt("You need to restart", .18, 0, 1.95, .13, "front", "w"); g.txt("Cần khởi động lại", .18, 0, 1.68, .13, "front", "w"); g.txt("⏻", .3, 0, 1.33, .13, "front", "w"); }], ["Màn hình bị mờ đi", "Máy đứng yên, không bấm được gì.", (g) => mon(g, "g3")]] });
  D("burnin", { t: "Burn-in: chữ cũ in hằn", cam: [-18, 10], parts: [["Hình cũ còn hằn", "Đứng yên quá lâu nên không mất đi. Hay gặp ở OLED và bảng thông báo.", (g) => { g.txt("GATE 12", .5, .3, 1.25, .115, "front", "#b9c7d3"); g.txt("GATE 7", .5, -.2, 2.05, .115, "front", "#c0cdd8"); }], ["Nội dung mới", "Phòng tránh: screensaver, tự tắt màn hình, giảm độ sáng.", (g) => { mon(g); g.c("blue").box(1.2, .25, .01, -.8, 1.55, .105).c("green").box(.8, .25, .01, .6, .85, .105); }]] });
  D("projlamp", { t: "Bóng đèn máy chiếu", cam: [-28, 24], parts: [
    ["Bóng đèn", "Không chạm tay: dầu trên da làm bóng nóng không đều rồi nổ.", (g) => { g.c("yel").ball(.35, 0, .95, .1); g.c("g1").cone(.35, 1, .9, 0, .95, -.7, "z"); }],
    ["Khung và tay cầm", "Thay cả khung. Vừa tắt máy thì rất nóng, chờ 30 phút.", (g) => { g.c("dk").box(2.3, .15, 1.6, 0, 0, 0).box(.12, 1.9, 1.6, -1.1, 0, 0).box(.12, 1.9, 1.6, 1.1, 0, 0); g.c("g3").tube([[-.5, 1.95, .5], [-.4, 2.4, .5], [.4, 2.4, .5], [.5, 1.95, .5]], .07); }],
    ["Đầu cấp điện", "Có bộ đếm giờ: hình tối dần là sắp phải thay.", (g) => g.c("w").box(.6, .3, .3, 0, .15, -.9)]
  ] });
  D("projector", { t: "Máy chiếu", cam: [-34, 18], parts: [["Ống kính", "Xoay để lấy nét. Hình nhoè thì chỉnh ở đây trước.", (g) => { g.c("dk").cyl(.5, .4, .7, .65, .8, "z"); g.c("sky").cyl(.38, .05, .7, .65, 1.2, "z"); }], ["Khe thoát nhiệt", "Bụi bít lại là máy tự tắt giữa chừng.", (g) => { g.c("bk"); R(6, (i) => g.box(.04, .5, .1, -1.52, .35, -.6 + i * .24)); }], ["Thân máy", "Chờ quạt chạy hết rồi mới rút điện.", (g) => g.c("pap").slab(3, 1, 1.7, .2, 0, .15, 0)]] });
})();
