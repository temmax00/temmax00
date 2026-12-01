# Checklist

- **วิธีใช้:** ทำข้อไหนเสร็จให้แก้ `[ ]` เป็น `[x]`
- **กฎหลัก:** ทุกครั้งที่แก้หน้าโปรไฟล์ แก้ทั้ง `README.md` (EN, หน้าหลัก) และ `README.th.md` (TH) ใน commit เดียวกัน

| ไฟล์ / ที่อยู่ | คืออะไร |
|---|---|
| `README.md`, `README.th.md` | หน้าโปรไฟล์ https://github.com/temmax00 |
| `.github/workflows/` | `readme-parity.yml` (เช็ค parity ทุก push) · `snake.yml` (งู ทุก 12 ชม.) |

---

## 🗺️ แผนงาน (ทำตามลำดับ)
### 1. About me
- [x] ข้อความพิมพ์อัตโนมัติ 4 ประโยค
- [x] repo ชื่อตรงกับ username (`temmax00/temmax00`) เป็น Public
- [x] `README.md` ภาษาอังกฤษเป็นหน้าหลัก `README.th.md` ภาษาไทยเป็นหน้ารอง
- [x] ลิงก์สลับภาษาเปิดไฟล์ถูก และภาษาที่เป็นตัวหนาตรงกับหน้านั้น
- [x] สองไฟล์มีโครงหัวข้อและชุดลิงก์เหมือนกัน (บังคับด้วย `node scripts/check-readmes.mjs` + CI)
- [x] ทุกประโยคแปลตรงกัน (ชื่อแบรนด์ในส่วนติดต่อคงเป็นภาษาอังกฤษ)
- [x] badge สีตามแบรนด์ 4 อัน และป้ายผู้ติดตาม
- [x] ป้ายจำนวนผู้เข้าชม (komarev.com) 
---
### 2. ผลงานและ repo
- [x] ไอคอนเทคโนโลยีแสดงครบ (skillicons.dev)
- [x] การ์ด pin ผลงานเด่น
- [x] ตาราง repo สาธารณะทั้งหมด พร้อมลิงก์เว็บ

### 3. contact & link social media

- [ ] ใส่ลิงก์จริงแทน `#` (GitLab, Freelancer, Behance, Product Hunt, AI 6 ตัว, Pinterest, Reddit, WhatsApp, Messenger, Slack, Signal, Twitch)

### 4. สถิติ
- [ ] การ์ดสถิติ ภาษาที่ใช้บ่อย streak และกราฟ contribution แสดงผล
- [ ] งู: `snake.yml` รันผ่าน มี branch `output` พร้อม `github-snake.svg` และ `github-snake-dark.svg`
 
**ก่อนติ๊ก ต้องทดสอบจริงทุกครั้ง**
#### บันทึกการแก้
- 01/12/2026 เขียน checklist.md 
- 01/12/2026 ข้อ 1: เพิ่ม typing 4 ประโยค (EN `Fira Code` / TH `Kanit`), badge 4 อัน, followers, views; เปลี่ยนกฎ 325 บรรทัดเป็น parity ที่บังคับด้วย CI
- 01/12/2026 ข้อ 2: เพิ่มไอคอนเทคโนโลยี (skillicons 8 ตัว), การ์ดผลงานเด่น 2 ใบ, ตาราง repo 2 แถว