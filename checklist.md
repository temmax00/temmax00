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
- [x] การ์ดสถิติ ภาษาที่ใช้บ่อย streak และกราฟ contribution แสดงผล
- [x] งู: `snake.yml` รันผ่าน มี branch `output` พร้อม `github-snake.svg` และ `github-snake-dark.svg`
 
## 🔗 ลิงก์ที่ยังต้องใส่จริง (placeholder '#')

| # | แพลตฟอร์ม | ที่อยู่ใน README | สถานะ |
|---|---|---|---|
| 1 | GitLab | Connect | ⬜ รอ URL |
| 2 | Freelancer | Connect | ⬜ รอ URL |
| 3 | Behance | Connect | ⬜ รอ URL |
| 4 | Product Hunt | Connect | ⬜ รอ URL |
| 5 | ChatGPT | Connect | ⬜ รอ URL |
| 6 | Claude | Connect | ⬜ รอ URL |
| 7 | Gemini | Connect | ⬜ รอ URL |
| 8 | Copilot | Connect | ⬜ รอ URL |
| 9 | Perplexity | Connect | ⬜ รอ URL |
| 10 | Grok | Connect | ⬜ รอ URL |
| 11 | Pinterest | Connect | ✅ https://pin.it/2hVjDCrqD |
| 12 | Reddit | Connect | ✅ https://www.reddit.com/user/Independent-Dig4353 |
| 13 | WhatsApp | Connect | ✅ https://wa.me/message/XHQYQVD4RUFPL1 |
| 14 | Messenger | Connect | ✅ https://m.me/saharat.yt29 |
| 15 | Slack | Connect | ⬜ รอ URL |
| 16 | Signal | Connect | ⬜ รอ URL |
| 17 | Twitch | Connect | ⬜ รอ URL |

> เปลี่ยน `#` เป็น URL จริงทีละแถว: แก้ทั้ง `README.md` และ `README.th.md` ใน commit เดียวกัน แล้วเปลี่ยนสถานะเป็น ✅

**ก่อนติ๊ก ต้องทดสอบจริงทุกครั้ง**
#### บันทึกการแก้
- 01/12/2026 เขียน checklist.md 
- 01/12/2026 ข้อ 1: เพิ่ม typing 4 ประโยค (EN `Fira Code` / TH `Kanit`), badge 4 อัน, followers, views; เปลี่ยนกฎ 325 บรรทัดเป็น parity ที่บังคับด้วย CI
- 01/12/2026 ข้อ 2: เพิ่มไอคอนเทคโนโลยี (skillicons 8 ตัว), การ์ดผลงานเด่น 2 ใบ, ตาราง repo 2 แถว
- 01/12/2026 ข้อ 3: ใส่ badge ครบ 17 แพลตฟอร์มเป็น placeholder `#` แล้ว — ลิงก์จริงยังรอเจ้าของ (ดูตารางด้านบน)
- 01/12/2026 ข้อ 4: เพิ่มการ์ดสถิติ 4 ใบ (profile-details, repos-per-language, streak, ghchart) — github-readme-stats/activity-graph ตายแล้วจึงไม่ใช้
- 01/12/2026 ข้อ 4: snake.yml รันผ่าน (ทุก 12 ชม.) branch `output` มี SVG 2 ไฟล์ ฝังด้วย `<picture>` light/dark แล้ว
- 01/12/2026 แก้หัวข้อ About me ที่ถูก HTML block กลืน (เพิ่มบรรทัดว่างคั่น); checker จับเคสนี้ได้แล้ว
- 01/12/2026 ใส่ลิงก์ Messenger จริง https://m.me/saharat.yt29 แทน `#` ทั้ง 2 ไฟล์ (เหลือ placeholder 16 แถว)
- 01/12/2026 ใส่ลิงก์ WhatsApp จริง https://wa.me/message/XHQYQVD4RUFPL1 แทน `#` ทั้ง 2 ไฟล์ (เหลือ placeholder 15 แถว)
- 01/12/2026 ใส่ลิงก์ Reddit จริง https://www.reddit.com/user/Independent-Dig4353 แทน `#` ทั้ง 2 ไฟล์ (เหลือ placeholder 14 แถว; Reddit ตอบ 403 กับการตรวจอัตโนมัติจากเครื่องนี้ แม้บัญชีตัวอย่างก็ 403 — ควรเปิดในเบราว์เซอร์ยืนยันเอง)
- 01/12/2026 ใส่ลิงก์ Pinterest จริง https://pin.it/2hVjDCrqD แทน `#` ทั้ง 2 ไฟล์ (เหลือ placeholder 13 แถว)
- 01/12/2026 เพิ่ม repo ใหม่ `cashflow` (JavaScript) ในตาราง Repositories/โปรเจกต์ ทั้ง 2 ไฟล์; ยังไม่มี description จึงเขียนว่า "ยังไม่มีคำอธิบาย"