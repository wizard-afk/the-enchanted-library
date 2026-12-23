// Rode com: node test.js
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
for (const f of ['data', 'engine']) vm.runInThisContext(fs.readFileSync(path.join(__dirname, 'js', f + '.js'), 'utf8'), f);

// Conteúdo: todas as referências existem e as datas fazem sentido.
for (const [id, b] of Object.entries(BOOKS)) {
  assert(CATEGORIES[b.cat] && TEMPERS[b.temper], id);
  for (const d of ['livros', 'lombadas']) assert(fs.existsSync(path.join(__dirname, 'assets', d, id + '.webp')), `falta ${d}/${id}`);
}
for (const id in CHARACTERS) for (const pose of ['feliz', 'sombria', CHARACTERS[id].calm]) assert(fs.existsSync(path.join(__dirname, 'assets/personagens', `${id}-${pose}.webp`)), `${id}-${pose}`);
for (const [id, v] of Object.entries(VISITS)) {
  assert(CHARACTERS[v.who], id);
  assert(v.talk.length === 2 && v.talk.every(r => r.length === 2 && r.every(x => x.q && x.a)), `${id}: duas rodadas de duas perguntas`);
  if (v.books) {
    assert(v.need && v.no && v.days > 0 && v.other.yes && v.after.length === 2, id);
    for (const b in v.books) assert(BOOKS[b].arrives <= v.day && v.books[b].yes, `${id}/${b}`);
  } else assert(v.yes && v.yesLabel, id);
  for (const o of [...Object.values(v.books || {}), v.other, v.refuse, v.agree]) {
    if (o?.day) assert(o.day > v.day && o.day <= LAST_DAY && o.title && o.text && Number.isInteger(o.rep), id);
  }
}
// Nenhum {marcador} ou [o|a] sobra depois de preenchido.
for (const g of ['m', 'f']) for (const x of JSON.stringify([VISITS, NEWS, ENDINGS, CHARACTERS, BOOKS]).match(/"text":"[^"]*"|"(a|yes|no|title|back|job)":"[^"]*"/g)) {
  assert(!/[{}|\[\]]/.test(fill({ player: { name: 'Ana', g } }, x).replace(/\{(livro|quem)\}/g, '')), x);
}
for (const x of [...Object.values(VISITS), ...NEWS]) for (const [w, c] of Object.entries(x.when || {})) {
  assert(VISITS[w].day < x.day, w);
  assert(VISITS[w].books[c.replace('!', '')], `${w}: ${c}`);
}

const tidy = s => booksIn(s, 'cart').forEach(b => shelve(s, b, BOOKS[b].cat));

// Joga até o fim. choose(visita) devolve o id de um livro, 'yes' ou 'refuse'; dusk(s) roda antes de fechar o dia.
function play(choose, dusk = () => {}) {
  let s = newGame('Ana', 'f');
  while (!s.end) {
    tidy(s);
    s.open = true;
    while (current(s)) {
      const turn = current(s);
      assert(!/undefined|\{livro\}/.test(speech(s).text), speech(s).text);
      if (turn.angry) { ask(s, 1); assert.equal(questions(s).length, 0); nextVisitor(s); assert.notEqual(current(s), turn); continue; }
      if (turn.returns) { decide(s, 'yes'); assert.notEqual(current(s), turn); continue; }
      const { visit } = turn;
      if (visit) { ask(s, 0); ask(s, 1); ask(s, 0); assert.equal(s.talk.length, 2); }
      decide(s, visit ? choose(visit) : 'yes');
      if (!s.reply) decide(s, visit && VISITS[visit].no ? 'refuse' : 'yes');
      assert(s.reply, visit);
      if (s.reply.lent) { assert.equal(questions(s).length, 2); ask(s, 1); assert.equal(questions(s).length, 0); }
      assert(speech(s).text);
      nextVisitor(s);
    }
    dusk(s);
    tidy(s);
    endDay(s);
    s = JSON.parse(JSON.stringify(s)); // salvar e carregar não muda nada
  }
  return s;
}

