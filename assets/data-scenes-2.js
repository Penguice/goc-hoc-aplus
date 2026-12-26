// Scenes for the Core 2 lessons (format: see scene.js).
window.SCENES = Object.assign(window.SCENES || {}, {
  install: {
    title: "Cài sạch Windows: chuyện gì xảy ra trong ổ đĩa?",
    nodes: {
      ext: ["nas", 0, .6, "Ổ ngoài", "trống", "Nơi chép dữ liệu ra trước khi xoá."],
      pc: ["pc", 2, 2.6, "Máy cũ", "Windows 10", "Máy cần cài lại."],
      usb: ["usb", 4, .6, "USB cài đặt", "Windows 11", "Tạo bằng Media Creation Tool, trên một máy khác."],
      efi: ["block", 0, 6, "Phân vùng EFI", "", "Chứa bootloader, UEFI đọc phân vùng này đầu tiên.", { glyph: "EFI", c: "yellow" }],
      win: ["block", 2, 6, "Phân vùng C:", "ảnh, tài liệu", "Windows, ứng dụng và dữ liệu.", { glyph: "C:", c: "blue" }],
      rec: ["block", 4, 6, "Phân vùng Recovery", "", "Chứa công cụ sửa chữa (WinRE).", { glyph: "WinRE", c: "green" }]
    },
    links: ["ext-pc", "usb-pc", "pc-efi", "pc-win", "pc-rec"],
    start: { efi: "gone", rec: "gone" },
    steps: [
      { t: "Việc đầu tiên", q: ["You will do a clean install. Which device do you use FIRST?", "Bạn sắp cài sạch. Dùng thiết bị nào TRƯỚC?"], a: "ext", m: [["win>pc>ext", "ảnh, tài liệu", "ok"]], e: { ext: "ok|đã có bản sao" }, h: "<strong>Sao lưu trước</strong>. Clean install xoá sạch ổ, không có nút hoàn tác." },
      { t: "Khởi động từ USB", f: "usb pc", s: { ext: "-", usb: "on" }, m: [["usb>pc", "trình cài đặt"]], e: { pc: "|đang chạy từ USB" }, h: "Bật máy, mở <strong>boot menu</strong> và chọn USB. Lúc này Windows cũ không chạy, nên có thể xoá ổ." },
      { t: "Xoá ổ cũ", f: "pc win", s: { usb: "-" }, m: [["pc>win", "xoá", "bad"]], e: { win: "bad|đã trống" }, h: "Xoá hết phân vùng cũ. Nếu trình cài <strong>không thấy ổ nào</strong>, bấm <em>Load driver</em> để nạp driver của hãng." },
      { t: "Chia lại theo GPT", f: "pc efi win rec", s: { efi: "on|bootloader", rec: "on|công cụ sửa", win: "on|trống" }, h: "Máy dùng <strong>UEFI</strong> thì ổ chia theo <strong>GPT</strong>. Trình cài tự tạo phân vùng nhỏ cho khởi động và sửa chữa, phần còn lại là C:." },
      { t: "Chép Windows vào", s: { efi: "-", rec: "-", win: "-|trống" }, m: [["usb>pc>efi", "bootloader"], ["+usb>pc>win", "Windows 11"], ["+usb>pc>rec", "WinRE"]], e: { win: "ok|Windows 11", pc: "|Windows 11" }, h: "Máy khởi động lại vài lần. Nhớ <strong>rút USB</strong>, nếu không máy lại chạy trình cài từ đầu." },
      { t: "Driver, cập nhật, trả dữ liệu", f: "ext pc win", m: [["ext>pc>win", "ảnh, tài liệu", "ok"]], e: { win: "ok|đủ dữ liệu" }, h: "Cài driver, chạy Windows Update, cài lại ứng dụng, chép dữ liệu về. Còn <strong>in-place upgrade</strong> thì giữ nguyên file và ứng dụng, nhưng vẫn phải sao lưu trước." }
    ]
  },

  wintools: {
    title: "Sáu cuộc gọi, sáu công cụ Windows",
    hint: "Khách tả triệu chứng, bạn bấm vào công cụ sẽ mở.",
    nodes: {
      tm: ["block", 0, 0, "Task Manager", "Ctrl+Shift+Esc", "Xem và tắt ứng dụng đang chạy.", { glyph: "CPU", c: "blue" }],
      ev: ["block", 2.3, 0, "Event Viewer", "eventvwr.msc", "Nhật ký lỗi, có ngày giờ.", { glyph: "LOG", c: "yellow" }],
      dm: ["block", 4.6, 0, "Device Manager", "devmgmt.msc", "Driver của phần cứng.", { glyph: "⚙", c: "green" }],
      dk: ["disk", 0, 3.8, "Disk Management", "diskmgmt.msc", "Tạo, xoá, format phân vùng."],
      sv: ["block", 2.3, 3.8, "Services", "services.msc", "Bật, tắt dịch vụ chạy nền.", { glyph: "▶■", c: "red" }],
      ts: ["block", 4.6, 3.8, "Task Scheduler", "taskschd.msc", "Chạy chương trình theo lịch.", { glyph: "2:00", c: "sand" }]
    },
    hud: [["n", "Đã giải quyết", "0/6"]],
    steps: [
      { t: "Ứng dụng bị treo", q: ["Excel is frozen and will not close.", "Excel bị treo, bấm X không tắt."], a: "tm", e: { tm: "ok" }, d: { n: "1/6" }, h: "<strong>Task Manager</strong>: chọn Excel → <strong>End task</strong>." },
      { t: "Máy tự khởi động lại đêm qua", s: { tm: "-" }, q: ["The PC restarted by itself at 2 a.m. Nobody knows why.", "2 giờ sáng máy tự khởi động lại, không ai biết vì sao."], a: "ev", e: { ev: "ok" }, d: { n: "2/6" }, h: "<strong>Event Viewer</strong> → System: tìm lỗi quanh 2 giờ. Task Manager chỉ cho thấy <em>hiện tại</em>, không cho thấy đêm qua." },
      { t: "Mất tiếng, có dấu chấm than", s: { ev: "-" }, q: ["There is no sound, and the sound card has a yellow warning icon.", "Không có tiếng, card âm thanh có dấu chấm than vàng."], a: "dm", e: { dm: "ok" }, d: { n: "3/6" }, h: "<strong>Device Manager</strong>: cập nhật driver, hoặc <strong>Roll Back Driver</strong> nếu lỗi bắt đầu sau khi cập nhật." },
      { t: "Lắp ổ mới mà không thấy", s: { dm: "-" }, q: ["A brand-new second drive does not appear in File Explorer.", "Vừa lắp ổ thứ hai mới tinh nhưng File Explorer không thấy."], a: "dk", e: { dk: "ok" }, d: { n: "4/6" }, h: "<strong>Disk Management</strong>: ổ mới phải được khởi tạo (GPT), tạo phân vùng, format, gán ký tự ổ." },
      { t: "Lệnh in kẹt cả phòng", s: { dk: "-" }, q: ["Print jobs are stuck, and you want to restart the Print Spooler.", "Lệnh in bị kẹt, bạn muốn khởi động lại Print Spooler."], a: "sv", e: { sv: "ok" }, d: { n: "5/6" }, h: "<strong>Services</strong>: chuột phải Print Spooler → Restart. Muốn nó tự chạy khi bật máy thì đặt Startup type là Automatic." },
      { t: "Dọn file tạm mỗi đêm", s: { sv: "-" }, q: ["A cleanup script must run every night at 2 a.m.", "Cần chạy script dọn dẹp lúc 2 giờ sáng mỗi đêm."], a: "ts", e: { ts: "ok" }, d: { n: "6/6" }, h: "<strong>Task Scheduler</strong>: tạo task, trigger hằng ngày lúc 2:00, action là script của bạn." }
    ]
  },

  domain: {
    title: "Workgroup và domain: tài khoản nằm ở đâu?",
    nodes: {
      dc: ["server", 3, 0, "Domain controller", "Active Directory", "Giữ mọi tài khoản và chính sách của công ty."],
      a: ["pc", 0, 3, "Máy A", "tài khoản: alex", "Máy của nhân viên Alex."],
      b: ["pc", 3, 4.2, "Máy B", "tài khoản: ben", "Máy của nhân viên Ben."],
      fs: ["nas", 6, 3, "File server", "\\\\fs01\\ketoan", "Chứa thư mục dùng chung của phòng kế toán."]
    },
    links: ["a-b", "a-dc", "b-dc", "fs-dc", "b-fs"],
    start: { dc: "gone", fs: "gone" },
    hud: [["w", "Tài khoản lưu ở", "từng máy"]],
    steps: [
      { t: "Workgroup: mỗi máy một sổ", f: "a b", h: "Mỗi máy tự giữ danh sách tài khoản riêng. Hợp với nhà ở hoặc văn phòng vài máy." },
      { t: "Alex sang ngồi máy B", f: "a b", m: [["a>b", "alex / mật khẩu", "drop"]], e: { b: "bad|không có “alex”" }, h: "Máy B không biết Alex là ai. Muốn dùng được phải <strong>tạo lại tài khoản</strong> trên máy B. Có 50 máy thì làm 50 lần." },
      { t: "Domain: một sổ chung", s: { dc: "on", fs: "-", b: "-|đã vào domain", a: "|đã vào domain", "a-b": "gone" }, e: { dc: "ok" }, d: { w: "domain controller" }, h: "Mọi tài khoản chuyển về <strong>Active Directory</strong> trên domain controller. Windows Home không vào domain được, phải từ bản Pro." },
      { t: "Alex đăng nhập máy B", f: "b dc", m: [["b>dc", "alex / mật khẩu"], ["dc>b", "đúng, cho vào", "ok"]], e: { b: "ok|xin chào Alex" }, h: "Máy B hỏi domain controller thay vì tự kiểm tra. <strong>Một tài khoản dùng được ở mọi máy</strong>." },
      { t: "Group Policy: đẩy cài đặt", s: { b: "-|đã vào domain" }, m: [["dc>a", "khoá sau 5 phút"], ["+dc>b", "khoá sau 5 phút"], ["+dc>fs", "khoá sau 5 phút"]], e: { a: "ok", b: "ok", fs: "ok" }, h: "Đặt chính sách một lần, mọi máy nhận. Muốn áp dụng ngay thì gõ <code>gpupdate /force</code> trên máy đó." },
      { t: "Ổ Z: nằm ở đâu?", s: { a: "-", b: "-", fs: "-" }, q: ["Alex opens drive Z:, a mapped drive. Where are the files really stored?", "Alex mở ổ Z:, một ổ đã map. File thật sự nằm ở đâu?"], a: "fs", m: [["b>fs", "Z:"], ["fs>b", "bangluong.xlsx", "ok"]], e: { fs: "ok" }, h: "Trên <strong>file server</strong>. Ổ map chỉ là lối tắt tới đường dẫn mạng <code>\\\\fs01\\ketoan</code>." }
    ]
  },

  linuxperm: {
    title: "Ai được làm gì với một file Linux?",
    nodes: {
      al: ["person", 0, 0, "alice", "chủ file (user)", "Người sở hữu file: xem nhóm quyền thứ nhất.", { c: "green" }],
      bo: ["person", 0, 3.4, "bob", "cùng nhóm (group)", "Thuộc nhóm của file: xem nhóm quyền thứ hai.", { c: "blue" }],
      ev: ["person", 0, 6.8, "eve", "người khác (others)", "Không phải chủ, không cùng nhóm: xem nhóm quyền thứ ba.", { c: "yellow" }],
      f: ["doc", 3, 3.4, "backup.sh", "rwx r-x r--", "File kịch bản. Quyền chia ba nhóm: chủ, nhóm, người khác."],
      rt: ["person", 5.4, 3.4, "root", "dùng qua sudo", "Quản trị viên cao nhất, không bị quyền file chặn.", { c: "red" }]
    },
    links: ["al-f", "bo-f", "ev-f", "rt-f"],
    hud: [["p", "Quyền", "rwx r-x r--"], ["n", "Dạng số", "754"]],
    steps: [
      { t: "Ba người, ba nhóm quyền", h: "<code>rwx r-x r--</code> đọc theo từng <strong>nhóm ba chữ</strong>: chủ, nhóm, người khác. <strong>r</strong> đọc, <strong>w</strong> ghi, <strong>x</strong> chạy, dấu gạch là không có quyền." },
      { t: "alice: rwx", f: "al f", s: { f: "|[rwx] r-x r--" }, m: [["al>f", "đọc", "ok"], ["al>f", "ghi", "ok"], ["al>f", "chạy", "ok"]], e: { al: "ok" }, h: "Chủ file có đủ ba quyền." },
      { t: "bob: r-x", f: "bo f", s: { al: "-", f: "|rwx [r-x] r--" }, m: [["bo>f", "đọc", "ok"], ["bo>f", "chạy", "ok"], ["bo>f", "ghi", "drop"]], e: { bo: "bad|không ghi được" }, h: "Vị trí của <strong>w</strong> là dấu gạch, nên bob chạy được mà không sửa được." },
      { t: "eve: r--", f: "ev f", s: { bo: "-|cùng nhóm (group)", f: "|rwx r-x [r--]" }, m: [["ev>f", "đọc", "ok"], ["ev>f", "chạy", "drop"]], e: { ev: "bad|Permission denied" }, h: "eve chỉ đọc. Thấy <em>Permission denied</em> khi chạy script thì nghĩ tới <strong>thiếu x</strong>." },
      { t: "Đổi chữ thành số", f: "f al bo ev", s: { ev: "-|người khác (others)", f: "|rwx r-x r--" }, e: { al: "|4+2+1 = 7", bo: "|4+0+1 = 5", ev: "|4+0+0 = 4", f: "|754" }, h: "<strong>r = 4, w = 2, x = 1</strong>. Cộng từng nhóm: 7, 5, 4. Vậy <code>chmod 754 backup.sh</code> cho đúng bộ quyền này." },
      { t: "Đổi thành 750", s: { al: "|chủ file (user)", bo: "|cùng nhóm (group)", ev: "|người khác (others)", f: "on|750" }, q: ["Someone runs chmod 750 backup.sh. Who can no longer read the file?", "Có người chạy chmod 750 backup.sh. Ai không đọc được file nữa?"], a: "ev", m: [["ev>f", "đọc", "drop"]], e: { ev: "bad|0 = không có gì", f: "|rwx r-x ---" }, d: { p: "rwx r-x ---", n: "750" }, h: "Số thứ ba là <strong>0</strong>: người khác mất hết quyền. bob vẫn là 5 nên không đổi." },
      { t: "root đi qua mọi cửa", f: "rt f", s: { ev: "-|người khác (others)", f: "-|rwx r-x ---" }, m: [["rt>f", "sudo nano", "ok"]], e: { rt: "ok" }, h: "<code>sudo</code> chạy <strong>một lệnh</strong> với quyền root. Nhớ thêm: <code>chmod</code> đổi quyền, <code>chown</code> đổi chủ." }
    ]
  },

  mfa: {
    title: "Kẻ trộm có mật khẩu mà vẫn đứng ngoài",
    nodes: {
      me: ["person", 0, .6, "Bạn", "kế toán", "Biết mật khẩu và giữ điện thoại."],
      ph: ["phone", 2.2, 0, "App xác thực", "mã đổi mỗi 30 giây", "TOTP: mã sinh theo thời gian, ngay trên điện thoại."],
      th: ["thief", 0, 5, "Kẻ trộm", "có mật khẩu của bạn", "Mua mật khẩu bị lộ trên mạng."],
      lg: ["lock", 3, 3.3, "Trang đăng nhập", "", "Kiểm tra từng yếu tố trước khi mở."],
      pay: ["doc", 6, 1, "File kế toán", "quyền: kế toán", "Bạn cần file này để làm việc."],
      adm: ["server", 6, 5, "Máy chủ công ty", "quyền: admin", "Công việc của bạn không cần tới."]
    },
    links: ["me-ph", "me-lg", "th-lg", "lg-pay", "lg-adm"],
    hud: [["k", "Biết (mật khẩu)", "—"], ["h", "Có (điện thoại)", "—"]],
    steps: [
      { t: "Mật khẩu đã lộ", f: "me lg th", s: { th: "bad" }, h: "Bạn dùng chung mật khẩu với một trang web khác, và trang đó bị lộ dữ liệu. Kẻ trộm giờ có <strong>đúng mật khẩu</strong> của bạn." },
      { t: "Kẻ trộm thử vào", f: "th lg", m: [["th>lg", "mật khẩu đúng"], ["lg>th", "mã 6 số?"], ["th>lg", "đoán bừa", "drop"]], e: { lg: "ok|đã chặn" }, d: { k: "✓", h: "✕" }, h: "Yếu tố thứ nhất qua, yếu tố thứ hai thì không. <strong>MFA</strong> yêu cầu hai loại khác nhau, nên mất một vẫn an toàn." },
      { t: "Bạn đăng nhập", f: "me ph lg", s: { lg: "-|", th: "-" }, m: [["me>lg", "mật khẩu"], ["ph>me", "mã 417 902"], ["me>lg", "417 902", "ok"]], e: { lg: "ok|mở" }, d: { k: "✓", h: "✓" }, h: "Mật khẩu là thứ bạn <strong>biết</strong>, điện thoại là thứ bạn <strong>có</strong>. Vân tay là thứ thuộc về cơ thể bạn." },
      { t: "Vào rồi vẫn chưa hết", f: "lg pay adm", m: [["lg>pay", "mở file", "ok"], ["lg>adm", "mở máy chủ", "drop"]], e: { pay: "ok", adm: "bad|từ chối" }, h: "Đăng nhập cho biết <em>bạn là ai</em>, còn <strong>quyền</strong> cho biết bạn được làm gì. <strong>Least privilege</strong>: chỉ cấp đúng phần cần cho công việc." },
      { t: "Đâu là “something you have”?", s: { pay: "-", adm: "-|quyền: admin", lg: "-|" }, q: ["Click the 'something you have' factor.", "Bấm vào yếu tố “thứ bạn có”."], a: "ph", e: { ph: "ok" }, h: "<strong>Điện thoại</strong> với app xác thực. Hỏi thêm một mật khẩu nữa thì vẫn chỉ là một loại (thứ bạn biết), không phải MFA." },
      { t: "Kẻ trộm bấm xin duyệt liên tục", f: "th lg me ph", s: { ph: "-", th: "bad" }, m: [["th>lg", "mật khẩu đúng"], ["lg>me", "Có phải bạn?"], ["me>lg", "Từ chối", "ok"]], e: { lg: "ok|đã chặn" }, h: "Nhận yêu cầu duyệt mà mình <strong>không đăng nhập</strong>: bấm từ chối, đổi mật khẩu ngay, báo IT. Đừng bấm cho xong." }
    ]
  },

  ransom: {
    title: "Một cú bấm nhầm, cả công ty mất file",
    nodes: {
      th: ["thief", 0, 0, "Kẻ tấn công", "", "Gửi hàng nghìn email giống nhau, chỉ cần một người bấm."],
      ml: ["doc", 2, 0, "Email “Hoá đơn”", "gấp, trả trong hôm nay", "Phishing: giả danh người quen, tạo cảm giác gấp."],
      pc: ["pc", 2, 4, "Máy của Anna", "", "Máy đầu tiên bị nhiễm."],
      fs: ["nas", 4, 1.8, "Thư mục chung", "", "Anna có quyền ghi, nên malware trên máy Anna cũng ghi được."],
      p2: ["pc", 4, 5.8, "Máy của John", "", "Cùng mạng với máy của Anna."],
      bk: ["disk", 6, 3.6, "Backup offline", "đã rút dây", "Không nối mạng, nên malware không chạm tới."]
    },
    links: ["th-ml", "ml-pc", "pc-fs", "pc-p2", "fs-bk"],
    start: { "fs-bk": "gone" },
    hud: [["n", "Nơi bị mã hoá", "0"]],
    steps: [
      { t: "Mồi câu", f: "th ml pc", s: { ml: "on" }, m: [["th>ml>pc", "Hoá đơn.zip"]], h: "Email thúc giục, tên người gửi quen nhưng địa chỉ lạ, file đính kèm nén. Đây là <strong>phishing</strong>." },
      { t: "Anna mở file", f: "ml pc", s: { ml: "bad" }, m: [["ml>pc", "chạy ngầm", "bad"]], e: { pc: "bad|đang mã hoá…" }, d: { n: "1" }, h: "Trong file có <strong>ransomware</strong>. Nó khoá file bằng mã hoá rồi đòi tiền chuộc." },
      { t: "Anna sang chỗ khác", f: "pc fs p2", m: [["pc>fs", "mã hoá", "bad"], ["+pc>p2", "mã hoá", "bad"]], e: { fs: "bad|bị mã hoá", p2: "bad|bị mã hoá" }, d: { n: "3" }, h: "Nó đi theo mọi thư mục mà <strong>tài khoản của Anna ghi được</strong>. Quyền càng rộng, thiệt hại càng lớn." },
      { t: "Bạn vừa nhận cuộc gọi", s: { fs: "-|vừa bắt đầu bị", p2: "-|" }, d: { n: "1" }, q: ["Turn back the clock: only Anna's PC is infected. Which device do you disconnect from the network FIRST?", "Quay lại lúc mới có máy Anna bị nhiễm. Bạn ngắt mạng thiết bị nào TRƯỚC?"], a: "pc", e: { pc: "bad|đã cách ly", "pc-fs": "gone", "pc-p2": "gone", fs: "ok|an toàn", p2: "ok" }, h: "<strong>Máy nguồn</strong>: rút dây mạng, tắt Wi-Fi. Cách ly trước, dọn sau." },
      { t: "Lấy lại file", s: { "fs-bk": "on", bk: "on" }, q: ["Some shared files were encrypted. Where do you restore them from?", "Một số file chung đã bị mã hoá. Khôi phục từ đâu?"], a: "bk", m: [["bk>fs", "bản hôm qua", "ok"]], e: { bk: "ok", fs: "ok|đã khôi phục" }, d: { n: "0" }, h: "<strong>Backup offline</strong>. Trả tiền chuộc không bảo đảm lấy lại được file. Bản backup luôn cắm vào mạng cũng có thể bị mã hoá theo." }
    ]
  },

  malware10: {
    title: "10 bước gỡ malware trên một chiếc máy thật",
    nodes: {
      pc: ["pc", 2, 2.8, "Máy bị nhiễm", "chậm, nhiều pop-up", "Máy Windows Home của khách."],
      net: ["switch", 4, 2.8, "Mạng văn phòng", "", "Đường malware có thể lây đi."],
      p2: ["pc", 6, .8, "Máy khác", "", "Chưa bị nhiễm."],
      rp: ["disk", 0, .2, "Restore point cũ", "có thể chứa malware", "System Restore lưu trạng thái cũ của Windows."],
      av: ["block", 2, 6.4, "Anti-malware", "bản cũ", "Phải cập nhật thì mới nhận ra mẫu mới.", { glyph: "AV", c: "green" }],
      usb: ["usb", 4, 6.4, "USB từ máy sạch", "", "Chở bản cập nhật vào máy đang cách ly."],
      us: ["person", 0, 5.6, "Người dùng", "", "Người đã bấm vào file lạ."],
      cal: ["block", 6, 5, "Lịch quét", "", "Task tự chạy định kỳ.", { glyph: "24h", c: "sand" }]
    },
    links: ["pc-net", "net-p2", "rp-pc", "av-pc", "usb-av", "us-pc"],
    start: { cal: "gone", usb: "gone" },
    hud: [["p", "Chặng", "Chặn"], ["s", "Tình trạng máy", "chưa rõ"]],
    steps: [
      { t: "1 · Investigate", f: "us pc net", s: { pc: "on" }, m: [["us>pc", "từ hôm qua…"]], e: { pc: "bad" }, d: { s: "nhiễm malware" }, h: "<strong>Xác minh</strong> triệu chứng: pop-up, máy chậm, tiến trình lạ. Có đúng là malware không?" },
      { t: "2 · Quarantine", f: "pc net p2", m: [["pc>net", "tìm máy khác", "drop"]], e: { "pc-net": "gone", p2: "ok" }, d: { s: "đã cách ly" }, h: "<strong>Cách ly</strong>: rút cáp mạng, tắt Wi-Fi. Máy khác an toàn." },
      { t: "3 · Disable System Restore", s: { p2: "-" }, q: ["The infected Windows Home PC is quarantined. What do you disable or clear NEXT?", "Máy Windows Home đã cách ly. TIẾP THEO tắt và xoá cái gì?"], a: "rp", e: { rp: "off|đã xoá", "rp-pc": "gone" }, h: "<strong>Tắt System Restore</strong>. Nếu không, khôi phục lại là malware sống dậy." },
      { t: "4 · Remediate", f: "pc av", d: { p: "Dọn" }, s: { av: "on" }, h: "<strong>Bắt đầu xử lý</strong> máy nhiễm. Bước này mở ra phần dọn: cập nhật, quét, và cài lại nếu cần." },
      { t: "5 · Update anti-malware", f: "usb av pc", s: { usb: "on" }, m: [["usb>av", "mẫu mới nhất", "ok"]], e: { av: "ok|mới nhất", usb: "-" }, h: "<strong>Cập nhật trước khi quét</strong>. Máy đang mất mạng, nên tải bằng máy sạch rồi chép qua." },
      { t: "6 · Scan and remove", f: "av pc", s: { usb: "gone", av: "-" }, m: [["av>pc", "quét"], ["av>pc", "gỡ", "ok"]], e: { pc: "ok|đã sạch" }, d: { s: "đã sạch" }, h: "Quét trong <strong>Safe Mode</strong> hoặc môi trường khởi động riêng, lúc malware chưa kịp chạy." },
      { t: "7 · Reimage nếu không sạch", f: "pc", h: "Quét xong vẫn bị lại (ví dụ rootkit) thì <strong>cài lại</strong> từ ảnh chuẩn. Lần này máy đã sạch nên bỏ qua." },
      { t: "8 · Schedule scans", f: "pc cal av net", s: { pc: "-|đã sạch", cal: "on|2:00 mỗi đêm", "pc-net": "-" }, e: { cal: "ok" }, d: { p: "Phòng" }, h: "<strong>Đặt lịch quét</strong> và bật cập nhật tự động. Máy sạch rồi mới nối mạng lại." },
      { t: "9 · Enable System Restore", f: "pc rp", s: { rp: "on|điểm mới, sạch", "rp-pc": "-", cal: "-" }, m: [["pc>rp", "tạo điểm mới", "ok"]], e: { rp: "ok" }, h: "<strong>Bật lại</strong> và tạo restore point mới. Tắt ở bước 3, bật ở bước 9, khi máy đã sạch." },
      { t: "10 · Bước cuối cùng", s: { rp: "-", pc: "ok" }, q: ["The PC is clean and protected. Who is involved in the LAST step?", "Máy đã sạch và được bảo vệ. Bước CUỐI liên quan tới ai?"], a: "us", e: { us: "ok|đã biết cách tránh" }, h: "<strong>Educate the end user</strong>: dạy người dùng nhận ra email lạ, không tải phần mềm crack. Bỏ bước này thì tuần sau lại gặp." }
    ]
  },

  soho: {
    title: "Khoá từng cửa của router gia đình",
    nodes: {
      th: ["thief", 0, 2.8, "Kẻ tấn công", "ở ngoài Internet", "Dùng công cụ tự động dò hàng nghìn router."],
      rt: ["router", 2.4, 2.8, "Router mới mua", "admin / admin", "Cửa duy nhất giữa nhà bạn và Internet."],
      cam: ["ap", 4.6, .2, "Camera", "UPnP tự mở cổng", "UPnP cho thiết bị tự mở cổng trên router."],
      pc: ["pc", 6, 3.4, "Máy kế toán", "", "Chứa sổ sách."],
      gst: ["phone", 3.6, 6.2, "Điện thoại khách", "", "Bạn không biết trong máy khách có gì."]
    },
    links: ["th-rt", "rt-cam", "rt-pc", "rt~gst"],
    hud: [["d", "Cửa đã khoá", "0/5"]],
    steps: [
      { t: "Mật khẩu mặc định", f: "th rt", m: [["th>rt", "admin / admin", "bad"]], e: { rt: "bad|đã bị vào" }, h: "Mật khẩu mặc định của mọi hãng đều tra được trên mạng. Kẻ tấn công thử nó đầu tiên." },
      { t: "Cửa 1: đổi mật khẩu", f: "th rt", s: { rt: "on|mật khẩu mới" }, m: [["th>rt", "admin / admin", "drop"]], e: { rt: "ok" }, d: { d: "1/5" }, h: "<strong>Việc đầu tiên</strong> với router mới. Tắt luôn trang quản trị từ phía Internet." },
      { t: "Cửa 2: cập nhật firmware", f: "th rt", m: [["th>rt", "lỗ hổng cũ", "drop"]], d: { d: "2/5" }, h: "<strong>Firmware</strong> mới vá lỗ hổng của chính router. Mật khẩu mạnh cũng vô ích nếu còn lỗ hổng." },
      { t: "Có cửa nào tự mở?", s: { rt: "-|mật khẩu mới" }, q: ["A port was opened on the router without you doing it. Which device probably asked for it?", "Có một cổng được mở trên router mà bạn không làm. Thiết bị nào có thể đã yêu cầu?"], a: "cam", m: [["cam>rt", "mở cổng giúp"], ["th>rt>cam", "đi thẳng vào", "bad"]], e: { cam: "bad" }, h: "<strong>UPnP</strong> cho thiết bị tự mở cổng, malware cũng lợi dụng được." },
      { t: "Cửa 3: tắt UPnP", f: "th rt cam", s: { cam: "-|UPnP đã tắt" }, m: [["th>rt", "vào camera", "drop"]], e: { rt: "ok", cam: "ok" }, d: { d: "3/5" }, h: "Tắt UPnP, chỉ mở cổng khi thật sự cần (port forwarding)." },
      { t: "Cửa 4: mã hoá Wi-Fi", f: "rt gst pc", s: { cam: "-", rt: "-|WPA3" }, m: [["gst>rt", "kết nối mã hoá", "ok"]], d: { d: "4/5" }, h: "Chọn <strong>WPA3</strong>, hoặc WPA2 với AES cho máy cũ. Ẩn tên mạng (SSID) không phải là bảo mật thật." },
      { t: "Cửa 5: mạng riêng cho khách", f: "rt gst pc", s: { gst: "|mạng khách" }, m: [["gst>rt", "lên Internet", "ok"], ["gst>rt>pc", "xem máy kế toán", "drop"]], e: { pc: "ok|khách không thấy", gst: "ok" }, d: { d: "5/5" }, h: "<strong>Guest network</strong>: khách lên Internet được, nhưng không thấy máy trong nhà." }
    ]
  },

  winrepair: {
    title: "Windows không khởi động: thử cái nào trước?",
    hint: "Càng xuống dưới càng “mạnh tay”. Bấm vào cách bạn sẽ dùng.",
    nodes: {
      pc: ["monitor", 3, 0, "Máy khách", "", "Đọc kỹ dòng chữ trên màn hình trước khi làm gì."],
      usb: ["usb", 0, 2.6, "Rút USB, xem boot order", "không mất gì", "Việc 10 giây, nên thử trước."],
      sm: ["block", 3, 3.4, "Safe Mode", "không mất gì", "Chỉ nạp driver tối thiểu.", { glyph: "SAFE", c: "blue" }],
      sr: ["block", 6, 2.6, "Startup Repair", "không mất gì", "Công cụ tự sửa khởi động trong WinRE.", { glyph: "FIX", c: "green" }],
      rs: ["block", 1.4, 6, "System Restore", "mất app mới cài", "Quay hệ thống về ngày trước, giữ file cá nhân.", { glyph: "↺", c: "yellow" }],
      re: ["block", 4.6, 6, "Cài lại Windows", "mất hết app", "Cách cuối cùng.", { glyph: "NEW", c: "red" }]
    },
    links: ["pc-usb", "pc-sm", "pc-sr"],
    hud: [["n", "Ca đã cứu", "0/4"]],
    steps: [
      { t: "Nguyên tắc: nhẹ tay trước", h: "Chọn cách <strong>ít thiệt hại nhất</strong> mà vẫn hợp triệu chứng. Đề thi hay gài đáp án “cài lại Windows”: đúng là sửa được, nhưng quá tay." },
      { t: "Ca 1: “No OS found”", s: { pc: "bad|No OS found" }, q: ["'No OS found' appears. The user copied files with a flash drive last night. What do you try FIRST?", "Báo “No OS found”. Tối qua khách có chép file bằng USB. Thử gì TRƯỚC?"], a: "usb", e: { pc: "ok|đã vào được", usb: "ok" }, d: { n: "1/4" }, h: "Máy đang cố khởi động từ <strong>USB còn cắm</strong>. Rút ra, bật lại." },
      { t: "Ca 2: màn hình xanh sau khi cài driver", s: { usb: "-", pc: "bad|BSOD" }, q: ["After a new video driver, Windows shows a blue screen before the sign-in page. Where do you go to roll it back?", "Cài driver card hình mới xong, Windows báo màn hình xanh trước khi đăng nhập. Vào đâu để gỡ?"], a: "sm", m: [["sm>pc", "Roll Back Driver", "ok"]], e: { pc: "ok|đã vào được", sm: "ok" }, d: { n: "2/4" }, h: "<strong>Safe Mode</strong> không nạp driver mới, nên vào được Windows. Rồi mở Device Manager → Roll Back Driver." },
      { t: "Ca 3: Windows tự sửa mãi không vào", s: { sm: "-", pc: "bad|lỗi bootloader" }, q: ["Windows fails to start after a power cut. Nothing new was installed. Which WinRE tool do you try first?", "Sau khi mất điện, Windows không vào được. Không cài gì mới. Thử công cụ WinRE nào trước?"], a: "sr", m: [["sr>pc", "sửa file khởi động", "ok"]], e: { pc: "ok|đã vào được", sr: "ok" }, d: { n: "3/4" }, h: "<strong>Startup Repair</strong> trước. Không được thì dùng lệnh <code>bootrec</code>." },
      { t: "Ca 4: lỗi khắp nơi từ hôm qua", s: { sr: "-", pc: "bad|nhiều app lỗi" }, q: ["Many settings broke after yesterday's software install, and uninstalling it did not help. Which option keeps the user's files?", "Nhiều cài đặt hỏng sau khi cài phần mềm hôm qua, gỡ ra không hết. Cách nào giữ được file của khách?"], a: "rs", e: { pc: "ok|như hôm kia", rs: "ok" }, d: { n: "4/4" }, h: "<strong>System Restore</strong> đưa file hệ thống và registry về hôm trước. Tài liệu, ảnh vẫn còn." }
    ]
  },

  backup321: {
    title: "Quy tắc 3-2-1 qua ba tai nạn",
    nodes: {
      srv: ["server", 0, 2.8, "Máy chủ", "dữ liệu gốc", "Bản số 1: bản đang dùng."],
      nas: ["nas", 2.6, .4, "NAS cùng phòng", "", "Bản số 2: nhanh, nhưng luôn nối mạng."],
      ext: ["disk", 2.6, 5.4, "Băng từ", "cất trong tủ", "Bản số 3: loại phương tiện khác, không nối mạng.", { c: "yellow" }],
      cl: ["cloud", 5.6, 2.8, "Cloud", "thành phố khác", "Bản offsite: nằm ngoài toà nhà."]
    },
    links: ["srv-nas", "srv-ext", "srv-cl"],
    start: { nas: "gone", ext: "gone", cl: "gone" },
    hud: [["a", "Số bản (3)", "1"], ["b", "Loại phương tiện (2)", "1"], ["c", "Offsite (1)", "0"]],
    steps: [
      { t: "Chỉ có một bản", f: "srv nas ext", h: "Ổ này hỏng là mất hết. Ta sẽ thêm từng bản và xem con số đổi." },
      { t: "Thêm bản trên NAS", f: "srv nas ext", s: { nas: "on" }, m: [["srv>nas", "full", "ok"]], e: { nas: "ok|bản số 2" }, d: { a: "2" }, h: "Khôi phục nhanh vì ở ngay trong phòng. Nhưng vẫn là ổ cứng, vẫn nối mạng." },
      { t: "Thêm băng từ", f: "srv nas ext", s: { nas: "-", ext: "on" }, m: [["srv>ext", "full", "ok"]], e: { ext: "ok|cất trong tủ" }, d: { a: "3", b: "2" }, h: "<strong>3 bản</strong>, trên <strong>2 loại phương tiện</strong>. Băng từ rút ra cất tủ nên không ai chạm tới qua mạng." },
      { t: "Thêm bản offsite", s: { ext: "-|cất trong tủ", cl: "on" }, m: [["srv>cl", "chỉ phần thay đổi", "ok"]], e: { cl: "ok" }, d: { a: "4", c: "1" }, h: "<strong>1 bản ở nơi khác</strong>. Mỗi đêm chỉ gửi phần thay đổi (<strong>incremental</strong>) cho nhẹ đường truyền." },
      { t: "Tai nạn 1: ransomware", s: { cl: "-|thành phố khác", srv: "bad|bị mã hoá" }, m: [["srv>nas", "mã hoá", "bad"]], e: { nas: "bad|bị mã hoá", ext: "ok|an toàn" }, h: "NAS nối mạng nên bị theo. <strong>Băng từ trong tủ</strong> không sao: đó là lý do cần một bản offline." },
      { t: "Tai nạn 2: cháy văn phòng", s: { srv: "off|cháy", nas: "off|cháy", ext: "off|cháy" }, q: ["The office burned down. Which copy can you still restore?", "Văn phòng bị cháy. Bản nào vẫn khôi phục được?"], a: "cl", m: [["cl>srv", "khôi phục", "ok"]], e: { cl: "ok", srv: "ok|máy chủ mới" }, h: "<strong>Bản offsite</strong>. Ba bản đặt chung một phòng thì cháy một lần là hết cả ba." },
      { t: "Tai nạn 3: backup không mở được", s: { srv: "-|dữ liệu gốc", nas: "-|bản số 2", ext: "-|cất trong tủ", cl: "-" }, m: [["nas>srv", "khôi phục thử", "ok"]], e: { nas: "ok|đã thử, tốt" }, h: "Backup báo “thành công” suốt một năm, tới lúc cần thì hỏng. Vì vậy phải <strong>khôi phục thử định kỳ</strong>." }
    ]
  },

  remote: {
    title: "Vào máy công ty từ nhà, đừng để kẻ khác vào theo",
    nodes: {
      me: ["pc", 0, 1, "Bạn ở nhà", "", "Kỹ thuật viên làm việc từ xa."],
      th: ["thief", 0, 5.2, "Kẻ tấn công", "dò cổng cả ngày", "Quét Internet tìm máy mở cổng 3389."],
      fw: ["firewall", 2.4, 3, "Tường lửa + VPN", "đang mở 3389", "Cửa vào mạng công ty."],
      win: ["pc", 4.8, 1, "Máy Windows", "RDP 3389", "Máy của nhân viên trong công ty."],
      lin: ["server", 4.8, 5.2, "Máy chủ Linux", "SSH 22", "Không có giao diện đồ hoạ."]
    },
    links: ["me-fw", "th-fw", "fw-win", "fw-lin"],
    hud: [["p", "Mở ra Internet", "3389"], ["t", "Kẻ tấn công", "—"]],
    steps: [
      { t: "Cách dễ mà nguy hiểm", f: "me fw win", m: [["me>fw>win", "RDP", "ok"]], e: { win: "ok" }, h: "Mở thẳng cổng <strong>3389</strong> ra Internet. Bạn vào được ngay, trông có vẻ tiện." },
      { t: "Kẻ khác cũng thấy cửa đó", f: "th fw win", s: { win: "-" }, m: [["th>fw>win", "thử mật khẩu 1"], ["th>fw>win", "thử mật khẩu 9.999", "bad"]], e: { win: "bad|bị chiếm" }, d: { t: "đã vào" }, h: "Cổng mở cho bạn cũng mở cho cả thế giới. Thử đủ nhiều mật khẩu (<strong>brute force</strong>) thì có ngày trúng." },
      { t: "Ai nên đứng ở cửa?", s: { win: "-|RDP 3389" }, q: ["Port 3389 is now closed to the Internet. Which device should accept your connection instead?", "Đã đóng cổng 3389 với Internet. Thiết bị nào nên nhận kết nối của bạn thay vào đó?"], a: "fw", e: { fw: "ok|chỉ nhận VPN + MFA" }, d: { p: "chỉ VPN", t: "đứng ngoài" }, h: "Chỉ <strong>VPN</strong> nhận kết nối, kèm <strong>MFA</strong>. Máy bên trong không lộ ra ngoài nữa." },
      { t: "Đường hầm VPN", f: "me fw win", s: { "me-fw": "ok" }, m: [["me>fw", "mật khẩu + mã"], ["me>fw>win", "RDP trong VPN", "ok"]], e: { win: "ok" }, h: "RDP vẫn dùng như cũ, nhưng <strong>chạy bên trong đường hầm mã hoá</strong>." },
      { t: "Kẻ tấn công quay lại", f: "th fw", s: { win: "-" }, m: [["th>fw", "gõ 3389", "drop"], ["th>fw", "đoán mật khẩu", "drop"]], e: { th: "bad" }, h: "Cổng 3389 đóng, còn VPN thì đòi thêm mã trên điện thoại." },
      { t: "Đúng công cụ, đúng máy", s: { th: "-" }, q: ["You need an encrypted command line, not a desktop. Which machine is that for?", "Bạn cần dòng lệnh có mã hoá, không cần màn hình. Đó là máy nào?"], a: "lin", m: [["me>fw>lin", "SSH trong VPN", "ok"]], e: { lin: "ok" }, h: "<strong>SSH (22)</strong> cho Linux và thiết bị mạng. RDP (3389) cho màn hình Windows. Khách đang ngồi tại máy và muốn bạn xem cùng thì dùng <strong>Quick Assist</strong>." }
    ]
  }
});
