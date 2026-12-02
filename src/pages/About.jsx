import { Link } from 'react-router-dom';
import PadMotion from '../components/PadMotion.jsx';
import { IsoRow } from '../components/IsoCert.jsx';
import { COMPANY, fullAddress, aboutServiceText } from '../data/company.js';
import { ISO9001 } from '../data/certs.js';
import { useLivePlans } from '../data/plans-live.js';

export default function About() {
  const { APP_PLAN } = useLivePlans();   // 26 พ.ย. 2569 เจ้าของ: แผนที่ใช้แอปได้ตามระบบสมาชิกจริง
  return (
    <main id="main">
      <section className="hero" aria-labelledby="a-title">
        <div className="container">
          <h1 id="a-title" className="t-hero">เกี่ยวกับ SafeAct</h1>
          <p className="t-sub">เราเชื่อว่าทุกสถานประกอบการควรเข้าถึงกฎหมายความปลอดภัยได้ง่าย ถูกต้อง และทันเวลา เพื่อให้คนทำงานกลับบ้านอย่างปลอดภัยทุกวัน</p>
        </div>
        <div className="container--wide hero__media">
          {/* ภาพนิ่ง (ไม่ใช่โมชั่นเคลื่อนไหว) — หน้านี้เน้นความน่าเชื่อถือ ไม่ขายของ · โมชั่นเคลื่อนไหวอยู่ที่หน้าแรก */}
          <PadMotion still alt="เจ้าหน้าที่ความปลอดภัยสองคนสวมหมวกนิรภัยและแว่นตานิรภัย ดูข้อมูลบนแท็บเล็ตในโรงงาน" />
          <p className="pm-note">ภาพจำลองหน้าจอ {COMPANY.appName} ข้อมูลในภาพเป็นตัวอย่าง</p>
        </div>
      </section>

      <section className="section" aria-labelledby="who">
        <div className="container">
          <div className="frow">
            <div className="frow__text">
              <h2 id="who" className="t-h3">เราคือใคร</h2>
              <p>{COMPANY.aboutEntity}</p>
              <p style={{ marginTop: 14 }}>{aboutServiceText(APP_PLAN)}</p>
              <Link className="more" to="/features/">ดูฟีเจอร์ทั้งหมดของ SafeAct</Link>
            </div>
            <div className="frow__media about-icon"><img src="/assets/app-icon-600.webp" srcSet="/assets/app-icon-352.webp 352w, /assets/app-icon-600.webp 600w, /assets/app-icon-lg.webp 1024w"
              sizes="300px" width="600" height="600" alt={`ไอคอนแอป ${COMPANY.appName} ของ SafeAct`} loading="lazy" decoding="async" /></div>
          </div>
          {/* 1 ธ.ค. 2569 เจ้าของ: ชูใบรับรอง ISO 9001:2015 · ลิงก์ในส่วนท้ายเว็บมาที่ #iso */}
          <IsoRow />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="how">
        <div className="container--wide">
          <header className="section-head">
            <h2 id="how" className="t-h1">วิธีที่เราดูแลความถูกต้อง</h2>
          </header>
          <ol className="steps">
            <li><h3>ติดตามแหล่งทางการ</h3><p><a href="https://ratchakitcha.soc.go.th/" target="_blank" rel="noopener">ราชกิจจานุเบกษา</a>และเว็บไซต์หน่วยงานรัฐที่เกี่ยวข้อง</p></li>
            <li><h3>สรุปสาระสำคัญ</h3><p>จัดหมวดตามลักษณะงาน และสรุปเป็นภาษาที่เข้าใจง่าย</p></li>
            <li><h3>ตรวจทานก่อนเผยแพร่</h3><p>มีผู้ตรวจทานข้อมูลทุกฉบับ พร้อมแนบลิงก์ต้นฉบับ</p></li>
            <li><h3>รับฟังและปรับปรุง</h3><p>รับข้อเสนอแนะจากสมาชิก แก้ไขข้อมูล และพัฒนาหมวดตามความต้องการจริง</p></li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="facts">
        <div className="container">
          <header className="section-head"><h2 id="facts" className="t-h2">ข้อมูลบริษัท</h2></header>
          <dl className="doc__body" style={{ margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(110px,220px) 1fr', gap: '14px 24px' }}>
            <dt className="muted">ชื่อนิติบุคคล</dt><dd>{COMPANY.nameTh} ({COMPANY.nameEn})</dd>
            <dt className="muted">เลขทะเบียน / ผู้เสียภาษี</dt><dd>{COMPANY.taxId}</dd>
            <dt className="muted">ชื่อบริการ</dt><dd>{COMPANY.brand} ({COMPANY.brandTh})</dd>
            <dt className="muted">วันจดทะเบียน</dt><dd>{COMPANY.registeredOnTh}</dd>
            <dt className="muted">มาตรฐานที่ได้รับการรับรอง</dt><dd>{ISO9001.standard} {ISO9001.system} (<a href={ISO9001.pdf} target="_blank" rel="noopener">ใบรับรองเลขที่ {ISO9001.certNo}</a>)</dd>
            <dt className="muted">ที่ตั้ง</dt><dd>{fullAddress()}</dd>
            <dt className="muted">เวลาทำการ</dt><dd>{COMPANY.hours}</dd>
            <dt className="muted">โทรศัพท์</dt><dd><a href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phone}</a></dd>
            <dt className="muted">อีเมล</dt><dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd>
            <dt className="muted">ตรวจสอบข้อมูลนิติบุคคล</dt><dd><a href="https://datawarehouse.dbd.go.th/company/profile/50105568153603" rel="noopener" target="_blank">DBD DataWarehouse+ (กรมพัฒนาธุรกิจการค้า)</a></dd>
          </dl>
          <div className="cta-row" style={{ marginTop: 56 }}>
            <Link className="btn" to="/contact/">ติดต่อเรา</Link>{' '}
            <Link className="more" to="/pricing/">ดูแผนและราคา</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
