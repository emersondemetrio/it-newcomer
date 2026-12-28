const TEXT = {
  pt: {
    other: 'EN', otherName: 'Read in English',
    title: 'De volta pra TI, uma missão por vez',
    lead: 'Quatro etapas: relembrar a base, conseguir o primeiro emprego, virar dev e, com experiência, trabalhar pra fora.',
    start: 'Começar', resume: 'Continuar', allDone: 'Você fez todas as missões. Agora é continuar aplicando e construindo.',
    ok: 'feito', done: 'Terminei, próxima', last: 'Terminei', next: 'Próxima missão', undo: 'Marcar como não feita', map: 'Voltar pro mapa',
    copy: 'Copiar mensagem', copied: 'Copiado', noCopy: 'Seleciona o texto e copia',
    fail: '# Não carregou\n\nConfere sua internet e recarrega a página.'
  },
  en: {
    other: 'PT', otherName: 'Ler em português',
    title: 'Back into IT, one mission at a time',
    lead: 'Four steps: get the basics back, get your first job, become a dev and, with experience, work for other countries.',
    start: 'Start', resume: 'Continue', allDone: 'You did every mission. Now keep applying and building.',
    ok: 'done', done: 'Finished, next one', last: 'Finished', next: 'Next mission', undo: 'Mark as not done', map: 'Back to the map',
    copy: 'Copy message', copied: 'Copied', noCopy: 'Select the text and copy it',
    fail: '# This did not load\n\nCheck your connection and reload the page.'
  }
};
const $ = id => document.getElementById(id);
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

const DONE = 'it-newcomer-missions';
const LANG = 'it-newcomer-lang';
const done = new Set(read(DONE) || []);
let modules = [];
let missions = [];
let chosen = read(LANG); // null until the reader picks a language
let shown = 'pt';

const mark = (id, yes) => { yes ? done.add(id) : done.delete(id); write(DONE, [...done]); };
const button = (label, onclick, className = '') => el('button', { type: 'button', textContent: label, onclick, className });

function showMap(t) {
  const next = missions.find(m => !done.has(m.id));
  const list = el('ol', { className: 'path' });
  modules.forEach((mod, n) => {
    const mine = missions.filter(m => m.mod === mod);
    const li = el('li', { className: mine.every(m => done.has(m.id)) ? 'full' : '' },
      el('h2', { textContent: mod.title[shown] }),
      el('p', { textContent: mod.goal[shown] }),
      el('ul', {}, ...mine.map(m => el('li', {}, el('a', { href: '#' + m.id },
        el('span', { textContent: m.title[shown] }),
        done.has(m.id) ? el('span', { className: 'ok', textContent: '✓ ' + t.ok }) : '')))));
    li.dataset.n = n;
    list.append(li);
  });
  $('main').replaceChildren(
    el('h1', { textContent: t.title }),
    el('p', { className: 'lead', textContent: next ? t.lead : t.allDone }),
    next ? button(`${done.size ? t.resume : t.start}: ${next.title[shown]}`, () => { location.hash = next.id; }, 'go') : '',
    list);
}

// Each h2 opens a section: the first is the task, and one with a code block gets a copy button.
function showMarkdown(markdown, t) {
  const main = $('main');
  main.innerHTML = marked.parse(markdown);
  main.querySelectorAll('h2').forEach((h, i) => {
    const s = el('section', { className: i === 0 ? 'do' : '' });
    h.before(s);
    let n = h;
    while (n && (n === h || n.nodeName !== 'H2')) { const after = n.nextSibling; s.append(n); n = after; }
    const pre = s.querySelector('pre');
    if (pre) {
      s.classList.add('prompt');
      const b = button(t.copy, async () => {
        try { await navigator.clipboard.writeText(pre.textContent.trim()); b.textContent = t.copied; }
        catch { b.textContent = t.noCopy; }
        setTimeout(() => { b.textContent = t.copy; }, 2000);
      });
      pre.after(b);
    }
  });
  main.querySelectorAll('a').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
}

let turn = 0;
async function render() {
  const mine = ++turn;
  const i = missions.findIndex(m => m.id === location.hash.slice(1));
  const m = missions[i];
  const only = m && m.mod.only;
  // The map and chapter zero open in Portuguese, the missions in English.
  const lang = only || chosen || (m ? 'en' : 'pt');
  const t = TEXT[lang];
  let text = null;
  if (m) {
    try {
      const r = await fetch(`${m.mod.path}/${m.file}${lang === 'pt' && !only ? '.pt' : ''}.md`);
      if (r.ok) text = await r.text();
    } catch {}
  }
  if (mine !== turn) return;
  shown = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $('lang').textContent = t.other;
  $('lang').setAttribute('aria-label', t.otherName);
  $('lang').hidden = !!only;
  $('nav').replaceChildren();
  if (!m) showMap(t);
  else {
    showMarkdown(text ?? t.fail, t);
    $('main').prepend(el('p', { className: 'where', textContent: m.mod.title[lang] }));
    const after = missions[i + 1];
    const go = () => { location.hash = after ? after.id : ''; };
    if (text !== null) {
      if (done.has(m.id)) {
        if (after) $('nav').append(button(t.next, go));
        $('nav').append(button(t.undo, () => { mark(m.id, false); render(); }, 'quiet'));
      } else $('nav').append(button(after ? t.done : t.last, () => { mark(m.id, true); go(); }));
    }
    $('nav').append(button(t.map, () => { location.hash = ''; }, 'quiet'));
  }
  scrollTo(0, 0);
  $('main').focus({ preventScroll: true });
}

$('lang').onclick = () => { chosen = shown === 'pt' ? 'en' : 'pt'; write(LANG, chosen); render(); };

fetch('curriculum.json').then(r => r.json()).then(c => {
  modules = c.modules;
  missions = modules.flatMap(mod => mod.lessons.map(l => ({ ...l, mod, id: `${mod.path.split('/').pop()}/${l.file}` })));
  addEventListener('hashchange', render);
  return render();
}).catch(() => showMarkdown(TEXT.pt.fail, TEXT.pt));
