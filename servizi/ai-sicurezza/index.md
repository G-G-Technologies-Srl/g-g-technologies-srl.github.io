---
title: "Sicurezza degli agenti AI: azioni e accessi — G&G"
description: "Sicurezza degli agenti AI: un perimetro di azioni definito, accessi ridotti al necessario e approvazione umana. Revisione degli strumenti AI già in uso."
publisher: "G&G Technologies"
lang: it
canonical: https://ggtechnologies.sm/servizi/ai-sicurezza/
translation: https://ggtechnologies.sm/en/services/ai-security/index.md
---

# Sicurezza degli agenti AI: azioni, accessi e controlli.

*Sicurezza degli agenti AI*

Un agente AI legge i dati e le istruzioni nello stesso testo. Il perimetro delle azioni, gli accessi e i casi che richiedono una conferma si decidono in fase di progetto.

- [Contattateci](mailto:info@ggtechnologies.sm?subject=Richiesta%20informazioni)

Oppure scriveteci: [info@ggtechnologies.sm](mailto:info@ggtechnologies.sm)

- **1997** il primo progetto
- **18** anni nella manifattura
- **900** operatori nello studio

*Il punto di partenza*

## Il rischio di un agente dipende da ciò che può raggiungere.

Un modello linguistico non distingue i dati che legge dalle istruzioni che riceve: sono lo stesso testo. Un documento, un messaggio di posta o una pagina web possono quindi contenere una richiesta che l'agente esegue come se arrivasse da voi. Si chiama iniezione di istruzioni — in inglese *prompt injection* — ed è la ragione per cui un agente si progetta a partire dai suoi poteri.

Il metodo è quello di qualsiasi applicazione che tocca dati aziendali: quali azioni può compiere, su quali sistemi, con quali credenziali e in quali casi serve l'approvazione di una persona. La scelta del modello viene dopo, e si può cambiare.

#### Un caso pubblico

