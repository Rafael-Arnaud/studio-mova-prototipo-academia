
# Studio Mova — Landing Page Premium

Landing page de alta conversão para academia/studio boutique, com estética premium inspirada em teamgoncalves.com.br: muito espaço em branco, tipografia imponente, seções pretas de impacto e laranja vibrante como acento.

## Identidade Visual
- **Paleta:** preto profundo (#0A0A0A), branco puro, off-white (#F7F5F2), laranja destaque (#FF6B2C).
- **Tipografia:** Montserrat (títulos, peso 800, tracking apertado, tamanhos imponentes) + Inter (corpo).
- **Estilo:** alto contraste, blocos alternados claro/escuro, cantos sutis, divisores finos, microanimações fade-in/slide-up no scroll.

## Seções

**1. Navbar (sticky, transparente → sólida no scroll)**
Logo "STUDIO MOVA" à esquerda · links suaves: Home, Modalidades, Sobre, Localização · CTA laranja "Agendar Aula Experimental" · menu hambúrguer no mobile (Sheet).

**2. Hero — Split**
- Esquerda (fundo preto): eyebrow "STUDIO BOUTIQUE DE TREINAMENTO", título gigante **"Movimente sua melhor versão."** (com "melhor versão" em itálico/laranja), subtítulo sobre resultados e bem-estar, dois CTAs ("Agendar Aula Experimental" sólido laranja + "Ver Modalidades" outline).
- Direita: imagem alta de treino boutique (Unsplash) com leve grain/overlay; selo flutuante "+500 alunos ativos".

**3. Diferenciais — 3 Cards**
Atendimento Personalizado · Ambiente Exclusivo · Metodologia Eficiente. Cada card: ícone Lucide em laranja, título bold, descrição curta, linha animada no hover. Fundo off-white.

**4. Modalidades — Grid de Cards Modernos**
Musculação · Funcional · Personal Training · Pilates · Mobilidade · Avaliação Física. Imagens Unsplash com overlay preto degradê, título em branco, "Saiba mais →" aparecendo no hover (efeito zoom suave na imagem).

**5. Sobre o Studio — Split**
Esquerda: texto sobre filosofia, comunidade e acolhimento + mini-stats inline.
Direita: mosaico assimétrico de 3 fotos (ambiente moderno/industrial).
Fundo branco, seção arejada.

**6. Prova Social**
- Faixa preta com **Números**: +500 alunos · 8 anos · 15+ profissionais · 98% satisfação (contadores animados).
- Carrossel de depoimentos (Shadcn Carousel): card com aspas, depoimento, nome, modalidade, foto.

**7. CTA Final — Bloco Laranja**
Fundo laranja vibrante full-width, título "Pronto para começar?", subtítulo, botão preto "Falar no WhatsApp" (link wa.me placeholder).

**8. Rodapé (preto)**
4 colunas: Logo + tagline · Contato (telefone, e-mail, WhatsApp) · Endereço com link Google Maps + iframe embed · Horários + redes sociais (Instagram destaque). Linha inferior com copyright.

## Técnica & UX
- React + Tailwind, design tokens HSL no `index.css` (preto, off-white, laranja como `--accent`).
- Componentes Shadcn: Button, Card, Carousel, Sheet (menu mobile), Accordion (caso necessário em FAQ futuro).
- Animações: keyframes `fade-in-up`, `fade-in`, contador animado; `IntersectionObserver` para disparar no scroll; hover-scale nos cards.
- Mobile-first: hero vira coluna única, navbar colapsa em Sheet, modalidades viram 1–2 colunas, números empilham 2x2.
- Imagens: Unsplash (academia boutique, treino focado, arquitetura industrial) com `loading="lazy"`.
- SEO: title, meta description, Open Graph, H1 único, alt em todas as imagens.
- Acessibilidade: contraste AA, foco visível em laranja, aria-labels nos ícones sociais.

## Entregáveis
- `index.css` + `tailwind.config.ts` atualizados com paleta, fontes Google e keyframes.
- `index.html` com fontes Montserrat/Inter e meta tags.
- `src/pages/Index.tsx` orquestrando as seções.
- Componentes em `src/components/landing/`: Navbar, Hero, Diferenciais, Modalidades, Sobre, Numeros, Depoimentos, CTAFinal, Footer.
- Hook `useCountUp` para os números animados.
