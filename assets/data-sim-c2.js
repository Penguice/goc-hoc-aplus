// Core 2 scenario simulations for tests/pbq-mo-phong.html (engine: assets/sim.js).
// Every scenario, name and number here is written for this course. Do not paste real exam items in.
window.SIMS = window.SIMS || [];
(function () {
  const INK = "#263445";
  const first = (a, x) => [x, ...a.filter((v) => v !== x)];
  const grid = (head, rows) => `<div class="sim-scroll"><table class="sim-grid"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const win = (title, body) => `<div class="sim-win"><div class="sim-win-t">${title}</div><div class="sim-win-b">${body}</div></div>`;

  // ---------- 7. SOHO router ----------
  const house = (x, y, name, sec, ch, dbm, me) => `<g transform="translate(${x} ${y})"><circle r="38" fill="${me ? "#1f7a4d" : "#e08a00"}"/><path d="M-20 2L0-18 20 2v18h-40z" fill="#fff"/><path d="M-6 20V8H6v12" fill="${INK}"/><path d="M24-26a18 18 0 0114 14M28-34a26 26 0 0118 18" stroke="#1668c7" stroke-width="4" fill="none"/><text y="56" text-anchor="middle" font-weight="700">${name}</text><text y="73" text-anchor="middle">${sec}</text><text y="90" text-anchor="middle">${ch}${dbm ? " · " + dbm : ""}</text></g>`;
  const mixed = (v) => /[a-z]/i.test(v) && /\d/.test(v) && /[^a-z0-9]/i.test(v);
  const onoff = (a) => (a === "Enabled" ? ["Enabled", "Disabled"] : ["Disabled", "Enabled"]);
  SIMS.push({
    core: "Core 2", obj: "2.10", minutes: 9, title: "Secure the dental clinic router",
    q: `<p>Smile Dental bought a used router. It still has its old settings. Configure it from the tabs. Requirements:</p><ul>
      <li>Use the 2.4 GHz channel with the least interference.</li><li>The network name must not show the clinic name or the router brand.</li>
      <li>New laptops should use the newest encryption. The label printer supports only WPA2 with AES and must also connect.</li>
      <li>Every password: at least 14 characters, with letters, digits and symbols. The Wi-Fi and administrator passwords must be different.</li>
      <li>Patients may use the internet, but must not reach clinic devices.</li><li>The remote desktop vendor left last year. Nobody manages the router from outside.</li></ul><p>Use made-up passwords here.</p>`,
    vi: `<p>Phòng nha Smile Dental mua một router cũ, vẫn còn cài đặt của chủ trước. Cấu hình lại qua các tab. Yêu cầu:</p><ul>
      <li>Dùng kênh 2.4 GHz ít nhiễu nhất.</li><li>Tên mạng không lộ tên phòng khám hay hãng router.</li>
      <li>Laptop mới dùng mã hoá mới nhất. Máy in nhãn chỉ hỗ trợ WPA2 với AES và cũng phải vào được.</li>
      <li>Mọi mật khẩu: ít nhất 14 ký tự, có chữ, số, ký hiệu. Mật khẩu Wi-Fi và mật khẩu quản trị phải khác nhau.</li>
      <li>Bệnh nhân dùng Internet được nhưng không vào được thiết bị của phòng khám.</li><li>Nhà cung cấp remote desktop đã nghỉ từ năm ngoái. Không ai quản trị router từ bên ngoài.</li></ul><p>Hãy gõ mật khẩu bịa, đừng dùng mật khẩu thật.</p>`,
    tabs: [
      { name: "Site survey", html: `<div class="sim-scroll"><div class="sim-scene" style="aspect-ratio:900/300"><svg viewBox="0 0 900 300" font-family="sans-serif" font-size="14" fill="${INK}"><rect width="900" height="300" fill="#eef3f8"/><rect y="230" width="900" height="70" fill="#d5e3d3"/>
        ${house(100, 110, "CafeLatte", "WPA2", "Channel 1", "−46 dBm")}${house(270, 110, "NailStudio", "WPA2", "Channel 1", "−58 dBm")}${house(450, 110, "Your clinic", "?", "Channel ?", "", 1)}${house(630, 110, "PhoneShop", "WPA3", "Channel 11", "−51 dBm")}${house(800, 110, "Room4Rent", "Open", "Channel 11", "−63 dBm")}</svg></div></div>` },
      { name: "Wireless", html: win("Router setup · Wireless", `<div class="sim-form wide"><label>Network name (SSID) {{i:ssid}}</label><label>Channel, 2.4 GHz {{s:ch}}</label><label>Security mode {{s:sec}}</label><label>Wi-Fi password {{i:wpw}}</label><label>Guest network: isolation from the main network {{s:iso}}</label></div>`) },
      { name: "Firewall", html: win("Router setup · Firewall", `${grid(["Rule", "From", "Port", "To", "Note"], [["1", "Internet", "TCP 3389", "192.168.1.20", "Remote desktop vendor"]])}<div class="sim-form wide"><label>Rule 1 {{s:rdp}}</label><label>UPnP {{s:upnp}}</label></div>`) },
      { name: "Administration", html: win("Router setup · Administration", `<div class="sim-form wide"><label>Administrator password (now: admin) {{i:apw}}</label><label>Remote management from the internet {{s:rem}}</label><label>Firmware: 1.0.2 installed, 1.3.0 available {{s:fw}}</label></div>`) }
    ],
    answers: {
      ssid: { label: "SSID", init: "Linksys-5531", a: "A neutral name, for example Garden-24", test: (v) => !/linksys|smile|dental|clinic|nha/i.test(v), why: "Tên hãng gợi ý mật khẩu mặc định và lỗ hổng, tên phòng khám cho biết mục tiêu là ai." },
      ch: { label: "Channel", init: "1", obj: "2.10", a: "6", opts: ["6", "1", "3", "9", "11"], why: "Ở 2.4 GHz chỉ 1, 6, 11 không chồng nhau. Hàng xóm đã dùng 1 và 11. Kênh 3 và 9 bị chồng với cả hai bên." },
      sec: { label: "Security mode", obj: "2.3", init: "Open", a: "WPA2/WPA3 mixed (AES)", opts: ["WPA2/WPA3 mixed (AES)", "WPA3 only", "WPA2 (TKIP)", "WEP", "Open"], why: "Chế độ mixed cho laptop dùng WPA3, máy in vẫn vào bằng WPA2-AES. Chọn WPA3 only thì máy in mất mạng." },
      wpw: { label: "Wi-Fi password", secret: true, a: "At least 14 characters with letters, digits and symbols", test: (v) => v.length >= 14 && mixed(v), why: "Độ dài quan trọng nhất, sau đó mới tới độ phức tạp." },
      iso: { label: "Guest isolation", init: "Disabled", a: "Enabled", opts: onoff("Enabled"), why: "Isolation cho khách ra Internet nhưng không thấy thiết bị nội bộ." },
      rdp: { label: "Firewall rule 1", init: "Keep the rule", a: "Delete the rule", opts: ["Delete the rule", "Keep the rule", "Change the port to 3390", "Change it to all ports", "Move the PC to the screened subnet"], why: "Không ai cần nữa thì xoá. Đổi cổng chỉ giấu đi, máy vẫn phơi ra Internet." },
      upnp: { label: "UPnP", init: "Enabled", a: "Disabled", opts: onoff("Disabled"), why: "UPnP cho thiết bị tự mở cổng trên router, malware lợi dụng được." },
      apw: { label: "Administrator password", secret: true, a: "At least 14 mixed characters, different from the Wi-Fi password", test: (v, get) => v.length >= 14 && mixed(v) && v !== get("wpw"), why: "Đổi mật khẩu mặc định là việc đầu tiên. Khác mật khẩu Wi-Fi để người biết Wi-Fi không vào được trang quản trị." },
      rem: { label: "Remote management", init: "Enabled", a: "Disabled", opts: onoff("Disabled"), why: "Không ai quản trị từ xa thì tắt để giảm bề mặt tấn công." },
      fw: { label: "Firmware", init: "Skip this version", a: "Install 1.3.0 from the manufacturer", opts: ["Install 1.3.0 from the manufacturer", "Skip this version", "Go back to an older version", "Install a file from a forum", "Turn off update checks"], why: "Bản mới vá lỗ hổng, và chỉ tải từ nhà sản xuất." }
    }
  });

  // ---------- 8. malware incident ----------
  const tm = (user, rows) => win("Task Manager · signed in as " + user, grid(["Process", "Publisher", "CPU", "Disk", "Path"], rows));
  const pcs = ["PC-Payroll", "PC-Finance", "PC-Design", "The mail server", "The firewall"];
  SIMS.push({
    core: "Core 2", obj: "2.6", minutes: 9, title: "Tuesday morning: files that will not open",
    q: `<p>At 09:40 on Tuesday, Finance reports that its files will not open. Read every tab and work out what happened. Then complete the <b>Response</b> tab in line with the CompTIA malware removal steps.</p>`,
    vi: `<p>9:40 sáng thứ Ba, phòng Finance báo file không mở được. Đọc hết các tab để dựng lại sự việc, rồi điền tab <b>Response</b> theo đúng quy trình gỡ malware của CompTIA.</p>`,
    tabs: [
      { name: "PC-Payroll", html: tm("e.parker", [["invoice_8841.pdf.exe", "Unknown", "41%", "88 MB/s", "C:\\Users\\e.parker\\Downloads"], ["explorer.exe", "Microsoft", "1%", "0 MB/s", "C:\\Windows"], ["outlook.exe", "Microsoft", "2%", "0 MB/s", "C:\\Program Files"]]) + `<p class="sim-ticket">Desktop: <b>READ_ME_TO_RECOVER.txt</b>. Files end in <b>.lockd</b>. First changed file: 09:07.</p>` },
      { name: "PC-Finance", html: tm("t.moore", [["excel.exe", "Microsoft", "3%", "0 MB/s", "C:\\Program Files"], ["svch0st.exe", "Unknown", "37%", "74 MB/s", "C:\\Users\\Public"], ["explorer.exe", "Microsoft", "1%", "0 MB/s", "C:\\Windows"]]) + `<p class="sim-ticket">Desktop: <b>READ_ME_TO_RECOVER.txt</b>. Files end in <b>.lockd</b>. First changed file: 09:31.</p>` },
      { name: "PC-Design", html: tm("k.lewis", [["render.exe", "Studio3D Ltd", "96%", "4 MB/s", "C:\\Program Files\\Studio3D"], ["MsMpEng.exe", "Microsoft", "2%", "1 MB/s", "C:\\ProgramData\\Microsoft"], ["explorer.exe", "Microsoft", "1%", "0 MB/s", "C:\\Windows"]]) + `<p class="sim-ticket">“My PC is very slow today. I started a long 3D render at 08:30.” All files open normally.</p>` },
      { name: "Mail log", html: grid(["Time", "To", "Subject", "Attachment", "Result"], [["09:01", "t.moore", "Unpaid invoice", "invoice_8841.pdf.exe", "Blocked"], ["09:02", "e.parker", "Unpaid invoice", "invoice_8841.pdf.exe", "Delivered (scan timed out)"], ["09:02", "k.lewis", "Unpaid invoice", "invoice_8841.pdf.exe", "Blocked"], ["09:15", "All staff", "Lunch menu", "None", "Delivered"]]) },
      { name: "Firewall log", html: grid(["Time", "From", "To", "Port", "Result"], [["08:30", "PC-Design", "license.example.com", "443", "Allowed"], ["09:05", "PC-Payroll", "203.0.113.50", "443", "Allowed"], ["09:06", "PC-Payroll", "203.0.113.50", "443", "Allowed"], ["09:29", "PC-Payroll", "PC-Finance", "445", "Allowed"], ["09:32", "PC-Finance", "203.0.113.50", "443", "Allowed"]]) },
      { name: "Backups", html: grid(["Finished", "Type", "Location", "Verified"], [["Sunday 23:10", "Full", "Offline disk in the safe", "Yes"], ["Monday 22:00", "Incremental", "Offline disk in the safe", "Yes"], ["Tuesday 09:20", "Sync copy", "Always-connected network drive", "No"]]) },
      { name: "Response", html: `<div class="sim-form wide"><label>First infected system {{s:src}}</label><label>How the malware got in {{s:how}}</label><label>Type of malware {{s:type}}</label><label>How it reached the second system {{s:spread}}</label><label>PC-Design {{s:des}}</label><label>First action for the infected PCs {{s:act}}</label><label>Next action, before you update and run the anti-malware tools {{s:next}}</label><label>Restore the files from {{s:bak}}</label><label>Last step of the process {{s:last}}</label></div>` }
    ],
    answers: {
      src: { label: "First infected system", a: "PC-Payroll", opts: first(pcs, "PC-Payroll"), why: "PC-Payroll có file đổi lúc 09:07, PC-Finance tới 09:31. Luôn so mốc thời gian: máy báo lỗi đầu tiên chưa chắc là máy nhiễm đầu tiên." },
      how: { label: "Entry point", obj: "2.5", a: "The user opened an email attachment", opts: ["The user opened an email attachment", "An attacker guessed the RDP password", "An infected USB drive", "A browser extension", "A missing Windows update"], why: "Mail log: chỉ e.parker nhận được invoice_8841.pdf.exe. Đuôi thật là .exe, và tiến trình đó đang chạy từ Downloads." },
      type: { label: "Malware type", obj: "2.4", a: "Ransomware", opts: ["Ransomware", "Keylogger", "Rootkit", "Adware", "Cryptominer"], why: "File bị mã hoá, đổi đuôi, có thư đòi chuộc. Cryptominer chỉ ngốn CPU, không khoá file." },
      spread: { label: "Spread", a: "Over a file share (SMB, port 445)", opts: ["Over a file share (SMB, port 445)", "By a second email", "Over Bluetooth", "Through the printer", "Through Remote Desktop (port 3389)"], why: "Firewall log 09:29: PC-Payroll → PC-Finance cổng 445. Email gửi cho t.moore thì đã bị chặn." },
      des: { label: "PC-Design", a: "Not infected; a normal program is using the CPU", opts: ["Not infected; a normal program is using the CPU", "Infected with ransomware", "Infected with a cryptominer", "The hard drive is failing", "Infected first, then spread it"], why: "render.exe có nhà phát hành và đường dẫn hợp lệ, người dùng tự chạy lúc 08:30. Chậm không đồng nghĩa với nhiễm." },
      act: { label: "First action", a: "Disconnect them from the network", opts: ["Disconnect them from the network", "Run a full scan", "Pay the ransom", "Reimage them right away", "Restore the files from backup"], why: "Sau khi xác nhận triệu chứng thì cách ly (quarantine) trước để chặn lây tiếp." },
      next: { label: "Next action", a: "Disable System Restore", opts: ["Disable System Restore", "Create a new restore point", "Educate the users", "Connect them to the network again", "Schedule weekly scans"], why: "Tắt System Restore trước khi dọn, để malware không nằm lại trong restore point cũ." },
      bak: { label: "Backup to use", obj: "4.3", a: "Sunday full + Monday incremental", opts: ["Sunday full + Monday incremental", "Tuesday 09:20 sync copy", "Monday incremental only", "Sunday full only", "A shadow copy on PC-Payroll"], why: "Bản 09:20 thứ Ba chép cả file đã mã hoá từ 09:07 và chưa được kiểm tra. Incremental thì phải có bản full đi kèm." },
      last: { label: "Last step", a: "Educate the end users", opts: ["Educate the end users", "Quarantine the systems", "Enable System Restore", "Investigate the symptoms", "Schedule scans and run updates"], why: "Bước cuối luôn là hướng dẫn người dùng: nhận ra đuôi file kép như .pdf.exe." }
    }
  });

  // ---------- 9. ticket desk ----------
  const pr = ["P1 · Critical", "P2 · High", "P3 · Medium", "P4 · Low"];
  const prs = (a) => [...first(pr, a), "No priority needed"];
  const tk = (n, from, time, en, vi, k) => `<div class="sim-tk"><div class="sim-tk-h"><b>Ticket ${n}</b><span>${from}</span><span>${time}</span></div><p><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p><div class="sim-form"><label>Priority {{s:p${k}}}</label><label>Next action {{s:a${k}}}</label></div></div>`;
  SIMS.push({
    core: "Core 2", obj: "4.1", minutes: 7, title: "Your first hour at the service desk",
    q: `<p>Four new tickets are in your queue. Use the <b>Priority matrix</b> to set each priority, and the <b>Policy</b> tab to choose the next action. Then select the best closing note.</p>`,
    vi: `<p>Bốn ticket mới trong hàng đợi. Dùng tab <b>Priority matrix</b> để đặt mức ưu tiên và tab <b>Policy</b> để chọn việc làm tiếp theo. Sau đó chọn ghi chú đóng ticket tốt nhất.</p>`,
    tabs: [
      { name: "Queue", html: tk(1, "Riverside store", "11:52", "“All six cash registers went offline at the same time. There is a line of customers. The Wi-Fi is off too.”", "“Cả sáu máy tính tiền mất mạng cùng lúc. Khách đang xếp hàng. Wi-Fi cũng mất.”", "a")
        + tk(2, "Accounts team", "11:40", "“The printer near us shows error 49.4C02. All eight of us now walk to the second floor to print, so work is slower.”", "“Máy in gần chỗ tôi báo lỗi 49.4C02. Cả tám người phải lên tầng hai in, nên làm chậm hơn.”", "b")
        + tk(3, "Phone caller", "11:55", "“I am the finance director. I am locked out and I cannot work. I have no time for your security questions, just reset my password.”", "“Tôi là giám đốc tài chính. Tôi bị khoá tài khoản, không làm việc được. Tôi không có thời gian cho mấy câu hỏi bảo mật, cứ đặt lại mật khẩu đi.”", "c")
        + tk(4, "Human Resources", "10:15", "“A new employee starts in two weeks. Please prepare a laptop and access to the payroll folder.”", "“Hai tuần nữa có nhân viên mới. Nhờ chuẩn bị laptop và quyền vào thư mục payroll.”", "d") },
      { name: "Priority matrix", html: grid(["Impact", "Work has stopped", "Work is slower", "Planned request"], [["<b>Whole site</b>", "P1 · Critical", "P2 · High", "P4 · Low"], ["<b>Department</b>", "P2 · High", "P3 · Medium", "P4 · Low"], ["<b>One user</b>", "P3 · Medium", "P4 · Low", "P4 · Low"]]) },
      { name: "Policy", html: `<ul class="sim-ul"><li>P1: call the on-call team at once. Update the user every 30 minutes.</li><li>Known error codes: search the knowledge base first.</li><li>Password reset: verify the caller. There are no exceptions for job title.</li><li>Access to payroll data: written approval from the data owner.</li><li>Closing note: the problem, the cause, the fix, and the user's confirmation.</li></ul>` },
      { name: "Close ticket 2", html: `<p class="sim-ticket"><span class="en-t">You power cycled the printer, deleted one damaged job and updated the firmware. Printing works now.</span><span class="vi-t">Bạn đã tắt mở máy in, xoá một lệnh in hỏng và cập nhật firmware. Máy in chạy lại.</span></p><div class="sim-form wide"><label>Before you close the ticket {{s:cf}}</label><label>Closing note {{s:note}}</label></div>` }
    ],
    answers: {
      pa: { label: "Ticket 1, priority", a: pr[0], opts: prs(pr[0]), why: "Cả cửa hàng, công việc dừng: Whole site × Work has stopped = P1." },
      aa: { label: "Ticket 1, next action", a: "Call the on-call network team now", opts: ["Call the on-call network team now", "Reply by email tomorrow", "Ask the store to buy new registers", "Reset one cashier's password", "Wait for a second report"], why: "Sáu máy và Wi-Fi cùng mất nghĩa là lỗi mạng chung, không phải lỗi từng máy." },
      pb: { label: "Ticket 2, priority", a: pr[2], opts: prs(pr[2]), why: "Một phòng, công việc chỉ chậm hơn vì còn máy in khác: P3." },
      ab: { label: "Ticket 2, next action", a: "Search the knowledge base for the error code", opts: ["Search the knowledge base for the error code", "Order a new printer", "Escalate to the network team", "Close it, another printer works", "Reinstall Windows on the PCs"], why: "Có mã lỗi rõ ràng thì tra knowledge base trước. Đây là chỗ hay nhầm." },
      pc: { label: "Ticket 3, priority", a: pr[2], opts: prs(pr[2]), why: "Một người, công việc dừng: P3. Chức vụ không làm tăng mức ưu tiên trong ma trận." },
      ac: { label: "Ticket 3, next action", a: "Politely explain that you must verify identity first", opts: ["Politely explain that you must verify identity first", "Reset it, because the caller is a director", "Hang up", "Give a coworker's password", "Email the new password to the address the caller gives"], why: "Ra vẻ quyền lực và gấp gáp là dấu hiệu tấn công phi kỹ thuật (vishing). Giữ lịch sự nhưng không bỏ qua xác minh." },
      pd: { label: "Ticket 4, priority", a: pr[3], opts: prs(pr[3]), why: "Yêu cầu có kế hoạch, còn hai tuần: P4." },
      ad: { label: "Ticket 4, next action", a: "Request approval from the payroll data owner", opts: ["Request approval from the payroll data owner", "Give full access to all HR folders", "Copy the access of the director", "Ask the new employee to call on day one", "Give the employee a shared account"], why: "Quyền vào dữ liệu lương cần chủ dữ liệu duyệt bằng văn bản. Theo least privilege, chỉ cấp đúng quyền cần." },
      cf: { label: "Before closing", a: "Ask the user to confirm that printing works", opts: ["Ask the user to confirm that printing works", "Delete the ticket history", "Change the priority to P1", "Send the printer for recycling", "Close it without contact"], why: "Người dùng xác nhận xong mới đóng ticket." },
      note: { label: "Closing note", a: "Error 49.4C02 caused by a damaged print job and old firmware. Deleted job, updated firmware. User confirmed at 13:20.", opts: ["Error 49.4C02 caused by a damaged print job and old firmware. Deleted job, updated firmware. User confirmed at 13:20.", "Fixed.", "Printer problem again. The accounts team probably broke it.", "Updated firmware.", "Error 49.4C02. User called at 11:40 and was unhappy."], why: "Ghi chú tốt có vấn đề, nguyên nhân, cách sửa và xác nhận, viết khách quan, không đổ lỗi." }
    }
  });

  // ---------- 10. one slow Windows PC ----------
  const tools = ["Services (services.msc)", "Disk Cleanup (cleanmgr.exe)", "Task Manager, Startup apps tab", "Settings, Date & time", "Settings, Installed apps", "Device Manager (devmgmt.msc)", "Disk Management (diskmgmt.msc)"];
  const wfix = ["Set the Print Spooler to Automatic and start it", "Delete temporary files and old update files", "Disable the startup apps the user does not need", "Turn on automatic time and sync now", "Repair the application, or reinstall it", "Reinstall Windows", "Format drive D:"];
  const five = [
    ["“Every print job disappears. This happens in every program and with both printers.”", "“Lệnh in nào cũng biến mất, ở mọi chương trình và cả hai máy in.”", 0, "Mọi chương trình và mọi máy in đều lỗi nên là dịch vụ chung. Tab Services: Print Spooler để trống cột Status (không chạy) và kiểu khởi động là Disabled, phải đổi kiểu khởi động trước rồi mới Start được.", "3.1"],
    ["“Windows Update stops with a message about space.”", "“Windows Update dừng, báo gì đó về dung lượng.”", 1, "Tab Drives: C: chỉ còn 1,1 GB, trong khi file tạm và file cập nhật cũ chiếm 41 GB.", "1.4"],
    ["“After I sign in, I wait six minutes before I can work.”", "“Đăng nhập xong phải chờ sáu phút mới làm việc được.”", 2, "Tab Startup: nhiều ứng dụng mức High đang bật cùng lúc. Tắt cái không cần, giữ lại phần mềm bảo mật.", "3.1"],
    ["“Every secure website shows a certificate warning. My phone does not.”", "“Trang web bảo mật nào cũng cảnh báo chứng chỉ. Điện thoại tôi thì không.”", 3, "Góc phải thanh tác vụ ghi năm 2019. Sai ngày giờ làm mọi chứng chỉ bị coi là chưa có hiệu lực.", "3.4"],
    ["“LedgerPro closes at once when I open it. Other programs work.”", "“LedgerPro mở lên là đóng ngay. Chương trình khác vẫn chạy.”", 4, "Tab Event Viewer: LedgerPro.exe bị lỗi do thiếu file của chính nó sau bản cập nhật dở dang. Chỉ một ứng dụng hỏng thì sửa ứng dụng đó, không cài lại Windows.", "3.1"]
  ];
  const ans10 = {}; let form10 = "";
  five.forEach(([en, vi, i, why, obj], n) => {
    form10 += `<div class="sim-tk"><p><b>${n + 1}.</b> <span class="en-t">${en}</span><span class="vi-t">${vi}</span></p><div class="sim-form"><label>Open {{s:o${n}}}</label><label>Fix {{s:f${n}}}</label></div></div>`;
    ans10["o" + n] = { label: `Complaint ${n + 1}, tool`, obj, a: tools[i], opts: first(tools, tools[i]), why };
    ans10["f" + n] = { label: `Complaint ${n + 1}, fix`, obj, a: wfix[i], opts: first(wfix, wfix[i]) };
  });
  const bar = `<div class="sim-taskbar no-abbr"><span>⊞ &nbsp; 🔍 &nbsp; 📁 &nbsp; 🌐</span><span>9:14 AM<br>1/1/2019</span></div>`;
  SIMS.push({
    core: "Core 2", obj: "3.1", minutes: 8, title: "One PC, five complaints",
    q: `<p>An accountant lists five problems with one Windows 11 PC. Look at the evidence in the tabs. For each complaint, select the tool you open and the fix. The user must keep all files.</p>`,
    vi: `<p>Một kế toán kể năm vấn đề trên cùng một PC Windows 11. Xem bằng chứng ở các tab. Với mỗi vấn đề, chọn công cụ cần mở và cách sửa. Không được làm mất file của người dùng.</p>`,
    tabs: [
      { name: "Complaints", html: form10 },
      { name: "Services", html: win("Services", grid(["Name", "Status", "Startup type"], [["DHCP Client", "Running", "Automatic"], ["Print Spooler", "", "Disabled"], ["Windows Audio", "Running", "Automatic"], ["Windows Search", "Running", "Automatic (Delayed Start)"], ["Windows Update", "Running", "Manual"]])) + bar },
      { name: "Drives", html: win("This PC", `<div class="sim-drive"><b>Windows (C:)</b><i><s class="r" style="width:99%"></s></i>1.1 GB free of 237 GB</div><div class="sim-drive"><b>Client files (D:)</b><i><s style="width:34%"></s></i>612 GB free of 931 GB</div>` + grid(["On drive C:", "Size"], [["Windows and programs", "118 GB"], ["User files", "76 GB"], ["Temporary files", "14 GB"], ["Windows Update Cleanup", "27 GB"]])) + bar },
      { name: "Startup", html: win("Task Manager · Startup apps", grid(["Name", "Publisher", "Status", "Startup impact"], [["Windows Security", "Microsoft", "Enabled", "Low"], ["GameHub Launcher", "GameHub", "Enabled", "High"], ["MeetNow", "MeetNow Inc.", "Enabled", "High"], ["PhotoSync", "PhotoSync Ltd", "Enabled", "High"], ["TorrentBox", "TorrentBox", "Enabled", "High"], ["Coupon Finder", "Unknown", "Enabled", "High"]])) + bar },
      { name: "Event Viewer", html: win("Event Viewer · Application", grid(["Level", "Source", "Event ID", "Details"], [["Error", "Application Error", "1000", "Faulting application LedgerPro.exe 5.2. Faulting module lp_core.dll, file missing or damaged"], ["Warning", "MsiInstaller", "1015", "LedgerPro update 5.2 did not finish"], ["Information", "Windows Backup", "4", "Backup of D: completed"]])) + bar }
    ], answers: ans10
  });
})();
