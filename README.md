# Brisa Soluções Digitais — Site institucional

## Como usar
1. Extraia todos os arquivos mantendo a estrutura de pastas (index.html, styles.css, script.js, /img).
2. Abra o `index.html` no navegador para visualizar, ou hospede a pasta inteira em qualquer serviço de hospedagem estática (Vercel, Netlify, Hostinger, cPanel etc).

## Antes de publicar, edite:

**script.js** (linhas iniciais):
- `WHATSAPP_NUMBER` — troque pelo número real da Brisa, no formato 55DDDNUMERO (ex: "5511999998888").
- `SOCIAL_LINKS.instagram` e `SOCIAL_LINKS.linkedin` — troque pelos links reais dos perfis.

**Seção de portfólio** (dentro de `script.js`, array `PORTFOLIO`):
- Os 4 projetos atuais são placeholders claramente identificados ("Imagem do projeto"). Substitua por projetos reais: nome, categoria, descrição, tecnologias e, se quiser, uma imagem real (edite `.portfolio-media` em `styles.css` ou adicione uma tag `<img>` no template em `script.js`).

## Estrutura
- `index.html` — estrutura e conteúdo de todas as seções
- `styles.css` — sistema de design (cores, tipografia, animações, responsividade)
- `script.js` — interações, conteúdo dinâmico e a ferramenta de orçamento
- `img/` — logo, símbolo e imagens de marca já otimizadas em WebP

## Detalhes técnicos
- HTML + CSS + JS puro, sem dependências externas além das fontes do Google Fonts.
- Respeita `prefers-reduced-motion`.
- Responsivo de 320px até desktop grande.
- SEO básico incluído (title, meta description, Open Graph, Schema.org, favicon).
