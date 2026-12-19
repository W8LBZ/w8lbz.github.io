// Builds /favicon.svg from the theme colours in site.css, so a re-theme carries over to the tab icon.
// Light tabs get the header's colours; dark tabs get a light disc so the icon doesn't vanish.
import css from '../styles/site.css?raw';

function vars(selector: string) {
  const start = css.indexOf(selector + ' {');
  if (start < 0) throw new Error(`favicon: ${selector} not found in site.css`);
  const block = css.slice(start, css.indexOf('}', start));
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]));
}

const light = vars(':root');
const dark = vars(':root[data-theme="dark"]');

// The tower from the club seal: lattice legs, a spike mast and three wave lines each side.
const tower = `<path stroke-width="2.6" d="M31 21L22.5 57M33 21L41.5 57M32 6V21"/><path stroke-width="1.6" d="M28.2 33H35.8M25.3 45H38.7M22.5 57H41.5M28.2 33L38.7 45M35.8 33L25.3 45M25.3 45L41.5 57M38.7 45L22.5 57M32 21L28.2 33M32 21L35.8 33M32 27V33"/><path stroke-width="2.4" d="M28.5 11.5L20 8.5M28.5 14.5H19M28.5 17.5L20 20.5M35.5 11.5L44 8.5M35.5 14.5H45M35.5 17.5L44 20.5"/>`;

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><style>
.disc{fill:${light['nav-bg']};stroke:${light['accent']}}.tower{stroke:${light['nav-text']}}
@media (prefers-color-scheme:dark){.disc{fill:${dark['accent']};stroke:${dark['accent-strong']}}.tower{stroke:${dark['btn-text']}}}
</style><circle class="disc" cx="32" cy="32" r="30" stroke-width="3"/><g class="tower" fill="none" stroke-linecap="round" stroke-linejoin="round">${tower}</g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
