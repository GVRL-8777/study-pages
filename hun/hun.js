// 헌법 교과서: 옆 목차 · 강의 시각 링크 · O/X 지문 · 밑줄 가리기
(function () {
  const V = window.HUNV || {};
  function side() {
    const nav = document.querySelector('nav.side'); if (!nav) return;
    const hs = [...document.querySelectorAll('main h2[id], main h3[id]')];
    const inp = document.createElement('input'); inp.placeholder = '목차 찾기'; nav.appendChild(inp);
    const links = hs.map(h => {
      const a = document.createElement('a'); a.href = '#' + h.id;
      a.textContent = h.textContent.replace(/\s+/g, ' ').trim();
      a.style.setProperty('--lv', h.tagName === 'H2' ? 0 : 1); nav.appendChild(a); return a;
    });
    inp.addEventListener('input', () => { const q = inp.value.trim(); links.forEach(a => { a.style.display = !q || a.textContent.includes(q) ? '' : 'none'; }); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '0px 0px -75% 0px' });
    hs.forEach(h => io.observe(h));
  }
  const fmt = t => { const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
  function acct() { try { return localStorage.getItem('hun_acct') || ''; } catch (e) { return ''; } }
  function ts() {
    const a = acct();
    document.querySelectorAll('a.ts[data-v][data-t]').forEach(n => {
      const v = V[n.dataset.v], t = parseInt(n.dataset.t, 10);
      const lab = n.dataset.v.endsWith('m') ? n.dataset.v.slice(0, -1) + '강 합본 ' : n.dataset.v + '강 ';
      n.textContent = lab + fmt(t);
      if (!v) return;
      n.href = 'https://drive.google.com/file/d/' + v + '/view?t=' + t + (a !== '' ? '&authuser=' + encodeURIComponent(a) : '');
      n.target = 'lecvideo'; n.rel = 'noopener'; n.title = lab + fmt(t) + ' 부터 재생 (새 창)';
    });
  }
  function acctBox() {
    const i = document.getElementById('acct'); if (!i) return;
    i.value = acct();
    i.addEventListener('change', () => { try { localStorage.setItem('hun_acct', i.value.trim()); } catch (e) {} ts(); });
  }
  function ox() {
    document.querySelectorAll('.oxset').forEach(set => {
      const items = [...set.querySelectorAll('.ox')];
      const sc = document.createElement('div'); sc.className = 'oxscore'; set.appendChild(sc);
      const upd = () => { const d = items.filter(x => x.classList.contains('done')).length, ok = items.filter(x => x.classList.contains('ok')).length; sc.textContent = d ? `${items.length}문 중 ${d}문 풂 · 맞힘 ${ok}` : `${items.length}문 — O/X 를 눌러 보세요`; };
      items.forEach(x => {
        const ans = (x.dataset.a || '').toUpperCase();
        const b = document.createElement('div'); b.className = 'btn';
        const res = document.createElement('span'); res.className = 'res';
        ['O', 'X'].forEach(k => {
          const bt = document.createElement('button'); bt.type = 'button'; bt.textContent = k;
          bt.addEventListener('click', () => {
            x.classList.remove('ok', 'ng'); x.classList.add('done', k === ans ? 'ok' : 'ng');
            res.textContent = (k === ans ? '맞음' : '틀림') + ' — 정답 ' + ans; upd();
          });
          b.appendChild(bt);
        });
        b.appendChild(res);
        const exp = x.querySelector('.exp'); x.insertBefore(b, exp || null);
      });
      const rs = document.createElement('button'); rs.type = 'button'; rs.textContent = '다시 풀기'; rs.style.marginLeft = '8px';
      rs.addEventListener('click', () => { items.forEach(x => { x.classList.remove('done', 'ok', 'ng'); x.querySelector('.res').textContent = ''; }); upd(); });
      sc.after(rs); upd();
    });
  }
  function blank() {
    const b = document.getElementById('blankbtn'); if (!b) return;
    b.addEventListener('click', () => {
      const on = document.body.classList.toggle('blank'); b.setAttribute('aria-pressed', on);
      document.querySelectorAll('u.k.show').forEach(u => u.classList.remove('show'));
    });
    document.addEventListener('click', e => { const u = e.target.closest && e.target.closest('u.k'); if (u && document.body.classList.contains('blank')) u.classList.toggle('show'); });
  }
  function go() { side(); acctBox(); ts(); ox(); blank(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
