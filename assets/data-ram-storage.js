// Drill decks for 220-1201 objectives 3.3 (RAM) and 3.4 (storage devices, RAID).
// Sources: CompTIA 220-1201 V15 objectives; Professor Messer "An Overview of Memory", "Memory Technologies",
// "Storage Devices", "RAID". Minimum drive counts for RAID 5/6 are standard values (Messer shows examples only).
window.RAM_STORAGE_DECKS = {
  "RAM": [
    { q: "Which memory module form factor is used in desktop computers?", vi: "Dạng thanh RAM nào dùng cho máy bàn?", a: ["DIMM"], note: "Dual In-line Memory Module" },
    { q: "Which smaller memory module form factor is used in laptops?", vi: "Dạng thanh RAM nhỏ nào dùng cho laptop?", a: ["SO-DIMM", "SODIMM"], note: "Khoảng nửa chiều dài DIMM, lẫy kẹp hai bên" },
    { q: "What physical feature prevents a DDR4 module from being installed in a DDR5 slot?", vi: "Đặc điểm vật lý nào ngăn cắm thanh DDR4 vào khe DDR5?", a: ["notch", "key", "the notch", "keying notch"], note: "Vị trí khấc khác nhau ở mỗi đời DDR" },
    { q: "Are DDR generations backward-compatible with each other? (yes / no)", vi: "Các đời DDR có tương thích ngược với nhau không?", a: ["no"], note: "DDR3, DDR4, DDR5 không cắm lẫn được" },
    { q: "Which type of memory detects and corrects memory errors so the system keeps running?", vi: "Loại RAM nào phát hiện và sửa lỗi bộ nhớ để máy vẫn chạy?", a: ["ECC", "error-correcting code", "error correction code"], note: "Thường dùng cho máy chủ" },
    { q: "Two matching modules installed in same-coloured slots to increase throughput form what configuration?", vi: "Hai thanh giống nhau cắm vào hai khe cùng màu để tăng băng thông gọi là cấu hình gì?", a: ["dual-channel", "dual channel"], note: "Có thể gấp đôi băng thông RAM ↔ CPU" },
    { q: "How many matching modules does a quad-channel configuration use?", vi: "Cấu hình quad-channel dùng bao nhiêu thanh giống nhau?", a: ["4", "four"], note: "Triple = 3 · quad = 4" },
    { q: "DDR transfers data on both edges of the clock. What does DDR stand for?", vi: "DDR là viết tắt của gì?", a: ["Double Data Rate"], note: "Gấp đôi dữ liệu mỗi chu kỳ so với SDR" }
  ],
  "Drives": [
    { q: "Which hard drive form factor is typical for desktops?", vi: "Ổ cứng cỡ nào thường dùng cho máy bàn?", a: ["3.5-inch", "3.5", "3.5 inch"], note: "Laptop: 2.5-inch" },
    { q: "Which hard drive form factor is typical for laptops?", vi: "Ổ cứng cỡ nào thường dùng cho laptop?", a: ["2.5-inch", "2.5", "2.5 inch"], note: "" },
    { q: "Name the fastest common hard drive spindle speed, in RPM.", vi: "Tốc độ quay ổ cứng nhanh nhất thường gặp (RPM)?", a: ["15000", "15,000", "15k"], note: "5,400 · 7,200 · 10,000 · 15,000 RPM" },
    { q: "Which SSD interface connects directly to PCIe for very low latency?", vi: "Giao tiếp SSD nào nối thẳng vào PCIe, độ trễ rất thấp?", a: ["NVMe", "non-volatile memory express"], note: "Non-Volatile Memory Express" },
    { q: "What is the maximum speed of SATA revision 3?", vi: "SATA phiên bản 3 tối đa bao nhiêu?", a: ["6 Gb/s", "6", "6Gbps", "6 Gbps"], note: "Messer: dùng chuẩn AHCI" },
    { q: "Which enterprise drive interface is serialized SCSI?", vi: "Giao tiếp ổ đĩa doanh nghiệp nào là SCSI nối tiếp?", a: ["SAS", "serial attached scsi"], note: "≈ 22.5 Gb/s" },
    { q: "Which SSD form factor plugs straight into the motherboard with no data or power cables and is 22 mm wide?", vi: "Dạng SSD nào cắm thẳng vào bo mạch, không cần cáp, rộng 22 mm?", a: ["M.2", "M2"], note: "Ngàm B, M hoặc B+M" },
    { q: "Which small SSD form factor was a stopgap before M.2 became common?", vi: "Dạng SSD nhỏ nào là giải pháp tạm trước khi M.2 phổ biến?", a: ["mSATA", "mini-SATA", "mini SATA"], note: "Mini-SATA" },
    { q: "Flash drives and memory cards are built on what type of non-volatile memory?", vi: "USB flash và thẻ nhớ dựa trên loại bộ nhớ không mất dữ liệu nào?", a: ["EEPROM", "flash"], note: "Số lần ghi có giới hạn" },
    { q: "Which optical format stores the most data: CD, DVD, or Blu-ray?", vi: "Định dạng đĩa quang nào chứa nhiều nhất: CD, DVD hay Blu-ray?", a: ["Blu-ray", "bluray", "blu ray"], note: "Đĩa quang: chậm hơn HDD/SSD, hợp lưu trữ lâu dài" }
  ],
  "RAID": [
    { q: "Which RAID level stripes data across drives with no redundancy?", vi: "RAID nào chia dữ liệu ra nhiều ổ, không dự phòng?", a: ["RAID 0", "0", "RAID0"], note: "Hỏng 1 ổ là mất hết" },
    { q: "Which RAID level keeps an exact mirror copy on a second drive?", vi: "RAID nào giữ bản sao y hệt trên ổ thứ hai?", a: ["RAID 1", "1", "RAID1"], note: "Mirroring — dung lượng dùng được 50%" },
    { q: "Which RAID level stripes with one distributed parity block and survives one drive failure?", vi: "RAID nào chia dải kèm một khối parity, chịu được hỏng 1 ổ?", a: ["RAID 5", "5", "RAID5"], note: "Tối thiểu 3 ổ" },
    { q: "Which RAID level uses two parity blocks and survives two drive failures?", vi: "RAID nào dùng hai khối parity, chịu được hỏng 2 ổ?", a: ["RAID 6", "6", "RAID6"], note: "Tối thiểu 4 ổ" },
    { q: "Which RAID level is a stripe of mirrors?", vi: "RAID nào là chia dải trên các cặp ổ soi gương?", a: ["RAID 10", "10", "RAID10", "RAID 1+0", "1+0"], note: "Tối thiểu 4 ổ" },
    { q: "What is the minimum number of drives for RAID 5?", vi: "RAID 5 cần tối thiểu mấy ổ?", a: ["3", "three"], note: "RAID 0/1: 2 · RAID 5: 3 · RAID 6/10: 4" },
    { q: "Four 2 TB drives are configured as RAID 5. How many TB are usable?", vi: "4 ổ 2 TB chạy RAID 5. Dùng được bao nhiêu TB?", a: ["6", "6 TB", "6TB"], note: "RAID 5: (n − 1) × dung lượng mỗi ổ" },
    { q: "Is RAID a replacement for backups? (yes / no)", vi: "RAID có thay thế được sao lưu (backup) không?", a: ["no"], note: "Messer: RAID không phải là backup" }
  ]
};
