# Hvězdný deník – Komponentový SSG web

Statický blog o vesmíru v **Astru 5** (Varianta A). Výstupem je čisté statické HTML/CSS.

## Spuštění

```bash
npm install      # instalace
npm run dev      # vývoj na http://localhost:4321
npm run build    # statický web do složky dist/
```

## Struktura

```
public/images/         obrázky článků
src/
  components/          Header, Footer, Hero, Button, Card, Accordion
  data/                articles.json, faq.json, navigation.json
  layouts/             BaseLayout.astro (společná kostra stránky)
  pages/               index, clanky/index, clanky/[slug] (z JSON), o-blogu
  styles/
    global.css         pořadí vrstev + importy
    reset.css          @layer reset
    tokens.css         @layer tokens (barvy, písmo, mezery)
    base.css           @layer base
    components.css     @layer components (styly všech komponent, BEM)
    utilities.css      @layer utilities (.container, .section)
```

## Komponenty a modifikátory

| Komponenta | BEM blok | Modifikátory |
|---|---|---|
| Header | `header` | `header__nav--open` (otevřené mobilní menu) |
| Hero | `hero` | `hero--large`, `hero--small` |
| Button | `button` | `button--primary`, `button--secondary` |
| Card | `card` | `card--featured` (+ container query) |
| Accordion | `accordion` | `accordion--flush` |
| Footer | `footer` | – |

## Jak přidat článek

Přidej objekt do `src/data/articles.json`. Stránka `/clanky/<slug>/` se vygeneruje automaticky.
