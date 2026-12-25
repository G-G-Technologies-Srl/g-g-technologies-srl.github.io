---
title: "Cambiare account di Claude con una scorciatoia — G&G"
description: "Come cambiare account di Claude con una scorciatoia: una giornata con un profilo per ogni lavoro, esempi d'uso e i limiti del piano per profilo."
author: "Gian Angelo Geminiani"
publisher: "G&G Technologies"
lang: it
published: 2026-12-04
updated: 2026-12-25
canonical: https://ggtechnologies.sm/insights/cambiare-account-claude/
translation: https://ggtechnologies.sm/en/insights/switching-claude-accounts/index.md
tags: [software, ia]
---

# Cambiare account di Claude con una scorciatoia, e tenere ogni lavoro al suo posto.

Il cambio di account costa attenzione, riservatezza e ordine. Una giornata con un profilo per ogni attività mostra come recuperarli, e da dove cominciare.

*Per chi usa Claude con più di un account e vuole passare dall'uno all'altro mantenendo il filo del lavoro.*

## I problemi di più account nella stessa finestra

Chi usa Claude con un account aziendale e uno personale va incontro a due problemi. Il primo è l'errore di account: il documento di un cliente viene caricato nell'account personale, che lo studio non gestisce. Il secondo è l'interruzione: per passare da un account all'altro si esce, si rientra e si attende il codice di accesso nella posta.

Questo articolo mostra come tenere aperti più account con Titanium Profiles, con esempi per quattro professioni.

## Il cambio di account costa attenzione, riservatezza e ordine

Ogni cambio di account richiede alcuni minuti e ha tre conseguenze.

**L'attenzione.** Ogni uscita e ogni nuovo accesso interrompono il lavoro proprio quando è avviato. Ritrovare il punto in cui ci si era fermati richiede altro tempo, a ogni cambio.

**La riservatezza.** Quando gli account si alternano nella stessa finestra, la scelta dell'account giusto è affidata alla memoria di chi lavora. I documenti di un cliente devono invece restare sempre nell'account dell'organizzazione che ne risponde.

**L'ordine.** Ogni account ha i propri progetti, la propria cronologia e i propri collegamenti ad altri servizi. Se gli account si alternano nello stesso posto, si alternano anche le impostazioni, e a ogni cambio qualcosa va ricollegato.

Claude Desktop, l'applicazione di Anthropic per Mac e Windows, consente un solo accesso alla volta. Con una sola finestra, la separazione fra un lavoro e l'altro dipende dall'attenzione di chi lo usa.

## Con Titanium Profiles ogni account ha la sua finestra

