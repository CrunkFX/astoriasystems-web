// ============================================================
// Detailseiten der eigenen Projekte (/referenzen/<slug>, /en/references/<slug>)
// ------------------------------------------------------------
// Nur Belegtes: Quelle sind die Repos und Produktseiten der Projekte.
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
  // Ablauf in Schritten (optional, z. B. Scan-Pipeline)
  pipeline?: { title: Bilingual; text: Bilingual }[];
  sections: DetailSection[];
}

const b = (de: string, en: string): Bilingual => ({ de, en });

export const projectDetails: Record<string, ProjectDetails> = {
  // ---------------------------------------------------------------- Lightframe
  lightframe: {
    specs: [
      { label: b('Plattform', 'Platform'), value: b('iOS 17 oder neuer, iPhone und iPad mit LiDAR', 'iOS 17 or later, iPhone and iPad with LiDAR') },
      { label: b('Sprachen', 'Languages'), value: b('C++, Swift, Metal, TypeScript', 'C++, Swift, Metal, TypeScript') },
      { label: b('Auslieferung', 'Delivery'), value: b('Zwei vorkompilierte XCFrameworks, npm-Paket für React Native und Expo', 'Two precompiled XCFrameworks, npm package for React Native and Expo') },
      { label: b('Tiefendaten', 'Depth data'), value: b('256 × 192 Punkte je Bild, mit Konfidenzwert je Punkt', '256 × 192 points per frame, with a confidence value per point') },
      { label: b('Texturfotos', 'Texture photos'), value: b('1440 px, ausgewählt nach Schärfe und Blickrichtung', '1440 px, chosen by sharpness and viewing direction') },
      { label: b('Arbeitsspeicher', 'Memory'), value: b('Wächst mit der Fläche, nicht mit der Zeit: rund 1,2 GB bei 80 m²', 'Grows with area, not with time: about 1.2 GB at 80 m²') },
    ],
    pipeline: [
      { title: b('Erfassen', 'Capture'), text: b('LiDAR-Tiefe, Kamerabild und Mesh aus einer einzigen ARKit-Sitzung.', 'LiDAR depth, camera image and mesh from one single ARKit session.') },
      { title: b('Verfolgen', 'Track'), text: b('Die SLAM-Engine legt etwa alle 50 cm einen Knoten an und erkennt bekannte Stellen wieder.', 'The SLAM engine adds a node about every 50 cm and recognises places it has seen before.') },
      { title: b('Korrigieren', 'Correct'), text: b('Der optimierte Posen-Graph korrigiert jede Kameraposition, die Drift verschwindet.', 'The optimised pose graph corrects every camera pose and removes the drift.') },
      { title: b('Texturieren', 'Texture'), text: b('Scharfe Schlüsselbilder werden auf das Mesh projiziert, die Vorschau entsteht auf dem Gerät.', 'Sharp keyframes are projected onto the mesh, the preview is built on the device.') },
      { title: b('Rekonstruieren', 'Reconstruct'), text: b('Der Server fusioniert die Tiefenbilder zu einem Volumen und baut das vermessene, texturierte Modell.', 'The server fuses the depth frames into a volume and builds the measured, textured model.') },
    ],
    sections: [
      {
        heading: b('Zwei Schichten, eine Schnittstelle', 'Two layers, one interface'),
        text: b(
          'Lightframe besteht aus zwei Teilen, die getrennt gebaut werden. Unten liegt die Engine in C++: SLAM, Graphoptimierung und die Datenbank, vorkompiliert als LightframeEngine.xcframework. Darüber liegt das Swift-Framework mit der Erfassung, der Metal-Ansicht, dem Scan-Paket und der Vorschau. Apps binden beide als fertige Binärdateien ein und kompilieren die Engine nie selbst.',
          'Lightframe consists of two parts that are built separately. At the bottom is the engine in C++: SLAM, graph optimisation and the database, precompiled as LightframeEngine.xcframework. On top sits the Swift framework with capture, the Metal view, the scan bundle and the preview. Apps link both as ready-made binaries and never compile the engine themselves.',
        ),
        points: {
          de: [
            'Engine in C++: wird selten gebaut, dauert Stunden und bündelt alle schweren Abhängigkeiten',
            'Swift-Framework: rund 20 Quelldateien, wird mit jeder Version in Minuten gebaut',
            'Brücke für React Native mit TypeScript-API und Expo-Config-Plugin, Flutter ist geplant',
            'Gebaut auf unserem eigenen Mac-Runner, ohne fremde CI-Dienste',
          ],
          en: [
            'Engine in C++: built rarely, takes hours and bundles all heavy dependencies',
            'Swift framework: about 20 source files, built in minutes with every release',
            'React Native bridge with a TypeScript API and an Expo config plugin, Flutter is planned',
            'Built on our own Mac runner, without third-party CI services',
          ],
        },
      },
      {
        heading: b('Live-Ansicht in Metal', 'Live view in Metal'),
        text: b(
          'Ein einziger Metal-Renderer zeichnet Kamerabild, erfasstes Mesh und Abdeckungsschleier in einem Durchgang und nutzt dafür die Projektionsmatrix von ARKit. So bleiben Bild und Mesh pixelgenau deckungsgleich, auch wenn ARKit seine Positionen nachträglich korrigiert. Noch nicht Erfasstes liegt unter einem dunklen Schleier, gescannte Flächen stanzen sich frei. Lücken sieht man sofort.',
          'A single Metal renderer draws the camera image, the captured mesh and the coverage veil in one pass, using ARKit’s own projection matrix. Image and mesh stay registered to the pixel, even when ARKit corrects its poses afterwards. Anything not yet captured sits under a dark veil, scanned surfaces punch through it. Gaps show up immediately.',
        ),
        points: {
          de: [
            'Aufnahmesperre: Verliert ARKit das Tracking, wird keine Geometrie aufgezeichnet und die App zeigt den Grund an',
            'Genau ein Besitzer der ARKit-Sitzung, die Ansicht liest nur mit. Das verhindert Abstürze beim Start unter iOS 27',
            'Bildschirm bleibt während des Scans an',
          ],
          en: [
            'Capture gate: if ARKit loses tracking, no geometry is recorded and the app shows the reason',
            'Exactly one owner of the ARKit session, the view only reads along. This prevents crashes at start-up on iOS 27',
            'The screen stays on during the scan',
          ],
        },
      },
      {
        heading: b('SLAM, Loop Closure und Driftkorrektur', 'SLAM, loop closure and drift correction'),
        text: b(
          'Die Engine läuft unsichtbar im Hintergrund. Sie legt zwei Knoten pro Sekunde an, bei Schrittgeschwindigkeit etwa alle 50 cm, und speichert zu jedem Knoten Tiefenbild, Pose und Bildmerkmale. Erkennt sie einen bereits gescannten Ort wieder, schließt sie die Schleife und optimiert den gesamten Graphen. Am Ende wird für jeden Zeitpunkt eine Korrektur aus dem globalen Graphen berechnet. Wände, die man nach einem Rundgang wieder erreicht, schließen damit sauber.',
          'The engine runs invisibly in the background. It adds two nodes per second, about every 50 cm at walking pace, and stores the depth frame, pose and image features for each node. When it recognises a place it has already scanned, it closes the loop and optimises the whole graph. At the end a correction is computed from the global graph for every point in time. Walls you reach again after a walk-through close cleanly.',
        ),
        points: {
          de: [
            'Ältere Knoten wandern aus dem Arbeitsspeicher auf die Platte, der Speicher bleibt auch bei langen Scans begrenzt',
            'Die Korrektur liegt als Stützpunkte im Scan-Paket, die Rohposen bleiben unverändert erhalten',
            'Ohne Wiedererkennung auf einem langen Scan meldet das Paket eine Drift-Warnung',
          ],
          en: [
            'Older nodes move from memory to disk, so memory stays bounded even on long scans',
            'The correction is stored as support points in the scan bundle, the raw poses stay untouched',
            'A long scan without any loop closure carries a drift warning in the bundle',
          ],
        },
      },
      {
        heading: b('Schlüsselbilder für scharfe Texturen', 'Keyframes for sharp textures'),
        text: b(
          'Die Textur kommt nicht aus dem Video, sondern aus ausgewählten Fotos in 1440 px. Etwa einmal pro Sekunde wird ein Bild genommen, unscharfe Bilder fallen über eine Schärfemessung heraus. Zusätzlich zählt die Blickrichtung: Schaut die Kamera aus einem Bereich von etwa 2 m in eine Richtung, aus der es noch kein Foto gibt, entsteht sofort ein weiteres Schlüsselbild. So bekommen auch Decken und Ecken Textur, an denen man sonst nur vorbeischwenkt.',
          'The texture does not come from the video but from selected photos at 1440 px. About once per second a frame is taken, blurry frames are dropped by a sharpness measure. Viewing direction counts as well: if the camera looks from an area of about 2 m in a direction that has no photo yet, another keyframe is taken right away. Ceilings and corners you would otherwise just pan past get textured too.',
        ),
        points: {
          de: [
            'Richtungen in Sektoren von 45° für Gieren und Nicken, je Zelle von etwa 2 m',
            'Höchstens ein zusätzliches Bild alle 0,4 s, auch bei schnellem Schwenken',
            'Jedes Schlüsselbild speichert Pose, Kameraparameter, Zeitstempel und Schärfewert',
          ],
          en: [
            'Directions in 45° sectors for yaw and pitch, per cell of about 2 m',
            'At most one extra frame every 0.4 s, even when panning fast',
            'Every keyframe stores its pose, camera intrinsics, timestamp and sharpness value',
          ],
        },
      },
      {
        heading: b('Vorschau direkt nach dem Scan', 'Preview right after the scan'),
        text: b(
          'Nach dem Scan texturiert Lightframe das Modell direkt auf dem Gerät und zeigt es als drehendes Puppenhaus in orthografischer Ansicht. Sobald man es berührt, gehört es einem: wischen dreht, zwei Finger zoomen. So prüft man noch vor Ort, ob ein Raum vollständig ist. Fertige Scans lassen sich später wieder öffnen und sehen genauso aus.',
          'After the scan, Lightframe textures the model right on the device and shows it as a rotating dollhouse in an orthographic view. As soon as you touch it, it is yours: swipe to orbit, pinch to zoom. You can check on site whether a room is complete. Finished scans can be reopened later and look exactly the same.',
        ),
      },
      {
        heading: b('Das Scan-Paket', 'The scan bundle'),
        text: b(
          'Auf dem Gerät entsteht kein fertiges Modell, sondern ein vollständiges Paket mit allen Rohdaten. Alles liegt in einem metrischen, an der Schwerkraft ausgerichteten Koordinatensystem mit einem gemeinsamen Ursprung. Das Paket wird als .mkm-Datei gezippt und am Stück übertragen. Die Datenbank wird schon während der Aufnahme laufend geschrieben, nach einem Absturz ist der Scan nicht verloren.',
          'The device does not produce a finished model but a complete bundle with all raw data. Everything lives in one metric, gravity-aligned coordinate system with a shared origin. The bundle is zipped into an .mkm file and transferred as one unit. The database is written continuously during capture, so a crash does not lose the scan.',
        ),
        points: {
          de: [
            'Datenbank mit Tiefenbildern, Konfidenz, Posen, Kalibrierung, Schleifen und verkleinerten Farbbildern',
            'Schlüsselbilder als JPEG mit Posen und Kameraparametern',
            'Korrektur aus dem globalen Graphen als eigene Datei',
            'Mesh von ARKit als PLY im Endzustand, als Rückfallebene und für die Vorschau',
            'Metadaten mit Versionen, Kennzahlen und den verwendeten Engine-Parametern',
          ],
          en: [
            'Database with depth frames, confidence, poses, calibration, loops and downscaled colour images',
            'Keyframes as JPEG with poses and camera intrinsics',
            'Correction from the global graph as a separate file',
            'ARKit mesh as PLY in its final state, as a fallback and for the preview',
            'Metadata with versions, figures and the engine parameters that were used',
          ],
        },
      },
      {
        heading: b('Rekonstruktion auf dem Server', 'Reconstruction on the server'),
        text: b(
          'Die eigentliche Geometrie entsteht auf dem Server. Er fusioniert die Tiefenbilder entlang der optimierten Posen zu einem Volumen und erzeugt daraus mit Marching Cubes die Oberfläche. Für genauere Wände rechnet er den Graphen mit SIFT-Merkmalen ein zweites Mal. Das Ergebnis wird nur übernommen, wenn es nicht von der Odometrie wegläuft. Die Textur kommt aus den Schlüsselbildern.',
          'The actual geometry is built on the server. It fuses the depth frames along the optimised poses into a volume and extracts the surface with marching cubes. For more accurate walls it runs the graph a second time with SIFT features. The result is only used if it does not drift away from the odometry. The texture comes from the keyframes.',
        ),
        points: {
          de: [
            'Pixel mit niedriger Konfidenz werden vor dem Vermaschen entfernt, Kanten bleiben sauber',
            'Viele Tiefenbilder übereinander senken das Rauschen und schließen Lücken',
            'Der Server erkennt am Paket, welche Verarbeitung passt',
          ],
          en: [
            'Low-confidence pixels are removed before meshing, so edges stay clean',
            'Many stacked depth frames reduce noise and close gaps',
            'The server reads from the bundle which processing fits',
          ],
        },
      },
      {
        heading: b('Für Entwickler', 'For developers'),
        text: b(
          'In einer React-Native-App ist der Scanner eine Komponente. Sie meldet in zwei Stufen, dass sie bereit ist: wenn die Sitzung läuft und wenn das erste Kamerabild da ist. Während des Scans kommt etwa zweimal pro Sekunde ein Status. Fehler kommen mit Phase und Grund, zum Beispiel ein Gerät ohne LiDAR oder eine fehlende Kameraerlaubnis.',
          'In a React Native app the scanner is a component. It reports readiness in two steps: when the session is running and when the first camera image has arrived. During the scan a status arrives about twice per second. Errors come with a phase and a reason, for example a device without LiDAR or a missing camera permission.',
        ),
        points: {
          de: [
            'Status mit Aufnahmesperre und Grund, Arbeitsspeicher, Paketgröße, Schlüsselbildern, Knoten und Schleifen',
            'Abbrechen mit verlässlichem Ergebnis: Die App erfährt, ob sie die Ansicht schon entfernen darf',
            'Zurücksetzen zwischen zwei Scans bringt den Arbeitsspeicher wieder auf den Ausgangswert',
            'Hilfsfunktionen zum Auflisten, Zippen und Löschen von Scan-Paketen',
          ],
          en: [
            'Status with capture gate and reason, memory, bundle size, keyframes, nodes and loops',
            'Cancelling with a reliable result: the app learns whether it may remove the view yet',
            'Resetting between two scans brings memory back to its baseline',
            'Helpers to list, zip and delete scan bundles',
          ],
        },
      },
      {
        heading: b('Was die Sensorik begrenzt', 'What the sensor limits'),
        text: b(
          'Das Tiefenbild von ARKit hat 256 × 192 Punkte und wird aus rund 576 echten LiDAR-Messpunkten verdichtet. Die Fusion vieler Bilder verbessert Rauschen und Abdeckung deutlich, erfindet aber keine Details, die der Sensor nie gemessen hat. Deshalb empfehlen wir, Raum für Raum und nah genug zu scannen.',
          'ARKit’s depth image has 256 × 192 points and is densified from about 576 real LiDAR measurements. Fusing many frames greatly improves noise and coverage, but it cannot invent detail the sensor never measured. That is why we recommend scanning room by room and close enough.',
        ),
        points: {
          de: [
            'Reichweite von etwa 5 m',
            'Dunkle, spiegelnde und flach angeschnittene Flächen liefern wenig Tiefe',
            'Dünne Strukturen wie Kabel bleiben weich',
          ],
          en: [
            'A range of about 5 m',
            'Dark, glossy and grazing surfaces return little depth',
            'Thin structures such as cables stay soft',
          ],
        },
      },
    ],
  },

  // ---------------------------------------------------------------- Astoria Studio
  studio: {
    specs: [
      { label: b('Plattform', 'Platform'), value: b('Web, Kundenbereich auch als App für iOS und Android', 'Web, customer area also as an app for iOS and Android') },
      { label: b('Technik', 'Technology'), value: b('Laravel, Filament, PHP 8.5, PostgreSQL', 'Laravel, Filament, PHP 8.5, PostgreSQL') },
      { label: b('Websites', 'Websites'), value: b('Astro, als statische Seiten ausgeliefert', 'Astro, delivered as static pages') },
      { label: b('KI-Anbindung', 'AI connection'), value: b('MCP über Streamable HTTP, Anmeldung per OAuth mit PKCE', 'MCP over Streamable HTTP, sign-in via OAuth with PKCE') },
      { label: b('Designs', 'Designs'), value: b('50 Vorlagen oder leere Leinwand', '50 templates or a blank canvas') },
      { label: b('Anmeldung', 'Sign-in'), value: b('Zwei-Faktor für alle Konten Pflicht', 'Two-factor mandatory for every account') },
    ],
    sections: [
      {
        heading: b('Websites im Gespräch pflegen', 'Maintain websites in conversation'),
        text: b(
          'Astoria Studio verbindet sich über MCP mit dem KI-Assistenten, den Sie ohnehin nutzen. Sie beschreiben, was sich ändern soll. Der Assistent setzt es um und legt es auf eine Testadresse. Live schaltet nur ein Mensch: Die KI darf erzeugen und vorbereiten, aber nicht veröffentlichen. Das schützt auch vor untergeschobenen Anweisungen in fremden Inhalten.',
          'Astoria Studio connects via MCP to the AI assistant you already use. You describe what should change. The assistant builds it and puts it on a test address. Only a person can go live: the AI may create and prepare, but not publish. This also protects against instructions slipped into third-party content.',
        ),
      },
      {
        heading: b('Domain in wenigen Schritten', 'Domain in a few steps'),
        text: b(
          'Die Einrichtung ist geführt. Sie weisen die Domain per TXT-Eintrag nach und tragen die Nameserver ein, der Rest läuft automatisch bis zur Website mit HTTPS. Vorhandene DNS-Einträge werden vor dem Umstellen übernommen und geprüft, damit E-Mail und andere Dienste weiterlaufen.',
          'Setup is guided. You verify the domain with a TXT record and enter the name servers, the rest runs automatically up to a website with HTTPS. Existing DNS records are carried over and checked before the switch, so email and other services keep working.',
        ),
      },
      {
        heading: b('Mehrere Personen, keine Konflikte', 'Several people, no conflicts'),
        text: b(
          'Jede Datei trägt eine Version. Geändert wird nur, was man vorher gesehen hat. Hat jemand anderes die Datei in der Zwischenzeit bearbeitet, wird nichts überschrieben, sondern neu gelesen und zusammengeführt. Im Verlauf steht, was wann geändert wurde und was schon online ist.',
          'Every file carries a version. Only what you have seen before gets changed. If someone else edited the file in the meantime, nothing is overwritten; it is read again and merged. The history shows what changed when and what is already online.',
        ),
      },
      {
        heading: b('Gebaut ohne Netz', 'Built without network access'),
        text: b(
          'Websites werden in Containern ohne Netzzugang gebaut. Pakete kommen nur aus der festgelegten Paketliste und werden per SHA-512 geprüft. Das Ergebnis wird kontrolliert, bevor es ausgeliefert wird. Zugangsdaten liegen nur bei Studio, nie im Code einer Website.',
          'Websites are built in containers without network access. Packages only come from the locked package list and are checked with SHA-512. The result is inspected before it is delivered. Credentials stay with Studio, never in a website’s code.',
        ),
      },
      {
        heading: b('Designs und Umzug', 'Designs and moving in'),
        text: b(
          'Zum Start gibt es 50 Designs oder eine leere Leinwand. Ein Wechsel des Designs behält die Inhalte. Eine bestehende Website lässt sich übernehmen und danach genauso im Gespräch pflegen.',
          'To start there are 50 designs or a blank canvas. Switching designs keeps the content. An existing website can be imported and then maintained the same way in conversation.',
        ),
      },
    ],
  },

  // ---------------------------------------------------------------- DogNav
  dognav: {
    specs: [
      { label: b('Plattformen', 'Platforms'), value: b('iOS und Android, im App Store und bei Google Play', 'iOS and Android, on the App Store and Google Play') },
      { label: b('Technik', 'Technology'), value: b('Flutter und Dart, lokale SQLite-Datenbank', 'Flutter and Dart, local SQLite database') },
      { label: b('Karten', 'Maps'), value: b('Outdoor, Topo, Satellit und Hybrid', 'Outdoor, topo, satellite and hybrid') },
      { label: b('Formate', 'Formats'), value: b('Import GPX, KML, KMZ, Export GPX und KML', 'Import GPX, KML, KMZ, export GPX and KML') },
      { label: b('Tracker', 'Trackers'), value: b('GPS-Halsbänder über Traccar-Server', 'GPS collars via Traccar servers') },
      { label: b('Sprachen', 'Languages'), value: b('Deutsch und Englisch', 'German and English') },
    ],
    sections: [
      {
        heading: b('Live-Aufzeichnung im Gelände', 'Live recording in the field'),
        text: b(
          'DogNav zeichnet Hund und Hundeführer gleichzeitig per GPS auf, auch wenn die App im Hintergrund läuft. Weicht der Hund vom Weg des Führers ab oder nähert man sich einer Position, meldet sich die App per Ton und Vibration.',
          'DogNav records dog and handler by GPS at the same time, even while the app runs in the background. If the dog strays from the handler’s path or you approach a position, the app alerts with sound and vibration.',
        ),
      },
      {
        heading: b('Auswertung in der Sprache der Disziplin', 'Analysis in the language of the discipline'),
        text: b(
          'Die Auswertung passt sich an, ob Nachsuche, Mantrailing oder beides. Bei der Jagd stehen Anschuss, Abgang, Haken, Wundbett, Wiederansatz und Verleitung zur Wahl, beim Mantrailing heißt es Spurtyp statt Fährtentyp. Jede Arbeit lässt sich mit Sternen bewerten und am Anfang und Ende kürzen.',
          'The analysis adapts to tracking, mantrailing or both. For hunting there are shot site, departure, hook, wound bed, re-start and false lead to choose from, for mantrailing it reads trail type instead of track type. Every session can be rated with stars and trimmed at the start and end.',
        ),
      },
      {
        heading: b('Offline zuerst', 'Offline first'),
        text: b(
          'Im Wald gibt es oft kein Netz. Listen und Details kommen deshalb aus der Datenbank auf dem Gerät. Änderungen landen in einer Warteschlange und werden abgeglichen, sobald wieder eine Verbindung besteht. Karten zeigt die App aus dem Kartenspeicher des Geräts.',
          'There is often no signal in the woods. Lists and details therefore come from the database on the device. Changes go into a queue and are synchronised as soon as a connection is back. Maps are shown from the device’s map cache.',
        ),
      },
      {
        heading: b('Marker, Wetter und Kalender', 'Markers, weather and calendar'),
        text: b(
          'Marker halten Fundstellen mit Foto, Typ, Symbol und Farbe fest. Das Wetter gibt es aktuell und zum Zeitpunkt der Aufnahme, mit Windkompass und what3words-Adresse. Ein Kalender mit Erinnerungen plant Training und Einsätze.',
          'Markers record spots with a photo, type, icon and colour. Weather is available live and for the time of the recording, with a wind compass and a what3words address. A calendar with reminders plans training and call-outs.',
        ),
      },
      {
        heading: b('GPS-Tracker und Community', 'GPS trackers and community'),
        text: b(
          'GPS-Halsbänder werden über Traccar eingebunden: mehrere Server, eine Live-Liste der Geräte, IMEI per Kamera scannen und Tracks importieren. Freunde verbinden sich per sechsstelligem Code oder QR-Code, Arbeiten lassen sich in Gruppen teilen. Der Server verhindert, dass fremde Einträge weitergeteilt werden.',
          'GPS collars are connected via Traccar: several servers, a live list of devices, scanning the IMEI with the camera and importing tracks. Friends connect with a six-digit code or a QR code, sessions can be shared in groups. The server prevents other people’s entries from being reshared.',
        ),
      },
    ],
  },

  // ---------------------------------------------------------------- Symtag
  symtag: {
    specs: [
      { label: b('Plattformen', 'Platforms'), value: b('iOS und Android, bald verfügbar', 'iOS and Android, coming soon') },
      { label: b('Konto', 'Account'), value: b('Keins nötig', 'None needed') },
      { label: b('Speicher', 'Storage'), value: b('Verschlüsselte Datenbank auf dem Gerät, Schlüssel im sicheren Speicher des Systems', 'Encrypted database on the device, keys in the system’s secure storage') },
      { label: b('Bericht', 'Report'), value: b('PDF für den Arzttermin', 'PDF for the doctor’s appointment') },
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
          'Der Kalender zeigt den Verlauf nach Tag, Woche und Monat. Für den Termin wählt man einen Zeitraum, sammelt die Fragen an die Ärztin oder den Arzt und prüft den Bericht, bevor man ihn als PDF teilt.',
          'The calendar shows the history by day, week and month. For the appointment you choose a period, collect your questions for the doctor and review the report before sharing it as a PDF.',
        ),
      },
      {
        heading: b('Privat von Anfang an', 'Private from the start'),
        text: b(
          'Es gibt kein Benutzerkonto und keinen Server für die Einträge. Tagebuch, Suche, Kalender und Bericht funktionieren ohne Internet. Die Daten verlassen das Gerät nur, wenn man einen Bericht bewusst teilt.',
          'There is no account and no server for the entries. Diary, search, calendar and report work without internet. Data only leaves the device when you deliberately share a report.',
        ),
      },
      {
        heading: b('Ehrlich in der Auswertung', 'Honest analysis'),
        text: b(
          'Symtag stellt keine Diagnosen. Tage ohne Eintrag gelten als Lücke in den Daten und nicht als beschwerdefrei, damit der Bericht nichts schöner zeigt, als es war.',
          'Symtag does not make diagnoses. Days without an entry count as a gap in the data, not as symptom-free, so the report never looks better than things were.',
        ),
      },
    ],
  },

  // ---------------------------------------------------------------- Astoria Mail
  mail: {
    specs: [
      { label: b('Plattformen', 'Platforms'), value: b('Windows, macOS, Linux, iOS und Android', 'Windows, macOS, Linux, iOS and Android') },
      { label: b('Technik', 'Technology'), value: b('Tauri 2 mit Rust-Kern, Oberfläche in React', 'Tauri 2 with a Rust core, interface in React') },
      { label: b('Auf dem Gerät', 'On the device'), value: b('SQLite mit SQLCipher, 256-Bit-Schlüssel im Schlüsselbund', 'SQLite with SQLCipher, 256-bit key in the keychain') },
      { label: b('Auf dem Server', 'On the server'), value: b('Inhalte je Mandant mit AES-256-GCM verschlüsselt', 'Content encrypted per tenant with AES-256-GCM') },
      { label: b('Suche', 'Search'), value: b('Volltextsuche über Betreff, Absender, Text und Anhänge', 'Full-text search over subject, sender, body and attachments') },
    ],
    sections: [
      {
        heading: b('Eine Codebasis für fünf Plattformen', 'One codebase for five platforms'),
        text: b(
          'Der Kern ist in Rust geschrieben, die Oberfläche in React. Daraus entstehen Pakete für Linux (deb, rpm, AppImage), Windows und macOS sowie die mobilen Apps. Alle Geräte verhalten sich gleich, im hellen und dunklen Design.',
          'The core is written in Rust, the interface in React. From that come packages for Linux (deb, rpm, AppImage), Windows and macOS as well as the mobile apps. Every device behaves the same, in light and dark design.',
        ),
      },
      {
        heading: b('Offline und schneller Abgleich', 'Offline and fast sync'),
        text: b(
          'Astoria Mail arbeitet vollständig offline. Gesendete Mails warten im Postausgang, bis wieder Netz da ist. Ein eigenes Abgleichprotokoll mit Änderungsnummern holt beim Start, jede Minute und auf Knopfdruck nur das, was sich geändert hat.',
          'Astoria Mail works fully offline. Sent mail waits in the outbox until there is a connection again. Our own sync protocol with change numbers fetches only what changed, at start-up, every minute and on demand.',
        ),
      },
      {
        heading: b('Verschlüsselt auf Gerät und Server', 'Encrypted on device and server'),
        text: b(
          'Auf dem Gerät liegt alles in einer verschlüsselten Datenbank, der Schlüssel nur im Schlüsselbund des Systems. Gibt es keinen Schlüsselbund, schreibt die App nichts auf die Platte. Auf dem Server sind Inhalte je Mandant verschlüsselt, auch Betreff, Absender, Empfänger und Vorschau. Filter arbeiten mit HMAC-Werten statt mit Klartext.',
          'On the device everything is stored in an encrypted database, the key only in the system keychain. Without a keychain the app writes nothing to disk. On the server content is encrypted per tenant, including subject, sender, recipients and preview. Filters work with HMAC values instead of plain text.',
        ),
      },
      {
        heading: b('Sicher lesen', 'Safe reading'),
        text: b(
          'HTML-Mails werden bereinigt und in einem abgeschotteten Rahmen mit eigener Content Security Policy angezeigt. Bilder aus dem Internet bleiben blockiert, bis man sie erlaubt. Zeigt ein Link woandershin, als sein Text behauptet, warnt die App. Eingebettete Bilder werden ohne Tracking angezeigt.',
          'HTML mail is sanitised and shown in a sandboxed frame with its own content security policy. Images from the internet stay blocked until you allow them. If a link points somewhere other than its text claims, the app warns you. Embedded images are shown without tracking.',
        ),
      },
      {
        heading: b('Werkzeuge für den Alltag', 'Everyday tools'),
        text: b('Was man im Büro täglich braucht, ohne Zusatzprogramme.', 'What you need in the office every day, without add-ons.'),
        points: {
          de: [
            'Gemeinsamer Posteingang für alle Konten, Volltextsuche mit Umlauten',
            'Schlagwörter, Zurückstellen mit Erinnerung, Absender oder Domain blockieren',
            'Regeln, Abwesenheitsnotiz und Spamfilter auf dem Server, für alle Geräte gleich',
            'Zustellstand je Empfänger: zugestellt, verzögert oder nicht zugestellt',
            'Mehrfachauswahl mit Rückgängig, Tastenkürzel, Drucken, Senden rückgängig machen',
          ],
          en: [
            'One inbox for all accounts, full-text search that handles umlauts',
            'Tags, snooze with a reminder, block a sender or domain',
            'Rules, out-of-office reply and spam filter on the server, the same on every device',
            'Delivery status per recipient: delivered, delayed or not delivered',
            'Multi-select with undo, keyboard shortcuts, printing, undo send',
          ],
        },
      },
    ],
  },

  // ---------------------------------------------------------------- Astoria Cloud
  cloud: {
    specs: [
      { label: b('Plattform', 'Platform'), value: b('Im Browser, zu Astoria Studio', 'In the browser, part of Astoria Studio') },
      { label: b('Verschlüsselung', 'Encryption'), value: b('AES-256-GCM in Blöcken zu 8 MiB, eigener Schlüssel je Datei', 'AES-256-GCM in 8 MiB blocks, a separate key per file') },
      { label: b('Teilen', 'Sharing'), value: b('Links mit Ablaufdatum, Passwort und Download-Grenze', 'Links with expiry date, password and download limit') },
      { label: b('Speicherort', 'Location'), value: b('EU', 'EU') },
      { label: b('Technik', 'Technology'), value: b('React, TypeScript, WebCrypto', 'React, TypeScript, WebCrypto') },
    ],
    sections: [
      {
        heading: b('Verschlüsselt, bevor etwas hochgeladen wird', 'Encrypted before anything is uploaded'),
        text: b(
          'Dateien werden schon im Browser in Blöcken verschlüsselt, jede Datei mit einem eigenen, abgeleiteten Schlüssel. Auch Dateinamen und Metadaten sind verschlüsselt. Ihr Kopf wird auf ein Vielfaches von 128 Byte aufgefüllt, damit nicht einmal die Länge den Namen verrät. Der Speicher sieht nur verschlüsselte Daten und zufällige Kennungen.',
          'Files are encrypted in blocks right in the browser, each file with its own derived key. File names and metadata are encrypted too. Their header is padded to a multiple of 128 bytes, so not even the length gives away the name. The storage only sees encrypted data and random identifiers.',
        ),
      },
      {
        heading: b('Teilen mit Kontrolle', 'Sharing with control'),
        text: b(
          'Links zum Teilen bekommen auf Wunsch ein Ablaufdatum, eine Download-Grenze und ein Passwort. Das Passwort wird mit Argon2id abgeleitet, mit 64 MiB Speicher und drei Durchgängen, damit Raten teuer wird.',
          'Share links can get an expiry date, a download limit and a password. The password is derived with Argon2id, using 64 MiB of memory and three passes, so guessing becomes expensive.',
        ),
      },
      {
        heading: b('Kurzlebige Berechtigungen', 'Short-lived permissions'),
        text: b(
          'Hochladen geht nur mit einer signierten Freigabe, die wenige Minuten gilt. Schlüssel werden nie im Browserspeicher abgelegt. HTML-, SVG- und XML-Dateien werden nur heruntergeladen und nie als Seite geöffnet.',
          'Uploading only works with a signed permit that is valid for a few minutes. Keys are never kept in browser storage. HTML, SVG and XML files are only downloaded and never opened as a page.',
        ),
      },
      {
        heading: b('Für das ganze Team', 'For the whole team'),
        text: b(
          'Gemeinsame Ordner für das Team und eigene Dateien, Vorschau für Bilder und PDFs, Liste oder Kacheln und ein Papierkorb mit Rückgängig. Große Dateien werden in Teilen hochgeladen, getestet mit 3 GB im Browser. Websites und Cloud teilen sich einen Speicher.',
          'Shared folders for the team and personal files, previews for images and PDFs, list or tile view and a trash with undo. Large files are uploaded in parts, tested with 3 GB in the browser. Websites and cloud share one storage plan.',
        ),
      },
    ],
  },
};
