import { Link } from 'react-router-dom';
import AiMotion from '../components/AiMotion.jsx';
import RegisterMotion from '../components/RegisterMotion.jsx';
import HeroMotion from '../components/HeroMotion.jsx';
import PadMotion from '../components/PadMotion.jsx';
import AiDetail from '../components/AiDetail.jsx';
import StoreBadges from '../components/StoreBadges.jsx';
import { IsoTile } from '../components/IsoCert.jsx';
import { SwPair, nw } from '../components/SafetyWalk.jsx';
import Faq from '../components/Faq.jsx';
import { PlansYearly } from '../components/Plans.jsx';
import { faqGeneral } from '../data/faq.js';
import { checkoutLink, COMPANY, AI_DISCLAIMER } from '../data/company.js';
import { LAW_CATEGORIES, LAW_LIBRARY, lawCountRounded } from '../data/service.js';
import { baht } from '../data/plans.js';
import { useLivePlans } from '../data/plans-live.js';
import { PAY_METHODS } from '../data/payments.js';
import { IconScale, IconBell, IconDoc, IconChart, IconUsers, IconShield, IconReceipt, IconLock, IconSparkAnim } from '../components/Icons.jsx';

// ขนาดที่ภาพแสดงจริง: ครึ่งคอลัมน์ของ .container (980px) บนจอใหญ่ · เต็มความกว้างเนื้อหาบนมือถือ
const SIZES_HALF = '(min-width: 1069px) 458px, (min-width: 735px) 326px, 88vw';
// ไทล์กว้าง: ครึ่งหนึ่งของ .container--wide (1260px)
const SIZES_TILE = '(min-width: 1305px) 620px, (min-width: 735px) 48vw, 92vw';

