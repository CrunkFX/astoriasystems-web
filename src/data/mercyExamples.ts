// Bausteine der Seite /mercy-ui: englisch aus dem Mercy-UI-Repo, hier die deutsche Fassung dazu.
import source from './mercyExamples.json';

type Words = [string, string][];
const days: Words = [['Mon', 'Mo'], ['Tue', 'Di'], ['Wed', 'Mi'], ['Thu', 'Do'], ['Fri', 'Fr'], ['Sat', 'Sa']];
const de: Record<string, { name: string; text: string; words: Words }> = {
  button: { name: 'Buttons', text: 'Eine Hauptaktion je Bereich. Der Text benennt die Aktion.', words: [['Save order', 'Auftrag speichern'], ['Create copy', 'Kopie anlegen'], ['Discard', 'Verwerfen'], ['Delete order', 'Auftrag löschen']] },
  form: { name: 'Formular', text: 'Beschriftung über dem Feld, Fehlermeldung direkt am Feld.', words: [['Summer Bakery', 'Bäckerei Sommer'], ['Customer', 'Kunde'], ['Quantity', 'Menge'], ['Enter at least 1.', 'Mindestens 1 eintragen.'], ['Notify the customer by email', 'Kunde per E-Mail benachrichtigen']] },
  combobox: { name: 'Suchbare Auswahl', text: 'Für lange Listen. Tippen filtert, Pfeiltasten wählen, Escape schließt.', words: [['Location', 'Standort'], ['No match. Try another spelling.', 'Kein Treffer.'], ['Copenhagen', 'Kopenhagen']] },
  choice: { name: 'Schalter, Optionen, Häkchen', text: 'Ein Schalter wirkt sofort. Häkchen und Optionen werden mit dem Formular gespeichert.', words: [['Email notifications', 'Benachrichtigungen per E-Mail'], ['Delivery', 'Lieferung'], ['Pickup', 'Abholung']] },
  segmented: { name: 'Umschalter', text: 'Für zwei bis fünf Ansichten derselben Daten.', words: [['Period', 'Zeitraum'], ['Day', 'Tag'], ['Week', 'Woche'], ['Month', 'Monat']] },
  period: { name: 'Datum, Einheit, Kopierfeld', text: 'Datumsfelder mit Kalender, Wert mit Einheit und ein Wert zum Kopieren.', words: [['Date range', 'Zeitraum'], ['From', 'Von'], ['to<', 'bis<'], ['To', 'Bis'], ['12.5', '12,5'], ['Weight', 'Gewicht'], ['ORD-2027-1042', 'A-2027-1042'], ['Order number', 'Auftragsnummer'], ['Copy', 'Kopieren'], ['Choose date', 'Datum auswählen'], ['Clear', 'Löschen']] },
  file: { name: 'Datei hochladen', text: 'Per Klick, Tastatur oder Ziehen und Ablegen.', words: [['Choose files or drop them here', 'Dateien auswählen oder hier ablegen'], ['PDF or image, up to 10 MB', 'PDF oder Bild, bis 10 MB']] },
  range: { name: 'Schieberegler', text: 'Für ungefähre Werte. Der genaue Wert steht daneben.', words: [['Discount', 'Rabatt']] },
  state: { name: 'Zustände', text: 'Punkt und Wort. Nur Warnung und Fehler sind hinterlegt.', words: [['Draft', 'Entwurf'], ['In progress', 'In Arbeit'], ['Shipped', 'Versendet'], ['Waiting for stock', 'Wartet auf Ware'], ['Address missing', 'Adresse fehlt']] },
  table: { name: 'Tabelle', text: 'Zeilenauswahl mit Maus und Pfeiltasten, Zahlen rechtsbündig.', words: [['Item', 'Artikel'], ['State', 'Zustand'], ['Stock', 'Bestand'], ['Desk lamp', 'Schreibtischlampe'], ['Office chair', 'Bürostuhl'], ['Filing cabinet', 'Aktenschrank'], ['Available', 'Verfügbar'], ['Low', 'Knapp'], ['Ordered', 'Bestellt'], ['Total', 'Gesamt']] },
  sortable: { name: 'Sortieren und Sammelaktionen', text: 'Sortierbar nach jeder Spalte. Aktionen für mehrere Zeilen erscheinen, sobald etwas ausgewählt ist.', words: [['selected', 'ausgewählt'], ['Mark as paid', 'Als bezahlt markieren'], ['Select all', 'Alle auswählen'], ['Invoice', 'Rechnung'], ['Customer', 'Kunde'], ['Amount', 'Betrag'], ['Studio North', 'Atelier Nord'], ['Anchor Bikes', 'Fahrrad Anker'], ['Maple Joinery', 'Tischlerei Ahorn'], ['2,210', '2.210'], ['1,156', '1.156']] },
  matrix: { name: 'Rechtematrix', text: 'Rollen als Spalten, Rechte als Zeilen.', words: [['Permission', 'Recht'], ['View orders: Reader', 'Aufträge ansehen: Lesen'], ['View orders: Editor', 'Aufträge ansehen: Bearbeiten'], ['View orders: Admin', 'Aufträge ansehen: Verwaltung'], ['Edit orders: Reader', 'Aufträge bearbeiten: Lesen'], ['Edit orders: Editor', 'Aufträge bearbeiten: Bearbeiten'], ['Edit orders: Admin', 'Aufträge bearbeiten: Verwaltung'], ['View orders', 'Aufträge ansehen'], ['Edit orders', 'Aufträge bearbeiten'], ['Reader', 'Lesen'], ['Editor', 'Bearbeiten'], ['Admin', 'Verwaltung']] },
  tiles: { name: 'Kennzahlen', text: 'Wert, Veränderung zum genannten Zeitraum und Verlauf.', words: [['New orders', 'Neue Aufträge'], ['Returns', 'Retouren'], ['+18 % vs last week', '+18 % zur Vorwoche'], ['+2 vs last week', '+2 zur Vorwoche']] },
  compare: { name: 'Vergleich', text: 'Alter und neuer Wert nebeneinander, für Freigaben und Korrekturen.', words: [['Field', 'Feld'], ['Before', 'Vorher'], ['After', 'Nachher'], ['Quantity', 'Menge'], ['Location', 'Standort']] },
  line: { name: 'Liniendiagramm', text: 'Mehrere Reihen, Lücken bei fehlenden Werten, Grenzwerte mit markiertem Bereich. Mit <code>time</code> zeigt die Achse volle Stunden, Tage oder Monate.', words: [['Temperature', 'Temperatur'], ['Office', 'Büro'], ['Archive', 'Archiv'], ['Maximum', 'Höchstwert']] },
  area: { name: 'Flächendiagramm', text: 'Eine Reihe im Zeitverlauf, beginnend bei null. Spitzen bleiben auch bei Tausenden Werten sichtbar.', words: [['Requests per day', 'Anfragen pro Tag'], ['Requests', 'Anfragen']] },
  columns: { name: 'Säulendiagramm', text: 'Gruppiert oder mit der Option <code>stacked</code> gestapelt.', words: [['Orders per day', 'Aufträge pro Tag'], ['Store', 'Filiale']] },
  bars: { name: 'Balkendiagramm', text: 'Für Rangfolgen und lange Namen.', words: [['Stock by item', 'Bestand je Artikel'], ['Desk lamp', 'Schreibtischlampe'], ['Shelf', 'Regal'], ['Office chair', 'Bürostuhl'], ['Filing cabinet', 'Aktenschrank'], ['Stock', 'Bestand']] },
  share: { name: 'Anteile', text: 'Teile eines Ganzen, für bis zu sechs Teile.', words: [['Paid 62 %, open 27 %, overdue 11 %', 'Bezahlt 62 %, offen 27 %, überfällig 11 %'], ['Paid', 'Bezahlt'], ['Open', 'Offen'], ['Overdue', 'Überfällig']] },
  heat: { name: 'Heatmap', text: 'Eine Tabelle mit Werten von 0 bis 100 als <code>--value</code>.', words: days.slice(0, 3) },
  meter: { name: 'Füllstand', text: 'Stand gegenüber einer Grenze, farbig nur bei Handlungsbedarf.', words: [['Storage', 'Speicher'], ['Backup: 82 %, soon full', 'Sicherung: 82 %, bald voll'], ['Backup', 'Sicherung']] },
  facts: { name: 'Angaben und Reiter', text: 'Datensätze werden lesend angezeigt, Felder erscheinen beim Bearbeiten.', words: [['Order', 'Auftrag'], ['Overview', 'Übersicht'], ['History', 'Verlauf'], ['Customer', 'Kunde'], ['Summer Bakery', 'Bäckerei Sommer'], ['Delivery', 'Lieferung'], ['14 January', '14. Januar'], ['Handled by', 'Bearbeitet von']] },
  people: { name: 'Personen und Schlagwörter', text: 'Initialen oder Foto, Schlagwörter auf Wunsch zum Entfernen.', words: [['Wholesale', 'Großhandel'], ['Priority', 'Priorität'], ['Remove Priority', 'Priorität entfernen']] },
  timeline: { name: 'Verlauf und Kommentare', text: 'Verlauf eines Datensatzes, neuester Eintrag zuerst.', words: [['Order shipped', 'Auftrag versendet'], ['Address corrected', 'Adresse korrigiert'], ['Order created', 'Auftrag angelegt'], ['14 Jan', '14. Jan.'], ['13 Jan', '13. Jan.'], ['12 Jan', '12. Jan.'], ['The customer has moved, new address is in the email.', 'Der Kunde ist umgezogen, die neue Adresse steht in der E-Mail.']] },
  accordion: { name: 'Aufklappbare Bereiche und Baum', text: 'Auf Basis des HTML-Elements <code>details</code>.', words: [['Delivery address', 'Lieferadresse'], ['Summer Bakery, 12 Mill Lane', 'Bäckerei Sommer, Mühlweg 12'], ['Invoice address', 'Rechnungsadresse'], ['Same as delivery address', 'Wie Lieferadresse'], ['Warehouse A', 'Lager A'], ['Aisle', 'Gang']] },
  settings: { name: 'Einstellungen', text: 'Links Name und Erklärung, rechts das Bedienelement.', words: [['Daily summary', 'Tägliche Zusammenfassung'], ['Sent at 7:00 on working days', 'Werktags um 7:00 Uhr'], ['Password', 'Passwort'], ['Changed three months ago', 'Vor drei Monaten geändert'], ['Change password', 'Passwort ändern']] },
  menu: { name: 'Menü', text: 'Öffnet per Klick oder Pfeiltaste, schließt mit Escape.', words: [['More actions', 'Weitere Aktionen'], ['Duplicate', 'Duplizieren'], ['Print', 'Drucken'], ['Ctrl P', 'Strg P'], ['Delete order', 'Auftrag löschen']] },
  paths: { name: 'Pfad, Seiten, Schritte', text: 'Zeigt, wo man ist, wie viel es gibt und was als Nächstes kommt.', words: [['Breadcrumbs', 'Pfad'], ['Sales', 'Verkauf'], ['Orders', 'Aufträge'], ['Pages', 'Seiten'], ['Back', 'Zurück'], ['Next', 'Weiter'], ['Items', 'Artikel'], ['Address', 'Adresse'], ['Review', 'Prüfen']] },
  month: { name: 'Monatskalender', text: 'Wochentage und Wochenbeginn richten sich nach der Sprache.', words: [['en-GB', 'de-DE'], ['Delivery', 'Lieferung'], ['Stocktaking', 'Inventur']] },
  schedule: { name: 'Teamplan', text: 'Personen als Zeilen, Tage als Spalten. Jeder Eintrag hat Farbe und Buchstaben.', words: [...days, ['Holiday">H', 'Urlaub">U'], ['Training">T', 'Schulung">S'], ['Remote">R', 'Homeoffice">H']] },
  band: { name: 'Hinweise', text: 'Erst was passiert ist, dann was zu tun ist.', words: [['Two items are running low. Reorder by Friday.', 'Zwei Artikel sind knapp. Bis Freitag nachbestellen.'], ['The order was not saved because the connection dropped. Your input is still here, please save again.', 'Der Auftrag wurde nicht gespeichert, die Verbindung ist unterbrochen. Ihre Eingaben sind noch da, bitte erneut speichern.']] },
  dialog: { name: 'Rückfrage', text: 'Nur für Schritte, die sich nicht zurücknehmen lassen.', words: [['Delete order 1042?', 'Auftrag 1042 löschen?'], ['The order and its items will be removed for good.', 'Der Auftrag und seine Positionen werden endgültig entfernt.'], ['Keep order', 'Auftrag behalten'], ['Delete order', 'Auftrag löschen']] },
  toast: { name: 'Meldung', text: 'Erfolge verschwinden nach 6 Sekunden, Fehler bleiben stehen.', words: [['Order saved', 'Auftrag gespeichert'], ['The customer has been notified.', 'Der Kunde wurde benachrichtigt.'], ['Close', 'Schließen']] },
  progress: { name: 'Fortschritt und Laden', text: 'Fortschritt bei bekannter Dauer, sonst Ladeanzeige oder Platzhalter.', words: [['Import: 64 of 100 rows', 'Import: 64 von 100 Zeilen'], ['Loading orders', 'Aufträge werden geladen']] },
  tooltip: { name: 'Kurzinfo und Ankündigung', text: 'Kurzinfos ergänzen, enthalten aber nichts Unverzichtbares.', words: [['Maintenance today from 18:00 to 18:30. Please save your work before.', 'Heute Wartung von 18:00 bis 18:30 Uhr. Bitte vorher speichern.'], ['Export<', 'Exportieren<'], ['Creates a CSV file with all visible rows', 'Erstellt eine CSV-Datei mit allen sichtbaren Zeilen']] },
  pagestate: { name: 'Leere Seiten und Fehlerseiten', text: 'Sagen, warum nichts da ist, und bieten den nächsten Schritt an.', words: [['No orders yet', 'Noch keine Aufträge'], ['Orders appear here as soon as they are created or imported.', 'Aufträge erscheinen hier, sobald sie angelegt oder importiert sind.'], ['Create first order', 'Ersten Auftrag anlegen']] },
  group: { name: 'Buttongruppe und Umschaltknöpfe', text: 'Zusammengehörige Aktionen in einer Gruppe. Umschaltknöpfe zeigen ihren Zustand über <code>aria-pressed</code>.', words: [['Pages', 'Seiten'], ['Previous', 'Zurück'], ['Next', 'Weiter'], ['Format', 'Formatierung'], ['Bold', 'Fett'], ['Italic', 'Kursiv'], ['Underline', 'Unterstrichen']] },
  number: { name: 'Anzahl und Einmalcode', text: 'Kleine Mengen per Button. Das Codefeld nimmt auch eingefügte Codes an.', words: [['Quantity', 'Menge'], ['Less', 'Weniger'], ['More', 'Mehr'], ['Security code', 'Sicherheitscode'], ['Digit', 'Ziffer']] },
  choices: { name: 'Auswahlkarten', text: 'Optionen mit Erklärung, für Umfragen und Einrichtungsschritte.', words: [['How should we deliver?', 'Wie sollen wir liefern?'], ['Three to five days', 'Drei bis fünf Tage'], ['Next working day', 'Nächster Werktag']] },
  appearance: { name: 'Themenwahl', text: 'Vorschau jedes Themas in seinen eigenen Farben. <code>setAppearance</code> setzt auch Akzentfarbe, Ecken, Dichte und Größe.', words: [['Theme', 'Thema'], ['Automatic', 'Automatisch'], ['Light', 'Hell'], ['Soft', 'Sanft'], ['Dim', 'Gedämpft'], ['Dark', 'Dunkel']] },
  datepicker: { name: 'Datumswahl', text: 'Kalender zum Aufklappen, für einen Tag oder mit <code>range</code> für einen Zeitraum.', words: [['Delivery date', 'Lieferdatum'], ['14 Jan 2027', '14.01.2027'], ['Choose a date', 'Datum auswählen'], ['en-GB', 'de-DE']] },
  items: { name: 'Eintragsliste', text: 'Symbol oder Person, Titel, Beschreibung und eine Aktion.', words: [['Sales', 'Verkauf'], ['Warehouse, Copenhagen', 'Lager, Kopenhagen'], ['Write message', 'Nachricht schreiben']] },
  prose: { name: 'Fließtext', text: 'Überschriften, Listen, Zitate und Links in längeren Texten.', words: [['Returns', 'Rückgabe'], ['Items can be returned within', 'Artikel können innerhalb von'], ['30 days', '30 Tagen'], ['. The <', ' zurückgegeben werden. Das <'], ['return form', 'Rückgabeformular'], [' is part of every delivery.', ' liegt jeder Lieferung bei.'], ['Unused items in the original packaging', 'Unbenutzte Artikel in der Originalverpackung'], ['Proof of purchase', 'Kaufbeleg'], ['Refunds are paid within five working days.', 'Die Erstattung erfolgt innerhalb von fünf Werktagen.']] },
  codeblock: { name: 'Codeblock', text: 'Vorformatierter Text mit Button zum Kopieren.', words: [['orders.csv', 'auftraege.csv'], ['Copy', 'Kopieren'], ['number;customer;amount\n1042;Summer Bakery;1840.00\n1041;Lakeview Hotel;6325.50', 'nummer;kunde;betrag\n1042;Bäckerei Sommer;1840,00\n1041;Hotel Seeblick;6325,50']] },
  carousel: { name: 'Karussell', text: 'Bewegt sich per Wischen, Mausrad und Button. Die Breite setzt <code>--mc-slide</code>.', words: [['Locations', 'Standorte'], ['Slides', 'Karten'], ['Copenhagen', 'Kopenhagen'], ['Open orders', 'Offene Aufträge'], ['Back', 'Zurück'], ['Next', 'Weiter'], ["of'", "von'"]] },
  layout: { name: 'Verstellbare Bereiche', text: 'Die Trennlinie lässt sich ziehen oder mit den Pfeiltasten bewegen. Lange Inhalte scrollen im Bereich.', words: [['Orders', 'Aufträge'], ['Order', 'Auftrag'], ['Resize', 'Breite ändern'], ['Summer Bakery', 'Bäckerei Sommer']] },
  messages: { name: 'Nachrichten', text: 'Unterhaltung mit Datum, Anhang und Eingabe. <code>followEnd</code> hält die neueste Nachricht im Blick.', words: [['Conversation', 'Unterhaltung'], ['Today', 'Heute'], ['The delivery note for order 1042 is missing. Can you send it again?', 'Der Lieferschein zu Auftrag 1042 fehlt. Kannst du ihn noch einmal schicken?'], ['Of course, here it is.', 'Klar, hier ist er.'], ['delivery-note-1042.pdf', 'lieferschein-1042.pdf'], ['Message', 'Nachricht'], ['Write a message', 'Nachricht schreiben'], ['Send', 'Senden']] },
  trace: { name: 'Schritte eines automatischen Ablaufs', text: 'Was gelaufen ist, mit welchem Ergebnis und wie lange es gedauert hat.', words: [['Read file', 'Datei lesen'], ['0.4 s', '0,4 s'], ['Check rows', 'Zeilen prüfen'], ['1.2 s', '1,2 s'], ['100 rows checked, 2 without a customer number.', '100 Zeilen geprüft, 2 ohne Kundennummer.'], ['Import orders', 'Aufträge importieren'], ['Running', 'Läuft']] },
  menubar: { name: 'Menüleiste', text: 'Für Anwendungen mit vielen Befehlen. Pfeiltasten wechseln zwischen den Menüs.', words: [['Order', 'Auftrag'], ['File', 'Datei'], ['New order', 'Neuer Auftrag'], ['Import', 'Importieren'], ['Print', 'Drucken'], ['Edit', 'Bearbeiten'], ['Undo', 'Rückgängig'], ['Duplicate', 'Duplizieren'], ['View', 'Ansicht'], ['Larger rows', 'Größere Zeilen'], ['Hide navigation', 'Navigation ausblenden']] },
  navmenu: { name: 'Navigation mit Auswahlfeld', text: 'Links mit kurzer Beschreibung, aus der Kopfzeile geöffnet.', words: [['Areas', 'Bereiche'], ['Sales', 'Verkauf'], ['Warehouse', 'Lager'], ['Reports', 'Berichte'], ['Orders', 'Aufträge'], ['Create, change and ship orders', 'Aufträge anlegen, ändern und versenden'], ['Invoices', 'Rechnungen'], ['Open and paid invoices', 'Offene und bezahlte Rechnungen']] },
  contextmenu: { name: 'Kontextmenü', text: 'Rechtsklick, langes Drücken oder Menütaste. Dieselben Aktionen gehören auch an eine sichtbare Stelle.', words: [['Right click here', 'Hier mit rechts klicken'], ['Order', 'Auftrag'], ['Open', 'Öffnen'], ['Duplicate', 'Duplizieren'], ['Delete order', 'Auftrag löschen']] },
  command: { name: 'Befehlspalette', text: 'Suche nach Seiten und Aktionen. Öffnet mit Strg K oder Cmd K.', words: [['Search', 'Suchen'], ['Ctrl K', 'Strg K'], ['Find a page or an action', 'Seite oder Aktion suchen'], ['Results', 'Ergebnisse'], ['Pages', 'Seiten'], ['Orders', 'Aufträge'], ['Invoices', 'Rechnungen'], ['Actions', 'Aktionen'], ['Create order', 'Auftrag anlegen'], ['Change theme', 'Thema wechseln'], ['No results', 'Keine Ergebnisse']] },
  kanban: { name: 'Kanban-Board', text: 'Karten lassen sich ziehen. Mit der Tastatur: Leertaste nimmt auf und legt ab, Pfeiltasten verschieben, Escape bricht ab.', words: [['Open', 'Offen'], ['In progress', 'In Arbeit'], ['Done', 'Erledigt'], ['Check delivery address', 'Lieferadresse prüfen'], ['Reorder desk lamps', 'Lampen nachbestellen'], ['Call Lakeview Hotel', 'Hotel Seeblick anrufen'], ['Prepare stocktaking', 'Inventur vorbereiten'], ['Correct invoice', 'Rechnung korrigieren'], ['Ship order', 'Auftrag versenden'], ['Order 10', 'Auftrag 10'], ['Warehouse', 'Lager'], ['Invoice', 'Rechnung']] },
  gantt: { name: 'Gantt-Diagramm', text: 'Aufgaben im Zeitverlauf. <code>--start</code> und <code>--span</code> bestimmen die Lage, <code>--value</code> den Fortschritt.', words: [['Project plan', 'Projektplan'], ['Task', 'Aufgabe'], ['W ', 'KW '], ['Planning', 'Planung'], ['Done', 'Fertig'], ['Construction', 'Umsetzung'], ['Acceptance', 'Abnahme'], ['Week 7 to 8', 'KW 7 bis 8']] },
  popover: { name: 'Popover und Infokarte', text: 'Ein Popover öffnet per Klick. Eine Infokarte erscheint beim Zeigen und ergänzt nur Details.', words: [['State', 'Zustand'], ['Open', 'Offen'], ['Shipped', 'Versendet'], ['Sales, Berlin. Available until 17:00.', 'Verkauf, Berlin. Erreichbar bis 17:00 Uhr.']] },
  sheet: { name: 'Seitenfenster', text: 'Ein Dialog am Rand des Fensters. <code>mc-sheet--start</code> öffnet auf der anderen Seite, <code>mc-sheet--bottom</code> von unten.', words: [['Open sheet', 'Seitlich öffnen'], ['Open drawer', 'Von unten öffnen'], ['Order 1042', 'Auftrag 1042'], ['Delivery to Summer Bakery on 14 January.', 'Lieferung an Bäckerei Sommer am 14. Januar.'], ['Share order', 'Auftrag teilen'], ['Send the order to a colleague.', 'Auftrag an das Team weitergeben.'], ['Close', 'Schließen']] },
};

