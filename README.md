# Interactive Notes

Vývojový repozitář pro interaktivní zápisy z matematiky a fyziky.

## Veřejná ukázka

Aktuální prodejní prototyp je publikovaný na:

**https://vojtechsteidl.eu/interactive-notes/**

Obsahuje:

- přepínání mezi matematikou a fyzikou,
- interaktivní vizualizaci určitého integrálu,
- animaci šikmého vrhu,
- srovnání bezplatného PDF a placené interaktivní verze,
- měkký paywall,
- předobjednávkový formulář přes e-mail.

## Repozitáře

- `Lakomec8/Interactive_notes` — vývoj a testování komponent,
- `Lakomec8/vojtechsteidl.github.io/interactive-notes/` — veřejná produkční stránka.

## Původní prototyp

Původní ukázka lineární funkce v tomto repozitáři používá čisté HTML, CSS a JavaScript bez instalace balíčků.

Lokální spuštění:

```bash
python -m http.server 8000
```

Potom otevřete `http://localhost:8000`.

## Další technický krok

Převést interaktivní prvky do samostatných znovupoužitelných komponent a následně na Astro + MDX. Tím půjde skládat nové lekce z textu, vzorců, vizualizací, úloh a paywall bloků bez kopírování celé stránky.
