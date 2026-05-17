# BrightFlow Digital

Progetto conclusivo del corso "Deploy di un'applicazione web (AWS, Vercel, Netlify)".

![UI](img/screenshots/1.png)

![UI](img/screenshots/2.png)

![UI](img/screenshots/3.png)

![UI](img/screenshots/4.png)

![UI](img/screenshots/5.png)

## 📌 Specifiche del Progetto

### 🚀 Deploy Scalabile su Vercel per una Startup di Servizi Digitali

BrightFlow Digital è una startup che fornisce servizi di consulenza e sviluppo digitale per piccole e medie imprese. Con il rapido aumento della domanda, l'azienda necessita di un sistema di deploy scalabile ed efficiente che consenta aggiornamenti frequenti senza interruzioni, garantendo performance elevate e una copertura globale.

Il progetto prevede la configurazione di un flusso di deploy continuo su Vercel, sfruttando la distribuzione edge automatica e le funzionalità di rollback immediato offerte dalla piattaforma. L'obiettivo è garantire aggiornamenti rapidi e sicuri, mantenendo alta l'affidabilità e la velocità di caricamento del sito in tutto il mondo.

### 🚀 Valore aggiunto del progetto

Questo progetto ti permetterà di acquisire esperienza concreta nella gestione di ambienti di produzione moderni, imparando a ottimizzare il processo di rilascio di applicazioni web e a sfruttare l'edge networking per garantire alte prestazioni su scala globale. Competenze oggi indispensabili nello sviluppo di piattaforme digitali professionali.

### ✅ Requisiti di alto livello

- 🔗 **Configurazione di deploy su Vercel**: collegare il repository Git al progetto Vercel per automatizzare il deploy continuo ad ogni commit.
- 🌿 **Gestione degli ambienti**: configurare ambienti di anteprima (Preview) e produzione (Production) separati, assicurando una gestione sicura dei flussi di lavoro.
- ⚡ **Ottimizzazione delle build**: implementare pratiche per ridurre i tempi di build e migliorare l'efficienza dell'applicazione (es. riduzione del bundle, ottimizzazione immagini).
- ↩️ **Rollback istantaneo**: sfruttare le funzionalità di rollback rapido in caso di malfunzionamenti dopo un rilascio.
- 🌐 **Edge networking**: comprendere e sfruttare la distribuzione globale di Vercel per migliorare le performance di caricamento in tutto il mondo.
- 🔒 **Gestione variabili di ambiente**: utilizzare variabili di ambiente in Vercel per proteggere credenziali e configurazioni sensibili.
- 📊 **Monitoraggio delle prestazioni**: configurare strumenti per il monitoraggio delle metriche chiave (es. tempo di caricamento, errori runtime) offerti da Vercel o integrati esternamente.
- 📝 **Documentazione**: produrre una breve guida che illustri il flusso di deploy e le procedure di gestione.

## 🚀 Quick Start

