// More scenario simulations (both cores) for objectives the first files do not cover. Load last. Engine: assets/sim.js.
// Written for this course. Do not paste real exam items in. The page sorts SIMS by core.
(function () {
  const INK = "#263445";
  const o = (label, a, wrong, why, obj, init) => ({ label, a, opts: [a, ...wrong], why, ...(obj ? { obj } : {}), ...(init ? { init } : {}) });
  const from = (list, a) => list.filter((x) => x !== a);
  const grid = (head, rows) => `<div class="sim-scroll"><table class="sim-grid"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const win = (t, b) => `<div class="sim-win"><div class="sim-win-t">${t}</div><div class="sim-win-b">${b}</div></div>`;
  const form = (rows) => `<div class="sim-form wide">${rows.map(([t, id]) => `<label>${t} {{s:${id}}}</label>`).join("")}</div>`;
  const tick = (en, vi) => `<p class="sim-ticket"><span class="en-t">${en}</span><span class="vi-t">${vi}</span></p>`;
  const say = (en, vi) => `<span class="en-t">${en}</span><span class="vi-t">${vi}</span>`;
  const card = (n, en, vi, rows, pic) => `<div class="sim-card">${pic || ""}<b>${n}</b><p>${say(en, vi)}</p>${rows.map(([t, id]) => `<small>${t}</small>{{s:${id}}}`).join("")}</div>`;

  // ---------- DHCP and DNS ----------
  const rec = ["A", "AAAA", "CNAME", "MX", "TXT"];
  SIMS.push({
    core: "Core 1", obj: "2.4", minutes: 7, title: "Coworking space: DHCP and DNS",
    q: `<p>A coworking space uses the network 192.168.40.0/24. Configure the DHCP server, then select the DNS record types.</p><ul><li>The first 20 addresses are for devices with static addresses. The router is .1 and the DNS server is .5.</li><li>Up to 150 visitors are online at once. Most stay for half a day.</li><li>The shared printer must always get the same address from the DHCP server.</li></ul>`,
    vi: `<p>Một không gian làm việc chung dùng mạng 192.168.40.0/24. Cấu hình DHCP server, rồi chọn loại bản ghi DNS.</p><ul><li>20 địa chỉ đầu dành cho thiết bị đặt địa chỉ tĩnh. Router là .1, DNS server là .5.</li><li>Cùng lúc có tới 150 khách. Đa số ở nửa ngày.</li><li>Máy in chung phải luôn nhận cùng một địa chỉ từ DHCP server.</li></ul>`,
    tabs: [
      { name: "DHCP server", html: win("DHCP · New scope", form([["Address pool", "pool"], ["Subnet mask", "mask"], ["Default gateway", "gw"], ["DNS server", "dns"], ["Lease time", "lease"], ["Shared printer", "prn"]])) },
      { name: "DNS zone", html: win("DNS · deskhub.example", `<div class="sim-scroll"><table class="sim-grid"><tr><th>Name</th><th>Type</th><th>Value</th></tr>${[["deskhub.example", "r0", "203.0.113.80"], ["deskhub.example", "r1", "2001:db8:40::80"], ["www", "r2", "deskhub.example"], ["deskhub.example", "r3", "10 mail.deskhub.example"], ["deskhub.example", "r4", "“v=spf1 include:mail.deskhub.example -all”"]].map(([n, id, v]) => `<tr><td>${n}</td><td>{{s:${id}}}</td><td>${v}</td></tr>`).join("")}</table></div>`) }
    ],
    answers: {
      pool: o("Address pool", "192.168.40.50 to 192.168.40.220", ["192.168.40.1 to 192.168.40.254", "192.168.40.50 to 192.168.40.150", "192.168.41.50 to 192.168.41.220", "169.254.0.1 to 169.254.255.254"], "171 địa chỉ, đủ cho 150 khách và không đụng 20 địa chỉ tĩnh. Dải .50–.150 chỉ có 101 địa chỉ. Dải .1–.254 sẽ cấp trùng địa chỉ của router."),
      mask: o("Subnet mask", "255.255.255.0", ["255.255.0.0", "255.0.0.0", "255.255.255.255", "0.0.0.0"], "/24 là 24 bit 1, tức 255.255.255.0.", "2.6"),
      gw: o("Default gateway", "192.168.40.1", ["192.168.40.5", "192.168.40.255", "192.168.40.0", "127.0.0.1"], "Gateway là router. .0 là địa chỉ mạng, .255 là broadcast.", "2.6"),
      dns: o("DNS server", "192.168.40.5", ["192.168.40.1", "192.168.40.255", "169.254.1.1", "0.0.0.0"], "Đề cho sẵn DNS server là .5."),
      lease: o("Lease time", "8 hours", ["8 days", "30 days", "1 year", "Never expires"], "Khách ở nửa ngày nên lease ngắn để địa chỉ được trả lại nhanh. Lease dài sẽ làm cạn pool."),
      prn: o("Shared printer", "Reservation with the printer's MAC address", ["Static address inside the pool", "Exclusion only", "Longer lease time for everyone", "APIPA address"], "Reservation gắn địa chỉ với MAC, nên máy vẫn dùng DHCP mà luôn nhận đúng một địa chỉ. Đặt tĩnh trong pool dễ bị trùng IP."),
      r0: o("Record 1, IPv4 address", "A", from(rec, "A"), "Tên → địa chỉ IPv4."),
      r1: o("Record 2, IPv6 address", "AAAA", from(rec, "AAAA"), "Tên → địa chỉ IPv6. Nhớ: IPv6 dài gấp 4 nên 4 chữ A."),
      r2: o("Record 3, www", "CNAME", from(rec, "CNAME"), "Bí danh: tên → một tên khác."),
      r3: o("Record 4, mail server", "MX", from(rec, "MX"), "MX chỉ mail server, có số ưu tiên đứng trước (10)."),
      r4: o("Record 5, SPF text", "TXT", from(rec, "TXT"), "SPF, DKIM, DMARC đều nằm trong bản ghi TXT, dùng để chống giả mạo email.")
    }
  });

  // ---------- virtualization and cloud ----------
  const net = ["Bridged", "NAT", "Host-only", "Virtual private network", "No network adapter"], cm = ["SaaS", "PaaS", "IaaS", "Private cloud", "On-premises server"], ch = ["Rapid elasticity", "Metered utilization", "High availability", "File synchronization", "Shared resources"];
  const vm = (n, os, c) => `<svg viewBox="0 0 200 100"><rect x="20" y="8" width="160" height="70" rx="5" fill="${c}" stroke="${INK}"/><text x="100" y="40" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${n}</text><text x="100" y="60" text-anchor="middle" font-size="13" fill="#fff">${os}</text><path d="M20 90h160" stroke="${INK}" stroke-width="6"/></svg>`;
  SIMS.push({
    core: "Core 1", obj: "4.1", minutes: 7, title: "One host, three virtual machines, and the cloud",
    q: `<p>A developer runs three virtual machines on one PC. Complete the host settings. Then match the company's cloud needs in the second tab.</p>`,
    vi: `<p>Một lập trình viên chạy ba máy ảo trên một PC. Hoàn thành cài đặt của máy host, rồi ghép nhu cầu cloud của công ty ở tab thứ hai.</p>`,
    tabs: [
      { name: "Virtual machines", html: `<p>Host PC: 8 cores, <b>32 GB</b> of memory. The host itself needs <b>8 GB</b>.</p><div class="sim-cards">${card("Old accounting app", "Unsupported Windows version. It shares files with the host, and must never touch the office network or the internet. Uses 4 GB.", "Bản Windows hết hỗ trợ. Trao đổi file với host, tuyệt đối không chạm vào mạng văn phòng hay Internet. Dùng 4 GB.", [["Network mode", "n1"]], vm("VM 1", "Old Windows", "#b2361f"))}${card("Linux test", "It downloads updates from the internet through the host's address. Nobody needs to connect to it. Uses 4 GB.", "Tải cập nhật từ Internet qua địa chỉ của host. Không ai cần kết nối vào. Dùng 4 GB.", [["Network mode", "n2"]], vm("VM 2", "Linux", "#e08a00"))}${card("Team web server", "Everyone in the office opens it. It needs its own address from the office DHCP server.", "Cả văn phòng truy cập. Cần địa chỉ riêng do DHCP của văn phòng cấp.", [["Network mode", "n3"], ["Most memory you can give it", "mem"]], vm("VM 3", "Web server", "#1668c7"))}</div>${form([["First start fails: “Hardware virtualization is not available.” Fix", "vt"], ["Before a risky update inside VM 3", "snap"]])}` },
      { name: "Cloud needs", html: form([["“We only want email in the browser. No servers, no installation.”", "s1"], ["“Our developers upload code. The provider runs the operating system and database.”", "s2"], ["“We rent virtual servers and install our own operating systems.”", "s3"], ["“On sale days we need ten servers, and one the next morning, automatically.”", "s4"], ["“The bill must follow the hours and storage that we really use.”", "s5"]]) }
    ],
    answers: {
      n1: o("VM 1, network mode", "Host-only", from(net, "Host-only"), "Host-only: chỉ nói chuyện với host, hợp cho hệ điều hành cũ dễ bị tấn công. No network adapter thì không chia sẻ file qua mạng với host được."),
      n2: o("VM 2, network mode", "NAT", from(net, "NAT"), "NAT: ra Internet bằng địa chỉ của host, bên ngoài không thấy máy ảo."),
      n3: o("VM 3, network mode", "Bridged", from(net, "Bridged"), "Bridged: máy ảo như một PC thật cắm vào mạng văn phòng, có IP riêng."),
      mem: o("VM 3, memory", "16 GB", ["8 GB", "24 GB", "32 GB", "64 GB"], "32 − 8 (host) − 4 − 4 = 16 GB."),
      vt: o("Hardware virtualization error", "Enable virtualization support in the UEFI/BIOS", ["Install a larger power supply", "Reinstall the guest operating system", "Change the network mode to NAT", "Format the drive as exFAT"], "Tính năng ảo hoá của CPU (Intel VT-x hoặc AMD-V) thường bị tắt sẵn trong UEFI/BIOS."),
      snap: o("Before a risky update", "Take a snapshot", ["Give it more cores", "Delete the other machines", "Change it to host-only", "Export the DHCP scope"], "Snapshot lưu trạng thái để quay lại trong vài giây. Snapshot không thay cho backup."),
      s1: o("Email in the browser", "SaaS", from(cm, "SaaS"), "Chỉ dùng phần mềm: SaaS.", "4.2"),
      s2: o("Upload code only", "PaaS", from(cm, "PaaS"), "Nhà cung cấp lo hệ điều hành và nền tảng, mình chỉ lo code: PaaS.", "4.2"),
      s3: o("Rent virtual servers", "IaaS", from(cm, "IaaS"), "Thuê hạ tầng, tự cài hệ điều hành: IaaS.", "4.2"),
      s4: o("Automatic growth and shrink", ch[0], from(ch, ch[0]), "Tăng giảm nhanh theo nhu cầu: rapid elasticity.", "4.2"),
      s5: o("Pay for real use", ch[1], from(ch, ch[1]), "Trả theo lượng dùng đo được: metered utilization.", "4.2")
    }
  });

  // ---------- phone setup ----------
  const ph = (t, inner) => `<svg viewBox="0 0 200 140"><rect x="62" y="2" width="76" height="136" rx="12" fill="#1b2430"/><rect x="67" y="10" width="66" height="118" rx="4" fill="#f4f7fb"/><text x="100" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="${INK}">${t}</text>${inner}</svg>`;
  const lines = (a) => a.map((s, i) => `<rect x="71" y="${34 + i * 21}" width="58" height="17" rx="3" fill="#dbe8f7"/><text x="100" y="${45.5 + i * 21}" text-anchor="middle" font-size="7.500" fill="${INK}">${s}</text>`).join("");
  SIMS.push({
    core: "Core 1", obj: "1.3", minutes: 6, title: "Set up a salesperson's phone",
    q: `<p>Kevin starts a new sales job and brings a personal phone. Complete each screen for the situation described.</p>`,
    vi: `<p>Kevin vừa nhận việc bán hàng và dùng điện thoại cá nhân. Hoàn thành từng màn hình theo tình huống.</p>`,
    tabs: [{ name: "Phone", html: `<div class="sim-cards">
      ${card("Mail account", "Mail must stay on the server and look the same on phone and laptop. The connection must be encrypted.", "Thư phải ở lại trên server, điện thoại và laptop thấy giống nhau. Kết nối phải được mã hoá.", [["Incoming protocol", "p1"], ["Incoming port", "p2"], ["Outgoing port", "p3"]], ph("Mail", lines(["Incoming", "Port", "Outgoing", "Port"])))}
      ${card("Car audio", "Bluetooth is on, pairing is on, and the phone has found “Car 88”.", "Đã bật Bluetooth, đã bật pairing, điện thoại đã tìm thấy “Car 88”.", [["Next step", "p4"]], ph("Bluetooth", lines(["On", "Car 88"])))}
      ${card("At the customer", "There is no Wi-Fi. The laptop needs the internet, and the phone has a good 5G signal.", "Không có Wi-Fi. Laptop cần Internet, còn điện thoại có sóng 5G tốt.", [["Turn on", "p5"]], ph("5G", lines(["Signal: good", "Wi-Fi: none"])))}
      ${card("Work trip abroad", "Kevin keeps the home number and needs a local data plan today. The only SIM tray is full.", "Kevin giữ số cũ và cần gói dữ liệu ở nước ngoài ngay hôm nay. Khay SIM duy nhất đã có thẻ.", [["Best choice", "p6"]], ph("Mobile plan", lines(["Home: active", "Add plan"])))}
      ${card("Company apps", "It is Kevin's own phone. The company must control and wipe only its own data.", "Đây là máy của Kevin. Công ty chỉ được quản lý và xoá dữ liệu của công ty.", [["Best choice", "p7"]], ph("Work", lines(["Mail", "Files", "Contacts"])))}
      ${card("Data limit", "The plan has 5 GB each month. Photos synchronize all day and use it up.", "Gói cước 5 GB mỗi tháng. Ảnh đồng bộ cả ngày làm hết dung lượng.", [["Setting", "p8"]], ph("Data", lines(["Used: 4.9 GB", "Photos: 4.1 GB"])))}</div>` }],
    answers: {
      p1: o("Incoming mail protocol", "IMAP", ["POP3", "SMTP", "SNMP", "FTP"], "IMAP giữ thư trên server và đồng bộ giữa các máy. POP3 tải về một máy."),
      p2: o("Incoming mail port", "993", ["143", "110", "995", "25"], "IMAP có mã hoá là 993. 143 là IMAP thường, 995 là POP3 có mã hoá.", "2.1"),
      p3: o("Outgoing mail port", "587", ["25", "110", "3389", "80"], "SMTP gửi thư từ ứng dụng, có mã hoá: 587. Cổng 25 dùng giữa các mail server.", "2.1"),
      p4: o("Bluetooth, next step", "Enter or confirm the PIN code", ["Turn Bluetooth off", "Test the connection", "Enable pairing again", "Install a SIM card"], "Thứ tự: bật Bluetooth → bật pairing → tìm thiết bị → nhập mã PIN → kiểm tra kết nối."),
      p5: o("Laptop internet", "Mobile hotspot", ["Airplane mode", "Location services", "NFC", "Wi-Fi calling"], "Hotspot chia sẻ mạng di động cho laptop qua Wi-Fi."),
      p6: o("Travel data plan", "Add an eSIM", ["Replace the battery", "Factory reset the phone", "Turn on NFC", "Use a hotspot from the same phone"], "eSIM thêm gói cước bằng phần mềm, không cần khay SIM trống, và giữ được số cũ."),
      p7: o("Company apps on a personal phone", "MDM with a separate work profile", ["Full company control of the phone", "Give the account password to the manager", "Send company files by text message", "Root the phone"], "BYOD: MDM tạo vùng làm việc riêng, công ty chỉ xoá vùng đó, không đụng dữ liệu cá nhân."),
      p8: o("Photo synchronization", "Synchronize over Wi-Fi only", ["Turn off the screen lock", "Delete the mail account", "Turn on roaming", "Lower the screen brightness"], "Giới hạn đồng bộ dữ liệu lớn qua Wi-Fi để không vượt gói cước.")
    }
  });

  // ---------- permissions ----------
  const pm = ["Full control", "Modify", "Read", "Write only", "No access"];
  SIMS.push({
    core: "Core 2", obj: "2.2", minutes: 7, title: "Who can do what in the Projects folder?",
    q: `<p>The folder D:\\Projects on a server is shared as \\\\studio\\Projects. Read the three tables, then select the <b>effective</b> access of each person. Also choose the correct setting for two changes.</p>`,
    vi: `<p>Thư mục D:\\Projects trên server được chia sẻ thành \\\\studio\\Projects. Đọc ba bảng, rồi chọn quyền <b>thực tế</b> của từng người. Sau đó chọn cách làm đúng cho hai thay đổi.</p>`,
    tabs: [
      { name: "Folder properties", html: `<div class="sim-two"><div>${win("Sharing · Share permissions", grid(["Group", "Allow"], [["Designers", "Change"], ["Managers", "Read"], ["Interns", "Change"]]))}</div><div>${win("Security · NTFS permissions", grid(["Group", "Allow", "Deny"], [["Designers", "Modify", ""], ["Managers", "Full control", ""], ["Interns", "Read", ""], ["Blocked users", "", "Full control"]]))}</div></div>${win("Users and groups", grid(["User", "Groups"], [["Alex", "Designers"], ["Ben", "Interns"], ["Carol", "Managers"], ["David", "Designers, Blocked users"], ["Grace", "Designers, Interns"]]))}` },
      { name: "Effective access", html: form([["Alex opens the share from a laptop", "e1"], ["Ben opens the share from a laptop", "e2"], ["Carol opens the share from a laptop", "e3"], ["Carol signs in at the server and opens D:\\Projects", "e4"], ["David opens the share from a laptop", "e5"], ["Grace signs in at the server and opens D:\\Projects", "e6"], ["Only Managers may open the new subfolder D:\\Projects\\Salaries", "e7"], ["You copy a file into D:\\Projects. Its permissions will be", "e8"]]) }
    ],
    answers: {
      e1: o("Alex, network", "Modify", from(pm, "Modify"), "Qua mạng: lấy cái chặt hơn giữa share (Change) và NTFS (Modify). Hai mức này tương đương."),
      e2: o("Ben, network", "Read", from(pm, "Read"), "Share cho Change nhưng NTFS chỉ Read, lấy cái chặt hơn: Read."),
      e3: o("Carol, network", "Read", from(pm, "Read"), "NTFS Full control nhưng share chỉ Read, nên qua mạng chỉ còn Read."),
      e4: o("Carol, at the server", "Full control", from(pm, "Full control"), "Ngồi tại máy thì share không có tác dụng, chỉ tính NTFS. Dễ nhầm: local = chỉ NTFS."),
      e5: o("David, network", "No access", from(pm, "No access"), "Deny thắng Allow, dù Designers có quyền Modify."),
      e6: o("Grace, at the server", "Modify", from(pm, "Modify"), "Tại máy: chỉ NTFS, và quyền Allow từ nhiều nhóm được cộng dồn: Modify + Read = Modify."),
      e7: o("Private subfolder", "Disable inheritance, then remove the other groups", ["Hide the folder", "Rename the folder", "Remove Carol from Managers", "Change the share to Full control"], "Thư mục con thừa kế quyền của cha. Muốn riêng thì ngắt thừa kế rồi bỏ các nhóm khác. Ẩn thư mục không phải là bảo mật."),
      e8: o("Copied file", "Inherited from D:\\Projects", ["The same as in the old folder", "Full control for everyone", "Read for everyone", "None until you restart"], "File được copy vào thì nhận quyền của thư mục đích. Chỉ khi move trong cùng một volume mới giữ quyền cũ.")
    }
  });

  // ---------- Windows installation ----------
  SIMS.push({
    core: "Core 2", obj: "1.2", minutes: 6, title: "Install Windows 11 on a new workstation",
    q: `<p>Prepare a new workstation with an empty <b>4 TB</b> SSD. It needs Windows 11, one large system volume, a company <b>domain</b> and <b>BitLocker</b>. Correct the firmware, answer the setup questions, then plan two other jobs.</p>`,
    vi: `<p>Chuẩn bị một máy trạm mới có SSD <b>4 TB</b> còn trống. Máy cần Windows 11, một volume hệ thống lớn, vào <b>domain</b> của công ty và dùng <b>BitLocker</b>. Sửa cài đặt firmware, trả lời các câu hỏi khi cài, rồi lên kế hoạch cho hai việc khác.</p>`,
    tabs: [
      { name: "Firmware setup", html: `<div class="sim-bios no-abbr"><b>FIRMWARE SETUP</b></div>` + form([["Boot mode", "f1"], ["TPM 2.0", "f2"], ["Secure Boot", "f3"], ["First boot device (the installer is on a USB drive)", "f4"]]) },
      { name: "Windows Setup", html: win("Windows Setup", form([["Edition (lowest one that meets the needs)", "w1"], ["Partition style", "w2"], ["File system of the system volume", "w3"]])) },
      { name: "Other jobs", html: form([["40 identical PCs need the same Windows and programs by Monday", "j1"], ["An old Windows 10 PC must become Windows 11 and keep its programs and files", "j2"], ["Before you start that old PC", "j3"]]) }
    ],
    answers: {
      f1: o("Boot mode", "UEFI", ["Legacy", "Legacy, network only", "UEFI with legacy support first", "Disabled"], "Windows 11 yêu cầu UEFI, và ổ GPT cũng cần UEFI để khởi động.", "", "Legacy"),
      f2: o("TPM 2.0", "Enabled", ["Disabled"], "Windows 11 bắt buộc TPM 2.0, và BitLocker cất khoá trong đó.", "", "Disabled"),
      f3: o("Secure Boot", "Enabled", ["Disabled"], "Chặn boot loader không có chữ ký, cũng là yêu cầu của Windows 11.", "", "Disabled"),
      f4: o("First boot device", "USB drive", ["Empty SSD", "Network card", "DVD drive", "Memory card reader"], "Bộ cài nằm trên USB nên phải khởi động từ USB trước. Cài xong thì trả lại SSD.", "", "Empty SSD"),
      w1: o("Windows edition", "Pro", ["Home", "Enterprise", "Home in S mode", "Windows Server"], "Home không vào domain được và không quản lý BitLocker. Pro là bản thấp nhất đủ cả hai.", "1.3"),
      w2: o("Partition style", "GPT", ["MBR", "FAT32", "Dynamic RAID", "ISO"], "MBR chỉ dùng được tối đa 2 TB và 4 phân vùng chính. Ổ 4 TB và UEFI thì phải GPT."),
      w3: o("File system", "NTFS", ["FAT32", "exFAT", "ext4", "APFS"], "NTFS có quyền file, mã hoá, nén. ext4 là của Linux, APFS của macOS.", "1.1"),
      j1: o("40 identical PCs", "Deploy one image over the network", ["Clean install by hand on each PC", "Repair installation", "Recovery partition of each PC", "In-place upgrade on each PC"], "Nhiều máy giống nhau thì dùng image deployment, kết hợp khởi động qua mạng."),
      j2: o("Keep programs and files", "In-place upgrade", ["Clean install", "Image deployment", "Format and restore documents", "Boot from a Linux USB drive"], "In-place upgrade giữ chương trình, file và cài đặt. Clean install xoá sạch."),
      j3: o("Before the upgrade", "Back up the files and check hardware and program compatibility", ["Turn off the TPM", "Convert the drive to MBR", "Delete the user's profile", "Remove the domain"], "Luôn backup và kiểm tra tương thích trước khi nâng cấp.")
    }
  });

  // ---------- Linux ----------
  SIMS.push({
    core: "Core 2", obj: "1.9", minutes: 8, title: "Linux web server: nobody can upload",
    q: `<p>The web shop runs on a Linux server. Customers cannot upload pictures and the server is slow. Investigate in the terminal (type <code>help</code>), then complete the report.</p>`,
    vi: `<p>Cửa hàng web chạy trên server Linux. Khách không tải ảnh lên được và server chậm. Điều tra bằng terminal (gõ <code>help</code>), rồi điền báo cáo.</p>`,
    terms: { sh: { prompt: "support@web01:~$ ", bash: 1, help: ["cat /etc/os-release", "df -h", "du -sh /var/*", "ls -l", "ls -l /srv/shop", "top", "ip addr", "clear"], cmds: [
      [/^cat \/etc\/os-release$/, 'NAME="Ubuntu"\nVERSION="24.04 LTS"\nID_LIKE=debian'],
      [/^df( -h)?$/, "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda2        50G   47G  3.0G  94% /\n/dev/sdb1       200G   20G  180G  10% /srv"],
      [/^du( -sh)? \/var(\/\*?)?$/, "1.2G   /var/cache\n2.1G   /var/lib\n 36G   /var/log\n4.0K   /var/tmp"],
      [/^ls -la?$/, "-rw-r--r-- 1 support support  812 Dec 20 09:14 cleanup.sh\n-rw-r--r-- 1 support support 1204 Dec 11 16:02 notes.txt"],
      [/^ls -la? \/srv\/shop\/?$/, "drwxr-xr-x 5 www-data www-data 4096 Dec  1 10:00 pages\ndrwxr-xr-x 2 root     root     4096 Dec 21 22:40 uploads"],
      [/^ls$/, "cleanup.sh  notes.txt"],
      [/^top$/, "  PID USER      %CPU %MEM COMMAND\n 4121 www-data  98.7 12.4 thumbnailer\n  870 mysql      2.1  9.0 mysqld\n  655 www-data   1.3  1.1 apache2\n    1 root       0.0  0.1 systemd"],
      [/^ip( addr| a| address)$/, "2: eth0: state UP\n    inet 192.168.60.14/24 brd 192.168.60.255"]] } },
    tabs: [
      { name: "Terminal", html: `${tick("Note from the web team: the web server program runs as the user <b>www-data</b>. Yesterday evening an administrator created the uploads folder again.", "Ghi chú của nhóm web: chương trình web server chạy bằng người dùng <b>www-data</b>. Tối qua một quản trị viên đã tạo lại thư mục uploads.")}{{t:sh}}` },
      { name: "Report", html: form([["Server address", "l1"], ["What uses most of the space on /", "l2"], ["Why uploads fail", "l3"], ["Command that repairs uploads", "l4"], ["Command that ends the busy process", "l5"], ["cleanup.sh gives “Permission denied”. Command that lets it run", "l6"], ["Command that installs updates on this system", "l7"]]) }
    ],
    answers: {
      l1: o("Server address", "192.168.60.14", ["192.168.60.255", "192.168.60.1", "127.0.0.1", "192.168.60.24"], "ip addr, dòng inet. .255 là broadcast."),
      l2: o("Space on /", "Log files in /var/log", ["Web pages in /srv", "The package cache", "The home folder", "The swap file"], "df cho biết / đầy 94%, du cho biết /var/log chiếm 36 GB. df xem cả ổ, du xem từng thư mục."),
      l3: o("Why uploads fail", "The folder belongs to root, so www-data cannot write", ["The /srv drive is full", "The network is down", "The web server program is not running", "The folder does not exist"], "ls -l: uploads thuộc root root, quyền drwxr-xr-x, chỉ chủ mới được ghi. /srv còn trống 180 GB."),
      l4: o("Repair uploads", "sudo chown www-data:www-data /srv/shop/uploads", ["sudo chmod 777 /srv/shop", "sudo rm -r /srv/shop/uploads", "sudo passwd www-data", "sudo mv /srv/shop/uploads /tmp"], "chown đổi chủ sở hữu, giống thư mục pages. chmod 777 mở cho mọi người ghi, chạy được nhưng mất an toàn."),
      l5: o("End the busy process", "sudo kill 4121", ["sudo kill 870", "sudo rm thumbnailer", "sudo reboot 4121", "ps 4121"], "top: thumbnailer, PID 4121, 98,7% CPU. PID 870 là cơ sở dữ liệu, đừng tắt nhầm."),
      l6: o("Let the script run", "chmod u+x cleanup.sh", ["chown root cleanup.sh", "cat cleanup.sh", "cp cleanup.sh /tmp", "grep x cleanup.sh"], "File là -rw-r--r--, không có quyền x (execute). Dấu nhắc cho biết bạn chính là chủ file nên không cần sudo."),
      l7: o("Install updates", "sudo apt update && sudo apt upgrade", ["sudo dnf upgrade", "sudo chkdsk /f", "sudo df upgrade", "sudo man apt"], "Ubuntu thuộc họ Debian nên dùng apt. dnf là của họ Red Hat, Fedora.")
    }
  });

  // ---------- backups ----------
  const sets = ["Sunday full + Monday, Tuesday and Wednesday", "Sunday full + Wednesday", "Wednesday only", "Sunday full only", "Monday, Tuesday and Wednesday, without the full"];
  SIMS.push({
    core: "Core 2", obj: "4.3", minutes: 6, title: "Thursday 10:00: the drive is dead",
    q: `<p>Two offices make a full backup every Sunday night. Office A makes an <b>incremental</b> backup on the other nights, and Office B a <b>differential</b>. On Thursday at 10:00 a drive fails in both offices.</p>`,
    vi: `<p>Hai văn phòng đều backup full vào tối Chủ nhật. Các tối khác, văn phòng A chạy <b>incremental</b>, văn phòng B chạy <b>differential</b>. 10:00 sáng thứ Năm, cả hai nơi hỏng ổ đĩa.</p>`,
    tabs: [
      { name: "Backup calendar", html: grid(["Office", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday 10:00"], [["<b>A</b>", "Full, 400 GB", "Incremental, 8 GB", "Incremental, 7 GB", "Incremental, 9 GB", "<b class='r'>Drive failed</b>"], ["<b>B</b>", "Full, 400 GB", "Differential, 8 GB", "Differential, 15 GB", "Differential, 24 GB", "<b class='r'>Drive failed</b>"]]) + `<h4>Where Office A keeps copies</h4>${grid(["Copy", "Media", "Place"], [["Work files", "Server drive", "Office A"], ["Backup 1", "Backup disk", "Office A, server room"], ["Backup 2", "Tape", "Office A, manager's desk"]])}` },
      { name: "Recovery plan", html: form([["Office A must restore, in order", "b1"], ["Office B must restore, in order", "b2"], ["Work that both offices lose", "b3"], ["Office A: Wednesday's backup contains the changes since", "b4"], ["Office B: Wednesday's backup contains the changes since", "b5"], ["Office with fewer steps to restore", "b6"], ["To follow the 3-2-1 rule, Office A must", "b7"], ["To know that the backups really work", "b8"], ["In the grandfather-father-son plan, the monthly full backup is the", "b9"]]) }
    ],
    answers: {
      b1: o("Office A, restore set", sets[0], from(sets, sets[0]), "Incremental: cần bản full và TẤT CẢ các bản incremental sau đó, đúng thứ tự."),
      b2: o("Office B, restore set", sets[1], from(sets, sets[1]), "Differential: chỉ cần bản full và bản differential MỚI NHẤT."),
      b3: o("Lost work", "Changes made since Wednesday night", ["Changes made since Sunday night", "Nothing", "The whole week", "Changes made since Tuesday night"], "Bản cuối là tối thứ Tư, nên chỉ mất phần làm sau đó."),
      b4: o("Incremental, changes since", "The last backup of any type (Tuesday)", ["The last full backup (Sunday)", "The first of the month", "Monday only", "The last restore"], "Incremental: thay đổi từ lần backup gần nhất, bất kể loại nào. Vì vậy mỗi tối đều nhỏ."),
      b5: o("Differential, changes since", "The last full backup (Sunday)", ["The last backup of any type (Tuesday)", "The first of the month", "Monday only", "The last restore"], "Differential: thay đổi từ bản full, nên phình dần 8 → 15 → 24 GB. Mẹo: Differential tính từ full, chữ F."),
      b6: o("Fewer restore steps", "Office B", ["Office A", "The same number", "Neither can restore", "It depends on the network"], "B chỉ 2 bước, A cần 4 bước. Đổi lại, backup mỗi tối của A nhanh hơn."),
      b7: o("3-2-1 rule", "Keep one copy at another location", ["Buy a faster server drive", "Delete the tape", "Make full backups every hour", "Encrypt the server drive"], "Đã có 3 bản và 2 loại phương tiện, nhưng tất cả nằm trong cùng văn phòng: thiếu 1 bản offsite."),
      b8: o("Check the backups", "Restore sample files regularly", ["Read the job's file name", "Look at the backup size once a year", "Wait for a failure", "Rename the backups"], "Chỉ có khôi phục thử mới chứng minh được backup dùng được."),
      b9: o("Monthly backup", "Grandfather", ["Father", "Son", "Mother", "Differential"], "Son = hằng ngày, father = hằng tuần, grandfather = hằng tháng.")
    }
  });

  // ---------- disposal and safety ----------
  const des = ["Overwrite every sector, then verify", "Use the manufacturer's secure erase command", "Shred the drive", "Degauss the drive", "Delete the files and empty the Recycle Bin"];
  const dpic = (k) => k === "hdd" ? `<svg viewBox="0 0 200 110"><rect x="55" y="6" width="90" height="98" rx="5" fill="#c6ccd3" stroke="${INK}" stroke-width="2"/><circle cx="100" cy="48" r="34" fill="#f4f6f8" stroke="${INK}"/><circle cx="100" cy="48" r="8" fill="${INK}"/><path d="M136 92L108 56" stroke="${INK}" stroke-width="6"/></svg>`
    : k === "ssd" ? `<svg viewBox="0 0 200 110"><rect x="50" y="20" width="100" height="70" rx="5" fill="#30343a"/><text x="100" y="62" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">SSD</text></svg>`
    : k === "tape" ? `<svg viewBox="0 0 200 110"><rect x="40" y="18" width="120" height="76" rx="5" fill="#44546a"/><circle cx="75" cy="56" r="20" fill="#c6ccd3"/><circle cx="125" cy="56" r="20" fill="#c6ccd3"/></svg>`
    : k === "bat" ? `<svg viewBox="0 0 200 110"><rect x="45" y="30" width="110" height="68" rx="4" fill="#1b2430"/><rect x="60" y="18" width="18" height="12" fill="#d2452c"/><rect x="122" y="18" width="18" height="12" fill="#8d99a6"/><text x="100" y="70" text-anchor="middle" font-size="15" fill="#fff" font-weight="700">Lead-acid</text></svg>`
    : `<svg viewBox="0 0 200 110"><path d="M40 60q20-30 60-20t60 10q14 34-40 36t-80-26z" fill="#30343a"/><circle cx="52" cy="92" r="4" fill="#30343a"/><circle cx="150" cy="30" r="3" fill="#30343a"/><circle cx="168" cy="84" r="4" fill="#30343a"/></svg>`;
  SIMS.push({
    core: "Core 2", obj: "2.9", minutes: 6, title: "The retirement room: old drives, batteries and spilled toner",
    q: `<p>You clear a storage room. For each item select the best method. A drive that will be <b>used again</b> must still work afterward.</p>`,
    vi: `<p>Bạn dọn một phòng kho. Với mỗi món, chọn cách xử lý tốt nhất. Ổ đĩa <b>còn dùng lại</b> thì sau khi xử lý phải vẫn hoạt động.</p>`,
    tabs: [{ name: "Storage room", html: `<div class="sim-cards">${card("Hard disk for a school", "Working HDD with old customer files. It will be donated.", "HDD còn chạy, có file khách hàng cũ. Sẽ đem tặng.", [["Method", "x1"]], dpic("hdd"))}${card("SSD for a coworker", "Working SSD. Another employee will use it.", "SSD còn chạy. Một nhân viên khác sẽ dùng lại.", [["Method", "x2"]], dpic("ssd"))}${card("Failed SSD, medical data", "It no longer starts, so no command can reach it. Nobody may ever read it.", "Không còn nhận nữa nên không chạy lệnh nào được. Không ai được phép đọc lại.", [["Method", "x3"]], dpic("ssd"))}${card("Box of 60 old backup tapes", "Magnetic tapes, not used again. You need one fast method that needs no tape drive.", "Băng từ, không dùng lại. Cần một cách nhanh, không cần đầu đọc băng.", [["Method", "x4"]], dpic("tape"))}${card("UPS battery", "It no longer holds a charge.", "Không còn giữ điện.", [["Disposal", "x5"]], dpic("bat"))}${card("Toner on the floor", "Black powder next to a printer.", "Bột đen cạnh máy in.", [["Clean with", "x6"], ["Read first", "x7"]], dpic("toner"))}</div>${form([["An outside company shreds the drives. Proof you must receive", "x8"]])}` }],
    answers: {
      x1: o("HDD to donate", des[0], from(des, des[0]), "Ghi đè toàn bộ thì dữ liệu mất mà ổ vẫn dùng được. Degauss làm hỏng luôn HDD. Xoá file thì khôi phục lại được."),
      x2: o("SSD to reuse", des[1], from(des, des[1]), "SSD có vùng dự phòng mà ghi đè không chạm tới, nên dùng lệnh secure erase của hãng."),
      x3: o("Failed SSD", des[2], from(des, des[2]), "Phá huỷ vật lý. Degauss dùng từ trường, không có tác dụng với SSD vì SSD không lưu bằng từ."),
      x4: o("Backup tapes", "Degauss them", ["Use secure erase", "Rename the files on them", "Put them in normal trash", "Wash them with water"], "Từ trường mạnh xoá cả hộp băng rất nhanh. Degauss chỉ dùng cho phương tiện từ: HDD và băng."),
      x5: o("UPS battery", "Take it to a hazardous waste or battery recycling center", ["Put it in normal trash", "Burn it", "Open it and empty the acid", "Keep it under a desk"], "Pin chì-axit là chất thải nguy hại, xử lý theo quy định địa phương.", "4.5"),
      x6: o("Toner spill", "A vacuum made for toner (ESD-safe)", ["A normal home vacuum", "Hot water", "Compressed air", "A dry hand"], "Bột toner mịn lọt qua lọc máy hút bụi thường và gây tĩnh điện. Khí nén thổi bột bay khắp phòng, nước nóng làm toner chảy dính.", "4.5"),
      x7: o("Safety information", "The material safety data sheet (MSDS)", ["The printer's warranty", "The acceptable use policy", "The network diagram", "The end-user license"], "MSDS ghi cách xử lý, bảo quản, sơ cứu với hoá chất.", "4.5"),
      x8: o("Proof of destruction", "Certificate of destruction", ["A photo of the truck", "The purchase receipt of the drives", "A verbal promise", "The drive's box"], "Bên thứ ba phải cấp chứng nhận tiêu huỷ, thường kèm số serial.")
    }
  });

  // ---------- phone security ----------
  const apps = ["Turbo Cleaner", "Company Mail", "Maps", "Camera", "Bank"];
  SIMS.push({
    core: "Core 2", obj: "3.3", minutes: 6, title: "A phone that acts strangely",
    q: `<p>An employee's Android phone shows advertisements on the home screen, gets hot, and uses a lot of data. Look at the screens, then select the cause and the actions.</p>`,
    vi: `<p>Điện thoại Android của một nhân viên hiện quảng cáo ngay màn hình chính, nóng máy và tốn nhiều dữ liệu. Xem các màn hình, rồi chọn nguyên nhân và cách xử lý.</p>`,
    tabs: [
      { name: "Apps and data", html: grid(["App", "Data this week", "Battery", "Permissions", "Installed from"], [["Turbo Cleaner", "18.2 GB", "61%", "Contacts, messages, display over other apps", "File from a website"], ["Company Mail", "0.4 GB", "6%", "Contacts", "App store"], ["Maps", "0.3 GB", "5%", "Location", "App store"], ["Camera", "0 GB", "3%", "Camera", "System"], ["Bank", "0.1 GB", "1%", "Camera", "App store"]]) },
      { name: "Security settings", html: grid(["Setting", "Now"], [["Screen lock", "None"], ["Install unknown apps", "Allowed for the browser"], ["Developer options, USB debugging", "On"], ["System update", "Available, 5 months old"], ["Rooted", "No"], ["Backup of contacts and photos", "Yesterday"]]) },
      { name: "Report", html: form([["App that causes the problem", "m1"], ["How it got on the phone", "m2"], ["First action", "m3"], ["Setting to turn off so that it cannot happen again", "m4"], ["The advertisements return after you remove the app. Next step", "m5"], ["Best screen lock", "m6"], ["Next week the phone is stolen. First action by IT", "m7"]]) }
    ],
    answers: {
      m1: o("Problem app", apps[0], from(apps, apps[0]), "18,2 GB dữ liệu, 61% pin, quyền hiện đè lên ứng dụng khác: app dọn máy giả là kiểu malware quen thuộc."),
      m2: o("How it got in", "Sideloaded from a website", ["From the official app store", "It came with the system", "By a system update", "Through the SIM card"], "Cột Installed from ghi là file từ trang web, tức là cài ngoài cửa hàng (sideload, file APK)."),
      m3: o("First action", "Turn on airplane mode to disconnect it", ["Sign in to the bank app", "Buy a larger data plan", "Give the app more permissions", "Restore yesterday's backup"], "Cách ly trước để ngừng gửi dữ liệu ra ngoài, rồi mới gỡ app."),
      m4: o("Setting to turn off", "Install unknown apps", ["System updates", "Backup of contacts", "Location for Maps", "Screen lock"], "Chặn cài từ nguồn ngoài. USB debugging cũng nên tắt, nhưng app này vào qua trình duyệt.", "2.8"),
      m5: o("Malware returns", "Factory reset, then restore only the data", ["Reduce the brightness", "Hide the advertisements", "Replace the battery", "Root the phone"], "Gỡ mà vẫn còn thì khôi phục cài đặt gốc. Backup hôm qua có danh bạ và ảnh, chỉ lấy lại dữ liệu, không cài lại app lạ."),
      m6: o("Screen lock", "PIN of six or more digits, plus fingerprint", ["Swipe", "None, for speed", "PIN 1234", "A pattern in the shape of an L"], "Sinh trắc tiện, PIN dài làm lớp dự phòng.", "2.8"),
      m7: o("Stolen phone", "Remote wipe", ["Wait two weeks", "Send a text message to the thief", "Turn off the company's Wi-Fi", "Delete the user's account at the bank"], "Xoá từ xa qua MDM để bảo vệ dữ liệu công ty.", "2.8")
    }
  });

  SIMS.sort((a, b) => a.core.localeCompare(b.core));  // Core 1 first; the sort is stable
})();
