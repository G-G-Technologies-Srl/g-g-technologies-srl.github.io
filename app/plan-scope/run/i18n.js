// Copyright 2026 G&G Technologies S.r.l. — SPDX-License-Identifier: PolyForm-Shield-1.0.0

// Every word the app says, in one file, two objects with the same keys.
//
// The machinery — choosing the language, looking a key up, plurals, numbers — is in `gg/i18n.js`.
// Re-exporting it from here keeps every caller importing `./i18n.js`, and keeps `check_apps.py`
// pointed at one file per app when it compares the two key lists. That comparison is not a
// formality: a correction applied to one language only is the defect the root CLAUDE.md calls the
// most frequent in this project, and it has reached production twice.
//
// One key per line, indented by two spaces, because the check reads this file with a regular
// expression rather than running it. A key folded onto a line with another one is invisible to it.
//
// The words are the reader's, not the trade's. There is no "record", no "entity", no "sync" and no
// "item" in here — and "task" is "attività" in Italian, because the person this is for has never
// called anything a task. In English *task* is the everyday word, so there it stays.

export * from "gg/i18n.js";

import { configure } from "gg/i18n.js";

const IT = {

  // chrome
  tagline: "Progetti e scadenze, sul vostro computer",
  goHome: "Progetti",
  crumbsLabel: "Percorso",
  viewsLabel: "Come guardare il progetto",
  appMoreLabel: "Archivio e comandi",
  placesTitle: "Cartelle e copie",
  rubricaTitle: "Rubrica",
  agendaTitle: "Calendario",
  agendaHint: "Gli appuntamenti e le scadenze di tutti i progetti, mese per mese. Toccando un "
    + "giorno vuoto si prende un appuntamento.",
  agendaEmpty: "Questo mese non ha niente in programma.",
  agendaProject: "Agenda",
  agendaMade: "L'appuntamento sta in «Agenda», con quello che non appartiene a un progetto.",
  peopleTitle: "Chi ci lavora",
  propKind: "tipo",
  propColour: "colore",
  propDate: "data",
  propTime: "ora",
  propWith: "con",
  propWhere: "dove",
  propChannel: "canale",
  meetingKind: "incontro",
  newMeeting: "Appuntamento",
  newNote: "Nota",
  kindAppointment: "Appuntamento",
  kindWhenAt: "{day} alle {time}",
  kindRecord: "Incontro del {day}",
  kindRecordAs: "{what} del {day}",
  kindWith: "con",
  meetingUnfold: "Modifica i dettagli",
  meetingFold: "Chiudi i dettagli",
  meetTitle: "Un appuntamento",
  meetWhat: "Di cosa si tratta",
  meetDate: "Il giorno",
  meetTime: "L'ora, se c'è",
  meetWith: "Con chi",
  meetWhere: "Dove",
  meetWhereHint: "Un indirizzo, o il link della web-call",
  meetOk: "Segna l'appuntamento",
  meetWithMany: "Più nomi, separati da virgola",
  meetTodayHint: "Senza ora, un incontro di oggi vale come nota: non compare fra le scadenze e non "
    + "suona. Indicando l'ora resta davanti fino a quel momento.",
  personWriteTo: "Scrivere una email a {who}",
  personCallTo: "Chiamare {who}",
  contactsMadeOne: "«{name}» è in rubrica, da completare.",
  contactsMade: "{n} persone nuove in rubrica.",
  propOpenPerson: "Apri la scheda in rubrica",
  propPickPerson: "+ persona…",
  meetNew: "+ Nuovo appuntamento",
  meetEditTitle: "L'appuntamento",
  meetSave: "Salva",
  meetOpen: "Apri le note",
  meetTrash: "Elimina",
  meetSaved: "Appuntamento aggiornato",
  meetingTitle: "Incontro del {date}",
  noteChannelAsk: "Com'è avvenuto?",
  noteChannel_call: "Telefonata",
  noteChannel_meeting: "Incontro",
  noteChannel_email: "Email",
  noteChannel_message: "Messaggio",
  noteTitle_call: "Telefonata del {date}",
  noteTitle_meeting: "Incontro del {date}",
  noteTitle_email: "Email del {date}",
  noteTitle_message: "Messaggio del {date}",
  meetingSet: "Appuntamento segnato: {when}.",
  meetingHint: "Qui va quello che vi siete detti. Un'attività del progetto si crea dal menu «/», e "
    + "resta collegata alla sua riga.",
  boxesToPlan: "Porta le caselle nel piano",
  boxesNone: "Nessuna casella da portare: le righe che cominciano con «- [ ]» diventano attività.",
  boxesDone: "{n} attività nel piano.",
  boxesDoneOne: "Un'attività nel piano.",
  meetingWhere: "In quale progetto?",
  peopleAll: "Rubrica →",
  peopleNone: "Ancora nessuno. Scrivi un nome qui sotto, o assegna un'attività a qualcuno: comparirà qui.",
  peopleAdd: "Nome di una persona",
  peopleAddDo: "Aggiungi",
  peopleHint: "Scrivendo le prime lettere compaiono le persone già in rubrica.",
  peopleRole: "Aggiungi il ruolo",
  peopleRemove: "Togli",
  peopleAddToBook: "Aggiungi alla rubrica",
  peopleAdded: "«{name}» lavora a questo progetto.",
  peopleRemoved: "«{name}» non lavora più a questo progetto. La sua scheda resta in rubrica.",
  contactsCsv: "Foglio di calcolo",
  contactsVcf: "vCard",
  rubricaHint: "Le persone con cui si lavora, una volta sola per tutti i progetti. Una scheda si può "
    + "aggiungere qui, o nasce da sé la prima volta che un nome compare su un'attività.",
  rubricaSearch: "Cerca una persona",
  rubricaEmpty: "Ancora nessuno. La prima persona nasce da qui, o dal nome scritto su un'attività.",
  rubricaIn: "in {n} progetti",
  rubricaInOne: "in un progetto",
  rubricaNowhere: "in nessun progetto",
  newPerson: "Nuova persona",
  newPersonAsk: "Come si chiama?",
  personMaybe: "«{name}» è una persona che è già in rubrica?",
  personMaybeIn: "Nella pagina «{page}»: «{name}» è una persona che è già in rubrica?",
  personMaybeNew: "«{name}» è un'altra persona",
  personName: "Nome",
  personCompany: "Azienda",
  personRole: "Ruolo",
  personEmail: "Email",
  personPhone: "Telefono",
  personNotes: "Note",
  personNotesHint: "Per esempio: preferisce essere chiamata dopo le 17.",
  personPrivacy: "Questi dati restano qui. Condividendo un progetto viaggiano solo il nome e il "
    + "ruolo che ha in quel progetto: recapiti e note non escono da questo computer.",
  personTrash: "Sposta nel cestino",
  personTrashAsk: "Sposto «{name}» nel cestino. I progetti in cui lavora continuano a dire il suo "
    + "nome, e gli incontri restano dove sono. Vado avanti?",
  personTrashed: "«{name}» è nel cestino.",
  personProjectsTitle: "Dove lavora",
  personProjectsNone: "Non è ancora in nessun progetto.",
  personAheadTitle: "Prossimi appuntamenti",
  personMeetingsTitle: "Cosa vi siete detti",
  personMeetingsNone: "Nessun incontro che la nomini. Una pagina con «con: {name}» in testa compare qui.",
  personTasksTitle: "Come eravate rimasti",
  personTasksNone: "Nessuna attività aperta assegnata a lei.",
  personAddWhere: "In quale progetto?",
  personAddWhereNone: "Lavora già a tutti i progetti presenti.",
  personJoined: "Adesso lavora a «{project}».",
  personLeft: "Non lavora più a «{project}». La sua scheda resta in rubrica.",
  personNoName: "Persona senza nome",
  taskUntitled: "Attività senza titolo",
  cardDoc: "Il documento",
  cardDocShort: "Documento",
  cardDocMake: "Aggiungi un documento",
  cardDocOff: "Stacca",
  cardDocOpenOne: "Apri il documento",
  cardDocHint: "Per quello che nelle note non ci sta: allegati, immagini, sottopagine. È una pagina "
    + "del progetto, e si scrive come le altre.",
  cardDocWhich: "Quale documento?",
  cardDocNew: "Una pagina nuova",
  cardDocOk: "Aggancia",
  cardDocGone: "Documento staccato da «{name}»",
  cardFrom: "Citata in",
  cardFromOpen: "Apri la pagina",
  cardFromUse: "Usa come documento",
  cardDocOwn: "Aggiungine uno proprio",
  cardDocInherited: "È il documento di «{name}», l'attività principale.",
  cardDocLinked: "«{name}» è il documento dell'attività",
  copyTaskOpen: "(attività aperta)",
  copyTaskDone: "(attività fatta)",
  copyTaskGone: "(attività eliminata)",
  pageTaskOf: "Documento dell'attività",
  pageTaskOpen: "Apri l'attività",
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
    + "cancellarli, quindi conviene prima un «Backup di tutto».",
  removalMac: "Per toglierla: nel Finder, trascinatela nel Cestino dalla cartella Applicazioni della "
    + "vostra cartella personale. L'app aggiunta al Dock tiene dati propri, separati da quelli di "
    + "Safari: rimuoverla può cancellarli, quindi conviene prima un «Backup di tutto».",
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
  bootStep_folders: "il collegamento alle cartelle condivise",
  versionUpToDate: "v{version} · aggiornata",
  installButton: "Installa",
  searchLabel: "Cerca in tutti i progetti",
  searchTitle: "Cerca",
  searchEmpty: "Niente con queste parole.",
  searchHint: "Frecce per scegliere, Invio per aprire. Da ovunque: Ctrl+K",
  installHint: "Per installarla: «Condividi» — in iOS 26 dal pulsante ⋯ accanto all'indirizzo — "
    + "poi «Aggiungi alla schermata Home».",
  installMac: "Per installarla: menu File di Safari, poi «Aggiungi al Dock…».",

  // ---- Installation, from the ⋯ menu and the welcome: always reachable, because the invitation
  // in the bar appears only when the browser offers it (27 October 2026).
  installTitle: "Installazione",
  installNow: "Installa l'app",
  installGuide: "Guida all'installazione",
  installGuideUrl: "/app/installare/",
  folderGuideUrl: "/app/installare/#collegare-una-cartella",
  installClose: "Chiudi",
  installStateInstalled: "L'app è installata su questo dispositivo: si apre dalla sua icona, in una "
    + "finestra propria, e funziona anche senza connessione.",
  installStateReady: "L'app si può installare: si aprirà dalla sua icona, in una finestra propria, e "
    + "funzionerà anche senza connessione.",
  installStateChromium: "Per installarla: l'icona di installazione all'estremità destra della barra "
    + "degli indirizzi oppure, nel menu del browser, la voce «Installa…».",
  installStateSafariMac: "Per installarla: menu File di Safari, poi «Aggiungi al Dock…», da macOS "
    + "Sonoma. L'app aggiunta al Dock tiene dati propri, separati da quelli di Safari: i progetti "
    + "iniziati qui si portano nell'app con «Backup di tutto» e «Importa un progetto».",
  installStateIos: "Per installarla: in Safari, «Condividi» (in iOS 26 dal pulsante ⋯), poi "
    + "«Aggiungi alla schermata Home». L'app installata tiene dati propri, separati da quelli di "
    + "Safari: i progetti iniziati qui si portano nell'app con «Backup di tutto» e «Importa un "
    + "progetto».",
  installStateAndroid: "Per installarla: menu ⋮ di Chrome, poi «Installa app» o «Aggiungi a schermata "
    + "Home».",
  installStateFirefox: "Firefox su computer non installa le applicazioni web. Con Chrome o Edge l'app "
    + "si installa e tiene da sola una copia di tutto in una cartella.",
  installStateOther: "Questo browser non indica come installare l'app: la guida descrive i passaggi "
    + "per Chrome, Edge e Safari.",
  backToPage: "Torna alla scheda",
  sourceLabel: "Codice sorgente",
  errorTitle: "Qualcosa non ha funzionato",
  errorText: "Ricarica la pagina. Se succede di nuovo, il lavoro è comunque al suo posto.",
  retry: "Ricarica",
  noStoreTitle: "Questo browser non può ricordare niente",
  noStore: "Questa è una finestra privata, oppure il browser ha lo spazio dati disattivato. "
    + "L'app si può usare, ma quello che si scrive sparisce chiudendola: conviene esportare "
    + "prima di chiuderla.",

  // home
  homeTitle: "I vostri progetti",
  newProject: "Nuovo progetto",
  projectNameLabel: "Come si chiama",
  projectNamePlaceholder: "Fiera di settembre",
  projectDateLabel: "Una data da tenere d'occhio, se ce n'è una",
  projectDateKeyHint: "Come si chiama (consegna, fiera…)",
  projectDateHint: "Il giorno",
  propDateDefault: "data",
  propMarkDate: "Fai di questa la data del progetto",
  createProject: "Crea il progetto",
  cancelProject: "Lascia stare",
  folderTitle: "Le cartelle per lavorare in due",
  folderHint: "Ogni progetto va nella cartella scelta: uno da un cliente, un altro da un altro, e "
    + "quelli che non si condividono restano qui e basta. Una cartella dentro Dropbox, OneDrive, "
    + "Google Drive o SharePoint porta il progetto a chi ce l'ha, e riporta indietro il suo lavoro.",
  folderWho: "Come vi chiamate",
  folderNote: "Il nome compare sulle copie che restano quando due persone cambiano la stessa pagina. "
    + "Funziona con Chrome o Edge sul computer.",
  folderList: "Le cartelle già usate",
  folderEmpty: "Ancora nessuna cartella. Aggiungine una per condividerci un progetto, oppure apri "
    + "quella che vi ha mandato qualcuno.",
  folderAdd: "Aggiungi una cartella…",
  folderOpen: "Apri una cartella condivisa…",
  folderOpenOne: "Apri",
  folderNewNote: "I progetti indentati qui sotto stanno nelle vostre cartelle e in quest'app ancora "
    + "no. Aprili quando servono: niente entra da solo.",
  folderForget: "Dimentica",
  folderResumeOne: "Riprendi",
  folderResume: "Riprendi la cartella",
  folderSeeAll: "Vedi le cartelle",
  folderHere: "qui c'è anche la vostra copia",
  folderIsProject: "la cartella è il progetto",
  folderNothingIn: "ancora nessun progetto qui dentro",
  folderMore: "e altri {n}",
  folderToOpenOne: "uno da aprire",
  folderToOpenMany: "{n} da aprire",
  folderForgetAsk: "Tolgo «{folder}» dall'elenco. I file restano dove sono; i progetti che stanno "
    + "lì dentro smettono di essere condivisi. Vado avanti?",
  folderLinkedOne: "Condiviso in una cartella · a nome di {who} · letta alle {time}",
  folderLinkedMany: "Condivisi in {n} cartelle · a nome di {who} · lette alle {time}",
  folderNeverRead: "Condivisi in {n} cartelle · a nome di {who} · non ancora lette",
  folderPrompt: "Aspettano il vostro permesso: {names}. Riprendile una volta ricordando la scelta, "
    + "oppure installa l'app: allora il browser non lo chiede più.",
  whoAsk: "Come vi chiamate? Il nome lo vede chi apre le cartelle condivise.",
  folderAdded: "Cartella aggiunta. Adesso ci si può condividere un progetto.",
  folderError: "La cartella non si legge o non si scrive: {error}",
  shareWhere: "In quale cartella lo metto?",
  shareOther: "Un'altra cartella…",
  projectCopyOf: "{name} (seconda copia)",
  openedCopy: "«{name}» è arrivato. Di «{other}» qui c'era già una copia: restano due progetti "
    + "separati, e quello che c'era non è stato toccato.",
  opened: "«{name}» è arrivato. Da adesso si aggiorna da solo.",
  openedNothing: "In questa cartella non c'è un progetto di Plan Scope.",
  sharedToggle: "Condiviso nella cartella",
  sharedAdrift: "Risulta condiviso, ma non c'è nessuna cartella dove scriverlo: da qui non esce "
    + "niente. Succede ai progetti condivisi prima della 4.0, quando la cartella era una sola.",
  sharedFix: "Scegli dove",
  sharedOff: "Spunta per scriverlo in una cartella: l'app chiede quale. Da lì in poi si salva da solo, "
    + "a ogni modifica: non c'è niente da premere.",
  sharedSoon: "Viene scritto nella cartella «{folder}» fra pochi secondi.",
  sharedWriting: "In scrittura nella cartella «{folder}»…",
  sharedOn: "Nella cartella «{folder}», sottocartella «{sub}» · scritto alle {time} · si aggiorna da solo a ogni modifica, entro pochi secondi.",
  sharedOnSelf: "Nella cartella «{folder}» · scritto alle {time} · si aggiorna da solo a ogni modifica, entro pochi secondi.",
  sharedNow: "Da adesso si salva da solo nella cartella, a ogni modifica.",
  pulled: "«{name}» aggiornato da {who}: {added} in più, {changed} aggiornate, {conflicts} da confrontare",
  pulledTrashed: "«{name}» è nel cestino: ce l'ha messo {who}, e vale anche per la vostra copia.",
  folderGone: "La cartella di «{name}» non c'è più: il progetto resta qui, ma non è più condiviso.",

  // ---- la cartella locale: la copia di tutto, scritta dall'app invece che da chi si ricorda
  backupTitle: "Copia automatica in una cartella",
  backupHint: "Scelta una cartella, l'applicazione vi scrive da sola tutto quello che c'è qui: gli "
    + "stessi dati di «Backup di tutto», più le immagini delle pagine. Da lì in poi si aggiorna a "
    + "ogni modifica, e non c'è niente da premere.",
  backupNote: "Tiene anche una copia al giorno degli ultimi trenta giorni, così una modifica sbagliata "
    + "si riprende da com'era ieri. Se la cartella sta dentro Dropbox, iCloud o OneDrive, la copia "
    + "arriva da sé sugli altri vostri computer. Questa è la copia personale: per lavorare in due c'è "
    + "la cartella condivisa, che è un'altra cosa.",
  backupPick: "Scegli la cartella…",
  // The explanation beside the folder: why the permission lapses, and the way back when the
  // saved link stops working (1 December 2026).
  backupHelpTitle: "L'autorizzazione del browser sulla cartella, e come ripristinarla",
  backupHelpWhy: "Il browser consente all'applicazione di scrivere nella cartella solo con "
    + "un'autorizzazione esplicita. Con l'applicazione aperta in una scheda, l'autorizzazione "
    + "scade quando si chiudono tutte le sue finestre: alla riapertura «Riprendi la cartella» "
    + "la rinnova con un clic. Se il browser propone «Consenti a ogni visita», l'autorizzazione "
    + "resta valida anche per le aperture successive. Con l'applicazione installata, Chrome ed "
    + "Edge in genere la conservano senza chiederla di nuovo.",
  backupHelpSign: "Finché l'autorizzazione manca, nella cartella non arriva nessuna copia: la riga qui "
    + "sopra lo indica, e lo ricorda anche la riga sotto l'elenco dei progetti.",
  backupHelpFixIntro: "Il collegamento salvato può anche smettere di funzionare, per esempio dopo un "
    + "aggiornamento del browser: «Riprendi la cartella» non apre nessuna richiesta, oppure la "
    + "riga indica che il browser non risponde più. In questo caso la cartella si ricollega in "
    + "tre passaggi, senza perdere niente:",
  backupHelpFix1: "«Scollega la cartella». L'applicazione dimentica soltanto il collegamento: i file nella "
    + "cartella restano dove sono.",
  backupHelpFix2: "«Scegli la cartella…» e la stessa cartella di prima. Alla richiesta del browser si "
    + "consente la modifica, scegliendo «Consenti a ogni visita» se è proposto.",
  backupHelpFix3: "Alla domanda sulle copie già presenti, «Scrivi nella cartella quello che c'è qui»: i "
    + "dati nell'applicazione sono i più recenti. «Riporta qui la copia più recente» "
    + "sostituisce i dati attuali con quelli della copia, e serve solo per tornare a una "
    + "versione precedente.",
  // `biz/folder.js` says `stale` when the browser stopped answering about the saved folder.
  backupStale: "Chrome non risponde più alle richieste di permesso per la cartella «{folder}». "
    + "Sceglietela di nuovo con «Scegli la cartella…»: i file restano dove sono, e l'applicazione "
    + "chiede che cosa fare delle copie che trova.",
  folderStale: "Chrome non risponde più alle richieste di permesso per la cartella «{folder}». "
    + "Toglietela con «Dimentica» e aggiungetela di nuovo: i file restano dove sono.",
  backupResume: "Riprendi la cartella",
  backupUnlink: "Scollega la cartella",
  backupUnlinkAsk: "L'app smette di scrivere nella cartella. I file che ci sono restano dove sono. "
    + "Vado avanti?",
  backupUnavailable: "Questo browser non consente di scrivere in una cartella: serve Chrome o "
    + "Edge sul computer. Qui resta «Backup di tutto», nel menu ⋯, che produce lo stesso file.",
  backupNone: "Nessuna cartella collegata.",
  backupPrompt: "La cartella «{folder}» aspetta il vostro permesso: «Riprendi la cartella» lo "
    + "rinnova con un clic. Con l'applicazione installata il browser in genere non lo chiede più.",
  backupLinked: "Cartella «{folder}» · ultima copia {when}.",
  backupNever: "Cartella «{folder}» · la prima copia arriva alla prossima modifica.",
  backupError: "La cartella «{folder}» risponde {error}. Controlla che esista ancora, o scegline "
    + "un'altra.",
  backupDone: "Cartella collegata. Da adesso la copia si scrive da sola.",
  backupChoose: "Scegli cosa fare",
  backupHeld: "La cartella «{folder}» teneva già delle copie: non ci è stato scritto niente. Scegli se "
    + "riportare quello che c'è o scriverci quello che c'è qui.",
  backupHeldStill: "Nella cartella non è stato scritto niente. La scelta si può fare in qualsiasi "
    + "momento.",
  backupFoundAsk: "Questa cartella tiene già {n} copie, la più recente del {when}. "
    + "Cosa faccio?",
  backupFoundRestore: "Riporta qui la copia più recente",
  backupFoundMine: "Scrivi nella cartella quello che c'è qui",
  backupCopies: "Le copie nella cartella",
  backupCopiesNone: "La prima copia arriva appena la cartella è collegata.",
  backupCopyLatest: "Copia corrente",
  backupRestore: "Riporta questa",
  backupRestoreAsk: "Riporto l'archivio com'era in questa copia. Quello che c'è adesso nell'app "
    + "viene sostituito, e non si torna indietro. Vado avanti?",
  backupRestoreDone: "Archivio riportato: {records} record e {images} immagini.",
  backupRestoreFail: "La copia resta com'è: {reason}",
  backupNoFolder: "Nessuna cartella collegata.",
  backupNoPermission: "La cartella aspetta il vostro permesso: riprendetela con «Riprendi la cartella» e riprovate.",
  backupCopyGone: "Questa copia non è più nella cartella.",
  logTitle: "Dalla cartella",
  logLine: "{who}: {added} in più, {changed} aggiornate, {conflicts} da confrontare",
  logPages: " — {titles}",
  logTrashed: "{who} l'ha messo nel cestino",
  dropFolder: "Elimina la cartella condivisa",
  dropTitle: "Eliminare la cartella condivisa?",
  dropTextSelf: "Smetto di seguire la cartella «{folder}». La cartella non si tocca: è di chi ve l'ha "
    + "condivisa, e il lavoro che sta qui resta qui. Il progetto smette di aggiornarsi da solo.",
  dropText: "«{folder}» sparisce dalla cartella condivisa, per tutti. Qui il progetto resta dov'è; da chi "
    + "ce l'ha resta, ma smette di essere condiviso. Non c'è un annulla.",
  dropConfirm: "Elimina la cartella",
  dropped: "Cartella eliminata.",
  todayTitle: "In programma",
  todayCalendar: "Tutto il calendario",
  homeSortLabel: "Ordina per",
  homeSortRecent: "Ultima modifica",
  homeSortDue: "Scadenza",
  homeSortName: "Nome",
  homeViewLabel: "Vista",
  homeViewCards: "Schede",
  homeViewList: "Elenco",
  meetingOne: "1 incontro",
  meetingMany: "{n} incontri",
  cardEdited: "Modificata",
  cardCreated: "Creato {when}",
  cardEmpty: "Ancora vuoto. Si comincia da una pagina o da un'attività.",
  cardMore: "+ altre {n}",
  cardFirstPage: "Scrivi la prima pagina",
  cardFirstTask: "Aggiungi un'attività",
  cardShared: "Condiviso",
  cardNoTasks: "nessuna attività",
  agoNow: "adesso",
  agoMinutes: "{n} min fa",
  agoHour: "un'ora fa",
  agoHours: "{n} ore fa",
  agoYesterday: "ieri",
  agoDays: "{n} giorni fa",
  pinAdd: "Metti in evidenza",
  pinRemove: "Togli dall'evidenza",
  projectSearch: "Cerca un progetto",
  projectsNoName: "Nessun progetto con questo nome.",
  archivedShow: "Archiviati · {n}",
  archivedTitle: "Archiviati",
  archivedBadge: "Archiviato",
  archiveProject: "Archivia",
  unarchiveProject: "Riporta fra i progetti",
  archivedDone: "«{name}» è fra gli archiviati.",
  unarchivedDone: "«{name}» è di nuovo fra i progetti.",
  treeFromTemplate: "Da un modello…",
  pageTplAsk: "Da quale modello?",
  pageTpl_minutes: "Verbale di riunione",
  pageTpl_brief: "Brief",
  pageTpl_checklist: "Checklist",
  pageTplBody_minutes: "## Presenti\n\n- \n\n## Punti discussi\n\n- \n\n## Decisioni\n\n> [!decisione]\n> entro:\n\n## Prossimi passi\n\n- [ ] \n",
  pageTplBody_brief: "## Obiettivo\n\nUna frase: che cosa deve essere vero alla fine.\n\n## Per chi\n\n- \n\n"
    + "## Vincoli\n\n- \n\n## Che cosa si consegna\n\n- \n",
  pageTplBody_checklist: "## Prima\n\n- [ ] \n\n## Durante\n\n- [ ] \n\n## Dopo\n\n- [ ] \n",
  outlineTitle: "In questa pagina",
  wordOne: "1 parola",
  wordMany: "{n} parole",
  readMinutes: "{n} min di lettura",
  lastContact: "ultimo contatto {when}",
  agoToday: "oggi",
  meetRepeat: "Si ripete",
  propRepeat: "ripete",
  repeat_none: "Non si ripete",
  repeat_week: "Ogni settimana",
  repeat_fortnight: "Ogni 2 settimane",
  repeat_month: "Ogni mese",
  todayEmpty: "Niente in programma questa settimana. Buona giornata.",
  dueLateTitle: "In ritardo",
  dueTodayTitle: "Oggi",
  dueTomorrowTitle: "Domani",
  dueLaterTitle: "Prossimi giorni",
  homeEmpty: "Il primo progetto comincia qui. Dagli un nome: il resto si aggiunge strada facendo.",
  importProject: "Importa un progetto",
  backupAll: "Backup di tutto",
  openTrash: "Cestino",
  storageUsed: "Spazio usato: {size}",
  storageTight: "Lo spazio sta per finire. Conviene esportare i progetti importanti.",
  projectProgress: "{done} di {total}",
  projectLate: "{n} in ritardo",
  projectDueWeek: "{n} in scadenza",
  eventIn: "fra {n} giorni",
  eventToday: "è oggi",
  eventPast: "passata da {n} giorni",
  eventTomorrow: "domani",

  // project
  projectUntitled: "Progetto senza nome",
  dueLate: "in ritardo",
  dueToday: "oggi",
  dueTomorrow: "domani",
  docsTitle: "Documenti",
  planTitle: "Piano",
  // the project dashboard
  nowTitle: "Cosa serve adesso",
  nowGo: "Tutto il piano →",
  nowHigh: "Priorità alta",
  nowBlocked: "Bloccata",
  nowDecide: "Da decidere",
  byDay: "entro {date}",
  inDays: "fra {n} giorni",
  nowNotesEmpty: "{title}: le note sono ancora vuote",
  nowWaits: "aspetta: {title}",
  nowFrom: "da: {title}",
  decideDo: "Segna la scelta",
  notesWrite: "Scrivi le note",
  nowCountLate: "{n} in ritardo",
  nowCountToday: "{n} oggi",
  nowCountDecide: "{n} da decidere",
  nowCountHigh: "{n} a priorità alta",
  nowCountBlockedOne: "1 bloccata",
  nowCountBlocked: "{n} bloccate",
  nowCountStalledOne: "1 ferma",
  nowCountStalled: "{n} ferme",
  nowStalledSince: "ferma, {when}",
  nowStalledIn: "In «{column}», senza notizie da allora",
  nowStalledLast: "Ultima voce: «{text}»",
  nowStalledWrite: "Aggiungi una voce",
  diaryTitle: "Cosa è successo",
  diaryCountOne: "una voce nel diario",
  diaryCount: "{n} voci nel diario",
  diaryOpenTask: "Apri il diario di «{title}»",
  diaryAll: "Altre {n} ↓",
  weekCopy: "Copia la settimana",
  weekCopied: "Il riepilogo della settimana è negli appunti.",
  weekRange: "cosa è stato fatto dal {from} al {to}",
  weekMeetings: "Incontri",
  weekWith: "con {name}",
  diaryLess: "Solo le prime ↑",
  nowCountNotesOne: "1 nota da scrivere",
  nowCountNotes: "{n} note da scrivere",
  nowMore: "Altre {n} ↓",
  nowLess: "Solo le prime ↑",
  nowStart: "Il progetto è vuoto. Qui compariranno scadenze, ritardi, decisioni e note da scrivere.",
  nowStartTask: "+ La prima attività",
  nowStartMeeting: "+ Un appuntamento",
  nowStartPage: "+ Il brief",
  nowQuiet: "Tutto in regola.",
  nowQuietNext: "Prossima scadenza: «{title}», {date}.",
  planCount: "{done} di {total} fatte",
  planMilestone: "Prossima milestone",
  planBeforeOne: "prima, 1 attività aperta",
  planBefore: "prima, {n} attività aperte",
  planBeforeNone: "niente di aperto prima",
  weeksTitle4: "Le prossime quattro settimane",
  weeksTitle2: "Le prossime due settimane",
  weeksMilestone: "milestone",
  weeksMeeting: "incontro",
  weeksEmpty: "Niente con una data in queste settimane.",
  nowBriefTitle: "Brief",
  weeksUndatedOne: "1 attività senza data non compare qui.",
  weeksUndated: "{n} attività senza data non compaiono qui.",
  metTitle: "Incontri recenti",
  metGo: "Tutti gli incontri →",
  metEmpty: "Nessun incontro ancora. Un appuntamento, passato il suo momento, diventa il posto delle note.",
  metNoNotes: "Nessuna nota.",
  metDecisionOne: "1 decisione aperta",
  metDecisions: "{n} decisioni aperte",
  metBoxes: "come siamo rimasti: {done} di {total} fatte",
  nextTitle: "Il prossimo incontro",
  nextGo: "Calendario →",
  nextEmpty: "Nessun appuntamento in programma.",
  nextWith: "con {who}",
  rowOpenProject: "Apri il progetto «{name}»",
  nextTalk: "Da discutere",
  nextTalkWith: "Da discutere con {who}",
  nextLast: "L'ultima volta, {date}:",
  nextOpen: "Apri le note",
  decisionsTitle: "Decisioni",
  decisionsEmpty: "Nessuna decisione. In una pagina, «/» e poi «Decisione»: la domanda, e sotto «entro:» con il giorno.",
  decisionOpen: "Aperta",
  decisionMade: "Presa",
  decisionBy: "aperta · entro {date}",
  decisionChoice: "scelta: {choice}",
  decisionChoiceKey: "scelta",
  decisionDecidedKey: "decisa",
  decidePrompt: "«{question}»: che cosa si è deciso?",
  decideOk: "Segna",
  decided: "Decisione presa: {choice}",
  waitingTitle: "Aspettiamo",
  waitingHolds: "ferma {titles}",
  waitingDue: "prevista {date}",
  changePage: "Pagina",
  changePageNew: "Nuova pagina",
  tickedDone: "«{name}» segnata come fatta",
  personOpenOne: "1 aperta",
  personOpen: "{n} aperte",
  personOpenNone: "nessuna attività aperta",
  personLate: "{n} in ritardo",
  personBlockedOne: "1 bloccata",
  personBlocked: "{n} bloccate",
  personLastToday: "sentita oggi",
  personLastYesterday: "sentita ieri",
  personLast: "ultimo contatto {when}",
  pagePlaceholder: "Titolo della pagina",
  addPage: "Aggiungi",
  pagesEmpty: "Nessuna pagina. Il brief è di solito la prima.",
  taskPlaceholder: "Cosa c'è da fare?",
  taskPlaceholderShort: "Nuova attività",
  calNewTask: "Cosa c'è da fare il {day}?",
  calDayAsk: "Il {day}: che cosa si segna?",
  calDayTask: "Un'attività",
  calDayMeeting: "Un appuntamento",
  addTask: "Aggiungi",
  tasksEmpty: "Nessuna attività. Basta il titolo: la data si mette dopo.",
  taskDone: "Fatto",
  taskUndone: "Da fare",
  removeTask: "Sposta nel cestino",
  removePage: "Sposta nel cestino",
  renamePage: "Rinomina la pagina",
  renamePagePrompt: "Come si chiama la pagina?",
  newSubpage: "Nuova sottopagina qui dentro",
  newSubpagePrompt: "Come si chiama la sottopagina?",
  newSibling: "Nuova pagina accanto",
  newPagePrompt: "Come si chiama la pagina?",
  treeAddPage: "+ Pagina",
  pageMoved: "Pagina spostata",
  movePageUnder: "Sposta sotto…",
  movePagePrompt: "Dove va questa pagina?",
  movePageTop: "Al livello base",
  movePageUp: "Sposta su",
  movePageDown: "Sposta giù",
  treeAddSubpage: "+ Sottopagina di questa",
  pageTitleHint: "Il titolo si cambia qui: scrivici sopra.",
  emptyProject: "Svuota il progetto",
  emptiedProject: "«{name}» svuotato: pagine e attività sono nel cestino",
  // I nomi delle tre colonne di partenza. Sono **dati**, non etichette: appena il progetto esiste
  // appartengono a chi lo tiene, che può rinominarle. Per questo si traducono al momento della
  // creazione e non al momento del disegno — un progetto che cambia i nomi delle colonne quando
  // qualcun altro lo apre in un'altra lingua non è più il suo progetto.
  column_todo: "Da fare",
  column_doing: "In corso",
  column_done: "Fatto",
  viewKanban: "Bacheca",
  viewCalendar: "Calendario",
  viewTimeline: "Timeline",
  planMoreLabel: "Altro sul piano",
  pasteOpen: "Incolla un elenco di attività",
  pasteTitle: "Incolla un elenco",
  pasteHint: "Una riga, un'attività. «@2026-09-20» è la scadenza, «@Giulia» chi se ne occupa, "
    + "«#stampa» un tag, un «!» in fondo la priorità alta, «?7» il ricontrollo fra sette giorni e "
    + "«+Rossi» un contatto della rubrica. I trattini e le caselle degli elenchi "
    + "vanno bene così.",
  pasteCount: "{n} attività pronte",
  pasteNone: "Nessuna riga da leggere.",
  pasteAdd: "Aggiungi alla bacheca",
  pasted: "{n} attività aggiunte",
  copyForAssistant: "Copia per un assistente AI",
  copied: "Copiato. Incollalo nel vostro assistente: le attività che restituisce si incollano nella "
    + "bacheca.",
  copyFailed: "Il browser non ha permesso la copia.",
  copyPageLead: "Queste sono le note di un progetto, in Markdown. Leggile e rispondi a quello che ti "
    + "chiedo qui sotto. Se ti chiedo delle attività, scrivile una per riga, con la scadenza come "
    + "@AAAA-MM-GG e i tag come #parola.",
  copyPlanLead: "Questo è il piano di un progetto: le attività, con colonna, scadenza e responsabile. "
    + "Leggilo e rispondi a quello che ti chiedo qui sotto. Se ti chiedo delle attività nuove, "
    + "scrivile una per riga, con la scadenza come @AAAA-MM-GG e i tag come #parola.",
  exportIcs: "Esporta come calendario (.ics)",
  exportCsv: "Esporta le attività in CSV",
  exportHtml: "Esporta come pagina web",
  printPage: "Stampa o salva in PDF",
  printHint: "Il PDF lo fa il browser: nella finestra di stampa scegli «Salva come PDF».",
  cardIcs: "Aggiungi al calendario (.ics)",
  cardGoogle: "Apri in Google Calendar",
  calendarCopy: "È una copia: quello che si cambia nel calendario non torna qui.",
  icsNone: "Nessuna attività con una data.",
  csvColumn: "Colonna",
  csvTags: "Tag",
  csvDone: "Fatto",
  boardEmptyColumn: "Nessuna attività",
  htmlFooter: "Da Plan Scope, {date}. I dati restano sul computer di chi li ha scritti.",
  tlNoDate: "Senza data",
  tlEmpty: "Nessuna attività, per ora. Aggiungine una dalla bacheca e comparirà qui.",
  zoomOut: "Vedi più giorni",
  zoomIn: "Vedi più da vicino",
  filtersOpen: "Filtri",
  filtersClear: "Togli i filtri",
  filterTag: "Tag",
  filterAssignee: "Assegnatario",
  filterNoTag: "Senza tag",
  filterNoAssignee: "Senza assegnatario",
  columnAdd: "Aggiungi una colonna",
  columnNew: "Nuova colonna",
  columnRename: "Rinomina",
  columnRemove: "Togli la colonna (solo se vuota)",
  columnRenamePrompt: "Come si chiama la colonna?",
  columnMoveTo: "Le attività che c'erano vanno in questa colonna:",
  columnMoveOk: "Togli la colonna",
  taskMoved: "Attività spostata",
  cardTitle: "Attività",
  cardTitlePlaceholder: "Titolo dell'attività",
  countChecklist: "Checklist: spuntate {done} su {all}",
  countSubtasks: "Sottoattività: completate {done} su {all}",
  fieldTitle: "Titolo",
  fieldNotes: "Note",
  fieldStart: "Comincia il",
  fieldEnd: "Scade il",
  fieldPriority: "Priorità",
  fieldAssignee: "Chi se ne occupa",
  fieldTags: "Tag, separati da una virgola",
  fieldChecklist: "Checklist",
  fieldBlocked: "Aspetta che finisca",
  fieldMilestone: "È un traguardo",
  // Le tre cose che cambiano davvero, e nessun'altra: sulla linea del tempo diventa un rombo su un
  // giorno solo invece di una barra da trascinare, sulla bacheca e sul calendario porta un
  // cartellino, e spuntarlo fa partire i coriandoli. Verificate nel codice prima di scriverle.
  fieldMilestoneHint: "Una data che conta. Sulla linea del tempo diventa un rombo su un giorno "
    + "solo invece di una barra, sulla bacheca e sul calendario porta un cartellino «Traguardo», "
    + "e, una volta spuntata, l'app lo celebra.",
  cardListsHint: "Una sottoattività è una carta vera, con la sua data e il suo responsabile, e "
    + "compare sulla bacheca. Una voce di checklist resta qui dentro.",
  checklistAdd: "Aggiungi una voce",
  checklistPlaceholder: "Cosa manca?",
  // Il diario di un'attività: che cosa è stato fatto, giorno per giorno. «Diario» qui ha un solo
  // significato — l'agenda si chiama «Agenda» — e lo tiene in tutta l'app.
  cardDiary: "Diario",
  cardTabDetails: "Dettagli",
  cardTabDiaryN: "Diario · {n}",
  cardSubtasksOpen: "+ Sottoattività",
  cardChecklistOpen: "+ Checklist",
  cardDiaryHint: "Qui si annota quello che è stato fatto, giorno per giorno: una telefonata, un "
    + "invio, una risposta. Le note descrivono l'attività; il diario racconta che cosa è successo.",
  diaryPlaceholder: "Che cosa è stato fatto?",
  diaryDate: "Giorno della voce",
  diaryAdd: "Aggiungi al diario",
  diarySave: "Salva la correzione",
  diaryCancel: "Annulla la correzione",
  diaryEdit: "Correggi la voce",
  diaryRemove: "Togli la voce",
  diaryRemoved: "La voce è stata tolta dal diario.",
  diaryPutBack: "Rimetti",
  diaryToday: "Oggi",
  diaryYesterday: "Ieri",
  diaryMetIn: "Citata nell'incontro",
  // I contatti di un'attività, distinti da chi se ne occupa: il cliente a cui va il preventivo.
  cardContacts: "Contatti",
  cardContactPlaceholder: "Un nome dalla rubrica, o uno nuovo",
  cardContactAdd: "Aggiungi",
  cardContactOpen: "Apri la scheda di {name}",
  cardContactRemove: "Togli {name} da questa attività",
  cardContactGone: "{name} non è più fra i contatti dell'attività. La scheda resta in rubrica.",
  mentionMenu: "Persone",
  personAboutTitle: "Attività in cui è coinvolta",
  // Il giorno in cui riguardare un'attività, anche fatta, e come è finita.
  fieldRecheck: "Ricontrolla il",
  fieldRecheckHint: "Il giorno in cui riguardarla, anche quando è fatta: per esempio per sollecitare "
    + "un preventivo. Quel giorno torna in «Cosa serve adesso», fra le scadenze e nei promemoria.",
  recheckInWeek: "Fra una settimana",
  recheckOff: "Togli la data",
  chaseDone: "Sollecitato",
  chaseWrite: "Scrivi a {name}",
  chaseMailSubject: "{title}",
  chaseMailBody: "Buongiorno,\n\nvi scriviamo in merito a «{title}». Restiamo a disposizione per "
    + "eventuali chiarimenti e saremo lieti di ricevere un vostro riscontro.\n\nCordiali saluti",
  chaseMailBodySigned: "Buongiorno,\n\nvi scriviamo in merito a «{title}». Restiamo a disposizione per "
    + "eventuali chiarimenti e saremo lieti di ricevere un vostro riscontro.\n\nCordiali saluti\n{who}",
  chasedSaid: "Il sollecito è nel diario. Il prossimo ricontrollo è fra una settimana.",
  settleOpen: "Esito…",
  settleAsk: "Qual è l'esito?",
  settleOk: "Registra l'esito",
  outcome_won: "Accettato",
  outcome_lost: "Non accettato",
  outcomeSaid_won: "Esito: accettato il {date}",
  outcomeSaid_lost: "Esito: non accettato il {date}",
  outcomeClear: "Togli l'esito",
  outcomeCleared: "L'esito è stato tolto.",
  settledSaid_won: "Esito registrato: accettato. I ricontrolli sono finiti.",
  settledSaid_lost: "Esito registrato: non accettato. I ricontrolli sono finiti.",
  diaryChased: "Sollecitato.",
  diaryOutcome_won: "Esito: accettato.",
  diaryOutcome_lost: "Esito: non accettato.",
  tipRecheck: "Da ricontrollare il {date}",
  tipRecheckWith: "con {names}",
  tipRecheckDetail: "Quel giorno torna fra le cose da fare.",
  nowRecheckWhen: "ricontrollo, {when}",
  nowCountRecheckOne: "1 da ricontrollare",
  nowCountRecheck: "{n} da ricontrollare",
  dueRecheck: "da ricontrollare",
  dueRecheckWith: "da ricontrollare con {names}",
  remindRecheck: "{title}: da ricontrollare il {when}",
  icsRecheck: "Ricontrollare: {title}",
  awaitTitle: "In attesa di risposta",
  filterContact: "Contatto",
  awaitStats: "{won} accettati su {total} negli ultimi sei mesi",
  awaitStatsOne: "1 accettato su {total} negli ultimi sei mesi",
  personDiaryTitle: "Citata nel diario",
  tlDiaryOne: "Diario, {date}: «{text}»",
  tlDiaryMany: "Diario, {date}: {n} voci, la prima «{text}»",
  diaryLast: "Ultima voce del diario: {date}",
  tipDiary: "Diario: {n} voci",
  tipDiaryOne: "Diario: una voce",
  tipDiaryLast: "{date}: «{text}»",
  tipDiaryLastBy: "{date}, {by}: «{text}»",
  tipDiaryWrite: "Aggiungi una voce",
  showMore: "Mostra altro",
  showLess: "Mostra meno",
  priorityNone: "Nessuna",
  priorityLow: "Bassa",
  priorityHigh: "Alta",
  hintRepeat: "Si ripete {every}: spuntata, ne nasce una nuova",
  tipRepeat: "Si ripete {every}",
  tipRepeatNext: "la prossima il {date}",
  tipRepeatUntil: "la prossima il {date}, fino al {until}",
  tipRepeatLast: "questa è l'ultima della serie",
  tipLate: "In ritardo di {n} giorni",
  tipLateOne: "In ritardo di un giorno",
  tipLateWas: "scadeva il {date}",
  tipHigh: "Priorità alta",
  tipHighBy: "da fare entro il {date}",
  tipHighNone: "passa davanti alle altre",
  tipBlocked: "Bloccata",
  tipBlockedBy: "aspetta «{title}»",
  tipBlockedMore: "aspetta «{title}» e altre {n}",
  tipOpen: "Apri «{title}»",
  tipDecide: "Da decidere",
  tipDecideBy: "Da decidere entro il {date}",
  tipDecideLate: "Da decidere: il {date} è passato",
  tipDecideIn: "nelle note di «{title}»",
  tipNotes: "Note da scrivere",
  tipNotesDetail: "«{title}» c'è stato {when} e non ha appunti",
  tipWaitingOne: "Ferma un'altra attività",
  tipWaiting: "Ferma {n} attività",
  tipMilestone: "Traguardo",
  seriesRepeats: "Si ripete",
  seriesClose: "Chiudi la serie",
  seriesEnd: "Termina la serie",
  seriesEnded: "Serie chiusa: non ne nascono altre",
  seriesThen: "poi {date}",
  seriesLast: "l'ultima",
  seriesEvery: "Si ripete {every}",
  seriesNext: "la prossima il {date}",
  seriesUntil: "fino al {date}",
  seriesNth: "{n}ª volta",
  fieldRepeatUntil: "Fino al (facoltativo)",
  fieldRepeat: "Si ripete",
  fieldRepeatHint: "Una volta spuntata, resta fatta e ne nasce una nuova, un periodo dopo: sul "
    + "calendario e sulla linea del tempo si vede sempre e solo la prossima. Per smettere, «Termina la serie».",
  repeatNever: "Mai",
  repeatDaily: "Ogni giorno",
  repeatWeekly: "Ogni settimana",
  repeatBiweekly: "Ogni due settimane",
  repeatMonthly: "Ogni mese",
  repeatShort_daily: "ogni giorno",
  repeatShort_weekly: "ogni settimana",
  repeatShort_biweekly: "ogni due settimane",
  repeatShort_monthly: "ogni mese",
  repeated: "Fatta. La prossima scade il {date}",
  selectCount: "{n} selezionate",
  selectMove: "Sposta in…",
  selectAssign: "Assegna a…",
  selectTag: "Aggiungi un tag…",
  selectTrash: "Sposta nel cestino",
  selectClear: "Togli la selezione",
  selectHint: "Maiusc+clic seleziona più carte",
  selectDone: "{n} attività cambiate",
  selectTrashed: "{n} attività nel cestino",
  cardSubtasks: "Sottoattività",
  subtaskPlaceholder: "Una parte di questa attività",
  subtaskAdd: "Aggiungi",
  cardParentOf: "Parte di «{name}»",
  cardParentOpen: "Apri la madre",
  checklistPromote: "Diventa attività",
  csvParent: "Parte di",
  cardClose: "Chiudi",
  cardDelete: "Sposta nel cestino",
  blockedNone: "Niente",
  blockedBy: "Aspetta: {name}",
  milestoneShort: "Traguardo",
  moveTomorrow: "Sposta a domani",
  calToday: "Oggi",
  calPrev: "Mese prima",
  calNext: "Mese dopo",
  calMore: "+{n}",
  calEmpty: "Niente in questo mese.",
  exportProject: "Esporta il progetto",
  exportData: "Esporta solo i dati",
  renameProject: "Rinomina",
  trashProject: "Sposta nel cestino",
  exportInvite: "Questo progetto non è mai stato esportato. Un file sul disco è la vostra copia.",
  exportedOn: "Esportato il {date}",
  renamePrompt: "Come si chiama adesso?",

  // page
  pageUntitled: "Pagina senza titolo",
  pageMade: "Pagina creata: {name}",
  treeLabel: "Le pagine del progetto",
  treeStarred: "Preferiti",
  treeRecent: "Aperte di recente",
  treePages: "Pagine",
  treeMeetings: "Incontri",
  starAdd: "Aggiungi ai preferiti",
  starRemove: "Togli dai preferiti",
  pageTitlePlaceholder: "Titolo",
  bodyPlaceholder: "Scrivi qui.",
  editorNoteOff: "Nascondi come si scrive",
  editorNoteOn: "Mostra come si scrive",
  editorNote: "Si scrive e basta. Su una riga vuota: / apre l'elenco dei blocchi, «# » fa un titolo, "
    + "«- » un elenco. La maniglia ⣿ accanto a un blocco lo sposta; premuta, lo trasforma.",
  sourceView: "Vedi il sorgente",
  pageMoreLabel: "Altro su questa pagina",
  richView: "Torna a scrivere",

  // i blocchi, e le parole del menu
  addBlock: "Aggiungi un blocco",
  dragHandle: "Trascina per spostare, tocca per trasformare — con la tastiera, Alt e le frecce",
  blockMoved: "Blocco spostato",
  markBoldLabel: "Grassetto",
  markItalicLabel: "Corsivo",
  markStrikeLabel: "Barrato",
  markCodeLabel: "Codice",
  markLinkLabel: "Collegamento",
  markPageLabel: "Collegamento a una pagina",
  linkPrompt: "Dove porta il collegamento?",
  menuTitle: "Aggiungi un blocco",
  menuPeople: "Chi?",
  menuChange: "Trasforma in",
  blockDuplicate: "Duplica",
  blockDelete: "Elimina il blocco",
  blockRemoved: "Blocco eliminato",
  menuFind: "Cerca",
  sampleHeading: "Titolo",
  sampleText: "Testo normale",
  sampleItem: "Una voce",
  sampleQuote: "Una citazione",
  sampleNote: "Una nota in evidenza",
  sampleDecision: "Fondo chiaro o scuro? entro: 26/9",
  menuEmpty: "Niente con questo nome.",
  menuClose: "Chiudi",
  newsTitle: "Plan Scope è aggiornato alla versione {version}. Le novità:",
  newsClose: "Chiudi",
  askOk: "Va bene",
  askCancel: "Lascia stare",
  askField: "La risposta",
  askSelect: "La scelta",
  blockParagraph: "Testo",
  blockHeading1: "Titolo grande",
  blockHeading2: "Titolo medio",
  blockHeading3: "Titolo piccolo",
  blockList: "Elenco puntato",
  blockOrdered: "Elenco numerato",
  blockCheck: "Checklist",
  blockTask: "Attività del progetto",
  taskAsk: "Che cosa c'è da fare?",
  taskMade: "«{name}» è sulla bacheca.",
  taskMadeSub: "«{name}» è una sottoattività di «{parent}».",
  taskChipOpen: "apri",
  taskRemove: "Elimina l'attività",
  taskRemoved: "«{name}» eliminata, e la riga con lei.",
  taskChipDone: "fatta",
  taskChipGone: "eliminata",
  taskGoneHint: "Questa attività non c'è più: è stata eliminata dalla bacheca.",
  blockQuote: "Citazione",
  blockCallout: "Riquadro in evidenza",
  blockDecision: "Decisione",
  blockCode: "Codice",
  blockDivider: "Riga di separazione",
  blockTable: "Tabella",
  callout_nota: "Nota",
  callout_attenzione: "Attenzione",
  callout_fatto: "Fatto",
  callout_decisione: "Decisione",
  saveSaved: "Salvato",
  saveSaving: "Salvo…",
  saveFailed: "Il salvataggio non è riuscito. Esporta il progetto per non perdere niente.",
  addImage: "Aggiungi un'immagine",
  exportPage: "Esporta come Markdown",
  imageTooBig: "L'immagine supera i {size}. Riducila prima, oppure esportala più leggera.",
  imageAdded: "Immagine aggiunta",
  addFile: "Allega un file",
  fileTooBig: "Il file supera i {size}.",
  fileAdded: "File allegato: {name}",
  fileMissing: "Questo file non c'è più.",

  // trash
  trashTitle: "Cestino",
  trashNote: "Quello che butti resta qui trenta giorni, poi se ne va da solo.",
  trashEmpty: "Il cestino è vuoto.",
  trashPurge: "Svuota il cestino",
  purgeTitle: "Svuotare il cestino?",
  purgeText: "Quello che c'è nel cestino — {count} in tutto — sparisce per sempre. Non c'è un annulla.",
  purgeConfirm: "Svuota",
  purged: "Cestino svuotato.",
  trashBack: "Torna indietro",
  restore: "Ripristina",
  kindProject: "Progetto",
  kindPage: "Pagina",
  kindTask: "Attività",
  kindPerson: "Persona",
  trashedOn: "Nel cestino dal {date}",

  // snackbar
  undo: "Annulla",
  undone: "Rimesso a posto",
  trashedProject: "«{name}» nel cestino",
  trashedPage: "«{name}» nel cestino",
  trashedTask: "«{name}» nel cestino",
  restoredOne: "«{name}» è tornato al suo posto",

  // import and export
  importTitle: "Il file da importare",
  importSummary: "{name}: {pages}, {tasks}, {assets}",
  importNew: "Importa come progetto nuovo",
  importReplace: "Sostituisci «{name}»",
  importUpdate: "Aggiorna «{name}»",
  importUpdateHint: "È una copia di «{name}»: aggiornarlo prende quello che nel file è più nuovo e "
    + "lascia il resto com'è. Una pagina cambiata da tutte e due le parti resta doppia, con la data nel titolo.",
  updated: "«{name}» aggiornato: {added} in più, {changed} aggiornate, {conflicts} da confrontare",
  copyFromFile: "{title} (dal file del {date})",
  copyFrom: "{title} (copia di {name})",
  someone: "qualcun altro",
  importRestore: "Rimetti tutto com'era",
  importBackupSummary: "Backup del {date}: {projects}, {pages}, {tasks}. Sostituisce quello che c'è "
    + "adesso — prima ne scarico una copia, così si può tornare indietro.",
  importCancel: "Lascia stare",
  importForeign: "Da {app}, per quello che si può portare:",
  importDone: "«{name}» importato",
  importNotJson: "Questo file non si legge: non è un export di Plan Scope.",
  importNotExport: "Questo file non contiene un progetto di Plan Scope.",
  importOtherApp: "Questo file viene da un'altra app.",
  importNewer: "Questo file viene da una versione più recente dell'app. Aggiornala e riprova.",
  importNothing: "Il file non contiene niente da importare.",
  importMissingAsset: "Il file è incompleto: promette delle immagini che non ci sono.",
  zipNotArchive: "Questo file non è un archivio leggibile.",
  zipBroken: "L'archivio è danneggiato: qualche pezzo non torna.",
  zipCompressed: "L'archivio è compresso in un modo che questa app non legge.",
  backupFileDone: "Backup scritto: {name}. Contiene i testi; per le immagini esporta il progetto.",
  backupNothing: "Non c'è ancora niente da salvare.",
  restoreDone: "Rimessi a posto {n} elementi.",

  // i traguardi
  awardsTitle: "Traguardi",
  awardsNote: "Sono qui e da nessun'altra parte: nessuna notifica, nessun punteggio.",
  awardsWaiting: "Non ancora",
  awardNew: "Traguardo: {name}",
  soundOn: "Accendi il suono",
  soundOff: "Spegni il suono",
  award_firstProject: "Il primo progetto",
  award_firstDone: "La prima cosa fatta",
  award_firstMilestone: "Il primo traguardo raggiunto",
  award_tenPages: "Dieci pagine scritte",
  award_firstExport: "La prima copia messa al sicuro",
  award_projectComplete: "Un progetto portato a termine",
  award_fiftyDone: "Cinquanta cose fatte",
  award_twoHundredDone: "Duecento cose fatte",
  award_tenDays: "Dieci giorni di lavoro",
  award_thirtyDays: "Trenta giorni di lavoro",
  awardsCount: "{have} di {need}",

  // i template, e il progetto dimostrativo
  templateLabel: "Da cosa parti",
  tpl_event: "Evento",
  tpl_event_date: "evento",
  tpl_campaign_date: "partenza",
  tpl_launch_date: "lancio",
  tpl_event_lead: "Prima, durante e dopo: sedici cose da fare e tre traguardi.",
  tpl_campaign: "Campagna",
  tpl_campaign_lead: "Messaggio, canali, calendario dei contenuti, resoconto.",
  tpl_launch: "Lancio",
  tpl_launch_lead: "Cosa cambia per chi lo usa, e le due settimane dopo.",
  tpl_guide: "Guida",
  tpl_guide_lead: "Quattro pagine da leggere nell'editor stesso, e quattro cose da spuntare. "
    + "Poi si sposta nel cestino.",
  gd_page_write: "Scrivere",
  gd_body_write: "Questa pagina è un documento vero: si può modificare, e quello che si scrive "
    + "si salva da solo, a ogni lettera. Non c'è un pulsante «salva».\n\n"
    + "## I blocchi\n\nOgni riga è un blocco: un testo, un titolo, una voce di elenco. Per "
    + "aggiungerne uno si preme **/** su una riga vuota e si sceglie dall'elenco, oppure si usa "
    + "il **+** che compare a sinistra.\n\nLe scorciatoie di chi scrive in fretta, all'inizio di "
    + "una riga vuota:\n\n- «# » fa un titolo grande, «## » uno medio, «### » uno piccolo\n- «- "
    + "» fa un elenco, «1. » un elenco numerato, «[] » una checklist\n- «> » fa una citazione, "
    + "«``` » un blocco di codice\n\n## Trasformare, spostare, formattare\n\n"
    + "La maniglia ⣿ accanto a un blocco lo sposta quando la si trascina, e apre «Trasforma in» "
    + "quando la si preme: un testo diventa un titolo senza riscriverlo. Selezionando una parola "
    + "compare la barretta con **grassetto**, *corsivo*, ~~barrato~~, `codice` e collegamento; "
    + "le stesse cose si ottengono con Ctrl+B, Ctrl+I, Ctrl+E.\n\n"
    + "## Collegare le pagine\n\nIl titolo di una pagina scritto fra doppie parentesi quadre, "
    + "come [[Pianificare]], diventa un collegamento. Se la pagina non c'è ancora, il "
    + "collegamento è tratteggiato e il clic la crea. In fondo alla colonna di sinistra c'è "
    + "anche **chi punta qui**.\n\n## Nominare le persone\n\n"
    + "Dopo «@» si sceglie la persona: il nome resta nel testo come @Giulia, colorato, e il clic "
    + "apre la sua scheda in rubrica. Un nome che in rubrica non c'è ci entra da solo alla "
    + "chiusura della pagina. Nella sua scheda, la persona ritrova le pagine che la nominano.\n\n"
    + "## L'albero delle pagine\n\nLa colonna di sinistra è l'indice del progetto. Da lì si "
    + "aggiunge una pagina o una sottopagina, e si spostano quelle che ci sono trascinando una "
    + "riga dalla maniglia ⠿. **Su e giù** si sceglie fra quali righe va; **a destra e a "
    + "sinistra**, il livello: più a destra diventa un capitolo della riga sopra, più a sinistra "
    + "risale fino al livello base. La linea compare esattamente dove atterrerà, con il suo "
    + "rientro. Lo stesso dal menu ⋯ della pagina: «Sposta sotto…», «Sposta su», «Sposta giù». "
    + "Il titolo si cambia scrivendo nel campo in alto.\n\n"
    + "> [!nota]\n> Le pagine hanno dei **tag**, nella riga sotto il titolo: servono a "
    + "ritrovarle con la ricerca (Ctrl+K) e a raggrupparle nell'elenco del progetto. Sotto i tag "
    + "ci sono le **proprietà** — tipo, stato, cliente, quello che serve — e «Vedi come "
    + "tabella», nel progetto, le mette in colonna.\n\n"
    + "## Immagini, allegati e tabelle\n\n«Aggiungi un'immagine» in alto mette la figura dove "
    + "sta il cursore; «Allega un file» fa lo stesso con un PDF o un foglio, che resta dentro il "
    + "progetto. In una tabella, Invio va alla riga sotto e Tab alla cella accanto.\n\n"
    + "## Da Word\n\nIl testo incollato da Word o da Google Docs arriva a blocchi: titoli, "
    + "elenchi e tabelle restano tali, e non diventano righe di testo.\n\n"
    + "## Le versioni\n\nOgni dieci minuti di scrittura l'app tiene un'istantanea della pagina, "
    + "e ne tiene trenta. Dal menu ⋯ → «Versioni» si sceglie un momento, si vede che cosa "
    + "cambierebbe paragrafo per paragrafo e, volendo, si torna a quella versione.\n\n"
    + "| Cosa | Dove |\n| --- | --- |\n| Il sorgente Markdown | menu ⋯ → «Vedi il sorgente» |\n| "
    + "La pagina stampata o in PDF | menu ⋯ → «Stampa o salva in PDF» |\n",
  gd_page_plan: "Pianificare",
  gd_body_plan: "Ogni progetto ha un **piano**: le attività, su una bacheca a colonne, in un "
    + "calendario e su una timeline. Sono tre viste della stessa lista.\n\n"
    + "## La bacheca\n\nUna carta per attività. Le colonne sono vostre: si possono rinominare, "
    + "aggiungere e, quando sono vuote, togliere. L'ultima è quella che segna il fatto — "
    + "la barra del piano, sulla pagina del progetto, conta quello.\n\n- Una carta trascinata cambia colonna\n- Il "
    + "quadratino la segna fatta\n- Il clic apre la scheda: date, note, chi se ne occupa, "
    + "priorità, tag, checklist, e cosa aspetta\n- Maiusc+clic seleziona più carte: la barra in "
    + "basso le sposta, le assegna, le tagga in una volta\n\n"
    + "## Sottoattività e checklist\n\nNella scheda, «Sottoattività» sono attività vere — con "
    + "data e responsabile — appese a questa, e compaiono rientrate sotto la carta. La "
    + "**checklist** è per le cose piccole; una voce che cresce ha «Diventa attività».\n\n"
    + "## Il diario\n\nNella linguetta «Diario» della scheda, il **diario** dell'attività raccoglie quello che è "
    + "stato fatto: una voce per volta, con il suo giorno — oggi, o un giorno passato — e il nome "
    + "di chi l'ha scritta, quando l'app lo conosce dalla cartella condivisa. Ctrl+Invio, o ⌘+Invio, "
    + "aggiunge la voce. Sulla carta il segno ✎ riporta il giorno dell'ultima voce. Con la cartella "
    + "condivisa le voci delle due persone si sommano, e nessuna sostituisce l'altra.\n\n"
    + "In una voce «@Marco» porta alla scheda di Marco e «[[Brief]]» apre la pagina, se esistono; la "
    + "scheda della persona raccoglie le voci che la citano. Nel diario compaiono anche gli incontri "
    + "che hanno agganciato l'attività. Sulla linea del tempo ogni giorno con una voce è un puntino "
    + "sotto la barra.\n\n"
    + "Sulla pagina del progetto, «Cosa è successo» riunisce le voci di tutte le attività e le ultime "
    + "modifiche; «Copia la settimana» mette negli appunti il riepilogo degli ultimi sette giorni, per "
    + "attività, pronto per una mail. «Cosa serve adesso» segnala le attività cominciate e senza "
    + "notizie da dieci giorni.\n\n"
    + "## Contatti e ricontrolli\n\nI **contatti** di un'attività sono le persone a cui si riferisce — il "
    + "cliente di un preventivo — e non chi la svolge: si scelgono dalla rubrica, e accanto al nome ci "
    + "sono i comandi per scrivere e per chiamare. Nelle note e nel diario «@» apre l'elenco dei nomi.\n\n"
    + "**Ricontrolla il** fissa il giorno in cui riguardare un'attività, anche quando è già fatta: un "
    + "preventivo mandato è fatto, la risposta no. Quel giorno l'attività torna in «Cosa serve adesso», "
    + "fra le scadenze e nei promemoria. «Sollecitato» lo annota nel diario e sposta il ricontrollo di "
    + "una settimana; «Scrivi a …» apre una bozza di sollecito già indirizzata; «Esito…» registra se è "
    + "stato accettato e chiude i ricontrolli. I giorni di ricontrollo compaiono anche nel calendario e "
    + "nel file .ics, e nella pagina iniziale «In attesa di risposta» li raccoglie tutti, con il conto "
    + "degli esiti degli ultimi sei mesi.\n\n"
    + "Nella scrittura veloce «?7» fissa il ricontrollo fra sette giorni e «+Rossi» aggiunge un "
    + "contatto della rubrica; nella bacheca il filtro «Contatto» mostra le attività di un cliente, e la "
    + "ricerca le trova anche dal suo nome.\n\n"
    + "## Quello che si ripete\n\n«Si ripete», nella scheda sotto «Mostra altro», con un «Fino al» "
    + "facoltativo: spuntata una, nasce la prossima con la data avanzata. Sulla carta la riconosce "
    + "il segno ↻ accanto al titolo. Per smettere: «Chiudi la serie» nel messaggio che compare "
    + "dopo la spunta, oppure «Termina la serie» nella scheda.\n\n## Le date\n\n"
    + "Una scadenza è un giorno, non un'ora. Nel calendario e nella timeline le attività si "
    + "spostano e si allungano trascinandole. Dalla scheda, «Aggiungi al calendario» porta la "
    + "scadenza nel vostro calendario, come copia.\n\n"
    + "## Le attività in serie\n\nUn elenco scritto altrove — in Word, in una mail, da un "
    + "assistente — entra tutto insieme: menu ⋯ del piano → «Incolla un elenco di attività», "
    + "oppure Ctrl+V sulla bacheca. Una riga, una carta; «@2026-09-20» è la scadenza, «#stampa» "
    + "un tag.\n\n## La pagina del progetto\n\nIn cima, «Cosa serve adesso»: le attività in "
    + "ritardo, quelle di oggi, le decisioni vicine, le priorità alte dei prossimi tre giorni, "
    + "quelle bloccate e gli incontri ancora senza note — in quest'ordine, cinque righe al "
    + "massimo. Sotto, il piano, le prossime settimane e gli incontri avuti; accanto, il prossimo "
    + "incontro con quello che c'è da discutere, le decisioni, cosa si aspetta e chi ci lavora.\n\n"
    + "## Le decisioni\n\nIn una pagina, «/» e poi «Decisione»: nel riquadro la domanda, e sotto "
    + "«entro:» con il giorno. Quando la scelta è fatta, «Segna la scelta» sulla pagina del "
    + "progetto aggiunge «scelta:» e la data; scriverla a mano fa lo stesso.\n\n"
    + "> [!decisione]\n> Fondo chiaro o fondo scuro\n> entro: 26/9\n> scelta: fondo scuro\n\n"
    + "> [!fatto]\n> Per provare adesso: aprite il piano di questa guida e spostate "
    + "«Spostare una carta» nella colonna «Fatto».\n",
  gd_page_share: "Esportare e condividere",
  gd_body_share: "Tutto quello che si scrive resta in questo browser. È il motivo per cui l'app "
    + "funziona senza rete, ed è anche il motivo per cui **il file sul disco è la vostra "
    + "copia**.\n\n## Le copie\n\n- «Esporta il progetto» fa uno ZIP con pagine, attività e "
    + "immagini\n- «Backup di tutto», in «Progetti», salva ogni progetto in un file solo\n- "
    + "«Importa un progetto» rilegge lo ZIP: come progetto nuovo, oppure **aggiornando** quello "
    + "che c'è già, se il file è una sua copia\n- Dalla stessa porta entrano una bacheca "
    + "**Trello** (il suo export JSON) e un export **Notion** in Markdown, per quello che si può "
    + "portare\n\n## Lavorare in due\n\nDa «Progetti», «Cartella condivisa»: scegliete una "
    + "cartella dentro Dropbox, OneDrive o Google Drive e indicate il vostro nome. Poi, in un "
    + "progetto, segnate «Condiviso nella cartella»: l'app lo scrive lì — un file per pagina, in "
    + "Markdown, leggibile anche con Obsidian — e lo rilegge quando un collega lo cambia, al "
    + "ritorno sull'app e poi una volta al minuto. Funziona su Chrome ed Edge, sul computer.\n\n"
    + "Se cambiate la stessa pagina in due, nessuno perde niente: la vostra resta, la sua arriva "
    + "accanto come «Scaletta (copia di Marco)», e le confrontate. Per le attività vince chi "
    + "scrive per ultimo.\n\nSenza una cartella in comune resta lo scambio di file: si esporta, "
    + "si manda, e chi riceve **aggiorna** il suo progetto con le stesse regole.\n\n"
    + "## Provarla in due, in dieci minuti\n\nPrima di fidarsi, conviene fare questa prova con "
    + "un collega, ognuno sul suo computer e con la stessa cartella di Dropbox collegata:\n\n"
    + "- [ ] Segnate un progetto «Condiviso nella cartella»; entro un minuto il collega lo vede "
    + "fra i suoi progetti\n- [ ] Il collega cambia una pagina; la vedete cambiare, e nella "
    + "scheda del progetto compare «Dalla cartella»\n- [ ] Cambiate tutti e due la stessa "
    + "pagina, senza aspettarvi: a uno dei due resta anche la copia con il nome dell'altro, e "
    + "nessun paragrafo è sparito\n- [ ] Mettete un'attività nel cestino; il collega la vede "
    + "sparire dalla bacheca\n\nSe una delle quattro non riesce, il difetto è dell'app: si può "
    + "segnalare da «Codice sorgente», in fondo alla pagina.\n\n"
    + "## Per chi non ha l'app\n\n- «Esporta come pagina web»: un file HTML che si apre ovunque\n"
    + "- «Stampa o salva in PDF»: il PDF lo fa il browser, dalla finestra di stampa\n- «Esporta "
    + "le attività in CSV»: per Excel\n- «Esporta come calendario»: le scadenze nel calendario "
    + "di chiunque\n\n## Con un assistente AI\n\n«Copia per un assistente AI» mette negli "
    + "appunti la pagina o il piano, con un'istruzione in testa. Si incolla nell'assistente in "
    + "uso, e le attività che restituisce si incollano nella bacheca. L'app non parla con "
    + "nessuno: il testo lo portate voi avanti e indietro.\n",
  gd_page_keys: "Scorciatoie",
  gd_body_keys: "Da ovunque:\n\n| Tasti | Cosa fa |\n| --- | --- |\n| Ctrl+K | Cerca in tutti i progetti |\n"
    + "| Ctrl+N | Una nuova attività, senza cambiare schermata |\n| ? | Questo elenco |\n"
    + "| Ctrl+Z | Annulla |\n\n"
    + "Nell'editor:\n\n| Tasti | Cosa fa |\n| --- | --- |\n| / | Il menu dei blocchi |\n"
    + "| Ctrl+B, Ctrl+I, Ctrl+E | Grassetto, corsivo, codice |\n| Alt+↑, Alt+↓ | Sposta il blocco |\n"
    + "| Tab, Maiusc+Tab | Rientra una voce di elenco, o passa di cella |\n\n"
    + "Sul Mac, Ctrl è ⌘.\n",
  gd_task_open: "Aprire questa guida",
  gd_task_write: "Scrivere due righe nella pagina «Scrivere»",
  gd_task_move: "Spostare una carta",
  gd_task_export: "Esportare il progetto una volta",
  keysTitle: "Scorciatoie",
  keysGlobal: "Da ovunque",
  keysEditor: "Nell'editor",
  keys_search: "Cerca in tutti i progetti",
  keys_new: "Una nuova attività",
  keys_help: "Questo elenco",
  keys_undo: "Annulla",
  keys_menu: "Il menu dei blocchi, su una riga vuota",
  keys_marks: "Grassetto, corsivo, codice",
  keys_move: "Sposta il blocco",
  keys_tab: "Rientra una voce, o passa di cella",
  keysMac: "Sul Mac, Ctrl è ⌘.",
  quickTitle: "Nuova attività",
  quickProject: "In quale progetto",
  quickAdd: "Aggiungi",
  quickNone: "Prima serve un progetto.",
  quickDone: "«{name}» aggiunta a «{project}»",
  exportNudge: "Sono più di due settimane senza un backup. Un file sul disco è la vostra copia; con "
    + "Chrome o Edge da computer, una cartella collegata la tiene aggiornata da sola.",
  exportNudgeOk: "Va bene",
  treeBacklinks: "Puntano qui",
  pageTagsPlaceholder: "Tag, separati da una virgola",
  pageTagsLabel: "Tag della pagina",
  versionsOpen: "Versioni",
  versionsTitle: "Le versioni di questa pagina",
  versionsHint: "Un'istantanea ogni dieci minuti di scrittura, le ultime trenta. Scegline una: "
    + "accanto compare cosa cambierebbe, paragrafo per paragrafo.",
  versionsEmpty: "Ancora nessuna versione: arriva dopo dieci minuti di scrittura.",
  versionNow: "Adesso",
  versionChange: "{gone} paragrafi via, {added} in più",
  versionRestore: "Ripristina questa versione",
  versionRestored: "Versione ripristinata",
  propAdd: "Aggiungi una proprietà",
  propKey: "Nome",
  propValue: "Valore",
  propPickDate: "Scegli la data",
  propPickColor: "Scegli il colore",
  propPickTime: "Scegli l'ora",
  propOpenWhere: "Apri il posto",
  propRemove: "Togli la proprietà",
  pagesTable: "Vedi come tabella",
  panelPlan: "Apri il piano →",
  panelCalendar: "Vedi il calendario →",
  panelPages: "Tutte le pagine →",
  pagesCount: "{n} pagine",
  pagesTableEmpty: "Nessuna pagina con questi filtri.",
  colTitle: "Titolo",
  colTags: "Tag",
  colUpdated: "Modificata",
  projectTagsLabel: "Etichette, separate da una virgola",
  projectsFiltered: "Nessun progetto con questa etichetta.",
  filterClear: "Togli il filtro",
  tpl_blank: "Vuoto",
  tpl_blank_lead: "Tre colonne e basta. Il resto si aggiunge strada facendo.",

  ev_page_brief: "Brief",
  ev_body_brief: "## Perché lo facciamo\n\nUna frase. Se serve un paragrafo, l'obiettivo non è "
    + "ancora chiaro.\n\n## Chi vogliamo che venga\n\n- \n\n## Cosa portiamo a casa\n\n- \n\n"
    + "## Budget\n\n| Voce | Previsto | Speso |\n| --- | ---: | ---: |\n|  |  |  |\n",
  ev_page_schedule: "Scaletta",
  ev_body_schedule: "> [!nota]\n> Le ore vanno riviste con chi è sul posto: chi monta sa quanto "
    + "ci vuole meglio di chi pianifica.\n\n| Ora | Cosa succede | Chi |\n| --- | --- | --- |\n"
    + "|  |  |  |\n",
  ev_page_suppliers: "Fornitori",
  ev_body_suppliers: "| Fornitore | Cosa fa | Contatto | Confermato |\n| --- | --- | --- | --- |\n"
    + "|  |  |  |  |\n",
  ev_page_day: "Il giorno",
  ev_body_day: "Quello che si porta e quello che si controlla appena arrivati.\n\n"
    + "- [ ] Materiali stampati\n- [ ] Ciabatte e prolunghe\n- [ ] Elenco dei contatti\n"
    + "- [ ] Chi apre e chi chiude\n",
  ev_budget: "Definire obiettivo e budget",
  ev_venue: "Scegliere il posto",
  ev_book: "Prenotare lo spazio",
  ev_schedule: "Scrivere la scaletta",
  ev_quotes: "Chiedere i preventivi",
  ev_confirm: "Confermare i fornitori",
  ev_copy: "Scrivere i testi dei materiali",
  ev_artwork: "Approvare la grafica",
  ev_print: "Mandare in stampa",
  ev_invite: "Invitare la lista contatti",
  ev_rsvp: "Confermare le presenze",
  ev_pack: "Preparare quello che si porta",
  ev_setup: "Montaggio",
  ev_day: "Giorno dell'evento",
  ev_contacts: "Riordinare i contatti raccolti",
  ev_debrief: "Debriefing con chi c'era",

  cm_page_brief: "Brief",
  cm_body_brief: "## Cosa vogliamo che resti in testa\n\nUna frase sola.\n\n## A chi parliamo\n\n"
    + "- \n\n## Cosa misuriamo\n\n- \n",
  cm_page_plan: "Piano editoriale",
  cm_body_plan: "| Data | Canale | Contenuto | Pronto |\n| --- | --- | --- | --- |\n|  |  |  |  |\n",
  cm_message: "Mettere a fuoco il messaggio",
  cm_channels: "Scegliere i canali",
  cm_calendar: "Preparare il calendario dei contenuti",
  cm_copy: "Scrivere i testi",
  cm_images: "Preparare le immagini",
  cm_schedule: "Programmare le uscite",
  cm_start: "Partenza della campagna",
  cm_first: "Prima lettura dei risultati",
  cm_close: "Chiusura e resoconto",

  ln_page_announce: "L'annuncio",
  ln_body_announce: "## Cosa cambia per chi lo usa\n\nSi comincia da qui, non dalle "
    + "funzioni.\n\n## In una riga\n\n\n\n## Domande che arriveranno\n\n- \n",
  ln_page_day: "Il giorno del lancio",
  ln_body_day: "- [ ] La pagina è online\n- [ ] I link portano dove devono\n"
    + "- [ ] Chi risponde alle domande lo sa\n- [ ] C'è un modo per tornare indietro\n",
  ln_change: "Scrivere cosa cambia per chi lo usa",
  ln_page: "Preparare la pagina di presentazione",
  ln_media: "Preparare immagini e video",
  ln_tell: "Avvisare chi deve saperlo prima",
  ln_faq: "Preparare le risposte alle domande",
  ln_walk: "Provare il percorso dall'inizio alla fine",
  ln_freeze: "Congelare le modifiche",
  ln_go: "Lancio",
  ln_watch: "Guardare cosa succede",
  ln_listen: "Raccogliere le prime reazioni",
  ln_fix: "Correggere quello che è emerso",

  // I promemoria. Il dialogo dice tutti e tre gli strati invece di promettere «notifiche»: chi
  // legge deve poter capire prima, e non dopo, dove la sveglia arriva e dove no.
  remindTitle: "Promemoria",
  remindLead: "Quando una scadenza si avvicina, l'app lo ricorda in tre modi — e quale funziona "
    + "dipende da dove siete.",
  remindOn: "Ricordami le scadenze",
  remindDays: "Giorni prima",
  remindHour: "alle ore",
  remindBefore: "Per gli appuntamenti,",
  remindBeforeUnit: "minuti prima",
  remindSave: "Salva",
  remindAsk: "Permetti le notifiche",
  remindSays: "Una scadenza del {date} viene ricordata {when}.",
  remindSaysDay: "il {date} alle {hour}",
  remindSaysSame: "lo stesso giorno alle {hour}",
  remindOff: "Spenti. Le scadenze restano nel calendario dell'app e sull'icona.",
  // I tre stati della notifica di sistema, detti come stanno.
  remindStateNo: "Questo browser non mostra notifiche: restano il calendario esportato e il "
    + "riepilogo all'apertura.",
  remindStateAsk: "Le notifiche di sistema sono da permettere. Senza, restano il calendario "
    + "esportato e il riepilogo all'apertura.",
  remindStateYes: "Notifiche permesse. Con l'app installata su Chrome o Edge arrivano anche a "
    + "finestra chiusa, quando il browser sveglia l'app — non a un orario preciso.",
  remindStateDenied: "Notifiche negate a questo sito. Si riattivano dalle impostazioni del "
    + "browser, non da qui. Restano il calendario esportato e il riepilogo all'apertura.",
  remindStateWaiting: "Notifiche permesse. Il risveglio automatico non è ancora concesso: il "
    + "browser lo dà alle app installate che si usano un po', e l'app riprova a ogni apertura. "
    + "Intanto restano il calendario esportato e il riepilogo all'apertura.",
  remindStateSleeps: "Notifiche permesse. Questo browser però non sveglia l'app da solo: "
    + "compaiono all'apertura, e nel calendario esportato.",
  // Il riepilogo all'apertura, e la notifica: la stessa frase nei due posti.
  remindHeading: "Scadenze",
  remindOne: "{title} — {when}",
  remindMeetingAt: "{title} — {when} alle {time}",
  remindMore: "{first} e altre {n}",
  remindWhenToday: "oggi",
  remindWhenTomorrow: "domani",
  remindWhenLate: "in ritardo",
  remindWhenDays: "fra {n} giorni",
  remindSee: "Vedi",
  dueIcsAlarm: "Con il promemoria dentro: lo farà suonare il vostro calendario.",

  demoDateKey: "fiera",
  demoName: "Fiera di settembre",
  demoBadge: "Esempio",
  demoStrip: "Questo è un progetto d'esempio: si può modificare e cancellare liberamente e, "
    + "alla fine, spostare nel cestino.",
  demoDrop: "Butta l'esempio",
  demoDropped: "Esempio nel cestino. Il prossimo progetto è il vostro.",
  welcomeTitle: "Benvenuto in Plan Scope",
  welcomeText: "Pagine da scrivere e scadenze da rispettare, nello stesso posto. «Fiera di "
    + "settembre» è un esempio già compilato, per vedere come funziona: si può modificare "
    + "liberamente e, quando non serve più, spostare nel cestino.",
  welcomeNote: "Tutto quello che si scrive resta in questo browser: l'app non manda niente a "
    + "nessuno. Due passaggi la rendono più comoda e più sicura: installarla, dalla voce "
    + "«Installazione» del menu ⋯, e — con Chrome o Edge da computer — collegare una cartella da "
    + "«Cartelle e copie», dove l'app scrive da sola una copia di tutto.",
  welcomeInstall: "Installazione",
  welcomeExample: "Guarda l'esempio",
  welcomeOwn: "Comincia dal vostro",
  welcomeGuide: "Leggi la Guida",
  openGuide: "Guida",
  demoTag: "stampa",
  demoTag2: "stand",
  demoTag3: "contatti",
  demoCompany: "Studio Bianchi",
  demoTrade: "grafica",
  demoRole: "cura la grafica",
  // I recapiti dell'esempio: un dominio `.example` — che per definizione non esiste — e un numero
  // con il prefisso di San Marino e sei zeri, che nessuno può avere. La scheda dice «i recapiti non
  // escono da questo computer» e con le caselle vuote quella riga non aveva niente da difendere.
  demoMail: "giulia@studiobianchi.example",
  demoPhone: "+378 0549 000 000",
  demoNotes: "Preferisce ricevere le bozze in PDF, con le modifiche segnate a margine.",
  demoWho2: "Marco",
  demoCompany2: "Allestimenti Rossi",
  demoTrade2: "allestimenti",
  demoRole2: "monta lo stand",
  demoMail2: "marco@allestimentirossi.example",
  demoWho3: "Sara",
  demoTrade3: "commerciale",
  demoRole3: "tiene i contatti",
  demoColumn: "In attesa",
  demoTask1: "Prenotare l'albergo",
  demoTask2: "Preparare la dimostrazione",
  demoTask3: "Ordinare i gadget",
  demoTask4: "Spedire il materiale allo stand",
  demoMeet2Title: "Incontro con Marco",
  demoMeet2Body: "Misurato lo spazio: tre metri per due, con la presa di corrente sul lato lungo.\n\n"
    + "> [!decisione]\n> Chi porta i pannelli e il tavolo\n> scelta: i pannelli lui, il tavolo noi\n",
  demoMeet2Todo: "Mandargli le misure del tavolo",
  demoPropState: "stato",
  demoPropStateValue: "in corso",
  demoMeetTitle: "Incontro con Giulia",
  demoMeet3Title: "Sopralluogo con Marco",
  demoMeet3Where: "al padiglione",
  demoMeet4Title: "Call con Sara",
  demoMeetBody: "Visto il volantino. Le va bene il formato, chiede di rivedere i colori del fondo "
    + "prima di mandarlo in stampa.\n\n"
    + "## Le due strade\n\n"
    + "| | Fondo chiaro | Fondo scuro |\n| --- | --- | --- |\n"
    + "| In stampa | il preventivo che abbiamo | circa il 20% in più |\n"
    + "| Allo stand | si legge da lontano | si vede meglio la sera |\n\n"
    + "> [!decisione]\n> Fondo chiaro o fondo scuro per il volantino\n> entro: {by}\n\n"
    + "> [!nota]\n> Dopo quel giorno lo stampatore non garantisce la consegna prima del montaggio.\n\n"
    + "## Come siamo rimasti\n\n"
    + "- [x] Mandarle le misure del pannello\n"
    + "- [ ] Chiedere allo stampatore quanto costa il fondo scuro",
  demoMeetTodo: "Mandarle le due varianti di colore",
  demoWho: "Giulia",
  demoCheck1: "Ripulire l'elenco dei contatti",
  demoCheck2: "Scrivere il testo dell'invito",
  demoDiary1: "Esportato l'elenco dei contatti dal gestionale: 412 indirizzi, 37 senza email. Le email mancanti le cerca @Sara.",
  demoDiary2: "Il grafico ha mandato la bozza dell'invito, coerente con il [[Brief]]. Manca il logo dello sponsor.",
  demoDiary3: "Ricevuto il logo dallo sponsor e girato al grafico.",
  demoPage: "Come funziona questa app",
  demoBody: "Questo progetto è già pieno, per mostrare com'è fatto. **Quando non serve più, si "
    + "sposta nel cestino**: il comando è in fondo alla schermata del progetto.\n\n"
    + "## Le tre cose da sapere\n\n1. Quello che si scrive resta su questo computer. Non c'è "
    + "nessun server a cui arriva.\n2. Si salva da solo, a ogni lettera. Non c'è un pulsante "
    + "«salva».\n3. Quello che si elimina si recupera: c'è «Annulla» sulla striscia, e poi il "
    + "cestino.\n\n> [!nota]\n> Con **/** su una riga vuota si aggiunge un titolo, un elenco, "
    + "una tabella; lo stesso fa il **+** che compare accanto a ogni blocco.\n\n"
    + "## Un elenco di cose da fare\n\n- [x] Aprire l'app\n- [ ] Scrivere due righe qui sotto\n- "
    + "[ ] Aprire il piano e spostare una carta\n\n## Una tabella, se serve\n\n"
    + "| Voce | Previsto | Speso |\n| --- | ---: | ---: |\n| Stand | 1.200 | 1.150 |\n| Stampa | "
    + "300 | 340 |\n\n---\n\nFinito di guardare, si comincia dal proprio: **Progetti → Nuovo "
    + "progetto**.\n",

  // counts
  projectOne: "1 progetto",
  projectMany: "{n} progetti",
  pageOne: "1 pagina",
  pageMany: "{n} pagine",
  taskOne: "1 attività",
  taskMany: "{n} attività",
  imageOne: "1 immagine",
  imageMany: "{n} immagini",
  tableOne: "1 tabella",
  tableMany: "{n} tabelle",
  blockOne: "1 paragrafo",
  blockMany: "{n} paragrafi",
  importFile: "Importa un file",
  importDocDone: "«{name}»: {what}. L'originale è allegato in fondo.",
  importDocEmpty: "«{name}» non ha testo da portare dentro.",
  importDocFailed: "«{name}» non si apre come documento di Word. Per ora leggo solo i «.docx».",
  importDocFrom: "Importato da {file}",
  dayOne: "1 giorno",
  dayMany: "{n} giorni",
};

