// Core 2 performance-based practice for tests/pbq-core2.html, in the formats of assets/pbq.js.
// Self-written tasks in the style of 220-1202 PBQs (tools, commands, Linux, permissions, SOHO hardening, malware removal order,
// symptom → fix, backup, change management, remote access). Not real CompTIA items.
// Built around the most common mistakes: share vs NTFS locally, move on the same volume, RADIUS vs TACACS+, AES vs TKIP,
// BIOS password, EFS vs folder redirection, GPT/UEFI, hosts file vs router DNS, incremental vs differential restore, UPS vs surge suppressor, SSH vs RDP.
window.PBQ_C2 = [
  { type: "place", obj: "1.4", title: "Choose the Windows tool",
    q: "Drag the BEST Windows tool onto each task. Some tools are not used.",
    vi: "Kéo công cụ Windows phù hợp NHẤT vào từng việc. Có công cụ không dùng đến.",
    chips: ["Registry Editor", "Resource Monitor"],
    slots: [
      { label: "Find out why the PC crashed at 3:14 a.m.", vi: "Tìm xem vì sao PC bị crash lúc 3:14 sáng", a: "Event Viewer" },
      { label: "Initialize a new drive and create a partition", vi: "Khởi tạo ổ mới và tạo phân vùng", a: "Disk Management" },
      { label: "Run a cleanup script every Friday at 6 p.m.", vi: "Chạy một script dọn dẹp mỗi thứ Sáu lúc 18 giờ", a: "Task Scheduler" },
      { label: "Roll back a network adapter driver", vi: "Roll back driver card mạng", a: "Device Manager" },
      { label: "Log CPU and disk counters for a week to find a trend", vi: "Ghi số liệu CPU và ổ suốt một tuần để thấy xu hướng", a: "Performance Monitor" },
      { label: "Boot once with only Microsoft services to test for a conflict", vi: "Khởi động một lần chỉ với dịch vụ Microsoft để thử xung đột", a: "System Configuration" },
      { label: "Make a local password policy on a Windows Pro PC", vi: "Đặt chính sách mật khẩu cục bộ trên PC Windows Pro", a: "Local Group Policy Editor" }
    ],
    why: "Event Viewer: log lỗi theo thời gian. Disk Management: khởi tạo, phân vùng. Task Scheduler: chạy theo lịch. Device Manager: driver. Performance Monitor: ghi số liệu lâu dài (Resource Monitor chỉ xem tức thời). System Configuration (msconfig): selective/clean boot. gpedit.msc: chính sách cục bộ, không có trên bản Home." },

  { type: "place", obj: "1.5", title: "Choose the command",
    q: "Drag the correct command onto each task. Some commands are not used.",
    vi: "Kéo đúng lệnh vào từng việc. Có lệnh không dùng đến.",
    chips: ["format", "tasklist"],
    slots: [
      { label: "Apply new Group Policy settings now", vi: "Áp dụng ngay cài đặt Group Policy mới", a: "gpupdate /force" },
      { label: "Show which Group Policy settings were applied to the user", vi: "Xem chính sách Group Policy nào đã áp dụng cho người dùng", a: "gpresult /r" },
      { label: "Repair protected Windows system files", vi: "Sửa file hệ thống Windows được bảo vệ", a: "sfc /scannow" },
      { label: "Find and fix file system errors on drive D:", vi: "Tìm và sửa lỗi hệ thống file trên ổ D:", a: "chkdsk /f" },
      { label: "Copy a folder tree with retries and keep the timestamps", vi: "Chép cả cây thư mục, tự thử lại khi lỗi, giữ thời gian file", a: "robocopy" },
      { label: "Show listening ports and the connections of this PC", vi: "Xem các cổng đang lắng nghe và kết nối của máy này", a: "netstat" },
      { label: "Check which IP address a hostname resolves to", vi: "Kiểm tra một tên máy phân giải ra địa chỉ IP nào", a: "nslookup" },
      { label: "Rebuild the boot configuration data from WinRE", vi: "Dựng lại BCD từ WinRE", a: "bootrec /rebuildbcd" }
    ],
    why: "gpupdate áp dụng, gpresult xem kết quả. sfc: file hệ thống; chkdsk: hệ thống file trên ổ. robocopy mạnh hơn copy/xcopy. netstat: cổng, kết nối. nslookup: DNS. bootrec: khởi động." },

  { type: "place", obj: "1.9", title: "Linux commands",
    q: "Drag the correct Linux command onto each task. Some commands are not used.",
    vi: "Kéo đúng lệnh Linux vào từng việc. Có lệnh không dùng đến.",
    chips: ["top", "cat"],
    slots: [
      { label: "Show the current directory", vi: "Xem thư mục hiện tại", a: "pwd" },
      { label: "Make a script executable", vi: "Cho phép một script được chạy", a: "chmod" },
      { label: "Make user anna the owner of a file", vi: "Đặt người dùng anna làm chủ một file", a: "chown" },
      { label: "Run one command as the superuser", vi: "Chạy một lệnh với quyền superuser", a: "sudo" },
      { label: "Install a package on Ubuntu", vi: "Cài một gói trên Ubuntu", a: "apt" },
      { label: "Search a log file for the word \"error\"", vi: "Tìm chữ \"error\" trong một file log", a: "grep" },
      { label: "Show free space on mounted file systems", vi: "Xem dung lượng trống của các hệ thống file", a: "df" },
      { label: "Show the IP addresses of the network interfaces", vi: "Xem địa chỉ IP của các card mạng", a: "ip" }
    ],
    why: "pwd: đang ở đâu. chmod: quyền; chown: chủ. sudo: một lệnh với quyền root. apt (Debian/Ubuntu), dnf (Red Hat). grep: tìm chữ. df: ổ; du: dung lượng thư mục. ip addr thay ifconfig." },

  { type: "config", obj: "1.2", device: "New workstation · installation choices", title: "Plan a Windows installation",
    q: "A new 4 TB NVMe drive goes into a UEFI computer. The PC must join the company domain and use BitLocker. A USB drive must be readable on both Windows and macOS. A user's old Windows 10 Pro PC must be upgraded to Windows 11 without losing apps or files.",
    vi: "Một ổ NVMe 4 TB mới lắp vào máy UEFI. PC phải vào domain công ty và dùng BitLocker. Một USB phải đọc được trên cả Windows và macOS. PC Windows 10 Pro cũ của một người dùng phải lên Windows 11 mà không mất ứng dụng và file.",
    fields: [
      { label: "Partition style for the 4 TB drive", vi: "Kiểu phân vùng cho ổ 4 TB", opts: ["GPT", "MBR"] },
      { label: "Windows edition", vi: "Phiên bản Windows", opts: ["Pro", "Home", "Home with BitLocker add-on"] },
      { label: "File system for the shared USB drive", vi: "Hệ thống file cho USB dùng chung", opts: ["exFAT", "NTFS", "ext4", "APFS"] },
      { label: "Install type for the old PC", vi: "Kiểu cài cho PC cũ", opts: ["In-place upgrade", "Clean install", "Image deployment", "Repair installation"] }
    ],
    why: "UEFI + ổ > 2 TB → GPT (MBR tối đa 2 TB). Vào domain và BitLocker → Pro trở lên. exFAT đọc ghi được cả Windows và macOS. Giữ ứng dụng, file → in-place upgrade." },

  { type: "config", obj: "2.2", device: "Folder \\\\FS01\\Sales · effective access", title: "Work out the effective permissions",
    q: "Mia is in the Sales group. On the Sales folder, the share permission for Sales is Read, and the NTFS permission for Sales is Modify. Select Mia's effective access in each case.",
    vi: "Mia thuộc nhóm Sales. Trên thư mục Sales, quyền share của nhóm Sales là Read, quyền NTFS là Modify. Chọn quyền thực tế của Mia trong từng trường hợp.",
    fields: [
      { label: "Mia opens the folder over the network", vi: "Mia mở thư mục qua mạng", opts: ["Read", "Modify", "Full Control", "No access"] },
      { label: "Mia signs in at FS01 and opens the folder locally", vi: "Mia đăng nhập ngay tại FS01 và mở thư mục", opts: ["Modify", "Read", "No access", "Full Control"] },
      { label: "A file is moved to another folder on the same NTFS volume", vi: "Một file được move sang thư mục khác trên cùng ổ NTFS", opts: ["Keeps its permissions", "Inherits the new folder's permissions", "Loses all permissions"] },
      { label: "A file is copied to another folder on the same volume", vi: "Một file được copy sang thư mục khác trên cùng ổ", opts: ["Inherits the new folder's permissions", "Keeps its permissions", "Loses all permissions"] }
    ],
    why: "Qua mạng: share + NTFS, lấy cái chặt hơn → Read. Tại máy: chỉ NTFS → Modify. Chỉ move cùng ổ là giữ quyền; copy hay move khác ổ đều nhận quyền nơi đến." },

  { type: "config", obj: "2.3", device: "Office wireless · security settings", title: "Secure the office Wi-Fi",
    q: "Each employee must join the office Wi-Fi with their own domain account. Network admins sign in to the switches and routers with separate, logged accounts. The old access point offers WPA2-TKIP and WPA2-AES; the new one supports WPA3.",
    vi: "Mỗi nhân viên vào Wi-Fi văn phòng bằng tài khoản domain riêng. Admin mạng đăng nhập vào switch, router bằng tài khoản riêng, có ghi log. AP cũ có WPA2-TKIP và WPA2-AES; AP mới hỗ trợ WPA3.",
    fields: [
      { label: "Wireless mode for employees", vi: "Chế độ Wi-Fi cho nhân viên", opts: ["WPA3-Enterprise", "WPA3-Personal", "WPA2-TKIP", "Open with a captive portal"] },
      { label: "Server that checks employee Wi-Fi sign-ins", vi: "Server kiểm tra đăng nhập Wi-Fi của nhân viên", opts: ["RADIUS", "TACACS+", "DHCP", "NTP"] },
      { label: "Server for admin sign-ins to switches and routers", vi: "Server cho admin đăng nhập vào switch, router", opts: ["TACACS+", "RADIUS", "DNS", "SMTP"] },
      { label: "If the old access point must be used", vi: "Nếu buộc phải dùng AP cũ", opts: ["WPA2-AES", "WPA2-TKIP", "Either; they are equal"] }
    ],
    why: "Tài khoản riêng → Enterprise (802.1X). RADIUS: người dùng vào mạng. TACACS+: admin vào thiết bị mạng. AES mạnh, TKIP cũ và yếu." },

  { type: "place", obj: "2.4", title: "Identify the malware",
    q: "Drag the malware type onto each symptom. Some types are not used.",
    vi: "Kéo loại malware vào từng triệu chứng. Có loại không dùng đến.",
    chips: ["Worm", "Virus"],
    slots: [
      { label: "Files are encrypted and a note demands cryptocurrency", vi: "File bị mã hoá, có thư đòi tiền mã hoá", a: "Ransomware" },
      { label: "Every keystroke, including passwords, is sent to an attacker", vi: "Mọi phím gõ, kể cả mật khẩu, bị gửi cho kẻ tấn công", a: "Keylogger" },
      { label: "Hides deep in the OS and survives normal antivirus scans", vi: "Ẩn sâu trong OS, quét antivirus bình thường không thấy", a: "Rootkit" },
      { label: "A free game that secretly installs a backdoor", vi: "Một game miễn phí lén cài cửa hậu", a: "Trojan" },
      { label: "CPU is at 100% while idle, mining coins for someone else", vi: "CPU 100% khi rảnh, đào coin cho người khác", a: "Cryptominer" },
      { label: "Runs only in memory through PowerShell; file scans find nothing", vi: "Chỉ chạy trong RAM qua PowerShell; quét file không thấy gì", a: "Fileless malware" },
      { label: "Infects the start of the drive and loads before the OS", vi: "Nhiễm vào đầu ổ, chạy trước cả OS", a: "Boot sector virus" }
    ],
    why: "Ransomware mã hoá đòi tiền. Keylogger ghi phím. Rootkit ẩn trong OS (cần offline scan). Trojan giả phần mềm tốt. Cryptominer ăn CPU. Fileless: chỉ trong RAM, không có file. Boot sector: trên ổ, trước OS." },

  { type: "place", obj: "2.5", title: "Name the attack",
    q: "Drag the attack name onto each scenario. Some names are not used.",
    vi: "Kéo tên kiểu tấn công vào từng tình huống. Có tên không dùng đến.",
    chips: ["Spoofing", "Brute-force"],
    slots: [
      { label: "A caller pretends to be the bank and asks for a one-time code", vi: "Người gọi giả ngân hàng và hỏi mã một lần", a: "Vishing" },
      { label: "A text message with a fake parcel-delivery link", vi: "Tin nhắn SMS có link giao hàng giả", a: "Smishing" },
      { label: "A fake email aimed only at the company CEO", vi: "Email giả nhắm riêng vào CEO", a: "Whaling" },
      { label: "Someone follows an employee through a badge-controlled door", vi: "Một người đi theo nhân viên qua cửa quẹt thẻ", a: "Tailgating" },
      { label: "Someone watches a user type their PIN at the front desk", vi: "Một người nhìn trộm người dùng nhập PIN ở quầy", a: "Shoulder surfing" },
      { label: "A rogue access point uses the same name as the café Wi-Fi", vi: "AP giả dùng cùng tên với Wi-Fi quán cà phê", a: "Evil twin" },
      { label: "An attacker searches the trash for printed passwords", vi: "Kẻ tấn công lục thùng rác tìm mật khẩu in ra giấy", a: "Dumpster diving" }
    ],
    why: "Vishing = gọi điện, smishing = SMS, whaling = nhắm lãnh đạo. Tailgating: theo sau qua cửa. Shoulder surfing: nhìn trộm. Evil twin: AP giả. Dumpster diving: lục rác." },

  { type: "order", obj: "2.6", title: "Remove malware",
    q: "A user's PC shows pop-ups and a disabled antivirus. Put the malware removal steps in the order CompTIA recommends. Some steps are not used.",
    vi: "PC người dùng hiện pop-up và antivirus bị tắt. Xếp các bước gỡ malware theo thứ tự CompTIA khuyến nghị. Có bước không dùng đến.",
    steps: ["Investigate and verify malware symptoms", "Quarantine the infected system", "Disable System Restore (Windows Home)", "Remediate: update anti-malware, then scan and remove",
            "Schedule scans and run updates", "Enable System Restore and create a restore point", "Educate the end user"],
    extra: ["Reimage the PC before investigating", "Pay the ransom"],
    why: "Xác minh → cách ly → tắt System Restore → khắc phục (cập nhật, quét trong Safe Mode/WinPE, reimage nếu cần) → lên lịch quét, cập nhật → bật System Restore, tạo điểm mới → hướng dẫn người dùng." },

  { type: "config", obj: "2.10", device: "SOHO router · administration", title: "Harden a SOHO router",
    q: "A new SOHO router is installed for a small office. Choose the most secure setting for each item while still allowing visitors to use the internet.",
    vi: "Một router SOHO mới được lắp cho văn phòng nhỏ. Chọn cài đặt an toàn nhất cho từng mục, vẫn cho khách dùng internet.",
    fields: [
      { label: "Admin password", vi: "Mật khẩu quản trị", opts: ["Change the default to a strong password", "Keep the default", "Remove the password"] },
      { label: "Firmware", vi: "Firmware", opts: ["Update to the latest version", "Keep the factory version", "Disable updates"] },
      { label: "UPnP", vi: "UPnP", opts: ["Disabled", "Enabled"] },
      { label: "Remote management from the internet", vi: "Quản trị từ internet", opts: ["Disabled", "Enabled on port 80", "Enabled on port 8080"] },
      { label: "Visitors", vi: "Khách", opts: ["Guest network isolated from the LAN", "Share the main Wi-Fi password", "Open the main network"] },
      { label: "Wireless security", vi: "Bảo mật Wi-Fi", opts: ["WPA3", "WEP", "WPA2-TKIP", "Hidden SSID only"] }
    ],
    why: "Đổi mật khẩu mặc định đầu tiên, cập nhật firmware, tắt UPnP (tự mở cổng), tắt quản trị từ xa, khách dùng guest network tách biệt, WPA3. Ẩn SSID không phải bảo mật thật." },

  { type: "place", obj: "2.9", title: "Choose the data destruction method",
    q: "Drag the BEST method onto each situation. A method can be used more than once.",
    vi: "Kéo cách xử lý phù hợp NHẤT vào từng tình huống. Một cách có thể dùng nhiều lần.",
    reuse: true, chips: ["Standard format"],
    slots: [
      { label: "HDDs will be donated to a school and must be reusable", vi: "HDD sẽ tặng trường học và phải dùng lại được", a: "Erase/wipe" },
      { label: "Failed HDDs with secret data; the platters must be unreadable fast", vi: "HDD hỏng chứa dữ liệu mật; đĩa phải không đọc được nhanh chóng", a: "Degaussing" },
      { label: "Old SSDs with customer data; no reuse needed", vi: "SSD cũ chứa dữ liệu khách hàng; không cần dùng lại", a: "Shredding" },
      { label: "An outside company destroys the drives; the company needs proof", vi: "Công ty bên ngoài huỷ ổ; công ty cần bằng chứng", a: "Certificate of destruction" }
    ],
    why: "Dùng lại → wipe (ghi đè). Degauss chỉ cho ổ từ (HDD), không có tác dụng với SSD → shred. Thuê ngoài → certificate of destruction. Standard format còn khôi phục được." },

  { type: "place", obj: "3.1", title: "Fix the Windows problem",
    q: "Drag the BEST first fix onto each symptom. Some fixes are not used.",
    vi: "Kéo cách sửa đầu tiên phù hợp NHẤT vào từng triệu chứng. Có cách không dùng đến.",
    chips: ["Reimage the PC", "Increase the page file"],
    slots: [
      { label: "Blue screen at every boot right after a new graphics driver", vi: "Màn hình xanh mỗi lần khởi động ngay sau khi cài driver card màn hình mới", a: "Safe Mode, roll back the driver" },
      { label: "\"No operating system found\" after a USB drive was left in", vi: "\"No operating system found\" sau khi để quên USB", a: "Remove the USB, check boot order" },
      { label: "A moved GPT drive is not found as bootable on the new PC", vi: "Ổ GPT chuyển sang máy mới không được nhận là ổ khởi động", a: "Set the firmware to UEFI" },
      { label: "Clock is wrong every morning after the PC is turned off", vi: "Đồng hồ sai mỗi sáng sau khi tắt máy", a: "Replace the CMOS battery" },
      { label: "One user gets a temporary profile at sign-in", vi: "Một người dùng bị đăng nhập bằng profile tạm", a: "Rebuild the user profile" },
      { label: "A backup service fails with a logon error after a password change", vi: "Dịch vụ backup lỗi đăng nhập sau khi đổi mật khẩu", a: "Update the Log On tab in Services" }
    ],
    why: "Vừa đổi gì thì hoàn tác đúng cái đó. Đơn giản trước (rút USB). GPT ↔ UEFI. Mất giờ khi tắt máy → pin CMOS. Profile tạm → rebuild. Mật khẩu dịch vụ → services.msc, tab Log On. Reimage là bước cuối." },

  { type: "place", obj: "3.4", title: "Find the cause of the security symptom",
    q: "Drag the MOST likely cause or first check onto each symptom. Some answers are not used.",
    vi: "Kéo nguyên nhân MOST likely hoặc việc cần kiểm tra đầu tiên vào từng triệu chứng. Có đáp án không dùng đến.",
    chips: ["CMOS battery", "Rotation lock"],
    slots: [
      { label: "One PC: every browser goes to a fake bank site", vi: "Một PC: mọi trình duyệt đều vào trang ngân hàng giả", a: "Hosts file on that PC" },
      { label: "Every PC in the office goes to a fake bank site", vi: "Mọi PC trong văn phòng đều vào trang ngân hàng giả", a: "DNS settings on the router" },
      { label: "One browser only: searches go to an unknown search engine", vi: "Chỉ một trình duyệt: tìm kiếm bị chuyển sang trang lạ", a: "Browser hijacker extension" },
      { label: "Every HTTPS site shows a certificate warning on one PC", vi: "Mọi trang HTTPS đều báo lỗi chứng chỉ trên một PC", a: "Date and time" },
      { label: "Update fails, antivirus disabled, normal scan finds nothing", vi: "Cập nhật lỗi, antivirus bị tắt, quét thường không thấy gì", a: "Run an offline scan before Windows loads" }
    ],
    why: "Một máy, mọi trình duyệt → hosts. Mọi máy → DNS router. Một trình duyệt → extension. Mọi trang HTTPS → ngày giờ trước. Malware trốn khi Windows chạy → Defender Offline." },

  { type: "config", obj: "4.3", device: "Backup console · weekly plan", title: "Plan the backups",
    q: "The office wants a full backup only on Sunday, the fastest possible restore on any weekday, protection from a fire in the office, and a quick way to get back an old file without overwriting today's version.",
    vi: "Văn phòng chỉ muốn chạy full vào Chủ nhật, khôi phục nhanh nhất vào bất kỳ ngày nào trong tuần, chống được cháy tại văn phòng, và lấy lại file cũ nhanh mà không ghi đè bản hôm nay.",
    fields: [
      { label: "Backup type Monday to Saturday", vi: "Kiểu backup thứ Hai tới thứ Bảy", opts: ["Differential", "Incremental", "Full"] },
      { label: "Backups needed after a Thursday failure", vi: "Bản cần khi hỏng vào thứ Năm", opts: ["Sunday full + Wednesday differential", "Sunday full + every differential", "Wednesday differential only"] },
      { label: "Copy that survives an office fire", vi: "Bản sống sót khi văn phòng cháy", opts: ["Offsite or cloud copy", "Second drive in the same rack", "A larger local drive"] },
      { label: "Restoring an old version of one file", vi: "Khôi phục bản cũ của một file", opts: ["Alternative location", "In-place overwrite"] }
    ],
    why: "Không full mỗi đêm mà khôi phục nhanh → differential (full + bản cuối). Incremental cần cả chuỗi. 3-2-1: một bản offsite. Alternative location không ghi đè bản hiện tại." },

  { type: "order", obj: "4.2", title: "Run a change",
    q: "A technician wants to change a firewall rule that affects all users. Put the change management steps in order. Some steps are not used.",
    vi: "Kỹ thuật viên muốn đổi một luật tường lửa ảnh hưởng mọi người dùng. Xếp các bước quản lý thay đổi theo thứ tự. Có bước không dùng đến.",
    steps: ["Submit a request form with purpose and scope", "Perform a risk analysis", "Get change board approval", "Test in a sandbox",
            "Implement with a rollback plan ready", "Peer review", "End-user acceptance"],
    extra: ["Apply the change at once and document later", "Skip testing because the change is small"],
    why: "Request → risk → CAB duyệt → sandbox → thực hiện (có rollback plan) → peer review → end-user acceptance. Không bao giờ làm trước rồi ghi sau." },

  { type: "place", obj: "4.4", title: "Safety and power",
    q: "Drag the correct item onto each situation. Some items are not used.",
    vi: "Kéo đúng vật dụng vào từng tình huống. Có vật dụng không dùng đến.",
    chips: ["Power strip", "Rubber gloves"],
    slots: [
      { label: "Installing a RAM module", vi: "Lắp thanh RAM", a: "ESD strap", obj: "4.4" },
      { label: "Blowing dust out of a dirty PC", vi: "Thổi bụi một PC bẩn", a: "Safety goggles and mask", obj: "4.4" },
      { label: "Electrical fire in the server room", vi: "Cháy điện trong phòng server", a: "Class C (CO2) extinguisher", obj: "4.4" },
      { label: "How to clean up spilled toner", vi: "Cách dọn mực in bị đổ", a: "Safety data sheet", obj: "4.5" },
      { label: "Keep the server running during a five-minute outage", vi: "Giữ server chạy khi mất điện 5 phút", a: "UPS", obj: "4.5" },
      { label: "Protect a printer from voltage spikes only", vi: "Chỉ bảo vệ máy in khỏi xung điện", a: "Surge suppressor", obj: "4.5" }
    ],
    why: "Lắp linh kiện → ESD strap (và rút điện). Thổi bụi → kính, khẩu trang. Cháy điện → Class C/CO2. Hoá chất → SDS. Mất điện → UPS; chỉ chống xung → surge suppressor." },

  { type: "place", obj: "4.9", title: "Choose the remote access method",
    q: "Drag the BEST remote access method onto each task. Some methods are not used.",
    vi: "Kéo cách truy cập từ xa phù hợp NHẤT vào từng việc. Có cách không dùng đến.",
    chips: ["Telnet", "FTP"],
    slots: [
      { label: "Encrypted command line on a Linux server", vi: "Dòng lệnh có mã hoá vào server Linux", a: "SSH" },
      { label: "Full graphical desktop session on a Windows server", vi: "Phiên desktop đồ hoạ đầy đủ trên server Windows", a: "RDP" },
      { label: "User invites the helpdesk to view their screen", vi: "Người dùng mời helpdesk xem màn hình", a: "Remote Assistance" },
      { label: "Screen sharing across Windows, macOS, and Linux on port 5900", vi: "Chia sẻ màn hình giữa Windows, macOS, Linux qua cổng 5900", a: "VNC" },
      { label: "An MSP patches and monitors 500 client PCs", vi: "Một MSP vá và giám sát 500 PC khách hàng", a: "RMM" },
      { label: "Console of a KVM virtual machine", vi: "Màn hình của một máy ảo KVM", a: "SPICE" },
      { label: "Encrypted tunnel for home workers before they use RDP", vi: "Đường hầm mã hoá cho người làm ở nhà trước khi dùng RDP", a: "VPN" }
    ],
    why: "SSH 22 dòng lệnh. RDP 3389 desktop Windows. Remote Assistance/Quick Assist: người dùng mời. VNC 5900 đa nền tảng. RMM cho MSP. SPICE cho máy ảo. VPN trước RDP. Telnet, FTP không mã hoá." }
];