export default function Home() {
  // 26 พ.ย. 2569 เจ้าของ: ราคาเริ่มต้น แผนที่ใช้แอปได้ และคำถามที่พบบ่อย ตามระบบสมาชิกจริง (เริ่มจากชุดที่ build แล้วเปลี่ยนเป็นข้อมูลล่าสุด)
  const P = useLivePlans();
  const { APP_PLAN } = P;
  return (
    <main id="main">
      {/* ─── HERO ─── */}
      <section className="hero hero--top" aria-labelledby="hero-title">
        {/* แอนิเมชันจอแอปบนภาพทีมงาน — อยู่บนสุดเหนือหัวเรื่อง (ชุดเดียวกับหน้าเกี่ยวกับเรา) */}
        <div className="container--wide hero__top">
          <PadMotion alt="เจ้าหน้าที่ความปลอดภัยสองคนสวมหมวกนิรภัยและแว่นตานิรภัย ดูข้อมูลบนแท็บเล็ตในโรงงาน" />
          <p className="pm-note">ภาพจำลองการใช้งาน {COMPANY.appName} ข้อมูลในภาพเป็นตัวอย่าง · {AI_DISCLAIMER}</p>
        </div>
        <div className="container">
          <p className="t-eyebrow">SafeAct สำหรับธุรกิจ</p>
          <h1 id="hero-title" className="t-hero" style={{ marginTop: 12 }}>
            ทุกกฎหมายความปลอดภัย<br />ที่ธุรกิจต้องรู้ ในที่เดียว
          </h1>
          <span className="hero__icon-wrap">
            <span className="hero__icon-shadow" aria-hidden="true" />
            <img className="hero__icon" src="/assets/app-icon-352.webp" srcSet="/assets/app-icon-352.webp 2x, /assets/app-icon-600.webp 3x"
              width="352" height="352" alt={`ไอคอนแอป ${COMPANY.appName} ของ SafeAct`} fetchPriority="high" />
          </span>
          <p className="t-sub">{COMPANY.definitionShort}</p>
          <div className="cta-row">
            <a className="btn" href={checkoutLink('free')}>ทดลองใช้ฟรี 30 วัน</a>{' '}
            <Link className="more" to="/pricing/">ดูแผนและราคา</Link>
          </div>
          <p className="hero__note">
            เริ่มต้น {baht(P.fromPrice())} ต่อปี · ยกเลิกได้ทุกเมื่อ · คืนเงินได้ภายใน 7 วัน
            <br />ให้บริการโดย <Link to="/about/">{COMPANY.nameTh}</Link>
          </p>
        </div>
        <div className="container--wide hero__media">
          <HeroMotion />
        </div>
      </section>

      {/* ─── VALUE PROPS ─── */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <header className="section-head">
            <h2 id="why-title" className="t-h1">ทำงานตามกฎหมายได้มั่นใจ<br />โดยไม่ต้องไล่ตามเอง</h2>
            <p className="t-lead">กฎหมายด้านความปลอดภัยออกใหม่และแก้ไขตลอดเวลา SafeAct รวบรวมให้ในรูปแบบที่อ่านง่าย พร้อมแหล่งอ้างอิงที่ตรวจสอบได้</p>
          </header>
          <ul className="props">
            <li>
              <IconScale className="props__icon" />
              <h3 className="t-h4">อัปเดตทันเวลา</h3>
              <p>ติดตามจากแหล่งข้อมูลทางการ แจ้งวันประกาศและวันมีผลใช้บังคับของแต่ละฉบับ</p>
            </li>
            <li>
              <IconDoc className="props__icon" />
              <h3 className="t-h4">สรุปให้อ่านจบในไม่กี่นาที</h3>
              <p>สรุปสาระสำคัญโดยทีมผู้เชี่ยวชาญ ตรวจทานก่อนเผยแพร่ และแนบลิงก์ต้นฉบับทุกครั้ง</p>
            </li>
            <li>
              <IconBell className="props__icon" />
              <h3 className="t-h4">แจ้งเตือนถึงมือ</h3>
              <p>เลือกหมวดที่ต้องการติดตาม แล้วรับการแจ้งเตือนบนเว็บและทางอีเมลทันทีที่มีกฎหมายใหม่ ลูกค้าแผน {APP_PLAN} ดูได้ในแอป iPhone ด้วย</p>
            </li>
          </ul>
        </div>
      </section>

      {/* ─── FEATURE: LAWS ─── */}
      <section className="section section--alt" aria-labelledby="laws-title">
        <div className="container">
          <div className="frow">
            <div className="frow__media">
              <img className="frow__photo" src="/assets/laws-macbook.webp" srcSet="/assets/laws-macbook-800.webp 800w, /assets/laws-macbook.webp 1422w" sizes={SIZES_HALF}
                width="1422" height="1024" loading="lazy" decoding="async"
                alt="เจ้าหน้าที่ความปลอดภัยสวมหมวกนิรภัยเปิดหน้าหมวดกฎหมายไทยของ SafeAct บน MacBook Air" />
            </div>
            <div className="frow__text">
              <h2 id="laws-title" className="frow__head">
                <span className="t-eyebrow">อัปเดตกฎหมาย</span>{' '}
                <span className="t-h3">กฎหมายทุกหมวดหมู่<br />จัดเรียงตามงานที่คุณรับผิดชอบ</span>
              </h2>
              <p>คลังกฎหมาย {LAW_LIBRARY.count.toLocaleString('en-US')} ฉบับ (ข้อมูล ณ {LAW_LIBRARY.asOfTh}) ทั้งพระราชบัญญัติ กฎกระทรวง ประกาศกรม และมาตรฐานที่เกี่ยวข้อง ค้นหาตามหมวด เดือนที่ประกาศ หรือคำสำคัญ กดติดตามฉบับที่เกี่ยวข้องกับสถานประกอบการ แล้วดูภาพรวมได้จากหน้าเดียว</p>
              <ul className="chips" aria-label="หมวดกฎหมาย">
                {LAW_CATEGORIES.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <Link className="more" to="/law-updates/">ดูอัปเดตกฎหมายรายเดือนและหมวดทั้งหมด</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TILES: WORKFLOW ─── */}
      <section className="section" aria-labelledby="tools-title">
        <div className="container--wide">
          <header className="section-head">
            <h2 id="tools-title" className="t-h1">ครบทุกงานของทีม จป.</h2>
            <p className="t-lead">จากการรู้กฎหมาย ไปสู่การทำตามกฎหมาย — วางแผน บันทึก ติดตาม และพิสูจน์ได้ในระบบเดียว</p>
          </header>
          <ul className="tiles">
            <li className="tile tile--wide">
              <div className="tile__body">
                <h3 className="tile__head">
                  <span className="tile__kicker">Action Plan รายปี</span>{' '}
                  <span className="t-h4">วางแผนงานความปลอดภัยทั้งปี</span>
                </h3>
                <p>กำหนดกิจกรรม ผู้รับผิดชอบ รายสัปดาห์ และแนบหลักฐาน พร้อมอ้างอิงกฎหมายในแต่ละแถว ส่งออกเป็น CSV ได้</p>
                <Link className="more tile__more" to="/features/#action-plan">ดูระบบ Action Plan รายปี</Link>
              </div>
              <img className="tile__img" src="/assets/action-plan.webp" srcSet="/assets/action-plan-800.webp 800w, /assets/action-plan.webp 1500w" sizes={SIZES_TILE}
                width="1500" height="880" loading="lazy" decoding="async"
                alt="หน้าแผนงานความปลอดภัยรายปี (Safety Action Plan) แสดงสรุปสถานะงานและตาราง 12 เดือน × 4 สัปดาห์" />
            </li>
            <li className="tile tile--wide tile--dark">
              <div className="tile__body">
                <h3 className="tile__head">
                  <span className="tile__kicker">โปรแกรมอนุรักษ์การได้ยิน</span>{' '}
                  <span className="t-h4">จากแผนผังจุดเสียงดัง ถึงรายงานประจำปี</span>
                </h3>
                <p>อัปโหลดแผนผังพื้นที่ วางจุดตรวจวัดระดับเสียง ผูกพนักงานกับพื้นที่ ติดตามผลทบทวน และสรุปเป็นรายงานในที่เดียว</p>
                <Link className="more tile__more" to="/features/#hearing">ดูโปรแกรมอนุรักษ์การได้ยิน</Link>
              </div>
              <img className="tile__img" src="/assets/features/hearing-1160.webp" srcSet="/assets/features/hearing-800.webp 800w, /assets/features/hearing-1160.webp 1160w, /assets/features/hearing.webp 2320w" sizes={SIZES_TILE}
                width="2320" height="1740" loading="lazy" decoding="async"
                alt="แผนผังระดับเสียง (Noise Contour Map) แสดงจุดตรวจวัดและระดับ dB(A) ในอาคารผลิต" />
            </li>
            {/* เดินตรวจความปลอดภัย (เจ้าของสั่ง 13 ธ.ค. 2569) — ภาพจากแอปจริง ข้อมูลตัวอย่าง */}
            <li className="tile tile--full">
              <div className="frow" style={{ gap: 0 }}>
                <div className="tile__body" style={{ padding: 'clamp(28px,5vw,64px)' }}>
                  <h3 className="tile__head">
                    <span className="tile__kicker">เดินตรวจความปลอดภัย</span>{' '}
                    <span className="t-h3">{nw('ตรวจ มอบหมาย ติดตาม {ปิดงาน} {จบในมือถือเครื่องเดียว}')}</span>
                  </h3>
                  <p style={{ marginTop: 12 }}>{nw('เดินตรวจหน้างานตาม{แบบตรวจมาตรฐาน} {ถ่ายรูปเป็นหลักฐาน} ข้อที่ไม่ผ่าน{กลายเป็นงานแก้ไข}ให้เอง ตามจน{ปิดงาน}ด้วยลายเซ็น แล้วออก{รายงาน PDF} ได้ทันที')}</p>
                  <p className="t-small muted" style={{ marginTop: 12 }}>มีในแผน {P.planFrom('safety_walk')}</p>
                  <Link className="more tile__more" to="/features/#safety-walk">ดูเดินตรวจความปลอดภัย</Link>
                </div>
                <SwPair />
              </div>
            </li>
            <li className="tile tile--wide">
              <div className="tile__body">
                <IconBell className="props__icon" style={{ margin: '0 0 16px', width: 40, height: 40 }} />
                <h3 className="t-h4">กฎหมายที่ติดตามและการแจ้งเตือน</h3>
                <p>กดติดตามกฎหมายที่ใช้กับสถานประกอบการ เลือกหมวดที่ต้องการรับข่าว แล้วรับแจ้งเตือนในระบบบนเว็บและทางอีเมลสรุป (ลูกค้าแผน {APP_PLAN} ดูได้ในแอป iPhone ด้วย)</p>
                <Link className="more tile__more" to="/features/#notifications">ดูการติดตามและแจ้งเตือนกฎหมาย</Link>
              </div>
            </li>
            <li className="tile tile--wide">
              <div className="tile__body">
                <IconDoc className="props__icon" style={{ margin: '0 0 16px', width: 40, height: 40 }} />
                <h3 className="t-h4">คลังเอกสารและสไลด์</h3>
                <p>แบบฟอร์ม คู่มือ Checklist เอกสาร WI/SDS และสไลด์พรีเซนเทชั่นด้านความปลอดภัย ดาวน์โหลดไปใช้งานได้ทันที</p>
                <Link className="more tile__more" to="/features/#documents">ดูคลังเอกสารและสไลด์</Link>
              </div>
            </li>
            {/* ทะเบียนกฎหมาย (เจ้าของสั่ง 1 ธ.ค. 2569) — การ์ดภาพรวมเป็นภาพจำลอง ข้อมูลตัวอย่าง */}
            <li className="tile tile--full">
              <div className="frow" style={{ gap: 0 }}>
                <div className="tile__body" style={{ padding: 'clamp(28px,5vw,64px)' }}>
                  <h3 className="tile__head">
                    <span className="tile__kicker">ทะเบียนกฎหมาย · ISO 9001 / 14001 / 45001</span>{' '}
                    <span className="t-h3">รู้ว่ากฎหมายไหนเกี่ยวกับคุณ และทำตามครบหรือยัง</span>
                  </h3>
                  <p style={{ marginTop: 12 }}>ตั้งต้นทะเบียนใน 4 ขั้นตามกฎกระทรวง จป. 2565 ประเมินความสอดคล้องทีละฉบับพร้อมหลักฐาน แล้วส่งออกรายงาน PDF ให้ผู้ตรวจได้ทันที</p>
                  <p className="t-small muted" style={{ marginTop: 12 }}>มีในแผน {P.planFrom('legal_register')}</p>
                  <Link className="more tile__more" to="/features/#legal-register">ดูทะเบียนกฎหมาย</Link>
                </div>
                <div style={{ padding: 'clamp(8px,4vw,56px)', display: 'flex', alignItems: 'center' }}>
                  <RegisterMotion variant="summary" />
                </div>
              </div>
            </li>
            <li className="tile tile--full tile--dark">
              <div className="frow" style={{ gap: 0 }}>
                <div className="tile__body" style={{ padding: 'clamp(28px,5vw,64px)' }}>
                  <IconSparkAnim className="props__icon" style={{ margin: '0 0 20px', width: 44, height: 44, color: '#f5f5f7', overflow: 'visible' }} />
                  <h3 className="tile__head">
                    <span className="tile__kicker">AI ผู้ช่วยกฎหมาย</span>{' '}
                    <span className="t-h3"><span className="ai-lead">ไม่ใช่ AI ทั่วไป</span>{' '}รู้จริงเรื่องกฎหมายความปลอดภัย</span>
                  </h3>
                  <p style={{ marginTop: 12 }}>AI ทั่วไปค้นจากเว็บแล้วสรุป AI ของ SafeAct ค้นจากคลังกฎหมายและสรุปจากตัวบทต้นฉบับ มีข้อมูลก็ตอบทันที ไม่มีก็บอกตรง ๆ ไม่ตอบมั่ว คำตอบอิงจากข้อมูลสถานประกอบการ ความเสี่ยง และ Action Plan ของคุณ จึงตรงกับงานของคุณจริง</p>
                  <p className="t-small" style={{ marginTop: 12, color: '#a1a1a6' }}>{AI_DISCLAIMER}</p>
                  <AiDetail className="more aid-open" style={{ marginTop: 20 }} label="ดูว่าต่างจาก AI ทั่วไปอย่างไร" />
                </div>
                <AiMotion />
              </div>
            </li>
          </ul>
          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link className="more" to="/features/">ดูฟีเจอร์ทั้งหมด</Link>
          </p>
        </div>
      </section>

      {/* ─── ANYWHERE ─── */}
      {/* เดิมมีวิดีโอจอ iPhone (app-screen-720.mp4) แต่เป็นขั้นตอน "เทมเพลตตามกิจการ → ทะเบียนกฎหมาย / ประเมินความสอดคล้อง"
          ที่แอป iOS ลบออกแล้ว (เป็นข้อมูลตัวอย่าง) และเว็บสมาชิกไม่มี — เอาออก 21 พ.ย. 2569 รอคลิปใหม่จากแอปจริง */}
      {/* 26 พ.ย. 2569 เจ้าของ: แอปมือถือใช้ได้เฉพาะแผน Business ขึ้นไป → บอกในย่อหน้าและใต้ป้าย App Store (StoreBadges) */}
      <section className="section section--alt" aria-labelledby="app-title">
        <div className="container cta-band">
          <p className="t-eyebrow" style={{ marginBottom: 8 }}>เว็บ + iPhone</p>
          <h2 id="app-title" className="t-h1">ทำงานได้ทุกที่<br />ข้อมูลตรงกันทุกอุปกรณ์</h2>
          <p className="t-lead">ใช้บนคอมพิวเตอร์ที่สำนักงาน แล้วเปิดต่อในแอปบน iPhone ขณะเดินตรวจหน้างาน (แผน {APP_PLAN}) กฎหมายที่ติดตามและการแจ้งเตือนตรงกัน<span style={{ whiteSpace: 'nowrap' }}>ทุกอุปกรณ์</span></p>
          <ul className="checks app-checks">
            <li>ดูการแจ้งเตือนกฎหมายที่ติดตามได้ในแอป</li>
            <li>อ่านรายละเอียดกฎหมายและถาม AI ได้แม้อยู่หน้างาน</li>
            <li>เดินตรวจความปลอดภัย ถ่ายรูปและบันทึกผลจากหน้างานได้ในแอป</li>
            <li>บัญชีเดียวใช้ได้ทั้งเว็บและแอป {COMPANY.appName} บน iPhone</li>
          </ul>
          <StoreBadges className="stores--center" />
        </div>
      </section>

      {/* ─── FACTS ─── */}
      <section className="section section--dark" aria-labelledby="facts-title">
        <div className="container">
          <header className="section-head">
            <h2 id="facts-title" className="t-h2">เริ่มได้ทันที ไม่มีความเสี่ยง</h2>
          </header>
          <ul className="stats">
            <li><strong>30 วัน</strong><span>ทดลองใช้ฟรี</span></li>
            <li><strong>7 วัน</strong><span>รับประกันคืนเงิน</span></li>
            <li><strong>{lawCountRounded()}+</strong><span>ฉบับในคลังกฎหมาย</span></li>
            <li><strong>{PAY_METHODS.length} ช่องทาง</strong><span>ชำระเงิน</span></li>
          </ul>
        </div>
      </section>

      {/* ─── AUDIENCE ─── */}
      <section className="section section--alt" aria-labelledby="who-title">
        <div className="container--wide">
          <header className="section-head">
            <h2 id="who-title" className="t-h1">SafeAct เหมาะกับใคร</h2>
            <p className="t-lead">สำหรับองค์กรและสถานประกอบการที่ต้องดูแลงานความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงาน สมัครในนามบริษัทหรือหน่วยงาน</p>
          </header>
          <ul className="cards">
            <li className="card">
              <IconShield className="props__icon" style={{ margin: '0 0 16px', width: 36, height: 36 }} />
              <h3>เจ้าหน้าที่ความปลอดภัยในการทำงาน (จป.) ทุกระดับ</h3>
              <p>จป.หัวหน้างาน จป.บริหาร จป.เทคนิค จป.เทคนิคขั้นสูง และ จป.วิชาชีพ ติดตามกฎหมายใหม่ จัดทำแผนงาน และเก็บบันทึกไว้ให้ตรวจสอบย้อนหลังได้</p>
            </li>
            <li className="card">
              <IconUsers className="props__icon" style={{ margin: '0 0 16px', width: 36, height: 36 }} />
              <h3>ฝ่ายบุคคลและธุรกิจ SME</h3>
              <p>นายจ้างและฝ่ายบุคคลที่ดูแลงานความปลอดภัยเอง รู้ว่ากฎหมายฉบับใดเกี่ยวข้องกับกิจการ และวางแผนงานความปลอดภัยให้ทันกำหนด</p>
            </li>
            <li className="card">
              <IconChart className="props__icon" style={{ margin: '0 0 16px', width: 36, height: 36 }} />
              <h3>โรงงานและองค์กรหลายสาขา</h3>
              <p>ทีมความปลอดภัยและคณะกรรมการความปลอดภัยฯ (คปอ.) ติดตามกฎหมายที่เกี่ยวข้อง วางแผนงานประจำปี และดูแลโปรแกรมอนุรักษ์การได้ยินในระบบเดียว</p>
            </li>
          </ul>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="section" aria-labelledby="how-title">
        <div className="container--wide">
          <header className="section-head">
            <h2 id="how-title" className="t-h1">เริ่มใช้งานใน 4 ขั้นตอน</h2>
          </header>
          <ol className="steps">
            <li><h3>เลือกแผน</h3><p>ทดลองฟรี 30 วัน หรือเลือกแผนรายปีที่เหมาะกับทีม</p></li>
            <li><h3>ชำระเงินอย่างปลอดภัย</h3><p>บัตร PromptPay หรือโมบาย/อินเทอร์เน็ตแบงก์กิ้ง SCB</p></li>
            <li><h3>เปิดสิทธิทันที</h3><p>ระบบบันทึกวันเริ่มและวันสิ้นสุดสมาชิก พร้อมออกใบเสร็จ/ใบกำกับภาษีอิเล็กทรอนิกส์</p></li>
            <li><h3>ติดตามและลงมือ</h3><p>เลือกกฎหมายที่ติดตาม รับแจ้งเตือน และบริหารงานความปลอดภัยในระบบ</p></li>
          </ol>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section className="section section--alt" id="pricing" aria-labelledby="price-title">
        <div className="container--wide">
          <header className="section-head">
            <h2 id="price-title" className="t-h1">แผนที่เหมาะกับทุกขนาด</h2>
            <p className="t-lead">ตั้งแต่บริษัทขนาดเล็ก SME และโรงงาน ไปจนถึงองค์กรหลายสาขา · จำหน่ายให้นิติบุคคลและหน่วยงานเท่านั้น</p>
          </header>
          <PlansYearly />
          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link className="more" to="/pricing/">เปรียบเทียบแผนทั้งหมด</Link>
          </p>
        </div>
      </section>

      {/* ─── TRUST ─── */}
      <section className="section" aria-labelledby="trust-title">
        <div className="container--wide">
          <header className="section-head">
            <h2 id="trust-title" className="t-h1">โปร่งใส ปลอดภัย<br />ตรวจสอบได้</h2>
          </header>
          {/* 1 ธ.ค. 2569 เจ้าของ: ชูใบรับรอง ISO 9001:2015 ของบริษัท */}
          <IsoTile />
          <ul className="cards">
            <li className="card">
              <IconLock className="props__icon" style={{ margin: '0 0 16px', width: 36, height: 36 }} />
              <h3>ชำระเงินปลอดภัย</h3>
              <p>ดำเนินการผ่านผู้ให้บริการชำระเงิน Omise ที่ได้มาตรฐาน PCI-DSS Level 1 เข้ารหัส TLS 1.3 ตลอดการทำรายการ บริษัทไม่จัดเก็บข้อมูลบัตรเต็มรูปแบบ</p>
            </li>
            <li className="card">
              <IconReceipt className="props__icon" style={{ margin: '0 0 16px', width: 36, height: 36 }} />
              <h3>เอกสารภาษีครบ</h3>
              <p>ออกใบเสร็จรับเงิน/ใบกำกับภาษีอิเล็กทรอนิกส์ทุกรายการ และดูย้อนหลังได้ในหน้าประวัติการชำระเงินของระบบสมาชิก</p>
            </li>
            <li className="card">
              <IconShield className="props__icon" style={{ margin: '0 0 16px', width: 36, height: 36 }} />
              <h3>ข้อมูลของคุณเป็นของคุณ</h3>
              <p>คุ้มครองข้อมูลส่วนบุคคลตาม พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 <Link to="/privacy/">อ่านนโยบายความเป็นส่วนตัว</Link></p>
            </li>
          </ul>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container">
          <header className="section-head">
            <h2 id="faq-title" className="t-h1">คำถามที่พบบ่อย</h2>
          </header>
          <Faq items={faqGeneral(P)} />
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="section" aria-labelledby="cta-title">
        <div className="container cta-band">
          <h2 id="cta-title" className="t-h1">เริ่มต้นกับ SafeAct วันนี้</h2>
          <p className="t-lead">ทดลองใช้ฟรี 30 วัน หรือคุยกับทีมขายเพื่อออกแบบแผนสำหรับองค์กรของคุณ โทร {COMPANY.phone}</p>
          <div className="cta-row">
            <a className="btn" href={checkoutLink('free')}>ทดลองใช้ฟรี</a>{' '}
            <Link className="more" to="/contact/">ติดต่อทีมขาย</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
