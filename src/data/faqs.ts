// Häufige Fragen auf den Expertise-Artikeln und Projektseiten, Schlüssel = slug.
// Stehen sichtbar auf der Seite und als FAQPage in den strukturierten Daten.
// Nur Aussagen, die auch die Seite selbst trifft. Keine neuen Zusagen, Preise oder Termine.
import type { Bilingual } from './references';

export interface FaqItem {
  q: Bilingual;
  a: Bilingual;
}

const b = (de: string, en: string): Bilingual => ({ de, en });

export const expertiseFaqs: Record<string, FaqItem[]> = {
  'industrie-it-security': [
    {
      q: b('Womit fangen Sie an?', 'Where do you start?'),
      a: b(
        'Mit einer Bestandsaufnahme: welche Steuerungen, Panels, Switches und Rechner es gibt, wer mit wem spricht und wo Wege nach außen führen. Sie bekommen einen Netzplan und eine Liste der Risiken, sortiert nach dem, was zuerst zu tun ist.',
        'With an inventory: which controllers, panels, switches and computers there are, who talks to whom and where paths lead outside. You get a network map and a list of risks, sorted by what to tackle first.',
      ),
    },
    {
      q: b('Unsere Steuerungen lassen sich nicht patchen. Kann man sie trotzdem schützen?', 'Our controllers cannot be patched. Can they still be protected?'),
      a: b(
        'Ja. Wir trennen die Anlagen vom Büronetz, legen fest, welche Verbindungen erlaubt sind, und überwachen den Netzverkehr auf Auffälligkeiten.',
        'Yes. We separate the plants from the office network, define which connections are allowed and monitor network traffic for anomalies.',
      ),
    },
    {
      q: b('Können Maschinenhersteller weiterhin aus der Ferne warten?', 'Can machine builders still carry out remote maintenance?'),
      a: b(
        'Ja, aber nur nach Freigabe, zeitlich begrenzt und nur an der betroffenen Anlage. Jeder Zugang ist mit einem zweiten Faktor geschützt und wird protokolliert.',
        'Yes, but only after approval, for a limited time and only on the plant concerned. Every access is protected with a second factor and logged.',
      ),
    },
    {
      q: b('Helfen Sie bei NIS2?', 'Do you help with NIS2?'),
      a: b(
        'Ja. Wir setzen die technischen Maßnahmen mit Ihnen um und dokumentieren sie für Prüfungen und Versicherer.',
        'Yes. We implement the technical measures with you and document them for audits and insurers.',
      ),
    },
  ],
  proxmox: [
    {
      q: b('Unser Cluster steht. Können Sie helfen?', 'Our cluster is down. Can you help?'),
      a: b(
        'Ja. Wir retten VMs und Daten, lösen Split-Brain- und Quorum-Probleme und reparieren Ceph-Cluster. Rufen Sie uns in dem Fall am besten direkt an.',
        'Yes. We recover VMs and data, resolve split-brain and quorum issues and repair Ceph clusters. In that case it is best to call us directly.',
      ),
    },
    {
      q: b('Können wir von VMware oder Hyper-V zu Proxmox wechseln?', 'Can we move from VMware or Hyper-V to Proxmox?'),
      a: b(
        'Ja. Wir planen die neue Umgebung und übernehmen die Migration Ihrer virtuellen Maschinen.',
        'Yes. We plan the new environment and handle the migration of your virtual machines.',
      ),
    },
    {
      q: b('LINSTOR oder Ceph?', 'LINSTOR or Ceph?'),
      a: b(
        'LINSTOR mit DRBD repliziert Daten blockweise und ist auf Leistung ausgelegt. Ceph verteilt Daten über viele Knoten und wächst mit. Was besser passt, klären wir anhand Ihrer Umgebung.',
        'LINSTOR with DRBD replicates data block by block and is built for performance. Ceph distributes data across many nodes and grows with you. We work out which fits better based on your environment.',
      ),
    },
    {
      q: b('Gehört ein Backup-Konzept dazu?', 'Is a backup concept included?'),
      a: b(
        'Ja. Sicherung und Wiederherstellung planen wir von Anfang an mit, zum Beispiel mit dem Proxmox Backup Server.',
        'Yes. We plan backup and restore from the start, for example with Proxmox Backup Server.',
      ),
    },
  ],
  'hardware-iot': [
    {
      q: b('Helfen Sie schon bei der Auswahl der Hardware?', 'Do you help with choosing the hardware?'),
      a: b(
        'Ja. Wir achten dabei auf Zuverlässigkeit, Stückkosten und Wartbarkeit und binden Sensorik und Steuerung ein.',
        'Yes. We look at reliability, unit cost and maintainability, and integrate sensors and control.',
      ),
    },
    {
      q: b('Welche Protokolle unterstützen Sie?', 'Which protocols do you support?'),
      a: b('Unter anderem MQTT, Modbus und OPC UA.', 'MQTT, Modbus and OPC UA, among others.'),
    },
    {
      q: b('Was passiert, wenn die Verbindung wackelt?', 'What happens when the connection is unreliable?'),
      a: b(
        'Daten werden vor Ort erfasst und vorverarbeitet. So arbeitet die Lösung auch bei schlechter Verbindung stabil weiter.',
        'Data is captured and pre-processed on site. That way the solution keeps working reliably even with a poor connection.',
      ),
    },
    {
      q: b('Lassen sich die Geräte an unsere Systeme anbinden?', 'Can the devices be connected to our systems?'),
      a: b(
        'Ja. Wir verbinden sie verschlüsselt mit Ihren Plattformen, Datenbanken und Prozessen und behalten alle Geräte im Blick.',
        'Yes. We connect them to your platforms, databases and processes over encrypted links and keep an eye on every device.',
      ),
    },
  ],
};

