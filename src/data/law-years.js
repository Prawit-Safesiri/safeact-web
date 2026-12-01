// รายชื่อกฎหมายใหม่รายเดือนทั้งปี — หน้า /law-updates/2569/ … (เจ้าของสั่ง 1 ธ.ค. 2569)
// มี 2 ชุดเหมือนตัวเลขกฎหมาย (laws.js):
//   • ชุดที่ build = src/data/laws-year.json (npm run sync:laws) — ⚠ ไม่ import ตรง ๆ ที่นี่
//     ไฟล์ใหญ่ (~190 KB) จึงแยกเป็นไฟล์ของหน้านี้เอง: ตอน prerender ใส่ผ่าน setYearsSnapshot() (src/entry-server.jsx)
//     ในเบราว์เซอร์โหลดด้วย loadYearsSnapshot() — main.jsx รอให้โหลดเสร็จก่อน hydrate หน้านี้ (HTML ตรงกันทุกตัวอักษร)
//   • ชุดล่าสุด = /api/laws-year.json ที่ server.cjs ดึงจากระบบสมาชิกทุก 30 นาที → เดือนปัจจุบันมีรายชื่อเพิ่มเองโดยไม่ต้อง build
// ข้อมูลบนเว็บมีเฉพาะสิ่งที่ดูฟรี (ชื่อ หน่วยงาน วันประกาศ ประเภท หมวด) — สรุป วันมีผล และฉบับเต็มอยู่ในระบบสมาชิกเท่านั้น
import { useEffect, useState } from 'react';
import { thMonth, thDate } from './law-rules.js';

const KINDS = ['new', 'amended', 'repealed'];
const isStr = (v) => typeof v === 'string' && v.trim() !== '';

// ตรวจรูปแบบ — คืนชื่อส่วนที่ผิด หรือ '' ถ้าถูกต้อง
export function checkYears(d) {
  if (!d || typeof d !== 'object' || !/^\d{4}-\d{2}-\d{2}$/.test(d.syncedIso)) return 'syncedIso';
  if (!Array.isArray(d.years) || !d.years.length) return 'years';
  for (const y of d.years) {
    if (!Number.isInteger(y?.be) || !Array.isArray(y.months) || !y.months.length) return `years ${y?.be}`;
    for (const m of y.months) {
      if (!/^\d{4}-\d{2}$/.test(m?.ym) || Number(m.ym.slice(0, 4)) + 543 !== y.be || !Array.isArray(m.laws)) return `months ${m?.ym}`;
      if (m.laws.some((r) => !isStr(r?.title) || !KINDS.includes(r.kind))) return `laws ${m.ym}`;
    }
  }
  return '';
}

export function deriveYears(d) {
  const syncYm = d.syncedIso.slice(0, 7);
  const years = d.years.map((y) => {
    const months = y.months.map((m) => {
      const c = { new: 0, amended: 0, repealed: 0 };
      for (const r of m.laws) c[r.kind] += 1;
      return { ...thMonth(m.ym), ym: m.ym, num: Number(m.ym.slice(5)), laws: m.laws, total: m.laws.length, ...c, partial: m.ym === syncYm };
    });
    const total = months.reduce((s, m) => s + m.total, 0);
    const withLaws = months.filter((m) => m.total > 0);
    return {
      be: y.be,
      months,
      total,
      // เฉลี่ยเฉพาะเดือนที่ครบเดือนแล้ว (เดือนปัจจุบันยังนับไม่ครบ ไม่เอามาหาร)
      avg: (() => { const full = months.filter((m) => !m.partial); return full.length ? Math.round(full.reduce((s, m) => s + m.total, 0) / full.length) : total; })(),
      peak: withLaws.reduce((a, b) => (b.total > a.total ? b : a), withLaws[0] ?? months[0]),
      latest: withLaws.at(-1) ?? months.at(-1),   // เดือนใหม่สุดที่มีกฎหมายแล้ว (เดือนที่เปิดให้ดูก่อน)
    };
  });
  return { syncedIso: d.syncedIso, syncedTh: thDate(d.syncedIso), years };
}

// ── ชุดที่ build ──
let snap = null;
export const setYearsSnapshot = (raw) => {
  const bad = checkYears(raw);
  if (bad) throw new Error(`src/data/laws-year.json ไม่ถูกต้อง (${bad}) — รัน npm run sync:laws ใหม่`);
  snap = deriveYears(raw);
};
export const loadYearsSnapshot = () => (snap
  ? Promise.resolve(snap)
  : import('./laws-year.json').then((m) => { if (!snap) setYearsSnapshot(m.default); return snap; }));

// ── ชุดล่าสุดจากเซิร์ฟเวอร์ ── ดึงครั้งเดียวต่อการเปิดเว็บ · ดึงไม่ได้ / ผิดรูปแบบ / เก่ากว่าชุดที่ build → ใช้ชุดที่ build ต่อ
let live = null;
const loadLive = (base) => {
  live ??= fetch('/api/laws-year.json', { headers: { Accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (d && !checkYears(d) && d.syncedIso >= base.syncedIso ? deriveYears(d) : null))
    .catch(() => null);
  return live;
};

// เรนเดอร์แรกใช้ชุดที่ build (ตรงกับ HTML ที่ prerender) · เปิดหน้านี้จากหน้าอื่นในเว็บ = null ระหว่างโหลด
export function useLawYears() {
  const [d, setD] = useState(snap);
  useEffect(() => {
    let on = true;
    loadYearsSnapshot()
      .then((s) => { if (on) setD((cur) => cur ?? s); return loadLive(s); })
      .then((l) => { if (on && l) setD(l); })
      .catch(() => {});
    return () => { on = false; };
  }, []);
  return d;
}
