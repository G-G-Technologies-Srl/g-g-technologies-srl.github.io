---
title: "Più account di Claude sullo stesso computer, con i costi — G&G"
description: "Come usare più account di Claude Desktop sullo stesso computer, con esempi per avvocati, sviluppatori e manager, e la stima del costo di Claude Code."
author: "Gian Angelo Geminiani"
publisher: "G&G Technologies"
lang: it
published: 2026-11-27
canonical: https://ggtechnologies.sm/insights/piu-account-claude/
translation: https://ggtechnologies.sm/en/insights/multiple-claude-accounts/index.md
tags: [software, ia]
---

# Più account di Claude sullo stesso computer, e il costo di Claude Code per ognuno.

Perché tenere separati gli account di Claude, con esempi per avvocati, sviluppatori, segreterie, manager e titolari, e come leggere la stima dei costi.

*Per chi usa Claude con più di un account e vuole tenere separati il lavoro, i clienti e i costi.*

## Perché può servire più di un account di Claude

Molti professionisti usano Claude con più di un account. Uno è l'account che l'azienda o lo studio paga per il team, con le condizioni che l'organizzazione ha sottoscritto. Un altro è l'abbonamento personale, usato per la formazione, per i progetti propri o per un secondo incarico. Chi lavora per più clienti ha a volte un account per ciascuno.

Tenere separati gli account risponde a tre esigenze. La prima è la riservatezza: i documenti di un cliente restano nell'account dell'organizzazione che ne risponde. La seconda è l'ordine: ogni account conserva la propria cronologia, i propri progetti e i propri collegamenti ad altri servizi. La terza riguarda i costi: l'uso resta a carico di chi lo deve sostenere.

Claude Desktop, l'applicazione di Anthropic per Mac e Windows, consente un solo accesso alla volta: per passare da un account all'altro si esce e si rientra. La richiesta di gestire più account nella stessa applicazione è stata aperta il 15 gennaio 2026 nel repository pubblico di Claude Code su GitHub, con il numero 18435, ed è ancora aperta alla data di questo articolo. Fra i problemi descritti da chi la sostiene ci sono i collegamenti ad altri servizi che si interrompono a ogni cambio di account e l'uso addebitato all'account sbagliato.

## Titanium Profiles tiene aperti più account di Claude Desktop

