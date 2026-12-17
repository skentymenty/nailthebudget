// Client-side engine shared by every calculator page.
export type Values = Record<string, string | number | boolean>;
export interface Result {
  lo: number;
  hi: number;
  per?: { qty: number; label: string }; // e.g. { qty: 40, label: 'sq ft' }
  split: [string, number][]; // shares of the midpoint, should sum to 1
  note?: string;
}

const usd = (n: number) => '$' + (Math.round(n / 50) * 50).toLocaleString('en-US');
const q = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T | null;

function read(form: HTMLFormElement): Values {
  const v: Values = {};
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name) continue;
    if (el.type === 'radio') { if (el.checked) v[el.name] = el.value; }
    else if (el.type === 'checkbox') v[el.name] = el.checked;
    else if (el.type === 'number') {
      const n = Number(el.value), min = Number(el.min || 0), max = Number(el.max || 1e9);
      v[el.name] = Math.min(max, Math.max(min, Number.isFinite(n) && el.value !== '' ? n : Number(el.defaultValue)));
    } else v[el.name] = el.value;
  }
  return v;
}

function toHash(form: HTMLFormElement) {
  const p = new URLSearchParams();
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name || el.dataset.noshare !== undefined) continue;
    if (el.type === 'radio') { if (el.checked) p.set(el.name, el.value); }
    else if (el.type === 'checkbox') { if (el.checked) p.set(el.name, '1'); }
    else p.set(el.name, el.value);
  }
  return p.toString();
}

function fromHash(form: HTMLFormElement) {
  if (!location.hash.includes('=')) return;
  const p = new URLSearchParams(location.hash.slice(1));
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name) continue;
    if (el.type === 'radio') { if (p.has(el.name)) el.checked = p.get(el.name) === el.value; }
    else if (el.type === 'checkbox') el.checked = p.get(el.name) === '1';
    else if (p.has(el.name)) el.value = p.get(el.name)!;
  }
}

export function mountCalculator(compute: (v: Values) => Result) {
  const form = q<HTMLFormElement>('#calc')!;
  let last: Result | null = null;
  fromHash(form);

  const render = () => {
    const r = compute(read(form));
    r.lo = Math.max(0, r.lo); r.hi = Math.max(r.lo, r.hi);
    last = r;
    const mid = (r.lo + r.hi) / 2;
    q('#low')!.textContent = usd(r.lo);
    q('#high')!.textContent = usd(r.hi);
    q('#mid')!.textContent = usd(mid);
    q('#m-range')!.textContent = `${usd(r.lo)} to ${usd(r.hi)}`;
    const per = q('#per')!;
    const each = r.per ? mid / r.per.qty : 0, dp = each < 20 ? 2 : 0;
    per.textContent = r.per ? ` · about $${each.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp })} per ${r.per.label}` : '';
    q('#breakdown tbody')!.innerHTML = r.split
      .map(([k, s]) => `<tr><td>${k}<span class="bar" style="--w:${Math.round(s * 100)}%"></span></td><td>${usd(mid * s)}</td></tr>`)
      .join('');
    const note = q('#calc-note')!;
    note.hidden = !r.note; note.textContent = r.note ?? '';
    checkQuote();
    history.replaceState(null, '', '#' + toHash(form));
  };

  const quote = q<HTMLInputElement>('#quote')!;
  function checkQuote() {
    const out = q('#quote-out')!;
    const val = Number(quote.value.replace(/[^0-9.]/g, ''));
    if (!last || !val) { out.hidden = true; return; }
    out.hidden = false;
    const { lo, hi } = last;
    const span = hi - lo || 1;
    const pos = Math.min(100, Math.max(0, ((val - (lo - span * 0.5)) / (span * 2)) * 100));
    (q('#quote-pin') as HTMLElement).style.left = pos + '%';
    let verdict: string, cls: string;
    if (val < lo * 0.85) { verdict = 'Well below our range. Check what is left out (permits, disposal, materials) before you sign.'; cls = 'low'; }
    else if (val < lo) { verdict = 'A little below our range. Good price if the scope matches.'; cls = 'good'; }
    else if (val <= hi) { verdict = 'Within our range. This looks like a fair quote for your project.'; cls = 'good'; }
    else if (val <= hi * 1.15) { verdict = 'A bit above our range. Ask for a line-item breakdown and compare one more quote.'; cls = 'warn'; }
    else { verdict = 'Well above our range. Get at least two more quotes before you commit.'; cls = 'high'; }
    const v = q('#quote-verdict')!;
    v.textContent = verdict; v.className = 'verdict ' + cls;
  }
  quote.addEventListener('input', checkQuote);

  form.addEventListener('input', render);
  form.querySelectorAll<HTMLButtonElement>('[data-set]').forEach((b) =>
    b.addEventListener('click', () => {
      const [name, val] = b.dataset.set!.split('=');
      (form.elements.namedItem(name) as HTMLInputElement).value = val;
      render();
    }));

  q('#share')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    const url = location.href;
    try {
      if (navigator.share && matchMedia('(max-width: 860px)').matches) await navigator.share({ title: document.title, url });
      else { await navigator.clipboard.writeText(url); btn.textContent = 'Link copied ✓'; setTimeout(() => (btn.textContent = 'Share this estimate'), 2000); }
    } catch { /* user cancelled */ }
  });
  q('#print')?.addEventListener('click', () => print());

  render();
}
