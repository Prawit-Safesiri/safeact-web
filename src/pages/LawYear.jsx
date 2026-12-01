import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import NotFound from './NotFound.jsx';
import LawSheet from '../components/LawSheet.jsx';
import LineAddFriend from '../components/LineAddFriend.jsx';
import { IconLock } from '../components/Icons.jsx';
import { COMPANY, checkoutLink } from '../data/company.js';
import { useLivePlans } from '../data/plans-live.js';
import { LAWS as BUILT } from '../data/laws.js';
import { useLiveLaws } from '../data/laws-live.js';
import { useLawYears } from '../data/law-years.js';
import { yearPages, yearPath } from '../data/law-rules.js';

// หน้า "กฎหมายใหม่ประจำเดือน" รายปี (/law-updates/2569/) — เจ้าของสั่ง 1 ธ.ค. 2569
// เป้าหมาย: หน้าที่ดูฟรีสำหรับคนที่อยากรู้ว่าเดือนนี้มีกฎหมายอะไรใหม่ (หน้าปลายทางโฆษณา Facebook) แล้วปิดการขายด้วยการทดลองใช้ฟรี
//   • ฟรี: รายชื่อกฎหมายทุกฉบับรายเดือน (ข้อมูลจริงจากระบบสมาชิก · src/data/law-years.js)
//   • กดชื่อกฎหมาย → แผ่นรายละเอียด (LawSheet) เห็นหน่วยงาน/วันประกาศ แต่สรุป วันมีผล ฉบับเต็ม และแจ้งเตือน ล็อกไว้สำหรับสมาชิก
//   • ส่วน "ฟรีบนหน้านี้ / ครบในระบบสมาชิก" บอกความต่างให้เห็นชัด แล้วปิดท้ายด้วยปุ่มทดลองใช้ฟรี
// ลิงก์ตรงไปเดือนใดเดือนหนึ่ง (ใช้กับโฆษณา): /law-updates/2569/#m11 · ไม่ใส่ = เดือนล่าสุดที่มีกฎหมายแล้ว
// เดือนนับตามวันที่ประกาศ ถ้าไม่มีใช้วันที่เพิ่มเข้าคลัง (กติกาเดียวกับแอป) · ลำดับในเดือน = ลำดับของแอป (เพิ่มเข้าคลังล่าสุดก่อน)
// ไอคอนกุญแจ/ลูกศรของแต่ละแถววาดด้วย CSS (.lyr__go::before/::after) — ไม่ใส่ SVG ซ้ำ 300 แถวใน HTML
const SHOW = 10;   // จำนวนฉบับที่เห็นก่อนกด "ดูอีก" (ทุกฉบับอยู่ใน HTML ให้ค้นหาเจอ)
const KIND = { new: 'ใหม่', amended: 'แก้ไข', repealed: 'ยกเลิก' };
const SERIES = [['new', 'ใหม่'], ['amended', 'แก้ไข'], ['repealed', 'ยกเลิก']];
const n = (x) => x.toLocaleString('en-US');
const parts = (m) => SERIES.filter(([k]) => m[k] > 0).map(([k, l]) => `${l} ${n(m[k])}`).join(' · ');

