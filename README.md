# Il mastro — PWA per il tracciamento spese

Mini web app installabile per tenere traccia di entrate e uscite su più mesi, con categorie e andamento annuale. I dati sono salvati nel browser del dispositivo (`localStorage`); con i pulsanti **Esporta / Importa** puoi farne un backup o spostarli su un altro dispositivo.

## File

- `index.html` — l'app completa (React + Babel via CDN, nessun build necessario)
- `manifest.json` — metadati PWA (nome, icone, colori)
- `service-worker.js` — abilita l'installazione e il funzionamento offline
- `icon-192.png`, `icon-512.png` — icone dell'app

Tutti i percorsi sono **relativi**, quindi funziona sia come sito principale sia in una sottocartella, senza modifiche.

## Pubblicare su GitHub Pages

1. Crea un nuovo repository su GitHub (es. `mastro`).
2. Carica tutti i file di questa cartella nel repository (puoi trascinarli nella pagina "Add file → Upload files", oppure via git).
3. Nel repository vai su **Settings → Pages**.
4. Alla voce "Build and deployment", in **Source** scegli **Deploy from a branch**, seleziona il branch `main` e la cartella `/ (root)`, poi salva.
5. Dopo circa un minuto l'app sarà online a un indirizzo tipo:
   `https://TUO-UTENTE.github.io/mastro/`

### Installarla

- **Su telefono:** apri quell'URL nel browser → menu → "Aggiungi a schermata Home".
- **Su desktop (Chrome/Edge):** apri l'URL → icona di installazione nella barra degli indirizzi.

L'app si aprirà a schermo intero con la sua icona, come un'app installata.

## Avviarla in locale (per provarla prima di pubblicare)

Il service worker non parte aprendo il file col doppio clic (`file://`): serve un piccolo server locale.

Con Node.js installato, dalla cartella del progetto:

```bash
npx serve
```

Poi apri l'indirizzo `http://localhost:3000` (o quello indicato nel terminale).

In alternativa, con Python:

```bash
python3 -m http.server 8000
```

e apri `http://localhost:8000`.

## Aggiornare l'app

Se modifichi `index.html` o gli altri file, cambia il numero di versione nella cache del service worker (`const CACHE = "mastro-v1";` → `"mastro-v2"`), così i dispositivi scaricano la nuova versione invece di usare quella in cache.

## Nota

I dati restano sul singolo browser/dispositivo. Per spostarli, usa **Esporta** su un dispositivo e **Importa** sull'altro. È uno strumento di tracciamento personale, non un consiglio finanziario.
