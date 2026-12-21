// ============================================================
// Detailseiten der eigenen Projekte (/referenzen/<slug>, /en/references/<slug>)
// ------------------------------------------------------------
// Ziel: zeigen, was wir können und was Nutzer davon haben, nicht wie es intern gebaut ist.
// Keine Build-Details, Bibliotheken, Parameter oder Interna. Nur Belegtes.
// Keine Anbieternamen (Hosting, Mail-Versand, Backend) und keine Lizenz- oder Partnerthemen.
// Astoria Cloud und Astoria Mail nie als „Ende-zu-Ende“ verschlüsselt beschreiben.
// ============================================================
import type { Bilingual } from './references';

export interface DetailSection {
  heading: Bilingual;
  text: Bilingual;
  points?: { de: string[]; en: string[] };
}

export interface ProjectDetails {
  specs: { label: Bilingual; value: Bilingual }[];
  // Ablauf in Schritten (optional)
  pipeline?: { title: Bilingual; text: Bilingual }[];
  sections: DetailSection[];
}

const b = (de: string, en: string): Bilingual => ({ de, en });

export const projectDetails: Record<string, ProjectDetails> = {
  // ---------------------------------------------------------------- Lightframe
  lightframe: {
    specs: [
      { label: b('Ergebnis', 'Result'), value: b('Vermessenes, texturiertes 3D-Modell von Räumen und Gebäuden', 'Measured, textured 3D model of rooms and buildings') },
      { label: b('Geräte', 'Devices'), value: b('iPhone und iPad mit LiDAR', 'iPhone and iPad with LiDAR') },
      { label: b('Umfang', 'Scope'), value: b('Vom einzelnen Raum bis zur ganzen Wohnung', 'From a single room to a whole flat') },
      { label: b('Einsatz', 'Use'), value: b('Aufmaß, Wohnflächenberechnung, Dokumentation', 'Surveys, floor area calculation, documentation') },
      { label: b('Im Einsatz', 'In use'), value: b('Als Scanner in der App mkmScan', 'As the scanner in the mkmScan app') },
      { label: b('Für Apps', 'For apps'), value: b('Einbau in eigene iOS-Apps, auch mit React Native und Expo', 'Built into your own iOS apps, including React Native and Expo') },
    ],
    pipeline: [
      { title: b('Scannen', 'Scan'), text: b('Mit dem iPhone durch die Räume gehen. Was erfasst ist, wird auf dem Bildschirm sichtbar.', 'Walk through the rooms with the iPhone. Whatever is captured shows up on the screen.') },
      { title: b('Lücken schließen', 'Close gaps'), text: b('Fehlende Stellen sind sofort zu sehen und lassen sich noch vor Ort nachholen.', 'Missing spots are visible right away and can be filled in on site.') },
      { title: b('Prüfen', 'Check'), text: b('Direkt nach dem Scan liegt ein texturiertes 3D-Modell auf dem Gerät, zum Drehen und Zoomen.', 'Right after the scan a textured 3D model is on the device, ready to rotate and zoom.') },
      { title: b('Übertragen', 'Upload'), text: b('Der Scan wird als ein Paket hochgeladen, auch bei großen Wohnungen.', 'The scan is uploaded as one package, even for large flats.') },
      { title: b('Modell erhalten', 'Get the model'), text: b('Daraus entsteht ein genaues, vermessenes Modell mit Fototextur.', 'It becomes an accurate, measured model with photo texture.') },
    ],
    sections: [
      {
        heading: b('Ganze Wohnungen in einem Durchgang', 'Whole flats in one go'),
        text: b(
          'Lightframe erfasst nicht nur einzelne Räume, sondern ganze Wohnungen und Etagen am Stück. Kommt man nach einem Rundgang an einer bekannten Stelle wieder an, erkennt Lightframe das und richtet den gesamten Scan neu aus. Wände treffen sich sauber, statt versetzt aufeinanderzustoßen.',
          'Lightframe does not just capture single rooms, it captures whole flats and floors in one go. When you return to a known spot after walking around, Lightframe recognises it and realigns the entire scan. Walls meet cleanly instead of ending up offset.',
        ),
      },
      {
        heading: b('Sofort sehen, was fehlt', 'See at once what is missing'),
        text: b(
          'Während des Scans liegt ein dunkler Schleier über allem, was noch nicht erfasst ist. Gescannte Flächen werden frei. So sieht man auf einen Blick, wo noch etwas fehlt, und muss nicht später wiederkommen. Verliert das iPhone kurz die Orientierung, pausiert die Aufnahme und sagt, warum.',
          'During the scan a dark veil covers everything not yet captured. Scanned surfaces clear up. You can see at a glance where something is missing and do not have to come back later. If the iPhone briefly loses its orientation, recording pauses and says why.',
        ),
      },
      {
        heading: b('Scharfe Texturen, auch an der Decke', 'Sharp textures, even on the ceiling'),
        text: b(
          'Das Modell bekommt echte Fotos als Oberfläche. Lightframe wählt dafür automatisch scharfe Bilder aus und achtet darauf, dass jede Blickrichtung abgedeckt ist. So sind auch Decken, Ecken und Türlaibungen texturiert, an denen man beim Scannen nur kurz vorbeischwenkt. Schrift auf Schildern und Bildschirmen bleibt lesbar.',
          'The model gets real photos as its surface. Lightframe automatically picks sharp images and makes sure every viewing direction is covered. Ceilings, corners and door reveals you only pan past briefly get textured too. Text on signs and screens stays readable.',
        ),
      },
      {
        heading: b('Vorschau noch vor Ort', 'Preview while still on site'),
        text: b(
          'Direkt nach dem Scan zeigt Lightframe das fertige Modell auf dem iPhone, als Puppenhaus von oben. Man kann es drehen und heranzoomen und so prüfen, ob alles drauf ist, bevor man das Objekt verlässt. Gespeicherte Scans lassen sich später wieder öffnen.',
          'Right after the scan Lightframe shows the finished model on the iPhone, as a dollhouse from above. You can rotate it and zoom in to check that everything is there before leaving the property. Saved scans can be reopened later.',
        ),
      },
      {
        heading: b('Genau vermessen', 'Accurately measured'),
        text: b(
          'Auf dem Server entsteht aus dem Scan das endgültige Modell. Dabei werden viele Messungen übereinandergelegt, Rauschen verschwindet und Wände werden gerade. Alles liegt in echten Metern vor und ist damit die Grundlage für Aufmaß und Wohnflächenberechnung.',
          'On the server the scan becomes the final model. Many measurements are combined, noise disappears and walls become straight. Everything is in real metres, which makes it the basis for surveys and floor area calculation.',
        ),
      },
      {
        heading: b('Stabil auch bei großen Flächen', 'Stable on large areas too'),
        text: b(
          'Der Speicherbedarf wächst mit der gescannten Fläche, nicht mit der Dauer. Lange Scans laufen deshalb ruhig durch. Stürzt die App doch einmal ab, ist der bisherige Scan nicht verloren.',
          'Memory use grows with the scanned area, not with the duration. Long scans therefore run smoothly. Should the app ever crash, the scan so far is not lost.',
        ),
      },
      {
        heading: b('In Ihre eigene App eingebaut', 'Built into your own app'),
        text: b(
          'Lightframe ist ein Framework. Wir bauen den Scanner in Apps ein, die einen Raumscan brauchen, so wie in mkmScan. Für React-Native- und Expo-Apps ist er eine fertige Komponente, die mit wenigen Zeilen eingebunden ist.',
          'Lightframe is a framework. We build the scanner into apps that need a room scan, just like in mkmScan. For React Native and Expo apps it is a ready-made component that takes a few lines to add.',
        ),
      },
    ],
  },

  // ---------------------------------------------------------------- Astoria Studio
  studio: {
    specs: [
      { label: b('Für', 'For'), value: b('Unternehmen, die ihre Website selbst pflegen wollen', 'Businesses that want to maintain their own website') },
      { label: b('Pflege', 'Maintenance'), value: b('Im Gespräch mit dem eigenen KI-Assistenten', 'By talking to your own AI assistant') },
      { label: b('Sicherheit', 'Safety'), value: b('Online geht nur, was ein Mensch freigibt', 'Only what a person approves goes online') },
      { label: b('Designs', 'Designs'), value: b('50 Vorlagen oder eine leere Fläche', '50 templates or a blank page') },
      { label: b('Domain', 'Domain'), value: b('Eigene Adresse mit HTTPS, Schritt für Schritt eingerichtet', 'Your own address with HTTPS, set up step by step') },
      { label: b('Unterwegs', 'On the go'), value: b('Kundenbereich auch als App für iPhone und Android', 'Customer area also as an app for iPhone and Android') },
    ],
    sections: [
      {
        heading: b('Websites im Gespräch pflegen', 'Maintain websites in conversation'),
        text: b(
          'Sie beschreiben Ihrem KI-Assistenten, zum Beispiel Claude oder ChatGPT, was sich ändern soll. Astoria Studio setzt es um und zeigt das Ergebnis auf einer Testadresse, am Computer und auf dem Handy. Bilder, Videos und Dokumente laden Sie direkt im Gespräch hoch.',
          'You tell your AI assistant, for example Claude or ChatGPT, what should change. Astoria Studio builds it and shows the result on a test address, on a computer and on a phone. Images, videos and documents are uploaded right in the conversation.',
        ),
      },
      {
        heading: b('Sie behalten die Kontrolle', 'You stay in control'),
        text: b(
          'Die KI darf vorbereiten, aber nicht veröffentlichen. Online geht eine Änderung erst, wenn Sie sie freigeben. Im Verlauf sehen Sie, was wann geändert wurde und was schon online ist.',
          'The AI may prepare, but not publish. A change only goes online once you approve it. The history shows what changed when and what is already online.',
        ),
      },
      {
        heading: b('Domain in wenigen Schritten', 'Domain in a few steps'),
        text: b(
          'Die Einrichtung führt Schritt für Schritt bis zur fertigen Website mit verschlüsselter Verbindung. Vorhandene Einstellungen der Domain werden übernommen, damit E-Mail und andere Dienste ohne Unterbrechung weiterlaufen.',
          'Setup guides you step by step to a finished website with an encrypted connection. Existing domain settings are carried over, so email and other services keep running without interruption.',
        ),
      },
      {
        heading: b('Gemeinsam an einer Website', 'Working on one website together'),
        text: b(
          'Mehrere Personen können gleichzeitig an derselben Website arbeiten, jede mit ihrem eigenen Assistenten. Niemand überschreibt versehentlich die Änderungen der anderen.',
          'Several people can work on the same website at the same time, each with their own assistant. Nobody accidentally overwrites someone else’s changes.',
        ),
      },
      {
        heading: b('Sicher von Anfang an', 'Secure from the start'),
        text: b(
          'Jedes Konto meldet sich mit einem zweiten Faktor an. Sicherheitsupdates spielen wir zentral ein. Websites werden abgeschottet gebaut und geprüft, bevor sie online gehen.',
          'Every account signs in with a second factor. We roll out security updates centrally. Websites are built in isolation and checked before they go online.',
        ),
      },
      {
        heading: b('Designs und Umzug', 'Designs and moving in'),
        text: b(
          'Zum Start gibt es 50 Designs oder eine leere Fläche. Ein Wechsel des Designs behält alle Inhalte. Eine bestehende Website lässt sich übernehmen und danach genauso pflegen.',
          'To start there are 50 designs or a blank page. Switching designs keeps all content. An existing website can be moved in and then maintained the same way.',
        ),
      },
    ],
  },

  // ---------------------------------------------------------------- DogNav
  dognav: {
    specs: [
      { label: b('Für', 'For'), value: b('Nachsuche, Mantrailing und Hundearbeit', 'Blood tracking, mantrailing and working dogs') },
      { label: b('Plattformen', 'Platforms'), value: b('iPhone und Android', 'iPhone and Android') },
      { label: b('Im Gelände', 'In the field'), value: b('Aufzeichnen und Auswerten auch ohne Netz', 'Record and analyse without a signal') },
      { label: b('Karten', 'Maps'), value: b('Outdoor, Topo, Satellit und Hybrid', 'Outdoor, topo, satellite and hybrid') },
      { label: b('Tracker', 'Trackers'), value: b('GPS-Halsbänder live auf der Karte', 'GPS collars live on the map') },
      { label: b('Austausch', 'Sharing'), value: b('Import und Export von Fährten, Teilen mit Freunden und Gruppen', 'Import and export of tracks, sharing with friends and groups') },
    ],
    sections: [
      {
        heading: b('Live-Aufzeichnung im Gelände', 'Live recording in the field'),
        text: b(
          'DogNav zeichnet Hund und Hundeführer gleichzeitig auf, auch wenn das Handy in der Tasche ist. Weicht der Hund vom Weg ab oder nähert man sich einer markierten Stelle, meldet sich die App per Ton und Vibration.',
          'DogNav records dog and handler at the same time, even with the phone in your pocket. If the dog strays from the path or you approach a marked spot, the app alerts with sound and vibration.',
        ),
      },
      {
        heading: b('Auswertung in der Sprache der Disziplin', 'Analysis in the language of the discipline'),
        text: b(
          'Die Auswertung spricht die Sprache der jeweiligen Arbeit. Bei der Nachsuche geht es um Anschuss, Abgang, Haken, Wundbett, Wiederansatz und Verleitung, beim Mantrailing um die Spur. Jede Arbeit lässt sich bewerten, zuschneiden und mit dem Weg des Hundes vergleichen.',
          'The analysis speaks the language of each discipline. Blood tracking uses its own hunting terms, mantrailing talks about the trail. Every session can be rated, trimmed and compared with the dog’s path.',
        ),
      },
      {
        heading: b('Funktioniert auch ohne Netz', 'Works without a signal'),
        text: b(
          'Im Wald gibt es oft kein Netz. DogNav speichert deshalb alles zuerst auf dem Handy. Sobald wieder eine Verbindung besteht, wird übertragen, und Karten bleiben auch offline sichtbar.',
          'There is often no signal in the woods. DogNav therefore saves everything on the phone first. As soon as there is a connection again it is sent, and maps stay visible offline.',
        ),
      },
      {
        heading: b('Marker, Wetter und Kalender', 'Markers, weather and calendar'),
        text: b(
          'Marker halten Fundstellen mit Foto und Notiz fest. Das Wetter gibt es aktuell und für den Zeitpunkt der Arbeit, mit Windrichtung. Ein Kalender mit Erinnerungen plant Training und Einsätze.',
          'Markers record spots with a photo and a note. Weather is available live and for the time of the session, with wind direction. A calendar with reminders plans training and call-outs.',
        ),
      },
      {
        heading: b('GPS-Tracker und Community', 'GPS trackers and community'),
        text: b(
          'GPS-Halsbänder lassen sich einbinden, die Hunde erscheinen dann live auf der Karte. Freunde verbinden sich per Code oder QR-Code, Arbeiten lassen sich in Gruppen teilen. Fremde Einträge kann niemand weiterteilen.',
          'GPS collars can be connected, and the dogs then show up live on the map. Friends connect with a code or a QR code, sessions can be shared in groups. Nobody can reshare other people’s entries.',
        ),
      },
    ],
  },

  // ---------------------------------------------------------------- Symtag
  symtag: {
    specs: [
      { label: b('Für', 'For'), value: b('Alle, die Beschwerden für den Arzttermin festhalten wollen', 'Anyone who wants to record symptoms for a doctor’s appointment') },
      { label: b('Plattformen', 'Platforms'), value: b('iPhone und Android, bald verfügbar', 'iPhone and Android, coming soon') },
      { label: b('Konto', 'Account'), value: b('Keins nötig', 'None needed') },
      { label: b('Daten', 'Data'), value: b('Bleiben verschlüsselt auf dem eigenen Gerät', 'Stay encrypted on your own device') },
      { label: b('Ergebnis', 'Result'), value: b('Bericht als PDF für das Gespräch in der Praxis', 'PDF report for the conversation at the practice') },
    ],
    sections: [
      {
        heading: b('Sechs Bereiche in einem Tagebuch', 'Six areas in one diary'),
        text: b('Symtag hält fest, was im Alltag passiert, damit beim Arzttermin nichts verloren geht.', 'Symtag records what happens day to day, so nothing gets lost at the doctor’s appointment.'),
        points: {
          de: [
            'Symptome mit Stärke, Dauer und Körperregion',
            'Ernährung',
            'Medikamente: Plan und tatsächliche Einnahme',
            'Zyklus und Verdauung',
            'Befinden und Alltag: Schlaf, Stress, Energie, Bewegung',
            'Vitalwerte und Notizen',
          ],
          en: [
            'Symptoms with intensity, duration and body region',
            'Food',
            'Medication: plan and actual intake',
            'Cycle and digestion',
            'Wellbeing and daily life: sleep, stress, energy, exercise',
            'Vital signs and notes',
          ],
        },
      },
      {
        heading: b('Verlauf und Bericht', 'History and report'),
        text: b(
          'Der Kalender zeigt den Verlauf nach Tag, Woche und Monat. Für den Termin wählt man einen Zeitraum, sammelt die Fragen an die Ärztin oder den Arzt und prüft den Bericht, bevor man ihn teilt.',
          'The calendar shows the history by day, week and month. For the appointment you choose a period, collect your questions for the doctor and review the report before sharing it.',
        ),
      },
      {
        heading: b('Privat von Anfang an', 'Private from the start'),
        text: b(
          'Es gibt kein Benutzerkonto, und die Einträge liegen auf keinem Server. Symtag funktioniert ohne Internet. Die Daten verlassen das Gerät nur, wenn man einen Bericht bewusst teilt.',
          'There is no account and the entries are not stored on any server. Symtag works without internet. Data only leaves the device when you deliberately share a report.',
        ),
      },
      {
        heading: b('Ehrlich in der Auswertung', 'Honest analysis'),
        text: b(
          'Symtag stellt keine Diagnosen. Tage ohne Eintrag gelten als Lücke und nicht als beschwerdefrei, damit der Bericht nichts schöner zeigt, als es war.',
          'Symtag does not make diagnoses. Days without an entry count as a gap, not as symptom-free, so the report never looks better than things were.',
        ),
      },
    ],
  },

  // ---------------------------------------------------------------- Astoria Mail
  mail: {
    specs: [
      { label: b('Plattformen', 'Platforms'), value: b('Windows, macOS, Linux, iPhone und Android', 'Windows, macOS, Linux, iPhone and Android') },
      { label: b('Konten', 'Accounts'), value: b('Mehrere Konten in einem Posteingang', 'Several accounts in one inbox') },
      { label: b('Offline', 'Offline'), value: b('Lesen, suchen und schreiben auch ohne Netz', 'Read, search and write without a connection') },
      { label: b('Schutz', 'Protection'), value: b('Verschlüsselt auf dem Gerät und auf dem Server', 'Encrypted on the device and on the server') },
      { label: b('Stand', 'Status'), value: b('In Entwicklung', 'In development') },
    ],
    sections: [
      {
        heading: b('Eine App für alle Geräte', 'One app for every device'),
        text: b(
          'Astoria Mail läuft auf Windows, macOS und Linux genauso wie auf iPhone und Android. Bedienung und Funktionen sind überall gleich, im hellen und dunklen Design.',
          'Astoria Mail runs on Windows, macOS and Linux just as it does on iPhone and Android. Handling and features are the same everywhere, in light and dark design.',
        ),
      },
      {
        heading: b('Arbeiten auch ohne Netz', 'Work without a connection'),
        text: b(
          'Mails lesen, suchen und schreiben geht auch im Zug oder Flugzeug. Was man sendet, geht raus, sobald wieder eine Verbindung besteht. Danach ist alles schnell wieder auf dem neuesten Stand.',
          'Reading, searching and writing mail works on a train or plane too. What you send goes out as soon as there is a connection again. After that everything is quickly up to date.',
        ),
      },
      {
        heading: b('Geschützt auf Gerät und Server', 'Protected on device and server'),
        text: b(
          'Auf dem Gerät liegen die Mails verschlüsselt, auf dem Server ebenfalls, getrennt je Unternehmen und einschließlich Betreff und Absender. Ein verlorener Laptop gibt keine Mails preis.',
          'On the device mail is stored encrypted, and on the server too, separately for each company and including subject and sender. A lost laptop gives away no mail.',
        ),
      },
      {
        heading: b('Sicher lesen', 'Safe reading'),
        text: b(
          'Bilder aus dem Internet bleiben blockiert, bis Sie sie erlauben, damit niemand mitbekommt, wann Sie eine Mail öffnen. Zeigt ein Link woandershin, als sein Text behauptet, warnt die App.',
          'Images from the internet stay blocked until you allow them, so nobody can tell when you open a mail. If a link points somewhere other than its text claims, the app warns you.',
        ),
      },
      {
        heading: b('Werkzeuge für den Alltag', 'Everyday tools'),
        text: b('Was man im Büro täglich braucht, ohne Zusatzprogramme.', 'What you need in the office every day, without add-ons.'),
        points: {
          de: [
            'Gemeinsamer Posteingang für alle Konten und schnelle Volltextsuche',
            'Schlagwörter, Zurückstellen mit Erinnerung, Absender blockieren',
            'Regeln, Abwesenheitsnotiz und Spamfilter, auf allen Geräten gleich',
            'Sehen, ob eine Mail beim Empfänger angekommen ist',
            'Senden rückgängig machen, Tastenkürzel, Drucken',
          ],
          en: [
            'One inbox for all accounts and fast full-text search',
            'Tags, snooze with a reminder, block senders',
            'Rules, out-of-office reply and spam filter, the same on every device',
            'See whether a mail reached the recipient',
            'Undo send, keyboard shortcuts, printing',
          ],
        },
      },
    ],
  },

  // ---------------------------------------------------------------- Astoria Cloud
  cloud: {
    specs: [
      { label: b('Für', 'For'), value: b('Teams, die Dateien sicher ablegen und teilen wollen', 'Teams that want to store and share files securely') },
      { label: b('Zugang', 'Access'), value: b('Im Browser, ohne Installation', 'In the browser, nothing to install') },
      { label: b('Schutz', 'Protection'), value: b('Verschlüsselt, bevor die Datei den Computer verlässt', 'Encrypted before the file leaves your computer') },
      { label: b('Speicherort', 'Location'), value: b('EU', 'EU') },
      { label: b('Teilen', 'Sharing'), value: b('Links mit Ablaufdatum, Passwort und Download-Grenze', 'Links with expiry date, password and download limit') },
    ],
    sections: [
      {
        heading: b('Verschlüsselt, bevor etwas hochgeladen wird', 'Encrypted before anything is uploaded'),
        text: b(
          'Dateien werden schon im Browser verschlüsselt, bevor sie Ihren Computer verlassen. Auch die Dateinamen sind geschützt. Im Speicher liegen nur unlesbare Daten.',
          'Files are encrypted in the browser before they leave your computer. File names are protected too. Storage only holds unreadable data.',
        ),
      },
      {
        heading: b('Teilen mit Kontrolle', 'Sharing with control'),
        text: b(
          'Links zum Teilen bekommen auf Wunsch ein Ablaufdatum, eine Grenze für Downloads und ein Passwort. So bekommen Kunden und Partner genau das, was sie brauchen, und nur so lange wie nötig.',
          'Share links can get an expiry date, a download limit and a password. Customers and partners get exactly what they need, and only for as long as necessary.',
        ),
      },
      {
        heading: b('Auch große Dateien', 'Large files too'),
        text: b(
          'Große Dateien werden in Teilen hochgeladen. Getestet ist das mit 3 GB direkt im Browser.',
          'Large files are uploaded in parts. This has been tested with 3 GB right in the browser.',
        ),
      },
      {
        heading: b('Für das ganze Team', 'For the whole team'),
        text: b(
          'Gemeinsame Ordner für das Team und eigene Dateien, Vorschau für Bilder und PDFs, Liste oder Kacheln und ein Papierkorb mit Rückgängig. Websites und Cloud teilen sich einen Speicher.',
          'Shared folders for the team and personal files, previews for images and PDFs, list or tile view and a trash with undo. Websites and cloud share one storage plan.',
        ),
      },
    ],
  },
};
