// Desenha o estado na tela e transforma cliques em chamadas às regras (engine.js).

const SAVE_KEY = 'enchanted-library-v2';
const $stage = document.getElementById('stage');
const $dialog = document.getElementById('dialog');

let s = null;              // partida atual
let view = 'title';        // 'title' | 'name' | 'counter' | 'shelves' | 'cat' | 'end'
let rolling = false;       // o carrinho acabou de chegar? (a gaveta só desliza uma vez)
let selected = null;       // livro escolhido na tela das estantes
let tips = false;          // painel de dicas: false, 'drop' (abrindo) ou 'still'
let shownTurn = '';        // evita repetir a animação de entrada do visitante
let shownDay = 0;          // evita repetir a transição de dia
let toastTimer, napTimer;

function load() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)); } catch { return null; }
}
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); }
  catch { toast('Não foi possível salvar. O progresso se perde ao fechar a página.'); }
}

function toast(text) {
  const el = document.getElementById('toast');
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 3800);
}

const button = (act, label, { arg = '', cls = 'btn', disabled = false } = {}) =>
  `<button class="${cls}" data-act="${act}" data-arg="${arg}" ${disabled ? 'disabled' : ''}>${label}</button>`;

const repWord = r => r >= 80 ? 'Venerada' : r >= 65 ? 'Estimada' : r >= 45 ? 'Respeitada' : r >= 25 ? 'Questionada' : 'Malvista';

const hud = () => `<header class="hud">
  <strong>Dia ${s.day} de ${LAST_DAY}</strong>
  <span>Biblioteca <em>${repWord(s.rep)}</em></span>
  <span class="meter" role="meter" aria-label="Reputação" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.rep}"><i style="width:${s.rep}%"></i></span>
  <span class="right">${button('tips', tips ? 'Fechar dicas' : 'Dicas', { cls: 'link' }).replace('<button', `<button aria-expanded="${!!tips}"`)}${button('title', 'Menu', { cls: 'link' })}</span>
</header>
${tips ? `<aside class="tips ${tips}"><ul>${tipsFor().map(x => `<li>${x}</li>`).join('')}</ul></aside>` : ''}`;

// Setas nas laterais: é como virar a cabeça.
const arrow = (side, to, label, badge = '') =>
  button('go', `<i>${side === 'left' ? '‹' : '›'}</i>${badge}`, { arg: to, cls: `arrow ${side}` }).replace('<button', `<button aria-label="${label}" title="${label}"`);

const badge = n => n ? `<b class="badge">${n}</b>` : '';

function tipsFor() {
  const cart = booksIn(s, 'cart').length;
  const wrong = misplaced(s).length;
  const list = [];
  if (view === 'cat') return ['Passe a mão no gato quando quiser. Uma vez por dia, alguém repara e comenta na vila.'];
  if (view === 'shelves') {
    list.push('Clique num livro para ler do que ele trata.', `Para guardar, clique na placa da estante. Cada uma aceita ${SHELF_LIMIT} livros.`);
    if (wantsBook(s)) list.push('Só dá para emprestar um livro que esteja na estante certa.');
  } else if (wantsBook(s)) list.push('Escolha bem: você só pode fazer uma pergunta de cada dupla.', 'A seta da direita leva às estantes, onde você escolhe o livro.', 'Também dá para dizer que não há nenhum livro assim, mesmo que haja.');
  else if (current(s)) list.push('Escolha bem: você só pode fazer uma pergunta de cada dupla.');
  else if (dayDone(s)) list.push('Acabaram as visitas. Toque o sino para encerrar o dia.');
  else list.push('Leia o jornal, arrume as estantes e toque o sino para abrir.');
  if (cart) list.push(cart === 1 ? 'Há 1 livro no carrinho.' : `Há ${cart} livros no carrinho.`);
  if (wrong) list.push(wrong === 1 ? 'Um livro está na estante errada.' : `${wrong} livros estão na estante errada.`);
  if (cart || wrong) list.push('Livros fora do lugar não dormem bem.');
  return list;
}

