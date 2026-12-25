// Inhalte der vier Produktseiten (/produkte/*, /en/products/*).
// Ziel: zeigen, was Kunden bekommen, nicht wie es intern gebaut ist.
// Keine Anbieternamen, keine erfundenen Zahlen, Preise oder Zusagen.

type Bi = { de: string; en: string };
const b = (de: string, en: string): Bi => ({ de, en });

export type ServiceKey = 'communication' | 'security' | 'infrastructure' | 'development';

export interface Chapter {
  title: Bi;
  lead: Bi;
  image: string;
  alt: Bi;
  items: { title: Bi; text: Bi }[];
}

export interface ServiceDetailContent {
  chapters: Chapter[];
  steps: { title: Bi; text: Bi }[];
  faq: { q: Bi; a: Bi }[];
  /** Verwandte Seiten: Referenzen (ref), Expertise-Artikel (exp) oder Mercy UI (mercy) */
  related: { kind: 'ref' | 'exp' | 'mercy'; slug: string }[];
}

const K = '/images/services/kapitel';

export const serviceDetails: Record<ServiceKey, ServiceDetailContent> = {
  communication: {
    chapters: [
      {
        title: b('Erreichbar auf allen Wegen', 'Reachable on every channel'),
        lead: b(
          'Telefon, Chat und Video greifen ineinander. Ihr Team ist erreichbar, im Büro wie unterwegs.',
          'Phone, chat and video work together. Your team is reachable, in the office and on the move.',
        ),
        image: `${K}/komm-erreichbar.webp`,
        alt: b('Videomeeting am Arbeitsplatz', 'Video meeting at a desk'),
        items: [
          {
            title: b('Telefonie und Internet', 'Telephony and internet'),
            text: b(
              'Internetanschluss und Telefonanlage für Ihr Unternehmen, mit eigenen Rufnummern und Weiterleitungen.',
              'Internet connection and phone system for your business, with your own numbers and call forwarding.',
            ),
          },
          {
            title: b('Firmenchat', 'Company chat'),
            text: b(
              'Ein Chat für Team und Projekte, auf Wunsch auch für Kunden auf Ihrer Website oder in Ihrer App.',
              'One chat for your team and projects and, if you like, for customers on your website or in your app.',
            ),
          },
          {
            title: b('Videomeetings und Webinare', 'Video meetings and webinars'),
            text: b(
              'Besprechungen mit Team und Kunden, Webinare für größere Runden.',
              'Meetings with your team and customers, webinars for larger audiences.',
            ),
          },
        ],
      },
      {
        title: b('E-Mail, die ankommt', 'Email that arrives'),
        lead: b(
          'Nachrichten unter Ihrer eigenen Domain, die beim Empfänger im Posteingang landen und nicht im Spam.',
          'Messages on your own domain that land in the recipient’s inbox, not in spam.',
        ),
        image: `${K}/komm-mail.webp`,
        alt: b('Posteingang auf einem Laptop', 'Inbox on a laptop'),
        items: [
          {
            title: b('E-Mail mit eigener Domain', 'Email on your own domain'),
            text: b(
              'Adressen unter Ihrem Namen, so eingerichtet, dass andere Mailserver Ihre Nachrichten als echt erkennen.',
              'Addresses in your name, set up so that other mail servers recognise your messages as genuine.',
            ),
          },
          {
            title: b('Postfach-Umzug', 'Mailbox migration'),
            text: b(
              'Sie wechseln den Anbieter? Wir übertragen Ihre Postfächer und planen die Umstellung mit Ihnen.',
              'Switching providers? We move your mailboxes and plan the switch with you.',
            ),
          },
          {
            title: b('Versand aus Ihren Anwendungen', 'Sending from your applications'),
            text: b(
              'Bestätigungen, Rechnungen und Benachrichtigungen aus Ihrer Software kommen zuverlässig an.',
              'Confirmations, invoices and notifications from your software reliably reach their recipients.',
            ),
          },
          {
            title: b('Kontaktformulare', 'Contact forms'),
            text: b(
              'Anfragen von Ihrer Website landen direkt bei der Person, die sie bearbeitet.',
              'Enquiries from your website go straight to the person who handles them.',
            ),
          },
        ],
      },
      {
        title: b('Anfragen und Störungen im Griff', 'Enquiries and incidents under control'),
        lead: b(
          'Jede Anfrage hat einen Status und eine zuständige Person. Fällt etwas aus, wissen Ihre Kunden Bescheid, bevor sie anrufen.',
          'Every enquiry has a status and an owner. If something goes down, your customers know before they pick up the phone.',
        ),
        image: `${K}/komm-status.webp`,
        alt: b('Statusübersicht mit laufenden Diensten', 'Status overview of running services'),
        items: [
          {
            title: b('Support und Tickets', 'Support and tickets'),
            text: b(
              'Anfragen werden zu Vorgängen mit Status, Zuständigkeit und Verlauf, Bildschirmfotos inklusive.',
              'Enquiries become tickets with a status, an owner and a history, screenshots included.',
            ),
          },
          {
            title: b('Feedback-Portale', 'Feedback portals'),
            text: b(
              'Nutzer melden Fehler und Wünsche an einer Stelle statt in verstreuten E-Mails und Chats.',
              'Users report bugs and ideas in one place instead of scattered emails and chats.',
            ),
          },
          {
            title: b('Statusseiten', 'Status pages'),
            text: b(
              'Zeigen öffentlich, ob Ihre Dienste laufen, auf Wunsch unter Ihrer Domain. Eine Überwachung meldet Störungen automatisch.',
              'Show publicly whether your services are running, on your own domain if you like. Monitoring reports incidents automatically.',
            ),
          },
          {
            title: b('KI-Assistenten', 'AI assistants'),
            text: b(
              'Ihre Anwendungen arbeiten mit Assistenten wie Claude oder ChatGPT zusammen. Was der Assistent lesen und ändern darf, legen Sie fest.',
              'Your applications work with assistants such as Claude or ChatGPT. You decide what the assistant may read and change.',
            ),
          },
        ],
      },
    ],
    steps: [
      {
        title: b('Bestandsaufnahme', 'Review'),
        text: b(
          'Wir schauen uns an, wie Anfragen heute bei Ihnen ankommen und wo sie hängen bleiben.',
          'We look at how enquiries reach you today and where they get stuck.',
        ),
      },
      {
        title: b('Vorschlag', 'Proposal'),
        text: b(
          'Sie bekommen einen Plan, welcher Kanal wohin führt, mit Aufwand und laufenden Kosten.',
          'You get a plan of which channel leads where, with effort and running costs.',
        ),
      },
      {
        title: b('Einrichtung', 'Setup'),
        text: b(
          'Wir richten alles ein und ziehen bestehende Postfächer um, abgestimmt auf Ihren Betrieb.',
          'We set everything up and move existing mailboxes, timed around your business.',
        ),
      },
      {
        title: b('Begleitung', 'Ongoing support'),
        text: b(
          'Ihr Team wird eingewiesen, und wir bleiben Ansprechpartner, wenn sich etwas ändert.',
          'Your team is shown the ropes, and we stay your contact when things change.',
        ),
      },
    ],
    faq: [
      {
        q: b('Können wir unsere bisherigen E-Mail-Adressen behalten?', 'Can we keep our existing email addresses?'),
        a: b(
          'Ja. Ihre Domain und Ihre Adressen bleiben. Wir übertragen die vorhandenen Postfächer und planen die Umstellung mit Ihnen.',
          'Yes. Your domain and your addresses stay. We move the existing mailboxes and plan the switch with you.',
        ),
      },
      {
        q: b('Warum landen unsere E-Mails beim Empfänger im Spam?', 'Why do our emails end up in spam?'),
        a: b(
          'Oft fehlen Einträge, mit denen andere Mailserver prüfen, ob eine Nachricht wirklich von Ihrer Domain stammt (SPF, DKIM und DMARC). Wir prüfen Ihre Einrichtung und ergänzen, was fehlt.',
          'Often the records that let other mail servers verify that a message really comes from your domain are missing (SPF, DKIM and DMARC). We check your setup and add what is missing.',
        ),
      },
      {
        q: b('Was bringt eine Statusseite?', 'What is a status page good for?'),
        a: b(
          'Bei einer Störung sehen Ihre Kunden sofort, was los ist und wann es weitergeht. Das spart Anrufe und schafft Vertrauen.',
          'During an incident your customers see right away what is going on and when it will be fixed. That saves phone calls and builds trust.',
        ),
      },
      {
        q: b('Wie bekommt ein KI-Assistent Zugriff auf unsere Anwendungen?', 'How does an AI assistant get access to our applications?'),
        a: b(
          'Über eine Schnittstelle nach dem offenen Standard MCP. Sie legen fest, was der Assistent lesen und ändern darf, und können den Zugang jederzeit wieder entziehen.',
          'Through an interface based on the open MCP standard. You decide what the assistant may read and change, and you can revoke access at any time.',
        ),
      },
    ],
    related: [
      { kind: 'ref', slug: 'mail' },
      { kind: 'ref', slug: 'studio' },
    ],
  },

  security: {
    chapters: [
      {
        title: b('Produktion und Anlagen schützen', 'Protecting production and plants'),
        lead: b(
          'Steuerungen und Produktionsnetze brauchen Schutz, der den Betrieb nicht ausbremst. Wir sichern Büro-IT und Produktion gemeinsam ab.',
          'Controllers and production networks need protection that does not slow operations down. We secure office IT and production together.',
        ),
        image: '/images/expertise/industrial.webp',
        alt: b('Industrieanlage mit Steuerungen', 'Industrial plant with controllers'),
        items: [
          {
            title: b('OT-Security', 'OT security'),
            text: b(
              'Überblick über alle Anlagen, Sicherheitszonen nach IEC 62443 und eine sichere Fernwartung.',
              'An overview of every plant, security zones following IEC 62443 and secure remote maintenance.',
            ),
          },
          {
            title: b('Netze trennen, Systeme härten', 'Separating networks, hardening systems'),
            text: b(
              'Server werden gehärtet, Netze getrennt und die Übergänge zwischen Büro und Halle klar geregelt.',
              'Servers are hardened, networks separated and the links between office and shop floor clearly controlled.',
            ),
          },
          {
            title: b('Überwachung und Reaktion', 'Monitoring and response'),
            text: b(
              'Wir behalten Ihre Systeme im Blick, gehen Auffälligkeiten nach und helfen bei der Wiederherstellung.',
              'We keep an eye on your systems, follow up on anomalies and help with recovery.',
            ),
          },
        ],
      },
      {
        title: b('Zugänge und Daten absichern', 'Securing access and data'),
        lead: b(
          'Jede Person sieht nur, was sie für ihre Arbeit braucht. Vertrauliche Daten bleiben verschlüsselt.',
          'Everyone sees only what they need for their work. Confidential data stays encrypted.',
        ),
        image: `${K}/sich-zugang.webp`,
        alt: b('Anmeldung mit zweitem Faktor auf Smartphone und Laptop', 'Two-factor sign-in on phone and laptop'),
        items: [
          {
            title: b('Sichere Anmeldung', 'Secure sign-in'),
            text: b(
              'Zwei-Faktor-Anmeldung, Einmal-Links und klar abgegrenzte Rollen.',
              'Two-factor sign-in, one-time links and clearly separated roles.',
            ),
          },
          {
            title: b('Verschlüsselung', 'Encryption'),
            text: b(
              'Bei der Übertragung, auf dem Gerät und in der Dateiablage, in der Stufe, die zu Ihren Daten passt.',
              'In transit, on the device and in file storage, at the level that suits your data.',
            ),
          },
          {
            title: b('Zugangsdaten zentral verwalten', 'Managing credentials centrally'),
            text: b(
              'Passwörter und Schlüssel liegen nicht mehr in Tabellen, und jeder Dienst bekommt nur die Rechte, die er braucht.',
              'Passwords and keys no longer sit in spreadsheets, and each service gets only the permissions it needs.',
            ),
          },
          {
            title: b('Sichere Schnittstellen', 'Secure interfaces'),
            text: b(
              'Verbindungen zwischen Ihren Systemen sind geprüft, begrenzt und nachvollziehbar.',
              'Connections between your systems are verified, limited and traceable.',
            ),
          },
        ],
      },
      {
        title: b('Vorbereitet sein', 'Being prepared'),
        lead: b(
          'Technik allein reicht nicht. Ihr Team erkennt Angriffe, und Sie wissen, wo Sie stehen.',
          'Technology alone is not enough. Your team recognises attacks, and you know where you stand.',
        ),
        image: `${K}/sich-schulung.webp`,
        alt: b('Schulung zu Phishing im Besprechungsraum', 'Phishing awareness training in a meeting room'),
        items: [
          {
            title: b('Sicherheitskonzepte', 'Security concepts'),
            text: b(
              'Wir zeigen, wo Ihre Systeme angreifbar sind, und legen mit Ihnen fest, was zuerst zu tun ist.',
              'We show where your systems are vulnerable and agree with you what to tackle first.',
            ),
          },
          {
            title: b('Online-Schulungen', 'Online training'),
            text: b(
              'Ihr Team lernt, Phishing und andere Angriffe zu erkennen und sicher mit Daten umzugehen.',
              'Your team learns to recognise phishing and other attacks and to handle data securely.',
            ),
          },
          {
            title: b('Übernahme der IT-Haftung', 'Assumption of IT liability'),
            text: b(
              'Auf Wunsch übernehmen wir die Haftung für Ihre IT-Sicherheit. Den Umfang regelt der Vertrag.',
              'On request we assume liability for your IT security. The contract sets out the scope.',
            ),
          },
        ],
      },
    ],
    steps: [
      {
        title: b('Bestandsaufnahme', 'Inventory'),
        text: b(
          'Wir verschaffen uns einen Überblick über Systeme, Zugänge und Netze, in Büro und Produktion.',
          'We get an overview of systems, access and networks, in the office and in production.',
        ),
      },
      {
        title: b('Bewertung', 'Assessment'),
        text: b(
          'Sie erfahren, wo die größten Risiken liegen, und bekommen eine Reihenfolge, die zu Budget und Betrieb passt.',
          'You learn where the biggest risks are and get an order of work that fits your budget and operations.',
        ),
      },
      {
        title: b('Umsetzung', 'Implementation'),
        text: b(
          'Wir setzen die Maßnahmen Schritt für Schritt um und nehmen Rücksicht auf Ihre Produktionszeiten.',
          'We put the measures in place step by step, working around your production hours.',
        ),
      },
      {
        title: b('Im Blick behalten', 'Staying on top of it'),
        text: b(
          'Überwachung, Schulungen und regelmäßige Prüfungen halten das erreichte Niveau.',
          'Monitoring, training and regular reviews keep the level you have reached.',
        ),
      },
    ],
    faq: [
      {
        q: b('Müssen wir für die Absicherung die Produktion anhalten?', 'Do we have to stop production for this?'),
        a: b(
          'In der Regel nicht. Änderungen an Anlagen und Netzen planen wir so, dass sie in Wartungsfenster oder ruhige Zeiten fallen.',
          'Usually not. We plan changes to plants and networks so that they fall into maintenance windows or quiet periods.',
        ),
      },
      {
        q: b('Was bedeutet IEC 62443?', 'What does IEC 62443 mean?'),
        a: b(
          'Eine internationale Normenreihe für die Sicherheit von Industrieanlagen. Sie teilt Anlagen in Zonen ein und regelt, wie diese miteinander kommunizieren dürfen.',
          'An international series of standards for the security of industrial plants. It divides plants into zones and governs how they may communicate with each other.',
        ),
      },
      {
        q: b('Was heißt Übernahme der IT-Haftung?', 'What does assuming IT liability mean?'),
        a: b(
          'Wir übernehmen auf Wunsch vertraglich die Verantwortung für Ihre IT-Sicherheit. Welche Systeme und Fälle das umfasst, legen wir gemeinsam im Vertrag fest.',
          'On request we take contractual responsibility for your IT security. Which systems and cases it covers is set out together in the contract.',
        ),
      },
      {
        q: b('Lohnt sich das auch für kleine Unternehmen?', 'Is this worthwhile for small businesses too?'),
        a: b(
          'Gerade kleine Unternehmen haben selten eine eigene IT-Abteilung. Oft bringen schon wenige Schritte viel: Zwei-Faktor-Anmeldung, saubere Rechte und eine Schulung fürs Team.',
          'Small businesses in particular rarely have their own IT department. A few steps often go a long way: two-factor sign-in, clean permissions and training for the team.',
        ),
      },
    ],
    related: [
      { kind: 'exp', slug: 'industrie-it-security' },
      { kind: 'ref', slug: 'cloud' },
    ],
  },

  infrastructure: {
    chapters: [
      {
        title: b('Websites, die Sie selbst pflegen', 'Websites you maintain yourself'),
        lead: b(
          'Mit Astoria Studio sagen Sie Ihrem KI-Assistenten, was sich ändern soll. Online geht es erst nach Ihrer Freigabe.',
          'With Astoria Studio you tell your AI assistant what should change. Nothing goes live until you approve it.',
        ),
        image: `${K}/infra-website.webp`,
        alt: b('Website auf Laptop und Smartphone', 'Website on a laptop and a phone'),
        items: [
          {
            title: b('Websites mit Astoria Studio', 'Websites with Astoria Studio'),
            text: b(
              'Schnelle Websites, gepflegt in eigenen Worten, zum Beispiel mit Claude oder ChatGPT.',
              'Fast websites, maintained in your own words, for example with Claude or ChatGPT.',
            ),
          },
          {
            title: b('Erneuerung bestehender Websites', 'Renewing existing websites'),
            text: b(
              'Wir bringen Ihre Seite in Form und übernehmen die Inhalte, die sich bewährt haben.',
              'We get your site into shape and keep the content that has proven itself.',
            ),
          },
          {
            title: b('Domains und Umstellung', 'Domains and switch-over'),
            text: b(
              'Ihre Domain bleibt. Wir verbinden sie mit der neuen Website und begleiten die Umstellung.',
              'Your domain stays. We connect it to the new website and guide you through the switch.',
            ),
          },
        ],
      },
      {
        title: b('Kundenportale und Betrieb', 'Customer portals and operations'),
        lead: b(
          'Kundenbereiche, Aufträge und Freigaben in einem Portal, und jemand, der sich um den Betrieb kümmert.',
          'Customer areas, orders and approvals in one portal, and someone who looks after operations.',
        ),
        image: `${K}/infra-portal.webp`,
        alt: b('Übersicht eines Kundenportals', 'Customer portal dashboard'),
        items: [
          {
            title: b('Kundenportale', 'Customer portals'),
            text: b(
              'Mit Anmeldung, Benutzerverwaltung, Dateien und Benachrichtigungen per E-Mail.',
              'With sign-in, user management, files and email notifications.',
            ),
          },
          {
            title: b('Auftrags- und Freigabeabläufe', 'Order and approval workflows'),
            text: b(
              'Aufträge, Prüfungen und Freigaben laufen digital und bleiben nachvollziehbar.',
              'Orders, reviews and approvals run digitally and stay traceable.',
            ),
          },
          {
            title: b('Hosting in der EU', 'Hosting in the EU'),
            text: b(
              'Kundenportale laufen auf Servern in der EU. Updates und neue Versionen spielen wir ein.',
              'Customer portals run on servers in the EU. We install updates and new versions.',
            ),
          },
          {
            title: b('Überwachung und 24/7-Support', 'Monitoring and 24/7 support'),
            text: b(
              'Automatische Prüfungen melden Störungen. Müssen Ihre Systeme rund um die Uhr laufen, sind wir auch rund um die Uhr erreichbar.',
              'Automated checks report incidents. If your systems have to run around the clock, we are available around the clock too.',
            ),
          },
        ],
      },
      {
        title: b('Server, Virtualisierung und Büro', 'Servers, virtualization and office'),
        lead: b(
          'Vom Server im eigenen Haus bis zur Kasse im Laden: Wir planen, betreiben und helfen, wenn etwas ausfällt.',
          'From the server in your building to the till in your shop: we plan, operate and help when something fails.',
        ),
        image: '/images/expertise/proxmox.webp',
        alt: b('Serverschrank mit Virtualisierungsumgebung', 'Server rack running a virtualization cluster'),
        items: [
          {
            title: b('Virtualisierung mit Proxmox', 'Virtualization with Proxmox'),
            text: b(
              'Planung, Betrieb und Rettung von Proxmox-Umgebungen, auch als Umzug von VMware oder Hyper-V.',
              'Planning, operation and rescue of Proxmox environments, including migration from VMware or Hyper-V.',
            ),
          },
          {
            title: b('Notfall-Wiederherstellung', 'Disaster recovery'),
            text: b(
              'Fällt ein System aus, bringen wir es mit Ihnen wieder zum Laufen.',
              'If a system fails, we get it running again with you.',
            ),
          },
          {
            title: b('Buchhaltung mit DATEV', 'Accounting with DATEV'),
            text: b(
              'Digitale Buchhaltung und Rechnungen mit Export für Ihre Steuerberatung.',
              'Digital accounting and invoices with export for your tax advisor.',
            ),
          },
          {
            title: b('Kassensysteme', 'POS systems'),
            text: b(
              'Für Einzelhandel und Gastronomie, verbunden mit Ihrer Buchhaltung.',
              'For retail and hospitality, connected to your accounting.',
            ),
          },
        ],
      },
    ],
    steps: [
      {
        title: b('Gespräch', 'Conversation'),
        text: b(
          'Sie erzählen, was Website oder Portal leisten sollen. Wir schauen uns an, was schon da ist.',
          'You tell us what your website or portal should do. We look at what is already there.',
        ),
      },
      {
        title: b('Entwurf auf der Testseite', 'Draft on a test address'),
        text: b(
          'Sie sehen das Ergebnis auf einer Testadresse, bevor etwas online geht.',
          'You see the result on a test address before anything goes live.',
        ),
      },
      {
        title: b('Umstellung', 'Switch-over'),
        text: b(
          'Domain, Inhalte und Zugänge ziehen um. Sie geben frei.',
          'Domain, content and accounts move over. You give the go-ahead.',
        ),
      },
      {
        title: b('Betrieb', 'Operations'),
        text: b(
          'Wir halten alles aktuell, überwachen und sind erreichbar, wenn etwas ist.',
          'We keep everything up to date, monitor it and are there when something comes up.',
        ),
      },
    ],
    faq: [
      {
        q: b('Können wir unsere Domain behalten?', 'Can we keep our domain?'),
        a: b(
          'Ja. Wir verbinden Ihre vorhandene Domain mit der neuen Website, übernehmen die nötigen Einträge und begleiten die Umstellung.',
          'Yes. We connect your existing domain to the new website, carry over the records it needs and guide you through the switch.',
        ),
      },
      {
        q: b('Brauchen wir Programmierkenntnisse, um die Website zu pflegen?', 'Do we need coding skills to maintain the website?'),
        a: b(
          'Nein. Mit Astoria Studio beschreiben Sie Änderungen in eigenen Worten, zum Beispiel in Claude oder ChatGPT. Sie prüfen das Ergebnis auf einer Testseite und geben es frei.',
          'No. With Astoria Studio you describe changes in your own words, for example in Claude or ChatGPT. You check the result on a test page and approve it.',
        ),
      },
      {
        q: b('Wo liegen die Daten unseres Kundenportals?', 'Where is our customer portal’s data stored?'),
        a: b(
          'Kundenportale betreiben wir auf Servern in der EU.',
          'We run customer portals on servers in the EU.',
        ),
      },
      {
        q: b('Unsere Proxmox-Umgebung läuft nicht mehr rund. Helfen Sie auch dann?', 'Our Proxmox environment is no longer running smoothly. Can you help?'),
        a: b(
          'Ja. Wir übernehmen auch die Rettung bestehender Umgebungen, nicht nur neue Installationen. Rufen Sie uns am besten direkt an.',
          'Yes. We also rescue existing environments, not just set up new ones. It is best to call us directly.',
        ),
      },
    ],
    related: [
      { kind: 'ref', slug: 'studio' },
      { kind: 'exp', slug: 'proxmox' },
    ],
  },

  development: {
    chapters: [
      {
        title: b('Apps für jedes Gerät', 'Apps for every device'),
        lead: b(
          'Eine Anwendung auf iPhone, Android, Windows, macOS, Linux und im Browser, mit denselben Daten.',
          'One application on iPhone, Android, Windows, macOS, Linux and in the browser, with the same data.',
        ),
        image: `${K}/dev-geraete.webp`,
        alt: b('Dieselbe App auf Smartphone, Tablet und Laptop', 'The same app on phone, tablet and laptop'),
        items: [
          {
            title: b('Mobile Apps', 'Mobile apps'),
            text: b(
              'Für iPhone, iPad und Android, von der ersten Idee bis zur Veröffentlichung in den Stores.',
              'For iPhone, iPad and Android, from the first idea to release in the stores.',
            ),
          },
          {
            title: b('Desktop-Software', 'Desktop software'),
            text: b(
              'Programme für Windows, macOS und Linux, die Ihre Daten verschlüsselt auf dem Gerät halten.',
              'Programs for Windows, macOS and Linux that keep your data encrypted on the device.',
            ),
          },
          {
            title: b('Webanwendungen und Schnittstellen', 'Web applications and interfaces'),
            text: b(
              'Webanwendungen für Ihre Abläufe, verbunden mit vorhandenen Systemen wie Ihrem CRM.',
              'Web applications for your processes, connected to existing systems such as your CRM.',
            ),
          },
        ],
      },
      {
        title: b('Sensoren, Karten und 3D', 'Sensors, maps and 3D'),
        lead: b(
          'LiDAR, GPS und Sensoren liefern Ergebnisse, mit denen Sie arbeiten: Grundrisse, Strecken, Messwerte.',
          'LiDAR, GPS and sensors deliver results you can work with: floor plans, routes, readings.',
        ),
        image: '/images/expertise/iot.webp',
        alt: b('Vernetzte Sensoren und Geräte', 'Connected sensors and devices'),
        items: [
          {
            title: b('LiDAR und 3D-Scans', 'LiDAR and 3D scans'),
            text: b(
              'Räume mit dem iPhone erfassen und daraus Flächen und Grundrisse ableiten.',
              'Capture rooms with an iPhone and derive floor areas and floor plans.',
            ),
          },
          {
            title: b('GPS und Karten', 'GPS and maps'),
            text: b(
              'Strecken aufzeichnen, auf Karten zeigen und auswerten, auch wenn die App im Hintergrund läuft.',
              'Record routes, show them on maps and analyse them, even while the app runs in the background.',
            ),
          },
          {
            title: b('IoT und Sensorik', 'IoT and sensors'),
            text: b(
              'Geräte und Sensoren liefern ihre Daten direkt in Ihre Anwendung.',
              'Devices and sensors feed their data straight into your application.',
            ),
          },
        ],
      },
      {
        title: b('Zuverlässig im Alltag', 'Reliable in everyday use'),
        lead: b(
          'Eine App muss auch ohne Netz funktionieren und auf vielen Geräten. Wir begleiten sie bis in die Stores und darüber hinaus.',
          'An app has to work without a connection and on many devices. We see it through to the stores and beyond.',
        ),
        image: `${K}/dev-test.webp`,
        alt: b('Reihe von Smartphones beim Testen einer App', 'Row of phones testing an app'),
        items: [
          {
            title: b('Offline und Synchronisierung', 'Offline and sync'),
            text: b(
              'Die App arbeitet ohne Verbindung weiter und gleicht ihre Daten später ab.',
              'The app keeps working without a connection and syncs its data later.',
            ),
          },
          {
            title: b('Für viele Geräte', 'For many devices'),
            text: b(
              'Ob kleines Smartphone oder großes Tablet: Die App passt sich an und bleibt gut bedienbar.',
              'From a small phone to a large tablet: the app adapts and stays easy to use.',
            ),
          },
          {
            title: b('Veröffentlichung und Pflege', 'Release and maintenance'),
            text: b(
              'Wir kümmern uns um App Store und Google Play, von der Einreichung bis zu Updates.',
              'We take care of the App Store and Google Play, from submission to updates.',
            ),
          },
        ],
      },
    ],
    steps: [
      {
        title: b('Idee schärfen', 'Sharpening the idea'),
        text: b(
          'Wir klären, was die Software leisten muss und wer damit arbeitet.',
          'We clarify what the software has to do and who will use it.',
        ),
      },
      {
        title: b('Prototyp', 'Prototype'),
        text: b(
          'Früh etwas zum Anfassen: Sie testen die wichtigsten Abläufe, bevor alles gebaut ist.',
          'Something tangible early on: you try the key workflows before everything is built.',
        ),
      },
      {
        title: b('Entwicklung in Etappen', 'Development in stages'),
        text: b(
          'Regelmäßige Zwischenstände, die Sie auf Ihren eigenen Geräten ausprobieren.',
          'Regular builds that you try out on your own devices.',
        ),
      },
      {
        title: b('Veröffentlichung', 'Release'),
        text: b(
          'Wir bringen die App in die Stores und halten sie danach aktuell.',
          'We get the app into the stores and keep it up to date afterwards.',
        ),
      },
    ],
    faq: [
      {
        q: b('Für welche Plattformen entwickeln Sie?', 'Which platforms do you develop for?'),
        a: b(
          'Für iPhone und iPad, Android, Windows, macOS, Linux und den Browser. Oft entsteht eine Anwendung für mehrere Plattformen zugleich.',
          'For iPhone and iPad, Android, Windows, macOS, Linux and the browser. Often one application is built for several platforms at once.',
        ),
      },
      {
        q: b('Funktioniert die App auch ohne Internet?', 'Does the app work without internet?'),
        a: b(
          'Wenn Sie das brauchen, ja. Die App speichert ihre Daten auf dem Gerät und gleicht sie ab, sobald wieder eine Verbindung besteht.',
          'If you need it to, yes. The app stores its data on the device and syncs as soon as a connection is back.',
        ),
      },
      {
        q: b('Kümmern Sie sich auch um App Store und Google Play?', 'Do you also handle the App Store and Google Play?'),
        a: b(
          'Ja. Wir reichen die App ein, betreuen die Prüfung durch die Stores und spielen später Updates ein.',
          'Yes. We submit the app, handle the store review and ship updates later on.',
        ),
      },
      {
        q: b('Lässt sich die Software an unsere bestehenden Systeme anbinden?', 'Can the software connect to our existing systems?'),
        a: b(
          'Ja. Über Schnittstellen verbinden wir neue Anwendungen mit vorhandenen Systemen wie Ihrem CRM.',
          'Yes. We connect new applications to existing systems such as your CRM through interfaces.',
        ),
      },
    ],
    related: [
      { kind: 'ref', slug: 'lightframe' },
      { kind: 'ref', slug: 'dognav' },
      { kind: 'mercy', slug: 'mercy-ui' },
    ],
  },
};
