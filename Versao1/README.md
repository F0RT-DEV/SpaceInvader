# Space Invaders

Este projeto é um site estático em HTML, CSS e JavaScript.

## Deploy no Netlify

1. Faça upload deste repositório para o GitHub ou GitLab.
2. Acesse o Netlify e clique em "Add new site" > "Import an existing project".
3. Conecte o repositório.
4. Na seção de configuração do build, deixe:
   - Build command: vazio ou não use
   - Publish directory: `.`
5. Clique em "Deploy site".

> O projeto não precisa de build step porque ele é servido diretamente como arquivo estático.

## Estrutura principal

- `index.html`
- `src/index.js`
- `src/style.css`
- `src/assets/`

## Observações

- O site depende dos caminhos relativos em `src/assets/...`, então o deploy deve manter a estrutura do projeto intacta.
- Não é necessário instalar dependências para hospedar em Netlify.
