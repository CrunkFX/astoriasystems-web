// ============================================================
// Referenzen / Case Studies – zentrale Datenquelle (Template)
// ------------------------------------------------------------
// NEUE REFERENZ HINZUFÜGEN:
//   1. Bilder unter public/images/references/ ablegen
//      (App-Screenshots, Kundenfoto, Logo …).
//   2. Unten ein neues Objekt in `caseStudies` ergänzen –
//      Felder analog zum mkmScan-Beispiel ausfüllen.
//   testimonial, gallery und links sind optional.
// Alle Texte sind zweisprachig: { de, en }.
// ============================================================

export interface Bilingual {
  de: string;
  en: string;
}

export interface RefLink {
  label: string;
  href: string;
}

export interface RefImage {
  src: string; // Pfad unter /public, z. B. /images/references/...
  alt: string;
  fit?: 'cover' | 'contain'; // contain = App-Screenshots, cover = Fotos/Logos
}

export interface Testimonial {
  person: string;
  role: Bilingual;
  photo?: string;
  quote: Bilingual;
  interview?: { q: Bilingual; a: Bilingual }[];
}

export interface CaseStudy {
  slug: string;
  tag: Bilingual;
  title: Bilingual;
  lead: Bilingual;
  bullets: { de: string[]; en: string[] };
  links?: RefLink[];
  gallery?: RefImage[];
  // Kundenlogo mit Theme-Varianten (light = für hellen Hintergrund)
  clientLogo?: { light: string; dark: string; alt: string };
  testimonial?: Testimonial;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'mkmscan',
    tag: { de: 'Case Study · iOS · LiDAR', en: 'Case study · iOS · LiDAR' },
    title: {
      de: 'mkmScan – Wohnflächenberechnung per LiDAR',
      en: 'mkmScan – floor area calculation via LiDAR',
    },
    lead: {
      de: 'Für die mkm International GmbH haben wir mkmScan entwickelt – eine iOS-App, die mit dem Apple-LiDAR-Scanner direkt aus dem Raum heraus die Wohnfläche berechnet. Durch die Kombination aus 3D-Scan und Texturerfassung erreicht die App eine Genauigkeit und Auswertungstiefe, die es in dieser Form am Markt bislang nicht gab.',
      en: 'For mkm International GmbH we built mkmScan – an iOS app that uses the Apple LiDAR scanner to calculate floor area directly from the room. By combining 3D scanning with texture capture, the app achieves a level of accuracy and analysis that did not exist in this form on the market.',
    },
    bullets: {
      de: [
        'Direkte Wohnflächenberechnung per iPhone – ohne Maßband oder Zusatzhardware',
        'Apple-LiDAR kombiniert mit Texturerfassung für hohe Genauigkeit',
        'Auswertung und Aufmaß direkt in der App',
      ],
      en: [
        'Direct floor area calculation on iPhone – no tape measure or extra hardware',
        'Apple LiDAR combined with texture capture for high accuracy',
        'Analysis and measurement right inside the app',
      ],
    },
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/de/app/mkmscan/id6736586301' },
      { label: 'Immobilienmesse', href: 'https://immobilienmesse.de/produkte/mkmscan' },
      { label: 'mkmfloor.de', href: 'https://www.mkmfloor.de/' },
    ],
    clientLogo: {
      light: '/images/references/mkmfloor-dunkel.webp',
      dark: '/images/references/mkmfloor-hell.webp',
      alt: 'mkmFloor',
    },
    gallery: [
      { src: '/images/references/mkmscan-1.webp', alt: 'mkmScan App – Screenshot 1', fit: 'contain' },
      { src: '/images/references/mkmscan-2.webp', alt: 'mkmScan App – Screenshot 2', fit: 'contain' },
      { src: '/images/references/mkmscan-3.webp', alt: 'mkmScan App – Screenshot 3', fit: 'contain' },
      { src: '/images/references/mkmscan-4.webp', alt: 'mkmScan App – Screenshot 4', fit: 'contain' },
      { src: '/images/references/mkmscan-5.webp', alt: 'mkmScan App – Screenshot 5', fit: 'contain' },
      { src: '/images/references/mkmscan-6.webp', alt: 'mkmScan App – Screenshot 6', fit: 'contain' },
      { src: '/images/references/mkmscan-7.webp', alt: 'mkmScan App – Screenshot 7', fit: 'contain' },
      { src: '/images/references/mkmscan-8.webp', alt: 'mkmScan App – Screenshot 8', fit: 'contain' },
      { src: '/images/references/mkmscan-9.webp', alt: 'mkmScan App – Screenshot 9', fit: 'contain' },
    ],
    testimonial: {
      person: 'Markus G. Schlegel',
      role: { de: 'CSO, mkm International GmbH', en: 'CSO, mkm International GmbH' },
      photo: '/images/references/markus-schlegel.jpg',
      quote: {
        de: '„Das Team von Astoria Systems hat mit mkmScan etwas umgesetzt, das es so am Markt nicht gibt: eine direkte, verlässliche Wohnflächenberechnung allein per Smartphone. Die Verbindung aus Apple-LiDAR und Texturerfassung hebt Genauigkeit und Auswertung auf ein völlig neues Niveau – technologisch ein echter Sprung und in der Umsetzung herausragend."',
        en: '“With mkmScan, the team at Astoria Systems delivered something the market simply didn’t have: reliable floor area calculation from a smartphone alone. Combining Apple LiDAR with texture capture takes accuracy and analysis to a whole new level – a real technological leap, brilliantly executed.”',
      },
      interview: [
        {
          q: { de: 'Was macht mkmScan besonders?', en: 'What makes mkmScan special?' },
          a: {
            de: '„Wir vermessen Wohnflächen heute direkt mit dem iPhone – ohne Maßband, ohne Zusatzgeräte. Dass das in dieser Präzision funktioniert, war noch vor Kurzem undenkbar."',
            en: '“We now measure floor areas directly with an iPhone – no tape measure, no extra devices. That this works at such precision was unthinkable not long ago.”',
          },
        },
        {
          q: { de: 'Wie war die Zusammenarbeit mit Astoria Systems?', en: 'How was working with Astoria Systems?' },
          a: {
            de: '„Hervorragend. Das Team hat die LiDAR-Technologie nicht nur beherrscht, sondern mit der Texturauswertung clever weitergedacht – schnell, lösungsorientiert und auf einem technisch sehr hohen Niveau."',
            en: '“Excellent. The team not only mastered the LiDAR technology but cleverly extended it with texture analysis – fast, solution-oriented and at a very high technical level.”',
          },
        },
      ],
    },
  },
];

