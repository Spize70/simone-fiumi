(() => {
    // Arrays correspond to direct text nodes on either side of inline elements.
    const copy = {
        "home.description": {
            "it": "Sono Simone Fiumi, sviluppatore software specializzato nell’integrazione dell’AI. Scopri i miei lavori con modelli linguistici privati, assistenti vocali, applicazioni web e CAD 3D.",
            "en": "I’m Simone Fiumi, a software developer specialising in AI integration. Explore my work with private language models, voice assistants, web apps and 3D CAD."
        },
        "home.skip": {"it": "Vai alle competenze", "en": "Skip to skills"},
        "nav.main": {"it": "Navigazione principale", "en": "Main navigation"},
        "nav.home": {"it": "Simone Fiumi, pagina iniziale", "en": "Simone Fiumi, home"},
        "nav.about": {"it": "Chi sono", "en": "About"},
        "home.explore": {"it": "Scopri i miei lavori ", "en": "Explore work "},
        "home.core": {"it": "Specializzazione", "en": "Core specialty"},
        "web.name": {"it": "Sviluppo web", "en": "Web Development"},
        "home.web": {
            "it": "Creo siti aziendali e applicazioni web, tra cui un calendario per gli affitti brevi.",
            "en": "I build company websites and web apps, including a planner for holiday rentals."
        },
        "voice.name": {"it": "AI e servizi vocali", "en": "AI & Voice Tools"},
        "home.voice": {
            "it": "Integro l’AI nelle app esistenti, perfeziono modelli privati e sviluppo assistenti vocali.",
            "en": "I integrate AI into existing apps, fine-tune private models and build voice assistants."
        },
        "home.design": {"it": "Progettazione", "en": "Design skill"},
        "cad.name": {"it": "CAD e modelli in 3D", "en": "CAD & 3D Modelling"},
        "home.cad": {
            "it": "Modello componenti in CAD, ne affino le dimensioni e li preparo per la stampa 3D.",
            "en": "I model parts in CAD, refine their dimensions and prepare them for 3D printing."
        },
        "home.project": {"it": "Progetto", "en": "Project"},
        "res.name": {"it": "RES — Receptionist AI", "en": "RES — AI Receptionist"},
        "home.res": {
            "it": "RES risponde alle chiamate, verifica i posti e prenota i tavoli nell’agenda del ristorante.",
            "en": "RES answers restaurant calls, checks availability and books tables in the staff calendar."
        },
        "neta.name": {"it": "Sito di NetaWebs", "en": "NetaWebs Website"},
        "home.neta": {
            "it": "Ho creato il sito e il cubo 3D interattivo per l’azienda informatica che ho cofondato.",
            "en": "I built the site for the IT company I co-founded, including its interactive 3D cube."
        },
        "about.title": {"it": "Chi sono — Simone Fiumi", "en": "About — Simone Fiumi"},
        "about.description": {
            "it": "Sono Simone Fiumi, sviluppatore software e cofondatore di NetaWebs. Mi occupo di integrazione dell’AI, modelli linguistici privati e assistenti vocali.",
            "en": "I’m Simone Fiumi, a software developer and co-founder of NetaWebs. I specialise in AI integration, private language models and voice assistants."
        },
        "about.main": {"it": "Il profilo di Simone Fiumi", "en": "About Simone Fiumi"},
        "about.intro": {
            "it": ["Ciao, sono ",". Creo siti e app web e mi occupo di ","."],
            "en": ["Hi, I’m ",". I build websites and web apps, and I specialise in ","."]
        },
        "about.integration": {"it": "integrazione dell’AI", "en": "AI integration"},
        "about.work": {
            "it": "Sviluppo software per NetaWebs, la società informatica che ho cofondato a novembre 2025.",
            "en": "I’m a software developer at NetaWebs, the IT company I co-founded in November 2025."
        },
        "about.study": {
            "it": "Studio Ingegneria aerospaziale all’Università di Padova.",
            "en": "I’m studying Aerospace Engineering at the University of Padova."
        },
        "about.writing": {
            "it": "Oltre a programmare, scrivo proposte, specifiche ed email per i clienti, di solito in italiano.",
            "en": "Alongside development, I write proposals, specs and emails to clients, usually in Italian."
        },
        "about.ai": {
            "it": ["Sviluppo assistenti vocali e perfeziono "," con i dati aziendali."],
            "en": ["My work in AI focuses on voice assistants and fine-tuning "," with company data."]
        },
        "about.models": {"it": "modelli linguistici privati", "en": "private language models"},
        "about.web": {
            "it": "Lavoro con tecnologie web moderne e diffuse.",
            "en": "I work with modern, widely used web technologies."
        },
        "about.cad": {
            "it": ["Uso il "," per disegnare pezzi in 3D, adattarne forma e misure e prepararli per la ","."],
            "en": ["I use "," to design parts in 3D, adjust their shape and dimensions, and prepare the models for ","."]
        },
        "about.print": {"it": "stampa 3D", "en": "3D printing"},
        "about.languages": {
            "it": "Sono madrelingua italiano. Il mio inglese è B2 (intermedio superiore).",
            "en": "Italian is my native language. My English is at B2 (upper-intermediate)."
        },
        "about.interests": {
            "it": "Nel tempo libero suono il violino e pratico calisthenics.",
            "en": "Outside work and study, I play the violin and do calisthenics."
        },
        "about.contact": {"it": "Se vuoi fare due chiacchiere, ", "en": "If you’d like to say hello, "},
        "about.write": {"it": "scrivimi.", "en": "write to me."},
        "about.download": {"it": "Scarica il CV", "en": "Download CV"},
        "web.title": {"it": "Sviluppo web — Simone Fiumi", "en": "Web Development — Simone Fiumi"},
        "web.description": {
            "it": "In NetaWebs sviluppo siti e applicazioni web. Tra i miei progetti ci sono il sito aziendale e Riva, una demo per la gestione degli affitti brevi.",
            "en": "I build websites and web apps at NetaWebs, including our company website and Riva, a demo for managing holiday rentals."
        },
        "nav.skip": {"it": "Vai al contenuto", "en": "Skip to content"},
        "web.intro": {
            "it": "In NetaWebs sviluppo siti aziendali e applicazioni web per attività quotidiane come gestire le prenotazioni di case vacanza.",
            "en": "I’m a software developer at NetaWebs. I build company websites and web apps for everyday tasks like managing rental bookings."
        },
        "skill.work": {"it": "Di cosa mi occupo", "en": "What I do"},
        "web.work": {
            "it": "Parto da ciò che le persone vogliono fare. Sul sito di un’azienda, un cliente può cercare un servizio specifico. In un’app, chi affitta una casa può voler vedere le date già prenotate. Queste esigenze guidano la scelta delle parole, la struttura delle schermate e il modo in cui organizzo i dati.",
            "en": "I start with what someone came to do. On a company website, a visitor might be looking for a particular service. In a web app, a host might need to see which dates are booked. Those tasks shape the words I choose, the layout of each screen and how I organise the data behind it."
        },
        "skill.experience": {"it": "La mia esperienza", "en": "My experience"},
        "web.neta": {
            "it": ["Ho realizzato "," con Next.js e React. Ho usato Three.js per il menu interattivo dei servizi e ho scritto i testi di ogni pagina."],
            "en": ["I built "," with Next.js and React. I used Three.js for the interactive service menu and wrote the copy for each service."]
        },
        "web.site": {"it": "il sito di NetaWebs", "en": "the NetaWebs website"},
        "web.riva": {
            "it": ["Ho sviluppato anche ",", una demo in italiano per gestire gli affitti brevi. Chi affitta può vedere i prossimi soggiorni nel calendario mensile e cercare gli ospiti in rubrica."],
            "en": ["I also developed ",", an Italian-language demo for managing holiday rentals. Hosts can check upcoming stays in the monthly planner and find a guest’s details in the directory."]
        },
        "next.voice": {"it": "Avanti: AI e servizi vocali", "en": "Next: AI & Voice Tools"},
        "nav.next": {"it": "Avanti", "en": "Next"},
        "voice.title": {"it": "AI e servizi vocali — Simone Fiumi", "en": "AI & Voice Tools — Simone Fiumi"},
        "voice.description": {
            "it": "Integro l’AI nei software aziendali, eseguo il fine-tuning di modelli open-weight sui dati dell’azienda e sviluppo assistenti vocali come RES.",
            "en": "I integrate AI into business software, fine-tune open-weight models on company data and build voice assistants like RES."
        },
        "voice.intro": {
            "it": "Mi occupo di AI. Posso integrare un assistente nel tuo software, adattare un modello alla tua attività o creare da zero un servizio vocale.",
            "en": "I specialise in AI integration. I can add an assistant to your existing software, adapt a model to your business or build a voice service from scratch."
        },
        "voice.integration": {"it": "L’AI nel software che già usi", "en": "AI in your existing software"},
        "voice.software": {
            "it": "Collego un modello linguistico agli strumenti e ai dati che il tuo team già usa. Nell’assistenza clienti, per esempio, un assistente può cercare un ordine, verificare le regole sui resi e proporre una risposta. Il team può rivederla e inviarla dalla stessa schermata.",
            "en": "I connect a language model to the tools and data your team already uses. In a support inbox, for example, an assistant could look up a customer’s order, check your returns policy and draft a reply. Your team can review the answer and send it from the same screen."
        },
        "voice.private": {"it": "Modelli AI privati", "en": "Private AI models"},
        "voice.tuning": {
            "it": "Posso perfezionare un modello a pesi aperti con i dati della tua azienda. Per l’assistenza clienti userei i ticket passati e le risposte approvate per insegnargli il lessico e il tono del team. Poi lo metterei alla prova su casi nuovi.",
            "en": "I can fine-tune an open-weight model on your company’s data. For a support team, I’d use past tickets and approved replies to teach the model your terminology and tone, then test it on cases it hasn’t seen."
        },
        "voice.servers": {
            "it": "Posso addestrare ed eseguire il modello sui tuoi server. Così i dati di addestramento e le richieste del team restano nella tua rete, senza bisogno di servizi di AI di terze parti.",
            "en": "I can train and run the model on your own servers. That way, your training data and your team’s requests stay inside your network, with no need for a third-party AI service."
        },
        "voice.assistants": {"it": "Assistenti vocali", "en": "Voice assistants"},
        "voice.res": {
            "it": ["In NetaWebs ho creato ",". Chi chiama può interromperlo per cambiare una prenotazione da due a quattro persone. Ho verificato come gestisce le interruzioni, confrontato le risposte con i dati della prenotazione e misurato il costo di ogni chiamata."],
            "en": ["I built ",", at NetaWebs. A caller might interrupt the assistant to change a booking from two people to four. I tested how the assistant handles interruptions, checked its replies against the booking details and tracked the cost per call."]
        },
        "voice.link": {"it": "RES, un assistente telefonico basato sull’AI", "en": "RES, an AI phone receptionist"},
        "next.cad": {"it": "Avanti: CAD e modelli in 3D", "en": "Next: CAD & 3D Modelling"},
        "cad.title": {"it": "CAD e modelli in 3D — Simone Fiumi", "en": "CAD & 3D Modelling — Simone Fiumi"},
        "cad.description": {
            "it": "Uso il CAD per modellare componenti semplici, modificarne le dimensioni e prepararli per la stampa 3D.",
            "en": "I use CAD to model simple parts, adjust their dimensions and prepare them for 3D printing."
        },
        "cad.intro": {
            "it": "Con il CAD trasformo le misure in modelli 3D. Progetto componenti semplici e li preparo per la stampa 3D.",
            "en": "I use CAD to turn measurements into 3D models. I work with simple parts and prepare them for 3D printing."
        },
        "cad.work": {
            "it": "Per modellare un componente parto dalle misure che ne determinano la funzione. Prendiamo una piastra con due fori. Lunghezza e larghezza ne definiscono il contorno, ma è la distanza tra i fori a stabilire dove si può montare. Con il CAD posso modificare una quota senza alterare le altre.",
            "en": "I build a part around the measurements that matter for its use. Take a plate with two holes, for example. Its length and width define the outline, but the distance between the holes determines where it can be mounted. Working in CAD lets me adjust one measurement while keeping the others in place."
        },
        "cad.experience": {
            "it": "Ho modellato componenti semplici e ne ho adattato la forma quando servivano misure diverse. Preparandoli per la stampa 3D ho imparato a controllare sempre la scala del modello. Prima di stampare confronto le dimensioni del modello finito con le misure di partenza per verificarne la precisione.",
            "en": "I’ve modelled simple parts and adapted their shape when the dimensions needed to change. Preparing those models for 3D printing has made scale one of my final checks. I go back to the original measurements and compare them with the finished model to confirm its size before printing."
        },
        "next.res": {"it": "Avanti: RES — Receptionist AI", "en": "Next: RES — AI Receptionist"},
        "res.title": {
            "it": "RES, assistente telefonico basato sull’AI — Simone Fiumi",
            "en": "RES AI Phone Receptionist — Simone Fiumi"
        },
        "res.description": {
            "it": "Come ho realizzato RES, un assistente telefonico per ristoranti basato sull’AI, con Next.js, React, TypeScript, Telnyx e un database PostgreSQL su Supabase.",
            "en": "How I built RES, an AI phone receptionist for restaurants, with Next.js, React, TypeScript, Telnyx and a PostgreSQL database on Supabase."
        },
        "res.subtitle": {"it": "Prenotazioni telefoniche · ", "en": "Restaurant bookings by phone · "},
        "res.period": {"it": "lug–ago 2026", "en": "Jul–Aug 2026"},
        "project.stack": {"it": "Tecnologie utilizzate", "en": "Technology stack"},
        "tech.postgres": {"it": "PostgreSQL su Supabase", "en": "PostgreSQL on Supabase"},
        "res.homepageFull": {
            "it": "Apri l’immagine a grandezza naturale: la pagina iniziale in bianco e nero della demo italiana, con due mani protese sopra il titolo.",
            "en": "View full-size image: The Italian demo’s black-and-white homepage, with two outstretched hands above the headline."
        },
        "res.homepage": {
            "it": "La pagina iniziale in bianco e nero della demo italiana, con due mani protese sopra il titolo.",
            "en": "The Italian demo’s black-and-white homepage, with two outstretched hands above the headline."
        },
        "res.assistantFull": {
            "it": "Apri l’immagine a grandezza naturale: l’assistente vocale per ristoranti.",
            "en": "View full-size image: Restaurant voice assistant solution."
        },
        "res.assistant": {"it": "L’assistente vocale per ristoranti.", "en": "Restaurant voice assistant solution."},
        "res.conversationFull": {
            "it": "Apri l’immagine a grandezza naturale: esempio di conversazione durante una chiamata al ristorante.",
            "en": "View full-size image: Sample conversation in the restaurant call flow."
        },
        "res.conversation": {
            "it": "Esempio di conversazione durante una chiamata al ristorante.",
            "en": "Sample conversation in the restaurant call flow."
        },
        "res.docsFull": {
            "it": "Apri l’immagine a grandezza naturale: la documentazione dell’assistente telefonico.",
            "en": "View full-size image: Documentation for the phone receptionist."
        },
        "res.docs": {
            "it": "La documentazione dell’assistente telefonico.",
            "en": "Documentation for the phone receptionist."
        },
        "res.call": {"it": "Dalla telefonata al calendario", "en": "From call to calendar"},
        "res.booking": {
            "it": "Un cliente chiama per prenotare un tavolo da quattro alle otto. RES controlla gli orari di apertura del ristorante e i posti liberi per quel turno. Ripete i dettagli e chiede conferma prima di aggiungere la prenotazione al calendario del personale.",
            "en": "A guest calls to book a table for four at eight. RES checks the restaurant’s opening hours and how many seats are left for that service. It reads back the details and asks for confirmation before adding the reservation to the staff calendar."
        },
        "res.build": {"it": "Sviluppo dell’assistente", "en": "Building the voice assistant"},
        "res.voice": {
            "it": "Ho creato RES da zero in NetaWebs. Prima ho collegato Twilio a OpenAI Realtime, poi ho spostato le chiamate, la trascrizione e la sintesi vocale su Telnyx. Ho testato le interruzioni, abbreviato le risposte e misurato il costo di ogni chiamata.",
            "en": "I built RES from scratch at NetaWebs. I connected Twilio to OpenAI Realtime for the first version, then moved calls, transcription and speech to Telnyx. I tested interruptions, shortened spoken replies and tracked how much each call cost."
        },
        "res.app": {"it": "App e database", "en": "App and database"},
        "res.database": {
            "it": "Ho creato il calendario in React e l’API di prenotazione in Next.js e TypeScript. PostgreSQL su Supabase salva orari, coperti e prenotazioni. Supabase Auth identifica lo staff e le regole a livello di riga limitano l’accesso ai ristoranti gestiti da ciascuno.",
            "en": "I built the calendar in React and the booking API in Next.js with TypeScript. PostgreSQL on Supabase stores opening hours, capacity and reservations. Supabase Auth identifies staff, and row-level security limits access to the restaurants they manage."
        },
        "res.demo": {"it": "Prova la demo in italiano", "en": "Live demo (in Italian)"},
        "next.neta": {"it": "Avanti: Sito di NetaWebs", "en": "Next: NetaWebs Website"},
        "neta.title": {"it": "Sito di NetaWebs — Simone Fiumi", "en": "NetaWebs Website — Simone Fiumi"},
        "neta.description": {
            "it": "Il sito di NetaWebs che ho sviluppato con Next.js e React, con un cubo interattivo in Three.js e un portfolio dei lavori per i clienti.",
            "en": "The NetaWebs site I built with Next.js and React, featuring an interactive Three.js cube and a portfolio of client work."
        },
        "neta.subtitle": {"it": "Sito aziendale · NetaWebs", "en": "Company website · NetaWebs"},
        "neta.homepageFull": {
            "it": "Apri l’immagine a grandezza naturale: la pagina iniziale di NetaWebs con la scritta “We take you Further” su uno sfondo in bianco e nero.",
            "en": "View full-size image: The NetaWebs homepage with the words “We take you Further” on a black-and-white background."
        },
        "neta.homepage": {
            "it": "La pagina iniziale di NetaWebs con la scritta “We take you Further” su uno sfondo in bianco e nero.",
            "en": "The NetaWebs homepage with the words “We take you Further” on a black-and-white background."
        },
        "neta.serviceFull": {
            "it": "Apri l’immagine a grandezza naturale: la pagina dedicata al servizio di web design di NetaWebs.",
            "en": "View full-size image: The NetaWebs web design service."
        },
        "neta.service": {
            "it": "La pagina dedicata al servizio di web design di NetaWebs.",
            "en": "The NetaWebs web design service."
        },
        "neta.animationFull": {
            "it": "Apri l’immagine a grandezza naturale: dettaglio dell’animazione 3D in bianco e nero sul sito di NetaWebs.",
            "en": "View full-size image: Detail of the black-and-white 3D animation on the NetaWebs website."
        },
        "neta.animation": {
            "it": "Dettaglio dell’animazione 3D in bianco e nero sul sito di NetaWebs.",
            "en": "Detail of the black-and-white 3D animation on the NetaWebs website."
        },
        "neta.caseFull": {
            "it": "Apri l’immagine a grandezza naturale: un caso di studio nel portfolio di NetaWebs.",
            "en": "View full-size image: A case study in the NetaWebs portfolio."
        },
        "neta.case": {
            "it": "Un caso di studio nel portfolio di NetaWebs.",
            "en": "A case study in the NetaWebs portfolio."
        },
        "neta.design": {"it": "Progettazione e testi", "en": "Design and copy"},
        "neta.copy": {
            "it": "Ho creato il sito di NetaWebs, la società informatica che ho cofondato. Ho scritto le pagine dei servizi per spiegare cosa facciamo e raccolto i lavori in un portfolio dove esplorare i singoli progetti.",
            "en": "I built the website for NetaWebs, the IT company I co-founded. I wrote the service pages to explain what we build and put together a portfolio where visitors can explore individual projects."
        },
        "neta.interactive": {"it": "3D interattivo", "en": "Interactive 3D"},
        "neta.cube": {
            "it": "Con Three.js e React Three Fiber ho trasformato il menu dei servizi in un cubo interattivo. La pagina carica la scena 3D a parte, così chi visita il sito può leggere l’introduzione mentre il cubo si carica.",
            "en": "I used Three.js and React Three Fiber to turn the service menu into an interactive cube. The page loads the 3D scene separately so visitors can start reading the introduction while the cube loads."
        },
        "neta.structure": {"it": "Struttura delle pagine", "en": "Page structure"},
        "neta.layout": {
            "it": "Ho creato in React un layout comune alle pagine dei servizi. Next.js legge testi e ordine delle sezioni da file TypeScript, così posso aggiornare i contenuti in un solo punto e riusare il layout su tutto il sito.",
            "en": "I built a shared React layout for the service pages. Next.js reads each service’s copy and chapter sequence from TypeScript files, so I can update the content in one place and reuse the layout across the site."
        },
        "neta.visit": {"it": "Visita il sito", "en": "Visit the website"},
        "next.web": {"it": "Avanti: Sviluppo web", "en": "Next: Web Development"},
        "riva.title": {"it": "Riva · Sviluppo web — Simone Fiumi", "en": "Riva · Web Development — Simone Fiumi"},
        "riva.name": {"it": "Riva · Sviluppo web", "en": "Riva · Web Development"},
        "switch.label": {"it": "IT / EN — Passa all’inglese", "en": "IT / EN — Switch to Italian"}
    };

    const valid = value => value === 'it' || value === 'en';
    const requested = new URLSearchParams(location.search).get('lang');
    let lang = valid(requested) ? requested : null;
    try {
        if (lang) localStorage.setItem('lang', lang);
        else lang = localStorage.getItem('lang');
    } catch {
        // Private browsing or a local file may not allow storage.
    }
    if (!valid(lang)) {
        const locale = navigator.language || '';
        lang = locale === 'it' || locale.startsWith('it-') ? 'it' : 'en';
    }
    document.documentElement.lang = lang;

    const translate = key => copy[key]?.[lang] ?? copy[key]?.it;
    const nonempty = value => typeof value === 'string' && value.trim();

    // Both loading modes run here after the content and toggle, before scroll setup and text reveal.
    for (const element of document.querySelectorAll('[data-i18n]')) {
        const value = translate(element.dataset.i18n);
        const parts = Array.isArray(value) ? value : [value];
        const nodes = Array.from(element.childNodes).filter(node =>
            node.nodeType === Node.TEXT_NODE && node.textContent.trim());
        if (parts.length !== nodes.length || !parts.every(nonempty)) continue;
        nodes.forEach((node, i) => {
            if (node.textContent !== parts[i]) node.textContent = parts[i];
        });
    }

    for (const element of document.querySelectorAll('[data-i18n-attr]')) {
        const [name, key] = element.dataset.i18nAttr.split(':');
        if (name !== 'aria-label' && name !== 'alt' &&
            !(name === 'content' && element.matches('meta[name="description"]'))) continue;
        const value = translate(key);
        if (nonempty(value) && value !== element.getAttribute(name)) element.setAttribute(name, value);
    }

    const toggle = document.querySelector('.lang-toggle');
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
        // Read the current hash, which can change as the visitor explores the page.
        const url = new URL(location.href);
        url.searchParams.set('lang', lang === 'it' ? 'en' : 'it');
        location.replace(url.href);
    });
})();
