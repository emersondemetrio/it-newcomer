const TEXT = {
  pt: {
    other: 'EN', otherName: 'Read in English',
    title: 'Voltando pra TI',
    lead: '168 dias, um de cada vez. O dia seguinte só chega quando você marca este.',
    allDone: 'Você fez os 168 dias.', welcome: 'Que bom que você voltou. Continua daqui.',
    day: n => `Dia ${n}`, week: n => `Semana ${n}`, month: n => `Mês ${n}`, days: (a, b) => `Dias ${a} a ${b}`,
    open: n => `Abrir o dia ${n}`, nextDay: n => `Ir pro dia ${n}`, nextToday: title => `Ainda hoje: ${title}`,
    count: (a, b) => `${a} de ${b} dias`, rockets: n => `${n} ${n === 1 ? 'desafio' : 'desafios'}`,
    rocket: 'Desafio do dia', rocketDid: 'Fiz o desafio', test: n => `Prova da semana ${n}`,
    testSend: 'Quando terminar, manda o resultado pra quem te passou este site.',
    testApply: 'Ainda sem vaga? Manda 5 candidaturas nesta semana também.', testDid: 'Passei na prova',
    niceWeek: n => `Legal, semana ${n}`, niceMonth: n => `Legal, mês ${n}`,
    didIt: 'Fiz', mark: title => `Fiz: ${title}`,
    support: 'Material de apoio', supportLead: 'Vídeos que ajudam em alguns dias. Assistir é opcional. Eles tocam aqui no site.',
    play: title => `Assistir: ${title}`, minutes: n => `${n} min`, inLang: v => v.lang === 'pt' ? 'em português' : v.ptSubs ? 'em inglês, com legenda em português' : 'em inglês',
    videos: 'Vídeos por dia', channels: 'Canais', channelsLead: 'Pra seguir no YouTube, quando quiser mais.',
    startLesson: 'Começar a aula', forward: 'Continuar', back: 'Tela anterior', home: 'Início', here: 'Você está em', lessons: 'Todas as aulas', first: 'Antes',
    copy: 'Copiar mensagem', copied: 'Copiado', noCopy: 'Seleciona o texto e copia',
    fail: '# Não carregou\n\nConfere sua internet e recarrega a página.'
  },
  en: {
    other: 'PT', otherName: 'Ler em português',
    title: 'Back to IT',
    lead: '168 days, one at a time. The next day only comes when you tick this one.',
    allDone: 'You did all 168 days.', welcome: 'Good to see you back. Continue from here.',
    day: n => `Day ${n}`, week: n => `Week ${n}`, month: n => `Month ${n}`, days: (a, b) => `Days ${a} to ${b}`,
    open: n => `Open day ${n}`, nextDay: n => `Go to day ${n}`, nextToday: title => `Still today: ${title}`,
    count: (a, b) => `${a} of ${b} days`, rockets: n => `${n} ${n === 1 ? 'challenge' : 'challenges'}`,
    rocket: 'Challenge of the day', rocketDid: 'I did the challenge', test: n => `Week ${n} test`,
    testSend: 'When you finish, send the result to the person who gave you this site.',
    testApply: 'No job yet? Send 5 applications this week too.', testDid: 'I passed the test',
    niceWeek: n => `Nice, week ${n}`, niceMonth: n => `Nice, month ${n}`,
    didIt: 'I did it', mark: title => `Done: ${title}`,
    support: 'Extra videos', supportLead: 'Videos that help on some days. They are optional, and they play here on the site.',
    play: title => `Watch: ${title}`, minutes: n => `${n} min`, inLang: v => v.lang === 'pt' ? 'in Portuguese' : 'in English',
    videos: 'Videos by day', channels: 'Channels', channelsLead: 'To follow on YouTube, when you want more.',
    startLesson: 'Start the lesson', forward: 'Continue', back: 'Previous screen', home: 'Home', here: 'You are here', lessons: 'All lessons', first: 'First',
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
const SEEN = 'it-newcomer-seen';
const FIRST_APPLY_WEEK = 11;
const away = Date.now() - (read(SEEN) || Date.now()) > 3 * 864e5;
write(SEEN, Date.now());
const done = new Set(read(DONE) || []);
let missions = [];
let months = [];
let days = [];
let videos = [];
let channels = [];
const dayOf = {}; // mission or lesson id -> its day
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

const step = mod => mod.path.split('/').pop();
const lessonId = key => 'course/' + key;
const lessonHash = (m, n, page = 1) => `${m.id}/${n}/${page}`;
const itemOf = id => id.startsWith('course/')
  ? missions.flatMap(m => m.keys.map((k, i) => ({ id: lessonId(k), title: course[k], hash: lessonHash(m, i + 1) }))).find(x => x.id === id)
  : missions.filter(m => m.id === id).map(m => ({ id, title: m.title, hash: m.id }))[0];
const dayDone = d => d.items.every(x => done.has(x.id));
const dayTitle = (t, d) => d.test ? d.test.title[shown] : d.items.map(x => x.title[shown]).join(' + ');
const inline = text => el('span', { innerHTML: marked.parseInline(text) });
// The first thing not done in a day. A lesson opens on the saved screen.
function dayHash(d) {
  const item = d.items.find(x => !done.has(x.id)) || d.items[0];
  const place = read(PLACE);
  return place && !done.has(item.id) && place.startsWith(item.hash.replace(/1$/, '')) && item.id.startsWith('course/') ? place : item.hash;
}

// Home / month / week / day. Every part but the last is a link.
function crumbs(t, d) {
  const parts = [[t.home, ''], [t.month(d.month), `month/${d.month}`], [t.week(d.week), `week/${d.week}`], [t.day(d.n)]];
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
    el('ul', { className: 'lessons' }, ...m.keys.map((k, i) => el('li', {},
      el('a', { href: '#' + lessonHash(m, i + 1), textContent: `${t.day(dayOf[lessonId(k)].n)}: ${course[k][shown]}` })))));
}

// What the reader hears at the end of a week, and of a month.
function milestone(t, d) {
  const box = el('section', { className: 'nice' },
    el('h2', { textContent: `🚀 ${t.niceWeek(d.week)}` }), el('p', { textContent: d.weekDone[shown] }));
  if (d.monthDone) box.append(el('h2', { textContent: `🚀🚀 ${t.niceMonth(d.month)}` }), el('p', { textContent: d.monthDone[shown] }));
  return box;
}

const channelOf = v => channels.find(c => c.handle === v.channel);
const about = (t, v) => `${channelOf(v).name} · ${t.minutes(v.minutes)} · ${t.inLang(v)}`;
// One video per task: in the page's language if there is one.
const videoOf = id => videos.find(v => v.item === id && v.lang === shown) || videos.find(v => v.item === id);

// The player loads from YouTube only after a click.
function videoBox(t, v) {
  const open = el('button', { type: 'button', className: 'play', ariaLabel: t.play(v.title) },
    el('img', { src: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, alt: '', loading: 'lazy' }), el('span', { textContent: '▶' }));
  open.onclick = () => {
    const subs = shown === 'pt' && v.ptSubs ? '&cc_load_policy=1&cc_lang_pref=pt' : '';
    const player = el('iframe', { className: 'play', title: v.title, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
      allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin',
      src: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1${subs}` });
    open.replaceWith(player);
    player.focus();
  };
  return el('section', { className: 'video' }, el('h2', { textContent: `🎬 ${t.support}` }), open,
    el('p', {}, el('b', { textContent: v.title }), el('br'), about(t, v)));
}

function showSupport(t) {
  const list = days.flatMap(d => d.items.map(x => [d, videoOf(x.id)])).filter(([, v]) => v);
  const mine = [...channels].sort((a, b) => (b.lang === shown) - (a.lang === shown));
  $('main').replaceChildren(
    el('nav', { className: 'crumbs', ariaLabel: t.here }, el('ol', {},
      el('li', {}, el('a', { href: '#', textContent: t.home })), el('li', {}, el('span', { textContent: t.support, ariaCurrent: 'page' })))),
    el('h1', { textContent: t.support }), el('p', { className: 'lead', textContent: t.supportLead }),
    el('h2', { textContent: t.videos }),
    el('ul', { className: 'support' }, ...list.map(([d, v]) => el('li', {},
      el('a', { href: '#' + d.items.find(x => x.id === v.item).hash }, el('b', { textContent: t.day(d.n) }), el('span', {}, v.title, el('small', { textContent: about(t, v) })))))),
    el('h2', { textContent: t.channels }), el('p', { textContent: t.channelsLead }),
    el('ul', { className: 'channels' }, ...mine.map(c => el('li', {},
      el('a', { href: `https://www.youtube.com/@${c.handle}`, target: '_blank', rel: 'noopener', textContent: c.name }),
      el('small', { textContent: `${c.about[shown]} · ${t.inLang(c)}` })))));
}

