// Core 1 performance-based practice for tests/pbq-core1.html, in the formats of assets/pbq.js.
// Scope follows the V15 outline: no 6-step troubleshooting order, no 7-step laser process (not on 220-1201),
// no port forwarding or wireless security settings (those are 220-1202).
window.PBQ_C1 = [
  { type: "place", obj: "3.2", title: "Identify the connectors",
    q: "Drag the correct name onto each connector drawing. Some names are not used.",
    vi: "Kéo đúng tên vào từng hình đầu nối. Có tên không dùng đến.",
    chips: ["RJ11", "USB-C"],
    slots: [
      { fig: "hdmi", a: "HDMI" }, { fig: "displayport", a: "DisplayPort" }, { fig: "dvi", a: "DVI" }, { fig: "vga", a: "VGA" },
      { fig: "ftype", a: "F-type" }, { fig: "molex", a: "Molex" }, { fig: "rj45", a: "RJ45" },
      { fig: "lc", a: "LC" }, { fig: "sc", a: "SC" }, { fig: "st", a: "ST" }
    ],
    why: "Một góc vát là DisplayPort, hai góc vát là HDMI. F-type là đầu đồng trục có ren, Molex là đầu nguồn 4 chân. Cáp quang: LC nhỏ có lẫy, SC vuông đẩy-kéo, ST tròn vặn khoá." },

  { type: "place", obj: "3.4", reuse: true, title: "Choose the RAID level",
    q: "Drag the BEST RAID level onto each requirement. A level can be used more than once.",
    vi: "Kéo RAID phù hợp NHẤT vào từng yêu cầu. Một RAID có thể dùng nhiều lần.",
    chips: [],
    slots: [
      { label: "Video scratch disk: maximum speed, the data can be lost", vi: "Ổ tạm dựng video: nhanh nhất, mất dữ liệu cũng được", a: "RAID 0" },
      { label: "Two drives: an exact copy on each drive", vi: "Hai ổ: mỗi ổ giữ một bản sao y hệt", a: "RAID 1" },
      { label: "Three drives: striping with one parity block per row", vi: "Ba ổ: chia dải, mỗi hàng một khối parity", a: "RAID 5" },
      { label: "Six drives: the array must survive two failed drives at once, with the most usable capacity", vi: "Sáu ổ: phải chịu được hỏng hai ổ cùng lúc, dung lượng dùng được nhiều nhất", a: "RAID 6" },
      { label: "Database on four drives: survive one failure, best write performance", vi: "Cơ sở dữ liệu trên 4 ổ: chịu được hỏng 1 ổ, ghi nhanh nhất", a: "RAID 10" }
    ],
    why: "RAID 0 không dự phòng. RAID 1 mirror. RAID 5 một parity, RAID 6 hai parity. RAID 10 không phải tính parity nên ghi nhanh." },

  { type: "config", obj: "3.4", device: "Storage Manager · usable capacity", title: "Calculate RAID capacity",
    q: "Select the usable capacity of each array.",
    vi: "Chọn dung lượng dùng được của từng mảng.",
    fields: [
      { label: "RAID 0, three 2 TB drives", vi: "RAID 0, ba ổ 2 TB", opts: ["6 TB", "4 TB", "2 TB", "3 TB"] },
      { label: "RAID 1, two 1 TB drives", vi: "RAID 1, hai ổ 1 TB", opts: ["1 TB", "2 TB", "0.5 TB", "3 TB"] },
      { label: "RAID 5, five 4 TB drives", vi: "RAID 5, năm ổ 4 TB", opts: ["16 TB", "12 TB", "20 TB", "8 TB"] },
      { label: "RAID 6, five 4 TB drives", vi: "RAID 6, năm ổ 4 TB", opts: ["12 TB", "16 TB", "20 TB", "8 TB"] },
      { label: "RAID 10, four 2 TB drives", vi: "RAID 10, bốn ổ 2 TB", opts: ["4 TB", "6 TB", "8 TB", "2 TB"] }
    ],
    why: "RAID 0: cộng hết. RAID 1 và RAID 10: còn một nửa. RAID 5: mất 1 ổ. RAID 6: mất 2 ổ." },

  { type: "place", obj: "3.2", title: "Choose the cable",
    q: "Drag the correct cable or interface onto each requirement. Some choices are not used.",
    vi: "Kéo đúng loại cáp hoặc giao tiếp vào từng yêu cầu. Có lựa chọn không dùng đến.",
    chips: ["Cat 6", "USB 2.0"],
    slots: [
      { label: "10 Gbps over copper to a switch 90 meters away", vi: "10 Gbps qua cáp đồng tới switch cách 90 m", a: "Cat 6A" },
      { label: "Network cable through the air-handling space above a drop ceiling", vi: "Cáp mạng đi qua khoang thông gió trên trần thả", a: "Plenum" },
      { label: "A fiber link between two sites 20 km apart", vi: "Đường cáp quang giữa hai địa điểm cách nhau 20 km", a: "Single-mode fiber" },
      { label: "Low-cost fiber between two rooms in one building", vi: "Cáp quang giá rẻ giữa hai phòng trong một toà nhà", a: "Multimode fiber" },
      { label: "From the wall outlet to a cable modem", vi: "Từ ổ tường tới cable modem", a: "RG-6 coaxial" },
      { label: "A 40 Gbps dock over one USB-C port", vi: "Dock 40 Gbps qua một cổng USB-C", a: "Thunderbolt 4" }
    ],
    why: "Cat 6 chạy 10 Gbps chỉ khoảng 55 m nên phải dùng Cat 6A. Single-mode đi xa, multimode đi gần. USB 2.0 chỉ 480 Mbps." },

  { type: "place", obj: "3.5", title: "Motherboard and BIOS decisions",
    q: "Drag the correct choice onto each requirement. Some choices are not used.",
    vi: "Kéo đúng lựa chọn vào từng yêu cầu. Có lựa chọn không dùng đến.",
    chips: ["ECC", "Boot order"],
    slots: [
      { label: "Stop changes to BIOS settings, but let the PC boot with no password", vi: "Chặn đổi cài đặt BIOS nhưng máy vẫn khởi động không cần mật khẩu", a: "Supervisor password" },
      { label: "Require a password before the PC will boot at all", vi: "Phải có mật khẩu thì máy mới khởi động", a: "User password" },
      { label: "Block unsigned boot loaders at startup", vi: "Chặn boot loader không có chữ ký khi khởi động", a: "Secure Boot" },
      { label: "A chip on one PC's motherboard that stores BitLocker keys", vi: "Chip trên bo mạch của một máy, lưu khoá BitLocker", a: "TPM" },
      { label: "One network device that protects keys for many servers", vi: "Một thiết bị mạng bảo vệ khoá cho nhiều server", a: "HSM" },
      { label: "The smallest common board, with one expansion slot", vi: "Bo mạch phổ biến nhỏ nhất, có một khe mở rộng", a: "Mini-ITX" },
      { label: "A square board with up to four expansion slots", vi: "Bo mạch vuông, tối đa bốn khe mở rộng", a: "MicroATX" }
    ],
    why: "Supervisor khoá màn hình cài đặt, user khoá việc khởi động. Secure Boot kiểm tra chữ ký. TPM theo từng máy, HSM phục vụ nhiều máy." },

  { type: "place", obj: "2.1", title: "Match ports and protocols",
    q: "Drag the correct protocol onto each port. Some protocols are not used.",
    vi: "Kéo đúng giao thức vào từng cổng. Có giao thức không dùng đến.",
    chips: ["Telnet", "SMTP"],
    slots: [
      { label: "TCP 22", a: "SSH" }, { label: "TCP/UDP 53", a: "DNS" }, { label: "TCP 389", a: "LDAP" },
      { label: "TCP 443", a: "HTTPS" }, { label: "TCP 445", a: "SMB" }, { label: "TCP 3389", a: "RDP" }
    ],
    why: "Telnet là cổng 23, SMTP là cổng 25." },

  { type: "place", obj: "2.8", title: "Choose the network tool",
    q: "Drag the correct tool onto each task. Some tools are not used.",
    vi: "Kéo đúng công cụ vào từng việc. Có công cụ không dùng đến.",
    chips: ["Loopback plug"],
    slots: [
      { label: "Find which unlabeled cable at the patch panel goes to office 214", vi: "Tìm sợi cáp không nhãn ở patch panel nối tới phòng 214", a: "Toner probe" },
      { label: "Confirm that a new patch cable has no open or crossed wires", vi: "Xác nhận cáp mới không đứt, không đảo dây", a: "Cable tester" },
      { label: "Seat wires into a patch panel and trim them", vi: "Nhấn dây vào patch panel và cắt phần thừa", a: "Punchdown tool" },
      { label: "Attach an RJ45 plug to a cable", vi: "Bấm đầu RJ45 vào cáp", a: "Crimper" },
      { label: "Copy all traffic on a link to a packet analyzer", vi: "Sao chép mọi lưu lượng trên đường truyền tới máy bắt gói", a: "Network tap" },
      { label: "Find the least crowded wireless channel", vi: "Tìm kênh không dây ít đông nhất", a: "Wi-Fi analyzer" }
    ],
    why: "Toner probe tìm đầu kia của sợi cáp, cable tester kiểm tra cáp đã có hai đầu. Network tap xử lý lưu lượng, không dò cáp." },

  { type: "config", obj: "2.6", device: "Network printer · IPv4 settings", title: "Configure a static address",
    q: "The SOHO router is 192.168.1.1 and also provides DNS. On this network the first three numbers of an address identify the network. Its DHCP pool is 192.168.1.100 to 192.168.1.200. Configure the printer with a static address that can never conflict with the pool.",
    vi: "Router SOHO là 192.168.1.1, đồng thời cung cấp DNS. Trong mạng này, ba số đầu của địa chỉ xác định mạng. Pool DHCP từ 192.168.1.100 đến 192.168.1.200. Đặt địa chỉ tĩnh cho máy in sao cho không bao giờ trùng với pool.",
    fields: [
      { label: "IP address", vi: "Địa chỉ IP", opts: ["192.168.1.50", "192.168.1.150", "192.168.2.50", "169.254.1.50"] },
      { label: "Subnet mask", vi: "Mặt nạ mạng con", opts: ["255.255.255.0", "255.255.0.0", "255.0.0.0", "255.255.255.255"] },
      { label: "Default gateway", vi: "Cổng mặc định", opts: ["192.168.1.1", "192.168.1.50", "192.168.1.255", "8.8.8.8"] },
      { label: "DNS server", vi: "Máy chủ DNS", opts: ["192.168.1.1", "192.168.1.255", "169.254.1.1", "255.255.255.0"] }
    ],
    why: ".150 nằm trong pool, 192.168.2.x khác mạng, 169.254.x.x là APIPA. Ba số đầu là mạng nên mask là 255.255.255.0. Gateway và DNS ở đây đều là router, không phải địa chỉ của chính máy in." },

  { type: "config", obj: "2.2", device: "Wireless access point · radio settings", title: "Configure the wireless bands",
    q: "A scan shows neighboring networks on 2.4 GHz channels 1 and 11. An old scanner supports only 2.4 GHz. New laptops in the same room need the highest speed.",
    vi: "Bản quét cho thấy mạng lân cận ở kênh 1 và 11 của băng 2.4 GHz. Máy quét cũ chỉ hỗ trợ 2.4 GHz. Laptop mới cùng phòng cần tốc độ cao nhất.",
    fields: [
      { label: "2.4 GHz channel", vi: "Kênh 2.4 GHz", opts: ["6", "1", "3", "11"] },
      { label: "Band for the old scanner", vi: "Băng tần cho máy quét cũ", opts: ["2.4 GHz", "5 GHz", "6 GHz"] },
      { label: "Band for the new laptops", vi: "Băng tần cho laptop mới", opts: ["5 GHz", "2.4 GHz"] }
    ],
    why: "Ba kênh không chồng lấn của 2.4 GHz là 1, 6, 11, nên kênh 6 còn trống. Băng 5 GHz nhanh hơn nhưng đi gần hơn." },

  { type: "place", obj: "5.5", title: "Diagnose the network symptom",
    q: "Drag the MOST likely cause onto each symptom. Some causes are not used.",
    vi: "Kéo nguyên nhân MOST likely vào từng triệu chứng. Có nguyên nhân không dùng đến.",
    chips: ["Duplicate MAC address"],
    slots: [
      { label: "The PC has the address 169.254.30.4 and reaches nothing", vi: "PC có địa chỉ 169.254.30.4, không truy cập được gì", a: "No DHCP server reached" },
      { label: "Ping to 8.8.8.8 works, but websites do not open by name", vi: "Ping 8.8.8.8 được nhưng không mở được website bằng tên", a: "DNS failure" },
      { label: "The PC reaches its own subnet, but nothing outside it", vi: "PC tới được subnet của mình nhưng không ra ngoài được", a: "Wrong default gateway" },
      { label: "Ping varies between 20 ms and 300 ms and calls sound choppy", vi: "Ping dao động 20–300 ms, cuộc gọi bị giật", a: "Jitter" },
      { label: "A switch port goes up and down many times per minute", vi: "Cổng switch lên xuống nhiều lần mỗi phút", a: "Port flapping" },
      { label: "Wi-Fi drops whenever the microwave runs", vi: "Wi-Fi rớt mỗi khi bật lò vi sóng", a: "Interference" }
    ],
    why: "169.254 là DHCP. Có IP mà không có tên là DNS. Không ra ngoài subnet là gateway. Dao động là jitter, chậm đều là latency." },

  { type: "place", obj: "5.1", title: "Fix the PC hardware problem",
    q: "Drag the BEST action onto each symptom. Some actions are not used.",
    vi: "Kéo cách xử lý TỐT NHẤT vào từng triệu chứng. Có cách không dùng đến.",
    chips: ["Run chkdsk /r"],
    slots: [
      { label: "Random reboots, and capacitors on the board have bulging tops", vi: "Tự khởi động lại, tụ trên bo mạch phồng đỉnh", a: "Replace the motherboard" },
      { label: "Date, time, and BIOS settings are lost every time it is unplugged", vi: "Mất ngày giờ và cài đặt BIOS mỗi lần rút điện", a: "Replace the CMOS battery" },
      { label: "Several applications crash and blue screens appear at random", vi: "Nhiều ứng dụng crash, màn hình xanh xuất hiện ngẫu nhiên", a: "Run Windows Memory Diagnostic" },
      { label: "The CPU reaches 98 °C and slows itself down", vi: "CPU lên 98 °C và tự giảm tốc", a: "Check the cooler and thermal paste" },
      { label: "No fans or lights, and the outlet is known good", vi: "Quạt và đèn không chạy, ổ điện chắc chắn tốt", a: "Test with a power supply tester" }
    ],
    why: "Tụ phồng trên bo mạch thì thay bo mạch. Nghi RAM thì dùng mdsched, còn chkdsk kiểm tra ổ đĩa. CPU tự giảm tốc là thermal throttling." },

  { type: "order", obj: "5.2", title: "Recover a RAID 5 array",
    q: "A RAID 5 status page shows the array as degraded because drive 3 has failed, and users can still open files. Put the steps in order. Some steps are not used.",
    vi: "Trang trạng thái báo mảng RAID 5 degraded vì ổ số 3 đã hỏng, người dùng vẫn mở được file. Xếp các bước theo thứ tự. Có bước không dùng đến.",
    steps: ["Back up the important data", "Replace the failed drive", "Rebuild the array", "Verify the array status"],
    extra: ["Format all the drives", "Convert the array to RAID 0"],
    why: "Degraded là hết dự phòng, nên sao lưu trước. Thay ổ, rebuild, rồi mới kiểm tra trạng thái ở cuối. Không format, vì sẽ mất dữ liệu đang còn dùng được." },

  { type: "place", obj: "5.6", title: "Fix the printer problem",
    q: "Drag the BEST answer onto each symptom. Some answers are not used.",
    vi: "Kéo đáp án TỐT NHẤT vào từng triệu chứng. Có đáp án không dùng đến.",
    chips: ["Duplexing assembly"],
    slots: [
      { label: "LASER: a black vertical line in the same place on every page", vi: "LASER: vạch đen dọc ở cùng một chỗ trên mọi trang", a: "Replace the drum" },
      { label: "LASER: toner rubs off on your finger", vi: "LASER: lấy tay quẹt là toner trôi", a: "Replace the fuser" },
      { label: "INKJET: white streaks through the text", vi: "Máy in phun: vệt trắng xuyên qua chữ", a: "Clean the print head" },
      { label: "Paper is loaded, but no sheets are pulled from the tray", vi: "Giấy đã nạp nhưng không tờ nào được kéo khỏi khay", a: "Replace the pickup roller" },
      { label: "Several sheets feed at once, even with dry, fanned paper", vi: "Kéo nhiều tờ một lúc dù giấy khô và đã xoè", a: "Check the separation pad" },
      { label: "Jobs are stuck in the Windows queue and cannot be deleted", vi: "Lệnh in kẹt trong hàng đợi Windows, không xoá được", a: "Restart the print spooler" }
    ],
    why: "Máy laser không có print head: vạch dọc lặp lại là drum. Print head là của máy in phun." },

  { type: "order", obj: "5.6", title: "Clear a paper jam",
    q: "A laser printer reports a paper jam. Put the steps in order.",
    vi: "Máy in laser báo kẹt giấy. Xếp các bước theo thứ tự.",
    steps: ["Read the error message on the printer", "Power off the printer", "Let the fuser cool down", "Open the access doors", "Pull the paper out along the paper path", "Check for torn pieces", "Close the doors and print a test page"],
    why: "Fuser rất nóng nên phải tắt máy và chờ nguội. Kéo giấy theo chiều đi của giấy, rồi kiểm tra mảnh rách còn sót." },

  { type: "place", obj: "5.3", title: "Fix the display or mobile problem",
    q: "Drag the BEST action onto each symptom. Some actions are not used.",
    vi: "Kéo cách xử lý TỐT NHẤT vào từng triệu chứng. Có cách không dùng đến.",
    chips: ["Update the display driver"],
    slots: [
      { label: "Monitor says 'No signal'; the PC is on and the cable is firmly seated", vi: "Màn hình báo 'No signal'; PC đang chạy, cáp đã cắm chắc", a: "Check the input source" },
      { label: "Strong green tint, and a VGA pin looks bent", vi: "Hình ám xanh lá rõ, một chân VGA có vẻ bị cong", a: "Replace the video cable" },
      { label: "Laptop image is visible only with a flashlight", vi: "Màn hình laptop chỉ thấy hình khi rọi đèn pin", a: "Replace the backlight" },
      { obj: "5.4", label: "Phone charges only at an angle; a second cable and charger behave the same", vi: "Điện thoại chỉ sạc khi giữ nghiêng; cáp và củ sạc thứ hai cũng vậy", a: "Inspect the charging port" },
      { obj: "5.4", label: "The back of a phone is bulging and the case no longer closes", vi: "Mặt lưng điện thoại phồng lên, vỏ không còn khít", a: "Stop using it and replace the battery" }
    ],
    why: "'No signal' thì xem input trước. Đã đổi cáp vẫn lỗi thì là cổng. Pin phồng nguy hiểm, phải ngừng dùng và thay ngay." },

  { type: "place", obj: "4.1", title: "Virtualization and cloud",
    q: "Drag the correct term onto each description. Some terms are not used.",
    vi: "Kéo đúng thuật ngữ vào từng mô tả. Có thuật ngữ không dùng đến.",
    chips: ["Private cloud"],
    slots: [
      { label: "A hypervisor installed directly on server hardware", vi: "Hypervisor cài trực tiếp trên phần cứng server", a: "Type 1 hypervisor" },
      { label: "A desktop application that runs virtual machines on Windows", vi: "Ứng dụng trên máy bàn chạy máy ảo trong Windows", a: "Type 2 hypervisor" },
      { obj: "4.2", label: "Rent virtual servers and manage the operating systems yourself", vi: "Thuê server ảo và tự quản lý hệ điều hành", a: "IaaS" },
      { obj: "4.2", label: "Deploy code without managing the operating system", vi: "Triển khai code mà không quản lý hệ điều hành", a: "PaaS" },
      { obj: "4.2", label: "Open company email in a browser; the provider manages everything", vi: "Mở email công ty trên trình duyệt; nhà cung cấp lo mọi thứ", a: "SaaS" },
      { obj: "4.2", label: "Keep some systems on site and others in a public cloud", vi: "Giữ một số hệ thống tại chỗ, số khác trên public cloud", a: "Hybrid cloud" },
      { obj: "4.2", label: "Resources grow automatically during a holiday sale", vi: "Tài nguyên tự tăng trong đợt giảm giá dịp lễ", a: "Rapid elasticity" }
    ],
    why: "Type 1 chạy trực tiếp trên phần cứng, Type 2 chạy trên hệ điều hành. IaaS: bạn lo hệ điều hành. PaaS: bạn lo code. SaaS: bạn chỉ dùng." },

  { type: "place", obj: "1.3", title: "Mobile connections",
    q: "Drag the correct technology onto each need. Some technologies are not used.",
    vi: "Kéo đúng công nghệ vào từng nhu cầu. Có công nghệ không dùng đến.",
    chips: ["Infrared"],
    slots: [
      { label: "Pay by tapping a phone on a terminal", vi: "Thanh toán bằng cách chạm điện thoại vào máy", a: "NFC" },
      { label: "Connect a wireless headset within about 10 meters", vi: "Kết nối tai nghe không dây trong khoảng 10 m", a: "Bluetooth" },
      { obj: "1.2", label: "Share a phone's cellular data with a laptop over Wi-Fi", vi: "Chia sẻ dữ liệu di động của điện thoại cho laptop qua Wi-Fi", a: "Mobile hotspot" },
      { label: "Enforce passcodes and remotely wipe company phones", vi: "Bắt buộc đặt mật mã và xoá từ xa điện thoại công ty", a: "MDM" },
      { obj: "1.2", label: "Connect a laptop to monitors and a keyboard through one connection at the desk", vi: "Nối laptop với màn hình và bàn phím qua một kết nối tại bàn làm việc", a: "Docking station" }
    ],
    why: "NFC chỉ vài cm, Bluetooth khoảng 10 m. Hotspot chia sẻ dữ liệu di động. MDM do công ty quản lý thiết bị." }
];
