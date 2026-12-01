// Copyright 2026 G&G Technologies S.r.l. — SPDX-License-Identifier: PolyForm-Shield-1.0.0

// The strings of the frame, in one file, two objects with the same keys.
//
// **The questions are not here, and that is the whole design.** They live in the four JSON files
// beside this one, each with its own `it`/`en` node, because they are the content: the printed
// sheets, the Python checks and this app all read the same copy, so they cannot drift. What is here
// is everything the app says *around* them — buttons, progress, warnings, the labels of the report.
//
// The machinery — choosing the language, looking a key up, plurals, numbers — is in `gg/i18n.js`.
// Re-exporting it from here keeps every caller importing `./i18n.js`, and keeps `check_apps.py`
// pointed at one file per app when it compares the two key lists.

// **Sette stringhe se ne sono andate, e la regola è la stessa delle domande.** «Ventidue domande»,
// «Autovalutazione sull'AI», «AI Maturity Assessment», «Le sei dimensioni», «Dieci minuti»: sono
// frasi che nominano *questo* questionario, non il telaio che lo mostra. Ora stanno in
// `presentation` dentro questionnaire-N.json, insieme alle domande — che è dove stavano già tutte
// le altre parole del contenuto. Un secondo questionario che ereditasse «ventidue» e «sei» sarebbe
// il difetto che il file sopra dichiara di voler evitare fin dalla prima riga.

export * from "gg/i18n.js";

import { configure } from "gg/i18n.js";

