
(function(){
  class DCLogic {
    constructor(props){ this.props = props || {}; this.state = {}; }
    setState(patch, cb){ Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch); apply(); if (cb) cb(); }
  }

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { cyc: 'mensal', open: 0, t: 1, sc: 0.78, swapped: true, flash: false, act: 'mon', vplay: false };
    this.setWrap = (el) => {
      if (this.ro) { this.ro.disconnect(); this.ro = null; }
      if (!el) return;
      const upd = () => { const w = el.clientWidth; if (w) { const sc = w / 900; if (Math.abs(sc - this.state.sc) > 0.002) this.setState({ sc }); } };
      upd();
      if (typeof ResizeObserver !== 'undefined') { this.ro = new ResizeObserver(upd); this.ro.observe(el); }
    };
  }
  componentDidMount() {
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    const now0 = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
    const start = now0() + 400, dur = 3200;
    this.setState({ t: 0, swapped: false });
    this.swap = setTimeout(() => { this.setState({ swapped: true, flash: true }); this.unflash = setTimeout(() => this.setState({ flash: false }), 1600); }, 8200);
    const step = () => {
      const t = Math.max(0, Math.min(1, (now0() - start) / dur));
      if (t !== this.state.t) this.setState({ t });
      if (t < 1) this.tick = setTimeout(step, 33); else this.tick = null;
    };
    this.tick = setTimeout(step, 33);
    try { this.reveal(); } catch (e) { if (typeof document !== 'undefined') document.documentElement.classList.remove('js-rv'); }
    try {
      const fitPz = () => { if (typeof document === 'undefined') return; document.querySelectorAll('.pz').forEach((el) => { const w = el.parentElement ? el.parentElement.clientWidth : 0; if (w) el.style.zoom = String(Math.min(1, w / 960)); }); };
      this.fitPz = fitPz;
      if (typeof ResizeObserver !== 'undefined') { this.pzro = new ResizeObserver(fitPz); this.pzro.observe(document.body); }
      if (typeof MutationObserver !== 'undefined') { this.pzmo = new MutationObserver(fitPz); this.pzmo.observe(document.body, { childList: true, subtree: true }); }
      setTimeout(fitPz, 0);
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
        this.fio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('go'); this.fio.unobserve(e.target); } }), { threshold: 0.35 });
        setTimeout(() => document.querySelectorAll('.flowbox').forEach((el) => this.fio.observe(el)), 80);
      }
    } catch (e) {}
  }
  componentWillUnmount() { if (this.fio) this.fio.disconnect(); if (this.pzro) this.pzro.disconnect(); if (this.pzmo) this.pzmo.disconnect(); if (this.tick) clearTimeout(this.tick); if (this.swap) clearTimeout(this.swap); if (this.unflash) clearTimeout(this.unflash); if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect(); }
  reveal() {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('js-rv');
    this.io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); this.io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    setTimeout(() => document.querySelectorAll('.rv').forEach((el) => this.io.observe(el)), 60);
  }
  monitor(t = this.state.t, sw = this.state.swapped, fl = this.state.flash) {
    const e = 1 - Math.pow(1 - t, 3);
    const brl = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const e1 = t >= 0.28, e2 = t >= 0.5, e3 = t >= 0.78;
    const total = 1002.40 + (1121.20 - 1002.40) * e;
    const items = [
      { id: 'p', name: 'Mochila Tática Preta 30 Litros Impermeável Reforçada para Trilha e Camping | Alças acolchoadas para conforto ao carregar, compartimentos organizadores, bolsos laterais de fácil acesso, design ergonômico', sku: 'B0EXEMPLO11', v: sw ? 199.80 : 99.90, un: sw ? 2 : 1, tx: 0.14004 },
      { id: 'c', name: 'Mochila Tática Camuflada Preta Impermeável 30 Litros Reforçada para Camping | Alças acolchoadas para conforto ao carregar, compartimentos organizadores, bolsos laterais de fácil acesso, design ergonômico', sku: 'B0EXEMPLO12', v: 189.80, un: 2, tx: 0.17166 },
      { id: 'g', name: 'Garrafa Térmica Inox 1 Litro para Camping e Trilha', sku: 'B0EXEMPLO13', v: 89.90, un: 1, tx: 0.15 }
    ];
    const order = items.slice().sort((x, y) => y.v - x.v).map((x) => x.id);
    const glow = sw && fl;
    const top = items.map((x) => {
      const r = order.indexOf(x.id);
      const tax = x.v * x.tx;
      return { name: x.name, sku: x.sku, un: x.un, val: brl(x.v), tax: brl(tax), rep: brl(x.v - tax),
        pct: (x.v / 1121.20 * 100).toFixed(1).replace('.', ',') + '%', w: Math.round(x.v / 1121.20 * 100 * 2.2) + '%',
        top: (r * 56 / 8.6).toFixed(3) + 'cqw', bg: (x.id === 'p' && glow) ? '#E3FFF5' : '#FFFFFF' };
    });
    const mi = [
      { id: 'p', name: 'Mochila Tática Preta 30 Litros Impermeável Reforçada para Trilha e Camping | Alças acolchoadas para conforto ao carregar', v: sw ? 199.80 : 99.90, un: sw ? 2 : 1 },
      { id: 'c', name: 'Mochila Tática Camuflada Preta Impermeável 30 Litros Reforçada para Camping | Alças acolchoadas para conforto ao carregar', v: 189.80, un: 2 },
      { id: 'g', name: 'Garrafa Térmica Inox 1 Litro para Camping e Trilha', v: 89.90, un: 1 }
    ];
    const mo = mi.slice().sort((x, y) => y.v - x.v).map((x) => x.id);
    const mtop = mi.map((x) => ({ name: x.name, un: x.un, val: brl(x.v), pct: (x.v / 1121.20 * 100).toFixed(1).replace('.', ',') + '%',
      w: Math.round(x.v / 1121.20 * 100 * 2.6) + '%', top: (mo.indexOf(x.id) * 72) + 'px',
      bg: (x.id === 'p' && sw && fl) ? '#E3FFF5' : '#FFFFFF' }));
    const sec = 22 + Math.floor(t * 3);
    return {
      total: brl(total), taxas: brl(total * (297.12 / 1121.20)), repasse: brl(total * (816.05 / 1121.20)),
      pedidos: e3 ? 26 : e2 ? 25 : e1 ? 24 : 23, unidades: e3 ? 30 : e2 ? 29 : e1 ? 28 : 27,
      aguard: e3 ? 16 : e2 ? 15 : e1 ? 14 : 13,
      pagos: brl(498.10 + (566.88 - 498.10) * e),
      clock: '20:17:' + String(sec).padStart(2, '0'),
      top, mtop
    };
  }
  renderVals() {
    const C = {
      mensal: { p: 'R$ 24,90', n: 'Cobrado todo mês. Cancele quando quiser.' },
      semestral: { p: 'R$ 21,90', n: 'R$ 131,40 a cada 6 meses.' },
      anual: { p: 'R$ 19,90', n: 'R$ 238,80 por ano.' }
    };
    const cyc = this.state.cyc;
    const on = 'background: #9400D3; color: #FFFFFF;';
    const off = 'background: transparent; color: #2A1A80;';
    const sp = [30, 42, 36, 55, 48, 62, 58, 70, 64, 78, 72, 86, 80, 94];
    const spark = sp.map((h, i) => ({ h: h + '%', d: (0.3 + i * 0.05).toFixed(2) + 's' }));
    const o = this.state.open;
    const tog = (i) => () => this.setState({ open: o === i ? -1 : i });
    const act = this.state.act;
    const ids = ['mon', 'perf', 'ped', 'prod'];
    const others = ids.filter((x) => x !== act);
    const P = {};
    ids.forEach((id) => {
      P['big_' + id] = act === id;
      P['sm_' + id] = act !== id;
      P['ga_' + id] = act === id ? 'big' : 's' + (others.indexOf(id) + 1);
      P['pick_' + id] = () => {
        if (this.state.act === id) return;
        const run = () => new Promise((res) => this.setState({ act: id }, res));
        const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (typeof document !== 'undefined' && document.startViewTransition && !reduce) document.startViewTransition(run); else run();
      };
    });
    const v = Object.assign(this.monitor(), P, { vplay: this.state.vplay, vthumb: !this.state.vplay, vsrc: this.state.vplay ? 'https://www.youtube-nocookie.com/embed/tWsH488Zx3U?autoplay=1&rel=0' : 'about:blank', playVid: () => this.setState({ vplay: true }), L: this.monitor(1, true, false), spark, price: C[cyc].p, note: C[cyc].n,
      pm: cyc === 'mensal', ps: cyc === 'semestral', pa: cyc === 'anual',
      sm: cyc === 'mensal' ? on : off, ss: cyc === 'semestral' ? on : off, sa: cyc === 'anual' ? on : off,
      pickM: () => this.setState({ cyc: 'mensal' }),
      pickS: () => this.setState({ cyc: 'semestral' }),
      pickA: () => this.setState({ cyc: 'anual' }) });
    for (let i = 0; i < 5; i++) { v['q' + i] = o === i; v['i' + i] = o === i ? '−' : '+'; v['t' + i] = tog(i); }
    return v;
  }
}

  const comp = new Component({});
  let V = {};
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), V);
  const fill = (tpl) => tpl.replace(/\[\[([\w.]+)\]\]/g, (_, p) => { const x = get(p); return x == null ? '' : String(x); });
  const ifs = [...document.querySelectorAll('[data-if]')];
  const texts = [...document.querySelectorAll('[data-t]')];
  const tpls = [];
  document.querySelectorAll('*').forEach((el) => { for (const a of [...el.attributes]) if (a.name.startsWith('data-tpl-')) tpls.push([el, a.name.slice(9), a.value]); });
  function apply(){
    V = comp.renderVals();
    ifs.forEach((el) => { el.style.display = get(el.dataset.if) ? 'contents' : 'none'; });
    texts.forEach((el) => { const x = get(el.dataset.t); const s = x == null ? '' : String(x); if (el.textContent !== s) el.textContent = s; });
    tpls.forEach(([el, name, tpl]) => { const s = fill(tpl); if (el.getAttribute(name) !== s) el.setAttribute(name, s); });
  }
  document.addEventListener('click', (e) => { const el = e.target.closest('[data-on]'); if (!el) return; const f = V[el.dataset.on]; if (typeof f === 'function') { e.preventDefault(); f(); } });
  apply();
  if (comp.componentDidMount) comp.componentDidMount();
})();