// The end of a day: the challenge, the checkbox and the way to the next one.
function dayEnd(t, d, id) {
  const main = $('main');
  const nav = $('nav');
  const i = d.items.findIndex(x => x.id === id);
  const video = videoOf(id);
  if (video) main.append(videoBox(t, video));
  if (i === d.items.length - 1 && d.rocket) {
    main.append(el('section', { className: 'rocket' }, el('h2', { textContent: `🚀 ${t.rocket}` }),
      el('p', {}, inline(d.rocket[shown])), tick(d.rocketId, t.rocketDid)));
  }
  const nice = el('div', { ariaLive: 'polite' });
  const show = () => nice.replaceChildren(...(d.test && dayDone(d) ? [milestone(t, d)] : []));
  main.append(tick(id, d.test ? t.testDid : t.didIt, show), nice);
  show();
  const item = d.items[i + 1];
  const after = days[d.n];
  if (item) nav.append(button(t.nextToday(item.title[shown]), () => { location.hash = item.hash; }));
  else if (after) nav.append(button(t.nextDay(after.n), () => { location.hash = dayHash(after); }));
}

function showTest(t, d) {
  $('main').replaceChildren(crumbs(t, d),
    el('p', { className: 'day', textContent: `${t.day(d.n)} · ${t.test(d.week)}` }),
    el('h1', { textContent: d.test.title[shown] }),
    el('section', { className: 'do' }, el('p', {}, inline(d.test[shown])), el('p', { textContent: t.testSend })),
    d.week >= FIRST_APPLY_WEEK ? el('p', { className: 'also', textContent: t.testApply }) : '');
  dayEnd(t, d, d.items[0].id);
}

