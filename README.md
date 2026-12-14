# agrenor-assets

ภาพ เสียง ฟอนต์ ของเกม Agrenor (repo โค้ด: `ekkavish31/project-agrenor-tactical-card-game`)

- repo นี้คือโฟลเดอร์ `assets/` ของเกม: clone มาไว้ที่ `assets/` ใน repo โค้ด
  `node tools/fetch-assets.cjs` (ใน repo โค้ด) ทำให้เอง
- ตอน deploy และใน CI workflow ของ repo โค้ดดึง repo นี้มาวางที่ `assets/` แล้วรวมเป็นเว็บเดียว เกมจึงยังเรียก `assets/...` โดเมนเดิม
- editor ในเบราว์เซอร์ push ไฟล์ `assets/*` เข้ามาที่นี่ (ตัด `assets/` หน้าชื่อออก) แล้วจึง push manifest/โค้ดเข้า repo โค้ด
- path ในนี้ = path ในเกมโดยไม่มี `assets/` นำหน้า เช่น `tactics/...` = `assets/tactics/...`
