# Portfólio - Jessi (`@jessisaway`)

Site de portfólio estático feito do zero (HTML5, CSS3 e JavaScript puro) com estética **Scrapbook Editorial & Bullet Journal Técnico**, abrindo com uma página visual de **Sobre Mim** em colagem fotográfica seguida pelos projetos reais do GitHub.

## O que tem aqui

- **Abertura visual "Sobre Mim":** colagem de 3 Polaroids (sua foto de perfil, tela de código e suas cachorrinhas) sobre recorte xadrez azul e papel rasgado, selo postal, clipe metálico, stickers die-cut (`Python` e `dbt + SQL`), palavra recortada **`DADOS`** com cursor pixelado, 3 cards diretos de métricas, linha do tempo em **tickets picotados**, checklist *"Estudando agora"* com borda de papel rasgado e **Certificações** em destaque.
- **Projetos do GitHub & Case Lighthouse:** destaque principal (*Olist Analytics*) com 3 telas reais interativas, case *Lakehouse Náutico* (4 telas reais do Databricks, dbt, DAB e agente RAG), filtros por categoria e modal **Ficha Técnica**.
- **Contato:** cartão postal com Polaroid do Snoopy nos Correios, selo postal e cópia rápida de e-mail.
- **Light Mode & Dark Mode ("Blackout Journal"):** folha creme pontilhada e papel grafite/carvão fosco com persistência em `localStorage` e molduras Polaroid claras contrastando sobre o fundo escuro.
- **Carimbos circulares por letra:** títulos de seção estilizados como carimbos (`S O B R E`, `P R O J E T O S`, `S T A C K`, `C O N T A T O`).

## Estrutura

```text
port/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js              # Conteúdo editável (perfil, colagem, projetos, stack, tickets)
│   └── app.js               # Tema, renderização, filtros, modal e sync GitHub
├── assets/
│   └── collage/             # Fotos editoriais 35mm em paleta creme, azul e mostarda
└── README.md
```

## Como personalizar

Edite [`js/data.js`](./js/data.js) para:
- Trocar a foto de perfil (`profile.avatar`, ex.: `./assets/foto.jpg`).
- Substituir qualquer imagem da colagem ou do filmstrip em `assets/collage/`.
- Adicionar/atualizar projetos em `projects`, `timeline`, `studyingNow` e `stackGroups`.

## Como visualizar

Abra `index.html` diretamente no navegador ou suba o conteúdo para o seu repositório `jessisaway.github.io` no GitHub Pages.