const portrait = (who, mood = 'neutra') => `<img src="assets/personagens/${who}-${mood === 'neutra' ? CHARACTERS[who].calm : mood}.webp" alt="">`;
const bookCover = id => `<img src="assets/livros/${id}.webp" alt="">`;
const bookSpine = id => `<img src="assets/lombadas/${id}.webp" alt="">`;

// ---------- Telas ----------

// Balcão com as partes que se mexem: lanterna, esfera, estrelas, poeira e (em counterView) a vela.
const hall = () => `<div class="scene hall"></div>
  <i class="glow lamp"></i><i class="glow orb"></i>
  ${[[36.6, 7.2], [45.6, 9.5], [43.8, 12.4], [35.2, 22.2], [30.3, 15.4], [47, 14.6]].map(([x, y], i) => `<i class="star" style="left:${x}rem;top:${y}rem;animation-delay:${-i * 1.3}s"></i>`).join('')}
  ${[58, 66, 73, 81, 90, 99].map((x, i) => `<i class="mote" style="left:${x}rem;top:${24 + (i * 17) % 30}rem;animation-delay:${-i * 2.7}s"></i>`).join('')}`;
const candle = () => '<i class="glow wick"></i><i class="flame"></i>';

function titleView() {
  const saved = load();
  return `${hall()}${candle()}<div class="shade"></div>
    <main class="title">
      <h1>The Enchanted Library</h1>
      <p>Valmusgo precisa de alguém que cuide dos livros. E de quem os lê.</p>
      ${saved ? button('continue', saved.end ? 'Rever o final' : `Continuar no dia ${saved.day}`) : ''}
      ${button('new', 'Novo jogo', { cls: saved ? 'btn quiet' : 'btn' })}
    </main>`;
}

function nameView() {
  return `${hall()}${candle()}<div class="shade"></div>
    <form class="title" id="newgame">
      <h1>Quem assume o balcão?</h1>
      <label>Seu nome<input name="name" maxlength="20" required autocomplete="off"></label>
      <fieldset><legend>Como a vila deve tratar você?</legend>
        <label><input type="radio" name="g" value="m" required><span>Ele</span></label>
        <label><input type="radio" name="g" value="f"><span>Ela</span></label>
      </fieldset>
      <div class="actions"><button class="btn">Abrir a biblioteca</button>${button('title', 'Voltar', { cls: 'btn quiet' }).replace('<button', '<button type="button"')}</div>
    </form>`;
}

function counterView() {
  const turn = current(s);
  const key = `${s.day}-${s.turn}`;
  const entering = turn && shownTurn !== key;
  if (turn) shownTurn = key;
  const late = s.loans.filter(l => l.due < s.day).length;
  const bell = !s.open ? ['open', 'Abrir'] : dayDone(s) ? ['endday', s.day === LAST_DAY ? 'Ir ao conselho' : 'Encerrar o dia'] : null;

  return `${hall()}${hud()}
    ${turn ? `<div class="visitor ${turn.angry ? 'angry' : ''} ${entering ? 'enter' : ''}" style="--size:${CHARACTERS[turn.who].size || 1}">${portrait(turn.who, speech(s).mood)}</div>` : ''}
    <div class="scene front"></div>${candle()}
    ${button('paper', '<span>Jornal do dia</span>', { cls: `spot paper ${s.read ? '' : 'new'}` })}
    ${button('ledger', `<span>Empréstimos ${badge(late)}</span>`, { cls: 'spot ledger' })}
    ${bell ? button(bell[0], `<span>${bell[1]}</span>`, { cls: `spot bell ${s.read ? 'new' : ''}` }) : ''}
    ${arrow('left', 'cat', 'Olhar para o gato')}
    ${arrow('right', 'shelves', 'Olhar para as estantes', badge(booksIn(s, 'cart').length + misplaced(s).length))}
    ${turn ? `<main class="talk" aria-live="polite">${talk(turn)}</main>` : ''}`;
}

