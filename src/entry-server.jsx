import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import YEARS_JSON from './data/laws-year.json';
import { setYearsSnapshot, deriveYears } from './data/law-years.js';

// รายชื่อกฎหมายรายเดือนทั้งปี (หน้า /law-updates/2569/ …) — ฝั่งเบราว์เซอร์โหลดแยก (src/data/law-years.js)
setYearsSnapshot(YEARS_JSON);
export const YEARS = deriveYears(YEARS_JSON);
export { ROUTES, headTags } from './seo.js';
export { llmsTxt } from './llms.js';
export { LAWS, CATEGORIES, coverSrc } from './data/laws.js';
export { yearPages, yearPath } from './data/law-rules.js';
export { LAW_MOTION, motionCategory } from './data/law-update-motion.js';
export { SITE_URL, APP_URL } from './data/company.js';
export { PLANS, baht } from './data/plans.js';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
