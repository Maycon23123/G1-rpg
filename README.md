# G1-rpg

Portal de notícias fictício de Issriel (campanha de RPG). HTML, CSS e JavaScript puros, sem build.

## Publicar no GitHub Pages
1. Crie o repositório `G1-rpg` e envie estes arquivos para a branch `main`.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/G1-rpg/`.

## Estrutura
- `index.html` — página inicial
- `editoria.html?cat=...` — editorias
- `materia.html?id=...` — matérias
- `eleicoes.html`, `candidato.html?id=...` — eleições
- `mandato.html` — mandato do presidente Amigo
- `assets/data.js` — todo o conteúdo editável

## Publicar no Netlify
- Pelo Git: em app.netlify.com, "Add new site > Import an existing project", escolha este repositório. Deixe o build command vazio e o publish directory como `.` (o `netlify.toml` já define isso).
- Sem Git: abra https://app.netlify.com/drop e arraste a pasta do projeto (descompactada).