function talk(turn) {
  const c = CHARACTERS[turn.who];
  const v = VISITS[turn.visit];
  const cover = turn.returns || (s.after === null && s.reply?.lent);
  const actions = s.reply || (turn.angry && s.after !== null) ? button('next', 'Despedir-se')
    : turn.angry ? ''
    : turn.returns ? button('decide', 'Receber o livro', { arg: 'yes' })
    : v.books ? button('go', 'Procurar um livro', { arg: 'shelves' }) + button('decide', 'Não temos nada assim', { arg: 'refuse', cls: 'btn wine' })
    : button('decide', fill(s, v.yesLabel), { arg: 'yes' }) + (v.no ? button('decide', v.noLabel, { arg: 'refuse', cls: 'btn wine' }) : '');
  return `${cover ? `<div class="wanted">${bookCover(cover)}</div>` : ''}
    <h2>${c.name}</h2><p class="role">${c.role}</p>
    <p class="speech">${fill(s, speech(s).text)}</p>
    <div class="questions">${questions(s).map((q, i) => button('ask', fill(s, q.q), { arg: i, cls: 'question' })).join('')}</div>
    <div class="actions">${actions}</div>`;
}

function shelvesView() {
  const cart = booksIn(s, 'cart');
  const wrong = misplaced(s);
  // No carrinho aparece a capa; na estante, só a lombada.
  const book = (id, art) => button('select', art(id), {
    arg: id, cls: `book ${selected === id ? 'sel' : ''} ${wrong.includes(id) ? 'wrong ' + BOOKS[id].temper : ''}`,
  }).replace('<button', `<button aria-label="${BOOKS[id].title}${wrong.includes(id) ? ' (reclamando)' : ''}" aria-pressed="${selected === id}" title="${BOOKS[id].title}"`);
  const b = BOOKS[selected];
  const asking = wantsBook(s) && current(s);
  const block = asking && b && lendBlock(s, selected);
  // A descrição abre do lado oposto ao livro, para dar para ler um atrás do outro.
  const bay = Object.keys(CATEGORIES).indexOf(s.places[selected]);
  const side = bay < 0 ? '' : bay < 3 ? 'to-right' : 'to-left';

  return `<div class="scene stacks"></div>${hud()}
    <main class="bays">${Object.entries(CATEGORIES).map(([cat, c]) => {
      const here = booksIn(s, cat);
      const angry = here.find(id => wrong.includes(id));
      return `<section class="bay">
        ${button('shelve', `<i>${c.symbol}</i>${c.name}`, { arg: cat, cls: 'plaque', disabled: !b || s.places[selected] === cat })}
        <div class="spines">${here.map(id => book(id, bookSpine)).join('')}</div>
        ${angry ? `<p class="gripe">${BOOKS[angry].gripe}</p>` : ''}
      </section>`;
    }).join('')}</main>
    ${b ? `<aside class="preview ${side}" aria-live="polite">
      <div class="big">${bookCover(selected)}</div>
      <h2>${b.title}</h2><p class="role">${b.author}</p><p>${b.desc}</p>
      ${block ? `<p class="block">${block}</p>` : ''}
      <div class="actions">${asking && !block ? button('lend', `Emprestar a ${CHARACTERS[asking.who].name}`, { arg: selected, cls: 'btn small' }) : ''}
        ${button('select', 'Fechar', { arg: selected, cls: 'btn small quiet' })}</div>
    </aside>` : ''}
    <section class="cart ${rolling ? 'open' : ''}" aria-label="Carrinho dos anões">
      <div class="row">${cart.map(id => book(id, bookCover)).join('') || '<p>Vazio. Os anões voltam amanhã.</p>'}</div>
    </section>
    <img class="wagon" src="assets/interface/carrinho.webp" alt="">
    ${asking ? `<aside class="need"><span class="face">${portrait(asking.who)}</span><p><b>${CHARACTERS[asking.who].name}</b>${VISITS[asking.visit].need}</p></aside>` : ''}
    ${arrow('left', 'counter', 'Voltar ao balcão')}`;
}