// Eigene Entwicklungen als Showcases. `status` ehrlich halten: erst „Verfügbar“, wenn Kunden es nutzen können.
// Bilder unter public/images/references/<projekt>-<n>.webp, nur echte Screenshots (Demodaten, keine Kundendaten).
export interface Project {
  slug: string;
  name: string;
  status: Bilingual;
  tag: Bilingual;
  lead: Bilingual;
  bullets: { de: string[]; en: string[] };
  links?: RefLink[];
  gallery?: RefImage[];
  // Statt Bildern ein echter Code-Ausschnitt (für Frameworks)
  code?: { file: string; lines: string[] };
}

const shots = (slug: string, n: number, label: string, fit: 'cover' | 'contain' = 'contain'): RefImage[] =>
  Array.from({ length: n }, (_, i) => ({ src: `/images/references/${slug}-${i + 1}.webp`, alt: `${label} – Screenshot ${i + 1}`, fit }));

export const projects: Project[] = [
  {
    slug: 'studio',
    name: 'Astoria Studio',
    status: { de: 'Verfügbar', en: 'Available' },
    tag: { de: 'Eigenes Produkt · Websites · KI', en: 'Own product · Websites · AI' },
    lead: {
      de: 'Websites, die Sie im Gespräch mit Ihrem eigenen KI-Assistenten pflegen. Sie sagen Claude, was Sie sich wünschen. Astoria Studio setzt es um, zeigt jede Änderung auf einer Testadresse und stellt sie erst nach Ihrer Freigabe online.',
      en: 'Websites you maintain by talking to your own AI assistant. You tell Claude what you want. Astoria Studio builds it, shows every change on a test address and only puts it online once you approve it.',
    },
    bullets: {
      de: [
        'Jede Änderung vorher ansehen, am Computer und auf dem Handy',
        'Bilder, Videos und Dokumente direkt über Claude hochladen',
        'Im Verlauf sehen, was wann geändert wurde und was schon online ist',
        'Eigene Adresse mit verschlüsselter Verbindung, Anmeldung mit zweitem Faktor',
      ],
      en: [
        'Preview every change on a computer and on a phone',
        'Upload images, videos and documents straight through Claude',
        'A history of what changed when and what is already online',
        'Your own address with an encrypted connection, sign-in with a second factor',
      ],
    },
    links: [{ label: 'studio.astoria.systems', href: 'https://studio.astoria.systems' }],
    gallery: shots('studio', 3, 'Astoria Studio', 'cover'),
  },
  {
    slug: 'lightframe',
    name: 'Lightframe',
    status: { de: 'Für Partner', en: 'For partners' },
    tag: { de: 'Framework · C++ · Swift · LiDAR · 3D', en: 'Framework · C++ · Swift · LiDAR · 3D' },
    lead: {
      de: 'Lightframe ist unser 3D-Scan-Framework für Apps auf iPhone und iPad mit LiDAR. Ziel: Räume, Wohnungen und Gebäude in wenigen Minuten vollständig erfassen und daraus ein vermessenes, texturiertes 3D-Modell machen, etwa für Aufmaß und Wohnflächenberechnung. Der Kern ist eine SLAM-Engine in C++, darüber liegt eine Erfassungspipeline in Swift und Metal. Lightframe ist der Scanner in mkmScan.',
      en: 'Lightframe is our 3D scanning framework for apps on iPhone and iPad with LiDAR. The goal: capture rooms, flats and buildings completely in a few minutes and turn them into a measured, textured 3D model, for example for surveys and floor area calculation. At its core is a SLAM engine in C++, with a capture pipeline in Swift and Metal on top. Lightframe is the scanner inside mkmScan.',
    },
    bullets: {
      de: [
        'SLAM-Engine in C++: verfolgt die Kameraposition, erkennt bereits gescannte Stellen wieder (Loop Closure) und optimiert den gesamten Posen-Graphen',
        'Driftkorrektur: Am Ende wird jede Kameraposition anhand des optimierten Graphen korrigiert, Wände schließen sauber',
        'LiDAR-Tiefendaten und ARKit-Mesh in Echtzeit, dargestellt mit Metal über dem Kamerabild',
        'Abdeckungsanzeige: Gescannte Flächen stanzen sich aus einem dunklen Schleier, Lücken sind sofort sichtbar',
        'Schlüsselbilder für die Textur: scharfe Fotos in 1440 px, automatisch nach Schärfe und Abdeckung ausgewählt',
        'Texturierung direkt auf dem Gerät: Die Fotos werden auf das Mesh projiziert, das fertige Modell lässt sich drehen und zoomen',
        'Rekonstruktion auf dem Server: Tiefenfusion zu einem Volumen, erneutes Feature-Matching für exakte Wände und daraus ein texturiertes Mesh',
        'Speicher wächst mit der Fläche statt mit der Zeit: Mesh-Teile werden komprimiert gestreamt, auch große Gebäude laufen stabil',
        'Standpunkt-Messung für Präzision: Das Gerät steht still, viele Tiefenbilder werden gefiltert und zu einer genauen Punktwolke gemittelt',
        'Ein Scan-Paket mit Tiefendaten, Posen, Kalibrierung, Fotos und Mesh, in einem einheitlichen, metrischen Koordinatensystem',
        'Absturzsicher: Die Aufnahme wird laufend in eine Datenbank geschrieben',
        'Vorkompiliert als XCFramework, eingebunden über React Native und Expo, Flutter geplant',
      ],
      en: [
        'SLAM engine in C++: tracks the camera pose, recognises places already scanned (loop closure) and optimises the whole pose graph',
        'Drift correction: at the end every camera pose is corrected from the optimised graph, so walls close cleanly',
        'LiDAR depth data and ARKit mesh in real time, rendered with Metal over the camera image',
        'Coverage view: scanned surfaces punch through a dark veil, gaps are visible at once',
        'Keyframes for texturing: sharp 1440 px photos, chosen automatically by sharpness and coverage',
        'Texturing right on the device: photos are projected onto the mesh, the finished model can be orbited and zoomed',
        'Reconstruction on the server: depth fusion into a volume, a second feature-matching pass for exact walls and a textured mesh from it',
        'Memory grows with area, not with time: mesh parts are streamed compressed, so even large buildings run stable',
        'Station measurement for precision: the device stands still, many depth frames are filtered and averaged into an accurate point cloud',
        'One scan bundle with depth data, poses, calibration, photos and mesh, in a single metric coordinate system',
        'Crash-safe: the capture is written to a database continuously',
        'Precompiled as an XCFramework, integrated via React Native and Expo, Flutter planned',
      ],
    },
    code: {
      file: 'ScanScreen.tsx',
      lines: [
        "import { CaptureScanner } from '@astoriasystems/lightframe';",
        '',
        'export function ScanScreen() {',
        '  return (',
        '    <CaptureScanner',
        '      style={{ flex: 1 }}',
        '      onFinished={({ bundlePath }) => upload(bundlePath)}',
        '    />',
        '  );',
        '}',
      ],
    },
  },
  {
    slug: 'dognav',
    name: 'DogNav',
    status: { de: 'Verfügbar', en: 'Available' },
    tag: { de: 'Eigenes Produkt · iOS · Android', en: 'Own product · iOS · Android' },
    lead: {
      de: 'Die App für Nachsuche, Mantrailing und Hundearbeit. DogNav zeichnet Hund und Mensch live per GPS auf, funktioniert auch ohne Netz im Gelände und wertet die Fährte danach genau aus.',
      en: 'The app for tracking, mantrailing and working dogs. DogNav records dog and handler live via GPS, works without a signal out in the field and analyses the trail in detail afterwards.',
    },
    bullets: {
      de: [
        'Live-Aufzeichnung von Hund und Mensch, robust und offline-fähig',
        'Auswertung mit Segmenten, Suchmustern und Abweichung zwischen Mensch und Hund',
        'Marker mit Fotos, Koordinaten und Details festhalten und teilen',
        'Wetterdaten direkt im Gelände, dazu Hunde, GPS-Tracker und Kalender an einem Ort',
      ],
      en: [
        'Live recording of dog and handler, robust and offline-capable',
        'Analysis with segments, search patterns and the deviation between handler and dog',
        'Save and share markers with photos, coordinates and details',
        'Weather data right in the field, plus dogs, GPS trackers and calendar in one place',
      ],
    },
    links: [{ label: 'dognav.pro', href: 'https://www.dognav.pro' }],
    gallery: shots('dognav', 5, 'DogNav'),
  },
  {
    slug: 'symtag',
    name: 'Symtag',
    status: { de: 'Bald verfügbar', en: 'Coming soon' },
    tag: { de: 'Eigenes Produkt · iOS · Android · Gesundheit', en: 'Own product · iOS · Android · Health' },
    lead: {
      de: 'Ein privates Symptom- und Ernährungstagebuch für den nächsten Arzttermin. Symtag hält fest, was im Alltag passiert, und macht daraus einen klaren Bericht für das Gespräch in der Praxis.',
      en: 'A private symptom and food diary for your next doctor’s appointment. Symtag records what happens day to day and turns it into a clear report for the conversation at the practice.',
    },
    bullets: {
      de: [
        'Symptome, Ernährung, Medikamente, Zyklus, Befinden und Vitalwerte in einem Tagebuch',
        'Verlauf auf einen Blick und Bericht als PDF für den Arzttermin',
        'Funktioniert ohne Internet und ohne Benutzerkonto',
        'Daten bleiben verschlüsselt auf dem eigenen Gerät',
      ],
      en: [
        'Symptoms, food, medication, cycle, wellbeing and vital signs in one diary',
        'History at a glance and a PDF report for the doctor’s appointment',
        'Works without internet and without an account',
        'Data stays encrypted on your own device',
      ],
    },
    links: [{ label: 'symtag.app', href: 'https://www.symtag.app' }],
    gallery: shots('symtag', 4, 'Symtag', 'cover'),
  },
  {
    slug: 'mail',
    name: 'Astoria Mail',
    status: { de: 'In Entwicklung', en: 'In development' },
    tag: { de: 'Eigenes Produkt · iOS · Android · Windows · macOS · Linux', en: 'Own product · iOS · Android · Windows · macOS · Linux' },
    lead: {
      de: 'Eine Mail-App für alle Geräte aus einem Guss. Mehrere Konten in einem Posteingang, auch offline nutzbar, mit verschlüsselter Datenbank auf dem Gerät.',
      en: 'One mail app for every device, built as one. Several accounts in one inbox, usable offline, with an encrypted database on the device.',
    },
    bullets: {
      de: [
        'Gemeinsamer Posteingang für alle Konten, Filter für ungelesen, markiert und Anhänge',
        'Auch offline nutzbar, Senden lässt sich rückgängig machen',
        'Bilder aus dem Internet sind blockiert, bis Sie sie erlauben',
        'Helles und dunkles Design auf Desktop, Tablet und Handy',
      ],
      en: [
        'One inbox for all accounts, filters for unread, flagged and attachments',
        'Works offline too, sending can be undone',
        'Images from the internet stay blocked until you allow them',
        'Light and dark design on desktop, tablet and phone',
      ],
    },
    gallery: [...shots('mail', 4, 'Astoria Mail').map((s, i) => (i === 0 ? { ...s, fit: 'cover' as const } : s))],
  },
  {
    slug: 'cloud',
    name: 'Astoria Cloud',
    status: { de: 'In Entwicklung', en: 'In development' },
    tag: { de: 'Eigenes Produkt · Web · Dateien', en: 'Own product · Web · Files' },
    lead: {
      de: 'Die Dateiablage zu Astoria Studio. Dateien werden schon im Browser verschlüsselt und in der EU gespeichert. Websites und Cloud teilen sich einen Speicher.',
      en: 'The file storage for Astoria Studio. Files are encrypted in the browser and stored in the EU. Websites and cloud share one storage plan.',
    },
    bullets: {
      de: [
        'Gemeinsame Ordner für das ganze Team und eigene Dateien',
        'Links zum Teilen mit Ablaufdatum, Passwort und Download-Grenze',
        'Vorschau für Bilder und PDFs, Liste oder Kacheln',
        'Papierkorb mit Rückgängig und Übersicht über den Speicher',
      ],
      en: [
        'Shared folders for the whole team and personal files',
        'Share links with an expiry date, password and download limit',
        'Preview for images and PDFs, list or tile view',
        'Trash with undo and an overview of your storage',
      ],
    },
    gallery: shots('cloud', 4, 'Astoria Cloud', 'cover'),
  },
];

