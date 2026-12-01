import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { checkoutLink } from '../data/company.js';
import { IconLock } from './Icons.jsx';

// แผ่นรายละเอียดกฎหมาย (หน้า /law-updates/2569/ · เปิดเมื่อกดชื่อกฎหมาย) — จุดปิดการขายของหน้านี้
// ฟรี: ชื่อเต็ม ประเภท หน่วยงาน วันประกาศ หมวด
// ล็อก (สมาชิก): สรุปสาระสำคัญ · วันมีผลใช้บังคับ · เอกสารฉบับเต็ม · แจ้งเตือนหมวด → ปุ่มทดลองใช้ฟรี
// ⚠ แถบเบลอเป็นแท่งสีเทา ไม่ใช่ข้อความสรุปจริงที่ถูกซ่อน (เว็บไม่มีเนื้อหาสรุปเลย — ดู scripts/laws-source.mjs)
// สิทธิ์ตามระบบสมาชิกจริง (ตรวจ 1 ธ.ค. 2569): หน้า laws/law/$lawId แสดงสรุปและวันมีผลให้สมาชิกทุกแผนรวมถึงช่วงทดลองใช้ฟรี
// ดาวน์โหลดฉบับเต็มได้ (นับเครดิตเมื่อเปิดระบบเครดิต) · แจ้งเตือนทางเว็บ/อีเมลมีในแผนตาม planFrom('notifications')
// มือถือ = แผ่นเลื่อนขึ้นจากขอบล่าง · จอใหญ่ = หน้าต่างกลางจอ · ปิดด้วย ✕ / Esc / แตะพื้นหลัง
const KIND = { new: 'ฉบับใหม่', amended: 'ฉบับแก้ไข', repealed: 'ยกเลิก' };

export default function LawSheet({ law, month, notifyPlan, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (law && d && !d.open) d.showModal();
    if (!law && d?.open) d.close();
  }, [law]);
  const close = () => ref.current?.close();
  return (
    <dialog ref={ref} className="lys" aria-labelledby="lys-title" data-nosnippet=""
      onClose={onClose} onClick={(e) => { if (e.target === ref.current) close(); }}>
      {law && (
        <div className="lys__box">
          <button type="button" className="lys__close" aria-label="ปิด" onClick={close} />
          <p className="lys__top">
            <span className={`lyr__kind lyr__kind--${law.kind}`}>{KIND[law.kind]}</span>
            <span>ประกาศใน{month.long}</span>
          </p>
          <h2 id="lys-title" className="lys__title">{law.title}</h2>
          <dl className="lys__facts">
            <div><dt>หน่วยงาน</dt><dd>{law.ministry ?? '–'}</dd></div>
            <div><dt>วันที่ประกาศ</dt><dd>{law.announce ?? 'ไม่ระบุ'}</dd></div>
            {law.cat && <div><dt>หมวด</dt><dd>{law.cat}</dd></div>}
          </dl>

          <div className="lys__locked">
            {!law.noSummary && (
              <div className="lys__sum">
                <p className="lys__h">สรุปสาระสำคัญ</p>
                <div className="lys__blur" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                <p className="lys__badge"><IconLock />อ่านได้ในระบบสมาชิก</p>
              </div>
            )}
            <ul className="lys__rows">
              <li><span>วันมีผลใช้บังคับ</span><em><IconLock />สมาชิก</em></li>
              {!law.noPdf && <li><span>เอกสารฉบับเต็ม (PDF)</span><em><IconLock />สมาชิก</em></li>}
              <li><span>แจ้งเตือนเมื่อมีฉบับใหม่{law.cat ? <> ในหมวด{law.cat}</> : ' ในหมวดที่ติดตาม'}</span><em><IconLock />แผน {notifyPlan}</em></li>
            </ul>
          </div>

          <div className="lys__cta">
            <a className="btn btn--block" href={checkoutLink('free')}>อ่านสรุปฉบับนี้ · ทดลองใช้ฟรี 30 วัน</a>
            <p>
              <Link className="more" to="/pricing/" onClick={close}>ดูแผนและราคา</Link>
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
