# Dietro la Macchina

Piccola scuola di cinema tascabile (PWA): ruoli del set, inquadrature, movimenti di macchina, luce, quiz e glossario.
Funziona offline dopo la prima apertura e si installa sulla schermata Home del telefono.

## File
- `index.html` — tutta l'app (contenuti, stile e codice in un file)
- `manifest.webmanifest` — nome, colori e icone per l'installazione
- `sw.js` — service worker: salva l'app sul telefono per l'uso offline
- `icons/` — icone dell'app

## Metterla online con GitHub Pages
1. Crea un repository su GitHub e carica questi file nella radice.
2. Vai su **Settings → Pages**, scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`.
3. Dopo un minuto l'app è su `https://TUONOME.github.io/NOMEREPO/`.
   Nota: con un account gratuito Pages richiede un repository pubblico. L'app non contiene dati personali.

## Installarla sul telefono
- **iPhone (Safari):** apri l'indirizzo, tocca Condividi, poi *Aggiungi alla schermata Home*.
- **Android (Chrome):** apri l'indirizzo, tocca i tre puntini, poi *Installa app* / *Aggiungi a schermata Home*.
Apri l'app una volta con internet: poi funziona anche offline.

## Aggiornare
Dopo ogni modifica ai file, in `sw.js` cambia `CACHE` (es. `dietro-la-macchina-v2`): il telefono scarica la nuova versione.

I progressi (schede studiate, miglior punteggio del quiz) restano nel browser del telefono.
