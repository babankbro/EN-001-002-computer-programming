# สื่อการสอนรายวิชาการโปรแกรมคอมพิวเตอร์

> Computer Programming Teaching Materials — Next.js Documentation Site

เว็บไซต์รวบรวมสื่อการสอนรายวิชาการโปรแกรมคอมพิวเตอร์ทั้ง 8 บทเรียน พร้อมลิงก์ไปยังสไลด์ ใบงาน แบบทบทวน และเอกสารเนื้อหาประกอบการเรียน ออกแบบ UI คล้าย Google Gemini API Docs พร้อม Sidebar Navigation

## โครงสร้างโปรเจกต์

```
OnlineContent/
├── app/                        ← Next.js App Router
│   ├── layout.tsx              ← Root layout (Prompt font, AppShell)
│   ├── page.tsx                ← หน้าหลัก (ภาพรวมรายวิชา)
│   ├── globals.css             ← Global styles + prose-docx
│   ├── module/[id]/page.tsx    ← หน้าเนื้อหาบทเรียน (docx → HTML)
│   ├── lab/[id]/page.tsx       ← หน้าใบงาน (docx → HTML)
│   └── api/content/[...path]/  ← API route ให้บริการไฟล์ PDF/HTML
├── components/
│   ├── AppShell.tsx            ← Layout wrapper (Header + Sidebar + Main)
│   ├── Header.tsx              ← Top navigation bar
│   └── Sidebar.tsx             ← Collapsible sidebar navigation
├── lib/
│   ├── modules-data.ts         ← ข้อมูล 8 บทเรียน + file mapping
│   └── content.ts              ← อ่าน .docx → HTML ด้วย mammoth
├── content/                    ← ไฟล์เนื้อหาทั้งหมด (existing)
│   ├── study_materials/        ← Module & Lab .docx
│   ├── lab_pdf/                ← ใบงาน PDF
│   ├── SHEET/                  ← Review Sheet HTML/PDF
│   ├── slide_pdf/              ← Slide PDF
│   └── book1.pdf               ← เอกสารประกอบการสอน
├── package.json
├── tailwind.config.ts
└── README.md
```

## วิธีใช้งาน

```bash
# ติดตั้ง dependencies
npm install

# รัน development server
npm run dev
# เปิด http://localhost:3000

# Build สำหรับ production
npm run build
npm start
```

## ฟีเจอร์

- **Docs-style Layout** — Sidebar + Content area คล้าย Google Gemini API Docs
- **DOCX Rendering** — แปลง .docx เป็น HTML อัตโนมัติด้วย mammoth
- **Dark / Light Mode** — สลับธีมได้ (บันทึกค่าอัตโนมัติ)
- **Search** — ค้นหาบทเรียนด้วยคีย์เวิร์ด (Ctrl+K)
- **Responsive** — รองรับ Desktop, Tablet, Mobile
- **Sidebar Navigation** — Collapsible sections (Modules, Labs, Slides, Review Sheets)
- **Prev/Next Navigation** — นำทางระหว่างบทเรียน
- **File Serving API** — ให้บริการ PDF, HTML ผ่าน `/api/content/...`
- **Prompt Font** — ฟอนต์ภาษาไทย Prompt จาก Google Fonts

## บทเรียน

| บท | ชื่อบทเรียน | หัวข้อ (EN) |
|----|------------|-------------|
| 01 | เริ่มต้นเขียนโปรแกรม | Get Started with Python |
| 02 | ตัวแปร ชนิดข้อมูล และคณิตศาสตร์ | Variable, Type, Memory & Basic Math |
| 03 | การควบคุมการไหลของโปรแกรม | Flow Control |
| 04 | ฟังก์ชัน | Functions |
| 05 | การออกแบบจากบนลงล่าง | Top-Down Design & Program |
| 06 | การจัดการข้อมูลและไฟล์ | Work with Data & File CSV |
| 07 | อินเทอร์เน็ตของสรรพสิ่ง | Internet of Things (IoT) |
| 08 | คลาสและวัตถุ | Class and Objects |

## เทคโนโลยี

- **[Next.js 14](https://nextjs.org/)** — App Router, Server Components
- **[TailwindCSS](https://tailwindcss.com/)** + @tailwindcss/typography
- **[Lucide React](https://lucide.dev/)** — Icons
- **[mammoth](https://github.com/mwilliamson/mammoth.js)** — DOCX → HTML
- **[Google Fonts](https://fonts.google.com/)** — Prompt (Thai)

---

**ผู้จัดทำ:** ผศ.ดร. สรายุทธ กรวิรัตน์  
**สาขาวิชา:** วิศวกรรมคอมพิวเตอร์  
**ปีการศึกษา:** 2568
