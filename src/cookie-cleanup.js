// 3 ธ.ค. 2569 เจ้าของสั่งเอาแถบยินยอมคุกกี้ออก และเลิกวัดผล Google Ads (แถบ + แท็ก Google เคยอยู่ใน src/consent.js ช่วง 1–3 ธ.ค. 2569)
// ผู้ที่เคยกด "ยอมรับ" ยังมีคุกกี้ sa_consent=granted ที่ระดับ safeact.com (ระบบสมาชิก member.safeact.com อ่านค่านี้ก่อนนับยอดจากโฆษณา)
// และคุกกี้ _gcl_* ของ Google → ลบทิ้งเมื่อเปิดเว็บ เพื่อให้การวัดผลหยุดจริงทั้งเว็บและระบบสมาชิก ตามนโยบายความเป็นส่วนตัวข้อ 8
// ลบไฟล์นี้ได้หลัง มิ.ย. 2570 (คุกกี้เดิมหมดอายุภายใน 180 วัน)
// ⚠ ห้ามเพิ่มแท็กโฆษณา/วัดผลกลับโดยไม่ขอความยินยอม (PDPA) — ถ้าจะกลับมาวัดผล ต้องมีแถบยินยอมอีกครั้ง
export function clearOldAdCookies() {
  if (typeof document === 'undefined') return;
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim())
    .filter((n) => n === 'sa_consent' || n.startsWith('_gcl_'));
  if (!names.length) return;
  const h = location.hostname;
  const domain = h === 'safeact.com' || h.endsWith('.safeact.com') ? '; Domain=safeact.com' : '';
  for (const n of names) {
    document.cookie = `${n}=; Max-Age=0; Path=/${domain}`;   // คุกกี้ที่ตั้งไว้ระดับโดเมน (ใช้ร่วมกับระบบสมาชิก)
    document.cookie = `${n}=; Max-Age=0; Path=/`;             // คุกกี้ที่ตั้งไว้เฉพาะ host
  }
}
