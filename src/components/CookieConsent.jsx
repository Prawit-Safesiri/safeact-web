import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { readConsent, setConsent, loadGoogleTag, CONSENT_OPEN_EVENT } from '../consent.js';

// แถบขอความยินยอมคุกกี้วัดผลโฆษณา (รายละเอียดใน src/consent.js)
// • ไม่เรนเดอร์ตอน prerender / รอบ hydrate แรก — ตัดสินใจหลังเปิดหน้าในเบราว์เซอร์ (ไม่มี hydration mismatch)
// • ปุ่ม "ไม่ยอมรับ" กับ "ยอมรับ" ขนาดเท่ากัน อยู่ในแถวเดียวกัน (ปฏิเสธง่ายเท่ากับยอมรับ)
// • ยอมรับแล้ว → โหลดแท็ก Google ทุกครั้งที่เปิดเว็บ · ไม่ยอมรับ → ไม่ถามซ้ำ 180 วัน (เปลี่ยนได้ที่ "ตั้งค่าคุกกี้")
export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const panel = useRef(null);

  useEffect(() => {
    const v = readConsent();
    if (v === 'granted') loadGoogleTag();
    else if (v === null) setOpen(true);
    const reopen = () => {
      setOpen(true);
      requestAnimationFrame(() => panel.current?.focus());
    };
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;
  const answer = (v) => { setConsent(v); setOpen(false); };

  return (
    <section className="cc" role="region" aria-labelledby="cc-title" tabIndex={-1} ref={panel}>
      <div className="cc__text">
        <h2 id="cc-title" className="cc__title">คุกกี้เพื่อวัดผลโฆษณา</h2>
        <p>
          ขออนุญาตใช้คุกกี้ของ Google เพื่อนับว่ามีองค์กรสมัครใช้ SafeAct จากโฆษณาของเรากี่ราย
          ไม่ใช้เพื่อแสดงโฆษณาเฉพาะบุคคล เปลี่ยนใจได้ทุกเมื่อที่ “ตั้งค่าคุกกี้” ท้ายเว็บไซต์{' '}
          <Link to="/privacy/#p8">อ่านนโยบายคุกกี้</Link>
        </p>
      </div>
      <div className="cc__actions">
        <button type="button" className="btn btn--sm btn--secondary" onClick={() => answer('denied')}>ไม่ยอมรับ</button>
        <button type="button" className="btn btn--sm" onClick={() => answer('granted')}>ยอมรับ</button>
      </div>
    </section>
  );
}