export const groups = {
  charts: { de: 'Diagramme', en: 'Charts' },
  data: { de: 'Tabellen und Daten', en: 'Tables and data' },
  forms: { de: 'Formulare', en: 'Forms' },
  planning: { de: 'Kalender und Planung', en: 'Calendar and planning' },
  navigation: { de: 'Navigation', en: 'Navigation' },
  content: { de: 'Inhalte', en: 'Content' },
  feedback: { de: 'Rückmeldungen', en: 'Feedback' },
};

// Beide Listen müssen vollständig sein, sonst bricht der Build ab statt englische Reste zu zeigen.
function german(id: string, parts: string[], words: Words) {
  let out = parts;
  for (const [from, to] of words) {
    // nur Text, Attributwerte und Zeichenketten ersetzen, keine Klassen oder IDs
    const next = out.map((p) => ['>', '"', '> ', "'", ': "'].reduce((s, a) => s.split(a + from).join(a + to), p));
    if (next.join() === out.join()) throw new Error(`Mercy UI: „${from}“ steht nicht im Beispiel „${id}“`);
    out = next;
  }
  return out;
}

const variant = (html: string, js = '') => ({ html, js, code: js ? `${html}\n\n<script type="module">\n${js.replace(/^/gm, '  ')}\n</script>` : html });

