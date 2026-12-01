import { COMPANY } from '../data/company.js';
import { ISO9001 as C } from '../data/certs.js';

// ใบรับรอง ISO 9001:2015 ของบริษัท (เจ้าของสั่ง 1 ธ.ค. 2569 "ชูว่าเรามีมาตรฐาน ISO 9001")
// ⚠ ข้อความต้องพูดถึง "ระบบบริหารงานคุณภาพของบริษัท" เท่านั้น ไม่อ้างว่า SafeAct/ระบบสมาชิกได้มาตรฐาน ISO — เหตุผลอยู่ใน src/data/certs.js

const PDF = { href: C.pdf, target: '_blank', rel: 'noopener' };

// ภาพใบรับรอง — กดแล้วเปิดไฟล์ PDF ฉบับเต็มในแท็บใหม่
export function IsoCertImage({ sizes }) {
  return (
    <a className="iso__cert" {...PDF} aria-label={`เปิดใบรับรอง ${C.standard} ฉบับเต็ม (PDF)`}>
      <img src={C.img.src(800)} srcSet={C.img.widths.map((w) => `${C.img.src(w)} ${w}w`).join(', ')} sizes={sizes}
        width={C.img.width} height={C.img.height} loading="lazy" decoding="async"
        alt={`ใบรับรองมาตรฐาน ${C.standard} ของ ${COMPANY.nameEn} เลขที่ ${C.certNo}`} />
    </a>
  );
}

// หน้าแรก — กล่องใหญ่ในส่วน "โปร่งใส ปลอดภัย ตรวจสอบได้" (อยู่เหนือการ์ด 3 ใบ)
export function IsoTile() {
  return (
    <div className="iso">
      <IsoCertImage sizes="(min-width: 735px) 300px, 220px" />
      <div className="iso__text">
        <p className="iso__kicker">มาตรฐานสากล</p>
        <h3 className="iso__std">{C.standard}</h3>
        <p className="iso__lead">{C.system}ของ<span className="nw">{COMPANY.nameTh}</span> <span className="nw">ผ่านการตรวจประเมิน</span>และ<span className="nw">ได้รับการรับรอง</span>ตามมาตรฐาน <span className="nw">{C.standard}</span></p>
        <p className="iso__meta"><span className="nw">ใบรับรองเลขที่ {C.certNo}</span> · <span className="nw">ออกเมื่อ {C.issued.th}</span></p>
        <a className="more" {...PDF}>ดูใบรับรองฉบับเต็ม</a>
      </div>
    </div>
  );
}

// หน้าเกี่ยวกับเรา (#iso) — แถวภาพ + รายละเอียดใบรับรอง ต่อจาก "เราคือใคร"
export function IsoRow() {
  return (
    <div className="frow iso-row" id="iso">
      <div className="frow__media"><IsoCertImage sizes="(min-width: 735px) 320px, 240px" /></div>
      <div className="frow__text">
        <h2 className="t-h3">มาตรฐาน <span className="nw">{C.standard}</span></h2>
        <p>{COMPANY.nameTh} <span className="nw">ผ่านการตรวจประเมิน</span>และ<span className="nw">ได้รับการรับรอง</span>{C.system} ({C.systemEn}) <span className="nw">ตามมาตรฐาน {C.standard}</span> <span className="nw">ใบรับรองมีอายุ 3 ปี</span> และต้องผ่าน<span className="nw">การตรวจติดตาม</span>จากหน่วยรับรองทุกปี</p>
        <dl className="iso__dl">
          <dt>เลขที่ใบรับรอง</dt><dd>{C.certNo}</dd>
          <dt>หน่วยรับรอง</dt><dd>{C.body}</dd>
          <dt>วันที่ออกใบรับรอง</dt><dd>{C.issued.th}</dd>
          <dt>ตรวจติดตามครั้งถัดไป</dt><dd>{C.surveillance.th}</dd>
        </dl>
        <a className="more" {...PDF}>ดูใบรับรองฉบับเต็ม (PDF)</a>
      </div>
    </div>
  );
}
