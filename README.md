# The Enchanted Library

Abra `index.html` no navegador. Não há instalação nem dependências. O progresso é salvo no próprio navegador.

| Arquivo | O que tem |
|---|---|
| `js/data.js` | Conteúdo: livros, personagens, visitas, notícias e finais |
| `js/engine.js` | Regras: dias, empréstimos, reputação, consequências |
| `assets/cenarios/` | Fundos: balcão, estantes e gato |
| `assets/interface/` | Pergaminhos, livro aberto e carrinho |
| `assets/livros/`, `assets/lombadas/` | Capa e lombada de cada livro |
| `assets/personagens/` | Moradores, duas poses cada |
| `js/ui.js` | Telas e cliques |
| `test.js` | Confere conteúdo e regras: `node test.js` |

**Trocar um cenário:** substitua o arquivo em `assets/cenarios/` mantendo o nome. `mesa.webp` é o recorte da mesa de `balcao.webp` que passa na frente dos visitantes, então os dois mudam juntos. `chama.webp` é a chama da vela.

**Trocar um livro:** substitua `<id>.webp` em `livros/` e `lombadas/`.

**Trocar um morador:** substitua `<id>-feliz.webp` e `<id>-sombria.webp` em `personagens/` (fundo transparente, corpo inteiro). Os ids estão em `js/data.js`.

**Adicionar uma visita:** acrescente um item em `VISITS` (`js/data.js`). O comentário acima da lista explica cada campo. Depois rode `node test.js`.

**Criar imagens dos moradores:** a personalidade e a aparência de cada um estão em `PERSONAGENS.md`.