function catView() {
  return `<div class="scene nap"></div><div class="scene awake"></div>${hud()}
    ${button('pet', '', { cls: 'pet' }).replace('<button', '<button aria-label="Fazer carinho no gato"')}
    <p class="purr" aria-live="polite">O gato da biblioteca dorme. Ninguém sabe quem o contratou.</p>
    ${arrow('right', 'counter', 'Voltar ao balcão')}`;
}

function endView() {
  const e = ENDINGS[s.end];
  const fates = epilogue(s);
  const half = Math.ceil(fates.length / 2);
  return `${hall()}<div class="shade"></div>
    <main class="ending"><h1>${fill(s, e.title)}</h1><p>${fill(s, e.text)}</p>
      ${[fates.slice(0, half), fates.slice(half)].filter(f => f.length).map(f => `<p>${f.join(' ')}</p>`).join('')}
      <p class="job">${e.job}</p>
      <div class="actions">${button('new', 'Recomeçar')}${button('title', 'Menu', { cls: 'btn wine' })}</div></main>`;
}

// ---------- Janelas ----------

function openDialog(cls, html) {
  $dialog.className = cls;
  $dialog.innerHTML = `${html}<form method="dialog"><button class="btn">Fechar</button></form>`;
  if (!$dialog.open) $dialog.showModal();
  $dialog.scrollTop = 0;
}

// Gravura em sépia: a pessoa da notícia diante da biblioteca ou, sem ninguém, só o lugar.
const engraving = n => `<figure>${n.who ? portrait(n.who, n.mood) : ''}</figure>`;

function paperDialog() {
  const [lead, second, ...rest] = s.news;
  const text = n => fill(s, n.text);
  openDialog('newspaper', `<p class="folio"><span>Inverno, dia ${s.day}</span><span>Vol. ${s.day}</span></p>
    <h1>A Gazeta de Valmusgo</h1>
    <p class="dateline"><span>Ano 189 · Nº ${33 + s.day}</span><span>Notícias, avisos e boatos</span><span>Preço: 1 cobre</span></p>
    <article class="lead"><div><h2>${lead.title}</h2><p class="body">${text(lead)}</p></div>${engraving(lead)}</article>
    ${second ? `<article class="second">${second.who ? engraving(second) : ''}<div><h2>${second.title}</h2><p class="body">${text(second)}</p></div></article>` : ''}
    ${rest.length ? `<div class="columns">${rest.map(n => `<article><h3>${n.title}</h3><p class="body">${text(n)}</p></article>`).join('')}</div>` : ''}`);
}

function ledgerDialog() {
  const due = l => l.due < s.day ? `<b class="late">Atrasado desde o dia ${l.due}</b>` : l.due === s.day ? 'Volta hoje' : `Volta no dia ${l.due}`;
  const entry = l => {
    const block = squirrelBlock(s, l);
    return `<article>${bookSpine(l.book)}<div><h2>${BOOKS[l.book].title}</h2><p>${CHARACTERS[l.who].name}. ${due(l)}.</p>
      ${block ? `<p><i>${block}</i></p>` : button('squirrel', 'Enviar esquilo', { arg: l.book, cls: 'btn small' })}</div></article>`;
  };
  // Quatro empréstimos cabem em cada página.
  openDialog('ledger-page', `<section><h1>Emprestados</h1>
      ${s.loans.slice(0, 4).map(entry).join('') || '<p class="empty">Todos os livros estão em casa.</p>'}
    </section>
    <section><details><summary>Esquilos disponíveis: <b>${s.squirrels} de ${SQUIRRELS_PER_DAY}</b></summary>
        <p>Se você enviar um esquilo, ele volta com o livro na manhã seguinte. Se cobrar antes do prazo, os moradores podem não gostar. Você só tem ${SQUIRRELS_PER_DAY} esquilos, e eles ficam fora o dia todo.</p></details>
      ${s.loans.slice(4).map(entry).join('')}
    </section>`);
}