const EN = {

  // chrome
  tagline: "Projects and deadlines, on your computer",
  goHome: "Projects",
  crumbsLabel: "Path",
  viewsLabel: "How to look at the project",
  appMoreLabel: "Archive and commands",
  placesTitle: "Folders and copies",
  rubricaTitle: "Address book",
  agendaTitle: "Calendar",
  agendaHint: "Appointments and deadlines from every project, month by month. Touch an empty day "
    + "to make an appointment.",
  agendaEmpty: "Nothing on this month.",
  agendaProject: "Diary",
  agendaMade: "The appointment is in “Diary”, with everything that belongs to no project.",
  peopleTitle: "Who works on it",
  propKind: "type",
  propColour: "colour",
  propDate: "date",
  propTime: "time",
  propWith: "with",
  propWhere: "where",
  propChannel: "channel",
  meetingKind: "meeting",
  newMeeting: "Appointment",
  newNote: "Note",
  kindAppointment: "Appointment",
  kindWhenAt: "{day} at {time}",
  kindRecord: "Meeting of {day}",
  kindRecordAs: "{what} on {day}",
  kindWith: "with",
  meetingUnfold: "Edit the details",
  meetingFold: "Close the details",
  meetTitle: "An appointment",
  meetWhat: "What it is about",
  meetDate: "The day",
  meetTime: "The time, if there is one",
  meetWith: "Who with",
  meetWhere: "Where",
  meetWhereHint: "An address, or the web-call link",
  meetOk: "Put it in",
  meetWithMany: "Several names, separated by commas",
  meetTodayHint: "With no time, a meeting today counts as a note: it stays out of what is due and "
    + "never rings. With a time it stays ahead until that moment.",
  personWriteTo: "Send an email to {who}",
  personCallTo: "Call {who}",
  contactsMadeOne: "“{name}” is in the address book, to be completed.",
  contactsMade: "{n} new people in the address book.",
  propOpenPerson: "Open the card in the address book",
  propPickPerson: "+ person…",
  meetNew: "+ New appointment",
  meetEditTitle: "The appointment",
  meetSave: "Save",
  meetOpen: "Open the notes",
  meetTrash: "Delete",
  meetSaved: "Appointment updated",
  meetingTitle: "Meeting on {date}",
  noteChannelAsk: "How did it happen?",
  noteChannel_call: "Call",
  noteChannel_meeting: "Meeting",
  noteChannel_email: "Email",
  noteChannel_message: "Message",
  noteTitle_call: "Call on {date}",
  noteTitle_meeting: "Meeting on {date}",
  noteTitle_email: "Email of {date}",
  noteTitle_message: "Message of {date}",
  meetingSet: "Appointment set: {when}.",
  meetingHint: "This is where what you said to each other goes. A project task is made from the “/” "
    + "menu, and stays linked to its line.",
  boxesToPlan: "Take the boxes into the plan",
  boxesNone: "No box to take: lines starting with “- [ ]” become tasks.",
  boxesDone: "{n} tasks in the plan.",
  boxesDoneOne: "One task in the plan.",
  meetingWhere: "In which project?",
  peopleAll: "Address book →",
  peopleNone: "Nobody yet. Write a name below, or assign a task to somebody: they will show up here.",
  peopleAdd: "Somebody's name",
  peopleAddDo: "Add",
  peopleHint: "Type the first letters and the people already in your address book appear.",
  peopleRole: "Add a role",
  peopleRemove: "Remove",
  peopleAddToBook: "Add to the address book",
  peopleAdded: "“{name}” works on this project.",
  peopleRemoved: "“{name}” no longer works on this project. Their card stays in the address book.",
  contactsCsv: "Spreadsheet",
  contactsVcf: "vCard",
  rubricaHint: "The people you work with, once for every project. A card can be added here, or is "
    + "born by itself the first time you write a name on a task.",
  rubricaSearch: "Find a person",
  rubricaEmpty: "Nobody yet. The first person comes from here, or from a name you write on a task.",
  rubricaIn: "in {n} projects",
  rubricaInOne: "in one project",
  rubricaNowhere: "in no project",
  newPerson: "New person",
  newPersonAsk: "What is their name?",
  personMaybe: "Is “{name}” somebody already in the address book?",
  personMaybeIn: "In the page “{page}”: is “{name}” somebody already in the address book?",
  personMaybeNew: "“{name}” is somebody else",
  personName: "Name",
  personCompany: "Company",
  personRole: "Role",
  personEmail: "Email",
  personPhone: "Phone",
  personNotes: "Notes",
  personNotesHint: "For example: prefers a call after 5 pm.",
  personPrivacy: "This stays here. Sharing a project carries only the name and the role they have "
    + "in that project: the contact details and the notes never leave this computer.",
  personTrash: "Move to the bin",
  personTrashAsk: "I move “{name}” to the bin. The projects they work on go on saying their name, "
    + "and the meetings stay where they are. Go ahead?",
  personTrashed: "“{name}” is in the bin.",
  personProjectsTitle: "Where they work",
  personProjectsNone: "Not in any project yet.",
  personAheadTitle: "Coming up",
  personMeetingsTitle: "What you said to each other",
  personMeetingsNone: "No meeting names them. A page with “with: {name}” at the top shows up here.",
  personTasksTitle: "How you left it",
  personTasksNone: "No open task assigned to them.",
  personAddWhere: "Which project?",
  personAddWhereNone: "They already work on every project you have.",
  personJoined: "Now working on “{project}”.",
  personLeft: "No longer working on “{project}”. Their card stays in the address book.",
  personNoName: "Person with no name",
  taskUntitled: "Task with no title",
  cardDoc: "The document",
  cardDocShort: "Document",
  cardDocMake: "Add a document",
  cardDocOff: "Unlink",
  cardDocOpenOne: "Open the document",
  cardDocHint: "For what does not fit in the notes: attachments, images, sub-pages. It is a page of "
    + "the project, and it is written like the others.",
  cardDocWhich: "Which document?",
  cardDocNew: "A new page",
  cardDocOk: "Link it",
  cardDocGone: "Document unlinked from “{name}”",
  cardFrom: "Mentioned in",
  cardFromOpen: "Open the page",
  cardFromUse: "Use as document",
  cardDocOwn: "Add its own",
  cardDocInherited: "It is the document of “{name}”, the main task.",
  cardDocLinked: "“{name}” is the task's document",
  copyTaskOpen: "(open task)",
  copyTaskDone: "(task done)",
  copyTaskGone: "(deleted task)",
  pageTaskOf: "Document of the task",
  pageTaskOpen: "Open the task",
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
    + "make a “Back up everything” first.",
  removalMac: "To remove it: in the Finder, drag it to the Bin from the Applications folder inside "
    + "your home folder. The app added to the Dock keeps data of its own, separate from Safari's: "
    + "removing it may delete them, so make a “Back up everything” first.",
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
  bootStep_folders: "connecting to the shared folders",
  versionUpToDate: "v{version} · up to date",
  installButton: "Install",
  searchLabel: "Search every project",
  searchTitle: "Search",
  searchEmpty: "Nothing with these words.",
  searchHint: "Arrows to choose, Enter to open. From anywhere: Ctrl+K",
  installHint: "To install it: “Share” — in iOS 26 from the ⋯ button next to the address — then "
    + "“Add to Home Screen”.",
  installMac: "To install it: Safari's File menu, then “Add to Dock…”.",

  installTitle: "Installation",
  installNow: "Install the app",
  installGuide: "Installation guide",
  installGuideUrl: "/en/app/install/",
  folderGuideUrl: "/en/app/install/#linking-a-folder",
  installClose: "Close",
  installStateInstalled: "The app is installed on this device: it opens from its own icon, in a window "
    + "of its own, and works without a connection too.",
  installStateReady: "The app can be installed: it will open from its own icon, in a window of its own, "
    + "and work without a connection too.",
  installStateChromium: "To install it: the install icon at the right-hand end of the address bar or, in "
    + "the browser's menu, the entry “Install…”.",
  installStateSafariMac: "To install it: Safari's File menu, then “Add to Dock…”, from macOS Sonoma. The "
    + "app added to the Dock keeps data of its own, separate from Safari's: projects started here are "
    + "carried into the app with “Back up everything” and “Import a project”.",
  installStateIos: "To install it: in Safari, “Share” (in iOS 26 from the ⋯ button), then “Add to "
    + "Home Screen”. The installed app keeps data of its own, separate from Safari's: projects started "
    + "here are carried into the app with “Back up everything” and “Import a project”.",
  installStateAndroid: "To install it: Chrome's ⋮ menu, then “Install app” or “Add to Home screen”.",
  installStateFirefox: "Firefox on a computer does not install web applications. With Chrome or Edge the "
    + "app installs and keeps a copy of everything in a folder by itself.",
  installStateOther: "This browser does not say how to install the app: the guide describes the steps "
    + "for Chrome, Edge and Safari.",
  backToPage: "Back to the app page",
  sourceLabel: "Source code",
  errorTitle: "Something did not work",
  errorText: "Reload the page. If it happens again, your work is still where you left it.",
  retry: "Reload",
  noStoreTitle: "This browser cannot remember anything",
  noStore: "You are in a private window, or the browser has site storage turned off. You can "
    + "use the app, but what you write goes when you close it: export before closing it.",

  // home
  homeTitle: "Your projects",
  newProject: "New project",
  projectNameLabel: "What it is called",
  projectNamePlaceholder: "September trade fair",
  projectDateLabel: "A date to keep an eye on, if there is one",
  projectDateKeyHint: "What it is called (delivery, fair…)",
  projectDateHint: "The day",
  propDateDefault: "date",
  propMarkDate: "Make this the project's date",
  createProject: "Create the project",
  cancelProject: "Never mind",
  folderTitle: "The folders for working as two",
  folderHint: "Every project goes in the folder you choose for it: one with this client, another "
    + "with that one, and the ones you do not share stay here and nowhere else. A folder inside "
    + "Dropbox, OneDrive, Google Drive or SharePoint carries the project to whoever has it, and "
    + "brings their work back.",
  folderWho: "Your name",
  folderNote: "The name appears on the copies kept when two people change the same page. Works on "
    + "a computer, with Chrome or Edge.",
  folderList: "Folders already used",
  folderEmpty: "No folders yet. Add one to share a project into it, or open the one somebody sent "
    + "you.",
  folderAdd: "Add a folder…",
  folderOpen: "Open a shared folder…",
  folderOpenOne: "Open",
  folderNewNote: "The projects indented below are in your folders and not yet in this app. Open "
    + "them when you need them: nothing comes in by itself.",
  folderForget: "Forget",
  folderResumeOne: "Take it up again",
  folderResume: "Take up the folder again",
  folderSeeAll: "See the folders",
  folderHere: "your own copy is here too",
  folderIsProject: "the folder is the project",
  folderNothingIn: "no project in here yet",
  folderMore: "and {n} more",
  folderToOpenOne: "one to open",
  folderToOpenMany: "{n} to open",
  folderForgetAsk: "I take “{folder}” off the list. The files stay where they are; the projects "
    + "inside it stop being shared. Go ahead?",
  folderLinkedOne: "Shared in one folder · as {who} · read at {time}",
  folderLinkedMany: "Shared in {n} folders · as {who} · read at {time}",
  folderNeverRead: "Shared in {n} folders · as {who} · not read yet",
  folderPrompt: "Waiting for your permission: {names}. Take them up once and let the browser "
    + "remember, or install the app: then it stops asking.",
  whoAsk: "What is your name? Whoever opens the folders you share will see it.",
  folderAdded: "Folder added. Now you can share a project into it.",
  folderError: "The folder cannot be read or written: {error}",
  shareWhere: "Which folder does it go in?",
  shareOther: "Another folder…",
  projectCopyOf: "{name} (second copy)",
  openedCopy: "“{name}” has arrived. A copy of “{other}” was already here: they stay two "
    + "separate projects, and the one that was here was not touched.",
  opened: "“{name}” has arrived. From now on it updates itself.",
  openedNothing: "There is no Plan Scope project in this folder.",
  sharedToggle: "Shared in the folder",
  sharedAdrift: "It says it is shared, but there is no folder to write it into: nothing leaves "
    + "from here. It happens to projects shared before 4.0, when there was a single folder.",
  sharedFix: "Choose where",
  sharedOff: "Tick to write it into a folder: I will let you choose which. From then on it saves itself, at every change: there is nothing to press.",
  sharedSoon: "It is written into the folder “{folder}” in a few seconds.",
  sharedWriting: "Writing into the folder “{folder}”…",
  sharedOn: "In the folder “{folder}”, sub-folder “{sub}” · written at {time} · updates itself at every change, within seconds.",
  sharedOnSelf: "In the folder “{folder}” · written at {time} · updates itself at every change, within seconds.",
  sharedNow: "From now on it saves itself into the folder, at every change.",
  pulled: "“{name}” updated by {who}: {added} added, {changed} updated, {conflicts} to compare",
  pulledTrashed: "“{name}” is in the bin: {who} put it there, and that holds for your copy too.",
  folderGone: "The folder of “{name}” is gone: the project stays here, but it is no longer shared.",

  // ---- the local folder: the copy of everything, written by the app rather than by whoever remembers
  backupTitle: "Automatic copy in a folder",
  backupHint: "Choose a folder and the app writes everything that is here into it by itself: "
    + "the same data as “Back up everything”, plus the images in the pages. From then on it "
    + "updates at every change, and there is nothing to press.",
  backupNote: "It also keeps one copy a day for the last thirty days, so a change made wrongly is "
    + "taken back from how it was yesterday. If the folder is inside Dropbox, iCloud or OneDrive, "
    + "the copy reaches your other computers by itself. This one is your copy: for working as two "
    + "there is the shared folder, which is another thing.",
  backupPick: "Choose the folder…",
  // The explanation beside the folder: why the permission lapses, and the way back when the
  // saved link stops working (1 December 2026).
  backupHelpTitle: "The browser's permission on the folder, and how to restore it",
  backupHelpWhy: "The browser lets the app write into the folder only with an explicit permission. With "
    + "the app open in a tab, the permission lapses when all its windows are closed: on the "
    + "next opening «Resume the folder» renews it with one click. If the browser offers «Allow "
    + "on every visit», the permission stays valid for the following openings too. With the app "
    + "installed, Chrome and Edge usually keep it without asking again.",
  backupHelpSign: "While the permission is missing, no copy reaches the folder: the line above says so, and "
    + "so does the line below the list of projects.",
  backupHelpFixIntro: "The saved link can also stop working, for example after a browser update: «Resume the "
    + "folder» opens no request, or the line says the browser no longer answers. In that case "
    + "the folder is linked again in three steps, and nothing is lost:",
  backupHelpFix1: "«Unlink the folder». The app forgets only the link: the files in the folder stay where "
    + "they are.",
  backupHelpFix2: "«Choose the folder…» and the same folder as before. When the browser asks, allow the "
    + "change, choosing «Allow on every visit» if it is offered.",
  backupHelpFix3: "To the question about the copies already there, «Write what is here into the folder»: "
    + "the data in the app is the most recent. «Bring the most recent copy back here» replaces "
    + "the current data with the copy's, and is only for going back to an earlier version.",
  // `biz/folder.js` says `stale` when the browser stopped answering about the saved folder.
  backupStale: "Chrome no longer answers permission requests for the folder «{folder}». "
    + "Choose it again with «Choose the folder…»: the files stay where they are, and the app asks "
    + "what to do with the copies it finds.",
  folderStale: "Chrome no longer answers permission requests for the folder «{folder}». "
    + "Remove it with «Forget» and add it again: the files stay where they are.",
  backupResume: "Resume the folder",
  backupUnlink: "Unlink the folder",
  backupUnlinkAsk: "The app stops writing into the folder. The files there stay where they are. "
    + "Go ahead?",
  backupUnavailable: "This browser cannot write into a folder: that takes Chrome or Edge on a "
    + "computer. Here there is “Back up everything”, in the ⋯ menu, which makes the same file.",
  backupNone: "No folder linked.",
  backupPrompt: "The folder “{folder}” is waiting for your permission: “Resume the folder” renews "
    + "it with one click. With the app installed the browser usually stops asking.",
  backupLinked: "Folder “{folder}” · last copy {when}.",
  backupNever: "Folder “{folder}” · the first copy comes at the next change.",
  backupError: "The folder “{folder}” answers {error}. Check that it is still there, or choose "
    + "another one.",
  backupDone: "Folder linked. From now on the copy writes itself.",
  backupChoose: "Choose what to do",
  backupHeld: "The folder “{folder}” already held copies, so nothing was written to it. "
    + "Choose whether to bring back what is there or write what you have here.",
  backupHeldStill: "Nothing was written to the folder. You can choose whenever you like.",
  backupFoundAsk: "This folder already holds {n} copies, the most recent from {when}. "
    + "What should I do?",
  backupFoundRestore: "Bring the most recent copy back here",
  backupFoundMine: "Write what is here into the folder",
  backupCopies: "The copies in the folder",
  backupCopiesNone: "The first copy comes as soon as you link the folder.",
  backupCopyLatest: "Current copy",
  backupRestore: "Bring this one back",
  backupRestoreAsk: "I bring the archive back to how it was in this copy. What is in the app now "
    + "is replaced, and there is no undo. Go ahead?",
  backupRestoreDone: "Archive brought back: {records} records and {images} images.",
  backupRestoreFail: "The copy stays as it is: {reason}",
  backupNoFolder: "No folder linked.",
  backupNoPermission: "The folder is waiting for your permission: renew it with “Resume the folder” and try again.",
  backupCopyGone: "This copy is no longer in the folder.",
  logTitle: "From the folder",
  logLine: "{who}: {added} added, {changed} updated, {conflicts} to compare",
  logPages: " — {titles}",
  logTrashed: "{who} put it in the bin",
  dropFolder: "Remove the shared folder",
  dropTitle: "Remove the shared folder?",
  dropTextSelf: "I stop following the folder “{folder}”. The folder itself is untouched: it "
    + "belongs to whoever shared it with you, and the work you have here stays here. The project "
    + "stops updating itself.",
  dropText: "“{folder}” goes from the shared folder, for everybody. Here the project stays where it is; "
    + "whoever has it keeps it, but it stops being shared. There is no undo.",
  dropConfirm: "Remove the folder",
  dropped: "Folder removed.",
  todayTitle: "Coming up",
  todayCalendar: "The whole calendar",
  homeSortLabel: "Sort by",
  homeSortRecent: "Last change",
  homeSortDue: "Deadline",
  homeSortName: "Name",
  homeViewLabel: "View",
  homeViewCards: "Cards",
  homeViewList: "List",
  meetingOne: "1 meeting",
  meetingMany: "{n} meetings",
  cardEdited: "Changed",
  cardCreated: "Created {when}",
  cardEmpty: "Empty so far. It starts with a page or a task.",
  cardMore: "+ {n} more",
  cardFirstPage: "Write the first page",
  cardFirstTask: "Add a task",
  cardShared: "Shared",
  cardNoTasks: "no tasks",
  agoNow: "just now",
  agoMinutes: "{n} min ago",
  agoHour: "an hour ago",
  agoHours: "{n} hours ago",
  agoYesterday: "yesterday",
  agoDays: "{n} days ago",
  pinAdd: "Pin to the top",
  pinRemove: "Unpin",
  projectSearch: "Find a project",
  projectsNoName: "No project by this name.",
  archivedShow: "Archived · {n}",
  archivedTitle: "Archived",
  archivedBadge: "Archived",
  archiveProject: "Archive",
  unarchiveProject: "Bring back to the projects",
  archivedDone: "“{name}” is archived.",
  unarchivedDone: "“{name}” is back among the projects.",
  treeFromTemplate: "From a template…",
  pageTplAsk: "Which template?",
  pageTpl_minutes: "Meeting minutes",
  pageTpl_brief: "Brief",
  pageTpl_checklist: "Checklist",
  pageTplBody_minutes: "## Present\n\n- \n\n## Points discussed\n\n- \n\n## Decisions\n\n> [!decisione]\n> by:\n\n## Next steps\n\n- [ ] \n",
  pageTplBody_brief: "## Goal\n\nOne sentence: what has to be true at the end.\n\n## For whom\n\n- \n\n"
    + "## Constraints\n\n- \n\n## What is delivered\n\n- \n",
  pageTplBody_checklist: "## Before\n\n- [ ] \n\n## During\n\n- [ ] \n\n## After\n\n- [ ] \n",
  outlineTitle: "On this page",
  wordOne: "1 word",
  wordMany: "{n} words",
  readMinutes: "{n} min read",
  lastContact: "last contact {when}",
  agoToday: "today",
  meetRepeat: "Repeats",
  propRepeat: "repeats",
  repeat_none: "Does not repeat",
  repeat_week: "Every week",
  repeat_fortnight: "Every 2 weeks",
  repeat_month: "Every month",
  todayEmpty: "Nothing on this week. Have a good day.",
  dueLateTitle: "Late",
  dueTodayTitle: "Today",
  dueTomorrowTitle: "Tomorrow",
  dueLaterTitle: "The days ahead",
  homeEmpty: "The first project starts here. Give it a name: the rest gets added as you go.",
  importProject: "Import a project",
  backupAll: "Back up everything",
  openTrash: "Bin",
  storageUsed: "Space used: {size}",
  storageTight: "Space is running out. The projects that matter are worth exporting.",
  projectProgress: "{done} of {total}",
  projectLate: "{n} late",
  projectDueWeek: "{n} due",
  eventIn: "in {n} days",
  eventToday: "is today",
  eventPast: "{n} days ago",
  eventTomorrow: "tomorrow",

  // project
  projectUntitled: "Project with no name",
  dueLate: "late",
  dueToday: "today",
  dueTomorrow: "tomorrow",
  docsTitle: "Documents",
  planTitle: "Plan",
  // the project dashboard
  nowTitle: "What needs doing now",
  nowGo: "The whole plan →",
  nowHigh: "High priority",
  nowBlocked: "Blocked",
  nowDecide: "To decide",
  byDay: "by {date}",
  inDays: "in {n} days",
  nowNotesEmpty: "{title}: the notes are still empty",
  nowWaits: "waiting for: {title}",
  nowFrom: "from: {title}",
  decideDo: "Record the choice",
  notesWrite: "Write the notes",
  nowCountLate: "{n} late",
  nowCountToday: "{n} today",
  nowCountDecide: "{n} to decide",
  nowCountHigh: "{n} high priority",
  nowCountBlockedOne: "1 blocked",
  nowCountBlocked: "{n} blocked",
  nowCountStalledOne: "1 gone quiet",
  nowCountStalled: "{n} gone quiet",
  nowStalledSince: "quiet, {when}",
  nowStalledIn: "In “{column}”, with no news since",
  nowStalledLast: "Last entry: “{text}”",
  nowStalledWrite: "Add an entry",
  diaryTitle: "What has happened",
  diaryCountOne: "one log entry",
  diaryCount: "{n} log entries",
  diaryOpenTask: "Open the log of “{title}”",
  diaryAll: "{n} more ↓",
  weekCopy: "Copy the week",
  weekCopied: "The summary of the week is on the clipboard.",
  weekRange: "what has been done from {from} to {to}",
  weekMeetings: "Meetings",
  weekWith: "with {name}",
  diaryLess: "Only the first ones ↑",
  nowCountNotesOne: "1 note to write",
  nowCountNotes: "{n} notes to write",
  nowMore: "{n} more ↓",
  nowLess: "Only the first ones ↑",
  nowStart: "The project is empty. Deadlines, delays, decisions and notes to write will show up here.",
  nowStartTask: "+ The first task",
  nowStartMeeting: "+ An appointment",
  nowStartPage: "+ The brief",
  nowQuiet: "All in order.",
  nowQuietNext: "Next deadline: \"{title}\", {date}.",
  planCount: "{done} of {total} done",
  planMilestone: "Next milestone",
  planBeforeOne: "before it, 1 open task",
  planBefore: "before it, {n} open tasks",
  planBeforeNone: "nothing open before it",
  weeksTitle4: "The next four weeks",
  weeksTitle2: "The next two weeks",
  weeksMilestone: "milestone",
  weeksMeeting: "meeting",
  weeksEmpty: "Nothing with a date in these weeks.",
  nowBriefTitle: "Brief",
  weeksUndatedOne: "1 task without a date is not shown here.",
  weeksUndated: "{n} tasks without a date are not shown here.",
  metTitle: "Recent meetings",
  metGo: "All the meetings →",
  metEmpty: "No meetings yet. Once its moment has passed, an appointment becomes the place for the notes.",
  metNoNotes: "No notes.",
  metDecisionOne: "1 open decision",
  metDecisions: "{n} open decisions",
  metBoxes: "where we left it: {done} of {total} done",
  nextTitle: "The next meeting",
  nextGo: "Calendar →",
  nextEmpty: "No appointments coming up.",
  nextWith: "with {who}",
  rowOpenProject: "Open the project «{name}»",
  nextTalk: "To discuss",
  nextTalkWith: "To discuss with {who}",
  nextLast: "Last time, {date}:",
  nextOpen: "Open the notes",
  decisionsTitle: "Decisions",
  decisionsEmpty: "No decisions. In a page, \"/\" then \"Decision\": the question, and below it \"by:\" with the day.",
  decisionOpen: "Open",
  decisionMade: "Made",
  decisionBy: "open · by {date}",
  decisionChoice: "choice: {choice}",
  decisionChoiceKey: "choice",
  decisionDecidedKey: "decided",
  decidePrompt: "\"{question}\": what was decided?",
  decideOk: "Record",
  decided: "Decision made: {choice}",
  waitingTitle: "Waiting for",
  waitingHolds: "holds up {titles}",
  waitingDue: "expected {date}",
  changePage: "Page",
  changePageNew: "New page",
  tickedDone: "\"{name}\" marked as done",
  personOpenOne: "1 open",
  personOpen: "{n} open",
  personOpenNone: "no open tasks",
  personLate: "{n} late",
  personBlockedOne: "1 blocked",
  personBlocked: "{n} blocked",
  personLastToday: "spoken to today",
  personLastYesterday: "spoken to yesterday",
  personLast: "last contact {when}",
  pagePlaceholder: "Title of the page",
  addPage: "Add",
  pagesEmpty: "No pages yet. The brief is usually the first one.",
  taskPlaceholder: "What needs doing?",
  taskPlaceholderShort: "New task",
  calNewTask: "What needs doing on {day}?",
  calDayAsk: "On {day}: what goes in?",
  calDayTask: "A task",
  calDayMeeting: "An appointment",
  addTask: "Add",
  tasksEmpty: "No tasks yet. A title is enough: the date can come later.",
  taskDone: "Done",
  taskUndone: "To do",
  removeTask: "Move to the bin",
  removePage: "Move to the bin",
  renamePage: "Rename the page",
  renamePagePrompt: "What is the page called?",
  newSubpage: "New sub-page inside this one",
  newSubpagePrompt: "What is the sub-page called?",
  newSibling: "New page beside this one",
  newPagePrompt: "What is the page called?",
  treeAddPage: "+ Page",
  pageMoved: "Page moved",
  movePageUnder: "Move under…",
  movePagePrompt: "Where does this page go?",
  movePageTop: "To the top",
  movePageUp: "Move up",
  movePageDown: "Move down",
  treeAddSubpage: "+ Sub-page of this one",
  pageTitleHint: "The title is changed here: type over it.",
  emptyProject: "Empty the project",
  emptiedProject: "“{name}” emptied: pages and tasks are in the bin",
  // The names of the three starting columns. They are **data** and not labels: the moment the
  // project exists they belong to whoever keeps it, who can rename them. So they are translated
  // when the project is created and never when it is drawn.
  column_todo: "To do",
  column_doing: "In progress",
  column_done: "Done",
  viewKanban: "Board",
  viewCalendar: "Calendar",
  viewTimeline: "Timeline",
  planMoreLabel: "More about the plan",
  pasteOpen: "Paste a list of tasks",
  pasteTitle: "Paste a list",
  pasteHint: "One line, one task. \"@2026-09-20\" is the deadline, \"@Giulia\" who takes it, "
    + "\"#print\" a tag, a trailing \"!\" a high priority, \"?7\" a check in seven days and \"+Rossi\" "
    + "a contact from the address book. Dashes and list boxes are fine as they are.",
  pasteCount: "{n} tasks ready",
  pasteNone: "No lines to read.",
  pasteAdd: "Add to the board",
  pasted: "{n} tasks added",
  copyForAssistant: "Copy for an AI assistant",
  copied: "Copied. Paste it into your assistant: the tasks it gives back can be pasted onto the "
    + "board.",
  copyFailed: "The browser did not allow the copy.",
  copyPageLead: "These are the notes of a project, in Markdown. Read them and answer what I ask "
    + "below. If I ask for tasks, write one per line, with the deadline as @YYYY-MM-DD and tags "
    + "as #word.",
  copyPlanLead: "This is the plan of a project: the tasks, with column, deadline and owner. Read "
    + "it and answer what I ask below. If I ask for new tasks, write one per line, with the "
    + "deadline as @YYYY-MM-DD and tags as #word.",
  exportIcs: "Export as a calendar (.ics)",
  exportCsv: "Export the tasks as CSV",
  exportHtml: "Export as a web page",
  printPage: "Print or save as PDF",
  printHint: "The browser makes the PDF: in the print window choose \"Save as PDF\".",
  cardIcs: "Add to calendar (.ics)",
  cardGoogle: "Open in Google Calendar",
  calendarCopy: "It is a copy: what you change in the calendar does not come back here.",
  icsNone: "No task has a date.",
  csvColumn: "Column",
  csvTags: "Tags",
  csvDone: "Done",
  boardEmptyColumn: "No tasks",
  htmlFooter: "From Plan Scope, {date}. The data stays on the computer of whoever wrote it.",
  tlNoDate: "No date",
  tlEmpty: "No tasks yet. Add one from the board and it will show up here.",
  zoomOut: "See more days",
  zoomIn: "See closer",
  filtersOpen: "Filters",
  filtersClear: "Clear the filters",
  filterTag: "Tag",
  filterAssignee: "Assignee",
  filterNoTag: "No tag",
  filterNoAssignee: "Nobody yet",
  columnAdd: "Add a column",
  columnNew: "New column",
  columnRename: "Rename",
  columnRemove: "Remove the column (only when empty)",
  columnRenamePrompt: "What is the column called?",
  columnMoveTo: "What was in it goes into this column:",
  columnMoveOk: "Remove the column",
  taskMoved: "Task moved",
  cardTitle: "Task",
  cardTitlePlaceholder: "Title of the task",
  countChecklist: "Checklist: {done} of {all} items ticked",
  countSubtasks: "Sub-tasks: {done} of {all} done",
  fieldTitle: "Title",
  fieldNotes: "Notes",
  fieldStart: "Starts on",
  fieldEnd: "Due on",
  fieldPriority: "Priority",
  fieldAssignee: "Who is on it",
  fieldTags: "Tags, separated by commas",
  fieldChecklist: "Checklist",
  fieldBlocked: "Waits for",
  fieldMilestone: "It is a milestone",
  fieldMilestoneHint: "A date that counts. On the timeline it becomes a diamond on a single day "
    + "instead of a bar, on the board and the calendar it carries a “Milestone” badge, and, once "
    + "ticked, the app marks the moment.",
  cardListsHint: "A sub-task is a real card, with its own date and owner, and it shows on the "
    + "board. A checklist item stays in here.",
  checklistAdd: "Add an item",
  checklistPlaceholder: "What is left?",
  // A task's log. Not «Diary»: in British English that word is already the agenda, and one word
  // keeps one meaning across the app.
  cardDiary: "Log",
  cardTabDetails: "Details",
  cardTabDiaryN: "Log · {n}",
  cardSubtasksOpen: "+ Sub-task",
  cardChecklistOpen: "+ Checklist",
  cardDiaryHint: "This is where what has been done is written down, day by day: a call, a delivery, "
    + "an answer. The notes describe the task; the log tells what has happened.",
  diaryPlaceholder: "What has been done?",
  diaryDate: "Day of the entry",
  diaryAdd: "Add to the log",
  diarySave: "Save the correction",
  diaryCancel: "Cancel the correction",
  diaryEdit: "Correct the entry",
  diaryRemove: "Remove the entry",
  diaryRemoved: "The entry has been removed from the log.",
  diaryPutBack: "Put it back",
  diaryToday: "Today",
  diaryYesterday: "Yesterday",
  diaryMetIn: "Mentioned in the meeting",
  // A task's contacts, apart from who is on it: the customer a quote goes to.
  cardContacts: "Contacts",
  cardContactPlaceholder: "A name from the address book, or a new one",
  cardContactAdd: "Add",
  cardContactOpen: "Open {name}'s card",
  cardContactRemove: "Remove {name} from this task",
  cardContactGone: "{name} is no longer among the task's contacts. The card stays in the address book.",
  mentionMenu: "People",
  personAboutTitle: "Tasks they are involved in",
  // The day to look at a task again, even a done one, and how it ended.
  fieldRecheck: "Check again on",
  fieldRecheckHint: "The day to look at it again, even once it is done: to chase a quote, for "
    + "instance. On that day it comes back in “What needs doing now”, among the deadlines and in the reminders.",
  recheckInWeek: "In a week",
  recheckOff: "Remove the date",
  chaseDone: "Chased",
  chaseWrite: "Write to {name}",
  chaseMailSubject: "{title}",
  chaseMailBody: "Good morning,\n\nWe are writing about “{title}”. We remain available for any "
    + "clarification and look forward to your reply.\n\nKind regards",
  chaseMailBodySigned: "Good morning,\n\nWe are writing about “{title}”. We remain available for any "
    + "clarification and look forward to your reply.\n\nKind regards\n{who}",
  chasedSaid: "The chase is in the log. The next check is in a week.",
  settleOpen: "Outcome…",
  settleAsk: "What is the outcome?",
  settleOk: "Record the outcome",
  outcome_won: "Accepted",
  outcome_lost: "Not accepted",
  outcomeSaid_won: "Outcome: accepted on {date}",
  outcomeSaid_lost: "Outcome: not accepted on {date}",
  outcomeClear: "Remove the outcome",
  outcomeCleared: "The outcome has been removed.",
  settledSaid_won: "Outcome recorded: accepted. The checks are over.",
  settledSaid_lost: "Outcome recorded: not accepted. The checks are over.",
  diaryChased: "Chased.",
  diaryOutcome_won: "Outcome: accepted.",
  diaryOutcome_lost: "Outcome: not accepted.",
  tipRecheck: "To check again on {date}",
  tipRecheckWith: "with {names}",
  tipRecheckDetail: "On that day it comes back among the things to do.",
  nowRecheckWhen: "check, {when}",
  nowCountRecheckOne: "1 to check again",
  nowCountRecheck: "{n} to check again",
  dueRecheck: "to check again",
  dueRecheckWith: "to check again with {names}",
  remindRecheck: "{title}: to check again on {when}",
  icsRecheck: "Check again: {title}",
  awaitTitle: "Waiting for an answer",
  filterContact: "Contact",
  awaitStats: "{won} accepted out of {total} in the last six months",
  awaitStatsOne: "1 accepted out of {total} in the last six months",
  personDiaryTitle: "Mentioned in the log",
  tlDiaryOne: "Log, {date}: “{text}”",
  tlDiaryMany: "Log, {date}: {n} entries, the first “{text}”",
  diaryLast: "Last log entry: {date}",
  tipDiary: "Log: {n} entries",
  tipDiaryOne: "Log: one entry",
  tipDiaryLast: "{date}: “{text}”",
  tipDiaryLastBy: "{date}, {by}: “{text}”",
  tipDiaryWrite: "Add an entry",
  showMore: "Show more",
  showLess: "Show less",
  priorityNone: "None",
  priorityLow: "Low",
  priorityHigh: "High",
  hintRepeat: "Repeats {every}: once ticked, a new one appears",
  tipRepeat: "Repeats {every}",
  tipRepeatNext: "the next one on {date}",
  tipRepeatUntil: "the next one on {date}, until {until}",
  tipRepeatLast: "this is the last one in the series",
  tipLate: "{n} days late",
  tipLateOne: "One day late",
  tipLateWas: "it was due on {date}",
  tipHigh: "High priority",
  tipHighBy: "due by {date}",
  tipHighNone: "it comes before the others",
  tipBlocked: "Blocked",
  tipBlockedBy: "waiting for «{title}»",
  tipBlockedMore: "waiting for «{title}» and {n} more",
  tipOpen: "Open «{title}»",
  tipDecide: "To decide",
  tipDecideBy: "To decide by {date}",
  tipDecideLate: "To decide: {date} has passed",
  tipDecideIn: "in the notes of «{title}»",
  tipNotes: "Notes to write",
  tipNotesDetail: "«{title}» took place {when} and has no notes",
  tipWaitingOne: "Holds up another task",
  tipWaiting: "Holds up {n} tasks",
  tipMilestone: "Milestone",
  seriesRepeats: "Repeats",
  seriesClose: "Close the series",
  seriesEnd: "End the series",
  seriesEnded: "Series closed: no more will appear",
  seriesThen: "then {date}",
  seriesLast: "the last one",
  seriesEvery: "Repeats {every}",
  seriesNext: "next on {date}",
  seriesUntil: "until {date}",
  seriesNth: "occurrence {n}",
  fieldRepeatUntil: "Until (optional)",
  fieldRepeat: "Repeats",
  fieldRepeatHint: "Once ticked, it stays done and a new one appears, a period later: the calendar "
    + "and the timeline only ever show the next one. To stop it, “End the series”.",
  repeatNever: "Never",
  repeatDaily: "Every day",
  repeatWeekly: "Every week",
  repeatBiweekly: "Every two weeks",
  repeatMonthly: "Every month",
  repeatShort_daily: "every day",
  repeatShort_weekly: "every week",
  repeatShort_biweekly: "every two weeks",
  repeatShort_monthly: "every month",
  repeated: "Done. The next one is due on {date}",
  selectCount: "{n} selected",
  selectMove: "Move to…",
  selectAssign: "Assign to…",
  selectTag: "Add a tag…",
  selectTrash: "Move to the bin",
  selectClear: "Clear the selection",
  selectHint: "Shift+click selects more cards",
  selectDone: "{n} tasks changed",
  selectTrashed: "{n} tasks in the bin",
  cardSubtasks: "Sub-tasks",
  subtaskPlaceholder: "A part of this task",
  subtaskAdd: "Add",
  cardParentOf: "Part of “{name}”",
  cardParentOpen: "Open the parent",
  checklistPromote: "Make it a task",
  csvParent: "Part of",
  cardClose: "Close",
  cardDelete: "Move to the bin",
  blockedNone: "Nothing",
  blockedBy: "Waits for: {name}",
  milestoneShort: "Milestone",
  moveTomorrow: "Move to tomorrow",
  calToday: "Today",
  calPrev: "Previous month",
  calNext: "Next month",
  calMore: "+{n}",
  calEmpty: "Nothing this month.",
  exportProject: "Export the project",
  exportData: "Export the data only",
  renameProject: "Rename",
  trashProject: "Move to the bin",
  exportInvite: "This project has never been exported. A file on disk is your copy.",
  exportedOn: "Exported on {date}",
  renamePrompt: "What is it called now?",

  // page
  pageUntitled: "Page with no title",
  pageMade: "Page created: {name}",
  treeLabel: "The project's pages",
  treeStarred: "Favourites",
  treeRecent: "Opened recently",
  treePages: "Pages",
  treeMeetings: "Meetings",
  starAdd: "Add to favourites",
  starRemove: "Remove from favourites",
  pageTitlePlaceholder: "Title",
  bodyPlaceholder: "Write here.",
  editorNoteOff: "Hide how to write",
  editorNoteOn: "Show how to write",
  editorNote: "Just write. On an empty line: / opens the list of blocks, “# ” makes a heading, "
    + "“- ” a list. The ⣿ handle beside a block moves it, or turns it into something else if you "
    + "press it.",
  sourceView: "See the source",
  pageMoreLabel: "More about this page",
  richView: "Back to writing",

  // the blocks, and the words of the menu
  addBlock: "Add a block",
  dragHandle: "Drag to move, click to turn into — with a keyboard, Alt and the arrows",
  blockMoved: "Block moved",
  markBoldLabel: "Bold",
  markItalicLabel: "Italic",
  markStrikeLabel: "Strikethrough",
  markCodeLabel: "Code",
  markLinkLabel: "Link",
  markPageLabel: "Link to a page",
  linkPrompt: "Where does the link go?",
  menuTitle: "Add a block",
  menuPeople: "Who?",
  menuChange: "Turn into",
  blockDuplicate: "Duplicate",
  blockDelete: "Delete the block",
  blockRemoved: "Block deleted",
  menuFind: "Search",
  sampleHeading: "Heading",
  sampleText: "Ordinary text",
  sampleItem: "An item",
  sampleQuote: "A quotation",
  sampleNote: "A highlighted note",
  sampleDecision: "Light or dark background? by: 26/9",
  menuEmpty: "Nothing by that name.",
  menuClose: "Close",
  newsTitle: "Plan Scope has been updated to version {version}. What's new:",
  newsClose: "Close",
  askOk: "OK",
  askCancel: "Leave it",
  askField: "The answer",
  askSelect: "The choice",
  blockParagraph: "Text",
  blockHeading1: "Large heading",
  blockHeading2: "Medium heading",
  blockHeading3: "Small heading",
  blockList: "Bulleted list",
  blockOrdered: "Numbered list",
  blockCheck: "Checklist",
  blockTask: "Project task",
  taskAsk: "What needs doing?",
  taskMade: "“{name}” is on the board.",
  taskMadeSub: "“{name}” is a sub-task of “{parent}”.",
  taskChipOpen: "open",
  taskRemove: "Delete the task",
  taskRemoved: "“{name}” deleted, and its line with it.",
  taskChipDone: "done",
  taskChipGone: "deleted",
  taskGoneHint: "That task is gone: it was deleted from the board.",
  blockQuote: "Quote",
  blockCallout: "Highlighted box",
  blockDecision: "Decision",
  blockCode: "Code",
  blockDivider: "Divider",
  blockTable: "Table",
  callout_nota: "Note",
  callout_attenzione: "Careful",
  callout_fatto: "Done",
  callout_decisione: "Decision",
  saveSaved: "Saved",
  saveSaving: "Saving…",
  saveFailed: "Saving failed. Export the project so nothing is lost.",
  addImage: "Add an image",
  exportPage: "Export as Markdown",
  imageTooBig: "The image is over {size}. Make it smaller first, or export it lighter.",
  imageAdded: "Image added",
  addFile: "Attach a file",
  fileTooBig: "The file is over {size}.",
  fileAdded: "File attached: {name}",
  fileMissing: "This file is not here any more.",

  // trash
  trashTitle: "Bin",
  trashNote: "What you throw away stays here for thirty days, then it goes on its own.",
  trashEmpty: "The bin is empty.",
  trashPurge: "Empty the bin",
  purgeTitle: "Empty the bin?",
  purgeText: "What is in the bin — {count} in all — goes for good. There is no undo.",
  purgeConfirm: "Empty",
  purged: "Bin emptied.",
  trashBack: "Go back",
  restore: "Restore",
  kindProject: "Project",
  kindPage: "Page",
  kindTask: "Task",
  kindPerson: "Person",
  trashedOn: "In the bin since {date}",

  // snackbar
  undo: "Undo",
  undone: "Put back",
  trashedProject: "“{name}” is in the bin",
  trashedPage: "“{name}” is in the bin",
  trashedTask: "“{name}” is in the bin",
  restoredOne: "“{name}” is back where it was",

  // import and export
  importTitle: "You are about to import",
  importSummary: "{name}: {pages}, {tasks}, {assets}",
  importNew: "Import as a new project",
  importReplace: "Replace “{name}”",
  importUpdate: "Update “{name}”",
  importUpdateHint: "It is a copy of “{name}”: updating takes what is newer in the file and "
    + "leaves the rest as it is. A page changed on both sides stays twice, with the date in the title.",
  updated: "“{name}” updated: {added} added, {changed} updated, {conflicts} to compare",
  copyFromFile: "{title} (from the file of {date})",
  copyFrom: "{title} ({name}'s copy)",
  someone: "somebody else",
  importRestore: "Put everything back",
  importBackupSummary: "Backup of {date}: {projects}, {pages}, {tasks}. It replaces what is here "
    + "now — a copy of that is downloaded first, so you can go back.",
  importCancel: "Never mind",
  importForeign: "From {app}, as far as it carries over:",
  importDone: "“{name}” imported",
  importNotJson: "This file cannot be read: it is not a Plan Scope export.",
  importNotExport: "This file holds no Plan Scope project.",
  importOtherApp: "This file comes from another app.",
  importNewer: "This file comes from a newer version of the app. Update it and try again.",
  importNothing: "The file holds nothing to import.",
  importMissingAsset: "The file is incomplete: it promises images that are not in it.",
  zipNotArchive: "This file is not a readable archive.",
  zipBroken: "The archive is damaged: some of it does not add up.",
  zipCompressed: "The archive is compressed in a way this app does not read.",
  backupFileDone: "Backup written: {name}. It holds the text; for the images, export the project.",
  backupNothing: "There is nothing to save yet.",
  restoreDone: "{n} things put back.",

  // the achievements
  awardsTitle: "Milestones",
  awardsNote: "They live here and nowhere else: no notifications, no score.",
  awardsWaiting: "Not yet",
  awardNew: "Milestone: {name}",
  soundOn: "Turn the sound on",
  soundOff: "Turn the sound off",
  award_firstProject: "The first project",
  award_firstDone: "The first thing finished",
  award_firstMilestone: "The first milestone reached",
  award_tenPages: "Ten pages written",
  award_firstExport: "The first copy kept safe",
  award_projectComplete: "A project seen through",
  award_fiftyDone: "Fifty things finished",
  award_twoHundredDone: "Two hundred things finished",
  award_tenDays: "Ten days of work",
  award_thirtyDays: "Thirty days of work",
  awardsCount: "{have} of {need}",

  // the templates, and the demo project
  templateLabel: "What you start from",
  tpl_event: "Event",
  tpl_event_date: "event",
  tpl_campaign_date: "start",
  tpl_launch_date: "launch",
  tpl_event_lead: "Before, during and after: sixteen things to do and three milestones.",
  tpl_campaign: "Campaign",
  tpl_campaign_lead: "Message, channels, a content calendar, a write-up.",
  tpl_launch: "Launch",
  tpl_launch_lead: "What changes for whoever uses it, and the fortnight after.",
  tpl_guide: "Guide",
  tpl_guide_lead: "Four pages to read in the editor itself, and four things to tick. Then it "
    + "goes to the bin.",
  gd_page_write: "Writing",
  gd_body_write: "This page is a real document: you can change it, and what you write saves itself, "
    + "letter by letter. There is no “save” button.\n\n"
    + "## Blocks\n\nEvery line is a block: a text, a heading, a list item. To add one, press **/** on an "
    + "empty line and choose from the list, or use the **+** that appears on the left.\n\n"
    + "The shortcuts of people who write fast, at the start of an empty line:\n\n"
    + "- “# ” makes a large heading, “## ” a medium one, “### ” a small one\n"
    + "- “- ” makes a list, “1. ” a numbered list, “[] ” a checklist\n"
    + "- “> ” makes a quote, “``` ” a code block\n\n"
    + "## Turn, move, format\n\nThe handle ⣿ beside a block moves it when dragged and opens "
    + "“Turn into” when pressed: a text becomes a heading without retyping. Select a word and the "
    + "strip appears with **bold**, *italic*, ~~strikethrough~~, `code` and link — or use Ctrl+B, "
    + "Ctrl+I, Ctrl+E.\n\n"
    + "## Linking pages\n\nWrite a page's title between double square brackets, like [[Planning]], and "
    + "it becomes a link. If the page is not there yet the link is dotted, and clicking it makes the "
    + "page. At the bottom of the left column you also see **who points here**.\n\n"
    + "## Naming people\n\nType “@” and pick who: the name stays in the text as @Giulia, coloured, "
    + "and a click opens their card in the address book. A name that is not in the address book gets "
    + "in on its own when you close the page. On their card, a person finds the pages that name them.\n\n"
    + "## The tree of pages\n\nThe left column is the project's index. From there you add a page or "
    + "a sub-page, and move the ones there are: take a row by its ⠿ handle and drag it. **Up and "
    + "down** chooses which rows it goes between; **left and right** chooses the level: further "
    + "right it becomes a chapter of the row above, further left it climbs back to the top. The line "
    + "appears exactly where it will land, at its indent. The same from the page's ⋯ menu: “Move "
    + "under…”, “Move up”, “Move down”. The title is changed by typing in the field at the top.\n\n"
    + "> [!nota]\n> Pages have **tags**, on the line under the title: they help find them with the "
    + "search (Ctrl+K) and group them in the project's list. Under the tags sit the **properties** — "
    + "type, status, client, whatever you need — and “See as a table”, in the project, puts them in columns.\n\n"
    + "## Images, attachments and tables\n\n“Add an image” at the top puts the picture where your "
    + "caret is; “Attach a file” does the same with a PDF or a sheet, which stays inside the project. "
    + "In a table, Enter goes to the row below and Tab to the next cell.\n\n"
    + "## From Word\n\nPaste from Word or Google Docs: headings, lists and tables arrive as blocks, "
    + "not as lines.\n\n"
    + "## Versions\n\nEvery ten minutes of writing the app keeps a snapshot of the page, and keeps "
    + "thirty. ⋯ menu → “Versions”: pick a moment, see what would change paragraph by paragraph, and "
    + "go back there if you want.\n\n"
    + "| What | Where |\n| --- | --- |\n| The Markdown source | ⋯ menu → “See the source” |\n"
    + "| The page on paper or as PDF | ⋯ menu → “Print or save as PDF” |\n",
  gd_page_plan: "Planning",
  gd_body_plan: "Every project has a **plan**: the tasks, on a board of columns, in a calendar and on "
    + "a timeline. They are three views of the same list.\n\n"
    + "## The board\n\nOne card per task. The columns are yours: rename them, add one, remove the empty "
    + "ones. The last one marks what is done — the plan bar, on the project page, counts that.\n\n"
    + "- Drag a card to change its column\n- The small box marks it done\n"
    + "- A click opens the card: dates, notes, owner, priority, tags, checklist, and what it waits for\n"
    + "- Shift+click picks several cards: the bar at the bottom moves, assigns and tags them at once\n\n"
    + "## Sub-tasks and checklists\n\nOn the card, “Sub-tasks” are real tasks — with a date and an "
    + "owner — hanging from this one, and they show indented under the card. The **checklist** is for "
    + "the small things; an item that grows has “Make it a task”.\n\n"
    + "## The log\n\nIn the card's “Log” tab, the task's **log** keeps what has been done: one entry at "
    + "a time, with its day — today, or a day already past — and the name of whoever wrote it, when "
    + "the app knows it from the shared folder. Ctrl+Enter, or ⌘+Enter, adds the entry. On the card "
    + "the ✎ mark gives the day of the latest entry. With a shared folder the two people's entries "
    + "add up, and neither replaces the other.\n\n"
    + "In an entry, “@Marco” leads to Marco's card and “[[Brief]]” opens the page, when they exist; "
    + "the person's card gathers the entries that mention them. The meetings that hooked the task "
    + "show in the log too. On the timeline every day with an entry is a dot under the bar.\n\n"
    + "On the project page, “What has happened” brings together the entries of every task and the "
    + "latest changes; “Copy the week” puts the summary of the last seven days on the clipboard, by "
    + "task, ready for an email. “What needs doing now” points out the tasks begun and silent for "
    + "ten days.\n\n"
    + "## Contacts and checks\n\nA task's **contacts** are the people it is about — the customer of a "
    + "quote — not who does it: they come from the address book, and beside each name are the commands "
    + "to write and to call. In the notes and the log, “@” opens the list of names.\n\n"
    + "**Check again on** sets the day to look at a task again, even once it is done: a quote sent is "
    + "done, the answer is not. On that day the task comes back in “What needs doing now”, among the "
    + "deadlines and in the reminders. “Chased” writes it in the log and moves the check a week on; "
    + "“Write to …” opens a draft reminder already addressed; “Outcome…” records whether it was "
    + "accepted and ends the checks. The days to check again also show on the calendar and in the .ics "
    + "file, and on the home page “Waiting for an answer” gathers them all, with how the outcomes went "
    + "over the last six months.\n\n"
    + "In quick writing “?7” sets the check in seven days and “+Rossi” adds a contact from the address "
    + "book; on the board the “Contact” filter shows one customer's tasks, and search finds them by "
    + "their name too.\n\n"
    + "## What repeats\n\n“Repeats”, on the card under “Show more”, with an optional “Until”: tick "
    + "one, and the next is born with the date moved on. On the board it has the ↻ mark beside its "
    + "title. To stop it: “Close the series” in the message that appears after the tick, or “End the "
    + "series” on the card.\n\n"
    + "## Dates\n\nA deadline is a day, not an hour. In the calendar and on the timeline, tasks move and "
    + "stretch by dragging. From the card, “Add to calendar” takes the deadline into your own "
    + "calendar, as a copy.\n\n"
    + "## Tasks in bulk\n\nA list written elsewhere — in Word, in a mail, by an assistant — comes in all "
    + "at once: the plan's ⋯ menu → “Paste a list of tasks”, or Ctrl+V on the board. One line, one "
    + "card; “@2026-09-20” is the deadline, “#print” a tag.\n\n"
    + "## The project page\n\nAt the top, “What needs doing now”: the late tasks, today's, the "
    + "decisions coming up, the high priorities of the next three days, the blocked ones and the "
    + "meetings still without notes — in that order, five rows at most. Below, the plan, the weeks "
    + "ahead and the meetings had; beside them, the next meeting with what there is to discuss, the "
    + "decisions, what we are waiting for and who works on it.\n\n"
    + "## Decisions\n\nIn a page, “/” then “Decision”: the question in the box, and below it "
    + "“by:” with the day. Once the choice is made, “Record the choice” on the project page adds "
    + "“choice:” and the date; writing it by hand does the same.\n\n"
    + "> [!decisione]\n> Light or dark background\n> by: 26/9\n> choice: dark background\n\n"
    + "> [!fatto]\n> Try it now: open this guide's plan and move “Move a card” into the “Done” "
    + "column.\n",
  gd_page_share: "Exporting and sharing",
  gd_body_share: "Everything you write stays in this browser. That is why the app works without a "
    + "network, and it is also why **the file on disk is your copy**.\n\n"
    + "## Copies\n\n- “Export the project” makes a ZIP with pages, tasks and images\n"
    + "- “Back up everything”, under “Projects”, saves every project in one file\n"
    + "- “Import a project” reads the ZIP back: as a new project, or **updating** the one you already "
    + "have, if the file is a copy of it\n"
    + "- Through the same door come a **Trello** board (its JSON export) and a **Notion** export in "
    + "Markdown, as far as they carry over\n\n"
    + "## Working as two\n\nFrom “Projects”, “Shared folder”: choose a folder inside Dropbox, "
    + "OneDrive or Google Drive and say your name. Then, in a project, tick “Shared in the folder”: "
    + "the app writes it there — one file per page, in Markdown, readable with Obsidian too — and "
    + "reads it back when a colleague changes it, as soon as you return to the app and then once a "
    + "minute. Works on Chrome and Edge, on a computer.\n\n"
    + "If you both change the same page, nobody loses anything: yours stays, theirs arrives beside it "
    + "as “Running order (Marco's copy)”, and you compare. For tasks the last writer wins.\n\n"
    + "Without a folder in common the exchange of files remains: you export, you send, and whoever "
    + "receives **updates** their project by the same rules.\n\n"
    + "## Trying it as two, in ten minutes\n\nBefore you trust it, run this trial with a colleague, "
    + "each on their own computer, with the same Dropbox folder linked:\n\n"
    + "- [ ] You tick a project “Shared in the folder”; within a minute they see it among their projects\n"
    + "- [ ] They change a page; you see it change, and “From the folder” appears on the project's screen\n"
    + "- [ ] You both change the same page, without waiting for each other: one of you also keeps the "
    + "copy with the other's name, and no paragraph has gone\n"
    + "- [ ] You put a task in the bin; they see it leave the board\n\n"
    + "If one of the four fails, the fault is the app's, not yours: report it through “Source code” "
    + "at the foot of the page.\n\n"
    + "## For people without the app\n\n- “Export as a web page”: an HTML file that opens anywhere\n"
    + "- “Print or save as PDF”: the browser makes the PDF, from the print window\n"
    + "- “Export the tasks as CSV”: for Excel\n- “Export as a calendar”: the deadlines in anybody's "
    + "calendar\n\n"
    + "## With an AI assistant\n\n“Copy for an AI assistant” puts the page or the plan on the clipboard, "
    + "with an instruction on top. You paste it into the assistant you use, and the tasks it gives back "
    + "you paste onto the board. The app talks to nobody: you carry the text back and forth.\n",
  gd_page_keys: "Shortcuts",
  gd_body_keys: "From anywhere:\n\n| Keys | What it does |\n| --- | --- |\n| Ctrl+K | Search every project |\n"
    + "| Ctrl+N | A new task, without leaving the screen |\n| ? | This list |\n"
    + "| Ctrl+Z | Undo |\n\n"
    + "In the editor:\n\n| Keys | What it does |\n| --- | --- |\n| / | The block menu |\n"
    + "| Ctrl+B, Ctrl+I, Ctrl+E | Bold, italic, code |\n| Alt+↑, Alt+↓ | Move the block |\n"
    + "| Tab, Shift+Tab | Indent a list item, or move between cells |\n\n"
    + "On a Mac, Ctrl is ⌘.\n",
  gd_task_open: "Open this guide",
  gd_task_write: "Write two lines on the “Writing” page",
  gd_task_move: "Move a card",
  gd_task_export: "Export the project once",
  keysTitle: "Shortcuts",
  keysGlobal: "From anywhere",
  keysEditor: "In the editor",
  keys_search: "Search every project",
  keys_new: "A new task",
  keys_help: "This list",
  keys_undo: "Undo",
  keys_menu: "The block menu, on an empty line",
  keys_marks: "Bold, italic, code",
  keys_move: "Move the block",
  keys_tab: "Indent an item, or move between cells",
  keysMac: "On a Mac, Ctrl is ⌘.",
  quickTitle: "New task",
  quickProject: "In which project",
  quickAdd: "Add",
  quickNone: "A project comes first.",
  quickDone: "“{name}” added to “{project}”",
  exportNudge: "It has been over two weeks since your last backup. A file on disk is your copy; with "
    + "Chrome or Edge on a computer, a linked folder keeps it up to date by itself.",
  exportNudgeOk: "All right",
  treeBacklinks: "Point here",
  pageTagsPlaceholder: "Tags, separated by a comma",
  pageTagsLabel: "The page's tags",
  versionsOpen: "Versions",
  versionsTitle: "This page's versions",
  versionsHint: "A snapshot every ten minutes of writing, the last thirty kept. Choose one: "
    + "beside it appears what would change, paragraph by paragraph.",
  versionsEmpty: "No version yet: the first comes after ten minutes of writing.",
  versionNow: "Now",
  versionChange: "{gone} paragraphs gone, {added} added",
  versionRestore: "Restore this version",
  versionRestored: "Version restored",
  propAdd: "Add a property",
  propKey: "Name",
  propValue: "Value",
  propPickDate: "Pick the date",
  propPickColor: "Pick the colour",
  propPickTime: "Pick the time",
  propOpenWhere: "Open the place",
  propRemove: "Remove the property",
  pagesTable: "See as a table",
  panelPlan: "Open the plan →",
  panelCalendar: "See the calendar →",
  panelPages: "All the pages →",
  pagesCount: "{n} pages",
  pagesTableEmpty: "No page matches these filters.",
  colTitle: "Title",
  colTags: "Tags",
  colUpdated: "Changed",
  projectTagsLabel: "Labels, separated by commas",
  projectsFiltered: "No project carries this label.",
  filterClear: "Clear the filter",
  tpl_blank: "Empty",
  tpl_blank_lead: "Three columns and nothing else. The rest is yours to add.",

  ev_page_brief: "Brief",
  ev_body_brief: "## Why we are doing it\n\nOne sentence. If it takes a paragraph, the point is not "
    + "clear yet.\n\n## Who we want there\n\n- \n\n## What we take home\n\n- \n\n"
    + "## Budget\n\n| Item | Planned | Spent |\n| --- | ---: | ---: |\n|  |  |  |\n",
  ev_page_schedule: "Running order",
  ev_body_schedule: "> [!nota]\n> Go through the times with whoever is on site: the people setting "
    + "up know how long it takes better than the people planning it.\n\n"
    + "| Time | What happens | Who |\n| --- | --- | --- |\n|  |  |  |\n",
  ev_page_suppliers: "Suppliers",
  ev_body_suppliers: "| Supplier | What they do | Contact | Confirmed |\n"
    + "| --- | --- | --- | --- |\n|  |  |  |  |\n",
  ev_page_day: "On the day",
  ev_body_day: "What to bring, and what to check on arrival.\n\n"
    + "- [ ] Printed material\n- [ ] Extension leads\n- [ ] The contact list\n"
    + "- [ ] Who opens and who closes\n",
  ev_budget: "Agree the aim and the budget",
  ev_venue: "Choose the place",
  ev_book: "Book the space",
  ev_schedule: "Write the running order",
  ev_quotes: "Ask for quotes",
  ev_confirm: "Confirm the suppliers",
  ev_copy: "Write the copy for the materials",
  ev_artwork: "Approve the artwork",
  ev_print: "Send it to print",
  ev_invite: "Invite the contact list",
  ev_rsvp: "Confirm who is coming",
  ev_pack: "Pack what goes with you",
  ev_setup: "Set-up",
  ev_day: "Day of the event",
  ev_contacts: "Sort out the contacts you gathered",
  ev_debrief: "Debrief with the people who were there",

  cm_page_brief: "Brief",
  cm_body_brief: "## What we want to stick\n\nOne sentence.\n\n## Who we are talking to\n\n- \n\n"
    + "## What we measure\n\n- \n",
  cm_page_plan: "Content plan",
  cm_body_plan: "| Date | Channel | Content | Ready |\n| --- | --- | --- | --- |\n|  |  |  |  |\n",
  cm_message: "Sharpen the message",
  cm_channels: "Choose the channels",
  cm_calendar: "Draw up the content calendar",
  cm_copy: "Write the copy",
  cm_images: "Prepare the images",
  cm_schedule: "Schedule the posts",
  cm_start: "Campaign starts",
  cm_first: "First read of the results",
  cm_close: "Wrap up and write it down",

  ln_page_announce: "The announcement",
  ln_body_announce: "## What changes for whoever uses it\n\nStart here, not with the "
    + "features.\n\n## In one line\n\n\n\n## Questions that will come\n\n- \n",
  ln_page_day: "Launch day",
  ln_body_day: "- [ ] The page is live\n- [ ] The links go where they should\n"
    + "- [ ] Whoever answers questions knows\n- [ ] There is a way back\n",
  ln_change: "Write what changes for whoever uses it",
  ln_page: "Prepare the announcement page",
  ln_media: "Prepare images and video",
  ln_tell: "Tell the people who should know first",
  ln_faq: "Prepare the answers to the questions",
  ln_walk: "Walk the whole thing end to end",
  ln_freeze: "Freeze the changes",
  ln_go: "Launch",
  ln_watch: "Watch what happens",
  ln_listen: "Gather the first reactions",
  ln_fix: "Fix what came up",

  remindTitle: "Reminders",
  remindLead: "When a deadline comes close the app reminds you in three ways — and which one works "
    + "depends on where you are.",
  remindOn: "Remind me about deadlines",
  remindDays: "Days before",
  remindHour: "at",
  remindBefore: "For appointments,",
  remindBeforeUnit: "minutes before",
  remindSave: "Save",
  remindAsk: "Allow notifications",
  remindSays: "A deadline on {date} is announced {when}.",
  remindSaysDay: "on {date} at {hour}",
  remindSaysSame: "the same day at {hour}",
  remindOff: "Off. Deadlines still show in the calendar you export and on the icon.",
  remindStateNo: "This browser shows no notifications: the exported calendar and the summary on "
    + "opening remain.",
  remindStateAsk: "System notifications need your permission. Without it, the exported calendar "
    + "and the summary on opening remain.",
  remindStateYes: "Notifications allowed. With the app installed on Chrome or Edge they also "
    + "arrive with the window closed, when the browser wakes the app — not at an exact time.",
  remindStateDenied: "Notifications are blocked for this site. They are turned back on in the "
    + "browser's settings, not here. The exported calendar and the summary on opening remain.",
  remindStateWaiting: "Notifications allowed. The automatic wake-up has not been granted yet: "
    + "the browser gives it to installed apps that get used, and the app asks again every time "
    + "it opens. Meanwhile the exported calendar and the summary on opening remain.",
  remindStateSleeps: "Notifications allowed. This browser does not wake the app on its own, "
    + "though: they appear when it opens, and in the exported calendar.",
  remindHeading: "Deadlines",
  remindOne: "{title} — {when}",
  remindMeetingAt: "{title} — {when} at {time}",
  remindMore: "{first} and {n} more",
  remindWhenToday: "today",
  remindWhenTomorrow: "tomorrow",
  remindWhenLate: "late",
  remindWhenDays: "in {n} days",
  remindSee: "See",
  dueIcsAlarm: "With the reminder inside: your own calendar will sound it.",

  demoDateKey: "fair",
  demoName: "September trade fair",
  demoBadge: "Example",
  demoStrip: "This is an example project: it can be changed and deleted freely and, at the end, "
    + "moved to the bin.",
  demoDrop: "Throw the example away",
  demoDropped: "Example in the bin. The next project is yours.",
  welcomeTitle: "Welcome to Plan Scope",
  welcomeText: "Pages to write and deadlines to keep, in one place. “September trade fair” is "
    + "an example, already filled in, to see how it works: it can be changed freely and, once it "
    + "is no longer needed, moved to the bin.",
  welcomeNote: "Everything you write stays in this browser: the app sends nothing to anybody. Two steps "
    + "make it handier and safer: installing it, from “Installation” in the ⋯ menu, and — with Chrome "
    + "or Edge on a computer — linking a folder from “Folders and copies”, where the app writes a "
    + "copy of everything by itself.",
  welcomeInstall: "Installation",
  welcomeExample: "See the example",
  welcomeOwn: "Start with yours",
  welcomeGuide: "Read the Guide",
  openGuide: "Guide",
  demoTag: "print",
  demoTag2: "stand",
  demoTag3: "contacts",
  demoCompany: "Bianchi Studio",
  demoTrade: "designer",
  demoRole: "does the artwork",
  demoMail: "giulia@bianchistudio.example",
  demoPhone: "+378 0549 000 000",
  demoNotes: "Prefers proofs as PDF, with the changes marked in the margin.",
  demoWho2: "Marco",
  demoCompany2: "Rossi Stands",
  demoTrade2: "stand builder",
  demoRole2: "builds the stand",
  demoMail2: "marco@rossistands.example",
  demoWho3: "Sara",
  demoTrade3: "sales",
  demoRole3: "keeps the contacts",
  demoColumn: "Waiting",
  demoTask1: "Book the hotel",
  demoTask2: "Prepare the demo",
  demoTask3: "Order the giveaways",
  demoTask4: "Ship the materials to the stand",
  demoMeet2Title: "Meeting with Marco",
  demoMeet2Body: "Measured the space: three metres by two, with the power socket on the long side.\n\n"
    + "> [!decisione]\n> Who brings the panels and the table\n> choice: he brings the panels, we bring the table\n",
  demoMeet2Todo: "Send him the measurements of the table",
  demoPropState: "status",
  demoPropStateValue: "in progress",
  demoMeetTitle: "Meeting with Giulia",
  demoMeet3Title: "Site visit with Marco",
  demoMeet3Where: "at the hall",
  demoMeet4Title: "Call with Sara",
  demoMeetBody: "Looked at the flyer. She is happy with the format, and asks to revisit the "
    + "background colours before it goes to print.\n\n"
    + "## The two options\n\n"
    + "| | Light background | Dark background |\n| --- | --- | --- |\n"
    + "| In print | the quote we have | about 20% more |\n"
    + "| On the stand | reads from a distance | looks better in the evening |\n\n"
    + "> [!decisione]\n> Light or dark background for the flyer\n> by: {by}\n\n"
    + "> [!nota]\n> After that day the printer cannot promise delivery before the stand goes up.\n\n"
    + "## How we left it\n\n"
    + "- [x] Send her the panel measurements\n"
    + "- [ ] Ask the printer what the dark background costs",
  demoMeetTodo: "Send her the two colour options",
  demoWho: "Giulia",
  demoCheck1: "Tidy up the contact list",
  demoCheck2: "Write the wording of the invitation",
  demoDiary1: "Exported the contact list from the management system: 412 addresses, 37 without an email. @Sara is looking for the missing ones.",
  demoDiary2: "The designer sent the draft of the invitation, in line with the [[Brief]]. The sponsor's logo is missing.",
  demoDiary3: "Received the logo from the sponsor and passed it on to the designer.",
  demoPage: "How this app works",
  demoBody: "This project is already full so you can see how it fits together. **When it is no "
    + "longer needed, it goes to the bin**: the command is at the bottom of the project "
    + "screen.\n\n## Three things worth knowing\n\n1. What you write stays on this computer. "
    + "There is no server for it to reach.\n2. It saves itself, letter by letter. There is no "
    + "save button.\n3. What is deleted can be recovered: there is “Undo” on the strip, and then "
    + "the bin.\n\n> [!nota]\n> Press **/** on an empty line to add a heading, a list, a table. "
    + "Or use the **+** that appears beside every block.\n\n"
    + "## A list of things to do\n\n- [x] Open the app\n- [ ] Write a couple of lines below\n- [ "
    + "] Open the plan and move a card\n\n## A table, if you need one\n\n"
    + "| Item | Planned | Spent |\n| --- | ---: | ---: |\n| Stand | 1,200 | 1,150 |\n| Print | "
    + "300 | 340 |\n\n---\n\nWhen you have finished looking, make your own: **Projects → New "
    + "project**.\n",

  // counts
  projectOne: "1 project",
  projectMany: "{n} projects",
  pageOne: "1 page",
  pageMany: "{n} pages",
  taskOne: "1 task",
  taskMany: "{n} tasks",
  imageOne: "1 image",
  imageMany: "{n} images",
  tableOne: "1 table",
  tableMany: "{n} tables",
  blockOne: "1 paragraph",
  blockMany: "{n} paragraphs",
  importFile: "Import a file",
  importDocDone: "“{name}”: {what}. The original is attached at the end.",
  importDocEmpty: "“{name}” has no text to bring in.",
  importDocFailed: "“{name}” does not open as a Word document. For now I only read “.docx” files.",
  importDocFrom: "Imported from {file}",
  dayOne: "1 day",
  dayMany: "{n} days",
};

configure({ it: IT, en: EN, key: "gg.plan-scope.lang" });