### 📋 Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- npm >= 9
- [Git](https://git-scm.com/)
- Account [Vercel](https://vercel.com/) (gratuito)

### ⚡ Installation

```bash
# Clona il repository
git clone https://github.com/albertogelmi/profession-ai-web-development-deploy-scalabile-vercel.git
cd profession-ai-web-development-deploy-scalabile-vercel

# Installa le dipendenze
npm install

# Compila SCSS in CSS (sviluppo)
npm run watch
```

### 🏗️ Production Build

```bash
npm run build
```

Esegue in sequenza:
1. Compila `style.scss` → `style.min.css` (CSS compresso)
2. Scansiona ricorsivamente tutti i file `.html` sorgente
3. Per ogni file: riscrive i link interni (`.html` → `.min.html`, `style.css` → `style.min.css`), minifica l'HTML e scrive il file `.min.html` corrispondente

> Vercel esegue `npm run build` automaticamente ad ogni deploy. Gli artefatti generati (`*.min.html`, `style.min.css`) non sono committati nel repository.

## 📚 Documentation

### Flusso di Deploy Continuo

Il deploy è automatizzato tramite l'integrazione Git ↔ Vercel:

| Branch | Ambiente | URL |
|--------|----------|-----|
| `main` | **Production** | `https://<progetto>.vercel.app` |
| `develop` | **Preview** | URL univoco generato da Vercel per ogni push |

**Workflow consigliato:**
1. Sviluppa e testa sul branch `develop` → ogni push genera un URL di preview
2. Quando il codice è stabile, apri una Pull Request da `develop` → `main`
3. Dopo il merge, Vercel avvia automaticamente il deploy in produzione

---

### Ottimizzazione delle Build

Le ottimizzazioni implementate nel progetto:

- **SCSS → CSS compresso** (`style.min.css`) generato via `sass` a ogni build
- **Minificazione HTML automatica** tramite `html-minifier-terser`: rimuove spazi, commenti e attributi ridondanti da tutti i file `.html`
- **Immagini in formato `.webp`** per dimensioni ridotte a parità di qualità visiva
- **HTTP Cache Headers** configurati in `vercel.json`:
  - Immagini: `max-age=31536000, immutable` (1 anno, non cambiano)
  - CSS: `max-age=86400, must-revalidate` (1 giorno)
  - HTML: `max-age=0, must-revalidate` (sempre aggiornato)
- **CDN Edge di Vercel**: gli asset vengono distribuiti automaticamente su ~100 PoP globali

---

### Rollback Istantaneo

Vercel mantiene lo storico completo di ogni deploy. Per tornare a una versione precedente:

1. Vai su [vercel.com](https://vercel.com/) → seleziona il progetto
2. Tab **Deployments** → individua il deploy stabile
3. Clicca sui tre puntini `...` → **Promote to Production**

Il rollback è immediato (< 1 secondo), senza rebuild.

---

### Gestione Variabili d'Ambiente

Le variabili d'ambiente sono gestite tramite la dashboard Vercel, **mai** nel repository.

**Setup:**
1. Copia `.env.example` → `.env` (solo per sviluppo locale, è in `.gitignore`)
2. Su Vercel: **Project → Settings → Environment Variables**
3. Aggiungi le variabili specificando l'ambiente (Production / Preview / Development)

> Le variabili configurate sono documentate in [`.env.example`](.env.example).

---

### Monitoraggio delle Prestazioni

Il monitoraggio è abilitato tramite **Vercel Analytics** (script `/_vercel/insights/script.js` inserito nel `<head>` di ogni pagina).

**Metriche disponibili nella dashboard Vercel:**
- Page views e visitatori unici
- Core Web Vitals: LCP, CLS, FID/INP
- Paesi e dispositivi di accesso
- Pagine più visitate

Accesso: [vercel.com](https://vercel.com/) → progetto → tab **Analytics**.

## 📌 BrightFlow Digital - Credits & Informazioni sul progetto

### 👨‍💻 Sviluppo FE e Automazione Deploy Vercel

L'implementazione completa del progetto è stata sviluppata da **Alberto Gelmi**, nell'ambito di un progetto realizzato per un **master in Web Development** erogato da [Profession AI](https://profession.ai/).

Il progetto include:
- **Pagine HTML**: homepage, blog, chi siamo, contatto — sorgenti `.html` leggibili per lo sviluppo locale e artefatti `.min.html` generati automaticamente dalla pipeline di build
- **SCSS/CSS**: foglio di stile modulare con variabili centralizzate (`_variables.scss`), compilato in `style.css` per lo sviluppo e `style.min.css` (compresso) per la produzione
- **Script di build Node.js** (`scripts/build.js`): scoperta automatica di tutte le pagine HTML, riscrittura dei link interni (`.html` → `.min.html`, `style.css` → `style.min.css`) e minificazione dell'HTML tramite `html-minifier-terser`
- **`package.json`**: pipeline di build automatizzata con `npm run build` (compilazione SCSS + minificazione HTML) e `npm run watch` per lo sviluppo locale
- **`vercel.json`**: configurazione del deploy su Vercel — comando di build, cache headers differenziati per HTML/CSS/immagini e redirect della root verso la homepage minificata

Il codice è stato scritto manualmente e riflette le competenze acquisite durante il percorso formativo.

### 🤖 Contenuti generati con Intelligenza Artificiale

Tutti i contenuti testuali presenti nel sito **BrightFlow Digital**, incluso il nome fittizio dell’azienda stessa, sono stati generati con l’ausilio dell’intelligenza artificiale.

Le immagini presenti nel sito, inclusi loghi e sfondi, sono state reperite online oppure generate tramite strumenti di intelligenza artificiale.

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### What this means:
- ✅ **Commercial use** - You can use this code in commercial projects
- ✅ **Modification** - You can modify and adapt the code
- ✅ **Distribution** - You can distribute the code
- ✅ **Private use** - You can use it privately
- ⚠️ **Attribution required** - You must include the copyright notice

---

© 2026 – Questo progetto è a scopo dimostrativo e didattico.
