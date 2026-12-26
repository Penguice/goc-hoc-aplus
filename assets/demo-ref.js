// Live pictures for the rows of the reference tables, plus a few lesson rows. A reference row sums up several ideas, so most
// entries only point to pictures of demo-c1.js / demo-c2.js: "row = >key" or "row = >Button=key|Button=key".
DEMOS(String.raw`
# ---------- Core 1 ----------
0001:connection-oriented = >kết nối
0001:reliable: xác nhận, gửi lại = >độ tin cậy
0001:có flow control = >điều khiển luồng
0001:web, mail, file, ssh, rdp = >TCP=kết nối|Web=443|Mail=25|SSH=22|RDP=3389
0002:ttl = term|win|$ ipconfig /displaydns|Record Name  . . : www.example.com|*Time To Live . . : 3600 ← nhớ thêm 1 giờ nữa mới hỏi lại DNS§*Time To Live . . : 3600 ← remembered for 1 more hour before asking DNS again|A Record . . . . : 203.0.113.10|$ ipconfig /flushdns ← web đổi IP mà vẫn vào chỗ cũ? Xoá trí nhớ§$ ipconfig /flushdns ← the site moved but you still get the old one? Clear it
0003:mail · web = >Mail=mail server|Web=web server
0003:print = >print server
0003:scada/ics = >scada / ics
0003:embedded = bios|Máy chấm công§Time clock|big:08:57|text:Đưa thẻ vào đây§text:Hold your card here|btn:*Quẹt thẻ§btn:*Tap card|>>|big:Mary · 08:57|ok:✓|note:Bên trong là một máy tính có hệ điều hành, nhưng người dùng không bao giờ thấy nó§note:Inside is a computer with an operating system that users never see
0003:iot = flow|thief:Hacker,oven:Đồ thông minh,ap:Mạng IoT riêng,pc:Máy của bạn§thief:Hacker,oven:Smart devices,ap:Separate IoT network,pc:Your PC|1>2 admin / admin|2- Mật khẩu yếu nên bị chiếm§2- Weak password: taken over|2>4x Sang máy của bạn :: Mạng tách riêng nên nó kẹt lại với cái loa§2>4x On to your PC :: The networks are separate, so it is stuck with the speaker|4+
0004:firewall = flow|cloud:Internet,firewall:Firewall,server:Web server|1>2 443|2>3 443|1>2 3389|2- Cổng 3389 không được phép§2- Port 3389 is not allowed|1>2 443 · game|2- Next-generation nhìn cả ứng dụng: đúng cổng nhưng là game thì vẫn chặn§2- Next-generation looks at the app: right port, but a game is still blocked
0004:ipv4 = part|192=1|168=1|1=1|*23=1 ← 4 số · mỗi số 8 bit · từ 0 đến 255 · tổng 32 bit§*23=1 ← 4 numbers · 8 bits each · 0 to 255 · 32 bits in all
0004:ipv6 = part|2001=1|0db8=1|::=1|*0010=1 ← 8 nhóm hex · mỗi nhóm 16 bit · tổng 128 bit§*0010=1 ← 8 hex groups · 16 bits each · 128 bits in all|/64=1 ← dấu :: thay cho các nhóm toàn số 0§/64=1 ← :: stands for the groups that are all zeros
0004:private = >10.x=10.x.x.x|172.16=172.16–31|192.168=192.168
0004:nat = flow|pc:192.168.1.23,phone:192.168.1.24,router:NAT,cloud:Internet|1>3 192.168.1.23|3>4 203.0.113.7|2>3 192.168.1.24|3>4 203.0.113.7 :: Bên ngoài chỉ thấy một địa chỉ cho cả nhà§3>4 203.0.113.7 :: The outside sees one address for the whole house
0004:apipa; 0011:169.254.x.x = term|win|$ ipconfig|*IPv4 Address . . : 169.254.77.12 ← không gặp được DHCP nên máy tự đặt§*IPv4 Address . . : 169.254.77.12 ← no DHCP answered, so the PC made one up|Default Gateway . :|// Kiểm tra dây và DHCP server, rồi:§// Check the cable and the DHCP server, then:|$ ipconfig /renew|*IPv4 Address . . : 192.168.1.23 ← gặp lại DHCP§*IPv4 Address . . : 192.168.1.23 ← DHCP is back
gateway sai = term|win|$ ping 192.168.1.50|*Reply from 192.168.1.50 ← trong subnet: được§*Reply from 192.168.1.50 ← inside the subnet: works|$ ping 8.8.8.8|*Destination host unreachable ← ra ngoài: không§*Destination host unreachable ← outside: no|$ ipconfig|*Default Gateway . : 192.168.1.254 ← đúng ra là 192.168.1.1§*Default Gateway . : 192.168.1.254 ← should be 192.168.1.1
dns sai; 0011:ip được, tên không = term|win|$ ping 8.8.8.8|*Reply from 8.8.8.8 ← bằng IP: được§*Reply from 8.8.8.8 ← by IP: works|$ ping www.example.com|*could not find host www.example.com ← bằng tên: không§*could not find host www.example.com ← by name: no|$ ipconfig /all|*DNS Servers . . . : 10.9.9.9 ← server này không còn§*DNS Servers . . . : 10.9.9.9 ← this server is gone
0005:thông số = >Resolution=resolution|PPI=pixel density|Hz=refresh rate|Color gamut=color gamut
0006:tốc độ quay = bars|ms|5,400 RPM=5.6=chờ 5.6 ms§5,400 RPM=5.6=waits 5.6 ms|7,200 RPM=4.2=4.2 ms|10,000 RPM=3=3 ms|*15,000 RPM=2=2 ms · đĩa quay nhanh thì dữ liệu tới đầu đọc sớm hơn§*15,000 RPM=2=2 ms · a faster disk brings the data to the head sooner
0006:0; 0010:raid 0 hỏng = >raid 0
0006:1 = >raid 1
0006:5 = >raid 5
0006:6 = >raid 6
0006:10 = >raid 10
multisocket = vs|pc:PC|1 socket · 1 CPU|4 khe RAM§4 RAM slots|;;|server:Server|2 socket · 2 CPU§2 sockets · 2 CPUs|+32 khe RAM§+32 RAM slots|+Chạy hàng chục máy ảo§+Runs dozens of virtual machines
0007:mật khẩu = >Boot=boot password|BIOS=bios/uefi passwords
0007:tpm · vt-x = >TPM=0007:tpm|Quạt§Fans=0007:fan|Nhiệt độ§Temperature=temperature|VT-x=0007:virtualization
0008:vị trí = vs|printer:Trong phòng khoá§printer:In a locked room|-Muốn in phải xin chìa khoá§-You need a key to print|-Không có ổ mạng§-No network socket|;;|printer:Ở lối đi§printer:In the hallway|+Ai cũng tới được§+Everyone can reach it|+Có ổ điện và dây mạng§+Has power and a network cable
0008:bảo mật = >User authentication=user authentication|Badging=badging|Secured print=secured print|Audit logs=audit logs
0008:quét = >Email=0008:email|SMB=0008:smb|Cloud=0008:cloud
0009:không dây = >NFC=nfc|Bluetooth=0009:bluetooth|Hotspot=tethering · hotspot
0009:mạng = >dữ liệu di động
0009:mục đích = >Sandbox=mục đích vm|Application virtualization=application virtualization|VDI=vdi
0009:container = >containers
0009:yêu cầu = >CPU · RAM=0009:cpu · ram|Storage=0009:storage|Network=0009:network|Security=0009:security
0009:dịch vụ = >IaaS=iaas|PaaS=paas|SaaS=saas
0009:triển khai = >Public=0009:public|Private=0009:private|Hybrid=0009:hybrid|Community=0009:community
0009:đặc tính = >Shared / dedicated=shared vs dedicated|Metered=metered utilization|Elasticity=elasticity|Availability=availability|File sync=file synchronization|Multitenancy=multitenancy
1 · nguồn = steps|0|Ổ cắm=cắm thử cái đèn§Wall outlet=try a lamp in it|Dây và công tắc PSU=cuối PSU có công tắc§Cable and PSU switch=at the back of the PSU|Dây nút nguồn=trên header mặt trước§Power button cable=on the front panel header|Đo PSU=PSU tester hoặc multimeter§Measure the PSU=PSU tester or multimeter
2 · post = >post beeps
3 · ổ khởi động; no boot device = >bootable device not found
4 · hệ điều hành = >BSOD=bsod|Tự tắt§Shuts off=random shutdown|Chậm§Slow=sluggish performance
sluggish = >sluggish performance
app crashes = >application crashes
data corruption = >data loss/corruption
chậm đọc/ghi = >extended read/write times
missing drive = >missing drives in os
0010:degraded = >raid failure
0010:s.m.a.r.t. = >s.m.a.r.t. failure
cursor drift / touch calibration = phone|Calibrate|text:Bấm chữ A mà ra chữ S§text:You tap A and get S|btn:*Calibrate|>>|big:＋|text:Chạm đúng dấu cộng ở 4 góc§text:Tap the plus sign in 4 corners|ok:Bấm A ra A§ok:A is A again
finishing issues; 0011:finishing = tab|Máy in báo,Làm gì§The printer says,What to do|Staple jam,Gỡ ghim kẹt và nạp đúng loại ghim§Staple jam,Remove the stuck staple and load the right kind|Punch waste full,Đổ ngăn giấy vụn§Punch waste full,Empty the paper bits|*Không báo gì mà không bấm ghim,Bật Staple trong driver§*Nothing but no staples,Turn on Staple in the driver
incorrect page orientation; 0011:orientation = win|Print|text:Bảng 14 cột: mất 6 cột bên phải§text:A 14-column table: 6 columns cut off|set*:Orientation=Portrait|>>|set:Orientation=Landscape|ok:Đủ 14 cột§ok:All 14 columns fit|note:Chỉnh trong ứng dụng, chưa được thì xem cài đặt máy in§note:Set it in the app; if that fails, in the printer settings
0011:battery health = >poor battery health
0011:no connectivity = >poor/no connectivity
wireless chập chờn = >intermittent wireless connectivity
0011:interference = >external interference
0011:authentication = >authentication failures
0011:slow speeds = >slow network speeds
poor voip = >poor voip quality
internet chập chờn = >intermittent internet connectivity
garbled = >garbled print
queue kẹt = >multiple prints pending in queue
0011:connectivity = >0011:connectivity issues

# ---------- Core 2 ----------
0012:máy tính = >Windows=0012:windows|macOS=0012:macos|Linux=0012:linux|ChromeOS=chromeos
0012:di động = >iOS=ios · ipados|Android=android
0012:eol = >end-of-life (eol)
0012:boot = >USB=usb · flash drive|Network=0012:network|Internet=internet-based|Ổ ngoài§External=external drive|Multiboot=multiboot
remote network install = >remote network installation
zero-touch = >zero-touch deployment
third-party driver = >third-party drivers
0012:format = >drive format
trước khi nâng cấp = >Sao lưu§Back up=0012:backup|App · driver=application · driver support|Phần cứng§Hardware=hardware compatibility
0012:home = tab|Windows Home,|Join domain,Không -§Join a domain,No -|Cho Remote Desktop nối vào,Không -§Accept Remote Desktop,No -|BitLocker,Không -§BitLocker,No -|gpedit.msc,Không -§gpedit.msc,No -|*RAM tối đa,128 GB§*Most RAM,128 GB
0012:pro = tab|Windows Pro,|Join domain,Có +§Join a domain,Yes +|Cho Remote Desktop nối vào,Có +§Accept Remote Desktop,Yes +|BitLocker,Có +§BitLocker,Yes +|gpedit.msc,Có +§gpedit.msc,Yes +|*RAM tối đa,2 TB§*Most RAM,2 TB
[lệnh] /? = term|win|$ chkdsk /?|Checks a disk and displays a status report.|CHKDSK [volume] [/F] [/R]|*  /F   Fixes errors on the disk. ← quên tham số thì hỏi chính lệnh đó§*  /F   Fixes errors on the disk. ← forgot the option? Ask the command itself|  /R   Locates bad sectors.
file explorer options = >File ẩn§Hidden files=view hidden files|Đuôi file§Extensions=hide extensions|General=general · view
power options = >Sleep=sleep · standby · suspend|Hibernate=hibernate|Power plans=power plans|Đóng nắp§Lid=closing the lid|Fast startup=fast startup|USB=usb selective suspend
personalization · apps = >Personalization=personalization|Apps=0013:apps
gaming · ease of access = >Gaming=gaming|Ease of Access=ease of access
privacy · update and security = >Privacy=privacy|Update=update and security
mapped drive = >mapped drives
network path = >network paths
0014:proxy = >proxy settings
sai gateway · sai dns = >Sai gateway§Wrong gateway=gateway sai|Sai DNS§Wrong DNS=dns sai
public · private = >Public=public network|Private=private network
0014:metered = >metered connection
0014:firewall = >Allow an app=application exceptions|wf.msc=0014:configuration
.dmg · .pkg · .app = >.dmg=.dmg|.pkg=.pkg|.app=.app
gỡ ứng dụng = >0014:uninstall
0014:thư mục = >/Applications=/applications|/Users=/users|/Library=/library|/System=/system
thực hành tốt = >Time Machine=time machine|Antivirus=0014:antivirus|RSR=updates · rsr
0015:khởi động = @linuxboot|0
0015:root = >root account
0015:đồ hoạ = >dedicated · integrated
yêu cầu khác = >32 · 64-bit=32-bit · 64-bit|RAM · CPU=vram · ram · cpu|Token=external hardware token|Storage=0015:storage
0015:phân phối = >DVD · USB=physical media|ISO=mountable iso|Tải về§Download=downloadable package|Image=image deployment
0015:ảnh hưởng = >Device=0015:device|Network=0015:network|Operation=0015:operation|Business=0015:business
0015:email = >email systems
0015:collaboration = >collaboration tools
0015:identity sync = >identity synchronization
0015:licensing = >licensing assignment
0016:acl = >acls
mdm · dlp · iam = >MDM=mdm|DLP=dlp|IAM=iam · directory services
least privilege · zero trust = >Least privilege=least privilege|Zero Trust=zero trust
0016:mobile digital key = phone|Wallet|big:🔑 CTY|text:Cửa chính§text:Main door|btn:*Chạm vào đầu đọc§btn:*Tap the reader|>>|big:🔓|ok:Cửa mở§ok:The door opens|note:Bằng NFC hoặc Bluetooth. Mất điện thoại thì khoá chìa này từ xa§note:Over NFC or Bluetooth. Lost the phone? Cancel this key remotely
0016:tài khoản = >Standard=standard|Administrator=administrator|Microsoft=local · microsoft account|Guest=guest|Power user=power user
0016:đăng nhập = >PIN · vân tay§PIN · fingerprint=log-in options|SSO=sso · saml
0016:active directory = >Join domain=joining domain|Login script=log-in script|OU=organizational units|Home folder=home folders|Group=security groups|Folder redirection=folder redirection
aes · tkip = >wpa3
spyware · keylogger · stalkerware = >Spyware=spyware|Keylogger=keylogger|Stalkerware=stalkerware
ransomware · cryptominer = >Ransomware=ransomware|Cryptominer=cryptominer
bec · insider · supply chain = >BEC=business email compromise|Insider=insider threat|Supply chain=supply chain · pipeline
0017:lỗ hổng = >Non-compliant=non-compliant systems|Unpatched=unpatched systems|Unprotected=unprotected systems|EOL=0017:eol|BYOD=byod
móc nhớ = >@@malwaresteps
0018:mật khẩu = >Length=length|Character types=character types · complexity|Uniqueness=uniqueness|Expiration=expiration
bios/uefi password = >bios/uefi passwords
0018:người dùng = >Windows + L=screensaver lock · log off|PII=secure pii and passwords|Password manager=password managers
0018:tài khoản = >Quyền§Rights=restrict user permissions|Giờ§Hours=restrict log-in times|Guest=disable guest account|Lockout=failed attempts lockout|Timeout=timeout/screen lock|Expiration=account expiration dates
0018:hệ thống = >Admin=change default admin|AutoRun=disable autorun|Services=disable unused services
0018:khoá màn hình = >screen locks
device encryption · configuration profiles = >Encryption=device encryption|Profiles=configuration profiles
0018:mất máy = >Locate=locator applications|Wipe=remote wipes|Backup=remote backup applications|Sai mã§Wrong code=failed log-in attempts restrictions
0018:chính sách = >MDM=mdm|BYOD=byod|Profile=profile security requirements
dùng lại ổ = >Format=standard formatting|Low-level format=low-level formatting|Wipe=erasing/wiping
thuê ngoài = >Vendor=third-party vendor|Certificate=certificate of destruction
0019:quy định = >regulatory · environmental
0019:router = >Password=change default passwords|Firmware=firmware updates|UPnP=upnp|IP filtering=ip filtering|Content filtering=content filtering|Screened subnet=screened subnet|HTTPS=secure management access
0019:wi-fi = >SSID=changing the ssid|SSID broadcast=disabling ssid broadcast|WPA3=wpa3|Guest=guest access
0019:tường lửa = >Ports=disabling unused ports|Port forwarding=port forwarding/mapping
0019:tải về = >Hash=trusted sources · hashing|Untrusted=untrusted sources|Patch=browser patching
0019:extensions = >extensions · plug-ins
0019:chứng chỉ = >valid certificates
0019:cài đặt = >Pop-up · ad=pop-up blocker · ad blocker|Cache=clearing cache · browsing data|Private mode=private-browsing mode|Sync=sign-in · data sync|Proxy=0019:proxy|Secure DNS=secure dns
chậm · tự tắt = >Chậm§Slow=startup|Tự tắt§Shuts off=frequent shutdowns
service không chạy = >services not starting
app crash = >applications crashing
low memory · usb resource = >Memory=low memory warnings|USB=usb controller resource warnings
instability = >system instability
0020:app = >Crash=fails to launch · crashes|Install=fails to update · install|Slow=slow to respond
0020:os update = >os fails to update
0020:kết nối = >Wi-Fi=0020:wi-fi|Bluetooth=0020:bluetooth|NFC=0020:nfc
pin · reboot = >Pin§Battery=battery life issues|Reboot=random reboots
không xoay = >screen does not autorotate
0020:rủi ro = >Store=unofficial app stores|Developer mode=developer mode|Root · jailbreak=root · jailbreak|Spoofing=application spoofing
0020:mất mạng = >unable to access the network
av lạ đòi tiền = >false antivirus alerts
file đổi tên, không mở = >altered system or personal files
thông báo web = >unwanted notifications
update lỗi + av tắt = >os update failures
0020:trình duyệt = >Pop-up=random/frequent pop-ups|Certificate=certificate warnings|Redirection=redirection|Chậm§Slow=degraded browser performance
0021:ghi chép = >Ticket=ticket|Ghi chú§Notes=clear written communication
0021:tài sản = >asset management
0021:tài liệu = >Incident report=incident report|SOP=sop|Knowledge base=knowledge base
0021:chuẩn bị = >Rollback=rollback plan|Backup=backup plan|Sandbox=sandbox testing|Owner=responsible staff member
0021:thứ tự = >@@changeflow
0021:khôi phục = >Restore=recovery|Test=backup testing
0021:luân phiên = >3-2-1=3-2-1|GFS=rotation
0021:điện = steps|0|Rút điện=trước khi mở máy§Unplug=before opening the PC|Nối đất=equipment grounding§Ground it=equipment grounding|Không mở PSU, CRT=tụ còn giữ điện sau khi rút§Never open a PSU or CRT=capacitors stay charged after unplugging|Cháy điện=bình Class C hoặc CO2, không dùng nước§Electrical fire=Class C or CO2 extinguisher, no water
0022:giấy phép = >License=licensing|EULA · DRM=eula · drm
0022:nói = >ngôn ngữ
0022:nghe = >Nghe§Listen=lắng nghe|Hỏi§Ask=làm rõ
0022:hành xử = >Đúng giờ§On time=đúng giờ · tập trung|Khách khó tính§Upset customer=khách khó tính
0022:riêng tư = >tài liệu riêng tư
vpn · msra · rmm = >VPN=vpn|MSRA=msra · quick assist|RMM=rmm|SPICE=spice|Third-party=third-party tools
0022:giới hạn = >limitations
0022:chính sách = >Policy=0022:policy|Integration=application integration
public vs private = >private vs public
`);