// Allgemeine Leistungs-/Schwerpunkt-Karten (keine konkreten Projekte)
export const focusAreas: { tag: Bilingual; title: Bilingual; desc: Bilingual }[] = [
  {
    tag: { de: 'Kommunikation', en: 'Communication' },
    title: { de: 'E-Mail, Support und Statusseiten', en: 'Email, support and status pages' },
    desc: {
      de: 'E-Mail mit eigener Domain, Ticketsysteme, Feedback-Portale und Statusseiten, die Ihre Kunden auf dem Laufenden halten.',
      en: 'Email on your own domain, ticket systems, feedback portals and status pages that keep your customers informed.',
    },
  },
  {
    tag: { de: 'IT-Sicherheit', en: 'IT security' },
    title: { de: 'Sichere, DSGVO-konforme Infrastruktur', en: 'Secure, GDPR-compliant infrastructure' },
    desc: {
      de: 'Härtung, Verschlüsselung und laufendes Monitoring. Kundenportale betreiben wir auf Servern in der EU.',
      en: 'Hardening, encryption and continuous monitoring. We run customer portals on servers in the EU.',
    },
  },
  {
    tag: { de: 'Websites & Portale', en: 'Websites & portals' },
    title: { de: 'Websites, Kundenportale & Betrieb', en: 'Websites, customer portals & operations' },
    desc: {
      de: 'Websites mit Astoria Studio, Portale für Aufträge und Kundenbereiche und die Server dahinter.',
      en: 'Websites with Astoria Studio, portals for orders and customer areas, and the servers behind them.',
    },
  },
  {
    tag: { de: 'Software', en: 'Software' },
    title: { de: 'Individuelle Software, Web- & Mobile-Apps', en: 'Custom software, web & mobile apps' },
    desc: {
      de: 'Anwendungen für iOS, Android, Desktop und Web, zugeschnitten auf Ihre Abläufe und verbunden mit vorhandenen Systemen.',
      en: 'Applications for iOS, Android, desktop and web, tailored to your processes and connected to existing systems.',
    },
  },
];
