const KEY = 'it-newcomer-done';
const TEXT = {
  'pt-BR': {
    count: (n, t) => `${n} de ${t}`, done: 'Fiz, próxima lição', last: 'Fiz, terminei', next: 'Próxima lição', back: 'Voltar uma lição',
    end: '# Capítulo zero, feito.\n\nVocê tem um motivo, um horário e já encarou uma mensagem de erro em inglês. É um começo de verdade.\n\nO próximo capítulo explica o que é IA, afinal. **Ele ainda está sendo escrito.**\n\n## Faz agora\n\nManda pra quem te passou este link: "terminei o zero". E conta qual parte foi confusa.',
    fail: '# Não carregou\n\nConfere sua internet e recarrega a página.'
  },
  en: {
    count: (n, t) => `${n} of ${t}`, done: 'Done, next lesson', last: 'Done, I finished', next: 'Next lesson', back: 'Previous lesson',
    end: '# You finished.\n\nThe next chapter is still being written.',
    fail: '# This did not load\n\nCheck your connection and reload the page.'
  }
};
const $ = id => document.getElementById(id);
let lessons = [];
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch {}

const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {} };
const firstOpen = () => { const i = lessons.findIndex(l => !done.has(l.id)); return i < 0 ? lessons.length : i; };

// Everything from an h2 to the next one becomes a section; the first is the task.
function show(markdown) {
  const main = $('lesson');
  main.innerHTML = marked.parse(markdown);
  main.querySelectorAll('h2').forEach((h, i) => {
    const s = document.createElement('section');
    if (i === 0) s.className = 'do';
    h.before(s);
    let n = h;
    while (n && (n === h || n.nodeName !== 'H2')) { const after = n.nextSibling; s.append(n); n = after; }
  });
}

function button(label, onClick, quiet) {
  const b = document.createElement('button');
  b.textContent = label;
  if (quiet) b.className = 'quiet';
  b.onclick = onClick;
  $('nav').append(b);
}

const go = i => { location.hash = i >= lessons.length ? 'end' : lessons[i].id; };

let turn = 0;
async function render() {
  const mine = ++turn;
  const open = firstOpen();
  const hash = location.hash.slice(1);
  let i = hash === 'end' ? lessons.length : lessons.findIndex(l => l.id === hash);
  if (i < 0 || i > open) i = open; // later lessons stay closed
  const lesson = lessons[i];
  const mod = (lesson || lessons.at(-1)).module;
  const t = TEXT[mod.lang];
  const siblings = lessons.filter(l => l.module === mod);
  let text = t.end;
  if (lesson) {
    try {
      const r = await fetch(`${mod.path}/${lesson.file}.md`);
      if (!r.ok) throw new Error(r.status);
      text = await r.text();
    } catch { text = null; }
  }
  if (mine !== turn) return;
  document.documentElement.lang = mod.lang;
  $('nav').replaceChildren();
  show(text ?? t.fail);
  $('count').textContent = lesson ? t.count(siblings.indexOf(lesson) + 1, siblings.length) : '';
  $('steps').replaceChildren(...siblings.map(l => {
    const s = document.createElement('i');
    if (done.has(l.id)) s.className = 'on';
    return s;
  }));
  if (lesson && text !== null) {
    const label = done.has(lesson.id) ? t.next : i === lessons.length - 1 ? t.last : t.done;
    button(label, () => { done.add(lesson.id); save(); go(i + 1); });
  }
  if (i > 0) button(t.back, () => go(i - 1), true);
  scrollTo(0, 0);
  $('lesson').focus({ preventScroll: true });
}

fetch('curriculum.json').then(r => r.json()).then(c => {
  lessons = c.modules.flatMap(m => m.lessons.map((file, i) => ({ id: `${m.id}-${i + 1}`, file, module: m })));
  addEventListener('hashchange', render);
  render();
}).catch(() => show(TEXT['pt-BR'].fail));