function dayRow(t, d) {
  const box = el('input', { type: 'checkbox', checked: dayDone(d) });
  box.dataset.day = d.n;
  box.setAttribute('aria-label', t.mark(`${t.day(d.n)}, ${dayTitle(t, d)}`));
  box.onchange = () => {
    d.items.forEach(x => mark(x.id, box.checked));
    const open = [...document.querySelectorAll('.week[open]')].map(x => x.id);
    const y = scrollY;
    showMap(t, open);
    scrollTo(0, y);
    document.querySelector(`[data-day="${d.n}"]`).focus({ preventScroll: true });
  };
  return el('li', { className: d.test ? 'test' : '' }, el('label', { className: 'tick' }, box),
    el('a', { href: '#' + d.items[0].hash }, el('b', { textContent: t.day(d.n) }),
      el('span', { textContent: d.test ? `${t.test(d.week)}: ${dayTitle(t, d)}` : dayTitle(t, d) }),
      d.rocketId && done.has(d.rocketId) ? el('i', { textContent: '🚀', title: t.rocketDid }) : ''));
}

function showMap(t, open) {
  const today = days.find(d => !dayDone(d));
  const count = days.filter(dayDone).length;
  const rockets = days.filter(d => d.rocketId && done.has(d.rocketId)).length;
  open = open || [`week-${today ? today.week : 1}`];
  const before = today && today.n > 1 && days[today.n - 2];
  $('main').replaceChildren(
    el('h1', { textContent: t.title }),
    el('p', { className: 'lead', textContent: !today ? t.allDone : away && count ? t.welcome : t.lead }),
    !today ? milestone(t, days.at(-1)) : before && before.test ? milestone(t, before) : '',
    today ? el('section', { className: 'do today' },
      el('p', { className: 'when', textContent: `${t.month(today.month)} · ${t.week(today.week)}` }),
      el('p', { className: 'big', textContent: t.day(today.n) }),
      el('h2', { textContent: dayTitle(t, today) }),
      today.rocket ? el('p', {}, '🚀 ', inline(today.rocket[shown])) : '',
      button(t.open(today.n), () => { location.hash = dayHash(today); }, 'go')) : '',
    el('progress', { max: days.length, value: count, ariaLabel: t.count(count, days.length) }),
    el('p', { className: 'count', textContent: `${t.count(count, days.length)} · 🚀 ${t.rockets(rockets)}` }),
    el('p', { className: 'count' }, '🎬 ', el('a', { href: '#videos', textContent: t.support })),
    ...months.map((m, i) => el('section', { className: 'month', id: `month-${i + 1}` },
      el('h2', { textContent: `${t.month(i + 1)}: ${m.title[shown]}` }), el('p', { textContent: m.goal[shown] }),
      ...m.weeks.map((w, j) => {
        const n = i * m.weeks.length + j + 1;
        const mine = days.filter(d => d.week === n);
        const full = mine.every(dayDone);
        return el('details', { className: 'week' + (full ? ' full' : ''), id: `week-${n}`, open: open.includes(`week-${n}`) },
          el('summary', {}, el('b', { textContent: (full ? '🚀 ' : '') + t.week(n) }), el('span', { textContent: t.days(mine[0].n, mine.at(-1).n) })),
          el('ul', {}, ...mine.map(d => dayRow(t, d))));
      }))));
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
  const day = dayOf[lessonId(key)];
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
  main.prepend(crumbs(t, day),
    el('progress', { max: parts.length, value: page, ariaLabel: `${page} / ${parts.length}` }),
    page === 1 ? el('p', { className: 'day', textContent: t.day(day.n) }) : '');
  if (text !== null) {
    write(PLACE, lessonHash(m, n, page));
    if (page === parts.length) dayEnd(t, day, lessonId(key));
    else $('nav').append(button(page === 1 ? t.startLesson : t.forward, () => { location.hash = lessonHash(m, n, page + 1); }));
    if (page > 1) $('nav').append(button(t.back, () => { location.hash = lessonHash(m, n, page - 1); }, 'quiet'));
  }
}

