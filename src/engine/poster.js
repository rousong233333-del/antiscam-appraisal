// 赛博防诈鉴定证书海报渲染器

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

function makeSerialNo(prefix) {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${rand}`;
}

function renderOverflowBanner(evalData) {
  const list = evalData.overflowDims || [];
  if (list.length === 0) return '';
  const text = list.map((d) => `${d.label} ${d.percent}%`).join(' · ');
  return `<div class="overflow-alert oa-as">🔥 数值破框爆表：${esc(text)}</div>`;
}

export function buildPosterHtml({ quiz, evalData, nickname, radarDataUrl, qrDataUrl }) {
  const res = evalData.result || {};
  const dims = evalData.dimensions || [];
  const highlights = Array.isArray(res.highlights) ? res.highlights : [];
  const today = getTodayStr();
  const caption = quiz.qrCaption || '扫码测测你是人间清醒还是大冤种';
  const certNo = makeSerialNo('AFZ');
  const dimCount = dims.length;

  const taxRisk = Number.isFinite(Number(res.riskScore))
    ? Math.max(5, Math.min(99, Number(res.riskScore)))
    : Math.max(8, Math.min(96, 100 - evalData.avgPercent));
  const riskLabel = taxRisk >= 70 ? '高危·钱包告急' : taxRisk >= 40 ? '中危·偶发上头' : '低危·人间清醒';
  const riskClass = taxRisk >= 70 ? 'risk-high' : taxRisk >= 40 ? 'risk-mid' : 'risk-low';

  return `
    <div id="posterCard" class="poster poster-antiscam">
      <div class="as-top-bar">
        <span class="as-agency">CYBER ANTI-SCAM BUREAU // 赛博防诈鉴证局</span>
        <span class="as-serial">NO.${certNo}</span>
      </div>

      <div class="as-header">
        <div class="as-title-col">
          <div class="as-kicker">OFFICIAL CERTIFICATE</div>
          <div class="as-title">${esc(quiz.title)}</div>
          <div class="as-subject">受检公民：<strong>${esc(nickname)}</strong> · ${today}</div>
        </div>
        <div class="as-grade-badge">
          <span class="as-grade-label">防忽悠评级</span>
          <span class="as-grade-val">${esc(res.grade || 'A')}</span>
        </div>
      </div>

      <div class="as-verdict-card">
        <div class="as-verdict-label">鉴证定级称号</div>
        <div class="as-verdict-title">${esc(res.title)}</div>
        ${renderOverflowBanner(evalData)}
        <div class="as-stamp">${esc(res.stamp || '官方防诈鉴证')}</div>
      </div>

      <div class="as-radar-panel">
        <div class="as-panel-head">
          <span>[ 01 ] ${dimCount} 维反套路防御雷达</span>
          <span>综合防线 ${evalData.avgPercent}%</span>
        </div>
        <div class="poster-radar-box">
          <img src="${radarDataUrl}" alt="${dimCount}维防御雷达图" class="poster-radar-img" />
        </div>
      </div>

      <div class="as-risk-panel">
        <div class="as-risk-head">
          <span>⚠️ 易交智商税预警指数</span>
          <span class="as-risk-num ${riskClass}">${taxRisk}% · ${riskLabel}</span>
        </div>
        <div class="as-risk-track">
          <div class="as-risk-bar ${riskClass}" style="width:${taxRisk}%"></div>
        </div>
      </div>

      <div class="as-summary-panel">
        <div class="as-panel-head"><span>[ 02 ] 毒舌防诈研判结论</span></div>
        <p class="as-summary">${esc(res.summary)}</p>
        ${
          highlights.length
            ? `<div class="as-tags">${highlights.map((h) => `<span class="as-tag">${esc(h)}</span>`).join('')}</div>`
            : ''
        }
        ${
          res.extraContent
            ? `<div class="as-extra"><strong>⚡ ${esc(res.extraTitle || '防坑暗号')}：</strong>${esc(res.extraContent)}</div>`
            : ''
        }
      </div>

      <div class="poster-qr-footer as-footer">
        <div class="qr-text-col">
          <div class="qr-brand">赛博防诈鉴证局</div>
          <div class="qr-caption">${esc(caption)}</div>
          <div class="qr-sub">本证书由本地算法签发 · 绝不索要验证码</div>
        </div>
        <div class="qr-img-frame as-qr-frame">
          <img src="${qrDataUrl}" alt="扫码测试" class="poster-qr-img" />
        </div>
      </div>
    </div>
  `;
}