export const projectFaqs: Record<string, FaqItem[]> = {
  studio: [
    {
      q: b('Brauche ich Programmierkenntnisse?', 'Do I need coding skills?'),
      a: b(
        'Nein. Sie beschreiben Ihrem KI-Assistenten in eigenen Worten, was sich ändern soll, zum Beispiel in Claude oder ChatGPT.',
        'No. You tell your AI assistant in your own words what should change, for example in Claude or ChatGPT.',
      ),
    },
    {
      q: b('Kann die KI etwas ohne mich veröffentlichen?', 'Can the AI publish anything without me?'),
      a: b(
        'Nein. Jede Änderung erscheint zuerst auf einer Testadresse und geht erst online, wenn Sie sie freigeben.',
        'No. Every change appears on a test address first and only goes online once you approve it.',
      ),
    },
    {
      q: b('Kann ich meine bestehende Website übernehmen?', 'Can I bring my existing website?'),
      a: b(
        'Ja. Eine bestehende Website lässt sich übernehmen und danach genauso im Gespräch pflegen.',
        'Yes. An existing website can be moved in and then maintained in conversation in the same way.',
      ),
    },
    {
      q: b('Laufen meine E-Mails beim Umzug der Domain weiter?', 'Will my email keep working when the domain moves?'),
      a: b(
        'Ja. Vorhandene Einstellungen der Domain werden übernommen, damit E-Mail und andere Dienste weiterlaufen.',
        'Yes. Existing domain settings are carried over so that email and other services keep running.',
      ),
    },
  ],
  lightframe: [
    {
      q: b('Welche Geräte brauche ich?', 'Which devices do I need?'),
      a: b('Ein iPhone oder iPad mit LiDAR.', 'An iPhone or iPad with LiDAR.'),
    },
    {
      q: b('Lässt sich eine ganze Wohnung am Stück scannen?', 'Can a whole flat be scanned in one go?'),
      a: b(
        'Ja. Lightframe erfasst ganze Wohnungen und Etagen in einem Durchgang und zeigt schon beim Scannen, was noch fehlt.',
        'Yes. Lightframe captures whole flats and floors in one go and shows what is still missing while you scan.',
      ),
    },
    {
      q: b('Können wir den Scanner in unsere eigene App einbauen?', 'Can we build the scanner into our own app?'),
      a: b(
        'Ja. Lightframe ist ein Framework für iOS-Apps, auch mit React Native und Expo. Den Einbau übernehmen wir. In mkmScan ist es bereits im Einsatz.',
        'Yes. Lightframe is a framework for iOS apps, including React Native and Expo. We handle the integration. It is already in use in mkmScan.',
      ),
    },
    {
      q: b('Was bekomme ich am Ende?', 'What do I get in the end?'),
      a: b(
        'Ein vermessenes 3D-Modell mit Fototextur als Grundlage für Aufmaß, Wohnflächenberechnung und Dokumentation.',
        'A measured 3D model with photo texture as the basis for surveys, floor area calculation and documentation.',
      ),
    },
  ],
  dognav: [
    {
      q: b('Für wen ist DogNav gedacht?', 'Who is DogNav for?'),
      a: b('Für alle, die mit Hunden arbeiten: bei Nachsuche, Mantrailing und im Training.', 'For everyone who works with dogs: in blood tracking, mantrailing and training.'),
    },
    {
      q: b('Funktioniert DogNav ohne Netz?', 'Does DogNav work without a signal?'),
      a: b(
        'Ja. Aufzeichnen und Auswerten gehen auch offline. Sobald wieder eine Verbindung besteht, werden die Daten übertragen.',
        'Yes. Recording and analysis work offline too. Data is sent as soon as there is a connection again.',
      ),
    },
    {
      q: b('Auf welchen Handys läuft die App?', 'Which phones does the app run on?'),
      a: b('Auf iPhone und Android.', 'On iPhone and Android.'),
    },
    {
      q: b('Kann ich GPS-Halsbänder einbinden?', 'Can I connect GPS collars?'),
      a: b('Ja. Die Hunde erscheinen dann live auf der Karte.', 'Yes. The dogs then show up live on the map.'),
    },
  ],
  symtag: [
    {
      q: b('Wo liegen meine Daten?', 'Where is my data stored?'),
      a: b(
        'Verschlüsselt auf Ihrem eigenen Gerät und auf keinem Server. Sie verlassen es nur, wenn Sie einen Bericht bewusst teilen.',
        'Encrypted on your own device and not on any server. It only leaves the device when you deliberately share a report.',
      ),
    },
    {
      q: b('Brauche ich ein Konto?', 'Do I need an account?'),
      a: b('Nein. Symtag funktioniert ohne Konto und ohne Internet.', 'No. Symtag works without an account and without internet.'),
    },
    {
      q: b('Stellt Symtag Diagnosen?', 'Does Symtag make diagnoses?'),
      a: b(
        'Nein. Symtag hält fest, was im Alltag passiert, und macht daraus einen Bericht für das Gespräch in der Praxis.',
        'No. Symtag records what happens day to day and turns it into a report for the conversation at the practice.',
      ),
    },
    {
      q: b('Ist Symtag schon verfügbar?', 'Is Symtag available yet?'),
      a: b('Noch nicht. Symtag kommt bald für iPhone und Android.', 'Not yet. Symtag is coming soon for iPhone and Android.'),
    },
  ],
  mail: [
    {
      q: b('Auf welchen Geräten läuft Astoria Mail?', 'Which devices does Astoria Mail run on?'),
      a: b('Auf Windows, macOS, Linux, iPhone und Android.', 'On Windows, macOS, Linux, iPhone and Android.'),
    },
    {
      q: b('Kann ich Astoria Mail schon nutzen?', 'Can I use Astoria Mail yet?'),
      a: b('Noch nicht. Die App ist in Entwicklung.', 'Not yet. The app is in development.'),
    },
    {
      q: b('Kann ich mehrere Konten verwenden?', 'Can I use several accounts?'),
      a: b('Ja. Alle Konten laufen in einem gemeinsamen Posteingang zusammen.', 'Yes. All accounts come together in one inbox.'),
    },
    {
      q: b('Wie sind die Mails geschützt?', 'How is mail protected?'),
      a: b(
        'Sie liegen verschlüsselt auf dem Gerät und auf dem Server, dort getrennt je Unternehmen.',
        'It is stored encrypted on the device and on the server, where it is kept separate for each company.',
      ),
    },
  ],
  cloud: [
    {
      q: b('Wo werden die Dateien gespeichert?', 'Where are the files stored?'),
      a: b(
        'In der EU. Die Dateien werden schon im Browser verschlüsselt, bevor sie Ihren Computer verlassen.',
        'In the EU. Files are encrypted in the browser before they leave your computer.',
      ),
    },
    {
      q: b('Muss ich etwas installieren?', 'Do I have to install anything?'),
      a: b('Nein. Astoria Cloud läuft im Browser, auch beim Hochladen großer Dateien.', 'No. Astoria Cloud runs in the browser, even when uploading large files.'),
    },
    {
      q: b('Kann ich Dateien mit Kunden teilen?', 'Can I share files with customers?'),
      a: b(
        'Ja, über Links. Auf Wunsch bekommen sie ein Ablaufdatum, ein Passwort und eine Grenze für Downloads.',
        'Yes, with links. If you like, they get an expiry date, a password and a download limit.',
      ),
    },
    {
      q: b('Kann ich Astoria Cloud schon nutzen?', 'Can I use Astoria Cloud yet?'),
      a: b('Noch nicht. Astoria Cloud ist in Entwicklung.', 'Not yet. Astoria Cloud is in development.'),
    },
  ],
};
