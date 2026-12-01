import { useEffect, useRef, useState } from 'react';

// ภาพจำลองหน้า "ทะเบียนกฎหมาย" ของระบบสมาชิก (member.safeact.com/legal-register · แอป iPhone หน้าเดียวกัน)
// เจ้าของสั่ง 1 ธ.ค. 2569: ฟีเจอร์นี้มีจริงในระบบ (แผน Business ขึ้นไป) แต่เว็บยังไม่พูดถึง
//
// ⚠ แสดงเฉพาะสิ่งที่หน้าจริงมี (ตรวจกับ safeact-connect-hub src/routes/legal-register.tsx + src/lib/legal-register.ts 1 ธ.ค. 2569)
//   • หัวหน้า: "ทะเบียนกฎหมาย" · "ระบุกฎหมายที่เกี่ยวข้อง ประเมินความสอดคล้อง และออกรายงานให้ผู้ตรวจ" · ปุ่ม "ส่งออกรายงานสำหรับผู้ตรวจ (PDF)"
//   • ตัวกรองมาตรฐาน ISO 9001 / 14001 / 45001 · การ์ด "ภาพรวมความสอดคล้อง" วง % + ยอด 4 สถานะ + "รอบประเมินถัดไป (ทุก 6 เดือน)"
//   • % = สอดคล้อง ÷ (ทั้งหมด − ไม่เกี่ยวข้อง) · วงเขียวเมื่อ ≥ 80% · สีสถานะตาม VERDICT_UI ของแอป
//   • รายการ: แถบสีสถานะ · ชื่อกฎหมาย · ป้ายสถานะ · หลักฐาน · มาตรฐาน · ผู้ประเมิน · วันที่ พ.ศ.
// ข้อมูลในภาพเป็นตัวอย่าง (ชื่อกฎหมายเป็นกฎหมายจริง ผลประเมินสมมติ) — ใต้ภาพต้องมีหมายเหตุ "ภาพจำลอง"
// variant="summary" = เฉพาะการ์ดภาพรวม (ไทล์หน้าแรก)
// SEO: ภาพประกอบ (role="img" + data-nosnippet) · ไม่มี JS / ลดการเคลื่อนไหว = แสดงสภาพสุดท้ายนิ่ง

const COUNTS = { compliant: 10, non_compliant: 1, pending: 1, not_applicable: 2 };
const TOTAL = Object.values(COUNTS).reduce((a, b) => a + b, 0);
const PCT = Math.round((COUNTS.compliant / (TOTAL - COUNTS.not_applicable)) * 100);
const LABEL = { compliant: 'สอดคล้อง', non_compliant: 'ไม่สอดคล้อง', pending: 'รอประเมิน', not_applicable: 'ไม่เกี่ยวข้อง' };
const ORDER = ['compliant', 'non_compliant', 'pending', 'not_applicable'];

const ROWS = [
  { v: 'non_compliant', t: 'กฎกระทรวงฯ ความร้อน แสงสว่าง และเสียง พ.ศ. 2561', ev: 'ผลตรวจวัดเสียงจุด P3 เกิน 85 dB(A) · วางแผนแก้ไขแล้ว', std: ['ISO 45001', 'ISO 14001'], who: 'จป.วิชาชีพ · 12 พ.ย. 2569' },
  { v: 'pending', t: 'กฎกระทรวงฯ การป้องกันและระงับอัคคีภัย พ.ศ. 2555', ev: '', std: ['ISO 45001'], who: '' },
  { v: 'compliant', t: 'พ.ร.บ.ความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงาน พ.ศ. 2554', ev: 'มีนโยบายและแผนงานความปลอดภัยประจำปี', std: ['ISO 45001'], who: 'จป.วิชาชีพ · 12 พ.ย. 2569' },
  { v: 'compliant', t: 'กฎกระทรวงการจัดให้มีเจ้าหน้าที่ความปลอดภัยในการทำงานฯ พ.ศ. 2565', ev: 'แต่งตั้ง จป. และ คปอ. ครบตามบัญชี', std: ['ISO 45001'], who: 'จป.วิชาชีพ · 12 พ.ย. 2569' },
];
const CHIPS = [['ทุกมาตรฐาน', TOTAL], ['ISO 9001', 3], ['ISO 14001', 6], ['ISO 45001', 12]];
const ARIA = `ภาพจำลองหน้าทะเบียนกฎหมายของ SafeAct: ภาพรวมความสอดคล้อง ${PCT}% (สอดคล้อง ${COUNTS.compliant} ไม่สอดคล้อง ${COUNTS.non_compliant} รอประเมิน ${COUNTS.pending} ไม่เกี่ยวข้อง ${COUNTS.not_applicable}) ตัวกรองมาตรฐาน ISO 9001 14001 45001 รายการกฎหมายพร้อมผลประเมิน หลักฐาน และปุ่มส่งออกรายงาน PDF สำหรับผู้ตรวจ ข้อมูลในภาพเป็นตัวอย่าง`;

