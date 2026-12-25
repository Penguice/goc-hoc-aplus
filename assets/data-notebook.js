// What the learner should copy into their paper notebook, per lesson (used by notebook.js).
// rows = exact text of <td class="port"> cells to highlight · lines = the "📝 Ghi vào sổ" summary. "⚠" = easy to mix up.
window.NOTEBOOK = {
  "0001": {
    rows: ["20, 21", "22", "23", "25", "53", "67/68", "80", "110", "143", "137–139", "443", "445", "389", "3389"],
    lines: [
      "20/21 FTP · 22 SSH (cả SFTP) · 23 Telnet · 25 SMTP (gửi mail)",
      "53 DNS · 67/68 DHCP (UDP) · 80 HTTP · 443 HTTPS",
      "110 POP3 · 143 IMAP (nhận mail)",
      "137–139 NetBIOS · 445 SMB (chia sẻ file) · 389 LDAP (thư mục người dùng) · 3389 RDP",
      "⚠ 445 = SMB, 389 = LDAP. Rất hay bị đảo",
      "Bản an toàn thay bản cũ: Telnet 23 → SSH 22 · HTTP 80 → HTTPS 443",
      "TCP: có kết nối, chắc chắn tới nơi · UDP: không kết nối, nhanh (DNS, DHCP)"
    ]
  },
  "0002": {
    rows: ["A", "AAAA", "CNAME", "MX", "TXT", "SPF", "DKIM", "DMARC", "Exclusion", "Reservation", "Lease", "VLAN", "VPN"],
    lines: [
      "Bản ghi DNS: A = IPv4 · AAAA = IPv6 · CNAME = tên phụ · MX = máy chủ mail · TXT = văn bản",
      "Chống giả mạo mail (đều là TXT): SPF = server nào được gửi · DKIM = chữ ký số · DMARC = xử lý khi lỗi",
      "DHCP 4 bước DORA: Discover → Offer → Request → Acknowledge",
      "Scope = dải IP cấp · exclusion = chừa ra · reservation = luôn đúng IP cho một MAC · lease = thời hạn thuê",
      "VLAN: chia một switch thành nhiều mạng riêng · VPN: đường hầm mã hoá qua Internet"
    ]
  },
  "0003": {
    rows: ["2.4 GHz", "5 GHz", "6 GHz", "802.11ac", "802.11ax", "802.11be", "RFID", "NFC", "Syslog", "NTP", "AAA", "UTM", "Load balancer", "Proxy server", "SCADA / ICS"],
    lines: [
      "2.4 GHz: xa, xuyên tường, chậm, kênh không chồng 1 · 6 · 11 · 5 GHz: nhanh, gần · 6 GHz: Wi-Fi 6E, Wi-Fi 7",
      "Wi-Fi 5 = 802.11ac · Wi-Fi 6/6E = 802.11ax · Wi-Fi 7 = 802.11be",
      "NFC: vài cm, thanh toán · RFID: thẻ, kho hàng · Bluetooth: ghép đôi, khoảng 10 m",
      "Syslog: gom log về một chỗ · NTP: đồng bộ giờ · AAA: xác thực, phân quyền, ghi nhận",
      "UTM: tường lửa tất cả trong một · load balancer: chia tải nhiều server · proxy: đi web thay người dùng, lọc, cache",
      "SCADA/ICS, legacy, embedded: thường không vá được → tách riêng mạng"
    ]
  },
  "0004": {
    rows: ["Router", "Switch", "Access point", "Firewall", "ONT", "PoE", "PoE+", "PoE++", "10.x.x.x", "172.16–31", "192.168", "Gateway", "DNS server",
           "Punchdown tool", "Cable tester", "Toner probe", "Loopback plug", "Wi-Fi analyzer", "Network tap"],
    lines: [
      "Router: nối các mạng khác nhau · switch: nối máy trong một mạng (theo MAC) · access point: cho Wi-Fi vào mạng có dây",
      "PoE 15.4 W · PoE+ 30 W · PoE++ 60–100 W",
      "IP riêng: 10.x.x.x · 172.16 – 172.31.x.x · 192.168.x.x · 169.254.x.x (APIPA) = không nhận được DHCP",
      "Bốn thông số để ra Internet: IP · subnet mask · gateway · DNS",
      "⚠ Cable tester: kiểm cáp đã bấm hai đầu (chân 1 → chân 1) · toner probe: dò đầu kia của cáp trong tường",
      "Loopback plug: thử cổng · Wi-Fi analyzer: kênh, nhiễu · network tap: sao chép lưu lượng",
      "Punchdown tool: patch panel, keystone · crimper: bấm đầu RJ45"
    ]
  },
  "0005": {
    rows: ["TN", "IPS", "VA", "OLED", "Cat 5e", "Cat 6", "Cat 6A", "Plenum-rated", "Single-mode", "Multimode", "USB 2.0", "USB 3.0", "Thunderbolt",
           "HDMI", "DisplayPort", "RJ11", "RJ45", "F-type", "ST", "SC", "LC", "Molex"],
    lines: [
      "TN: nhanh, góc nhìn hẹp · IPS: màu đẹp, góc rộng · VA: tương phản cao · OLED: đen thật, có thể burn-in",
      "Cat 5e: 1 Gbps · Cat 6: 10 Gbps tới khoảng 55 m · Cat 6A: 10 Gbps tới 100 m · plenum: đi trên trần, cháy ít khói độc",
      "Cáp quang single-mode: rất xa · multimode: gần, rẻ hơn",
      "⚠ Đầu quang: ST tròn, xoay khoá · SC vuông, đẩy vào · LC nhỏ, có lẫy kẹp",
      "⚠ F-type: đồng trục có ren (modem cáp) · RJ11: điện thoại · RJ45: mạng",
      "USB 2.0: 480 Mbps · USB 3.0: 5 Gbps · ⚠ Thunderbolt 3/4: 40 Gbps qua đầu USB-C",
      "⚠ Molex: đầu nguồn 4 chân đời cũ (quạt, ổ cũ)"
    ]
  },
  "0006": {
    rows: ["DIMM", "SO-DIMM", "ECC", "Kênh", "NVMe", "M.2", "RAID 0", "RAID 1", "RAID 5", "RAID 6", "RAID 10"],
    lines: [
      "DIMM: desktop · SO-DIMM: laptop · ECC: tự sửa lỗi bộ nhớ, dùng cho server",
      "Dual channel: lắp cặp thanh giống nhau vào đúng khe cùng màu",
      "SATA chậm hơn NVMe (chạy trên PCIe) · M.2 là kích cỡ, có thể là SATA hoặc NVMe",
      "⚠ RAID 0 = chia dải, KHÔNG dự phòng, dung lượng = tổng các ổ · tối thiểu 2 ổ",
      "⚠ RAID 1 = sao y (mirror), dung lượng = 1 ổ · tối thiểu 2 ổ",
      "RAID 5: chịu hỏng 1 ổ, dung lượng = n − 1 ổ, tối thiểu 3 · RAID 6: chịu hỏng 2 ổ, n − 2, tối thiểu 4",
      "⚠ RAID 10 = mirror rồi chia dải, dung lượng = một nửa · tối thiểu 4 ổ",
      "Ví dụ 4 ổ × 2 TB: RAID 0 = 8 TB · RAID 5 = 6 TB · RAID 6 = 4 TB · RAID 10 = 4 TB"
    ]
  },
  "0007": {
    rows: ["ATX", "microATX", "mini-ITX", "PCIe", "Socket", "x86 · x64", "ARM", "Boot options", "Secure Boot", "TPM", "HSM", "Thermal paste"],
    lines: [
      "Kích cỡ bo mạch: ATX lớn nhất > microATX > mini-ITX nhỏ nhất",
      "PCIe x16: card đồ hoạ · PCIe x1: card nhỏ (mạng, âm thanh)",
      "x64: CPU Intel, AMD cho PC · ARM: tiết kiệm điện, điện thoại, máy Mac mới",
      "⚠ TPM: chip trên bo mạch giữ khoá BitLocker · HSM: thiết bị riêng quản lý khoá cho server",
      "Secure Boot: chỉ chạy bootloader có chữ ký · Boot options: thứ tự khởi động",
      "Tháo tản nhiệt CPU ra là phải bôi lại keo tản nhiệt",
      "Sai ngày giờ sau mỗi lần tắt máy → thay pin CMOS"
    ]
  },
  "0008": {
    rows: ["20+4 chân", "Redundant", "Modular", "Công suất", "Secured print", "Badging", "Laser", "Inkjet", "Thermal", "Impact"],
    lines: [
      "Nguồn: đầu bo mạch 20+4 chân · modular: chỉ cắm dây cần dùng · redundant: hai bộ nguồn, hỏng một vẫn chạy",
      "Chọn công suất lớn hơn tổng các linh kiện, có dư",
      "Secured print: phải nhập PIN hoặc quẹt thẻ (badging) tại máy mới in ra",
      "Laser: thay toner, maintenance kit (fuser, roller), calibrate, vệ sinh",
      "Inkjet: thay mực, căn chỉnh, vệ sinh đầu phun (print head)",
      "Thermal: giấy nhiệt, vệ sinh đầu in · Impact: thay ruy băng, giấy liên tục",
      "⚠ Laser không có print head; print head là của máy in phun"
    ]
  },
  "0009": {
    rows: ["Docking station", "Port replicator", "Tethering · hotspot", "BYOD", "Type 1", "Type 2", "VDI", "Containers", "IaaS", "PaaS", "SaaS",
           "Public", "Private", "Hybrid", "Community", "Metered utilization", "Elasticity", "Multitenancy"],
    lines: [
      "⚠ IaaS: thuê máy ảo, tự lo hệ điều hành · PaaS: nền tảng để chạy code · SaaS: dùng phần mềm qua web (Microsoft 365)",
      "Hypervisor Type 1: chạy thẳng trên phần cứng (ESXi, Hyper-V) · Type 2: chạy trên Windows/macOS (VirtualBox)",
      "Cloud public · private · hybrid (trộn hai loại) · community (nhiều tổ chức chung nhu cầu)",
      "⚠ Elasticity: tự tăng giảm theo tải · metered: dùng bao nhiêu trả bấy nhiêu · multitenancy: nhiều khách chung hạ tầng",
      "VDI: desktop chạy trên server · container: đóng gói ứng dụng, dùng chung kernel",
      "Docking station: thêm cổng, sạc, màn hình · port replicator: chỉ nhân cổng",
      "BYOD: máy cá nhân → MDM, tách dữ liệu công ty"
    ]
  },
  "0010": {
    rows: ["No power", "POST beeps", "Overheating", "Burning smell", "Capacitor swelling", "Proprietary crash screens", "Inaccurate date/time",
           "Grinding · clicking", "S.M.A.R.T. failure", "Bootable device not found", "RAID failure"],
    lines: [
      "Bíp lặp lại lúc khởi động → thường là RAM · không lên nguồn → dây, ổ cắm, kiểm tra PSU bằng PSU tester",
      "⚠ Tụ phồng → hỏng bo mạch · sai ngày giờ mỗi lần bật → pin CMOS",
      "Quá nóng, tự tắt → bụi, quạt, keo tản nhiệt · mùi khét → tắt máy ngay, kiểm tra nguồn",
      "Ổ kêu lạch cạch, S.M.A.R.T. báo lỗi → sao lưu ngay lập tức rồi thay ổ",
      "Bootable device not found → thứ tự boot, cáp ổ, ổ hỏng",
      "⚠ mdsched: kiểm tra RAM · chkdsk: kiểm tra ổ",
      "⚠ RAID degraded: vẫn chạy → sao lưu, thay ổ hỏng, rebuild",
      "Màn hình lỗi: BSOD (Windows) · pinwheel (macOS) · kernel panic (Linux)"
    ]
  },
  "0011": {
    rows: ["Burned-out bulb", "Intermittent projector shutdown", "Dead pixels", "Display burn-in", "Swollen battery", "Liquid damage",
           "Cursor drift / touch calibration", "External interference", "Jitter", "Port flapping", "Lines down the printed pages", "Garbled print",
           "Toner not fusing to paper", "Faded print", "Paper not feeding", "Multipage misfeed", "Speckling on printed pages", "Double/echo images"],
    lines: [
      "Máy chiếu tắt chập chờn → quá nóng (bụi, quạt) · hình tối dần → bóng đèn sắp hỏng",
      "Pin phồng → ngừng dùng ngay, thay pin, không đâm thủng",
      "Jitter: độ trễ không đều → gọi VoIP bị rè · port flapping: cổng switch lên xuống liên tục",
      "Laser: vạch dọc lặp lại → drum · chạm tay bị nhoè → fuser · in mờ → sắp hết toner · bóng mờ lặp lại → drum",
      "⚠ Không kéo được tờ nào → pickup roller · kéo nhiều tờ một lúc → multipage misfeed (giấy ẩm, separation pad)",
      "Chữ in ra loạn ký tự → sai driver",
      "⚠ Máy in phun có vệt trắng → vệ sinh print head"
    ]
  },
  "0012": {
    rows: ["NTFS", "FAT32", "exFAT", "ext4", "APFS", "End-of-life (EOL)", "Clean install", "Upgrade", "Image deployment", "Zero-touch deployment",
           "Repair installation", "Third-party drivers", "MBR", "GPT", "Domain vs workgroup", "Remote Desktop", "RAM tối đa (64-bit)", "BitLocker", "Windows 11"],
    lines: [
      "NTFS: Windows, phân quyền, mã hoá · FAT32: mỗi file ≤ 4 GB · exFAT: USB dùng chung Windows và Mac · ext4: Linux · APFS: Mac",
      "⚠ Upgrade: lên phiên bản mới, giữ dữ liệu · update: bản vá · clean install: xoá sạch cài mới",
      "Image deployment: một bản chuẩn cho nhiều máy · zero-touch: máy tự cấu hình khi nối mạng · PXE: khởi động qua mạng",
      "MBR: ổ ≤ 2 TB, 4 phân vùng chính, BIOS · GPT: ổ > 2 TB, 128 phân vùng, UEFI",
      "Cài không thấy ổ sau RAID controller → load driver của hãng",
      "Home: chỉ workgroup, không BitLocker, không gpedit, không làm máy chủ Remote Desktop, RAM 128 GB",
      "Pro: domain, BitLocker, Remote Desktop host, RAM 2 TB · ⚠ Pro for Workstations và Enterprise: RAM 6 TB",
      "Windows 11 cần: TPM 2.0 · UEFI + Secure Boot · 4 GB RAM · 64 GB ổ"
    ]
  },
  "0013": {
    rows: ["Startup", "eventvwr.msc", "diskmgmt.msc", "devmgmt.msc", "lusrmgr.msc", "perfmon.msc", "msinfo32.exe", "resmon.exe", "msconfig.exe",
           "ipconfig", "ping · tracert", "pathping", "netstat", "nslookup", "net use", "net user", "chkdsk", "diskpart", "robocopy", "winver",
           "gpupdate · gpresult", "sfc", "Internet Options", "Programs and Features", "Network and Sharing Center", "Sound", "Indexing Options",
           "Hide extensions", "Fast startup", "USB selective suspend", "Ease of Access", "Privacy"],
    lines: [
      "⚠ msconfig: Safe boot · msinfo32: xem BIOS, RAM · eventvwr: log lỗi · devmgmt: driver · diskmgmt: phân vùng, ký tự ổ",
      "Task Manager: xem nhanh → resmon: chi tiết từng tiến trình → perfmon: ghi số liệu dài hạn",
      "⚠ nslookup: hỏi DNS · hostname: tên máy · netstat: kết nối, cổng đang mở",
      "⚠ tracert: liệt kê chặng · pathping: chặng + % mất gói (path trước, ping sau)",
      "⚠ gpupdate /force: áp dụng chính sách · gpresult /r: xem chính sách",
      "net use: ánh xạ ổ mạng · net user: tài khoản · sfc /scannow: sửa file Windows · chkdsk /r: sửa ổ",
      "Thêm /? sau lệnh để xem hướng dẫn · winver: phiên bản Windows · robocopy: chép lớn, chép tiếp",
      "⚠ Internet Options: proxy · Network and Sharing Center: adapter · Programs and Features: gỡ ứng dụng · Privacy: quyền camera, micro",
      "Dual boot lỗi → tắt Fast startup · USB tự ngắt → tắt USB selective suspend"
    ]
  },
  "0014": {
    rows: ["Workgroup", "Domain", "Mapped drives", "Network paths", "Static", "VPN", "Proxy settings", "Public network", "Private network",
           "Metered connection", "Configuration", ".dmg", ".pkg", "Uninstall", "Spotlight", "Keychain", "Continuity", "Disk Utility", "FileVault",
           "Force Quit", "Time Machine"],
    lines: [
      "⚠ Workgroup: mỗi máy tự giữ tài khoản · domain: tài khoản tập trung trên Active Directory",
      "Map network drive (hoặc net use) · đường dẫn UNC: \\\\server\\share",
      "Public: mạng lạ, ẩn máy · Private: nhà, văn phòng · metered: hotspot, mạng di động",
      "Proxy: Settings → Network & Internet → Proxy · wf.msc: quy tắc tường lửa theo cổng",
      ".dmg: kéo ứng dụng vào Applications · .pkg: trình cài nhiều bước · gỡ: kéo vào Trash",
      "⚠ Spotlight (Command + Space): tìm · Finder: quản lý file · Continuity: copy iPhone, dán Mac · iCloud: lưu trữ",
      "FileVault ≈ BitLocker · Time Machine: sao lưu · Keychain: mật khẩu · Disk Utility: First Aid · Force Quit: Command + Option + Esc"
    ]
  },
  "0015": {
    rows: ["/etc/passwd", "/etc/shadow", "/etc/hosts", "/etc/fstab", "/etc/resolv.conf", "Bootloader", "Kernel", "systemd", "pwd", "chmod", "chown",
           "grep", "find", "sudo", "su", "apt", "dnf", "man", "top", "ps", "df", "du", "nano", "32-bit · 64-bit", "Dedicated · integrated",
           "Network", "Operation", "Identity synchronization", "Licensing assignment"],
    lines: [
      "⚠ chmod: đổi quyền · chown: đổi chủ · sudo: một lệnh với quyền root · su: chuyển hẳn sang tài khoản khác",
      "Quyền: r = 4, w = 2, x = 1 · thứ tự owner, group, others · 754 = rwxr-xr--",
      "⚠ df: ổ còn trống bao nhiêu · du: thư mục chiếm bao nhiêu · top: cập nhật liên tục · ps: chụp một lần",
      "grep: tìm chữ trong file · find: tìm file · pwd: đang ở đâu · man: hướng dẫn · nano: soạn văn bản",
      "apt: Ubuntu, Debian · dnf: Red Hat, Fedora",
      "/etc/passwd: tài khoản · shadow: mật khẩu băm · hosts: tên → IP · fstab: tự mount · resolv.conf: DNS",
      "Khởi động: bootloader (GRUB) → kernel → systemd",
      "Ứng dụng 64-bit cần OS 64-bit · VRAM nằm trên card rời · ⚠ băng thông = Network · đào tạo = Operation",
      "Có tài khoản Microsoft 365 mà chưa có Outlook → gán license · dùng chung mật khẩu AD → identity sync"
    ]
  },
  "0020": {
    rows: ["BSOD", "Boot issues", "No OS found", "Degraded performance", "Frequent shutdowns", "Services not starting", "Applications crashing",
           "Low memory warnings", "USB controller resource warnings", "Slow profile load", "Time drift", "Fails to launch · crashes", "OS fails to update",
           "Battery life issues", "Bluetooth", "NFC", "Screen does not autorotate", "Unofficial app stores", "Root · jailbreak", "Application spoofing",
           "Triệu chứng", "False antivirus alerts", "Altered system or personal files", "Certificate warnings", "Redirection", "Unable to access the network"],
    lines: [
      "Quy tắc: đơn giản trước → vừa đổi gì thì hoàn tác → một máy hay nhiều máy → cài lại là cuối cùng",
      "BSOD sau khi cài driver → Safe Mode, roll back driver · không boot → WinRE: Startup Repair → bootrec",
      "No OS found → rút USB, xem boot order trước",
      "Service không chạy → services.msc: Startup type, Log On, Dependencies",
      "Thiếu RAM → page file, thêm RAM · cảnh báo USB controller → chuyển thiết bị sang controller khác",
      "Một tài khoản đăng nhập chậm → rebuild profile · giờ lệch sau mỗi lần tắt → pin CMOS (Kerberos lỗi)",
      "App điện thoại: force stop → clear cache → update → reinstall · OS update cần pin, chỗ, Wi-Fi · không xoay → rotation lock",
      "Bảo mật di động: sideload, developer mode, root (Android) / jailbreak (iPhone), app giả · data cao + quảng cáo → app độc",
      "AV lạ đòi tiền = rogue AV · file đổi đuôi = ransomware → cách ly · mọi trang báo lỗi chứng chỉ → xem ngày giờ trước",
      "Gõ đúng mà vào trang giả trên mọi trình duyệt → file hosts, DNS · chỉ một trình duyệt → extension"
    ]
  },
  "0019": {
    rows: ["Standard formatting", "Erasing/wiping", "Shredding", "Degaussing", "Incineration", "Certificate of destruction",
           "Change default passwords", "Firmware updates", "Content filtering", "Physical placement", "UPnP", "Screened subnet", "Secure management access",
           "Changing the SSID", "Disabling SSID broadcast", "Encryption settings", "Guest access", "Port forwarding/mapping",
           "Trusted sources · hashing", "Extensions · plug-ins", "Valid certificates", "Clearing cache · browsing data", "Private-browsing mode", "Secure DNS", "Feature management"],
    lines: [
      "Dùng lại ổ → erase/wipe · không dùng lại → phá huỷ (drill, shred, degauss, đốt)",
      "Standard format chỉ xoá bảng file → dữ liệu vẫn khôi phục được",
      "Degauss = nam châm, chỉ cho HDD, băng từ · SSD: shred hoặc đốt, degauss vô tác dụng",
      "Thuê bên thứ ba huỷ → đòi certificate of destruction",
      "Router mới: đổi mật khẩu mặc định TRƯỚC → firmware → WPA3 · tắt UPnP · quản trị qua HTTPS từ LAN",
      "Screened subnet (tên cũ DMZ): server công khai tách khỏi LAN · guest network cho khách",
      "Ẩn SSID không phải bảo mật thật · đổi SSID mặc định vì nó lộ hãng router",
      "Port forwarding: cổng ngoài → IP:cổng máy trong, máy đó cần IP tĩnh hoặc reservation",
      "Tải từ trusted source + so hash · extension lạ gây lỗi → tắt extension trước",
      "Cảnh báo chứng chỉ → không nhập mật khẩu · trang cũ → xoá cache · private mode chỉ không lưu trên máy · secure DNS = DoH"
    ]
  },
  "0018": {
    rows: ["1 · Investigate", "2 · Quarantine", "3 · Disable System Restore", "4 · Remediate", "5 · Update anti-malware", "6 · Scan and remove",
           "7 · Reimage/reinstall", "8 · Schedule scans, updates", "9 · Enable System Restore", "10 · Educate", "Data-at-rest encryption", "Length",
           "Uniqueness", "BIOS/UEFI passwords", "Failed attempts lockout", "Account expiration dates", "Change default admin", "Disable AutoRun",
           "Disable unused services", "Screen locks", "Configuration profiles", "Locator applications", "Remote wipes", "Remote backup applications",
           "Failed log-in attempts restrictions", "BYOD vs corporate-owned"],
    lines: [
      "Gỡ malware 10 bước: Điều tra → Cách ly → Tắt System Restore → Xử lý → Cập nhật anti-malware → Quét, gỡ (Safe Mode, WinPE) → Cài lại nếu cần → Lên lịch quét, update → Bật System Restore + restore point → Dạy người dùng",
      "Móc nhớ: Điều · Cách · Tắt · Xử · Cập · Quét · Cài · Lịch · Bật · Dạy",
      "Tắt System Restore vì restore point cũ có thể chứa malware · bật lại ở bước 9 để có điểm sạch",
      "Mật khẩu: độ dài quan trọng nhất · uniqueness = không dùng lại · password manager",
      "Khoá sau nhiều lần sai = chặn brute-force · account expiration = tài khoản tự hết hạn (khác password expiration)",
      "Đổi tên + mật khẩu admin mặc định · tắt AutoRun (USB tự chạy) · tắt dịch vụ không dùng · BIOS/UEFI password",
      "Data-at-rest encryption: dữ liệu nằm trên ổ (BitLocker) · in transit: đang truyền (HTTPS, VPN)",
      "Khoá màn hình yếu → mạnh: swipe < pattern < PIN < vân tay, khuôn mặt",
      "Mất điện thoại: locator app tìm → remote wipe xoá (cần remote backup trước) · configuration profile đẩy qua MDM",
      "BYOD: máy nhân viên, chỉ quản và xoá phần công việc · corporate-owned: IT toàn quyền"
    ]
  },
  "0017": {
    rows: ["Virus", "Trojan", "Boot sector virus", "Rootkit", "Fileless", "Keylogger", "Stalkerware", "Ransomware", "Cryptominer", "Adware · PUP",
           "EDR", "MDR", "XDR", "Recovery console", "OS reinstallation", "Vishing", "Smishing", "QR code phishing", "Spear phishing", "Whaling",
           "Impersonation", "Dumpster diving", "DoS · DDoS", "Evil twin", "On-path attack", "Zero-day", "Brute-force", "Dictionary", "SQL injection",
           "Cross-site scripting", "Business email compromise", "Supply chain · pipeline", "Unpatched systems", "EOL"],
    lines: [
      "Malware theo mục đích: lây/giả dạng (virus, Trojan, boot sector) · ẩn (rootkit, fileless) · theo dõi (spyware, keylogger, stalkerware) · tiền (ransomware, cryptominer, adware)",
      "Virus: bám file, lây khi mở · Trojan: giả phần mềm tốt · rootkit: ẩn khỏi cả antivirus → cài lại OS",
      "Fileless: chỉ ở RAM (PowerShell) → EDR · CPU 100% khi rảnh → cryptominer",
      "EDR: hành vi trên máy trạm · MDR: thuê người giám sát · XDR: gộp máy, mạng, email, cloud",
      "Gỡ nhiều lần vẫn quay lại → sao lưu rồi cài lại OS",
      "Phishing: email · vishing: gọi điện · smishing: SMS · QR phishing: mã QR giả",
      "Spear phishing: một người, một nhóm · whaling: lãnh đạo (cá voi = cá lớn) · BEC: lừa chuyển tiền → gọi lại số đã biết",
      "Evil twin: AP giả trùng tên · on-path: đứng giữa · spoofing: giả danh tính · zero-day: chưa có bản vá",
      "Brute-force: mọi tổ hợp · dictionary: danh sách từ · SQL injection: đánh database · XSS: chạy trong trình duyệt người xem",
      "Unpatched: có vá chưa cài · EOL: hết vá · unprotected: thiếu AV, firewall"
    ]
  },
  "0016": {
    rows: ["Bollards", "Access control vestibule", "Magnetometers", "Smart cards", "Least privilege", "Zero Trust", "MFA", "SSO · SAML",
           "Just-in-time · PAM", "DLP", "Standard", "Guest", "UAC", "Kết hợp", "Inheritance", "BitLocker", "BitLocker To Go", "EFS",
           "Organizational units", "Security groups", "Folder redirection", "WPA3", "AES", "TKIP", "RADIUS", "TACACS+", "Kerberos"],
    lines: [
      "Bollard: chặn xe · access control vestibule: chống tailgating · magnetometer: dò kim loại",
      "MFA = 2 nhóm khác nhau: biết · có · là. Mật khẩu + PIN không phải MFA",
      "Least privilege · Zero Trust: không tin cả người bên trong · DLP: chặn dữ liệu đi ra · JIT/PAM: quyền admin tạm thời",
      "Người dùng hằng ngày: Standard · Guest: để tắt · UAC: hỏi trước khi đổi hệ thống, không tắt",
      "Share + NTFS qua mạng: lấy quyền chặt hơn · ngồi tại máy: chỉ NTFS · Deny thắng Allow",
      "Copy, hoặc move sang ổ khác → nhận quyền nơi đến · move trong cùng ổ → giữ quyền cũ",
      "BitLocker: ổ trong · BitLocker To Go: USB · EFS: từng file",
      "Chuyển người dùng sang OU khác → đổi Group Policy · folder redirection: Documents lưu trên server",
      "WPA3 > WPA2 (AES) · TKIP yếu · RADIUS: Wi-Fi Enterprise · TACACS+: admin router · Kerberos: lệch giờ là lỗi"
    ]
  },
  "0021": {
    rows: ["Ticket", "Escalation levels", "Clear written communication", "Asset management", "SOP", "SLA", "Rollback plan", "Sandbox testing",
           "Request form", "Change board approvals", "Sau khi làm", "Incremental", "Differential", "Synthetic full", "Recovery", "3-2-1", "Rotation",
           "ESD", "Điện", "Cháy điện", "SDS / MSDS", "Nhiệt độ · độ ẩm", "Nguồn điện"],
    lines: [
      "Ticket: user · device · mô tả · category · severity (ảnh hưởng bao nhiêu người) · không sửa được → ghi lại rồi escalate",
      "Ghi chép: problem description → progress notes → problem resolution · đóng ticket → bài KB",
      "Inventory = danh sách · CMDB = danh sách + quan hệ (server nào chạy app nào)",
      "SOP = các bước chuẩn · SLA = cam kết thời gian (internal, external, third-party) · incident report = sau sự cố",
      "Thay đổi: request (purpose, scope) → risk → CAB duyệt → sandbox → làm (có rollback plan) → peer review → end-user acceptance",
      "⚠ Incremental: khôi phục = full + MỌI incremental · differential: full + bản CUỐI",
      "3-2-1: 3 bản, 2 phương tiện, 1 offsite · GFS: tháng / tuần / ngày · backup phải test restore",
      "Rút điện + ESD strap · không mở PSU · cháy điện: Class C / CO2, không nước · nhấc: gập gối",
      "SDS: cách thải bỏ mực, pin → tái chế · ẩm thấp = tĩnh điện, ẩm cao = ngưng tụ",
      "⚠ UPS = có pin khi mất điện · surge suppressor = chỉ chặn xung"
    ]
  },
  "0022": {
    rows: ["Incident response", "Chain of custody", "Licensing", "EULA · DRM", "Regulated data", "Ngôn ngữ", "Làm rõ", "Đúng giờ · tập trung",
           "Khách khó tính", "Kỳ vọng", "Tài liệu riêng tư", "Use cases", "Rủi ro", "RDP", "VNC", "SSH", "MSRA · Quick Assist", "RMM", "Limitations", "Private vs public"],
    lines: [
      "Nội dung cấm: dừng, KHÔNG xoá → báo quản lý (→ pháp luật) → copy ổ → chain of custody → documentation",
      "Chain of custody = ai giữ bằng chứng, lúc nào, vì sao",
      "Giấy phép: valid, non-expired · personal ≠ corporate · EULA = chấp nhận khi cài · DRM = chặn sao chép",
      "Regulated data: thẻ thanh toán · giấy tờ nhà nước · PII · y tế · data retention",
      "Giao tiếp: tránh thuật ngữ · không ngắt lời · open-ended → restate · trễ thì báo · không cãi, không đăng mạng xã hội · follow up",
      "Script: .bat cmd · .ps1 PowerShell · .vbs VBScript · .sh Linux · .py Python · .js JavaScript · thử trong sandbox",
      "⚠ RDP 3389 (sau VPN + MFA) · VNC 5900 · SSH 22 (thay Telnet 23)",
      "MSRA/Quick Assist = người dùng mời, cùng xem · RDP = phiên riêng · RMM = MSP quản lý nhiều máy · SPICE = máy ảo",
      "AI: hallucination (bịa) · bias · accuracy · không dán dữ liệu khách vào AI công cộng"
    ]
  }
};
