// VCC Badges (VCC-003) web generator. A line-for-line port of card() in b44badges.py.
// Runs entirely in your browser: it reads your public Base44 profile and draws the card. No server, no login. MIT.
"use strict";
const VERSION = "2.0.0";
const API = "https://app.base44.com/api/reputation/profile/";
const THEMES = {
  "dark":  {bg:"#121212", panel:"#1A1A1A", line:"#3A3A3A", text:"#F2F2F2", sub:"#A3A3A3", accent:"#FF6A00", tierbg:"#1F3A28", tierline:"#568F63", tiertext:"#CDE8D3", ltd:"#C084FC"},
  "light": {bg:"#FFFFFF", panel:"#F6F6F4", line:"#D6D3CE", text:"#1A1A1A", sub:"#5C5C5C", accent:"#E05A00", tierbg:"#E6F2E9", tierline:"#3F7A4E", tiertext:"#1F4A2B", ltd:"#7E22CE"},
  "vcc-dark":  {bg:"#0B1015", panel:"#0F161D", line:"#2B3A48", text:"#E9EFF5", sub:"#9AA9B7", accent:"#4ADE80", tierbg:"#123322", tierline:"#2C8A55", tiertext:"#D7EEDF", ltd:"#F5A524", cat:"#F5A524"},
  "vcc-light": {bg:"#F3F5F8", panel:"#FFFFFF", line:"#C9D3DD", text:"#121B24", sub:"#52606D", accent:"#15803D", tierbg:"#D7EEDF", tierline:"#4FAF74", tiertext:"#123322", ltd:"#A15C00", cat:"#A15C00"},
};
const ICONS = {
  "maker_dna": '<path d="M7 3c0 6 10 6 10 12M17 3c0 6-10 6-10 12M7 21c0-2 2-3 5-4M17 21c0-2-2-3-5-4M8 7h8M8 11h8"/>',
  "ai_native": '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z"/>',
  "automation_architect": '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>',
  "unstoppable": '<path d="M5 15l7-7 7 7M5 20l7-7 7 7M5 10l7-7 7 7"/>',
  "spooky_builder": '<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.5-2-2.3 2-2.2-2-2.2 2-2.3-2z"/><circle cx="9.5" cy="11" r="1"/><circle cx="14.5" cy="11" r="1"/>',
  "_default": '<path d="M12 2l8.7 5v10L12 22l-8.7-5V7z"/><path d="M8 12l3 3 5-6"/>',
};
const FONT = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const f1 = (n) => (Math.round(n * 10) / 10).toFixed(1);