const Chevron = ({ dir = 'right' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={dir === 'left' ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function LawYear() {
  const { year } = useParams();
  const pages = yearPages(BUILT.syncedIso);
  if (!/^\d{4}$/.test(year) || !pages.includes(Number(year))) return <NotFound />;
  return <YearPage be={Number(year)} pages={pages} />;
}

function YearPage({ be, pages }) {
  const data = useLawYears();
  const P = useLivePlans();
  const { LAWS, CATEGORIES } = useLiveLaws();
  const y = data?.years.find((x) => x.be === be) ?? null;
  const [sel, setSel] = useState(null);       // เดือนที่เลือก (null = เดือนล่าสุด)
  const [more, setMore] = useState({});       // เดือนที่กด "ดูอีก" แล้ว
  const [open, setOpen] = useState(null);     // { ym, i } ฉบับที่เปิดแผ่นรายละเอียด
  const listRef = useRef(null);
  const scroll = useRef(null);
  const cur = y ? (y.months.find((m) => m.num === sel) ?? y.latest) : null;

  const pick = (num, behavior = 'smooth') => {
    setSel(num);
    scroll.current = behavior;
    history.replaceState(history.state, '', `#m${num}`);
  };
  // เลื่อนไปหัวรายการหลังเปลี่ยนเดือน (ทำหลังเรนเดอร์ เดือนที่เลือกจึงแสดงแล้ว)
  useEffect(() => {
    if (!scroll.current) return;
    listRef.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : scroll.current, block: 'start' });
    scroll.current = null;
  }, [sel]);
  // #m11 ใน URL (ลิงก์จากโฆษณา / แชร์) → เปิดเดือนนั้น
  const ready = !!y;
  useEffect(() => {
    if (!ready) return undefined;
    const fromHash = (behavior) => {
      const k = /^#m(\d{1,2})$/.exec(location.hash);
      if (k && y.months.some((m) => m.num === Number(k[1]))) pick(Number(k[1]), behavior);
    };
    fromHash('auto');
    const on = () => fromHash('smooth');
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, [ready]);   // eslint-disable-line react-hooks/exhaustive-deps

  const lawOpen = open && y ? y.months.find((m) => m.ym === open.ym) : null;
  const idx = cur ? y.months.indexOf(cur) : -1;
  const prev = idx > 0 ? y.months[idx - 1] : null;
  const next = cur && idx < y.months.length - 1 ? y.months[idx + 1] : null;

  return (
    <main id="main" className="ly">
      {/* ─── HERO ─── */}
      <section className="hero ly-hero" aria-labelledby="ly-title">
        <div className="container">
          <p className="t-eyebrow">อัปเดตกฎหมายประจำเดือน</p>
          <h1 id="ly-title" className="t-hero ly-title" style={{ marginTop: 12 }}><span>กฎหมายใหม่</span>{' '}<span>ปี {be}</span></h1>
          <p className="t-sub t-lines">
            <span>รายชื่อกฎหมาย ประกาศ และมาตรฐานที่เกี่ยวกับงาน<span className="nw">ความปลอดภัย</span></span>{' '}
            <span>ที่ประกาศในแต่ละเดือน ดูได้ฟรีทุกเดือน</span>
          </p>
          <div className="cta-row">
            {y ? <a className="btn" href={`#m${y.latest.num}`} onClick={(e) => { e.preventDefault(); pick(y.latest.num); }}>ดูกฎหมายใหม่เดือน{y.latest.name}</a> : <span className="btn" aria-hidden="true">ดูกฎหมายใหม่เดือนล่าสุด</span>}{' '}
            <a className="more" href={checkoutLink('free')}>อ่านสรุปทุกฉบับ ทดลองใช้ฟรี 30 วัน</a>
          </div>
          {y && (
            <ul className="stats ly-stats">
              <li><strong>{n(y.total)}</strong><span>{y.months.at(-1).partial ? <>ฉบับ ประกาศ <span className="nw">{y.months[0].short} – {y.latest.short} {be}</span></> : `ฉบับ ประกาศในปี ${be}`}</span></li>
              <li><strong>{n(y.avg)}</strong><span>ฉบับต่อเดือนโดยเฉลี่ย</span></li>
              <li><strong>{n(y.peak.total)}</strong><span>ฉบับ มากที่สุดเดือน{y.peak.name}</span></li>
              <li><strong>{n(LAWS.total)}</strong><span>ฉบับ ในคลังกฎหมาย SafeAct</span></li>
            </ul>
          )}
        </div>
      </section>

      {!y ? (
        <section className="section section--alt"><div className="container"><p className="ly-loading" role="status">กำลังโหลดรายชื่อกฎหมาย…</p></div></section>
      ) : (
        <>
          {/* ─── ทุกเดือนของปี (เลือกเดือน) ─── */}
          <section className="section section--alt ly-ov" aria-labelledby="ly-ov">
            <div className="container--wide">
              <header className="section-head">
                <h2 id="ly-ov" className="t-h1">ทุกเดือนของปี {be}</h2>
                <p className="t-lead">เลือกเดือนเพื่อดูรายชื่อกฎหมายที่ประกาศในเดือนนั้น</p>
              </header>
              <ol className="lym">
                {y.months.map((m) => (
                  <li key={m.ym}>
                    <a className="lym__t" href={`#m${m.num}`} aria-current={m === cur ? 'true' : undefined}
                      onClick={(e) => { e.preventDefault(); pick(m.num); }}>
                      <span className="lym__mon">{m.name}</span>
                      <span className="lym__num"><b>{m.total ? n(m.total) : '–'}</b>{m.total ? ' ฉบับ' : ''}</span>
                      <span className="lym__bar" aria-hidden="true"><i style={{ '--w': m.total / Math.max(1, y.peak.total) }} /></span>
                      <span className="lym__sub">{m.total ? parts(m) : m.partial ? 'กำลังอัปเดต' : 'ไม่มีฉบับใหม่'}</span>
                    </a>
                  </li>
                ))}
              </ol>
              {pages.length > 1 && (
                <p className="ly-years">ปีอื่น: {pages.filter((p) => p !== be).map((p) => <Link key={p} to={yearPath(p)}>{p}</Link>)}</p>
              )}
            </div>
          </section>

          {/* ─── รายชื่อกฎหมายของเดือนที่เลือก ─── */}
          <section className="section ly-list" aria-labelledby="ly-month">
            <div className="container">
              <header className="lyl__head" ref={listRef}>
                <div>
                  <p className="lyl__kicker">กฎหมายใหม่ประจำเดือน</p>
                  <h2 id="ly-month" className="t-h1">{cur.long}</h2>
                  <p className="lyl__meta">
                    <b>{n(cur.total)}</b> ฉบับ{cur.total ? ` · ${parts(cur)}` : ''}{cur.partial ? ` · นับถึง ${data.syncedTh}` : ''}
                  </p>
                </div>
                <div className="lyl__nav">
                  <button type="button" className="lyl__arrow" disabled={!prev} onClick={() => prev && pick(prev.num)}
                    aria-label={prev ? `เดือนก่อนหน้า ${prev.long}` : 'ไม่มีเดือนก่อนหน้า'}><Chevron dir="left" /></button>
                  <button type="button" className="lyl__arrow" disabled={!next} onClick={() => next && pick(next.num)}
                    aria-label={next ? `เดือนถัดไป ${next.long}` : 'ไม่มีเดือนถัดไป'}><Chevron /></button>
                </div>
              </header>

              {/* ทุกเดือนอยู่ใน HTML (ค้นหาเจอทุกชื่อ) · แสดงเฉพาะเดือนที่เลือก */}
              {y.months.map((m) => {
                const extra = Math.max(0, m.total - SHOW);
                return (
                  <div key={m.ym} id={`m${m.num}`} className="lyl" hidden={m !== cur}>
                    {m.total ? (
                      <>
                        <p className="lyl__hint"><IconLock />กดชื่อกฎหมายเพื่อดูรายละเอียด · สรุปสาระสำคัญและฉบับเต็มสำหรับสมาชิก</p>
                        <ol className="lyl__list" data-more={more[m.ym] || undefined} aria-label={`กฎหมายที่ประกาศใน${m.long} ${m.total} ฉบับ`}>
                          {m.laws.map((r, i) => (
                            <li key={i} className="lyr" data-extra={i >= SHOW || undefined}>
                              <button type="button" className="lyr__btn" aria-haspopup="dialog" onClick={() => setOpen({ ym: m.ym, i })}>
                                <span className={`lyr__kind lyr__kind--${r.kind}`}>{KIND[r.kind]}</span>
                                <span className="lyr__title">{r.title}</span>
                                <span className="lyr__meta">{r.ministry}{r.ministry && r.announce ? ' · ' : ''}{r.announce ? `ประกาศ ${r.announce}` : ''}</span>
                                <span className="lyr__go" aria-hidden="true"><span className="lyr__goT">อ่านสรุป</span></span>
                              </button>
                            </li>
                          ))}
                        </ol>
                        {extra > 0 && !more[m.ym] && (
                          <button type="button" className="lyl__more" onClick={() => setMore((s) => ({ ...s, [m.ym]: true }))}>
                            ดูอีก {n(extra)} ฉบับ
                          </button>
                        )}
                      </>
                    ) : (
                      <p className="lyl__empty">
                        {m.partial ? `ยังไม่มีกฎหมายที่ประกาศใน${m.long} ในคลัง ณ ${data.syncedTh} — รายชื่อจะเพิ่มเข้ามาเมื่อมีฉบับใหม่` : `ไม่มีกฎหมายที่ประกาศใน${m.long}ในคลัง`}
                      </p>
                    )}
                  </div>
                );
              })}

              {/* ชวนสมัครท้ายรายการ (สำหรับคนที่เลื่อนดูโดยไม่ได้กดเข้าไป) */}
              {cur.total > 0 && (
                <div className="lyl__cta">
                  <IconLock className="lyl__ctaIcon" />
                  <h3>อ่านสรุปกฎหมายทั้ง {n(cur.total)} ฉบับของ{cur.name}</h3>
                  <p>สรุปสาระสำคัญเป็นภาษาที่เข้าใจง่าย วันมีผลใช้บังคับ และเอกสารฉบับเต็ม อยู่ในระบบสมาชิก SafeAct</p>
                  <div className="cta-row">
                    <a className="btn" href={checkoutLink('free')}>ทดลองใช้ฟรี 30 วัน</a>{' '}
                    <Link className="more" to="/pricing/">ดูแผนและราคา</Link>
                  </div>
                </div>
              )}

              <nav className="lyl__pn" aria-label="เดือนอื่น">
                {prev ? (
                  <button type="button" className="lyl__pnBtn" onClick={() => pick(prev.num)}>
                    <small><Chevron dir="left" />เดือนก่อนหน้า</small><b>{prev.long}</b><span>{prev.total ? `${n(prev.total)} ฉบับ` : 'ไม่มีฉบับใหม่'}</span>
                  </button>
                ) : <span />}
                {next && (
                  <button type="button" className="lyl__pnBtn lyl__pnBtn--next" onClick={() => pick(next.num)}>
                    <small>เดือนถัดไป<Chevron /></small><b>{next.long}</b><span>{next.total ? `${n(next.total)} ฉบับ` : next.partial ? 'กำลังอัปเดต' : 'ไม่มีฉบับใหม่'}</span>
                  </button>
                )}
              </nav>
              <p className="lyl__note">
                นับตามเดือนที่ประกาศ ฉบับที่ไม่มีวันประกาศนับตามเดือนที่เพิ่มเข้าคลัง · เรียงตามวันที่เพิ่มเข้าคลังล่าสุดก่อน เหมือนในระบบสมาชิก · ข้อมูล ณ {data.syncedTh}
              </p>
            </div>
          </section>
        </>
      )}

      {/* ─── ฟรีบนหน้านี้ / ครบในระบบสมาชิก ─── */}
      <section className="section section--alt" aria-labelledby="ly-cmp">
        <div className="container">
          <header className="section-head">
            <h2 id="ly-cmp" className="t-h1"><span className="nw">ดูรายชื่อได้ฟรี</span>{' '}<span className="nw">อ่านเนื้อหาครบ</span>{' '}<span className="nw">ในระบบสมาชิก</span></h2>
          </header>
          <div className="lyc">
            <div className="lyc__card">
              <p className="lyc__k">บนหน้านี้</p>
              <h3>ดูฟรี</h3>
              <ul>
                <li>รายชื่อกฎหมายที่ประกาศในแต่ละเดือน</li>
                <li>หน่วยงานที่ออกและวันที่ประกาศ</li>
                <li>ฉบับใหม่ ฉบับแก้ไข หรือยกเลิก</li>
              </ul>
            </div>
            <div className="lyc__card lyc__card--pro">
              <p className="lyc__k">สมาชิก SafeAct</p>
              <h3>ทดลองใช้ฟรี 30 วัน</h3>
              <ul>
                <li>สรุปสาระสำคัญเป็นภาษาที่เข้าใจง่าย</li>
                <li>วันมีผลใช้บังคับ และเอกสารฉบับเต็ม (PDF)</li>
                <li>คลังกฎหมาย {n(LAWS.total)} ฉบับ ใน {CATEGORIES.length} หมวด</li>
                <li>แจ้งเตือนทางเว็บและอีเมลเมื่อมีฉบับใหม่ในหมวดที่ติดตาม <span className="lyc__plan">แผน {P.planFrom('notifications')}</span></li>
              </ul>
              <a className="btn btn--block" href={checkoutLink('free')}>ทดลองใช้ฟรี 30 วัน</a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ปิดท้าย ─── */}
      <section className="section" aria-labelledby="ly-cta">
        <div className="container cta-band">
          <h2 id="ly-cta" className="t-h1"><span className="nw">ไม่พลาดกฎหมายใหม่</span>{' '}<span className="nw">ที่เกี่ยวกับงานของคุณ</span></h2>
          <p className="t-lead">เลือกหมวดที่ติดตาม อ่านสรุป และเปิดเอกสารฉบับเต็มได้ในที่เดียว</p>
          <div className="cta-row">
            <a className="btn" href={checkoutLink('free')}>ทดลองใช้ฟรี 30 วัน</a>{' '}
            <Link className="more" to="/law-updates/">ดูอัปเดตกฎหมายและหมวดทั้งหมด</Link>
          </div>
          <div className="ly-follow">
            <p>ติดตาม {COMPANY.brand}</p>
            <div className="ly-follow__row">
              <LineAddFriend />
              {COMPANY.facebook && <a className="ly-fb" href={COMPANY.facebook} target="_blank" rel="noopener noreferrer">ติดตามเพจ Facebook</a>}
            </div>
          </div>
        </div>
      </section>

      {y && (
        <LawSheet
          law={lawOpen ? lawOpen.laws[open.i] : null}
          month={lawOpen}
          notifyPlan={P.planFrom('notifications')}
          onClose={() => setOpen(null)}
        />
      )}
    </main>
  );
}
