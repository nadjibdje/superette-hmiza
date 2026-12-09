// Flat vector avatars: thick outlines, big blush, dot eyes. Varied by age (c/a/s), build (s/m/l) and face (r/o/q).
let UID = 0;
const HAIR = {
  short: (c) => ["", `<path d="M31 46Q28 14 60 14Q92 14 89 46Q80 28 60 30Q40 28 31 46Z" fill="${c}"/>`],
  crop: (c) => ["", `<path d="M31 46Q27 12 50 12Q58 3 68 12Q93 12 89 46Q78 30 60 31Q42 30 31 46Z" fill="${c}"/>`],
  bob: (c) => [`<path d="M28 54Q22 8 60 8Q98 8 92 54L91 80Q60 88 29 80Z" fill="${c}"/>`, `<path d="M31 48Q36 22 60 22Q84 22 89 48Q74 36 60 37Q46 36 31 48Z" fill="${c}"/>`],
  wavy: (c) => [`<path d="M26 54Q20 6 60 6Q100 6 94 54Q102 70 92 82Q100 98 86 106L34 106Q20 98 28 82Q18 70 26 54Z" fill="${c}"/>`, `<path d="M31 48Q34 20 60 20Q86 20 89 48Q76 32 56 34Q42 36 31 48Z" fill="${c}"/>`],
  bun: (c) => [`<circle cx="60" cy="9" r="12" fill="${c}"/>`, `<path d="M31 48Q28 16 60 16Q92 16 89 48Q78 31 60 32Q42 31 31 48Z" fill="${c}"/>`],
};
const HAT = {
  cap: (c, b) => `<path d="M30 42Q31 10 60 10Q89 10 90 42Z" fill="${c}"/><rect x="56" y="36" width="50" height="8" rx="4" fill="${b || c}"/>`,
  beanie: (c, b) => `<path d="M30 42Q30 6 60 6Q90 6 90 42Z" fill="${c}"/><rect x="28" y="32" width="64" height="13" rx="6" fill="${b || c}"/>`,
  toque: (c) => `<path d="M32 28Q24 2 46 6Q60 -6 74 6Q96 2 88 28Z" fill="${c}"/><rect x="34" y="24" width="52" height="12" rx="3" fill="${c}"/>`,
};
const WIDTH = { s: 46, m: 54, l: 64 };
const LEG = { s: 14, m: 16, l: 19 };