**CVE-2025-32711** ha una data, due valutazioni di gravità e un indirizzo dove chiunque può leggerlo. [L'articolo che lo racconta](https://ggtechnologies.sm/insights/agenti-autonomi-perimetro/).

#### Norme

GDPR e AI Act per il trattamento e per gli obblighi sui sistemi ad alto rischio; per i reati e la responsabilità civile legati all'AI, il D.Lgs. 160/2026.

#### Le persone

Chi userà gli strumenti impara a riconoscere una richiesta che non va eseguita: [uso professionale dell'AI](https://ggtechnologies.sm/formazione/uso-professionale-ai/).

#### Prodotti

Titanium Fences, in arrivo, controlla le connessioni delle applicazioni AI sul Mac, legge in locale i testi in uscita per sostituire i dati personali e riservati con segnaposto e registra ogni decisione.

#### Sviluppo

Software progettato e sviluppato interamente in Europa.

*La prova · un identificatore pubblico*

### Un caso reale, analizzato in un articolo pubblico.

Nel 2025 una vulnerabilità di un assistente AI collegato ai documenti aziendali ha ricevuto un identificatore pubblico, **CVE-2025-32711**: una richiesta nascosta dentro un documento otteneva dall'assistente dati che l'autore del documento non avrebbe mai potuto leggere.

Ne abbiamo scritto per esteso, con la data, le valutazioni di gravità e le fonti in fondo alla pagina. È un caso che si controlla da fuori, senza passare da noi. [Leggete l'articolo](https://ggtechnologies.sm/insights/agenti-autonomi-perimetro/).

L'articolo dimostra che il ragionamento su dove passa il confine di un agente è stato fatto ed è scritto: potete verificarlo prima di affidarci un progetto.

*Cosa costruiamo*

## Le decisioni che delimitano quello che un agente può fare.

Se i dati non possono uscire dall'azienda, il modello si esegue in sede: [come funziona l'AI on-premise](https://ggtechnologies.sm/servizi/ai-on-premise/). Per chi userà gli strumenti ci sono i [corsi di formazione](https://ggtechnologies.sm/formazione/).

### Il perimetro delle azioni

Ogni agente ha un elenco chiuso di operazioni disponibili: quello che sta fuori dall'elenco passa da una persona.

- Gli strumenti a disposizione sono dichiarati uno per uno
- Le operazioni sensibili chiedono una conferma
- Ogni azione lascia una traccia consultabile

### Accessi ridotti al necessario

Credenziali dedicate all'agente, con i soli permessi che il compito richiede.

- Un'utenza per agente, distinta da quelle delle persone
- Sola lettura dove è sufficiente leggere
- Revoca immediata, senza toccare gli altri sistemi

### Il luogo dell'elaborazione

Il luogo in cui viene eseguito il modello è una decisione di progetto, e cambia chi risponde dei dati che l'agente legge.

- Modelli sui vostri server quando i dati restano dentro
- Mascheramento dei dati personali nelle architetture ibride
- [Come funziona l'AI on-premise](https://ggtechnologies.sm/servizi/ai-on-premise/)

### La revisione di quello che è già in uso

Assistenti e automazioni collegati alla posta, ai file o al gestionale, riletti uno per uno.

- Quali dati raggiunge ciascuno strumento
- Dove manca l'approvazione di una persona
- Un elenco di correzioni, in ordine di gravità

*Come lavoriamo*

## Si definisce prima il perimetro, e il modello si sceglie dopo.

01

### Elencare le azioni

Quali operazioni l'agente compie da solo, e quali restano a una persona.

02

### Assegnare gli accessi

Ogni sistema che l'agente usa gli assegna credenziali dedicate e i permessi minimi necessari.

03

### Provare i tentativi di abuso

Prima della messa in esercizio, l'agente si prova con documenti e messaggi costruiti apposta per farlo deviare.

04

### Tenere la traccia

Ogni azione resta in un registro, che si rivede periodicamente, e gli accessi si revocano subito quando cambia qualcosa.

*FAQ*

## Domande frequenti

### Che cos'è l'iniezione di istruzioni?

È una richiesta nascosta dentro un documento, un messaggio o una pagina web, che l'agente legge ed esegue come se arrivasse da voi. La difesa sta nei poteri: se l'agente non può disporre un pagamento o cancellare un archivio, una richiesta nascosta non ottiene nulla.

### Posso collegare un assistente alla posta aziendale?

Sì, ed è una decisione di architettura più che una configurazione: quali cartelle legge, che cosa può inviare, quali messaggi richiedono una conferma. La differenza fra una prova e un servizio in esercizio sta in queste risposte.

### Uso già strumenti AI comprati altrove: potete rivederli?

Sì. La revisione elenca, per ogni strumento, quali dati raggiunge, quali azioni compie da solo e dove manca l'approvazione di una persona. Quello che ne esce è un elenco di correzioni in ordine di gravità, con il lavoro che ciascuna richiede.

### Un modello in locale è sufficiente a mettere in sicurezza un agente?

No, e le due cose rispondono a domande diverse. Il modello in locale decide dove vengono elaborati i dati; il perimetro decide che cosa l'agente può fare. Un agente eseguito sui vostri server può comunque scrivere nei vostri sistemi.

### Come faccio a sapere che cosa ha fatto l'agente?

Dal registro: ogni azione lascia il momento, l'operazione e i dati toccati. È anche il modo in cui si misura se sta facendo il lavoro per cui è stato messo lì.

*Insights*

## Analisi tecniche sullo stesso tema.

### [Prima di dare le chiavi a un agente AI](https://ggtechnologies.sm/insights/agenti-autonomi-perimetro/)

Per un agente AI il contenuto che legge e le istruzioni che riceve sono lo stesso testo: è la prompt injection. Tre domande prima di collegarlo alla posta.

### [AI Act e dati dei clienti](https://ggtechnologies.sm/insights/ai-act-dati-clienti/)

Cosa rischia davvero uno studio che usa l'AI sui dati dei clienti, fra AI Act, GDPR e legge 132/2025, e quali misure può adottare subito.

## Per approfondire

### [AI e GDPR](https://ggtechnologies.sm/servizi/ai-privacy-gdpr/)

Strumenti e metodo per usare l'intelligenza artificiale sui dati personali nel rispetto del GDPR.

### [Claude e ChatGPT in azienda](https://ggtechnologies.sm/servizi/claude-chatgpt-gdpr/)

Piani, contratti, luogo del trattamento e dati inviati: come si usano Claude e ChatGPT nel rispetto delle norme europee.

### [AI on-premise](https://ggtechnologies.sm/servizi/ai-on-premise/)

La scelta fra installazione locale, ibrida o in cloud si fa partendo dai vostri dati.

## Avete un agente AI collegato ai vostri sistemi?

Descriveteci che cosa fa oggi e a che cosa accede. Da lì si capisce dove serve un perimetro e dove serve una conferma.

- [Scriveteci](mailto:info@ggtechnologies.sm?subject=Sicurezza%20di%20un%20agente%20AI)
- [Chiamateci](tel:+3780549900824)