const IT = {

  // chrome
  langSwitch: "EN",
  themeToLight: "Passa al tema chiaro",
  themeToDark: "Passa al tema scuro",
  removalLabel: "Installata",
  removalDesktop: "Per toglierla: aprite il menù ⋮ in alto a destra nella finestra dell'app e "
    + "scegliete «Disinstalla». I dati restano nel browser: se non servono più, conviene "
    + "esportarli e poi cancellare i dati del sito dalle impostazioni del browser.",
  removalAndroid: "Per toglierla: tenete premuta l'icona nella schermata Home e scegliete "
    + "«Disinstalla», oppure trascinatela sul cestino. I dati restano nel browser: se non "
    + "servono più, conviene esportarli e poi cancellare i dati del sito.",
  removalIos: "Per toglierla: tenete premuta l'icona nella schermata Home, poi «Rimuovi app». "
    + "L'app installata tiene dati propri, separati da quelli di Safari: rimuoverla può "
    + "cancellarli, quindi conviene prima esportarli.",
  removalMac: "Per toglierla: nel Finder, trascinatela nel Cestino dalla cartella Applicazioni della "
    + "vostra cartella personale. L'app aggiunta al Dock tiene dati propri, separati da quelli di "
    + "Safari: rimuoverla può cancellarli, quindi conviene prima esportarli.",
  versionLabel: "v{version}",
  versionNext: "v{current} → {next}",
  versionNextUnknown: "v{current} → nuova",
  versionUpdate: "Aggiorna alla versione {next}",
  versionUpdateUnknown: "Aggiorna alla versione nuova",
  versionReload: "Aggiornata: ricarica",
  // The message of `biz/boot.js`, for a start that has not finished: what happened, where, and the
  // way to the data.
  bootStuckTitle: "L'avvio non si è completato",
  bootStuckBody: "L'applicazione si è fermata durante questo passaggio: {step}. I dati restano nel browser e si possono esportare da qui. Versione in uso: {version}.",
  bootStuckExport: "Esporta tutto",
  bootStuckExportDone: "Il file è stato scaricato. Conservatelo finché l'applicazione non riparte.",
  bootStuckExportFailed: "Non è stato possibile esportare i dati da qui. Provate a ricaricare la pagina.",
  bootStuckReload: "Ricarica",
  bootStep_start: "la preparazione",
  bootStep_data: "l'apertura dei dati",
  bootStep_screen: "il disegno della prima schermata",
  bootStep_backup: "il collegamento alla cartella di backup",
  versionUpToDate: "v{version} · aggiornata",
  installButton: "Installa",
  installHint: "Per installarla: «Condividi» — in iOS 26 dal pulsante ⋯ accanto all'indirizzo — poi «Aggiungi alla schermata Home».",
  installMac: "Per installarla: menu File di Safari, poi «Aggiungi al Dock…».",
  // ---- Installation, in the help: always reachable (27 October 2026).
  installTitle: "Installazione",
  installNow: "Installa l'app",
  installGuide: "Guida all'installazione",
  installGuideUrl: "/app/installare/",
  installStateInstalled: "L'app è installata su questo dispositivo: si apre dalla sua icona, in una "
    + "finestra propria, e funziona anche senza connessione.",
  installStateReady: "L'app si può installare: si aprirà dalla sua icona, in una finestra propria, e "
    + "funzionerà anche senza connessione.",
  installStateChromium: "Per installarla: l'icona di installazione all'estremità destra della barra "
    + "degli indirizzi oppure, nel menu del browser, la voce «Installa…».",
  installStateSafariMac: "Per installarla: menu File di Safari, poi «Aggiungi al Dock…», da macOS "
    + "Sonoma. L'app aggiunta al Dock tiene dati propri, separati da quelli di Safari: i risultati "
    + "salvati qui si portano nell'app con «Esporta» e «Importa un file».",
  installStateIos: "Per installarla: «Condividi» — in iOS 26 dal pulsante ⋯ accanto all'indirizzo — "
    + "poi «Aggiungi alla schermata Home». L'app installata tiene dati propri, separati da quelli di "
    + "Safari: i risultati salvati qui si portano nell'app con «Esporta» e «Importa un file».",
  installStateAndroid: "Per installarla: menu ⋮ di Chrome, poi «Installa app» o «Aggiungi a schermata "
    + "Home».",
  installStateFirefox: "Firefox su computer non installa le applicazioni web. Con Chrome o Edge l'app "
    + "si installa e tiene da sola una copia dei risultati in una cartella.",
  installStateOther: "Questo browser non indica come installare l'app: la guida descrive i passaggi "
    + "per Chrome, Edge e Safari.",
  backToPage: "Torna alla scheda",
  sourceLabel: "Codice sorgente",
  errorTitle: "Qualcosa non ha funzionato",
  errorLoad: "Non sono riuscito a caricare le domande. Ricarica la pagina.",
  retry: "Riprova",

  // start
  factLocal: "Le risposte restano su questo computer. Nessuna esce da qui.",
  factExport: "Si dà un nome all'inizio, si esporta in JSON o CSV, e si stampa il report.",
  factHonest: "Nessuno verifica le risposte: il risultato vale quanto la sincerità con cui sono date.",
  // La quarta riga esisteva già come funzione e non era detta da nessuna parte: chi riceve un file
  // da qualcun altro non immagina di poterlo caricare qui, e quindi non ci prova.
  factCollect: "I file esportati da altri si caricano qui: entrano nello stesso elenco.",
  // Etichetta del selettore: compare solo sopra i due questionari.
  pickLabel: "Questionario",
  begin: "Comincia",
  // «Ricomincia da capo» diceva la cosa sbagliata due volte: suonava come rifare lo stesso
  // questionario, e come se il precedente andasse perso. Non va perso — resta fra i salvati.
  beginAgain: "Nuovo questionario",
  savedOpenDialog: "Apri un questionario salvato",
  savedClose: "Chiudi",
  savedImportFile: "Importa un file",
  startPrivacy: "L'app non fa richieste di rete. Quello che si scrive non viene inviato a nessuno, "
    + "e non c'è nessun account da creare.",

  // saved results
  savedTitle: "Risultati salvati",
  savedNote: "Restano su questo computer, in questo browser — questi e quelli caricati da un file. "
    + "Esportali per averli altrove, o per rifare il questionario fra sei mesi e confrontare.",
  savedExport: "Esporta",
  savedClear: "Svuota",
  savedClearAsk: "Cancello i risultati salvati? Non si può annullare.",
  backupTitle: "Copia automatica in una cartella",
  backupNote: "Scelta una cartella, l'applicazione vi scrive da sola i risultati a ogni modifica — lo stesso "
    + "file di «Esporta» — più una copia al giorno degli ultimi trenta giorni. Dentro Dropbox o "
    + "iCloud, la copia arriva da sé sugli altri vostri computer.",
  backupPick: "Scegli la cartella…",
  backupHeld: "La cartella «{folder}» teneva già delle copie, e non è stata scritta: «Scegli la "
    + "cartella…», scegliendo la stessa cartella, chiede di nuovo se scriverci i risultati di questo browser.",
  backupFoundWrite: "Questa cartella tiene già {n} copie dei risultati. I risultati in questo "
    + "browser sono i più recenti: li scrivo nella cartella? Le copie dei giorni precedenti restano.",
  // The explanation beside the folder: why the permission lapses, and the way back when the
  // saved link stops working (1 December 2026).
  backupHelpTitle: "L'autorizzazione del browser sulla cartella, e come ripristinarla",
  backupHelpWhy: "Il browser consente all'applicazione di scrivere nella cartella solo con "
    + "un'autorizzazione esplicita. Con l'applicazione aperta in una scheda, l'autorizzazione "
    + "scade quando si chiudono tutte le sue finestre: alla riapertura «Riprendi la cartella» "
    + "la rinnova con un clic. Se il browser propone «Consenti a ogni visita», l'autorizzazione "
    + "resta valida anche per le aperture successive. Con l'applicazione installata, Chrome ed "
    + "Edge in genere la conservano senza chiederla di nuovo.",
  backupHelpSign: "Finché l'autorizzazione manca, nella cartella non arriva nessuna copia, e la riga qui "
    + "sopra lo indica.",
  backupHelpFixIntro: "Il collegamento salvato può anche smettere di funzionare, per esempio dopo un "
    + "aggiornamento del browser: «Riprendi la cartella» non apre nessuna richiesta, oppure la "
    + "riga indica che il browser non risponde più. In questo caso la cartella si ricollega in "
    + "tre passaggi, senza perdere niente:",
  backupHelpFix1: "«Scollega la cartella». L'applicazione dimentica soltanto il collegamento: i file nella "
    + "cartella restano dove sono.",
  backupHelpFix2: "«Scegli la cartella…» e la stessa cartella di prima. Alla richiesta del browser si "
    + "consente la modifica, scegliendo «Consenti a ogni visita» se è proposto.",
  backupHelpFix3: "Alla domanda sulle copie già presenti si conferma la scrittura: i risultati in questo "
    + "browser sono i più recenti.",
  // `biz/folder.js` says `stale` when the browser stopped answering about the saved folder.
  backupStale: "Chrome non risponde più alle richieste di permesso per la cartella «{folder}». "
    + "Sceglietela di nuovo con «Scegli la cartella…»: i file restano dove sono, e l'applicazione "
    + "chiede che cosa fare delle copie che trova.",
  backupResume: "Riprendi la cartella",
  backupUnlink: "Scollega la cartella",
  backupUnlinkAsk: "L'app smette di scrivere nella cartella. I file che ci sono restano dove "
    + "sono. Vado avanti?",
  backupUnavailable: "Questo browser non consente di aprire una cartella: funziona con Chrome o Edge sul "
    + "computer. Qui resta «Esporta».",
  backupNone: "Nessuna cartella collegata.",
  backupPrompt: "La cartella «{folder}» aspetta il vostro permesso: «Riprendi la cartella» lo "
    + "rinnova con un clic.",
  backupLinked: "Cartella «{folder}» · ultima copia {when}.",
  backupNever: "Cartella «{folder}» · nessuna copia ancora.",
  backupError: "Non è stato possibile scrivere nella cartella «{folder}» ({error}). Controlla che esista "
    + "ancora, o scegline un'altra.",
  savedImportedOne: "Importato un risultato.",
  savedImportedMany: "Importati {n} risultati.",
  // Lo stato di avanzamento sta **nella riga**, non in un pulsante che ne offriva una sola. Se le
  // bozze sono due, il pulsante ne sceglieva una in silenzio e l'altra restava invisibile.
  savedProgress: "{n} di {total} · {section}",
  savedOpenReport: "Vedi il report",
  savedResume: "Riprendi",
  // Torna dopo essere sparita: era stata tolta insieme al pulsante «Riprendi», ma la conferma di
  // cancellazione la usava ancora, e la finestra chiedeva «Cancello il risultato del … ("
  // + "(savedPartial)?». Nessun controllo poteva vederlo — vedi `_check_used_keys`.
  savedPartial: "a metà",
  savedRemove: "Elimina",
  // La conferma nomina la riga, perché nell'elenco si somigliano tutte: senza la data e il
  // punteggio, «cancello questo?» chiede di fidarsi di aver premuto il pulsante giusto.
  savedRemoveAsk: "Cancello il risultato del {date} ({what})? Non si può annullare.",
  savedRemoveLabel: "Elimina il risultato del {date}",
  savedPrev: "Precedenti",
  savedNext: "Successivi",
  savedPage: "Pagina {n} di {total}",
  savedOff: "Questo browser non permette di conservare i risultati, quindi l'app non li tiene. "
    + "Esporta il file alla fine, o va perso.",
  importNotJson: "Questo file non è un JSON leggibile.",
  importNotExport: "Questo file non è un'esportazione di Survey Scope.",
  importOtherApp: "Questa esportazione viene da un'altra app.",
  importNewer: "Questa esportazione viene da una versione più recente dell'app.",
  importNothing: "Nell'esportazione non c'è niente da rimettere.",
  // L'impronta serve a questo: risposte date a domande diverse non si sommano, e il difetto sarebbe
  // silenzioso — venti righe in una lista, con dentro due questionari che non sono lo stesso.
  importOtherQuestionnaire: "Questo file risponde a un questionario diverso da quello aperto. Se non è "
    + "fra i vostri, fatevelo mandare da chi ha mandato il file: si carica da qui come i risultati.",
  importOtherEdition: "Questo file risponde a un'altra edizione del questionario: non si può "
    + "mettere insieme a questi.",
  importAdded: "Aggiunto all'elenco.",
  importAlready: "Questo risultato era già nell'elenco: è stato aggiornato, non duplicato.",

  // aiuto
  // I quattro casi d'uso stanno **qui e non nella prima pagina**: chi apre l'app venti volte su
  // ventuno è una persona che deve rispondere, non chi ha organizzato la rilevazione. Una home che
  // spiega come somministrare un questionario parlerebbe al lettore sbagliato.
  openerNameLabel: "Nome di questa compilazione",
  // Un default, non un campo vuoto: un vuoto obbliga a inventare un nome prima di sapere cosa si
  // sta per compilare, e chi non lo inventa lascia la riga anonima — che è il difetto di partenza.
  openerNameDefault: "Questionario {n}",
  openerNameNote: "Si può cambiare adesso o alla fine. Viaggia dentro il file esportato.",
  startAdminText: "Va somministrato a più unità — reparti, uffici, associati?",
  startAdminLink: "Come si fa",
  helpButton: "Aiuto",
  helpTitle: "Come si usa",
  helpIntro: "Si può usare da soli, per la propria impresa. Oppure distribuirlo a più unità — reparti, "
    + "uffici, aziende associate — e raccogliere i risultati in un elenco solo.",
  helpFlowTitle: "Distribuirlo a più unità",
  helpFlow1: "Decidi chi deve rispondere: i reparti dell'impresa, gli uffici dell'ente, le aziende "
    + "che seguite. Una compilazione per unità.",
  helpFlow2: "Manda a ciascuno l'indirizzo di questa pagina. Non serve un account, e le risposte "
    + "restano sul computer di chi compila.",
  helpFlow3: "Alla fine ognuno dà un nome al proprio questionario e lo esporta in JSON o in CSV. Il "
    + "file ve lo manda come manderebbe qualunque allegato.",
  helpFlow4: "I file si caricano da «Importa un file esportato»: entrano nel vostro elenco e si "
    + "cercano per nome. I CSV hanno le stesse colonne, quindi si impilano in un foglio solo.",
  helpCasesTitle: "Quattro situazioni",
  helpCase1Title: "Un'impresa e i suoi reparti",
  helpCase1: "Produzione, amministrazione e commerciale rispondono separatamente. Le differenze fra "
    + "i reparti dicono più della media: dove due unità della stessa impresa si discostano, c'è una "
    + "pratica che vale la pena guardare.",
  helpCase2Title: "Un ente e i suoi uffici",
  helpCase2: "Una rilevazione interna fra uffici, con lo stesso metro per tutti. La parte sugli "
    + "obblighi europei vale per ciascuno, e quello che resta da chiarire emerge ufficio per "
    + "ufficio invece "
    + "che in un documento unico.",
  helpCase3Title: "Un incubatore e le partecipate",
  helpCase3: "Una fotografia della coorte in un pomeriggio, e un secondo giro a sei mesi. Il "
    + "confronto fra le due compilazioni della stessa azienda dice più del punteggio di oggi.",
  helpCase4Title: "Un'associazione e i suoi associati",
  helpCase4: "Il quadro del settore, costruito da chi ci lavora dentro. Per ogni associato restano "
    + "tre cose da fare, che è anche un motivo concreto per ricontattarlo.",

  helpPackTitle: "Se le domande da fare sono altre",
  helpPackIntro: "I due questionari qui dentro sono modelli, e si possono cambiare. Il giro è questo, "
    + "e resta tutto sul vostro computer:",
  helpPack1: "Dalla prima schermata premi «Esporta questo modello di questionario»: esce un file "
             + "con dentro le domande, i testi del report e — se il modello ce li ha — gli "
             + "obblighi e l'approfondimento.",
  helpPack2: "Aprilo con un editor di testo e cambia quello che serve. Cambia anche la chiave e il "
    + "titolo: la chiave è il nome corto che distingue il vostro modello dagli altri, e finisce dentro "
    + "ogni file che chi risponde vi manderà.",
  helpPack3: "Ricaricalo da «Importa un file», la stessa porta dei risultati. Da quel momento è uno "
    + "dei modelli che si scelgono in cima, e si toglie quando serve.",
  helpPackNote: "Un modello caricato da voi non passa da nessun controllo nostro, e va bene così: è "
    + "vostro. L'app verifica solo che sia scritto in modo da poter essere aperto, e se qualcosa manca "
    + "lo dice. Il modo più semplice per scriverne uno è partire da uno di questi due e cambiarlo un "
    + "pezzo alla volta.",
  helpLimitTitle: "Quello che non fa",
  helpLimit: "Non c'è un server. Nessuno vede le risposte prima che qualcuno gliele mandi: è il motivo "
    + "per cui l'app si distribuisce senza chiedere niente a nessuno, e vuol dire che la raccolta la "
    + "fate voi, con i file che vi arrivano.",
  helpClose: "Chiudi",

  // questions
  progressCount: "{n} / {total}",
  progressSection: "Sezione {n} di {total}",
  // Dove sei dentro la sezione, sopra la domanda. Le due misure rispondono a due domande diverse —
  // «quanto manca» e «di cosa stiamo parlando» — e la seconda è quella che si perdeva.
  qWhere: "{section} · domanda {n} di {total}",
  openerGo: "Vai alle domande",
  qBack: "Indietro",
  qNext: "Avanti",
  qReview: "Rivedi le risposte",
  qResult: "Vedi il report",
  // La destinazione, non l'azione: «Interrompi» diceva cosa smetti di fare e non dove vai, e
  // chiedeva una conferma per rassicurare su una perdita che non c'era.
  goHome: "I vostri questionari",
  reviewKicker: "Tutte le domande",
  reviewTitle: "Rivedi e correggi",
  reviewIntro: "Ogni domanda porta alla sua schermata: aprila e cambia la risposta. Quello che "
    + "correggi resta salvato.",
  reviewBack: "Torna dove eri",
  reviewUnanswered: "Senza risposta",
  reviewSkipped: "Non chiesta: una risposta precedente la rende inutile",
  reviewNotApplicable: "Fuori conteggio: non riguarda la vostra azienda",
  reviewLeft: "Ne mancano {n}",
  reviewLeftOne: "Ne manca una",
  reviewDone: "Risposte complete",
  reviewDeep: "Le domande in più",
  reviewCompliance: "Gli obblighi",
  reviewNotAsked: "Non vi riguarda, per come avete risposto",
  notApplicable: "Questa domanda non riguarda la mia azienda",
  notApplicableUndo: "Rispondi invece a questa domanda",
  // La spiegazione della contraddizione non sta più qui: sta accanto alla regola che la produce,
  // in questionnaire-1.json. Qui resta solo l'etichetta del pulsante, che è dell'interfaccia.
  warnGo: "Vai all'altra domanda",

  // deep dive
  offerKicker: "Facoltativo",
  offerYes: "Sì, {n} domande in più",
  offerNo: "No, vai al risultato",

  // compliance
  clKicker: "Conformità",
  // I due numeri erano scritti a mano ed erano di *questo* questionario, come le sette stringhe
  // già spostate: un modulo con sei voci avrebbe annunciato «Quattordici obblighi» sopra sei righe.
  clTitle: "{n} obblighi, e da quando valgono",
  clIntro: "Nessuna di queste righe dice se siete in regola: dicono quale obbligo esiste, da quando, e "
    + "dove leggerlo. La risposta data resta vostra, e finisce nel file insieme al resto.",
  clStale: "Queste voci sono state verificate il {verified} e la verifica è scaduta il {until}. "
    + "Leggile come un punto di partenza e ricontrolla le fonti: l'AI Act cambia.",
  clFrom: "Vale dal {date}",
  clChanges: "Cambia il {date}",
  clBack: "Indietro",
  clDone: "Vedi il risultato",
  // Added when the branch rule fires: a customer has already asked, so these rows have stopped
  // being a legal appendix and are the questions the next customer will ask.
  clBecauseAsked: "Avete risposto che nell'ultimo anno un cliente vi ha già chiesto qualcosa su "
    + "sicurezza o protezione dei dati: queste righe sono le domande che arriveranno.",

  // report
  rKicker: "Il vostro quadro",
  rPrint: "Stampa",
  rJson: "Esporta JSON",
  rCsv: "Esporta CSV",
  rAgain: "Rifai il questionario",
  rActionsTitle: "Da dove partire",
  // **«Scoperte» era la metafora assicurativa, e faceva rientrare dalla finestra un giudizio.**
  // «Scoperto» implica che ci sia un'esposizione e che esista una copertura che la chiude: due cose
  // che l'app non sa e non dice. Il modulo di conformità è costruito perché nessuna riga affermi se
  // sei in regola o no — `guard.py` ha un caso apposta — e quella parola lo contraddiceva nel
  // titolo della sezione.
  //
  // Il titolo ora nomina **le risposte**, non il rischio, ed è lo stesso movimento dell'apertura del
  // report: «da come l'hai descritta». Scartato «le voci che non hai confermato», che sembra più
  // preciso e non lo è: vale per «Non lo so» e non per «No», dove una conferma c'è — è la conferma
  // del contrario. Quello che unisce le due risposte non è l'ignoranza, è il lavoro che resta.
  rComplianceTitle: "Dove la risposta è no o non lo so",
  rComplianceIntro: "Sono {n} obblighi su {total}, ognuno con la sua data e la sua fonte. La prima "
    + "cosa da fare è stabilire quali vi riguardano davvero, e chi risponde di ciascuno.",
  rComplianceNone: "Avete risposto sì a tutte le voci che vi riguardano.",
  // «Non è una violazione» resta al negativo di proposito, ed è uno dei tre casi ammessi: è un
  // confine di responsabilità, e detto in positivo confonderebbe proprio chi deve decidere.
  // Uguale nelle due lingue, e va bene: è una frazione, non una frase.
  rOutOf: "/ 100",
  rCompareLabel: "Confronta con",
  rCompareNone: "Nessun confronto",
  rCompareWith: "Confronto con «{label}», compilato il {date}: {delta} sul punteggio complessivo. "
    + "I numeri accanto alle dimensioni sono la differenza fra le due compilazioni.",
  rActionRelated: "Un punteggio basso non è una violazione. Queste però sono voci a cui avete risposto "
    + "no o non lo so nella checklist, e toccano la stessa area:",
  // **«Stampa» descriveva metà dell'effetto, e negava l'altra.** La casella non filtra la stampa:
  // aggiunge il blocco al foglio, che a schermo è l'anteprima di quello che esce dalla stampante —
  // ed è così che capisci di averla spuntata. Un comando che promette di agire solo altrove è un
  // comando che sembra rotto la prima volta che lo usi, perché la pagina cambia lo stesso.
  rAppendixLabel: "Aggiungi le risposte al foglio",
  rAppendixTitle: "Le vostre risposte",
  rAppendixSkipped: "Non chiesta",
  rAppendixNa: "Non applicabile",
  rGapsInForce: "Già in vigore",
  rGapsAhead: "Da qui in avanti",
  rGapEnforced: "sanzionabile dal {date}",
  rDeepTitle: "Come ci siete arrivati",
  rEdition: "Questionario edizione {edition}, revisione {revision}. Impronta {digest}.",
  // «Copri» era lo stesso verbo della metafora, e prometteva anche che dopo saresti a posto.
  // «Prendi in mano» dice il gesto — qualcuno se ne occupa — senza promettere l'esito.
  rActionCompliance: "Prendi in mano gli obblighi che hanno già una data",
  rActionComplianceWhy: "Le altre raccomandazioni migliorano qualcosa. Queste no: sono obblighi "
    + "in vigore, e il tempo passa anche senza fare niente.",
  rActionComplianceHow: "Scorri le voci qui sotto, decidi chi risponde di ciascuna e mettici una data. "
    + "Dove la risposta manca, quella è la prima domanda da fare a chi vi assiste.",
  rActionComplianceEffort: "Un'ora per capire quali vi riguardano davvero.",
  rActionComplianceMeasure: "Per ogni voce c'è un nome e una data, e nessuna è più «non lo so».",
  rDimensionLabel: "Dimensione",
  rLabelLabel: "Dai un nome a questo questionario",
  rLabelPlaceholder: "Per esempio il nome dell'azienda",
  // L'avvertenza è obbligatoria, non cortese: è l'unico campo in cui finisce qualcosa che una
  // persona scrive, e va in un file che di solito viene mandato a qualcun altro.
  rLabelNote: "Serve a ritrovarlo, e finisce dentro il file esportato. Se il file va a qualcuno, "
    + "scrivi solo quello che quella persona può leggere.",
  savedUnnamed: "Senza nome",
  savedSearch: "Cerca per nome o data",
  savedNoMatch: "Nessun questionario con questo nome.",
  // Quattro chiavi e non due, perché «1 non applicabili» è comparso sulla prima prova dal vivo:
  // una dimensione ha tre domande, quindi sia il conteggio sia le non applicabili possono valere
  // uno, e la forma al plurale è sbagliata in tutt'e due i punti.
  rCountOne: "{scored} domanda su {asked}",
  rCountMany: "{scored} domande su {asked}",
  rCountNaOne: "{na} non applicabile",
  rCountNaMany: "{na} non applicabili",
  rCountNone: "Nessuna domanda applicabile: la dimensione non entra nel totale.",

  // pacchi — un questionario intero che esce e rientra
  // gli avvisi dell'app: due tasti, e il secondo sparisce quando c'è solo da prendere atto
  askOk: "Va bene",
  askCancel: "Annulla",

  packExport: "Esporta questo modello di questionario",
  packRemove: "Togli questo modello",
  packRemoveAsk: "Togliere il modello «{title}» dall'elenco? Le compilazioni già fatte restano nel "
    + "deposito, e tornano visibili solo ricaricando questo modello: se servono adesso, esportale "
    + "prima.",
  packReplaceAsk: "«{title}» c'è già. Sostituirlo con questa versione?",
  packAdded: "Aggiunto «{title}». Si trova nella tendina in cima.",
  packReplaced: "Sostituito «{title}» con questa versione.",
  packNotAPack: "Questo file non è un modello di questionario di Survey Scope.",
  packWrongSchema: "Questo questionario è scritto in un formato più nuovo di quello che "
                   + "quest'app sa leggere.",
  packBadKey: "La chiave del questionario manca, o non ha la forma richiesta: lettere minuscole, "
              + "cifre e trattini.",
  packKeyTaken: "Quella chiave è già di un questionario che l'app porta con sé. Cambiala nel file, "
                + "e cambia anche il titolo se serve.",
  packNoQuestionnaire: "Nel file manca il questionario.",
  packKeyMismatch: "La chiave scritta nel file e quella dentro il questionario non coincidono.",
  packNoEdition: "Manca il numero di edizione, o non è un numero intero.",
  packNoTitle: "Il questionario non ha un titolo in nessuna lingua.",
  packNoDimensions: "Il questionario non ha dimensioni.",
  packBadDimension: "Una dimensione è senza identificativo o senza nome.",
  packNoBands: "Il questionario non ha le fasce del punteggio.",
  packBadBand: "Una fascia è senza testo.",
  packNoQuestions: "Il questionario non ha domande.",
  packBadQuestion: "Una domanda è senza identificativo o senza testo.",
  packBadOptions: "Una domanda ha meno di due opzioni, o un'opzione è senza punti interi e testo.",
  packNoReport: "Manca il report, o non ha raccomandazioni: senza, l'app arriva in fondo alle "
                + "domande e non ha niente da dire.",
  packBadBandRange: "Una fascia non dice da quale punteggio a quale arriva, e senza il report "
                    + "direbbe la stessa cosa a chiunque.",
  packDuplicateQuestion: "Due domande hanno lo stesso identificativo, e la seconda coprirebbe la "
                         + "risposta della prima.",
  packGhostDimension: "Una domanda dice di appartenere a una dimensione che non esiste: verrebbe "
                      + "chiesta e non peserebbe su niente.",
  packBadSections: "Le sezioni ci sono ma sono scritte male: ognuna vuole un identificativo e "
                   + "l'elenco delle sue domande. Toglile del tutto e l'app ne fa una da sé.",
  packSectionGhost: "Una sezione nomina una domanda che non esiste.",
  packSectionsIncomplete: "Le sezioni non coprono tutte le domande una volta sola: quelle fuori "
                          + "non verrebbero mai mostrate.",
  packNoFrame: "Al report mancano la cornice o le azioni, e senza l'app arriva in fondo alle "
               + "domande e si ferma lì.",
  savedOtherEditionAsk: "Questa compilazione risponde a una versione diversa delle domande. I "
                        + "punteggi mostrati vengono dal file, non ricalcolati su queste. "
                        + "Aprirla lo stesso?",
};

