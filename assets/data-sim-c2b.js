// Core 2 scenario simulations, part 2: tickets with attachments, inbox triage. Load after data-sim-c2.js. Engine: assets/sim.js.
// Written for this course. Do not paste real exam items in.
(function () {
  const first = (a, x) => [x, ...a.filter((v) => v !== x)];

  // ---------- tickets with attachments ----------
  const iss = ["Drive mapped to an old server name", "Faulty device driver", "Group policy is out of date", "Old entry in the DNS cache", "Corrupt system files", "Failing hard drive", "Expired user password", "Not enough memory"];
  const res = ["Map the drive to the new path", "Roll back the driver", "Run gpupdate /force and sign in again", "Run ipconfig /flushdns", "Run DISM with /RestoreHealth", "Reset the user's password", "Replace the hard drive", "Reinstall Windows"];
  const ver = ["net use", "Device Manager: driver version and date", "gpresult /r", "ping intranet", "sfc /scannow", "chkdsk /r", "winver"];
  const T = [
    ["a", "Drive S: has a red X", "Sales", "“Drive S: stopped working on Monday. My files on C: are fine. My coworkers with new laptops can open drive S:.”", "“Ổ S: không dùng được từ thứ Hai. File trên ổ C: vẫn bình thường. Đồng nghiệp dùng laptop mới thì mở được ổ S:.”",
      "netuse.txt", "C:\\> net use\nStatus        Local  Remote\n-----------------------------------------\nUnavailable   S:     \\\\oldfiles\\sales\n\nC:\\> ping newfiles\nReply from 10.0.0.25: time=1ms TTL=128\n\nIT note, Sunday: server oldfiles was replaced by newfiles.", 0,
      "Máy vẫn trỏ tới \\\\oldfiles, server đã được thay vào Chủ nhật. Laptop mới dùng được vì được map sang đường dẫn mới.", "Lệnh net use liệt kê các ổ đã map và trạng thái: phải thấy OK và \\\\newfiles.", "1.5"],
    ["b", "Blue screen twice today", "Design", "“Blue screens began this morning. It happens when I open my drawing program. Yesterday was fine.”", "“Sáng nay bắt đầu bị màn hình xanh, cứ mở phần mềm vẽ là bị. Hôm qua vẫn bình thường.”",
      "crash.txt", "Stop code : video driver stopped responding\nWhat failed: gfxdrv.sys\n\nDevice Manager, Display adapters\n  Driver version: 31.7    Driver date: yesterday\n  Previous version saved: 31.5\n\nMemory test: passed     Drive health: good", 1,
      "File lỗi là gfxdrv.sys, driver vừa cập nhật hôm qua. RAM và ổ đĩa đều tốt. Còn bản cũ 31.5 nên dùng Roll Back Driver.", "Kiểm tra lại phiên bản driver đã về 31.5, rồi mở phần mềm vẽ để chắc hết lỗi.", "3.1"],
    ["c", "I do not have the Marketing printers", "Marketing", "“I moved from Sales to Marketing last week. I still see the Sales wallpaper and printers. I never restart, I only close the lid.”", "“Tuần trước tôi chuyển từ Sales sang Marketing mà vẫn thấy hình nền và máy in của Sales. Tôi không bao giờ khởi động lại, chỉ gập máy.”",
      "policy.txt", "C:\\> gpresult /r\nLast time Group Policy was applied: 12 days ago\nThe user is a part of the following groups\n    Domain Users\n    Sales\n\nDirectory (server): this user is in group Marketing", 2,
      "Trên server đã đổi nhóm sang Marketing, nhưng máy áp dụng chính sách lần cuối từ 12 ngày trước. Đăng nhập lại để nhận nhóm mới.", "Lệnh gpresult /r cho biết chính sách và nhóm nào đang được áp dụng. gpupdate là để cập nhật, gpresult là để xem.", "1.5"],
    ["d", "Intranet shows the old page", "Finance", "“The intranet moved to a new server at 10:00. Everyone else sees the new page. I still get the old one, in every browser.”", "“Intranet chuyển sang server mới lúc 10:00. Mọi người đều thấy trang mới. Tôi vẫn ra trang cũ, trình duyệt nào cũng vậy.”",
      "names.txt", "C:\\> ping intranet\nPinging intranet.example.com [10.0.0.9]\n\nC:\\> nslookup intranet\nName:    intranet.example.com\nAddress: 10.0.0.30\n\nIT note, 10:00: intranet moved from 10.0.0.9 to 10.0.0.30", 3,
      "nslookup hỏi thẳng DNS server nên ra địa chỉ mới, còn ping dùng cache trên máy nên ra địa chỉ cũ. Vậy chỉ cần xoá cache DNS của máy.", "Ping lại theo tên, phải thấy 10.0.0.30. nslookup không dùng cache của Windows nên không chứng minh được.", "1.5"],
    ["e", "Settings closes by itself", "Warehouse", "“The Settings app and the Start menu close by themselves. It began after a power cut. My other programs work.”", "“Ứng dụng Settings và menu Start tự đóng. Bắt đầu từ sau lần mất điện. Chương trình khác vẫn chạy.”",
      "scan.txt", "C:\\> sfc /scannow\nWindows Resource Protection found corrupt files but was\nunable to fix some of them.\n\nDrive health: good     Bad sectors: 0\nMemory in use: 41%", 4,
      "sfc tìm thấy file hệ thống hỏng nhưng không sửa hết. DISM sửa kho file gốc mà sfc dùng để lấy bản tốt.", "Sau DISM thì chạy lại sfc /scannow, lần này nó phải sửa được hết.", "1.5"]
  ];
  const ansT = {}; let list = "", panels = "";
  T.forEach(([k, sub, dep, en, vi, file, body, i, why, vwhy, vobj], n) => {
    list += `<button type="button" class="sim-row" data-show="tk${k}"><b>${sub}</b><span>Ticket ${n + 1} · ${dep} 📎</span></button>`;
    panels += `<div class="sim-info" data-panel="tk${k}" hidden><h4>Ticket ${n + 1}: ${sub}</h4><p><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p><small>📎 ${file}</small><pre class="sim-log no-abbr">${body}</pre><div class="sim-form"><label>Issue {{s:i${k}}}</label><label>Resolution {{s:r${k}}}</label><label>Verify with {{s:v${k}}}</label></div></div>`;
    ansT["i" + k] = { label: `Ticket ${n + 1}, issue`, a: iss[i], opts: first(iss, iss[i]), why };
    ansT["r" + k] = { label: `Ticket ${n + 1}, resolution`, a: res[i], opts: first(res, res[i]) };
    ansT["v" + k] = { label: `Ticket ${n + 1}, verify`, obj: vobj, a: ver[i], opts: first(ver, ver[i]), why: vwhy };
  });
  SIMS.push({
    core: "Core 2", obj: "3.1", minutes: 9, title: "Five tickets with attachments",
    q: `<p>Click each ticket and read the attached output. Select the issue, the resolution, and the command or tool that <b>verifies</b> the fix. Some choices are not used.</p>`,
    vi: `<p>Bấm từng ticket và đọc file đính kèm. Chọn lỗi, cách xử lý, và lệnh hoặc công cụ để <b>kiểm chứng</b> là đã sửa xong. Có lựa chọn không dùng đến.</p>`,
    tabs: [{ name: "Tickets", html: `<div class="sim-md"><div class="sim-rows">${list}</div><div class="sim-detail"><p class="sim-info" data-panel="none">No ticket selected. <i>Bấm một ticket để xem.</i></p>${panels}</div></div>` }], answers: ansT
  });

  // ---------- inbox ----------
  const cls = ["Phishing", "Spam", "Legitimate"];
  const act = ["Report it to the security team", "Unsubscribe", "Open the attachment", "No further action", "Reply and ask for more details"];
  const clue = ["The sender's domain is misspelled", "A personal mail address asks for money and secrecy", "The attachment is a disc image, not a label", "The message comes from outside the company", "The message has no company logo"];
  const M = [
    ["a", "Your salary is on hold", "Payroll &lt;payroll@harb0r-foods.example&gt;", "", "<p>Dear employee,</p><p>We could not pay your salary. Confirm your bank details in the next 2 hours or the payment is cancelled.</p><p><u>https://portal.harbor-foods.example</u><br><small>Address when you point at the link: http://harbor-login.example/pay</small></p><p>Payroll Department</p>", 0, 0, 0, "Tên miền dùng số 0 thay chữ o (harb0r). Địa chỉ thật của liên kết khác chữ hiển thị, lại giục gấp và đòi thông tin ngân hàng."],
    ["b", "20% off knives this week", "ChefSupply &lt;news@chefsupply.example&gt;", "Signed by: chefsupply.example", "<p>Hello Anna,</p><p>Thank you for your order last year. This week, all kitchen knives are 20% off.</p><p><u>Shop now</u></p><p><small>You get this newsletter because you are a customer. <u>Unsubscribe</u></small></p>", 1, 1, null, "Quảng cáo hàng loạt từ công ty có thật mà bạn từng mua, chữ ký khớp tên miền. Phiền nhưng không lừa đảo. Với người gửi lạ thì đừng bấm Unsubscribe, vì sẽ xác nhận địa chỉ của bạn đang dùng."],
    ["c", "Mail server maintenance on Saturday", "IT Service Desk &lt;servicedesk@harbor-foods.example&gt;", "Signed by: harbor-foods.example", "<p>Hello all,</p><p>Email will be offline on Saturday from 22:00 to 23:30 for maintenance. You do not need to do anything.</p><p>Questions? Call the service desk at extension 4400.</p>", 2, 3, null, "Đúng tên miền công ty, có chữ ký, không liên kết, không đòi thông tin, và nói rõ là không cần làm gì."],
    ["d", "Quick favor, are you there?", "Sarah Clark, CEO &lt;sarah.clark.office@freemail.example&gt;", "External email", "<p>Anna,</p><p>I am in a meeting and cannot talk. Buy five gift cards of $200 for a client now and send me the codes. Keep this between us, it is a surprise.</p><p>Sarah</p>", 0, 0, 1, "Giả danh giám đốc bằng địa chỉ thư cá nhân, đòi thẻ quà tặng và giữ bí mật. Đây là business email compromise, một dạng lừa đảo nhắm vào nhân viên."],
    ["e", "Purchase order 5512 confirmed", "Orders &lt;orders@bluebay-fish.example&gt;", "Signed by: bluebay-fish.example · 📎 PO5512.pdf", "<p>Hello Anna,</p><p>Thank you for calling us this morning. Your order 5512 is attached: 40 kg of salmon, delivery on Thursday. Please check the quantities.</p><p>Your notes from today: <i>“09:10 called BlueBay Fish, order 5512, 40 kg salmon, they will email a confirmation.”</i></p>", 2, 2, null, "Bạn đang chờ thư này: số đơn, mặt hàng, số lượng đều khớp ghi chú. Chữ ký khớp tên miền và file là PDF. Thư từ bên ngoài không có nghĩa là lừa đảo."],
    ["f", "We could not deliver your parcel", "Express Delivery &lt;no-reply@parcel-track.example&gt;", "External email · 📎 label.pdf.iso", "<p>Dear customer,</p><p>Our driver missed you. Open the attached label, print it and take it to the post office today. After today we will destroy the parcel.</p>", 0, 0, 2, "File thật là .iso (đĩa ảo) giả làm .pdf, hay dùng để giấu malware. Không ghi mã đơn, chỉ gọi chung là customer và giục trong ngày."]
  ];
  const ansM = {}; let rows = "", mails = "";
  M.forEach(([k, sub, from, meta, body, c, a, cl, why], n) => {
    rows += `<button type="button" class="sim-row" data-show="ml${k}"><b>${sub}</b><span>${from.split(" &lt;")[0]}</span></button>`;
    mails += `<div class="sim-info" data-panel="ml${k}" hidden><div class="sim-mail"><div><b>From:</b> ${from}</div><div><b>Subject:</b> ${sub}</div><div><b>To:</b> anna.parker@harbor-foods.example</div>${meta ? `<div>${meta}</div>` : ""}</div><div class="sim-mailb">${body}</div><div class="sim-form"><label>Classification {{s:c${k}}}</label><label>Action {{s:a${k}}}</label>${cl == null ? "" : `<label>Strongest clue {{s:k${k}}}</label>`}</div></div>`;
    ansM["c" + k] = { label: `“${sub}”, classification`, a: cls[c], opts: first(cls, cls[c]), why };
    ansM["a" + k] = { label: `“${sub}”, action`, a: act[a], opts: first(act, act[a]) };
    if (cl != null) ansM["k" + k] = { label: `“${sub}”, clue`, a: clue[cl], opts: first(clue, clue[cl]) };
  });
  SIMS.push({
    core: "Core 2", obj: "2.5", minutes: 7, title: "Anna's inbox: phishing, spam or real?",
    q: `<p>Anna is a buyer at Harbor Foods (<b>harbor-foods.example</b>). Open every message. Classify it and select the action. Company rules:</p><ul><li>Report every phishing message.</li><li>For advertising from a real company, unsubscribe.</li><li>For real messages, do only what the message needs.</li></ul>`,
    vi: `<p>Anna là nhân viên mua hàng của Harbor Foods (<b>harbor-foods.example</b>). Mở từng thư, phân loại và chọn cách xử lý. Quy định công ty:</p><ul><li>Báo cáo mọi thư phishing.</li><li>Quảng cáo từ công ty có thật thì huỷ đăng ký.</li><li>Thư thật thì chỉ làm đúng việc thư cần.</li></ul>`,
    tabs: [{ name: "Inbox", html: `<div class="sim-md"><div class="sim-rows">${rows}</div><div class="sim-detail"><p class="sim-info" data-panel="none">No mail selected. <i>Bấm một thư để đọc.</i></p>${mails}</div></div>` }], answers: ansM
  });
})();