// ---------- Ações ----------

const ACTIONS = {
  continue() { s = load(); view = s.end ? 'end' : 'counter'; shownDay = s.day; },
  new() {
    const saved = load();
    if (saved && !saved.end && !confirm('Começar de novo apaga a partida salva. Continuar?')) return;
    view = 'name';
  },
  title() { view = 'title'; },
  go(to) { view = to; selected = null; rolling = to === 'shelves'; },
  tips() { tips = tips ? false : 'drop'; },
  // Mexe direto na tela, sem redesenhar, para o gato acordar aos poucos.
  pet() {
    if (petCat(s)) toast('Alguém viu pela janela. A vila gosta de quem gosta de gatos.');
    $stage.classList.add('petting');
    $stage.querySelector('.purr').textContent = CAT_LINES[Math.floor(Math.random() * CAT_LINES.length)];
    const heart = Object.assign(document.createElement('span'), { className: 'heart', textContent: '♥' });
    heart.style.left = `${60 + Math.random() * 14}rem`;
    heart.addEventListener('animationend', () => heart.remove());
    $stage.append(heart);
    clearTimeout(napTimer);
    napTimer = setTimeout(() => $stage.classList.remove('petting'), 4000);
    return false;
  },
  paper() { s.read = true; paperDialog(); },
  ledger() { ledgerDialog(); },
  squirrel(id) { sendSquirrel(s, id); ledgerDialog(); },
  open() { s.open = true; },
  ask(i) { ask(s, +i); },
  decide(choice) { decide(s, choice); },
  lend(id) { decide(s, id); view = 'counter'; selected = null; },
  next() { nextVisitor(s); },
  select(id) { selected = selected === id ? null : id; },
  shelve(cat) {
    const b = BOOKS[selected];
    if (shelfFull(s, cat)) return toast(`Esta estante já tem ${SHELF_LIMIT} livros. Tire algum antes.`);
    shelve(s, selected, cat);
    toast(b.cat === cat ? `“${b.title}” se acomoda na estante.` : `“${b.title}” não gostou do lugar.`);
    selected = null;
  },
  endday() { endDay(s); if (s.end) view = 'end'; },
};

function render() {
  const { act, arg } = document.activeElement?.dataset ?? {};
  const views = { title: titleView, name: nameView, counter: counterView, shelves: shelvesView, cat: catView, end: endView };
  $stage.classList.remove('petting');
  $stage.innerHTML = views[view]();
  rolling = false;
  if (tips) tips = 'still'; // só desliza ao abrir, não a cada clique
  if (view === 'counter' && shownDay !== s.day) {
    shownDay = s.day;
    $stage.insertAdjacentHTML('beforeend', `<div class="dawn" aria-hidden="true">Dia ${s.day}</div>`);
  }
  // Alinha as animações contínuas ao mesmo relógio, para não recomeçarem a cada clique.
  for (const a of document.getAnimations()) if (a.effect.getTiming().iterations === Infinity) a.startTime = 0;
  // Redesenhar a tela tira o foco do teclado; devolve ao mesmo botão ou à próxima ação.
  if (act && !$dialog.open) ($stage.querySelector(`[data-act="${act}"][data-arg="${arg}"]:enabled`) || $stage.querySelector('.actions button:enabled, .btn'))?.focus({ preventScroll: true });
}

document.addEventListener('submit', e => {
  if (e.target.id !== 'newgame') return;
  e.preventDefault();
  const f = new FormData(e.target);
  s = newGame(f.get('name'), f.get('g'));
  view = 'counter'; selected = null; shownDay = 0; shownTurn = '';
  save();
  render();
  toast('Em dúvida? Abra as Dicas, no alto da tela.');
});

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const redraw = ACTIONS[el.dataset.act](el.dataset.arg) !== false;
  if (s && view !== 'title' && view !== 'name') save();
  if (redraw) render();
});

render();
