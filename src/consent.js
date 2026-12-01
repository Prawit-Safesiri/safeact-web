// ความยินยอมคุกกี้เพื่อวัดผลโฆษณา Google Ads (เจ้าของสั่ง 1 ธ.ค. 2569 · PDPA + นโยบายความเป็นส่วนตัวข้อ 8)
//
// • แท็ก Google โหลดเฉพาะหลังผู้ใช้กด "ยอมรับ" — ยังไม่ตอบ / ไม่ยอมรับ = ไม่เรียกอะไรจาก Google เลย
// • ขอเฉพาะการวัดผลโฆษณา (นับว่ามีองค์กรสมัครจากโฆษณากี่ราย) — ไม่เปิดโฆษณาเฉพาะบุคคล (ad_personalization denied)
//   และไม่เปิด Google Analytics (analytics_storage denied)
// • คำตอบเก็บในคุกกี้ sa_consent บนโดเมน safeact.com ใช้ร่วมกับระบบสมาชิก member.safeact.com
//   (ฝั่งสมาชิกอ่านคุกกี้นี้ใน src/lib/ads-conversion.ts ก่อนนับยอดสมัคร/ชำระเงิน — แก้ชื่อหรือค่าต้องแก้ทั้งสองที่)
// • ถอนความยินยอมได้ทุกเมื่อที่ปุ่ม "ตั้งค่าคุกกี้" ท้ายเว็บไซต์ → ลบคุกกี้ _gcl_* ของ Google ทันที

export const GOOGLE_TAG_ID = 'GTM-NM6BX2WH'; // แท็ก Google ของบัญชี Google Ads "Safesiri" (ตัวนับ AW-18581572629)
const COOKIE = 'sa_consent';
const MAX_AGE = 180 * 24 * 60 * 60; // 180 วัน แล้วถามใหม่
const OPEN_EVENT = 'sa-consent-open';

/** 'granted' | 'denied' | null (ยังไม่ตอบ) */
export function readConsent() {
  if (typeof document === 'undefined') return null;
  const m = /(?:^|;\s*)sa_consent=(granted|denied)(?:;|$)/.exec(document.cookie);
  return m ? m[1] : null;
}

// บนเว็บจริงตั้งที่ระดับ safeact.com เพื่อให้ member.safeact.com อ่านได้ · บนเครื่อง (localhost) ใช้ host เดิม
function domainAttr() {
  const h = location.hostname;
  return h === 'safeact.com' || h.endsWith('.safeact.com') ? '; Domain=safeact.com' : '';
}

function writeCookie(name, value, maxAge) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; Max-Age=${maxAge}; Path=/${domainAttr()}; SameSite=Lax${secure}`;
}

// คุกกี้ของ Google Ads (_gcl_au, _gcl_aw, _gcl_gb …) — ลบทั้งระดับโดเมนและ host เมื่อผู้ใช้ถอนความยินยอม
function clearGoogleCookies() {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_gcl_'));
  for (const n of names) {
    writeCookie(n, '', 0);
    document.cookie = `${n}=; Max-Age=0; Path=/`;
  }
}

let tagLoaded = false;

/** โหลดแท็ก Google (ครั้งเดียว) — เรียกเฉพาะเมื่อ readConsent() === 'granted' */
export function loadGoogleTag() {
  if (tagLoaded || typeof window === 'undefined') return;
  tagLoaded = true;
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  window.gtag('js', new Date());
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;
  document.head.appendChild(s);
}

/** บันทึกคำตอบของผู้ใช้ */
export function setConsent(value) {
  writeCookie(COOKIE, value, MAX_AGE);
  if (value === 'granted') loadGoogleTag();
  else {
    if (tagLoaded) window.gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied' });
    clearGoogleCookies();
  }
}

/** เปิดแถบความยินยอมอีกครั้ง (ปุ่ม "ตั้งค่าคุกกี้" ท้ายเว็บไซต์) */
export function openConsent() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
export const CONSENT_OPEN_EVENT = OPEN_EVENT;
