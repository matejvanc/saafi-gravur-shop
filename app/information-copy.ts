export type InformationLanguage = "de" | "en" | "cs" | "fr" | "it";

type InformationSection = { title: string; body: string };
type ContactCopy = {
  kicker: string;
  title: string;
  lead: string;
  notice: string;
  checklistTitle: string;
  checklist: string[];
};
type InformationCopy = {
  about: { kicker: string; title: string; lead: string; sections: InformationSection[] };
  contact: ContactCopy;
  backHome: string;
  products: string;
};

export const informationCopy = {
  de: {
    about: {
      kicker: "Über uns",
      title: "Über Saafi Gravur",
      lead: "Saafi Gravur bietet personalisierte Geschenke mit individueller Gravur – für festliche Anlässe und persönliche Momente im Alltag.",
      sections: [
        { title: "Persönlich gestaltet", body: "Wähle ein Produkt und ergänze deinen Namen, einen kurzen Gruß oder ein verfügbares Motiv. Die angezeigten Optionen unterscheiden sich je nach Produkt." },
        { title: "Geschenke mit Gravur", body: "Das Sortiment umfasst Weihnachtskugeln und ausgewählte Holzgeschenke wie Lesezeichen, Anhänger, Flaschenöffner und Kugelschreiber." },
        { title: "Deine Auswahl im Blick", body: "Im Konfigurator siehst du die verfügbaren Ausführungen und kannst deine Auswahl vor dem Hinzufügen zum Warenkorb prüfen." },
      ],
    },
    contact: {
      kicker: "Kontakt", title: "Kontakt",
      lead: "Die verifizierten Kontaktdaten des Verkäufers sind derzeit noch nicht hinterlegt.",
      notice: "Wir zeigen keine unbestätigte E-Mail-Adresse, Telefonnummer oder Postanschrift an. Der Shop nimmt aktuell keine echten Bestellungen entgegen.",
      checklistTitle: "Diese Angaben werden ergänzt",
      checklist: ["Vollständiger rechtlicher Name oder Firmenname", "Postanschrift", "Erreichbare E-Mail-Adresse"],
    },
    backHome: "Zur Startseite", products: "Produkte ansehen",
  },
  en: {
    about: {
      kicker: "About us", title: "About Saafi Gravur",
      lead: "Saafi Gravur offers personalised gifts with individual engraving for festive occasions and thoughtful everyday moments.",
      sections: [
        { title: "Made personal", body: "Choose a product and add a name, a short greeting or an available design. The options shown depend on the product." },
        { title: "Engraved gifts", body: "The range includes Christmas baubles and selected wooden gifts such as bookmarks, keychains, bottle openers and pens." },
        { title: "Review your selection", body: "The configurator shows the available options so you can check your choices before adding an item to the cart." },
      ],
    },
    contact: {
      kicker: "Contact", title: "Contact",
      lead: "The seller’s verified contact details have not been added yet.",
      notice: "We do not display an unverified email address, phone number or postal address. The shop is not currently accepting real orders.",
      checklistTitle: "The following details still need to be added",
      checklist: ["Full legal name or company name", "Postal address", "Working email address"],
    },
    backHome: "Back to home", products: "Browse products",
  },
  cs: {
    about: {
      kicker: "O nás", title: "O Saafi Gravur",
      lead: "Saafi Gravur nabízí personalizované dárky s vlastním gravírováním pro sváteční příležitosti i osobní chvíle všedního dne.",
      sections: [
        { title: "Dárek podle tebe", body: "Vyber si produkt a doplň jméno, krátké přání nebo dostupný motiv. Možnosti se liší podle konkrétního produktu." },
        { title: "Gravírované dárky", body: "V nabídce jsou vánoční koule a vybrané dřevěné dárky, například záložky, přívěsky, otvíráky a propisky." },
        { title: "Výběr máš pod kontrolou", body: "Konfigurátor zobrazuje dostupné varianty, které si můžeš zkontrolovat před vložením produktu do košíku." },
      ],
    },
    contact: {
      kicker: "Kontakt", title: "Kontakt",
      lead: "Ověřené kontaktní údaje prodávajícího zatím nejsou zveřejněné.",
      notice: "Neuvádíme neověřený e-mail, telefonní číslo ani poštovní adresu. E-shop nyní nepřijímá skutečné objednávky.",
      checklistTitle: "Ještě je potřeba doplnit",
      checklist: ["Celé právní jméno nebo název firmy", "Poštovní adresa", "Funkční e-mailová adresa"],
    },
    backHome: "Zpět na úvod", products: "Zobrazit produkty",
  },
  fr: {
    about: {
      kicker: "À propos", title: "À propos de Saafi Gravur",
      lead: "Saafi Gravur propose des cadeaux personnalisés avec une gravure individuelle, pour les fêtes et les attentions du quotidien.",
      sections: [
        { title: "Une création personnelle", body: "Choisissez un produit et ajoutez un nom, un court message ou un motif disponible. Les options varient selon le produit." },
        { title: "Des cadeaux gravés", body: "La gamme comprend des boules de Noël et des cadeaux en bois, notamment des marque-pages, des porte-clés, des ouvre-bouteilles et des stylos." },
        { title: "Vérifiez votre choix", body: "Le configurateur présente les options disponibles afin que vous puissiez vérifier votre sélection avant de l’ajouter au panier." },
      ],
    },
    contact: {
      kicker: "Contact", title: "Contact",
      lead: "Les coordonnées vérifiées du vendeur n’ont pas encore été ajoutées.",
      notice: "Nous n’affichons aucune adresse e-mail, aucun numéro de téléphone ni aucune adresse postale non vérifiés. La boutique n’accepte pas encore de commandes réelles.",
      checklistTitle: "Les informations suivantes restent à ajouter",
      checklist: ["Nom légal complet ou raison sociale", "Adresse postale", "Adresse e-mail fonctionnelle"],
    },
    backHome: "Retour à l’accueil", products: "Voir les produits",
  },
  it: {
    about: {
      kicker: "Chi siamo", title: "Chi è Saafi Gravur",
      lead: "Saafi Gravur propone regali personalizzati con incisioni individuali, per le feste e per i momenti speciali di ogni giorno.",
      sections: [
        { title: "Un regalo personale", body: "Scegli un prodotto e aggiungi un nome, un breve messaggio o un motivo disponibile. Le opzioni variano in base al prodotto." },
        { title: "Regali incisi", body: "La selezione comprende palline di Natale e alcuni regali in legno, come segnalibri, portachiavi, apribottiglie e penne." },
        { title: "Controlla la tua scelta", body: "Il configuratore mostra le opzioni disponibili, così puoi verificare la selezione prima di aggiungere un articolo al carrello." },
      ],
    },
    contact: {
      kicker: "Contatti", title: "Contatti",
      lead: "I recapiti verificati del venditore non sono ancora stati inseriti.",
      notice: "Non mostriamo e-mail, numero di telefono o indirizzo postale non verificati. Il negozio al momento non accetta ordini reali.",
      checklistTitle: "Questi dati devono ancora essere aggiunti",
      checklist: ["Nome legale completo o ragione sociale", "Indirizzo postale", "Indirizzo e-mail funzionante"],
    },
    backHome: "Torna alla pagina iniziale", products: "Vedi i prodotti",
  },
} satisfies Record<InformationLanguage, InformationCopy>;