function slugFrom(arg) {
  const m = /@([A-Za-z0-9_.-]+)/.exec(arg) || /^([A-Za-z0-9_.-]+)$/.exec(arg.trim());
  return m ? m[1] : null;
}
function wrap(text, width) {
  const out = []; let line = "";
  for (const w of text.split(/\s+/).filter(Boolean)) {
    if (line.length + w.length + 1 > width && line) { out.push(line); line = w; }
    else line = (line + " " + w).trim();
  }
  if (line) out.push(line);
  return out.slice(0, 2);
}
function card(p, theme, cols, showDates, title, milestones) {
  const t = THEMES[theme], badges = p.badges || [];
  const name = title || p.display_name || p.profile_slug;
  const tier = (p.reputation_summary || {}).current_tier_name;
  const W = 840, pad = 28, gap = 16, th = 132;
  const cw = (W - 2 * pad - gap * (cols - 1)) / cols;
  const rows = Math.max(1, Math.ceil(badges.length / cols)), head = 92;
  const journey = milestones ? (p.journey || []).filter((j) => j.title) : [];
  const mh = journey.length ? 58 : 0;
  const H = head + rows * th + (rows - 1) * gap + mh + 56;
  const s = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">`,
    `<title id="t">Base44 badges earned by ${esc(name)}</title>`,
    `<desc id="d">${esc(badges.map((b) => b.title).join(", ")) || "No badges yet"}.${tier ? " Tier: " + esc(tier) + "." : ""}</desc>`,
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>`,
    `<rect x="${pad}" y="30" width="4" height="34" rx="2" fill="${t.accent}"/>`,
    `<text x="${pad + 16}" y="46" font-family="${FONT}" font-size="12" font-weight="700" letter-spacing="2" fill="${t.sub}">BASE44 BADGES</text>`,
    `<text x="${pad + 16}" y="66" font-family="${FONT}" font-size="20" font-weight="700" fill="${t.text}">${esc(name)}</text>`,
  ];
  if (tier) {
    const tw = 22 + 8.6 * tier.length;
    s.push(`<g transform="translate(${W - pad - tw} 36)"><rect x="0.5" y="0.5" width="${tw}" height="26" rx="13" fill="${t.tierbg}" stroke="${t.tierline}"/>` +
      `<text x="${tw / 2}" y="18" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="700" letter-spacing="1.5" fill="${t.tiertext}">${esc(tier.toUpperCase())}</text></g>`);
  }
  badges.forEach((b, i) => {
    const r = Math.floor(i / cols), c = i % cols, x = pad + c * (cw + gap), y = head + r * (th + gap);
    const icon = ICONS[b.key] || ICONS._default;
    s.push(`<g transform="translate(${f1(x)} ${y})"><rect x="0.5" y="0.5" width="${f1(cw - 1)}" height="${th - 1}" rx="10" fill="${t.panel}" stroke="${t.line}"/>`);
    s.push(`<g transform="translate(18 18) scale(1.25)" fill="none" stroke="${t.accent}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon}</g>`);
    const fs = b.title.length * 9.6 <= cw - 76 ? 16 : Math.max(12, Math.trunc(16 * (cw - 76) / (b.title.length * 9.6)));
    s.push(`<text x="60" y="38" font-family="${FONT}" font-size="${fs}" font-weight="700" fill="${t.text}">${esc(b.title)}</text>`);
    wrap(b.identity || "", Math.trunc(cw / 7.4) - 2).forEach((ln, k) => {
      s.push(`<text x="18" y="${74 + k * 18}" font-family="${FONT}" font-size="13" fill="${t.sub}">${esc(ln)}</text>`);
    });
    const foot = [];
    if (showDates && b.claimed_at) { const d = new Date(b.claimed_at); foot.push("Earned " + MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear()); }
    if (b.limited_edition_until) foot.push("LIMITED EDITION");
    if (foot.length) s.push(`<text x="18" y="${th - 16}" font-family="${FONT}" font-size="11" font-weight="600" letter-spacing="0.8" fill="${b.limited_edition_until ? t.ltd : t.sub}">${esc(foot.join("  \u00b7  "))}</text>`);
    s.push("</g>");
  });
  if (journey.length) {
    const y0 = head + rows * th + (rows - 1) * gap + 20;
    s.push(`<text x="${pad}" y="${y0 + 4}" font-family="${FONT}" font-size="11" font-weight="700" letter-spacing="2" fill="${t.sub}">MILESTONES</text>`);
    let x = pad + 104;
    for (const j of journey) {
      const w = 24 + 7.2 * j.title.length;
      if (x + w > W - pad) break;
      s.push(`<g transform="translate(${f1(x)} ${y0 - 14})"><rect x="0.5" y="0.5" width="${f1(w)}" height="24" rx="12" fill="${t.panel}" stroke="${t.line}"/>` +
        `<circle cx="12" cy="12.5" r="3" fill="${t.accent}"/><text x="21" y="17" font-family="${FONT}" font-size="12" fill="${t.text}">${esc(j.title)}</text></g>`);
      x += w + 8;
    }
  }
  s.push(`<text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-family="${FONT}" font-size="12" fill="${t.sub}">app.base44.com/@${esc(p.profile_slug)}</text>`);
  if (theme.startsWith("vcc-")) s.push(`<text x="${W - pad}" y="${H - 22}" text-anchor="end" font-family="${FONT}" font-size="11" font-weight="700" letter-spacing="1.5" fill="${t.cat}">VCC-003</text>`);
  s.push("</svg>");
  return s.join("\n");
}
function snippet(slug, alt, both) {
  const url = `https://app.base44.com/@${slug}`;
  const img = both
    ? `<a href="${url}"><picture><source media="(prefers-color-scheme: dark)" srcset="base44-badges-dark.svg"><source media="(prefers-color-scheme: light)" srcset="base44-badges-light.svg"><img src="base44-badges-dark.svg" alt="${esc(alt)}" width="720"></picture></a>`
    : `<a href="${url}"><img src="base44-badges.svg" alt="${esc(alt)}" width="720"></a>`;
  return `<div align="center">\n\n${img}\n\n</div>\n`;
}
if (typeof module !== "undefined") module.exports = { card, slugFrom, snippet, THEMES, VERSION };
