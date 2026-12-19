# Wap Download

เว็บไซต์คลังโปรแกรมภาษาไทยสำหรับเผยแพร่ด้วย GitHub Pages

## แก้ไขรายการโปรแกรม
เปิด `data/software.json` แล้วเพิ่มหรือแก้ไขข้อมูล โดยแต่ละรายการมี:
- `id`: รหัสรายการที่ไม่ซ้ำกัน
- `name`: ชื่อโปรแกรม
- `version`: เวอร์ชัน
- `category`: หมวดหมู่
- `size`: ขนาดไฟล์
- `icon`: สัญลักษณ์ประกอบ
- `description`: รายละเอียด
- `downloadUrl`: ลิงก์ดาวน์โหลดจริง

## เผยแพร่ด้วย GitHub Pages
1. สร้าง Repository ใหม่ชื่อ `wap-download` บน GitHub
2. อัปโหลดไฟล์และโฟลเดอร์ทั้งหมดในโปรเจกต์นี้ไว้ที่ระดับบนสุดของ Repository
3. เปิด Settings > Pages
4. ใน Build and deployment เลือก Deploy from a branch
5. เลือก Branch `main` และ Folder `/ (root)` แล้วกด Save
6. รอ GitHub สร้างเว็บไซต์ จากนั้นเปิด URL ที่แสดงในหน้า Pages

## หมายเหตุ
- ตัวอย่างโปรแกรมใน JSON เป็นข้อมูลตัวอย่าง ต้องแทนที่ด้วยข้อมูลจริง
- เปลี่ยน `downloadUrl` เป็น URL ดาวน์โหลดที่ใช้งานได้จริง
- GitHub Pages เป็นเว็บแบบ Static ไม่มีระบบล็อกอินหรืออัปโหลดไฟล์ฝั่งเซิร์ฟเวอร์
- ห้ามใส่รหัสผ่าน, API Key หรือ Backblaze Application Key ในไฟล์ที่เผยแพร่