// O primeiro livro de cada pedido é o que a pessoa quer; o segundo, quando existe, é a saída mais gentil.
const wanted = v => VISITS[v].books ? Object.keys(VISITS[v].books)[0] : 'yes';
const all = play(wanted);
assert.equal(all.end, 'expulso');
assert(all.day > 3 && all.day < LAST_DAY, 'a expulsão deve ser gradual');
const none = play(() => 'refuse');
assert.equal(none.end, 'porta', `recusar tudo: ${none.rep}`);

const wise = { petunia1: 'fermentos', tobias1: 'sol', ismenia1: 'luto', borin1: 'estradas', liria1: 'gelo', borin2: 'linhagem', tobias2: 'dragao', petunia3: 'corvos', liria2: 'raizes' };
const plan = extra => v => ({ ...wise, ...extra })[v] || 'refuse';
assert.equal(play(plan({})).end, 'guardiao');
assert.equal(play(plan({ ismenia3: 'naoesta' })).end, 'esquecido');
assert.equal(play(plan({ ismenia1: 'sussurros', tobias1: 'chamas' })).end, 'acesa');

// Livro proibido para quem não pediu causa problema dois dias depois.
const odd = play(v => v === 'petunia1' ? 'sussurros' : 'refuse');
assert(odd.history.some(h => h.day === 3 && h.title === MISUSE.title && h.text.includes('Dona Petúnia')));

// Recolher o livro com um esquilo evita a tragédia.
const saved = play(v => v === 'ismenia1' ? 'sussurros' : 'refuse', s => { if (s.day === 2) sendSquirrel(s, 'sussurros'); });
assert.equal(saved.blame, 0);
assert.equal(saved.choices.ismenia2a, 'refuse', 'evitada a tragédia, Ismênia volta no dia 4');
assert(!saved.choices.ismenia2b);
assert(saved.history.some(h => h.text === VISITS.ismenia1.books.sussurros.averted));

// Quem perde o livro antes do prazo aparece bravo na manhã seguinte; quem estava em atraso, não.
const upset = newGame('Ana', 'f');
for (const [book, due] of [['sol', 3], ['pato', 0]]) upset.loans.push({ book, who: 'tobias', visit: 'tobias1', due });
sendSquirrel(upset, 'sol'); sendSquirrel(upset, 'pato');
startDay(upset, []);
assert.deepEqual(upset.queue.filter(t => t.angry).map(t => t.angry), ['sol']);

// Todo livro tem uma frase de devolução, e o final conta o destino dos moradores.
for (const id in BOOKS) assert(BOOKS[id].back, id);
for (const e of EPILOGUE) for (const k in e) assert(['visit', 'other', 'averted', 'yes', 'refuse'].includes(k) || VISITS[e.visit].books[k], `${e.visit}: ${k}`);
for (const e in ENDINGS) assert(ENDINGS[e].job, e);
assert(epilogue(none).length >= 5 && epilogue(all).length >= 3);

// Cada estante aceita no máximo 10 livros.
const full = newGame('Ana', 'f');
for (const id in BOOKS) { full.places[id] = 'cart'; shelve(full, id, 'alquimia'); }
assert.equal(booksIn(full, 'alquimia').length, SHELF_LIMIT);

// O nome digitado não vira HTML.
assert.equal(newGame('<b>Zé</b> "D\'Ávila"', 'm').player.name, "bZéb D'Ávila");

// Livro fora do lugar não pode ser emprestado, causa confusão à noite e volta ao carrinho.
const s = newGame('Ana', 'f');
assert(lendBlock(s, 'chamas'));
tidy(s);
assert.equal(lendBlock(s, 'chamas'), null);
shelve(s, 'chamas', 'historia');
assert.deepEqual(misplaced(s), ['chamas']);
assert(lendBlock(s, 'chamas'));
s.open = true;
s.turn = s.queue.length;
const rep = s.rep;
endDay(s);
assert.equal(s.places.chamas, 'cart');
assert.equal(s.rep, rep + TEMPERS.briga.rep);
assert(s.news.some(n => n.title === TEMPERS.briga.title));

// Carinho no gato: vale um ponto por dia, e o efeito volta no dia seguinte.
const c = newGame('Ana', 'f');
const before = c.rep;
petCat(c); petCat(c);
assert.equal(c.rep, before + 1);
startDay(c, []);
assert(petCat(c));

console.log('ok');