[Titanium Profiles](https://ggtechnologies.sm/gg-releases/it/titanium-profiles/) è un'applicazione gratuita per macOS e Windows, sviluppata da G&G Technologies. Assegna a ogni profilo una cartella di dati propria e avvia per ciascuno un Claude Desktop separato, con il proprio accesso. Tutti i profili restano aperti insieme, ognuno nella sua finestra, con il nome, il colore e l'icona scelti da chi li usa. Cambiare account di Claude diventa una scorciatoia da tastiera.

## Una giornata di lavoro con tutti gli account aperti

Ecco come si svolge una giornata ordinaria con Titanium Profiles.

All'accensione del computer si avviano da soli i profili che servono ogni giorno, per esempio «Studio» in blu e «Personale» in verde. Ogni finestra porta il proprio nome e il proprio colore: l'account si riconosce prima ancora di scrivere la prima parola.

Alle nove arriva la richiesta di un cliente. La scorciatoia del profilo «Studio» porta la sua finestra in primo piano, da qualunque applicazione. Il contratto si apre lì, nell'account che lo studio ha sottoscritto, e lì resta la conversazione.

A metà mattina c'è un viaggio di famiglia da organizzare. Un'altra scorciatoia porta in primo piano il profilo «Personale». La finestra dello studio resta aperta esattamente com'era, pronta per la richiesta successiva.

Nel pomeriggio un lavoro lungo con Claude Code, lo strumento di Anthropic che scrive e modifica il codice dei programmi, consuma buona parte del piano. La panoramica di Titanium Profiles mostra, per ogni profilo, quanto è stato usato dei limiti di 5 ore e settimanale, e a che ora si azzera un limite raggiunto. Si sa in anticipo quale account ha ancora margine, e il lavoro si organizza di conseguenza.

![La panoramica: per ogni profilo lo stato, quanto è stato usato dei limiti di 5 ore e settimanale e il costo stimato di Claude Code di oggi e degli ultimi sette giorni. Le schermate sono generate dall'app con profili e dati di esempio.](https://ggtechnologies.sm/assets/shot-titanium-profiles-limits-it.png)

A fine giornata, la stessa panoramica riporta il costo stimato del lavoro svolto con Claude Code in ogni profilo, calcolato ai prezzi di listino delle API di Anthropic. È il dato che serve per verificare se un abbonamento è adeguato all'uso reale, e per motivarne uno nuovo.

Lo stesso metodo si adatta a mestieri diversi. Gli esempi che seguono riguardano un consulente, uno sviluppatore, una professionista e un formatore.

## Il consulente che lavora per più clienti

Un consulente segue tre clienti, e ognuno gli ha assegnato un posto nel proprio account aziendale di Claude. Con un profilo per cliente, ogni progetto resta nel suo account: le conversazioni sui conti del primo cliente restano nella sua cronologia, quelle del secondo nella propria.

Quando il lavoro per un cliente si intensifica, la panoramica mostra quanto quell'account ha usato dei limiti del piano. Il consulente avvisa il cliente per tempo e pianifica la consegna sui margini reali di ogni account.

## Lo sviluppatore con regole diverse per l'azienda e per sé

Uno sviluppatore usa Claude Code per il codice dell'azienda e per un progetto personale. L'azienda ha le sue skill, cioè cartelle di istruzioni che insegnano a Claude a svolgere un compito in un modo preciso, e il suo `CLAUDE.md`, il file con le regole di progetto che Claude Code legge a ogni sessione.

Ogni profilo può avere una cartella di Claude Code propria. Le regole dell'azienda valgono così soltanto per il lavoro dell'azienda, e quelle personali restano personali. La pagina di ogni profilo elenca le skill e segnala quelle che eseguono script o pre-approvano strumenti: prima di usare una skill ricevuta da altri, si vede che cosa è autorizzata a fare.

![La pagina di un profilo: l'uso dei limiti del piano, il costo stimato di Claude Code, le skill con le avvertenze su quelle che eseguono script o pre-approvano strumenti, e le personalizzazioni.](https://ggtechnologies.sm/assets/shot-titanium-profiles-skills-it.png)

## Il professionista che aggiunge l'account di un nuovo cliente

Una professionista ha configurato con cura i server MCP del proprio profilo di lavoro. MCP, cioè Model Context Protocol, è lo standard aperto con cui Claude si collega a strumenti esterni, come una cartella di documenti o un sistema di ticket.

Quando un nuovo cliente le assegna un account, il profilo nuovo parte con gli strumenti già pronti. L'app copia i server MCP da un profilo all'altro: prima mostra quali server verranno copiati, nasconde chiavi e token e salva una copia di sicurezza della configurazione di destinazione. Allo stesso modo si copiano le skill. Il profilo del nuovo cliente è quindi pronto all'uso dal primo giorno.

## Il formatore che proietta Claude davanti a un'aula

Un formatore usa Claude durante un corso, con lo schermo proiettato in aula. Il suo account di lavoro contiene conversazioni con i clienti che l'aula non deve vedere.

Con un profilo «Corso» dedicato, la finestra proiettata contiene soltanto il materiale del corso. Il colore del profilo conferma, prima di condividere lo schermo, quale finestra è in primo piano. Chi partecipa vede esempi preparati per l'occasione, e la riservatezza dei clienti resta intatta.

## Domande sulla sicurezza e sull'installazione

**Titanium Profiles modifica Claude Desktop?**
No. Claude Desktop resta l'applicazione originale di Anthropic: Titanium Profiles la avvia con una cartella di dati diversa per ogni profilo e ne legge i file locali in sola lettura. Gli aggiornamenti di Anthropic si installano come sempre e arrivano in tutti i profili.

**Legge le mie conversazioni o le mie credenziali?**
No. L'app non legge cookie, token di sessione o password, e non legge prompt, conversazioni o risposte. Dai file di Claude Code ricava i conteggi che servono alle statistiche.

**Che cosa esce dal mio computer?**
Una sola richiesta al giorno al sito di G&G per conoscere l'ultima versione, con il nome e la versione dell'app. Il controllo si può disattivare.

**Posso danneggiare i dati di un profilo aprendolo due volte?**
No. Due istanze di Claude Desktop sulla stessa cartella di dati possono danneggiarla, quindi Titanium Profiles controlla prima di ogni avvio che cosa è in esecuzione e apre ogni profilo una volta sola.

**Se smetto di usarlo, ritrovo Claude Desktop com'era?**
Sì. Il profilo standard usa l'accesso già presente sul computer e lascia ogni file al suo posto. Chi smette di usare Titanium Profiles ritrova Claude Desktop esattamente com'era.

**Quanto costa?**
Titanium Profiles è gratuito, anche nelle versioni future.

**È uno strumento ufficiale di Anthropic?**
No. È uno strumento non ufficiale, non affiliato ad Anthropic, e si basa su un comportamento di Claude Desktop che un aggiornamento potrebbe cambiare. Ha anche alcuni limiti dichiarati. Il primo accesso di un profilo nuovo si esegue con «Continue with email» e con il codice digitato nella sua finestra, perché l'accesso con Google arriva sempre all'istanza principale. Tutte le istanze condividono la stessa icona nel Dock o nella barra delle applicazioni.

## Come iniziare con un secondo profilo

Per cominciare è sufficiente un nuovo profilo, accanto all'account già in uso.

1. Scaricare Titanium Profiles dalla [pagina dell'app](https://ggtechnologies.sm/gg-releases/it/titanium-profiles/). Richiede macOS, oppure Windows 10 o 11, e Claude Desktop già installato.
2. Lasciare il profilo standard all'account già in uso: resta com'è.
3. Creare un secondo profilo per l'altro account, con un nome e un colore riconoscibili, ed eseguire l'accesso nella sua finestra con «Continue with email».
4. Assegnare una scorciatoia da tastiera a ciascuno dei due profili.
5. Dopo una settimana di lavoro, aprire la panoramica e leggere, profilo per profilo, i limiti del piano e il costo stimato di Claude Code.

Gli esempi dedicati a studi legali, segreterie e titolari, e la lettura della stima dei costi, sono nell'articolo [Più account di Claude sullo stesso computer](/insights/piu-account-claude/).

## Fonti

- [Titanium Profiles — pagina dell'app](https://ggtechnologies.sm/gg-releases/it/titanium-profiles/)
- [Che cos'è il Model Context Protocol (MCP) — modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro)
- [Gestire i costi in modo efficace — Documentazione di Claude Code](https://code.claude.com/docs/it/costs)

---

*Questo articolo ha finalità informative. Il comportamento di Claude Desktop e di Claude Code e i prezzi delle API sono quelli documentati da Anthropic alla data di pubblicazione, e possono cambiare.*