[Titanium Profiles](https://ggtechnologies.sm/gg-releases/it/titanium-profiles/) è un'applicazione gratuita per macOS e Windows, sviluppata da G&G Technologies. Assegna a ogni profilo una propria cartella di dati e avvia per ciascuno un Claude Desktop separato, con il proprio accesso. L'account aziendale e quello personale restano aperti affiancati, ognuno nella sua finestra.

Ogni profilo ha un nome, un colore, un'icona e una nota, e può avere una scorciatoia da tastiera che lo apre da qualunque applicazione. Un menu nella barra dei menu del Mac, o nell'area di notifica di Windows, elenca tutti i profili. Un profilo può avere anche una propria cartella di Claude Code, lo strumento di Anthropic che scrive e modifica il codice dei programmi: le sessioni avviate da quel profilo tengono così impostazioni e cronologia proprie.

Per ogni profilo, l'app stima anche il costo dell'uso di Claude Code ai prezzi di listino delle API di Anthropic. Le API sono il servizio con cui i programmi usano Claude pagando a consumo, in base ai token elaborati; i token sono le unità in cui il modello divide il testo che legge e che scrive.

![La modifica di un profilo: nome, colore, icona, una nota, la scorciatoia globale e l'avvio insieme all'app. Le schermate sono generate dall'app con profili e dati di esempio.](https://ggtechnologies.sm/assets/shot-titanium-profiles-profiles-it.png)

Le persone descritte qui sotto hanno esigenze diverse. Per ognuna, l'esempio indica come si usa Titanium Profiles e quale vantaggio ne ricava.

## Lo studio legale tiene i documenti dei clienti nell'account dello studio

Un avvocato di uno studio associato usa l'account del team dello studio per i fascicoli: contratti da rivedere, atti da riassumere, corrispondenza da preparare. Per scrivere un articolo per una rivista o preparare una lezione usa invece il proprio abbonamento personale.

Con Titanium Profiles i due account diventano due profili, per esempio «Studio» in blu e «Personale» in verde. Nome e colore distinguono i profili nella panoramica e nel menu, quindi l'account si sceglie prima di aprire il documento. Il contratto di un cliente si apre così nell'account dello studio, e resta soggetto alle condizioni che lo studio ha sottoscritto con Anthropic. Le conversazioni sui fascicoli restano nella cronologia dello studio, e il materiale personale resta in quella personale.

Il vantaggio è un confine visibile fra il lavoro per i clienti e il resto. Lo stesso schema vale per un consulente che lavora per più clienti, ciascuno con il proprio account aziendale: un profilo per cliente, con il nome del cliente.

## Il programmatore separa il lavoro per l'azienda dai progetti personali

Uno sviluppatore usa Claude Code con l'account aziendale per il codice dell'azienda e con un abbonamento personale per un progetto open source che cura nel tempo libero.

Ogni profilo ha la propria cartella di Claude Code, quindi le sessioni dei due account restano distinte. I server MCP si configurano una volta e si copiano da un profilo all'altro. MCP, cioè Model Context Protocol, è lo standard aperto con cui Claude si collega a strumenti esterni, per esempio una cartella di file o un sistema di ticket. Prima della copia l'app mostra quali server verranno copiati, nasconde chiavi e token e salva una copia di sicurezza della configurazione di destinazione.

![La copia dei server MCP dal profilo «Lavoro» al profilo «Ricerca»: tre server selezionati, un avviso sulle chiavi contenute nelle definizioni e i token nascosti.](https://ggtechnologies.sm/assets/shot-titanium-profiles-mcp-copy-it.png)

Il vantaggio è doppio. Il codice dell'azienda resta nell'account dell'azienda, e la configurazione degli strumenti si scrive una volta sola. Le statistiche mostrano inoltre quanto costerebbe a listino il lavoro svolto in ogni profilo, un dato utile quando si deve motivare la richiesta di un abbonamento.

## La segreteria lavora su più account senza uscire e rientrare

Una persona della segreteria di direzione lavora per due società dello stesso gruppo, ognuna con il proprio account del team. Prepara verbali, risponde alla corrispondenza e riordina appunti e documenti per entrambe, spesso nella stessa ora.

Con un profilo per società, i due Claude Desktop restano aperti. Una scorciatoia da tastiera porta in primo piano quello che serve, e il menu nella barra dei menu mostra quali profili sono aperti. La panoramica indica lo stato di ogni profilo e consente di avviarlo, portarlo in primo piano, chiuderlo o riavviarlo. Titanium Profiles si usa interamente da tastiera e con un lettore di schermo, e i temi chiaro e scuro rispettano il livello di contrasto AA delle linee guida WCAG per l'accessibilità.

Il vantaggio è che il passaggio da una società all'altra richiede una scorciatoia invece di un nuovo accesso, e ogni documento resta nell'account della società a cui appartiene.

## Il manager misura i costi prima di scegliere fra abbonamenti e API

Un responsabile di reparto deve decidere come portare Claude Code nel proprio team. Può acquistare un posto per ogni persona in un piano per i team, con un canone fisso, oppure usare le API e pagare i token consumati. Le due strade costano in modo diverso, e la scelta dipende da quanto il team usa effettivamente lo strumento.

La documentazione di Anthropic suggerisce di partire da un piccolo gruppo pilota e di misurarne i consumi prima di estendere l'uso. Titanium Profiles produce questa misura sui computer del gruppo pilota. Le statistiche riportano, per ogni profilo, il costo stimato ai prezzi di listino, le sessioni, i token e il costo per giorno diviso per modello. Il periodo si sceglie fra sette, trenta o novanta giorni, il mese o l'anno in corso, e i dati si possono esportare.

![Le statistiche di un profilo negli ultimi trenta giorni: costo stimato ai prezzi di listino delle API, sessioni, costo per sessione, token e costo per giorno diviso per modello.](https://ggtechnologies.sm/assets/shot-titanium-profiles-stats-it.png)

Il vantaggio è una decisione presa su consumi misurati nel proprio team. Le cifre restano stime, e il paragrafo sulla lettura della stima spiega che cosa rappresentano.

## Il titolare tiene separate le attività e ne confronta l'uso

Un imprenditore guida due società e usa Claude per entrambe, oltre che per sé. Gli interessa che il lavoro di ogni società resti nell'account di quella società, e che ogni account sia usato per l'attività che lo paga.

Con un profilo per società, la panoramica mostra in una schermata quali profili sono aperti e quanto vale a listino l'uso di Claude Code di oggi e degli ultimi sette giorni, profilo per profilo. Una sezione separata segnala ciò che richiede attenzione, per esempio un profilo che non si è chiuso nei tempi previsti.

![La panoramica: quattro profili con il loro stato, i consumi di Claude Code di oggi e degli ultimi sette giorni, un avviso da controllare e le sessioni recenti.](https://ggtechnologies.sm/assets/shot-titanium-profiles-dashboard-it.png)

Il vantaggio è una visione d'insieme dell'uso di Claude nelle diverse attività, con i dati di ciascuna tenuti separati.

## Come si legge la stima dei costi

Titanium Profiles moltiplica i token che Claude Code ha registrato sul computer per i prezzi di listino delle API di Anthropic, modello per modello. I token vengono letti dalle trascrizioni delle sessioni che Claude Code salva sul computer, e il calcolo avviene interamente sul computer.

Tre precisazioni aiutano a usare la stima correttamente.

- **La stima non è un importo addebitato.** Con un abbonamento Pro o Max l'uso di Claude Code è compreso nel canone, come indica la documentazione di Anthropic. La stima dice quanto costerebbe lo stesso lavoro pagato a consumo con le API.
- **La stima riguarda soltanto Claude Code.** Le conversazioni nella chat di Claude Desktop non registrano i token sul computer, quindi non entrano nel conto.
- **La stima usa i prezzi di listino.** Un'organizzazione che ha concordato tariffe diverse con Anthropic paga prezzi diversi.

## I limiti di Titanium Profiles

Titanium Profiles è uno strumento non ufficiale, non affiliato ad Anthropic. Claude Desktop resta com'è: l'app non lo modifica, non lo copia e non lo altera. Non legge cookie, token di sessione o credenziali, e non filtra né controlla i dati scambiati con Claude.

L'unica comunicazione verso l'esterno è una richiesta al giorno al sito di G&G per conoscere l'ultima versione, con il solo nome e la versione dell'app. Il controllo si può disattivare.

## Come iniziare a usare Titanium Profiles

1. Scaricare Titanium Profiles dalla [pagina dell'app](https://ggtechnologies.sm/gg-releases/it/titanium-profiles/). Richiede macOS, oppure Windows 10 o 11, e Claude Desktop già installato.
2. Creare un profilo per ogni account, con un nome e un colore che lo rendano riconoscibile.
3. Avviare ogni profilo ed eseguire l'accesso con l'account corrispondente.
4. Assegnare una scorciatoia da tastiera ai profili usati più spesso.
5. Per confrontare abbonamento e API, aprire le statistiche dopo alcune settimane di lavoro.

Titanium Profiles fa parte della suite Titanium. Le altre app sono descritte nella pagina dei [prodotti di G&G](/prodotti/).

## Fonti

- [Richiesta n. 18435, gestione di più account di Claude in Claude Desktop — anthropics/claude-code, GitHub](https://github.com/anthropics/claude-code/issues/18435)
- [Gestire i costi in modo efficace — Documentazione di Claude Code](https://code.claude.com/docs/it/costs)
- [Prezzi — Documentazione della piattaforma Claude](https://platform.claude.com/docs/it/about-claude/pricing)
- [Che cos'è il Model Context Protocol (MCP) — modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro)
- [Titanium Profiles — pagina dell'app](https://ggtechnologies.sm/gg-releases/it/titanium-profiles/)

---

*Questo articolo ha finalità informative. Il comportamento di Claude Desktop e di Claude Code e i prezzi delle API sono quelli documentati da Anthropic alla data di pubblicazione, e possono cambiare.*
