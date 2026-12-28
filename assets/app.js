const TEXT = {
  pt: {
    other: 'EN', otherName: 'Read in English',
    title: 'De volta pra TI, uma missão por vez',
    lead: 'Quatro etapas: relembrar a base, conseguir o primeiro emprego, virar dev e, com experiência, trabalhar pra fora.',
    start: 'Começar', resume: 'Continuar', allDone: 'Você fez todas as missões. Agora é continuar aplicando e construindo.',
    ok: 'feito', done: 'Terminei, próxima', last: 'Terminei', next: 'Próxima missão', undo: 'Marcar como não feita', map: 'Voltar pro mapa',
    startLessons: 'Começar as aulas', resumeLessons: 'Continuar as aulas', skip: 'Já sei, pular esta missão', forward: 'Continuar', lessonDone: 'Terminei esta aula', back: 'Tela anterior', leave: 'Sair, meu lugar fica salvo',
    lesson: (n, all, title) => `Aula ${n} de ${all}: ${title}`,
    copy: 'Copiar mensagem', copied: 'Copiado', noCopy: 'Seleciona o texto e copia',
    fail: '# Não carregou\n\nConfere sua internet e recarrega a página.'
  },
  en: {
    other: 'PT', otherName: 'Ler em português',
    title: 'Back into IT, one mission at a time',
    lead: 'Four steps: get the basics back, get your first job, become a dev and, with experience, work for other countries.',
    start: 'Start', resume: 'Continue', allDone: 'You did every mission. Now keep applying and building.',
    ok: 'done', done: 'Finished, next one', last: 'Finished', next: 'Next mission', undo: 'Mark as not done', map: 'Back to the map',
    startLessons: 'Start the lessons', resumeLessons: 'Continue the lessons', skip: 'I know this, skip it', forward: 'Continue', lessonDone: 'I finished this lesson', back: 'Previous screen', leave: 'Leave, my place is saved',
    lesson: (n, all, title) => `Lesson ${n} of ${all}: ${title}`,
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
const PLACE = 'it-newcomer-place';
const done = new Set(read(DONE) || []);
let modules = [];
let missions = [];
let course = {};
let chosen = read(LANG); // null until the reader picks a language
let shown = 'pt';

const mark = (id, yes) => { yes ? done.add(id) : done.delete(id); write(DONE, [...done]); };
const button = (label, onclick, className = '') => el('button', { type: 'button', textContent: label, onclick, className });

const lessonId = key => 'course/' + key;
const lessonHash = (m, n, page = 1) => `${m.id}/${n}/${page}`;
// Where the lessons of a mission go on: the saved screen, or the first lesson not done.
function resumeAt(m) {
  const place = read(PLACE);
  if (place && place.startsWith(m.id + '/') && !done.has(lessonId(m.keys[place.split('/')[2] - 1]))) return place;
  const n = m.keys.findIndex(k => !done.has(lessonId(k)));
  return n < 0 ? null : lessonHash(m, n + 1);
}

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
    next ? button(`${done.size ? t.resume : t.start}: ${next.title[shown]}`, () => { location.hash = (next.keys.some(k => done.has(lessonId(k))) || (read(PLACE) || '').startsWith(next.id + '/')) && resumeAt(next) || next.id; }, 'go') : '',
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

// Cut a lesson into short screens, only at headings, and never inside code or a hidden answer.
function screens(markdown, words = 170) {
  const blocks = [[]];
  let fence = null;
  let depth = 0;
  for (const line of markdown.split('\n')) {
    const mark = line.match(/^\s*(`{3,}|~{3,})/);
    if (mark) fence = fence === null ? mark[1] : mark[1].startsWith(fence) ? null : fence;
    else if (fence === null) {
      if (!depth && /^#{2,3} /.test(line)) blocks.push([]);
      depth += (line.match(/<details/g) || []).length - (line.match(/<\/details>/g) || []).length;
    }
    blocks.at(-1).push(line);
  }
  const size = s => s.split(/\s+/).length;
  const out = [];
  let open = false; // the last screen ends in a heading with nothing under it
  for (const b of blocks.map(b => b.join('\n'))) {
    if (out.length && (open || size(out.at(-1)) + size(b) <= words)) out[out.length - 1] += '\n' + b;
    else out.push(b);
    open = /^#{1,3} [^\n]*$/.test(b.trim());
  }
  return out;
}

async function showLesson(m, n, page, t, lang, mine) {
  const key = m.keys[n - 1];
  let text = null;
  try {
    const r = await fetch(`course/${lang}/${key}.md`);
    if (r.ok) text = await r.text();
  } catch {}
  if (mine !== turn) return;
  const main = $('main');
  const parts = text === null ? [t.fail] : screens(text);
  page = Math.min(Math.max(page, 1), parts.length);
  main.innerHTML = marked.parse(parts[page - 1]);
  main.querySelectorAll('input[type=checkbox]').forEach(c => { c.disabled = false; });
  main.querySelectorAll('table').forEach(x => { const w = el('div', { className: 'wide' }); x.before(w); w.append(x); });
  main.querySelectorAll('a').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  main.prepend(el('p', { className: 'where', textContent: t.lesson(n, m.keys.length, course[key][lang]) }),
    el('progress', { max: parts.length, value: page, ariaLabel: `${page} / ${parts.length}` }));
  if (text !== null) {
    write(PLACE, lessonHash(m, n, page));
    const last = page === parts.length;
    $('nav').append(button(last ? t.lessonDone : t.forward, () => {
      if (!last) { location.hash = lessonHash(m, n, page + 1); return; }
      mark(lessonId(key), true);
      location.hash = n < m.keys.length ? lessonHash(m, n + 1) : m.id;
    }));
    if (page > 1) $('nav').append(button(t.back, () => { location.hash = lessonHash(m, n, page - 1); }, 'quiet'));
  }
  $('nav').append(button(t.leave, () => { location.hash = ''; }, 'quiet'));
}

let turn = 0;
async function render() {
  const mine = ++turn;
  const [folder, file, n, page] = location.hash.slice(1).split('/');
  const i = missions.findIndex(m => m.id === `${folder}/${file}`);
  const m = missions[i];
  const only = m && m.mod.only;
  // The map and chapter zero open in Portuguese, the missions in English.
  const lang = only || chosen || (m ? 'en' : 'pt');
  const t = TEXT[lang];
  const inLesson = m && n >= 1 && n <= m.keys.length;
  let text = null;
  if (m && !inLesson) {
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
  else if (inLesson) { await showLesson(m, +n, +page || 1, t, lang, mine); if (mine !== turn) return; }
  else {
    showMarkdown(text ?? t.fail, t);
    $('main').prepend(el('p', { className: 'where', textContent: m.mod.title[lang] }));
    const after = missions[i + 1];
    const go = () => { location.hash = after ? after.id : ''; };
    if (text !== null) {
      if (done.has(m.id)) {
        if (after) $('nav').append(button(t.next, go));
        $('nav').append(button(t.undo, () => { mark(m.id, false); render(); }, 'quiet'));
      } else if (m.keys.length && resumeAt(m)) {
        const at = resumeAt(m);
        $('nav').append(button(at === lessonHash(m, 1) ? t.startLessons : t.resumeLessons, () => { location.hash = at; }));
        $('nav').append(button(t.skip, () => { mark(m.id, true); go(); }, 'quiet'));
      } else $('nav').append(button(after ? t.done : t.last, () => { mark(m.id, true); go(); }));
    }
    $('nav').append(button(t.map, () => { location.hash = ''; }, 'quiet'));
  }
  scrollTo(0, 0);
  $('main').focus({ preventScroll: true });
}

$('lang').onclick = () => { chosen = shown === 'pt' ? 'en' : 'pt'; write(LANG, chosen); render(); };

Promise.all(['curriculum.json', 'course/index.json'].map(f => fetch(f).then(r => r.json()))).then(([c, index]) => {
  course = index;
  modules = c.modules;
  missions = modules.flatMap(mod => mod.lessons.map(l => ({
    ...l, mod,
    keys: Object.keys(index).filter(k => (l.course || []).includes(k.slice(0, 2))).sort(),
    id: `${mod.path.split('/').pop()}/${l.file}`
  })));
  addEventListener('hashchange', render);
  return render();
}).catch(() => showMarkdown(TEXT.pt.fail, TEXT.pt));