const R = 44, C = 2 * Math.PI * R;

function Summary() {
  return (
    <section className="rgm__card rgm__sum">
      <div className="rgm__cardhead">
        <p className="rgm__h">ภาพรวมความสอดคล้อง</p>
        <span className="rgm__pill">ทุกมาตรฐาน</span>
      </div>
      <div className="rgm__sumrow">
        <div className="rgm__ring">
          <svg viewBox="0 0 104 104" aria-hidden="true">
            <circle cx="52" cy="52" r={R} fill="none" strokeWidth="10" stroke="#e8e8ed" />
            <circle className="rgm__arc" cx="52" cy="52" r={R} fill="none" strokeWidth="10" strokeLinecap="round"
              stroke={PCT >= 80 ? '#03a10e' : '#f56300'} strokeDasharray={C} style={{ '--c': C, '--off': C * (1 - PCT / 100) }} />
          </svg>
          <span className="rgm__pct"><b>{PCT}%</b><small>สอดคล้อง</small></span>
        </div>
        <dl className="rgm__counts">
          {ORDER.map((v) => (
            <div key={v}><dt><i className={`rgm__dot is-${v}`} />{LABEL[v]}</dt><dd>{COUNTS[v]}</dd></div>
          ))}
        </dl>
      </div>
      <div className="rgm__next">
        <span className="rgm__cal" aria-hidden="true" />
        <div><p>รอบประเมินถัดไป <span className="rgm__nw">(ทุก 6 เดือน)</span></p><small>ISO 14001 / 45001 ข้อ 6.1.3, 9.1.2</small></div>
      </div>
    </section>
  );
}

export default function RegisterMotion({ variant = 'full' }) {
  const ref = useRef(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // เล่นครั้งเดียวเมื่อเลื่อนมาถึง (ไม่วน) — สภาพสุดท้ายคือภาพนิ่งที่ prerender ไว้
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  if (variant === 'summary') {
    return (
      <div ref={ref} className="rgm rgm--summary" data-play={play || undefined} data-nosnippet="" role="img" aria-label={ARIA}>
        <Summary />
      </div>
    );
  }
  return (
    <div ref={ref} className="rgm" data-play={play || undefined} data-nosnippet="" role="img" aria-label={ARIA}>
      <div className="rgm__win" aria-hidden="true">
        <div className="rgm__top">
          <div>
            <p className="rgm__title">ทะเบียนกฎหมาย</p>
            <p className="rgm__sub">ระบุกฎหมายที่เกี่ยวข้อง ประเมินความสอดคล้อง และออกรายงานให้ผู้ตรวจ</p>
          </div>
          <span className="rgm__btn"><span className="rgm__dl" />ส่งออกรายงานสำหรับผู้ตรวจ (PDF)</span>
        </div>
        <ul className="rgm__chips">
          {CHIPS.map(([n, c], i) => <li key={n} className={i === 0 ? 'is-on' : ''}>{n} <span>{c}</span></li>)}
        </ul>
        <div className="rgm__grid">
          <Summary />
          <section className="rgm__card rgm__list">
            <div className="rgm__cardhead">
              <p className="rgm__h">ทะเบียนกฎหมายที่เกี่ยวข้อง</p>
              <span className="rgm__pill rgm__pill--soft">ประเมินแล้ว {TOTAL - COUNTS.pending}</span>
            </div>
            <ul>
              {ROWS.map((r, i) => (
                <li key={r.t} className={`rgm__row is-${r.v}`} style={{ '--d': `${0.25 + i * 0.12}s` }}>
                  <i className="rgm__bar" />
                  <div className="rgm__rowbody">
                    <div className="rgm__rowtop"><p className="rgm__law">{r.t}</p><span className={`rgm__chip is-${r.v}`}>{LABEL[r.v]}</span></div>
                    {r.ev && <p className="rgm__ev">{r.ev}</p>}
                    <p className="rgm__meta">{r.std.map((s) => <span key={s} className="rgm__std">{s}</span>)}{r.who && <span className="rgm__who">{r.who}</span>}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
