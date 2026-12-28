const TEXT = {
  pt: {
    other: 'EN', otherName: 'Read in English',
    title: 'De volta pra TI, uma missão por vez',
    lead: 'Relembra a base, consegue o primeiro emprego, vira dev e trabalha pra fora.',
    start: 'Começar', resume: 'Continuar', allDone: 'Você fez todas as missões.',
    next: 'Próxima missão', didIt: 'Fiz esta missão', didLesson: 'Fiz esta aula', mark: title => `Fiz: ${title}`,
    startLessons: 'Começar as aulas', resumeLessons: 'Continuar as aulas', forward: 'Continuar', nextLesson: 'Próxima aula', toMission: 'Voltar pra missão', back: 'Tela anterior', home: 'Início', here: 'Você está em', lessons: 'Todas as aulas', jobs: 'Vagas', explore: 'Explorar', exploreLead: 'Trilhas extras. Entra quando quiser.', first: 'Antes',
    lesson: (n, all) => `Aula ${n} de ${all}`,
    copy: 'Copiar mensagem', copied: 'Copiado', noCopy: 'Seleciona o texto e copia',
    fail: '# Não carregou\n\nConfere sua internet e recarrega a página.'
  },
  en: {
    other: 'PT', otherName: 'Ler em português',
    title: 'Back into IT, one mission at a time',
    lead: 'Get the basics back, get your first job, become a dev and work abroad.',
    start: 'Start', resume: 'Continue', allDone: 'You did every mission.',
    next: 'Next mission', didIt: 'I did this mission', didLesson: 'I did this lesson', mark: title => `Done: ${title}`,
    startLessons: 'Start the lessons', resumeLessons: 'Continue the lessons', forward: 'Continue', nextLesson: 'Next lesson', toMission: 'Back to the mission', back: 'Previous screen', home: 'Home', here: 'You are here', lessons: 'All lessons', jobs: 'Jobs', explore: 'Explore', exploreLead: 'Extra tracks. Open them when you want.', first: 'First',
    lesson: (n, all) => `Lesson ${n} of ${all}`,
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

// Only the reader marks something as done. Buttons just move around.
function tick(id, text, onChange, hiddenLabel) {
  const box = el('input', { type: 'checkbox', checked: done.has(id) });
  box.dataset.id = id;
  if (hiddenLabel) box.setAttribute('aria-label', hiddenLabel);
  box.onchange = () => { mark(id, box.checked); if (onChange) onChange(); };
  return el('label', { className: text ? 'tick wide-tick' : 'tick' }, box, text || '');
}

const lessonId = key => 'course/' + key;
const lessonHash = (m, n, page = 1) => `${m.id}/${n}/${page}`;
// Where the lessons of a mission go on: the saved screen, or the first lesson not done.
function resumeAt(m) {
  const place = read(PLACE);
  if (place && place.startsWith(m.id + '/') && !done.has(lessonId(m.keys[place.split('/')[2] - 1]))) return place;
  const n = m.keys.findIndex(k => !done.has(lessonId(k)));
  return n < 0 ? null : lessonHash(m, n + 1);
}

const step = mod => mod.path.split('/').pop();

// Home / step / mission / lesson. Every part but the last is a link.
function crumbs(t, m, lesson) {
  const parts = [[t.home, ''], [m.mod.title[shown], step(m.mod)], [m.title[shown], m.id]];
  if (lesson) parts.push([lesson]);
  const list = el('ol', {}, ...parts.map(([text, to], i) => {
    const last = i === parts.length - 1;
    const x = last ? el('span', { textContent: text }) : el('a', { href: '#' + to, textContent: text });
    if (last) x.setAttribute('aria-current', 'page');
    return el('li', {}, x);
  }));
  return el('nav', { className: 'crumbs', ariaLabel: t.here }, list);
}

function lessonList(t, m) {
  return el('details', {}, el('summary', { textContent: `${t.lessons} (${m.keys.length})` }),
    el('ol', { className: 'lessons' }, ...m.keys.map((k, i) => el('li', {},
      tick(lessonId(k), '', null, t.mark(course[k][shown])),
      el('a', { href: '#' + lessonHash(m, i + 1), textContent: `${i + 1}. ${course[k][shown]}` })))));
}

function showMap(t) {
  // The big button follows the main path. The extra tracks come only after it.
  const next = missions.find(m => !m.mod.extra && !done.has(m.id)) || missions.find(m => !done.has(m.id));
  const list = el('ol', { className: 'path' });
  const extra = el('ol', { className: 'path' });
  modules.forEach((mod, n) => {
    const mine = missions.filter(m => m.mod === mod);
    const li = el('li', { className: mine.every(m => done.has(m.id)) ? 'full' : '' },
      el('h2', { textContent: mod.title[shown] }),
      el('p', { textContent: mod.goal[shown] }),
      mod.jobs ? el('p', {}, el('b', { textContent: t.jobs + ': ' }), mod.jobs[shown]) : '',
      el('ul', {}, ...mine.map(m => el('li', {},
        tick(m.id, '', () => {
          showMap(t); // the step number and the big button follow the marks
          document.querySelector(`[data-id="${m.id}"]`).focus({ preventScroll: true });
        }, t.mark(m.title[shown])),
        el('a', { href: '#' + m.id, textContent: m.title[shown] })))));
    li.dataset.n = mod.extra ? '+' : n;
    li.id = 'step-' + step(mod);
    (mod.extra ? extra : list).append(li);
  });
  $('main').replaceChildren(
    el('h1', { textContent: t.title }),
    el('p', { className: 'lead', textContent: next ? t.lead : t.allDone }),
    next ? button(`${done.size ? t.resume : t.start}: ${next.title[shown]}`, () => { location.hash = (next.keys.some(k => done.has(lessonId(k))) || (read(PLACE) || '').startsWith(next.id + '/')) && resumeAt(next) || next.id; }, 'go') : '',
    list,
    el('h1', { className: 'explore', textContent: t.explore }),
    el('p', { className: 'lead', textContent: t.exploreLead }),
    extra);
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
  main.querySelector('h1 + blockquote')?.classList.add('goal');
  // "First: mission A · mission B" becomes links to those missions.
  const first = [...main.querySelectorAll(':scope > p')].find(p => p.firstChild?.textContent === t.first + ':');
  if (first) {
    const names = first.textContent.slice(t.first.length + 1).split(' · ').map(s => s.trim());
    first.replaceChildren(el('strong', { textContent: t.first + ': ' }), ...names.flatMap((name, i) => {
      const m = missions.find(x => x.title[shown] === name);
      return [i ? ' · ' : '', m ? el('a', { href: '#' + m.id, textContent: name }) : name];
    }));
  }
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
    const r = await fetch(`course/${lang}/${key}.md`, { cache: 'no-cache' });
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
  main.prepend(crumbs(t, m, t.lesson(n, m.keys.length)),
    el('progress', { max: parts.length, value: page, ariaLabel: `${page} / ${parts.length}` }));
  if (text !== null) {
    write(PLACE, lessonHash(m, n, page));
    const last = page === parts.length;
    if (last) main.append(tick(lessonId(key), t.didLesson));
    const label = !last ? t.forward : n < m.keys.length ? t.nextLesson : t.toMission;
    $('nav').append(button(label, () => {
      location.hash = !last ? lessonHash(m, n, page + 1) : n < m.keys.length ? lessonHash(m, n + 1) : m.id;
    }));
    if (page > 1) $('nav').append(button(t.back, () => { location.hash = lessonHash(m, n, page - 1); }, 'quiet'));
  }
}

let turn = 0;
async function render() {
  const mine = ++turn;
  const [folder, file, n, page] = location.hash.slice(1).split('/');
  const i = missions.findIndex(m => m.id === `${folder}/${file}`);
  const m = missions[i];
  const lang = chosen || 'en';
  const t = TEXT[lang];
  const inLesson = m && n >= 1 && n <= m.keys.length;
  let text = null;
  if (m && !inLesson) {
    try {
      const r = await fetch(`${m.mod.path}/${m.file}${lang === 'pt' ? '.pt' : ''}.md`, { cache: 'no-cache' });
      if (r.ok) text = await r.text();
    } catch {}
  }
  if (mine !== turn) return;
  shown = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $('lang').textContent = t.other;
  $('lang').setAttribute('aria-label', t.otherName);
  $('nav').replaceChildren();
  if (!m) showMap(t);
  else if (inLesson) { await showLesson(m, +n, +page || 1, t, lang, mine); if (mine !== turn) return; }
  else {
    showMarkdown(text ?? t.fail, t);
    $('main').prepend(crumbs(t, m));
    if (m.keys.length) $('main').append(lessonList(t, m));
    if (text !== null) {
      $('main').append(tick(m.id, t.didIt));
      const at = m.keys.length ? resumeAt(m) : null;
      const after = missions[i + 1];
      if (at) $('nav').append(button(at === lessonHash(m, 1) ? t.startLessons : t.resumeLessons, () => { location.hash = at; }));
      if (after) $('nav').append(button(t.next, () => { location.hash = after.id; }, at ? 'quiet' : ''));
    }
  }
  scrollTo(0, 0);
  if (!m && folder) document.getElementById('step-' + folder)?.scrollIntoView();
  $('main').focus({ preventScroll: true });
}

$('lang').onclick = () => { chosen = shown === 'pt' ? 'en' : 'pt'; write(LANG, chosen); render(); };

Promise.all(['curriculum.json', 'course/index.json'].map(f => fetch(f, { cache: 'no-cache' }).then(r => r.json()))).then(([c, index]) => {
  course = index;
  modules = c.modules;
  missions = modules.flatMap(mod => mod.lessons.map(l => ({
    ...l, mod,
    keys: Object.keys(index).filter(k => (l.course || []).includes(k.slice(0, 2))).sort(),
    id: `${step(mod)}/${l.file}`
  })));
  addEventListener('hashchange', render);
  return render();
}).catch(() => showMarkdown(TEXT.pt.fail, TEXT.pt));
