// Core 2 scenario simulation 27: repair name resolution between two PCs. Load after data-sim-more.js. Engine: assets/sim.js.
// The terminals share one state: dns = record on the DNS server, cache = entry on FRONT (null = empty). Written for this course.
(function () {
  const INK = "#263445", OLD = "172.16.5.30", NEW = "172.16.8.30";
  const reply = (ip, ttl) => Array(4).fill(`Reply from ${ip}: bytes=32 time=1ms TTL=${ttl}`).join("\n");
  const stats = (ip, ok) => `\n\nPing statistics for ${ip}:\n    Packets: Sent = 4, Received = ${ok ? 4 : 0}, Lost = ${ok ? 0 : 4} (${ok ? 0 : 100}% loss)`;
  const ping = (name, ip, ok) => `\nPinging ${name ? `${name} [${ip}]` : ip} with 32 bytes of data:\n` + (ok ? reply(ip, 127) : Array(4).fill("Request timed out.").join("\n")) + stats(ip, ok);
  // Windows asks its own cache first; an empty cache is filled from the DNS server.
  const resolve = (s) => s.cache || (s.cache = s.dns);
  const cfg = (host, ip, gw, mac) => `\nWindows IP Configuration\n\n   Host Name . . . . . . . . . . . . : ${host}\n   Primary Dns Suffix  . . . . . . . : lakeside.example\n\nEthernet adapter Ethernet:\n\n   Physical Address. . . . . . . . . : ${mac}\n   IPv4 Address. . . . . . . . . . . : ${ip}\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : ${gw}\n   DNS Servers . . . . . . . . . . . : 172.16.5.2`;
  const flushed = "\nWindows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache.";
  const registering = "\nWindows IP Configuration\n\nRegistration of the DNS resource records for all adapters of this computer has been initiated.";
  const net67 = "System error 67 has occurred.\n\nThe network name cannot be found.", net53 = "System error 53 has occurred.\n\nThe network path was not found.";

  const front = [
    [/^hostname$/i, "FRONT"],
    [/^ipconfig( \/all)?$/i, cfg("FRONT", "172.16.5.61", "172.16.5.1", "00-1A-2B-10-20-61")],
    [/^ipconfig \/displaydns$/i, (s) => (s.cache ? `\nWindows IP Configuration\n\n    archive.lakeside.example\n    ----------------------------------------\n    Record Type . . . . . : 1\n    A (Host) Record . . . : ${s.cache}` : "\nWindows IP Configuration\n\nCould not display the DNS Resolver Cache.")],
    [/^ipconfig \/flushdns$/i, (s) => { s.cache = null; return flushed; }],
    [/^ipconfig \/registerdns$/i, registering],
    [/^ipconfig \/(renew|release)$/i, "The operation failed as no adapter is in the state permissible for this operation."],
    [/^ping archive(\.lakeside\.example)?$/i, (s) => { const ip = resolve(s); if (ip === NEW) s.pinged = true; return ping("archive.lakeside.example", ip, ip === NEW); }],
    [/^ping 172\.16\.8\.30$/i, ping("", NEW, true)], [/^ping 172\.16\.5\.30$/i, ping("", OLD, false)],
    [/^ping 172\.16\.5\.(1|2)$/i, (s, m) => ping("", "172.16.5." + m[1], true)],
    [/^nslookup archive(\.lakeside\.example)?$/i, (s) => `Server:  dns1.lakeside.example\nAddress:  172.16.5.2\n\nName:    archive.lakeside.example\nAddress:  ${s.dns}`],
    [/^net use$/i, (s) => (s.map ? `New connections will be remembered.\n\nStatus       Local     Remote\n--------------------------------------------\nOK           ${s.map}        ${s.path}` : "New connections will be remembered.\n\nThere are no entries in the list.")],
    [/^net use ([a-z]:) \/delete$/i, (s, m) => { if (s.map !== m[1].toUpperCase()) return "The network connection could not be found."; s.map = null; return `${m[1].toUpperCase()} was deleted successfully.`; }],
    [/^net use ([a-z]:|\*) "?(\\\\([^\\ "]+)\\([^\\ "]+))\\?"?( \/persistent:(yes|no))?$/i, (s, m) => {
      const d = m[1] === "*" ? "Z:" : m[1].toUpperCase(), host = m[3].toLowerCase(), named = /^archive(\.lakeside\.example)?$/.test(host);
      if (d === "C:" || s.map === d) return "System error 85 has occurred.\n\nThe local device name is already in use.";
      if (named ? resolve(s) !== NEW : host !== NEW) return net53;
      if (m[4].toLowerCase() !== "ledgers") return net67;
      s.map = d; s.path = m[2]; if (named) s.mapped = true;
      return "The command completed successfully.";
    }],
    [/^dir ([a-z]:)\\?$/i, (s, m) => (s.map === m[1].toUpperCase() ? ` Directory of ${s.map}\\\n\n12/01/2026  09:12 AM            48,220 ledger-november.xlsx\n12/21/2026  04:55 PM            51,904 ledger-december.xlsx\n               2 File(s)        100,124 bytes` : "The system cannot find the path specified.")]
  ];
  const archive = [
    [/^hostname$/i, "ARCHIVE"],
    [/^ipconfig( \/all)?$/i, cfg("ARCHIVE", NEW, "172.16.8.1", "00-1A-2B-30-40-30")],
    [/^ipconfig \/registerdns$/i, (s) => { s.dns = NEW; return registering; }],
    [/^ipconfig \/flushdns$/i, flushed],
    [/^ping front(\.lakeside\.example)?$/i, ping("front.lakeside.example", "172.16.5.61", true)], [/^ping 172\.16\.5\.61$/i, ping("", "172.16.5.61", true)],
    [/^ping 172\.16\.8\.1$/i, ping("", "172.16.8.1", true)],
    [/^nslookup archive(\.lakeside\.example)?$/i, (s) => `Server:  dns1.lakeside.example\nAddress:  172.16.5.2\n\nName:    archive.lakeside.example\nAddress:  ${s.dns}`],
    [/^net share$/i, "Share name   Resource                        Remark\n-------------------------------------------------------\nIPC$                                         Remote IPC\nledgers      D:\\Ledgers\nThe command completed successfully."]
  ];
  const pc = (x, y, name, ip, role) => `<g transform="translate(${x} ${y})"><rect x="-62" y="-44" width="124" height="78" rx="6" fill="#1b2430"/><rect x="-54" y="-36" width="108" height="62" fill="#3b7dbd"/><text y="0" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${name}</text><path d="M0 34v14M-32 50h64" stroke="#1b2430" stroke-width="7"/><text y="76" text-anchor="middle" font-size="14" font-weight="700">${role}</text><text y="94" text-anchor="middle" font-size="14">${ip}</text></g>`;
  const task = (en, vi, id) => `<div class="sim-task">{{k:${id}}}<div><span class="en-t">${en}</span><span class="vi-t">${vi}</span></div></div>`;

  SIMS.push({
    core: "Core 2", obj: "1.5", minutes: 8, title: "The archive PC moved: repair it by name",
    state: () => ({ dns: OLD, cache: OLD, map: null, path: "", pinged: false, mapped: false }),
    q: `<p>Yesterday ARCHIVE moved to another network and got a new static IP address. Today Emma, who uses FRONT, cannot open the <b>ledgers</b> share on ARCHIVE by computer name.</p><ul><li>Use both command lines to find and repair the problem.</li><li>Verify by name, then map a drive to the share <b>by computer name</b>.</li><li>Answer the questions in the Report tab.</li></ul><p>Your commands are scored when you submit. Type <code>help</code> to see what is available.</p>`,
    vi: `<p>Hôm qua ARCHIVE được chuyển sang mạng khác và nhận địa chỉ IP tĩnh mới. Hôm nay Emma, người dùng máy FRONT, không mở được thư mục chia sẻ <b>ledgers</b> trên ARCHIVE bằng tên máy.</p><ul><li>Dùng dòng lệnh của cả hai máy để tìm lỗi và sửa.</li><li>Kiểm chứng bằng tên, rồi map một ổ mạng tới thư mục đó <b>bằng tên máy</b>.</li><li>Trả lời các câu hỏi ở tab Report.</li></ul><p>Các lệnh bạn gõ được chấm khi nộp bài. Gõ <code>help</code> để xem lệnh dùng được.</p>`,
    terms: {
      front: { prompt: "C:\\Users\\emma>", cmds: front, help: ["ipconfig /all   (also: /displaydns  /flushdns  /registerdns)", "ping <name or address>", "nslookup <name>", "net use", "net use <drive>: \\\\<computer>\\<share>", "net use <drive>: /delete", "dir <drive>:", "hostname", "cls"] },
      archive: { prompt: "C:\\Users\\admin>", cmds: archive, help: ["ipconfig /all   (also: /flushdns  /registerdns)", "ping <name or address>", "nslookup <name>", "net share", "hostname", "cls"] }
    },
    tabs: [
      { name: "Network", html: `<div class="sim-scroll"><div class="sim-scene" style="aspect-ratio:900/360"><svg viewBox="0 0 900 360" font-family="sans-serif" fill="${INK}"><rect width="900" height="360" fill="#eef3f8"/><rect x="20" y="40" width="520" height="300" rx="10" fill="#dff2e7" stroke="#1f7a4d" stroke-width="2"/><rect x="620" y="40" width="260" height="300" rx="10" fill="#fdeccf" stroke="#e08a00" stroke-width="2"/><text x="280" y="66" text-anchor="middle" font-weight="700">Office network 172.16.5.0/24</text><text x="750" y="66" text-anchor="middle" font-weight="700">Storage network 172.16.8.0/24</text>
        <path d="M130 190H750" stroke="${INK}" stroke-width="4"/>${pc(130, 190, "FRONT", "172.16.5.61", "Emma's PC")}<g transform="translate(380 190)"><rect x="-42" y="-52" width="84" height="100" rx="5" fill="#44546a"/><path d="M-30-38h60M-30-22h60M-30-6h60" stroke="#c6ccd3" stroke-width="7"/><text y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">DNS</text><text y="76" text-anchor="middle" font-size="14" font-weight="700">DNS server</text><text y="94" text-anchor="middle" font-size="14">172.16.5.2</text></g>
        <g transform="translate(580 190)"><circle r="32" fill="#1668c7"/><path d="M-18 0h36M10-8l9 8-9 8M-10-8l-9 8 9 8" stroke="#fff" stroke-width="4" fill="none"/><text y="54" text-anchor="middle" font-size="14" font-weight="700">Router</text></g>${pc(750, 190, "ARCHIVE", "New address: find it", "Share: ledgers")}</svg></div></div>` },
      { name: "FRONT", html: `{{t:front}}` },
      { name: "ARCHIVE", html: `{{t:archive}}` },
      { name: "Report", html: `<h4>Work to complete at the command lines</h4>${task("The DNS server has the new address of ARCHIVE.", "DNS server có địa chỉ mới của ARCHIVE.", "k1")}${task("FRONT no longer uses the old address.", "FRONT không còn dùng địa chỉ cũ.", "k2")}${task("The name ARCHIVE answers a ping from FRONT.", "Từ FRONT ping bằng tên ARCHIVE có trả lời.", "k3")}${task("A drive on FRONT is mapped to the share by computer name.", "FRONT có ổ mạng map tới thư mục chia sẻ bằng tên máy.", "k4")}<h4>Questions</h4><div class="sim-form wide"><label>New address of ARCHIVE {{s:q1}}</label><label>ping by address works, but ping by name fails. This proves that {{s:q2}}</label><label>Before the repair, why is ipconfig /flushdns on FRONT not enough by itself? {{s:q3}}</label></div>` }
    ],
    answers: {
      k1: { label: "Update the DNS record", done: (s) => s.dns === NEW, a: "On ARCHIVE: ipconfig /registerdns", why: "/registerdns chạy trên máy VỪA ĐỔI địa chỉ, để máy đó báo địa chỉ mới cho DNS server." },
      k2: { label: "Clear the old address on FRONT", done: (s) => s.dns === NEW && s.cache !== OLD, a: "On FRONT, after the DNS record is updated: ipconfig /flushdns", why: "/flushdns chạy trên máy KHÔNG KẾT NỐI ĐƯỢC. Nếu flush trước khi sửa DNS server rồi ping lại, FRONT sẽ hỏi server và nhớ lại địa chỉ cũ, phải flush lần nữa." },
      k3: { label: "Verify by name", done: (s) => s.pinged, a: "On FRONT: ping archive (replies from 172.16.8.30)", why: "Phải ping bằng tên. Ping bằng địa chỉ vốn đã chạy từ đầu nên không chứng minh được là đã sửa xong." },
      k4: { label: "Map the share by name", done: (s) => s.mapped, a: "On FRONT: net use L: \\\\archive\\ledgers", why: "Đây mới là việc Emma cần. Map bằng địa chỉ IP cũng mở được, nhưng lần sau đổi địa chỉ là hỏng lại, và đề yêu cầu dùng tên máy." },
      q1: { label: "New address", a: NEW, opts: [NEW, OLD, "172.16.8.1", "172.16.5.2", "172.16.5.61"], why: "Lấy từ ipconfig trên ARCHIVE. 172.16.5.30 là địa chỉ cũ mà ping bằng tên còn trỏ tới." },
      q2: { label: "What the two pings prove", a: "The network path is good, and name resolution is wrong", opts: ["The network path is good, and name resolution is wrong", "The router is down", "The share permissions are wrong", "The subnet mask on FRONT is wrong", "ARCHIVE is turned off"], obj: "1.7", why: "Tới được bằng địa chỉ nghĩa là cáp, router, gateway đều tốt. Chỉ còn khâu đổi tên thành địa chỉ." },
      q3: { label: "Why flushdns is not enough", a: "The DNS server still gives out the old address", opts: ["The DNS server still gives out the old address", "The command needs a restart of the router", "It only works with IPv6", "It deletes the network adapter's settings", "FRONT has no DNS server"], obj: "1.7", why: "nslookup archive hỏi thẳng DNS server và lúc đầu vẫn ra 172.16.5.30. Xóa cache xong, FRONT hỏi lại server thì nhận đúng địa chỉ cũ đó." }
    }
  });
})();