export function buildCharacterSvg(a) {
  const id = `p${++UID}`;
  const ex = a.ex || "";
  const tw = WIDTH[a.build || "m"], tx = 60 - tw / 2, lw = LEG[a.build || "m"];
  const [hb, hf] = (HAIR[a.hair] || HAIR.short)(a.hc);
  const hat = a.hat ? HAT[a.hat[0]](a.hat[1], a.hat[2]) : "";
  const face = { r: `<circle cx="60" cy="46" r="28"/>`, o: `<ellipse cx="60" cy="48" rx="26" ry="31"/>`, q: `<rect x="31" y="19" width="58" height="58" rx="24"/>` }[a.face || "r"];
  const pat = !a.pat ? "" : a.pat[0] === "stripes"
    ? `<pattern id="${id}" width="10" height="9" patternUnits="userSpaceOnUse"><rect width="10" height="4.5" fill="${a.pat[1]}"/></pattern>`
    : `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${a.pat[1]}"/><rect x="6" y="6" width="6" height="6" fill="${a.pat[1]}"/></pattern>`;
  const old = a.age === "s" ? `<path d="M44 31q16-5 32 0M40 54q-3 4 0 8M80 54q3 4 0 8M50 60q-3 6 0 10" fill="none" stroke-width="1.6" opacity=".45"/>` : "";
  const beard = ex.includes("beard") || ex.includes("stubble")
    ? `<path d="M33 58Q36 88 60 90Q84 88 87 58Q78 76 60 76Q42 76 33 58Z" fill="${a.hc}" opacity="${ex.includes("beard") ? 1 : 0.35}" stroke="none"/>` : "";
  const stache = ex.includes("mustache") ? `<path d="M48 61Q54 55 60 60Q66 55 72 61Q66 66 60 62Q54 66 48 61Z" fill="${a.hc}"/>` : "";
  const glasses = ex.includes("glasses") ? `<g fill="rgba(255,255,255,.25)" stroke-width="2.6"><circle cx="46" cy="48" r="10"/><circle cx="74" cy="48" r="10"/><line x1="56" y1="48" x2="64" y2="48"/></g>` : "";
  const hoop = ex.includes("hoop") ? `<circle cx="31" cy="60" r="4.5" fill="none" stroke="#f5b800" stroke-width="2.6"/><circle cx="89" cy="60" r="4.5" fill="none" stroke="#f5b800" stroke-width="2.6"/>` : "";
  const top = `fill="${a.top}"`;
  const cr = a.age === "c" ? 8 : 7;
  const headScale = a.age === "c" ? `translate(60 76) scale(1.14) translate(-60 -76)` : "";
  return `<svg viewBox="0 0 120 190" aria-hidden="true">
<defs>${pat}</defs>
<ellipse cx="60" cy="184" rx="${tw / 2 + 8}" ry="5" fill="rgba(0,0,0,.25)"/>
<g class="rig" stroke="#1d1a1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<g transform="${headScale}">${hb}</g>
<rect x="${60 - lw - 1.5}" y="126" width="${lw}" height="52" rx="6" fill="${a.bottom}"/><rect x="61.5" y="126" width="${lw}" height="52" rx="6" fill="${a.bottom}"/>
<rect x="${60 - lw - 5}" y="172" width="${lw + 6}" height="11" rx="5.5" fill="#3a2a22"/><rect x="59" y="172" width="${lw + 6}" height="11" rx="5.5" fill="#3a2a22"/>
${a.skirt ? `<path d="M${tx + 4} 118H${tx + tw - 4}L${tx + tw + 10} 170H${tx - 10}Z" fill="${a.skirt}"/>` : ""}
<g class="arm arm-l" style="transform-origin:${tx + 4}px 84px"><rect x="${tx - 11}" y="80" width="14" height="46" rx="7" ${top}/><circle cx="${tx - 4}" cy="128" r="7" fill="${a.skin}"/></g>
<g class="arm arm-r" style="transform-origin:${tx + tw - 4}px 84px"><rect x="${tx + tw - 3}" y="80" width="14" height="46" rx="7" ${top}/><circle cx="${tx + tw + 4}" cy="128" r="7" fill="${a.skin}"/></g>
<rect x="${tx}" y="76" width="${tw}" height="58" rx="16" ${top}/>
${a.pat ? `<rect x="${tx}" y="76" width="${tw}" height="58" rx="16" fill="url(#${id})" stroke="none"/>` : ""}
<rect x="${tx}" y="114" width="${tw}" height="8" fill="${a.accent}"/>
${a.apron ? `<rect x="${60 - 20}" y="98" width="40" height="36" rx="6" fill="${a.apron}"/>` : ""}
${ex.includes("badge") ? `<rect x="${60 + tw / 2 - 20}" y="86" width="14" height="8" rx="2" fill="#fff"/>` : ""}
<rect x="54" y="64" width="12" height="16" fill="${a.skin}"/>
${ex.includes("collar") ? `<path d="M46 76L60 94L74 76L67 72L60 82L53 72Z" fill="#fff"/>` : ""}
<g transform="${headScale}"><g class="head">
<circle cx="31" cy="52" r="6" fill="${a.skin}"/><circle cx="89" cy="52" r="6" fill="${a.skin}"/>${hoop}
<g fill="${a.skin}">${face}</g>
${hf}${hat}${old}
<ellipse class="eye" cx="47" cy="49" rx="3" ry="4" fill="#1d1a1a" stroke="none"/><ellipse class="eye" cx="73" cy="49" rx="3" ry="4" fill="#1d1a1a" stroke="none"/>
<line class="brow brow-l" x1="40" y1="39" x2="54" y2="38"/><line class="brow brow-r" x1="66" y1="38" x2="80" y2="39"/>
<circle class="cheek" cx="39" cy="60" r="${cr}" fill="#ff8fa3"/><circle class="cheek" cx="81" cy="60" r="${cr}" fill="#ff8fa3"/>
<path d="M60 51q-6 5 0 9" fill="none" stroke-width="2.2"/>
${beard}
<path class="m m-idle" d="M53 67Q60 72 67 67"/>
<path class="m m-sad" d="M53 71Q60 64 67 71"/>
<path class="m m-happy" d="M50 64Q60 78 70 64Z"/>
<ellipse class="m m-talk" cx="60" cy="68" rx="5.5" ry="5"/>
${glasses}${stache}
</g></g>
</g>
</svg>`;
}
