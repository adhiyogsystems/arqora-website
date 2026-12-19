/* Industry-specific SEO copy for the website-builder industry pages: price answer, common add-ons, FAQs. */
import type { Lang } from "@/i18n/config";

type QA = [string, string];
type NicheText = { noun: string; cost: string; addOns: string[]; faqs: QA[] };

export const nicheText: Record<string, Record<Lang, NicheText>> = {
  clinic: {
    en: {
      noun: "clinic",
      cost: "A clinic website costs ₹4,999 for a Simple site with services, doctor profiles, timings, Google Maps and WhatsApp appointment requests. A Motion website with the domain included is ₹15,000. Online booking with a calendar or a patient portal is quoted on a call.",
      addOns: ["Online appointment calendar with reminders", "Doctor and department pages", "Patient forms and report downloads", "Hindi, Marathi or other language versions"],
      faqs: [
        ["Can patients book appointments on my clinic website?", "Yes. Every clinic design has an appointment form that sends the service, date and time to your WhatsApp, so your reception confirms it. A full booking calendar with slots and reminders can be added and is quoted on a call."],
        ["Will my clinic show up on Google Maps?", "We connect your website to your Google Business Profile, add your address, timings and map, and mark the page up with clinic details Google understands. That helps you appear for searches like \"dentist near me\" in your area."],
        ["Can I list several doctors and their timings?", "Yes. Each doctor can have a profile with qualifications, specialities and OPD timings, and patients can choose the doctor when they request an appointment."],
      ],
    },
    de: {
      noun: "Arztpraxis",
      cost: "Eine Praxis-Website kostet in Indien ab ₹4,999 (Simple) mit Leistungen, Ärzteprofilen, Sprechzeiten, Google Maps und Terminanfragen per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Online-Terminbuchung oder ein Patientenportal und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Online-Terminkalender mit Erinnerungen", "Seiten für Ärzte und Fachbereiche", "Patientenformulare und Befund-Downloads", "Mehrsprachige Versionen"],
      faqs: [
        ["Können Patienten über die Website Termine anfragen?", "Ja. Jedes Praxis-Design hat ein Terminformular, das Leistung, Datum und Uhrzeit an Ihr WhatsApp sendet. Ein vollständiger Buchungskalender mit Erinnerungen ist auf Anfrage möglich."],
        ["Wird meine Praxis bei Google Maps gefunden?", "Wir verbinden die Website mit Ihrem Google-Unternehmensprofil, ergänzen Adresse, Sprechzeiten und Karte und hinterlegen strukturierte Daten, die Google versteht."],
        ["Kann ich mehrere Ärzte mit Sprechzeiten zeigen?", "Ja. Jeder Arzt erhält ein Profil mit Qualifikation, Schwerpunkten und Sprechzeiten."],
      ],
    },
  },
  restaurant: {
    en: {
      noun: "restaurant",
      cost: "A restaurant website costs ₹4,999 for a Simple site with your menu, photos, timings, Google Maps and WhatsApp orders for pickup or delivery. A Motion website with the domain included is ₹15,000. Online payments, table booking systems or your own delivery app are quoted on a call.",
      addOns: ["Online payments (UPI, cards)", "Table reservation with time slots", "Your own ordering app, without Zomato or Swiggy commission", "QR menu for tables"],
      faqs: [
        ["Can customers order food from my restaurant website?", "Yes. Customers add dishes to a basket and send the order to your WhatsApp for pickup or delivery. You pay no commission per order. Online payment can be added and is quoted on a call."],
        ["Can I update my menu and prices myself?", "Send us the changes on WhatsApp and we update them for you. If you change the menu often, we can add a simple admin panel, quoted on a call."],
        ["Can I get a QR code menu for my tables?", "Yes. Your website menu works as a QR menu: guests scan the code at the table and see the latest dishes and prices on their phone."],
      ],
    },
    de: {
      noun: "Restaurant",
      cost: "Eine Restaurant-Website kostet in Indien ab ₹4,999 (Simple) mit Speisekarte, Fotos, Öffnungszeiten, Google Maps und Bestellungen per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Online-Zahlung, Tischreservierung, eine eigene Bestell-App und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Online-Zahlung", "Tischreservierung mit Zeitfenstern", "Eigene Bestell-App ohne Plattform-Provision", "QR-Speisekarte für Tische"],
      faqs: [
        ["Können Gäste über die Website Essen bestellen?", "Ja. Gäste legen Gerichte in den Warenkorb und senden die Bestellung an Ihr WhatsApp, zur Abholung oder Lieferung, ohne Provision pro Bestellung."],
        ["Kann ich Speisekarte und Preise ändern?", "Senden Sie uns die Änderungen und wir aktualisieren sie. Bei häufigen Änderungen ist ein einfaches Admin-Panel möglich."],
        ["Gibt es eine QR-Speisekarte für die Tische?", "Ja. Die Speisekarte der Website funktioniert als QR-Karte mit aktuellen Gerichten und Preisen."],
      ],
    },
  },
  salon: {
    en: {
      noun: "salon",
      cost: "A salon website costs ₹4,999 for a Simple site with services and prices, a gallery, timings, Google Maps and WhatsApp booking. A Motion website with the domain included is ₹15,000. Slot booking with stylist calendars, memberships or online payments are quoted on a call.",
      addOns: ["Slot booking by stylist", "Memberships and packages", "Online payment and deposits", "Before-and-after gallery"],
      faqs: [
        ["Can clients book salon appointments online?", "Yes. Clients pick a service and time and the request comes to your WhatsApp to confirm. A slot calendar per stylist can be added, quoted on a call."],
        ["Can I show my price list and offers?", "Yes. Your services and prices are listed clearly, and you can send festive offers and packages to regular clients on WhatsApp."],
        ["Is the salon website good for Instagram traffic?", "Yes. It is built for phones, loads fast from an Instagram bio link and turns visitors into bookings with one tap."],
      ],
    },
    de: {
      noun: "Salon",
      cost: "Eine Salon-Website kostet in Indien ab ₹4,999 (Simple) mit Leistungen und Preisen, Galerie, Öffnungszeiten, Google Maps und Buchung per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Terminkalender je Stylist, Mitgliedschaften und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Terminbuchung je Stylist", "Mitgliedschaften und Pakete", "Online-Zahlung und Anzahlung", "Vorher-nachher-Galerie"],
      faqs: [
        ["Können Kunden Termine online buchen?", "Ja. Kunden wählen Leistung und Uhrzeit, die Anfrage kommt zur Bestätigung auf Ihr WhatsApp. Ein Kalender je Stylist ist auf Anfrage möglich."],
        ["Kann ich Preisliste und Angebote zeigen?", "Ja. Leistungen und Preise stehen übersichtlich auf der Seite, Angebote senden Sie Stammkunden per WhatsApp."],
        ["Eignet sich die Website für Instagram?", "Ja. Sie ist für Smartphones gebaut, lädt schnell über den Link in der Bio und führt mit einem Tipp zur Buchung."],
      ],
    },
  },
  gym: {
    en: {
      noun: "gym",
      cost: "A gym website costs ₹4,999 for a Simple site with plans and fees, trainers, class timings, Google Maps and free-trial booking on WhatsApp. A Motion website with the domain included is ₹15,000. Member logins, online fee payments or attendance tracking are quoted on a call.",
      addOns: ["Online membership payments", "Member login and plan renewals", "Class schedule with booking", "Trainer profiles and transformations"],
      faqs: [
        ["Can people book a free trial from my gym website?", "Yes. Visitors choose their goal and a day, and the trial request comes to your WhatsApp. It is the fastest way to turn a search into a walk-in."],
        ["Can members pay fees online?", "Online fee payments and renewals can be added with UPI and cards. This is quoted on a call, based on how you manage memberships today."],
        ["Can I show plans, trainers and class timings?", "Yes. Membership plans, trainer profiles, class timings and member transformations all have their own sections."],
      ],
    },
    de: {
      noun: "Fitnessstudio",
      cost: "Eine Fitnessstudio-Website kostet in Indien ab ₹4,999 (Simple) mit Tarifen, Trainern, Kurszeiten, Google Maps und Probetraining per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Mitglieder-Login, Online-Zahlung und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Online-Zahlung der Mitgliedschaft", "Mitglieder-Login und Verlängerung", "Kursplan mit Buchung", "Trainerprofile und Erfolge"],
      faqs: [
        ["Kann man ein Probetraining buchen?", "Ja. Besucher wählen Ziel und Tag, die Anfrage kommt auf Ihr WhatsApp."],
        ["Können Mitglieder online bezahlen?", "Online-Zahlung und Verlängerungen sind auf Anfrage möglich, abgestimmt auf Ihre Mitgliederverwaltung."],
        ["Kann ich Tarife, Trainer und Kurszeiten zeigen?", "Ja. Tarife, Trainerprofile, Kurszeiten und Erfolge haben jeweils einen eigenen Bereich."],
      ],
    },
  },
  hotel: {
    en: {
      noun: "hotel",
      cost: "A hotel or homestay website costs ₹4,999 for a Simple site with rooms, photos, amenities, Google Maps and booking requests on WhatsApp. A Motion website with the domain included is ₹15,000. A booking engine with live availability and online payment is quoted on a call.",
      addOns: ["Booking engine with live availability", "Online payment and deposits", "Channel manager connection", "Multi-language pages for foreign guests"],
      faqs: [
        ["Can guests book rooms directly on my hotel website?", "Yes. Guests choose a room, dates and guests and send a booking request to your WhatsApp. Direct bookings save the 15–25% commission booking sites usually charge. A live booking engine can be added, quoted on a call."],
        ["Can I show each room with photos and prices?", "Yes. Every room type gets photos, amenities and a starting price, so guests know what they are booking."],
        ["Will my hotel appear on Google Maps and Google Hotels?", "We connect your website to your Google Business Profile and add hotel details Google understands, which helps guests find you on Maps."],
      ],
    },
    de: {
      noun: "Hotel",
      cost: "Eine Hotel-Website kostet in Indien ab ₹4,999 (Simple) mit Zimmern, Fotos, Ausstattung, Google Maps und Buchungsanfragen per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Eine Buchungsmaschine mit Verfügbarkeit und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Buchungsmaschine mit Live-Verfügbarkeit", "Online-Zahlung und Anzahlung", "Anbindung an einen Channel-Manager", "Mehrsprachige Seiten"],
      faqs: [
        ["Können Gäste direkt über die Website buchen?", "Ja. Gäste wählen Zimmer, Daten und Personen und senden eine Anfrage an Ihr WhatsApp. Direktbuchungen sparen die Provision der Buchungsportale."],
        ["Kann ich jedes Zimmer mit Fotos und Preisen zeigen?", "Ja. Jeder Zimmertyp erhält Fotos, Ausstattung und einen Ab-Preis."],
        ["Werde ich bei Google Maps gefunden?", "Wir verbinden die Website mit Ihrem Google-Unternehmensprofil und hinterlegen Hotel-Daten, die Google versteht."],
      ],
    },
  },
  school: {
    en: {
      noun: "school",
      cost: "A school website costs ₹4,999 for a Simple site with about, academics, facilities, gallery, notices and admission enquiries on WhatsApp. A Motion website with the domain included is ₹15,000. Online admission forms with fee payment, parent logins or a school ERP are quoted on a call.",
      addOns: ["Online admission form and fee payment", "Parent and student login", "Notice board and event calendar", "School ERP and attendance"],
      faqs: [
        ["Can parents send admission enquiries from the school website?", "Yes. Parents share the child's name and class, and the enquiry reaches your office on WhatsApp. A full online admission form with fee payment can be added, quoted on a call."],
        ["Can we post notices, events and results?", "Yes. Notices, events and photo galleries are part of every school design. We update them for you, or add an admin panel if you post often."],
        ["Can the website include fee structure and transport details?", "Yes. You decide what to show: fee structure, transport routes, timings, uniform details and contact for each section."],
      ],
    },
    de: {
      noun: "Schul",
      cost: "Eine Schul-Website kostet in Indien ab ₹4,999 (Simple) mit Profil, Unterricht, Ausstattung, Galerie, Aushängen und Anmeldeanfragen per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Online-Anmeldung mit Zahlung, Eltern-Login und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Online-Anmeldung mit Zahlung", "Eltern- und Schüler-Login", "Aushänge und Terminkalender", "Schulverwaltung und Anwesenheit"],
      faqs: [
        ["Können Eltern Anmeldeanfragen senden?", "Ja. Eltern nennen Namen und Klasse des Kindes, die Anfrage erreicht das Sekretariat per WhatsApp."],
        ["Können wir Aushänge und Termine veröffentlichen?", "Ja. Aushänge, Termine und Galerien gehören zu jedem Schul-Design."],
        ["Können Gebühren und Fahrdienst gezeigt werden?", "Ja. Sie entscheiden, welche Angaben erscheinen."],
      ],
    },
  },
  coaching: {
    en: {
      noun: "coaching institute",
      cost: "A coaching institute website costs ₹4,999 for a Simple site with courses, batches, faculty, results and admission enquiries on WhatsApp. A Motion website with the domain included is ₹15,000. Online tests, student logins, fee payments or recorded classes are quoted on a call.",
      addOns: ["Online test series", "Student login with study material", "Online fee payment", "Recorded and live classes"],
      faqs: [
        ["Can students enquire about batches from the website?", "Yes. Students choose a course and share their class, and the enquiry comes to your WhatsApp so you can call back with batch timings."],
        ["Can I show toppers and results?", "Yes. Results and topper stories are one of the strongest sections on a coaching website, and every design has room for them."],
        ["Can you add online tests or a student portal?", "Yes. Online test series, study material downloads and student logins can be added and are quoted on a call."],
      ],
    },
    de: {
      noun: "Nachhilfe",
      cost: "Eine Website für Nachhilfe- und Coaching-Institute kostet in Indien ab ₹4,999 (Simple) mit Kursen, Gruppen, Lehrkräften, Erfolgen und Anfragen per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Online-Tests, Schüler-Login und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Online-Testreihen", "Schüler-Login mit Lernmaterial", "Online-Zahlung", "Aufgezeichnete und Live-Kurse"],
      faqs: [
        ["Können Schüler Kurse anfragen?", "Ja. Schüler wählen einen Kurs, die Anfrage kommt auf Ihr WhatsApp."],
        ["Kann ich Erfolge und Ergebnisse zeigen?", "Ja. Jedes Design hat einen Bereich für Ergebnisse und Erfolgsgeschichten."],
        ["Sind Online-Tests oder ein Schülerportal möglich?", "Ja, auf Anfrage mit individuellem Angebot."],
      ],
    },
  },
  bakery: {
    en: {
      noun: "bakery",
      cost: "A bakery or cake shop website costs ₹4,999 for a Simple site with your menu, cake gallery, timings, Google Maps and WhatsApp orders. A Motion website with the domain included is ₹15,000. Online payments, delivery slots or a custom cake designer are quoted on a call.",
      addOns: ["Custom cake order form with photo upload", "Online payment", "Delivery slots and areas", "Festive and bulk order pages"],
      faqs: [
        ["Can customers order cakes from my bakery website?", "Yes. Customers add items and send the order to your WhatsApp. Custom cakes show a one-day notice so orders arrive in time."],
        ["Can I show my cakes with prices?", "Yes. Your cakes and bakes appear in a gallery with prices, flavours and weights, so customers order with confidence."],
        ["Can I take bulk and festive orders?", "Yes. We can add pages for birthdays, weddings, corporate gifting and festive boxes, all sending orders to WhatsApp."],
      ],
    },
    de: {
      noun: "Bäckerei",
      cost: "Eine Bäckerei-Website kostet in Indien ab ₹4,999 (Simple) mit Sortiment, Tortengalerie, Öffnungszeiten, Google Maps und Bestellungen per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Online-Zahlung, Lieferzeiten und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Tortenbestellung mit Foto-Upload", "Online-Zahlung", "Lieferzeiten und -gebiete", "Seiten für Feste und Großbestellungen"],
      faqs: [
        ["Können Kunden Torten über die Website bestellen?", "Ja. Kunden senden die Bestellung an Ihr WhatsApp; Motivtorten zeigen einen Tag Vorlaufzeit."],
        ["Kann ich Torten mit Preisen zeigen?", "Ja. Torten und Gebäck erscheinen in einer Galerie mit Preisen und Größen."],
        ["Sind Großbestellungen möglich?", "Ja. Wir ergänzen Seiten für Geburtstage, Hochzeiten und Firmengeschenke."],
      ],
    },
  },
  supermarket: {
    en: {
      noun: "supermarket",
      cost: "A supermarket or kirana store website costs ₹4,999 for a Simple site with categories, offers, timings, Google Maps and WhatsApp orders with pay on delivery. A Motion website with the domain included is ₹15,000. A full online store with stock, payments and delivery tracking is quoted on a call.",
      addOns: ["Full online store with stock management", "Online payment", "Delivery areas, slots and tracking", "Billing and inventory software link"],
      faqs: [
        ["Can customers order groceries from my store website?", "Yes. Customers add items to a basket and send the order to your WhatsApp, and pay on delivery. You keep every customer, with no app commission."],
        ["Can I list hundreds of products?", "The Simple and Motion designs show your main categories and offers. A full catalogue with stock and prices is a dynamic online store, quoted on a call."],
        ["Can I tell customers about daily offers?", "Yes. Offers appear on the website and you can send them to regular customers on WhatsApp."],
      ],
    },
    de: {
      noun: "Supermarkt",
      cost: "Eine Supermarkt-Website kostet in Indien ab ₹4,999 (Simple) mit Kategorien, Angeboten, Öffnungszeiten, Google Maps und Bestellungen per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Ein vollständiger Onlineshop und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Onlineshop mit Lagerverwaltung", "Online-Zahlung", "Liefergebiete, -zeiten und Tracking", "Anbindung an Kassen- und Warenwirtschaft"],
      faqs: [
        ["Können Kunden Lebensmittel bestellen?", "Ja. Kunden senden ihren Warenkorb an Ihr WhatsApp und zahlen bei Lieferung, ohne App-Provision."],
        ["Kann ich Hunderte Produkte zeigen?", "Simple und Motion zeigen Hauptkategorien und Angebote. Ein vollständiger Katalog ist ein Onlineshop mit Angebot."],
        ["Kann ich Tagesangebote bewerben?", "Ja, auf der Website und per WhatsApp an Stammkunden."],
      ],
    },
  },
  bookshop: {
    en: {
      noun: "bookshop",
      cost: "A bookshop or stationery store website costs ₹4,999 for a Simple site with categories, new arrivals, timings, Google Maps and WhatsApp reservations for pickup. A Motion website with the domain included is ₹15,000. A searchable catalogue, school book lists or online payments are quoted on a call.",
      addOns: ["Searchable book catalogue", "School book lists by class", "Online payment and delivery", "Events and author readings"],
      faqs: [
        ["Can customers reserve books on my website?", "Yes. Customers add books to a list and send it to your WhatsApp, and you keep them ready for pickup."],
        ["Can I offer school book sets by class?", "Yes. School book and stationery lists by class are a popular add-on, quoted on a call based on how many schools you serve."],
        ["Can I show new arrivals and bestsellers?", "Yes. New arrivals, bestsellers and categories all have their own sections, and we update them for you."],
      ],
    },
    de: {
      noun: "Buchhandlungs",
      cost: "Eine Buchhandlungs-Website kostet in Indien ab ₹4,999 (Simple) mit Kategorien, Neuheiten, Öffnungszeiten, Google Maps und Reservierung per WhatsApp. Motion kostet ₹15,000 inklusive Domain. Ein durchsuchbarer Katalog und Projekte in Deutschland erhalten ein Angebot.",
      addOns: ["Durchsuchbarer Buchkatalog", "Schulbuchlisten nach Klassen", "Online-Zahlung und Lieferung", "Lesungen und Veranstaltungen"],
      faqs: [
        ["Können Kunden Bücher reservieren?", "Ja. Kunden senden ihre Liste an Ihr WhatsApp, die Bücher liegen zur Abholung bereit."],
        ["Kann ich Schulbuchsets nach Klassen anbieten?", "Ja, als Erweiterung mit individuellem Angebot."],
        ["Kann ich Neuheiten und Bestseller zeigen?", "Ja. Neuheiten, Bestseller und Kategorien haben eigene Bereiche."],
      ],
    },
  },
};

export const priceRows: Record<Lang, [string, string, string][]> = {
  en: [
    ["Simple", "₹4,999", "Clean, fast, mobile-first website. Domain and hosting paid by you."],
    ["Motion", "₹15,000", "Signature animation and brand-first visuals. Domain name included."],
    ["Signature and Custom", "Quoted on a call", "Your logo as the centrepiece, your exact colours and font."],
    ["Dynamic (bookings, payments, logins)", "Quoted on a call", "Admin panel, payments and integrations, priced by features."],
  ],
  de: [
    ["Simple", "₹4,999", "Klar, schnell, mobil optimiert. Domain und Hosting zahlen Sie selbst."],
    ["Motion", "₹15,000", "Signatur-Animation und markenstarke Optik. Domain inklusive."],
    ["Signature und Custom", "Nach Gespräch", "Ihr Logo im Mittelpunkt, exakt Ihre Farben und Schrift."],
    ["Dynamisch (Buchung, Zahlung, Login)", "Nach Gespräch", "Admin-Panel, Zahlungen und Integrationen, nach Umfang."],
  ],
};
