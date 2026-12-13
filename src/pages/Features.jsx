import StoreBadges from '../components/StoreBadges.jsx';
import { Link } from 'react-router-dom';
import AiMotion from '../components/AiMotion.jsx';
import RegisterMotion from '../components/RegisterMotion.jsx';
import { SwFlow, SwPhone, SwReport, nw } from '../components/SafetyWalk.jsx';
import { SW_TEMPLATES, SW_DUE_DAYS, SW_FREQUENCIES } from '../data/safety-walk.js';
import { checkoutLink, COMPANY, AI_DISCLAIMER } from '../data/company.js';
import { LAW_CATEGORIES, LAW_LIBRARY, FEATURES } from '../data/service.js';
import { useLivePlans } from '../data/plans-live.js';

// ภาพหน้าจอจริงจากแอป SafeAct (safeact-connect-hub) · เรนเดอร์ 2x · public/assets/features/
// srcset: เบราว์เซอร์เลือกขนาดที่พอดีกับช่องแสดงผล (ครึ่งคอลัมน์ 458px บนจอใหญ่ · เต็มความกว้างบนมือถือ)
function Shot({ name, alt, hero = false }) {
  const f = (w) => `/assets/features/${name}${w ? `-${w}` : ''}.webp`;
  return hero
    ? <img className="shot shot--hero" src={f(1440)} srcSet={`${f(960)} 960w, ${f(1440)} 1440w, ${f()} 2880w`}
        sizes="(min-width: 1305px) 1260px, 96vw" width="2880" height="1234" alt={alt} fetchPriority="high" />
    : <img className="shot" src={f(1160)} srcSet={`${f(800)} 800w, ${f(1160)} 1160w, ${f()} 2320w`}
        sizes="(min-width: 1069px) 458px, (min-width: 735px) 326px, 88vw" width="2320" height="1740" alt={alt} loading="lazy" decoding="async" />;
}

// หัวข้อ = ชื่อฟีเจอร์ (eyebrow) + สโลแกน อยู่ใน <h3> เดียวกัน เพื่อให้ชื่อฟีเจอร์เป็นส่วนหนึ่งของหัวข้อจริง
function Row({ id, also, eyebrow, title, body, detail, points, media, flip, plan }) {
  return (
    <div className={`frow${flip ? ' frow--flip' : ''}`} id={id} style={{ scrollMarginTop: 80 }}>
      <div className="frow__media">{media}</div>
      <div className="frow__text">
        <h3 className="frow__head"><span className="t-eyebrow">{eyebrow}</span>{' '}<span className="t-h3">{title}</span></h3>
        <p>{body}</p>
        {detail && <p id={also} style={{ marginTop: 12, scrollMarginTop: 80 }}>{detail}</p>}
        <ul className="checks">{points.map((p, i) => <li key={i}>{p}</li>)}</ul>
        {plan && <p className="t-small muted" style={{ marginTop: 20 }}>มีในแผน {plan}</p>}
      </div>
    </div>
  );
}

