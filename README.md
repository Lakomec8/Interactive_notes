# Interactive Learning Lab

Designový prototyp interaktivního zápisu z matematiky. První ukázka kombinuje krátký výklad lineární funkce s živým grafem, který uživatel ovládá pomocí koeficientů `a` a `b`.

## Spuštění

Projekt nevyžaduje instalaci balíčků.

1. Otevřete soubor `index.html` v prohlížeči, nebo
2. spusťte lokální server:

```bash
python -m http.server 8000
```

Potom otevřete `http://localhost:8000`.

## Soubory

- `index.html` — struktura lekce
- `styles.css` — responzivní design
- `app.js` — kreslení grafu a interakce

## Další krok

Převést ukázku do Astro + MDX, aby šlo interaktivní komponentu vkládat mezi odstavce ve více lekcích a znovu používat.
