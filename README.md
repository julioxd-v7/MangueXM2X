# MangueX — Da lama ao digital

A **MangueX (M2X)** é um estúdio de freelancers que **Júlio e Rômulo** construíram em Paulista, Pernambuco. A gente cria sites, páginas de agendamento, lojas online e sistemas sob medida para pequenos negócios, e trabalha direto com o cliente, do primeiro rascunho até o projeto entrar no ar.

O nome vem do mangue e do Manguebeat: o caranguejo com antena é a raiz daqui ligada na tecnologia.

Este repositório é o site do estúdio.

## O que tem no site

- **Abertura** com brilho colorido, o caranguejo surgindo e a página se revelando.
- **Revelar ao rolar**, **parallax** e **cards em vidro fosco** (glassmorphism).
- **Topo** "Da lama ao digital." com o caranguejo que sai da lama, anda sozinho e é puxado de volta quando a página rola.
- **Sobre** a MangueX, com os perfis de Júlio e Rômulo.
- **Projetos no ar:** Sá+ Odontologia, Luk Tattoo, Elevavert, Mercadinho Confiança, Copa Patota e um painel de vendas de demonstração.
- **Serviços:** sites (institucional, landing page, agendamento, loja) e sistemas (sob medida, painéis em tempo real, integração com WhatsApp, manutenção), cada um com uma mini-prévia.
- **Para o seu ramo:** dentistas, advogados, academias, restaurantes, bares, imobiliárias e estúdios.
- **Como trabalhamos**, **perguntas frequentes** e **formulário** que monta a mensagem pronta no WhatsApp.
- Página **404**, **política de privacidade** (LGPD), links curtos (`/whatsapp`, `/orcamento`…), cabeçalhos de segurança e SEO.

## Tecnologia

HTML, CSS e JavaScript puros, sem framework e sem build. Fontes Anybody e Inter servidas pelo próprio site. Funciona em qualquer hospedagem estática; já vem configurado para **Netlify** (`_redirects`, `_headers`, `netlify.toml`) e **Vercel** (`vercel.json`).

```
index.html          página principal
css/site.css        estilos
js/site.js          interações (menu, serviços, caranguejo, perfis, formulário)
js/intro.js         abertura (toca uma vez por sessão)
404.html            página de erro
privacidade.html    política de privacidade
painel.*            demonstração do painel de vendas
assets/             fontes, fotos e prints do portfólio
```

## Rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```
npx serve .
```

## Publicar e versionar

Passo a passo de publicação, endereços e segurança: [LEIA-ME.md](LEIA-ME.md).
Histórico de mudanças: [CHANGELOG.md](CHANGELOG.md). Cada versão publicada tem uma tag (`v3.7.0`, `v3.6.1`…).

## Contato

WhatsApp: (81) 99992-7862

---

© 2026 MangueX · Júlio e Rômulo · Paulista, Pernambuco
