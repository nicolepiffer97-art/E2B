# E2B

Sito E2B dedicato alle infrastrutture energetiche e digitali.

Il ramo principale è `main`. GitHub Pages pubblica la cartella principale dello stesso ramo.

## Struttura

- `index.html`: homepage e contenuti.
- `styles.css` e `motion.css`: stile e movimento.
- `app.js` e `motion.js`: interazioni, brief locale e metodo.
- `assets/`: logo, icone e fotografie con relativi crediti.
- `privacy/`: informazioni sul funzionamento dell’anteprima.

La versione include la molecola H₂, la voce MEP nel form e i tratteggi animati nella hero. Il filo luminoso lungo la pagina è rimosso.

Il sito è statico: i file principali sono direttamente modificabili, senza compilazione. Per una verifica locale avviare un server HTTP nella cartella del progetto, ad esempio `python -m http.server 8080`.

Il modulo prepara soltanto un brief nel browser e non invia dati. Le fotografie sono illustrative; i crediti sono in `assets/photo-credits.txt`. Adobe Fonts richiede una connessione.

La presentazione, le fotografie degli appunti e i materiali interni di revisione non fanno parte di questa repository.

### Invio delle richieste (branch di anteprima)

Il form è in simulazione (`data-request-preview`): il popup è testabile,
ma il browser non trasmette i campi e non parte alcuna email.
Prima di attivarlo occorre approvare il servizio e la casella aziendale
che riceverà il lead, configurare la risposta automatica per il campo
`email` e verificare l’informativa privacy per il flusso reale.
Non inserire credenziali nel frontend. Validare anche sul server profilo,
obiettivo, ambito, fase ed email: il punto di partenza è facoltativo.

Per attivare un gestore reale, rimuovere `data-request-preview`
e impostare `data-request-endpoint` sul form: l’endpoint HTTPS riceve
un POST multipart e deve rispondere con JSON `{"ok":true}` solo quando
ha accettato la richiesta e il servizio di conferma è attivo. Proteggere
l’invio da spam e abusi sul server; provare consegna e autoresposta con
indirizzi di test autorizzati prima della pubblicazione.

### Lingue

L’inglese è la versione principale nella cartella radice; l’italiano è in `it/`,
con le rispettive pagine privacy e cookie. I precedenti link `en/` restano validi.
Il selettore EN/IT conserva la posizione di lettura senza scorrimento animato.
Senza JavaScript, i collegamenti aprono la pagina nella lingua scelta.

Dopo una modifica al sito, aggiornare i testi italiani in `it/` e le traduzioni in `locales/en.json`, poi lanciare
`python scripts/build-english.py` per rigenerare le pagine inglesi statiche.
Lo script segnala i testi privi di traduzione senza sovrascrivere le pagine.
Le descrizioni interattive di tecnologie e metodo sono in `locales/en.js`.
I valori del modulo restano uguali nelle due lingue.

### Editor del footer

Avviare `python scripts/preview.py` e aprire `http://127.0.0.1:8875/?layout=1`.
L’editor consente di regolare larghezze e spaziatura delle colonne su desktop,
oltre alla posizione e all’allineamento dei blocchi. Scegliere «Salva sul branch»
per registrare le impostazioni in `footer-menu.css`, condiviso fra EN e IT.
Le modifiche salvate restano nella copia di lavoro, pronte per la revisione.