export const examples = source.map((e: { id: string; group: string; name: string; text: string; html: string; js?: string }) => {
  const d = de[e.id];
  if (!d || !(e.group in groups)) throw new Error(`Mercy UI: „${e.id}“ fehlt in mercyExamples.ts`);
  const [html, js] = german(e.id, [e.html, e.js ?? ''], d.words);
  const local = js.replace(/((?:line|bar)Chart\(.*\{\n)/, "$1  locale: 'de-DE',\n  tableLabel: 'Daten anzeigen',\n");
  return { id: e.id, group: e.group, name: { de: d.name, en: e.name }, text: { de: d.text, en: e.text }, de: variant(html, local), en: variant(e.html, e.js) };
});

// Die Vorschau führt genau den gezeigten Code aus, jedes Beispiel nur in seinem eigenen Bereich.
export function previewScript(locale: 'de' | 'en') {
  const names = new Map<string, Set<string>>();
  const blocks = examples.filter((e) => e[locale].js && !['toast', 'dialog', 'appearance'].includes(e.id)).map((e) => {
    const body = e[locale].js.replace(/import \{ (.+?) \} from '\.\/(.+?)';\n/g, (_, list: string, file: string) => {
      list.split(', ').forEach((n) => names.set(file, (names.get(file) ?? new Set()).add(n)));
      return '';
    }).replace(/, \([^()]*\) => console\.log\([^\n]*\)\);$/gm, ');').replace(/\(\{[^}]*\}\) => console\.log\([^\n]*\)\)/g, ')');
    return `{ const document = stage('${e.id}');\n${body.replaceAll('console.log', 'void ')}\n}`;
  });
  const imports = [...names].map(([file, list]) => `import { ${[...list].join(', ')} } from '/mercy-ui/${file}?v=32e9124e';`);
  return `${imports.join('\n')}\nconst stage = (id) => document.querySelector('.mercy-stage--' + id);\n${blocks.join('\n')}`;
}
