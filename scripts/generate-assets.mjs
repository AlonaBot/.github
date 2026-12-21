#!/usr/bin/env node
/**
 * Zero-dependency SVG generator for AlonaBot's GitHub Organization profile.
 * Reads scripts/config.json and outputs day/night SVGs to profile/assets/.
 *
 * Usage:
 *   node scripts/generate-assets.mjs
 *   node scripts/generate-assets.mjs --avatar-out /path/to/org-avatar.svg
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(__dirname, 'config.json');
const ASSETS_DIR = path.join(ROOT, 'profile', 'assets');

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));

// Finalized 3-piece hollow Modular Core arc path (in 64x64 viewBox)
const ARC_D =
  'M 33.90 6.60 L 50.32 16.08 Q 54.95 18.75 54.95 24.10 L 54.95 43.06 L 44.56 37.06 L 44.56 26.23 Q 44.56 24.75 43.28 24.01 L 33.90 18.60 Z';

function renderLogo(bottomColor, animated = false) {
  if (!animated) {
    return [
      `<path d="${ARC_D}" fill="#22B8CF"/>`,
      `<path d="${ARC_D}" fill="${bottomColor}" transform="rotate(120 32 32)"/>`,
      `<path d="${ARC_D}" fill="#FF8A2B" transform="rotate(240 32 32)"/>`,
    ].join('\n      ');
  }
  return [
    `<path d="${ARC_D}" fill="#22B8CF"><animate attributeName="opacity" values="1;0.78;1" dur="5.4s" begin="0s" repeatCount="indefinite"/></path>`,
    `<path d="${ARC_D}" fill="${bottomColor}" transform="rotate(120 32 32)"><animate attributeName="opacity" values="1;0.82;1" dur="5.4s" begin="1.8s" repeatCount="indefinite"/></path>`,
    `<path d="${ARC_D}" fill="#FF8A2B" transform="rotate(240 32 32)"><animate attributeName="opacity" values="1;0.78;1" dur="5.4s" begin="3.6s" repeatCount="indefinite"/></path>`,
  ].join('\n      ');
}

function renderWordmark(alonaColor, botColor) {
  return `<g fill="${alonaColor}" fill-rule="evenodd"><g transform="translate(1)"><path transform="translate(0)" d="M0 24L11 1H17L27 24H21L14 8L6 24ZM9 21L11 17H16L18 21Z"/><path transform="translate(28)" d="M0 3L5 0V24H0Z"/><path transform="translate(36)" d="M9 5L18 10V20L9 25L0 20V10ZM9 10L5 12.3V17.7L9 20L13 17.7V12.3Z"/><path transform="translate(57)" d="M0 24V6H5V8Q7 5.5 11 5.5Q18 5.5 18 13V24H13V14Q13 10 9 10Q5 10 5 14V24Z"/><path transform="translate(78)" d="M18 6V24H13V22Q11 24.5 8 24.5C-3 24.5 -3 5.5 8 5.5Q11 5.5 13 8V6ZM9 10C3.5 10 3.5 20 9 20C15 20 15 10 9 10Z"/><g fill="${botColor}"><path transform="translate(100)" d="M0 1H13L19 5V10L16 12L20 15V20L14 24H0ZM5 6V10H12L14 9V7L12 6ZM5 15V19H13L15 18V16L13 15Z"/><path transform="translate(123)" d="M9 5L18 10V20L9 25L0 20V10ZM9 10L5 12.3V17.7L9 20L13 17.7V12.3Z"/><path transform="translate(143)" d="M3 4L8 1V6H16L14 11H8V17L11 19H16L14 24H9L3 20V11H0V6H3Z"/></g></g></g>`;
}

const TONES = {
  cyan: {
    day:   { bg: '#E5F7FA', border: '#B7E7F0', dot: '#108CA5', text: '#08768C', pillText: '#108CA5' },
    night: { bg: '#133142', border: '#1E546B', dot: '#22B8CF', text: '#4DD0E1', pillText: '#22B8CF' },
  },
  orange: {
    day:   { bg: '#FFF2E7', border: '#FFC99E', dot: '#FF8A2B', text: '#A54A08', pillText: '#A54A08' },
    night: { bg: '#2D2212', border: '#573F1B', dot: '#FF8A2B', text: '#FF9D50', pillText: '#FF9D50' },
  },
  blue: {
    day:   { bg: '#EAF1FF', border: '#BFD3FB', dot: '#2F6FEB', text: '#1F55C4', pillText: '#1F55C4' },
    night: { bg: '#14213D', border: '#25407A', dot: '#5B8DEF', text: '#8DB2FF', pillText: '#8DB2FF' },
  },
  green: {
    day:   { bg: '#E8F7EE', border: '#B6E3C6', dot: '#1F9D55', text: '#17763F', pillText: '#17763F' },
    night: { bg: '#11291C', border: '#1E4D33', dot: '#34C46F', text: '#5EDB92', pillText: '#5EDB92' },
  },
  slate: {
    day:   { bg: '#F0F3F7', border: '#D3DBE6', dot: '#5A6B86', text: '#4A5A73', pillText: '#5A6B86' },
    night: { bg: '#1A2130', border: '#313D52', dot: '#8FA2BF', text: '#A9B8CF', pillText: '#8FA2BF' },
  },
};

function generateHero(mode) {
  const dark = mode === 'night';
  const t = dark
    ? {
        bgTop: '#121C2E',
        bgBot: '#0D1422',
        border: '#273654',
        dot: '#2D4166',
        dotOp: '0.52',
        cyanGlowOp: '0.16',
        orangeGlowOp: '0.11',
        tick: '#39507A',
        logoBottom: '#E7F1FF',
        wordAlona: '#E7F1FF',
        wordBot: '#52D7EB',
      }
    : {
        bgTop: '#FFFFFF',
        bgBot: '#F4F8FC',
        border: '#DCE5F0',
        dot: '#C4D4E6',
        dotOp: '0.58',
        cyanGlowOp: '0.12',
        orangeGlowOp: '0.08',
        tick: '#B8CADC',
        logoBottom: '#1F2A44',
        wordAlona: '#1F2A44',
        wordBot: '#087B91',
      };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 156" width="900" height="156" role="img" aria-label="AlonaBot">
  <defs>
    <linearGradient id="hero-bg-${mode}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.bgTop}"/>
      <stop offset="100%" stop-color="${t.bgBot}"/>
    </linearGradient>
    <radialGradient id="hero-glow-cyan-${mode}" cx="0.80" cy="0.24" r="0.46">
      <stop offset="0%" stop-color="#22B8CF" stop-opacity="${t.cyanGlowOp}"/>
      <stop offset="100%" stop-color="#22B8CF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hero-glow-orange-${mode}" cx="0.20" cy="0.26" r="0.42">
      <stop offset="0%" stop-color="#FF8A2B" stop-opacity="${t.orangeGlowOp}"/>
      <stop offset="100%" stop-color="#FF8A2B" stop-opacity="0"/>
    </radialGradient>
    <pattern id="hero-dots-${mode}" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.15" fill="${t.dot}" opacity="${t.dotOp}"/>
    </pattern>
    <clipPath id="hero-clip-${mode}">
      <rect x="1" y="1" width="898" height="154" rx="15"/>
    </clipPath>
  </defs>

  <rect x="0.75" y="0.75" width="898.5" height="154.5" rx="16" fill="url(#hero-bg-${mode})" stroke="${t.border}" stroke-width="1.2"/>
  <g clip-path="url(#hero-clip-${mode})">
    <rect x="0" y="0" width="900" height="156" fill="url(#hero-dots-${mode})"/>
    <rect x="0" y="0" width="900" height="156" fill="url(#hero-glow-cyan-${mode})"/>
    <rect x="0" y="0" width="900" height="156" fill="url(#hero-glow-orange-${mode})"/>
  </g>

  <g fill="none" stroke="${t.tick}" stroke-width="1.1" stroke-linecap="round" opacity="0.65">
    <path d="M16 24 V16 H24"/>
    <path d="M876 16 H884 V24"/>
    <path d="M16 132 V140 H24"/>
    <path d="M876 140 H884 V132"/>
  </g>

  <g transform="translate(268.52 29.36) scale(1.52)">
      ${renderLogo(t.logoBottom, true)}
  </g>
  <g transform="translate(374.53 60.0) scale(1.52)">
    ${renderWordmark(t.wordAlona, t.wordBot)}
  </g>
</svg>
`;
}

function generateSection(sec, mode) {
  const dark = mode === 'night';
  const a = TONES[sec.accent][mode];
  const barBg = dark ? '#0F1726' : '#F7FAFD';
  const barBorder = dark ? '#273654' : '#DCE5F0';
  const titleColor = dark ? '#EEF4FA' : '#1F2A44';
  const idleDot = dark ? '#34486E' : '#C5D6E8';

  const cols = [850, 857, 864, 871, 878];
  const rows = [12, 19, 26];
  const lineEnd = 834;

  const activeMap = new Map();
  for (const [c, r, begin] of sec.activeDots) {
    activeMap.set(`${c},${r}`, begin);
  }

  const dots = [];
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < cols.length; c++) {
      const key = `${c},${r}`;
      if (activeMap.has(key)) {
        const begin = activeMap.get(key);
        dots.push(
          `    <circle cx="${cols[c]}" cy="${rows[r]}" r="1.7" fill="${a.pillText}" opacity="0.28">\n` +
            `      <animate attributeName="opacity" values="0.22;1;0.22" dur="3.4s" begin="${begin}s" repeatCount="indefinite"/>\n` +
            `    </circle>`,
        );
      } else {
        dots.push(`    <circle cx="${cols[c]}" cy="${rows[r]}" r="1.25" fill="${idleDot}" opacity="0.7"/>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 38" width="900" height="38" role="img" aria-label="${sec.index} ${sec.title}">
  <defs>
    <style>
      .sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; }
      .mono { font-family: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="898.5" height="36.5" rx="10" fill="${barBg}" stroke="${barBorder}" stroke-width="1"/>
  <rect x="10" y="7" width="30" height="24" rx="7" fill="${a.bg}" stroke="${a.border}" stroke-width="1.1"/>
  <text class="mono" x="25" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="${a.pillText}">${sec.index}</text>
  <text class="sans" x="50" y="24.5" font-size="16" font-weight="700" fill="${titleColor}">${sec.title}</text>
  <line x1="${sec.lineStart}" y1="19" x2="${lineEnd}" y2="19" stroke="${barBorder}" stroke-width="1.2"/>
  <g>
${dots.join('\n')}
  </g>
</svg>
`;
}

function generateTag(tag, mode) {
  const c = TONES[tag.tone][mode];
  const w = tag.width;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 24" width="${w}" height="24" role="img" aria-label="${tag.label}"><defs><style>.mono{font-family:'JetBrains Mono', ui-monospace, Menlo, Consolas, 'DejaVu Sans Mono', monospace}</style></defs><rect x="0.75" y="0.75" width="${w - 1.5}" height="22.5" rx="6" fill="${c.bg}" stroke="${c.border}" stroke-width="1"/><circle cx="12" cy="12" r="2.8" fill="${c.dot}"/><text class="mono" x="21" y="15.5" font-size="10.2" font-weight="700" letter-spacing="0.7" fill="${c.text}">${tag.label}</text></svg>\n`;
}

function generateFooter(mode) {
  const dark = mode === 'night';
  const line = dark ? '#273654' : '#DCE5F0';
  const dot = dark ? '#34486E' : '#C5D6E8';
  const bottomColor = dark ? '#E7F1FF' : '#1F2A44';

  const leftDots = [];
  for (const [i, x] of [380, 388, 396, 404].entries()) {
    for (const [r, y] of [17, 24, 31].entries()) {
      const active = (i === 3 && r === 1) || (i === 1 && r === 0);
      if (active) {
        leftDots.push(
          `    <circle cx="${x}" cy="${y}" r="1.6" fill="#FF8A2B">\n` +
            `      <animate attributeName="opacity" values="0.25;1;0.25" dur="3.4s" begin="${(r * 1.1).toFixed(1)}s" repeatCount="indefinite"/>\n` +
            `    </circle>`,
        );
      } else {
        leftDots.push(`    <circle cx="${x}" cy="${y}" r="1.15" fill="${dot}" opacity="0.65"/>`);
      }
    }
  }

  const rightDots = [];
  for (const [i, x] of [496, 504, 512, 520].entries()) {
    for (const [r, y] of [17, 24, 31].entries()) {
      const active = (i === 0 && r === 1) || (i === 2 && r === 2);
      if (active) {
        rightDots.push(
          `    <circle cx="${x}" cy="${y}" r="1.6" fill="#22B8CF">\n` +
            `      <animate attributeName="opacity" values="0.25;1;0.25" dur="3.4s" begin="${(0.6 + r * 1.1).toFixed(1)}s" repeatCount="indefinite"/>\n` +
            `    </circle>`,
        );
      } else {
        rightDots.push(`    <circle cx="${x}" cy="${y}" r="1.15" fill="${dot}" opacity="0.65"/>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 48" width="900" height="48" role="img" aria-label="AlonaBot">
  <defs>
    <linearGradient id="footer-gl-${mode}" gradientUnits="userSpaceOnUse" x1="24" y1="24" x2="366" y2="24">
      <stop offset="0%" stop-color="${line}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${line}" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="footer-gr-${mode}" gradientUnits="userSpaceOnUse" x1="534" y1="24" x2="876" y2="24">
      <stop offset="0%" stop-color="${line}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${line}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <line x1="24" y1="24" x2="366" y2="24" stroke="url(#footer-gl-${mode})" stroke-width="1.1"/>
  <g>
${leftDots.join('\n')}
  </g>
  <g transform="translate(432 6) scale(0.56)">
      ${renderLogo(bottomColor, false)}
  </g>
  <g>
${rightDots.join('\n')}
  </g>
  <line x1="534" y1="24" x2="876" y2="24" stroke="url(#footer-gr-${mode})" stroke-width="1.1"/>
</svg>
`;
}

function generateAvatar() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="AlonaBot">
  <defs>
    <linearGradient id="av-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F4F8FC"/>
    </linearGradient>
    <radialGradient id="av-cyan" cx="0.80" cy="0.22" r="0.58">
      <stop offset="0%" stop-color="#22B8CF" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#22B8CF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="av-orange" cx="0.20" cy="0.22" r="0.52">
      <stop offset="0%" stop-color="#FF8A2B" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#FF8A2B" stop-opacity="0"/>
    </radialGradient>
    <pattern id="av-dots" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="16" cy="16" r="1.8" fill="#C4D4E6" opacity="0.6"/>
    </pattern>
  </defs>
  <rect width="512" height="512" fill="url(#av-bg)"/>
  <rect width="512" height="512" fill="url(#av-dots)"/>
  <rect width="512" height="512" fill="url(#av-cyan)"/>
  <rect width="512" height="512" fill="url(#av-orange)"/>
  <g transform="translate(64 64) scale(6)">
      ${renderLogo('#1F2A44', false)}
  </g>
</svg>
`;
}

// Parse optional --avatar-out flag
const avatarFlagIdx = process.argv.indexOf('--avatar-out');
if (avatarFlagIdx !== -1 && process.argv[avatarFlagIdx + 1]) {
  const outPath = path.resolve(process.argv[avatarFlagIdx + 1]);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, generateAvatar());
  console.log('Generated org avatar:', outPath);
}

fs.mkdirSync(ASSETS_DIR, { recursive: true });

let count = 0;
for (const mode of ['day', 'night']) {
  fs.writeFileSync(path.join(ASSETS_DIR, `hero-${mode}.svg`), generateHero(mode));
  count++;
  fs.writeFileSync(path.join(ASSETS_DIR, `footer-${mode}.svg`), generateFooter(mode));
  count++;
  for (const sec of config.sections) {
    fs.writeFileSync(path.join(ASSETS_DIR, `sec-${sec.id}-${mode}.svg`), generateSection(sec, mode));
    count++;
  }
  for (const tag of config.tags) {
    fs.writeFileSync(path.join(ASSETS_DIR, `tag-${tag.id}-${mode}.svg`), generateTag(tag, mode));
    count++;
  }
}

console.log(`Generated ${count} SVGs in ${ASSETS_DIR}`);