const EN = {

  // chrome
  langSwitch: "IT",
  themeToLight: "Switch to the light theme",
  themeToDark: "Switch to the dark theme",
  removalLabel: "Installed",
  removalDesktop: "To remove it: open the ⋮ menu at the top right of the app's window and choose "
    + "«Uninstall». The data stays in the browser: if you no longer need it, export it first and "
    + "then clear the site's data from the browser's settings.",
  removalAndroid: "To remove it: press and hold the icon on the Home screen and choose «Uninstall», "
    + "or drag it to the bin. The data stays in the browser: if you no longer need it, export it "
    + "first and then clear the site's data.",
  removalIos: "To remove it: press and hold the icon on the Home screen, then «Remove App». The "
    + "installed app keeps data of its own, separate from Safari's: removing it may delete them, so "
    + "export them first.",
  removalMac: "To remove it: in the Finder, drag it to the Bin from the Applications folder inside "
    + "your home folder. The app added to the Dock keeps data of its own, separate from Safari's: "
    + "removing it may delete them, so export them first.",
  versionLabel: "v{version}",
  versionNext: "v{current} → {next}",
  versionNextUnknown: "v{current} → new",
  versionUpdate: "Update to version {next}",
  versionUpdateUnknown: "Update to the new version",
  versionReload: "Updated: reload",
  // The message of `biz/boot.js`, for a start that has not finished: what happened, where, and the
  // way to the data.
  bootStuckTitle: "The app did not finish starting",
  bootStuckBody: "The app stopped during this step: {step}. Your data stays in the browser and can be exported from here. Version in use: {version}.",
  bootStuckExport: "Export everything",
  bootStuckExportDone: "The file has been downloaded. Keep it until the app starts again.",
  bootStuckExportFailed: "The data could not be exported from here. Please try reloading the page.",
  bootStuckReload: "Reload",
  bootStep_start: "preparation",
  bootStep_data: "opening the data",
  bootStep_screen: "drawing the first screen",
  bootStep_backup: "connecting to the backup folder",
  versionUpToDate: "v{version} · up to date",
  installButton: "Install",
  installHint: "To install it: “Share” — in iOS 26 from the ⋯ button next to the address — then “Add to Home Screen”.",
  installMac: "To install it: Safari's File menu, then “Add to Dock…”.",
  installTitle: "Installation",
  installNow: "Install the app",
  installGuide: "Installation guide",
  installGuideUrl: "/en/app/install/",
  installStateInstalled: "The app is installed on this device: it opens from its own icon, in a window "
    + "of its own, and works without a connection too.",
  installStateReady: "The app can be installed: it will open from its own icon, in a window of its own, "
    + "and work without a connection too.",
  installStateChromium: "To install it: the install icon at the right-hand end of the address bar or, in "
    + "the browser's menu, the entry “Install…”.",
  installStateSafariMac: "To install it: Safari's File menu, then “Add to Dock…”, from macOS Sonoma. The "
    + "app added to the Dock keeps data of its own, separate from Safari's: results saved here are "
    + "carried into the app with “Export” and “Import a file”.",
  installStateIos: "To install it: “Share” — in iOS 26 from the ⋯ button next to the address — then "
    + "“Add to Home Screen”. The installed app keeps data of its own, separate from Safari's: results "
    + "saved here are carried into the app with “Export” and “Import a file”.",
  installStateAndroid: "To install it: Chrome's ⋮ menu, then “Install app” or “Add to Home screen”.",
  installStateFirefox: "Firefox on a computer does not install web applications. With Chrome or Edge the "
    + "app installs and keeps a copy of the results in a folder by itself.",
  installStateOther: "This browser does not say how to install the app: the guide describes the steps "
    + "for Chrome, Edge and Safari.",
  backToPage: "Back to the page",
  sourceLabel: "Source code",
  errorTitle: "Something did not work",
  errorLoad: "I could not load the questions. Reload the page.",
  retry: "Try again",

  // start
  factLocal: "The answers stay on this computer. None of them leaves it.",
  factExport: "You name it at the start, export it as JSON or CSV, and print the report.",
  factHonest: "Nobody verifies the answers: the result is worth exactly as much as your candour.",
  factCollect: "Files other people exported load here: they join the same list.",
  pickLabel: "Questionnaire",
  begin: "Begin",
  beginAgain: "New questionnaire",
  savedOpenDialog: "Open a saved questionnaire",
  savedClose: "Close",
  savedImportFile: "Import a file",
  startPrivacy: "The app makes no network requests. What you type is sent to nobody, and there is "
    + "no account to create.",

  // saved results
  savedTitle: "Saved results",
  savedNote: "They stay on this computer, in this browser — these and the ones you load from a "
    + "file. Export them if you need them elsewhere, or if you want to take the questionnaire "
    + "again in six months and compare.",
  savedExport: "Export",
  savedClear: "Clear",
  savedClearAsk: "Delete the saved results? This cannot be undone.",
  backupTitle: "Automatic copy in a folder",
  backupNote: "Choose a folder and the app writes the results there by itself at every change — "
    + "the same file as «Export» — plus one copy a day for the last thirty days. Inside Dropbox "
    + "or iCloud, the copy reaches your other computers on its own.",
  backupPick: "Choose the folder…",
  backupHeld: "The folder «{folder}» already held copies, so nothing was written to it: «Choose "
    + "the folder…», choosing the same folder, asks again whether to write this browser's results there.",
  backupFoundWrite: "This folder already holds {n} copies of the results. The results in this "
    + "browser are the most recent: shall I write them into the folder? The copies of earlier days stay.",
  // The explanation beside the folder: why the permission lapses, and the way back when the
  // saved link stops working (1 December 2026).
  backupHelpTitle: "The browser's permission on the folder, and how to restore it",
  backupHelpWhy: "The browser lets the app write into the folder only with an explicit permission. With "
    + "the app open in a tab, the permission lapses when all its windows are closed: on the "
    + "next opening «Resume the folder» renews it with one click. If the browser offers «Allow "
    + "on every visit», the permission stays valid for the following openings too. With the app "
    + "installed, Chrome and Edge usually keep it without asking again.",
  backupHelpSign: "While the permission is missing, no copy reaches the folder, and the line above says so.",
  backupHelpFixIntro: "The saved link can also stop working, for example after a browser update: «Resume the "
    + "folder» opens no request, or the line says the browser no longer answers. In that case "
    + "the folder is linked again in three steps, and nothing is lost:",
  backupHelpFix1: "«Unlink the folder». The app forgets only the link: the files in the folder stay where "
    + "they are.",
  backupHelpFix2: "«Choose the folder…» and the same folder as before. When the browser asks, allow the "
    + "change, choosing «Allow on every visit» if it is offered.",
  backupHelpFix3: "To the question about the copies already there, confirm the writing: the results in this "
    + "browser are the most recent.",
  // `biz/folder.js` says `stale` when the browser stopped answering about the saved folder.
  backupStale: "Chrome no longer answers permission requests for the folder «{folder}». "
    + "Choose it again with «Choose the folder…»: the files stay where they are, and the app asks "
    + "what to do with the copies it finds.",
  backupResume: "Resume the folder",
  backupUnlink: "Unlink the folder",
  backupUnlinkAsk: "The app stops writing into the folder. The files already there stay where "
    + "they are. Go on?",
  backupUnavailable: "This browser cannot open a folder: it works with Chrome or Edge on a "
    + "computer. Here, «Export» remains.",
  backupNone: "No folder linked.",
  backupPrompt: "The folder «{folder}» is waiting for your permission: «Resume the folder» renews "
    + "it with one click.",
  backupLinked: "Folder «{folder}» · last copy {when}.",
  backupNever: "Folder «{folder}» · no copy yet.",
  backupError: "Cannot write into the folder «{folder}» ({error}). Check that it still exists, "
    + "or choose another one.",
  savedImportedOne: "Imported one result.",
  savedImportedMany: "Imported {n} results.",
  savedProgress: "{n} of {total} · {section}",
  savedOpenReport: "See the report",
  savedResume: "Resume",
  savedPartial: "half done",
  savedRemove: "Delete",
  savedRemoveAsk: "Delete the result from {date} ({what})? This cannot be undone.",
  savedRemoveLabel: "Delete the result from {date}",
  savedPrev: "Previous",
  savedNext: "Next",
  savedPage: "Page {n} of {total}",
  savedOff: "This browser does not allow results to be kept, so the app does not keep them. Export "
    + "the file at the end, or it is lost.",
  importNotJson: "This file is not readable JSON.",
  importNotExport: "This file is not a Survey Scope export.",
  importOtherApp: "This export comes from another app.",
  importNewer: "This export comes from a newer version of the app.",
  importNothing: "There is nothing in the export to put back.",
  importOtherQuestionnaire: "This file answers a different questionnaire from the one open. If you do not have it, "
                            + "ask whoever sent you the file for it: it loads from here like the results.",
  importOtherEdition: "This file answers a different edition of the questionnaire: it cannot be "
    + "put together with these.",
  importAdded: "Added to the list.",
  importAlready: "This result was already in the list: it has been updated, not duplicated.",

  // help
  openerNameLabel: "Name of this run",
  openerNameDefault: "Questionnaire {n}",
  openerNameNote: "You can change it now or at the end. It travels inside the file you export.",
  startAdminText: "Handing it to several units — departments, offices, members? ",
  startAdminLink: "How it works",
  helpButton: "Help",
  helpTitle: "How it is used",
  helpIntro: "You can use it on your own, for your company. Or hand it to several units — "
    + "departments, offices, member companies — and collect the results into one list.",
  helpFlowTitle: "Handing it to several units",
  helpFlow1: "Decide who answers: the departments of the company, the offices of the body, the "
    + "companies you work with. One questionnaire per unit.",
  helpFlow2: "Send each of them the address of this page. No account is needed, and the answers "
    + "stay on the computer of whoever answers.",
  helpFlow3: "At the end each one names their questionnaire and exports it as JSON or CSV. They "
    + "send you the file the way they would send any attachment.",
  helpFlow4: "You load the files from «Import an exported file»: they join your list and are "
    + "searchable by name. The CSVs share the same columns, so they stack into one sheet.",
  helpCasesTitle: "Four situations",
  helpCase1Title: "A company and its departments",
  helpCase1: "Production, administration and sales answer separately. The differences between "
    + "departments say more than the average: where two units of the same company diverge, there "
    + "is a practice worth looking at.",
  helpCase2Title: "A public body and its offices",
  helpCase2: "An internal survey across offices, with the same yardstick for all. The European "
    + "obligations apply to each of them, and what is left to clarify surfaces office by office "
    + "rather "
    + "than in a single document.",
  helpCase3Title: "An incubator and its portfolio",
  helpCase3: "A picture of the cohort in an afternoon, and a second round six months later. "
    + "Comparing the two runs of the same company says more than today's score.",
  helpCase4Title: "An association and its members",
  helpCase4: "A picture of the sector, built by the people working in it. Every member is left "
    + "with three things to do, which is also a concrete reason to get back in touch.",

  helpPackTitle: "If the questions you need are different ones",
  helpPackIntro: "The two questionnaires here are templates, and they can be changed. The round is "
                 + "this one, and it all stays on your computer:",
  helpPack1: "From the first screen press «Export this questionnaire template»: out comes a file "
             + "holding the questions, the report texts and — if the template has them — the "
             + "obligations and the deep-dive.",
  helpPack2: "Open it in a text editor and change what you need. Change the key and the title too: "
             + "the key is the short name that tells your template from the others, and it ends up "
             + "inside every file the people answering send you.",
  helpPack3: "Load it back from «Import a file», the same door as the results. From that moment it "
             + "is one of the templates picked at the top, and it is removed whenever you like.",
  helpPackNote: "A template you load yourself goes through no check of ours, and that is right: it "
                + "is yours. The app only verifies that it is written so it can be opened, and if "
                + "something is missing it tells you what. The simplest way to write one is to "
                + "start from one of these two and change it a piece at a time.",
  helpLimitTitle: "What it does not do",
  helpLimit: "There is no server. Nobody sees the answers before somebody sends them: that is why "
    + "the app can be handed out without asking anything of anyone, and it means you do the "
    + "collecting, with the files that reach you.",
  helpClose: "Close",

  // questions
  progressCount: "{n} / {total}",
  progressSection: "Section {n} of {total}",
  qWhere: "{section} · question {n} of {total}",
  openerGo: "Go to the questions",
  qBack: "Back",
  qNext: "Next",
  qReview: "Review your answers",
  qResult: "See the report",
  goHome: "Your questionnaires",
  reviewKicker: "Every question",
  reviewTitle: "Review and correct",
  reviewIntro: "Every question takes you to its own screen: open it and change the answer. What "
    + "you correct stays saved.",
  reviewBack: "Back to where you were",
  reviewUnanswered: "Not answered",
  reviewSkipped: "Not asked: an earlier answer makes it pointless",
  reviewNotApplicable: "Out of the count: it does not apply to your company",
  reviewLeft: "{n} left",
  reviewLeftOne: "One left",
  reviewDone: "You have answered them all",
  reviewDeep: "The extra questions",
  reviewCompliance: "The obligations",
  reviewNotAsked: "Does not apply to you, from what you answered",
  notApplicable: "This question does not apply to my company",
  notApplicableUndo: "Answer this question instead",
  warnGo: "Go to the other question",

  // deep dive
  offerKicker: "Optional",
  offerYes: "Yes, {n} more questions",
  offerNo: "No, go to the result",

  // compliance
  clKicker: "Compliance",
  clTitle: "{n} obligations, and when each one starts",
  clIntro: "None of these rows says whether you comply: they name the obligation, the date it "
    + "starts, and where to read it. The answer you give stays yours, and goes into the file with "
    + "the rest.",
  clStale: "These rows were verified on {verified} and the verification expired on {until}. Read "
    + "them as a starting point and check the sources again: the AI Act changes.",
  clFrom: "Applies from {date}",
  clChanges: "Changes on {date}",
  clBack: "Back",
  clDone: "See the result",
  clBecauseAsked: "You answered that a customer has already asked you something about security or "
    + "data protection in the past year: these rows are the questions that will arrive.",

  // report
  rKicker: "Your picture",
  rPrint: "Print",
  rJson: "Export JSON",
  rCsv: "Export CSV",
  rAgain: "Take the questionnaire again",
  rActionsTitle: "Where to start",
  rComplianceTitle: "Where you answered no or don't know",
  rComplianceIntro: "That is {n} obligations out of {total}, each with its own date and source. "
    + "The first thing to do is work out which ones actually reach you, and who answers for each.",
  rComplianceNone: "You answered yes to every row that applies to you.",
  rOutOf: "/ 100",
  rCompareLabel: "Compare with",
  rCompareNone: "No comparison",
  rCompareWith: "Compared with «{label}», answered on {date}: {delta} on the overall score. The "
    + "numbers beside the dimensions are the difference between the two runs.",
  rActionRelated: "A low score is not a breach. These, however, are rows you answered no or don't "
    + "know to in the checklist, and they touch the same area:",
  rAppendixLabel: "Add the answers to the sheet",
  rAppendixTitle: "Your answers",
  rAppendixSkipped: "Not asked",
  rAppendixNa: "Not applicable",
  rGapsInForce: "Already in force",
  rGapsAhead: "From here on",
  rGapEnforced: "enforceable from {date}",
  rDeepTitle: "How you got there",
  rEdition: "Questionnaire edition {edition}, revision {revision}. Fingerprint {digest}.",
  rActionCompliance: "Take charge of the obligations that already carry a date",
  rActionComplianceWhy: "The other recommendations improve something. These do not: they are "
    + "obligations in force, and time passes whether you act or not.",
  rActionComplianceHow: "Go through the rows below, decide who is answerable for each one, and put "
    + "a "
    + "date on it. If you cannot answer, that is the first question to ask whoever advises you.",
  rActionComplianceEffort: "An hour to work out which ones really apply to you.",
  rActionComplianceMeasure: "Every row has a name and a date against it, and none is still "
    + "“I do not know”.",
  rDimensionLabel: "Dimension",
  rLabelLabel: "Give this questionnaire a name",
  rLabelPlaceholder: "The company name, for instance",
  rLabelNote: "It is there to help you find it again, and it goes inside the file you export. If "
    + "you send that file to somebody, write only what you want them to read.",
  savedUnnamed: "Unnamed",
  savedSearch: "Search by name or date",
  savedNoMatch: "No questionnaire with that name.",
  rCountOne: "{scored} question out of {asked}",
  rCountMany: "{scored} questions out of {asked}",
  rCountNaOne: "{na} not applicable",
  rCountNaMany: "{na} not applicable",
  rCountNone: "No question applies: this dimension does not enter the total.",

  // packs — a whole questionnaire that goes out and comes back
  askOk: "All right",
  askCancel: "Cancel",

  packExport: "Export this questionnaire template",
  packRemove: "Remove this template",
  packRemoveAsk: "Remove the template «{title}» from the list? The runs already answered stay "
                 + "in the store, and become visible again only by loading this template back: "
                 + "if you need them now, export them first.",
  packReplaceAsk: "«{title}» is already here. Replace it with this version?",
  packAdded: "Added «{title}». You will find it in the chooser at the top.",
  packReplaced: "Replaced «{title}» with this version.",
  packNotAPack: "This file is not a Survey Scope questionnaire template.",
  packWrongSchema: "This questionnaire is written in a format newer than the one this app can "
                   + "read.",
  packBadKey: "The questionnaire key is missing, or not in the required form: lower-case letters, "
              + "digits and hyphens.",
  packKeyTaken: "That key already belongs to a questionnaire the app carries. Change it in the "
                + "file, and change the title too if you need to.",
  packNoQuestionnaire: "The questionnaire is missing from the file.",
  packKeyMismatch: "The key written in the file and the one inside the questionnaire do not match.",
  packNoEdition: "The edition number is missing, or is not a whole number.",
  packNoTitle: "The questionnaire has no title in any language.",
  packNoDimensions: "The questionnaire has no dimensions.",
  packBadDimension: "A dimension has no identifier or no name.",
  packNoBands: "The questionnaire has no score bands.",
  packBadBand: "A band has no text.",
  packNoQuestions: "The questionnaire has no questions.",
  packBadQuestion: "A question has no identifier or no text.",
  packBadOptions: "A question has fewer than two options, or an option lacks whole points and text.",
  packNoReport: "The report is missing, or has no recommendations: without it the app reaches the "
                + "end of the questions with nothing to say.",
  packBadBandRange: "A band does not say which score it runs from and to, and without that the "
                    + "report would say the same thing to everybody.",
  packDuplicateQuestion: "Two questions have the same identifier, and the second would cover the "
                         + "answer to the first.",
  packGhostDimension: "A question says it belongs to a dimension that does not exist: it would be "
                      + "asked and would weigh on nothing.",
  packBadSections: "The sections are there but written wrongly: each one wants an identifier and "
                   + "the list of its questions. Remove them and the app makes one itself.",
  packSectionGhost: "A section names a question that does not exist.",
  packSectionsIncomplete: "The sections do not cover every question exactly once: the ones left "
                          + "out would never be shown.",
  packNoFrame: "The report is missing its frame or its actions, and without them the app reaches "
               + "the end of the questions and stops there.",
  savedOtherEditionAsk: "This run answers a different version of the questions. The scores you "
                        + "will see come from the file, not recomputed against these ones. Open "
                        + "it anyway?",
};

configure({ it: IT, en: EN, key: "gg.survey-scope.lang" });