export default function Features() {
  // 26 พ.ย. 2569 เจ้าของ: "มีในแผน …" ทุกบรรทัดตามสิทธิ์จริงในระบบสมาชิก (item_key ของ plan_feature_matrix) — การตั้งค่าเปลี่ยน ข้อความเปลี่ยนตาม
  const { planFrom, planWhere, AI_QUOTA_TEXT, APP_PLAN } = useLivePlans();
  // คลังเอกสาร: ดาวน์โหลดสไลด์ได้เฉพาะบางแผน (Basic ดูรายการสไลด์ได้อย่างเดียว) → บอกต่อท้ายเมื่อแผนที่ดาวน์โหลดได้ต่างจากแผนที่มีคลังเอกสาร
  const docsFrom = planFrom('documents');
  const slidesDl = planWhere('presentations', /ดาวน์โหลด/);
  return (
    <main id="main">
      <section className="hero" aria-labelledby="f-title">
        <div className="container">
          <h1 id="f-title" className="t-hero">ฟีเจอร์ SafeAct{' '}<br /><span className="t-hero__sub">ระบบบริหารงานความปลอดภัย</span></h1>
          {/* บรรทัดสุดท้าย "ไปจนถึง…" ขึ้นบรรทัดใหม่บนจอกว้าง (ตัดบรรทัดตามที่เจ้าของกำหนด) */}
          <p className="t-sub t-lines">
            <span>{COMPANY.definitionShort} ตั้งแต่ติดตามกฎหมาย</span>{' '}
            <span>ไปจนถึงบริหารงานความปลอดภัยทั้งองค์กร</span>
          </p>
          <div className="cta-row">
            <a className="btn" href={checkoutLink('free')}>ทดลองใช้ฟรี 30 วัน</a>{' '}
            <Link className="more" to="/pricing/">เปรียบเทียบแผน</Link>
          </div>
          <nav className="fnav" aria-label="ฟีเจอร์ในหน้านี้">
            <ul className="chips">
              {FEATURES.filter((f) => f.nav).map((f) => <li key={f.id}><a href={`#${f.id}`}>{f.nav}</a></li>)}
            </ul>
          </nav>
        </div>
        <div className="container--wide hero__media">
          <Shot hero name="hero" alt="หน้า Hub กฎหมายของ SafeAct: ค้นหากฎหมายและมาตรฐาน พร้อมการ์ดกฎหมายใหม่แต่ละเดือน" />
        </div>
      </section>

      <section className="section" aria-labelledby="laws">
        <div className="container">
          <header className="section-head">
            <h2 id="laws" className="t-h1" style={{ scrollMarginTop: 80 }}>ติดตามกฎหมาย</h2>
            <p className="t-lead">คลังกฎหมาย {LAW_LIBRARY.count.toLocaleString('en-US')} ฉบับ (ข้อมูล ณ {LAW_LIBRARY.asOfTh}) รู้ก่อน เตรียมตัวทัน ไม่พลาดกฎหมายที่เกี่ยวข้องกับสถานประกอบการของคุณ</p>
            <p style={{ marginTop: 20 }}><Link className="more" to="/law-updates/">ดูอัปเดตกฎหมายรายเดือนและหมวดทั้งหมด</Link></p>
          </header>
          <Row
            eyebrow="อัปเดตกฎหมาย" title="กฎหมายใหม่ทุกเดือน สรุปพร้อมอ้างอิง"
            body="ทีมงานติดตามพระราชบัญญัติ กฎกระทรวง ประกาศกรม และมาตรฐานที่เกี่ยวข้อง จากราชกิจจานุเบกษาและเว็บไซต์หน่วยงานรัฐ สรุปสาระสำคัญเป็นภาษาที่อ่านง่าย ตรวจทานก่อนเผยแพร่ และแนบลิงก์ต้นฉบับทุกฉบับ"
            points={['จัดหมวด: ' + LAW_CATEGORIES.join(' · '), 'ดูรายการตามเดือนที่ประกาศ', 'แสดงวันประกาศและวันมีผลใช้บังคับ']}
            media={<Shot name="laws" alt="รายการกฎหมายอัปเดตประจำเดือน พร้อมหน่วยงาน วันประกาศ วันมีผล ไฟล์สรุป Word Excel PowerPoint และฉบับเต็ม PDF" />}
            plan={planFrom('laws')}
          />
          <div style={{ height: 120 }} />
          <Row flip id="notifications"
            eyebrow="กฎหมายที่ติดตามและการแจ้งเตือน" title="เลือกเฉพาะที่เกี่ยวข้อง แล้วให้ระบบเตือนคุณ"
            // 26 พ.ย. 2569 เจ้าของ: Basic = แจ้งเตือนทางเว็บและอีเมล · แอปมือถือใช้ได้เฉพาะแผน Business ขึ้นไป
            body={`กดติดตามกฎหมายที่ใช้กับสถานประกอบการ ตั้งค่าหมวดที่ต้องการรับข่าว และรับการแจ้งเตือนทางเว็บและอีเมล ลูกค้าแผน ${APP_PLAN} ดูการแจ้งเตือนในแอป iPhone ได้ด้วย`}
            points={['รายการกฎหมายที่ติดตามของฉัน', 'ตั้งค่าการแจ้งเตือนรายหมวด', 'แจ้งเตือนทางเว็บและอีเมลสรุป']}
            media={<Shot name="notify" alt="หน้าตั้งค่าการแจ้งเตือนกฎหมาย เลือกหมวดและกฎหมายที่ต้องการติดตาม" />}
            plan={planFrom('notifications')}
          />
        </div>
      </section>

      {/* ทะเบียนกฎหมาย — เจ้าของสั่ง 1 ธ.ค. 2569 (มีจริงในระบบ แผน Business ขึ้นไป) · ข้อความตรวจกับหน้า /legal-register ของระบบสมาชิก */}
      <section className="section section--alt" aria-labelledby="legal-register">
        <div className="container">
          <header className="section-head">
            <p className="t-eyebrow" style={{ marginBottom: 8 }}>ISO 9001 · ISO 14001 · ISO 45001</p>
            <h2 id="legal-register" className="t-h1" style={{ scrollMarginTop: 80 }}>ทะเบียนกฎหมาย</h2>
            <p className="t-lead">ระบุกฎหมายที่เกี่ยวข้องกับกิจการ ประเมินความสอดคล้องทีละฉบับ และออกรายงานให้ผู้ตรวจได้จากระบบเดียวกับข้อมูลกฎหมาย</p>
          </header>
        </div>
        <div className="container--wide">
          <RegisterMotion />
          <p className="pm-note">ภาพจำลองหน้าจอทะเบียนกฎหมาย ข้อมูลในภาพเป็นตัวอย่าง</p>
        </div>
        <div className="container">
          <ul className="props" style={{ marginTop: 64 }}>
            <li><h3 className="t-h4">ตั้งต้นใน 4 ขั้น</h3><p>เลือกบัญชีตามกฎกระทรวงการจัดให้มี จป. พ.ศ. 2565 ประเภทกิจการ กิจกรรมเสี่ยง และจำนวนลูกจ้าง ระบบจัดชุดกฎหมายที่เกี่ยวข้องให้ แล้วเพิ่มจากคลังกฎหมายได้เอง</p></li>
            <li><h3 className="t-h4">ประเมินทีละฉบับ</h3><p>บันทึกผลสอดคล้อง ไม่สอดคล้อง รอประเมิน หรือไม่เกี่ยวข้อง พร้อมหลักฐาน ผู้ประเมิน และวันที่ เห็น % ความสอดคล้องและรอบประเมินถัดไปทุก 6 เดือน กฎหมายใหม่แต่ละเดือนประเมินต่อได้ทันที</p></li>
            <li><h3 className="t-h4">รายงานสำหรับผู้ตรวจ</h3><p>ส่งออก PDF ทั้งทะเบียนหรือรายเดือน รองรับการชี้บ่งและประเมินความสอดคล้องตามกฎหมายของ ISO 14001 / 45001 ข้อ 6.1.3, 9.1.2 และ ISO 9001 ข้อ 8.2.2, 8.2.3</p></li>
          </ul>
          <p className="t-small muted" style={{ textAlign: 'center', marginTop: 40 }}>มีในแผน {planFrom('legal_register')} · ใช้ได้ทั้งบนเว็บและแอป iPhone</p>
        </div>
      </section>

      {/* เดินตรวจความปลอดภัย — เจ้าของสั่ง 13 ธ.ค. 2569 · ตรวจกับแอป iOS 1.6 (39) / Android versionCode 5 และเว็บสมาชิก (safeact-connect-hub 24f28ff)
          ภาพจากแอปจริง ข้อมูลตัวอย่าง · ตัวเลขและชื่อแบบตรวจอยู่ใน src/data/safety-walk.js */}
      <section className="section section--clip" aria-labelledby="safety-walk">
        <div className="container">
          <header className="section-head">
            <p className="t-eyebrow" style={{ marginBottom: 8 }}>Safety Walk</p>
            <h2 id="safety-walk" className="t-h1" style={{ scrollMarginTop: 80 }}>เดินตรวจความปลอดภัย</h2>
            <p className="t-lead">เดินตรวจหน้างานด้วยมือถือ บันทึกผลพร้อมรูป มอบหมายงานแก้ไข ตามจนปิดงาน แล้วออกรายงาน PDF ได้ทันที เดินตรวจเสร็จก็จบ ไม่ต้องกลับมาทำเอกสารใหม่</p>
          </header>
        </div>
        <div className="container--wide">
          <SwFlow />
        </div>
        <div className="container sw-gap">
          <Row
            eyebrow="เริ่มรอบตรวจ" title="ตรวจตามแบบตรวจ หรือบันทึกปัญหาที่เจอได้ทันที"
            body={nw('เลือกพื้นที่และแบบตรวจ แล้วเดินตรวจทีละข้อพร้อม{คะแนนความปลอดภัย} เจอปัญหานอกแบบตรวจก็เลือก “{พบปัญหา · บันทึกด่วน}” ในแอป ถ่ายรูป เลือก{ระดับความเสี่ยง} แล้วระบบ{สร้างงานแก้ไข}ให้ทันที')}
            points={[
              nw(`แบบตรวจมาตรฐาน ${SW_TEMPLATES.length} ชุด: ${SW_TEMPLATES.map((t) => `{${t}}`).join(' · ')}`),
              nw('ทำสำเนาแล้วปรับข้อตรวจ เกณฑ์ปิดงาน และ{กฎหมายที่เกี่ยวข้อง}ให้เข้ากับพื้นที่ของคุณ'),
              'จบการตรวจด้วยลายเซ็นผู้ตรวจ เห็นคะแนนทันที',
            ]}
            media={<SwPhone shot="quick" className="swp--row" sizes="(min-width: 735px) 280px, 64vw" />}
          />
          <Row flip
            eyebrow="รายงานและภาพรวม" title="รายงาน PDF พร้อมรูปและลายเซ็น ส่งต่อได้ทันที"
            body={nw('ทุกรอบออกรายงาน PDF ขนาด A4 มีคะแนน ผลรายข้อ {ข้อบกพร่อง}พร้อม{รูปก่อน–หลัง} {กฎหมายที่เกี่ยวข้อง} และลายเซ็น{ผู้ตรวจ}กับ{ผู้อนุมัติปิดงาน}')}
            points={[
              'ภาพรวมบอกข้อที่ไม่ผ่านบ่อยที่สุด และข้อที่พบซ้ำในพื้นที่เดิม',
              'เทียบพื้นที่ด้วยจำนวนข้อบกพร่องต่อ 100 ข้อที่ตรวจ',
              'งานแก้ไขจากการเดินตรวจรวมอยู่ในหน้า Action Plan บนเว็บ',
            ]}
            media={<SwReport />}
          />
          <ul className="props sw-gap">
            <li><h3 className="t-h4">ตารางรอบตรวจ</h3><p>{nw(`ตั้งรอบเดินตรวจของ{แต่ละพื้นที่} ${SW_FREQUENCIES.slice(0, -1).map((f) => `{${f}}`).join(' ')} หรือ{${SW_FREQUENCIES.at(-1)}} แล้วรับแจ้งเตือน{เมื่อใกล้ถึงรอบ}`)}</p></li>
            <li><h3 className="t-h4">ไม่หลุดกำหนด</h3><p>{nw(`{วันกำหนดเสร็จ}ตั้งตามความเสี่ยง {สูง ${SW_DUE_DAYS.high} วัน} {กลาง ${SW_DUE_DAYS.medium} วัน} {ต่ำ ${SW_DUE_DAYS.low} วัน} แก้ได้เอง งานที่{เลยกำหนด}ขึ้นป้ายเตือน และ{มีแจ้งเตือน}{ก่อนถึงวัน}`)}</p></li>
            <li><h3 className="t-h4">แอปและเว็บข้อมูลเดียวกัน</h3><p>{nw('เดินตรวจหน้างานด้วย{แอปบน iPhone} แล้วเปิดดูรอบตรวจ งานแก้ไข และภาพรวม{บนคอมพิวเตอร์}ต่อได้ทันที')}</p></li>
          </ul>
          <p className="t-small muted" style={{ textAlign: 'center', marginTop: 40 }}>มีในแผน {planFrom('safety_walk')} · ภาพหน้าจอจากแอปจริง ชื่อ ข้อมูล และรูปในภาพเป็นตัวอย่าง</p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="workflow">
        <div className="container">
          <header className="section-head">
            <h2 id="workflow" className="t-h1" style={{ scrollMarginTop: 80 }}>ระบบงานความปลอดภัย</h2>
            <p className="t-lead">เครื่องมือที่ทีม จป. ใช้ทุกวัน อยู่ในระบบเดียวกับข้อมูลกฎหมาย</p>
          </header>
          <Row id="action-plan"
            eyebrow="Action Plan รายปี" title="แผนงานทั้งปี ผูกกับกฎหมายทุกกิจกรรม"
            body="สร้างแผนจากเทมเพลต กำหนดผู้รับผิดชอบและสัปดาห์ดำเนินการ แนบหลักฐานและบันทึก พร้อมอ้างอิงกฎหมายรายแถว บันทึกอัตโนมัติและซิงก์แบบเรียลไทม์ทุกอุปกรณ์"
            points={['เทมเพลตแผนงาน', 'แนบหลักฐานและบันทึกย่อ', 'ส่งออก CSV']}
            plan={planFrom('action_plan')}
            media={<Shot name="actionplan" alt="แผนงานความปลอดภัยรายปี สรุปจำนวนแผน ความคืบหน้า งานเกินกำหนด และตาราง 12 เดือนรายสัปดาห์" />}
          />
          <div style={{ height: 120 }} />
          <Row flip id="hearing"
            eyebrow="โปรแกรมอนุรักษ์การได้ยิน" title="จากแผนผังจุดเสียงดัง ถึงรายงานประจำปี"
            body="อัปโหลดแผนผังพื้นที่ วางจุดตรวจวัดระดับเสียง ผูกพนักงานกับพื้นที่ ติดตามผลทบทวน และสรุปเป็นรายงาน"
            points={['แผนที่จุดตรวจวัดเสียง', 'ข้อมูลพนักงานและหน้าที่', 'รายงานและการติดตามผล']}
            media={<Shot name="hearing" alt="แผนผังระดับเสียง (Noise Contour Map) แสดงจุดตรวจวัดและระดับ dB(A) ในอาคารผลิต" />}
            plan={planFrom('hearing')}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="library">
        <div className="container">
          <h2 id="library" className="visually-hidden">คลังเอกสารและสไลด์ความปลอดภัย</h2>
          <Row id="documents"
            eyebrow="คลังเอกสารและสไลด์ความปลอดภัย" title="เอกสารและสไลด์ พร้อมใช้"
            body="แบบฟอร์ม คู่มือ Checklist และเอกสาร WI/SDS ด้านความปลอดภัย อาชีวอนามัย และสิ่งแวดล้อม รวมถึงสไลด์พรีเซนเทชั่นสำหรับการอบรมและสื่อสารภายใน ดาวน์โหลดไปใช้ได้ทันที"
            points={['แบบฟอร์ม คู่มือ และ Checklist', 'เอกสาร WI/SDS', 'สไลด์พรีเซนเทชั่น']}
            media={<Shot name="documents" alt="คลังเอกสารความปลอดภัย แบบฟอร์ม Checklist SOP JSA คู่มือ และ Template จัดตามหมวดหมู่ประเภทงาน" />}
            plan={slidesDl && slidesDl !== docsFrom ? `${docsFrom} · ดาวน์โหลดสไลด์ได้ในแผน ${slidesDl}` : docsFrom}
          />
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="ai">
        <div className="container">
          <header className="section-head">
            <h2 id="ai" className="t-h1" style={{ scrollMarginTop: 80 }}>AI ผู้ช่วยกฎหมาย</h2>
            <p className="t-lead">ถามเรื่องกฎหมายความปลอดภัยได้ทุกเมื่อ คำตอบมาพร้อมลิงก์ไปยังตัวบทกฎหมาย</p>
          </header>
          <div className="ai-demo"><AiMotion /></div>
          <ul className="props" style={{ marginTop: 64 }}>
            <li><h3 className="t-h4">ถาม-ตอบ พร้อมอ้างอิง</h3><p>ทุกคำตอบลิงก์กลับไปยังกฎหมายที่เกี่ยวข้องเพื่อให้ตรวจสอบได้</p></li>
            <li><h3 className="t-h4">แนบไฟล์ให้ช่วยสรุป</h3><p>แนบเอกสารแล้วให้ AI ช่วยสรุปประเด็นสำคัญ</p></li>
            <li><h3 className="t-h4">ช่วยร่างแผนงาน</h3><p>ให้ AI เสนอแผนงาน แล้วปรับแก้ก่อนนำเข้า Action Plan</p></li>
          </ul>
          <p style={{ textAlign: 'center', marginTop: 40 }}><Link className="more" to="/ai/">ดูว่า AI SafeAct ต่างจาก AI ทั่วไปอย่างไร</Link></p>
          <p className="t-small" style={{ textAlign: 'center', marginTop: 24, color: '#a1a1a6' }}>
            มีในแผน {planFrom('ai')}{AI_QUOTA_TEXT && ` (${AI_QUOTA_TEXT} ข้อความ/เดือน)`} · {AI_DISCLAIMER}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="fcta">
        <div className="container cta-band">
          <h2 id="fcta" className="t-h1">พร้อมลองใช้แล้วหรือยัง</h2>
          <p className="t-lead">ทดลองฟรี 30 วัน ไม่มีค่าใช้จ่ายระหว่างทดลองใช้</p>
          <div className="cta-row">
            <a className="btn" href={checkoutLink('free')}>ทดลองใช้ฟรี</a>{' '}
            <Link className="more" to="/pricing/">ดูแผนและราคา</Link>
          </div>
          <StoreBadges className="stores--center" />
        </div>
      </section>
    </main>
  );
}
