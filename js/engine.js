// Regras do jogo. Não toca na tela: recebe o estado (um objeto simples, salvo como JSON) e o altera.

const LAST_DAY = 7;
const BLAME_LIMIT = 4;     // tragédias acumuladas até a expulsão
const SQUIRRELS_PER_DAY = 2;
const SHELF_LIMIT = 10;    // livros que cabem em cada estante

// '!x' quer dizer "qualquer coisa menos x"
const matches = (s, when = {}) => Object.entries(when).every(([visit, choice]) =>
  choice[0] === '!' ? s.choices[visit] !== choice.slice(1) : s.choices[visit] === choice);
const addRep = (s, n) => { s.rep = Math.max(0, Math.min(100, s.rep + n)); };
const booksIn = (s, place) => Object.keys(BOOKS).filter(id => s.places[id] === place);
const misplaced = s => Object.keys(BOOKS).filter(id => CATEGORIES[s.places[id]] && s.places[id] !== BOOKS[id].cat);

// Preenche {nome} e as formas [masculina|feminina] de um texto do jogo.
const fill = (s, text) => text
  .replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, m, f) => s.player.g === 'f' ? f : m)
  .replaceAll('{nome}', () => s.player.name);

// name vem de um campo livre e vai parar no HTML: só passam caracteres seguros.
function newGame(name, g) {
  const s = {
    player: { name: name.replace(/[^\p{L}\p{M}\p{N} .'-]/gu, '').trim().slice(0, 20) || 'Alguém', g },
    day: 0, rep: 60, blame: 0, warned: false, end: null,
    places: {},   // livro -> 'unseen' | 'cart' | categoria | 'loan' | 'gone'
    loans: [],    // { book, who, visit, due, late, recalled, early }
    pending: [],  // { day, visit, choice, book, misuse }: consequências que ainda vão sair no jornal
    choices: {},  // visita -> id do livro emprestado | 'yes' | 'refuse' | 'averted'
    history: [],  // consequências já publicadas
  };
  for (const id in BOOKS) s.places[id] = BOOKS[id].arrives === 0 ? BOOKS[id].cat : 'unseen';
  startDay(s, []);
  return s;
}

function returnBook(s, book) {
  s.loans = s.loans.filter(l => l.book !== book);
  s.places[book] = 'cart';
}

function startDay(s, news) {
  s.day++;
  Object.assign(s, { news, turn: 0, open: false, read: false, reply: null, talk: [], after: null, petted: false, squirrels: SQUIRRELS_PER_DAY });

  // Os esquilos chegam antes das consequências: recolher um livro a tempo pode evitá-las.
  const publish = (p, title, text) => {
    const item = { day: s.day, title, text: text.replace('{livro}', () => BOOKS[p.book]?.title).replace('{quem}', () => CHARACTERS[VISITS[p.visit].who].name) };
    s.history.push(item);
    return item;
  };
  const upset = s.loans.filter(l => l.early).map(l => ({ who: l.who, angry: l.book }));
  for (const loan of s.loans.filter(l => l.recalled)) {
    returnBook(s, loan.book);
    const stopped = s.pending.filter(p => p.visit === loan.visit);
    if (!stopped.length) continue;
    news.push(publish(stopped[0], 'Esquilo da biblioteca em ação', outcome(stopped[0]).averted || 'O esquilo voltou com “{livro}” antes que {quem} terminasse de ler.'));
    s.choices[loan.visit] = 'averted';
    s.pending = s.pending.filter(p => p.visit !== loan.visit);
  }

  for (const p of s.pending.filter(p => p.day === s.day)) {
    const o = outcome(p);
    addRep(s, o.rep);
    s.blame += o.blame || 0;
    if (o.destroys) {
      s.loans = s.loans.filter(l => l.visit !== p.visit);
      s.places[p.book] = 'gone';
    }
    // who ilustra a notícia; anon esconde quem foi
    news.unshift({ ...publish(p, o.title, o.text), who: o.anon || p.misuse ? null : VISITS[p.visit].who, mood: o.rep < 0 ? 'sombria' : 'feliz' });
  }
  s.pending = s.pending.filter(p => p.day > s.day);

  addRep(s, -s.loans.filter(l => l.due < s.day).length);
  if (s.blame >= 2 && !s.warned) {
    s.warned = true;
    news.push({ title: 'Conselho faz perguntas sobre a biblioteca', text: '“Um livro não age sozinho”, disse uma conselheira. “Alguém o entrega.” {nome} ainda não foi chamad[o|a] a depor.' });
  }
  news.push(...NEWS.filter(n => n.day === s.day && matches(s, n.when)).map(({ title, text }) => ({ title, text })));

  for (const id in BOOKS) if (BOOKS[id].arrives === s.day) s.places[id] = 'cart';
  s.queue = [
    ...upset,
    ...s.loans.filter(l => l.due === s.day && !l.late).map(l => ({ who: l.who, returns: l.book, from: l.visit })),
    ...Object.keys(VISITS).filter(id => VISITS[id].day === s.day && matches(s, VISITS[id].when)).map(id => ({ who: VISITS[id].who, visit: id })),
  ];
  if (expelled(s)) s.end = 'expulso';
}

// A consequência de uma decisão: do livro certo, de um livro qualquer, da recusa ou da conversa.
const outcome = ({ visit, choice, book, misuse }) => {
  const v = VISITS[visit];
  return misuse ? MISUSE : book ? v.books[book] || v.other : choice === 'yes' ? v.agree : v.refuse;
};

const expelled = s => s.rep <= 0 || s.blame >= BLAME_LIMIT;
const current = s => s.open ? s.queue[s.turn] : undefined;
const dayDone = s => s.open && s.turn >= s.queue.length;

// Motivo pelo qual o livro não pode ser emprestado agora, ou null se puder.
function lendBlock(s, book) {
  const place = s.places[book];
  if (place === 'loan') return 'Este livro está emprestado a outra pessoa.';
  if (place === 'gone') return 'Este livro não existe mais.';
  if (place === 'cart') return 'O livro ainda está no carrinho. Guarde-o na estante antes de emprestar.';
  if (place !== BOOKS[book].cat) return 'O livro não está na estante certa e se recusa a colaborar.';
  return null;
}

// Quem está no balcão espera que você escolha um livro?
const wantsBook = s => { const t = current(s); return !!t?.visit && !!VISITS[t.visit].books && !s.reply; };

// As duas perguntas disponíveis agora. Escolher uma descarta a outra.
function questions(s) {
  const turn = current(s);
  if (turn?.angry) return s.after === null ? CHARACTERS[turn.who].angry.talk : [];
  const v = VISITS[turn?.visit];
  if (!v) return [];
  if (!s.reply) return v.talk[s.talk.length] || [];
  return s.reply.lent && s.after === null ? v.after : [];
}

function ask(s, i) {
  if (!questions(s)[i]) return;
  if (s.reply || current(s).angry) s.after = i;
  else s.talk.push(i);
}

// O que a pessoa no balcão está dizendo agora: { text, mood }
function speech(s) {
  const turn = current(s);
  const title = text => text.replace('{livro}', () => BOOKS[turn.returns || turn.angry].title);
  if (turn.angry) {
    const { text, talk } = CHARACTERS[turn.who].angry;
    return { text: title(s.after === null ? text : talk[s.after].a), mood: 'sombria' };
  }
  if (turn.returns) {
    const o = VISITS[turn.from]?.books[turn.returns] || VISITS[turn.from]?.other || {};
    const sad = o.mood === 'sombria' || o.rep < 0 || BOOKS[turn.returns].cat === 'proibida';
    return { text: title(o.back || BOOKS[turn.returns].back), mood: sad ? 'sombria' : 'feliz' };
  }
  const v = VISITS[turn.visit];
  if (s.after !== null) return { text: v.after[s.after].a, mood: v.after[s.after].mood || 'neutra' };
  if (s.reply) return s.reply;
  const n = s.talk.length;
  if (n) return { text: v.talk[n - 1][s.talk[n - 1]].a, mood: v.talk[n - 1][s.talk[n - 1]].mood || 'neutra' };
  const first = v.altText && matches(s, v.altText.when) ? v.altText : v;
  return { text: first.text, mood: first.mood || 'neutra' };
}

// choice: id do livro a emprestar, 'refuse' (não) ou 'yes' (sim, em conversas e devoluções).
function decide(s, choice) {
  const turn = current(s);
  if (!turn || turn.angry || s.reply) return;
  if (turn.returns) {
    returnBook(s, turn.returns);
    addRep(s, 1);
    return leave(s);
  }
  const v = VISITS[turn.visit];
  const visit = turn.visit;
  if (choice === 'refuse') {
    if (!v.no) return;
    if (v.books) addRep(s, -2);
    if (v.refuse) s.pending.push({ day: v.refuse.day, visit, choice });
    s.reply = { text: v.no, mood: 'sombria' };
  } else if (!v.books) {
    if (v.agree) s.pending.push({ day: v.agree.day, visit, choice });
    s.reply = { text: v.yes, mood: v.mood || 'feliz' };
  } else {
    if (!BOOKS[choice] || lendBlock(s, choice)) return;
    const o = v.books[choice] || v.other;
    s.places[choice] = 'loan';
    s.loans.push({ book: choice, who: v.who, visit, due: s.day + v.days, late: o.late ?? !!v.late });
    if (v.books[choice]) addRep(s, 2);
    else if (BOOKS[choice].cat === 'proibida' && s.day < LAST_DAY) {
      s.pending.push({ day: Math.min(s.day + 2, LAST_DAY), visit, choice, book: choice, misuse: true });
    }
    if (o.day) s.pending.push({ day: o.day, visit, choice, book: choice });
    s.reply = { text: o.yes.replace('{livro}', () => BOOKS[choice].title), mood: o.mood || (v.books[choice] ? 'feliz' : 'neutra'), lent: choice };
  }
  s.choices[visit] = choice;
}

function nextVisitor(s) {
  if (s.reply || (current(s)?.angry && s.after !== null)) leave(s);
}

function leave(s) {
  s.turn++;
  s.reply = null;
  s.talk = [];
  s.after = null;
}

const shelfFull = (s, cat) => booksIn(s, cat).length >= SHELF_LIMIT;

function shelve(s, book, cat) {
  if (shelfFull(s, cat)) return;
  if (s.places[book] !== 'cart' && !CATEGORIES[s.places[book]]) return;
  s.places[book] = cat;
}

// Motivo pelo qual não dá para enviar um esquilo, ou null se der.
function squirrelBlock(s, loan) {
  if (loan.recalled) return 'Esquilo a caminho';
  if (s.queue.slice(s.turn).some(t => t.returns === loan.book)) return 'Será devolvido hoje';
  if (s.day === LAST_DAY) return 'Não chegaria a tempo';
  if (!s.squirrels) return 'Sem esquilos hoje';
  return null;
}

function sendSquirrel(s, book) {
  const loan = s.loans.find(l => l.book === book);
  if (!loan || squirrelBlock(s, loan)) return;
  if (loan.due >= s.day) { // cobrar antes do prazo é falta de educação, e a pessoa vem reclamar
    addRep(s, -2);
    loan.early = true;
  }
  loan.recalled = true;
  s.squirrels--;
}

// Carinho no gato: pode à vontade, mas a vila só repara uma vez por dia.
function petCat(s) {
  if (s.petted) return false;
  s.petted = true;
  addRep(s, 1);
  return true;
}

function endDay(s) {
  if (!dayDone(s) || s.end) return;
  const news = [];
  const forgotten = booksIn(s, 'cart').length;
  for (const id of misplaced(s)) {
    const shelf = s.places[id];
    const t = TEMPERS[BOOKS[id].temper];
    addRep(s, t.rep);
    s.places[id] = 'cart';
    if (BOOKS[id].temper === 'briga') {
      const victim = booksIn(s, shelf)[0];
      if (victim) s.places[victim] = 'cart';
    }
    news.push({ title: t.title, text: t.text.replace('{livro}', BOOKS[id].title) });
  }
  if (forgotten) {
    addRep(s, -forgotten);
    news.push({ title: 'Barulho no carrinho da biblioteca', text: 'Livros esquecidos fora das estantes reclamaram a noite toda. Quem mora ao lado também reclamou.' });
  }
  if (s.day === LAST_DAY) s.end = ending(s);
  else startDay(s, news);
}

function ending(s) {
  if (expelled(s)) return 'expulso';
  if (s.choices.ismenia3 === 'naoesta') return 'esquecido';
  if (s.rep >= 65 && s.blame <= 1) return 'guardiao';
  return s.rep < 35 ? 'porta' : 'acesa';
}

// O que aconteceu com cada morador, em frases, na ordem de EPILOGUE.
const epilogue = s => s.end === 'esquecido' ? []
  : EPILOGUE.filter(e => s.choices[e.visit]).map(e => e[s.choices[e.visit]] || e.other).filter(Boolean);