let turn = 0;
async function render() {
  const mine = ++turn;
  const [folder, file, n, page] = location.hash.slice(1).split('/');
  const m = missions.find(m => m.id === `${folder}/${file}`);
  const day = folder === 'day' && days[file - 1];
  if (day && !day.test) return location.replace('#' + dayHash(day)); // #day/12 works as a link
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
  $('brand').textContent = document.title = t.title;
  $('lang').textContent = t.other;
  $('lang').setAttribute('aria-label', t.otherName);
  $('nav').replaceChildren();
  if (day) showTest(t, day);
  else if (folder === 'videos') showSupport(t);
  else if (!m) showMap(t, folder === 'week' ? [`week-${file}`] : null);
  else if (inLesson) { await showLesson(m, +n, +page || 1, t, lang, mine); if (mine !== turn) return; }
  else {
    showMarkdown(text ?? t.fail, t);
    $('main').prepend(crumbs(t, dayOf[m.id]), el('p', { className: 'day', textContent: t.day(dayOf[m.id].n) }));
    if (m.keys.length) $('main').append(lessonList(t, m));
    if (text !== null) dayEnd(t, dayOf[m.id], m.id);
  }
  scrollTo(0, 0);
  if (folder === 'month' || folder === 'week') document.getElementById(`${folder}-${file}`)?.scrollIntoView();
  $('main').focus({ preventScroll: true });
}

$('lang').onclick = () => { chosen = shown === 'pt' ? 'en' : 'pt'; write(LANG, chosen); render(); };

Promise.all(['curriculum.json', 'course/index.json', 'plan.json', 'videos.json'].map(f => fetch(f, { cache: 'no-cache' }).then(r => r.json()))).then(([c, index, plan, extra]) => {
  ({ videos, channels } = extra);
  course = index;
  missions = c.modules.flatMap(mod => mod.lessons.map(l => ({
    ...l, mod,
    keys: Object.keys(index).filter(k => (l.course || []).includes(k.slice(0, 2))).sort(),
    id: `${step(mod)}/${l.file}`
  })));
  months = plan.months;
  let week = 0;
  months.forEach((mo, i) => mo.weeks.forEach((w, j) => {
    week += 1;
    const add = d => days.push({ n: days.length + 1, week, month: i + 1, ...d });
    w.days.forEach(d => add({ items: d.do.map(itemOf), rocket: d.rocket, rocketId: 'rocket/' + d.do[0] }));
    add({ items: [{ id: `test/${week}`, title: w.test.title, hash: `day/${days.length + 1}` }], test: w.test,
      weekDone: w.done, monthDone: j === mo.weeks.length - 1 ? mo.done : null });
  }));
  days.forEach(d => d.items.forEach(x => { dayOf[x.id] = d; }));
  addEventListener('hashchange', render);
  return render();
}).catch(() => showMarkdown(TEXT.pt.fail, TEXT.pt));
