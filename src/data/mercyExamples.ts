// Bausteine der Seite /mercy-ui: englisch aus dem Mercy-UI-Repo, hier die deutsche Fassung dazu.
import source from './mercyExamples.json';

const de: Record<string, { name: string; text: string; words: [string, string][] }> = {
  button: { name: 'Buttons', text: 'Eine Hauptaktion je Bereich. Der Text benennt die Aktion.', words: [['Save order', 'Auftrag speichern'], ['Create copy', 'Kopie anlegen'], ['Discard', 'Verwerfen'], ['Delete order', 'Auftrag löschen']] },
  form: { name: 'Formular', text: 'Beschriftung über dem Feld, Fehlermeldung direkt am Feld.', words: [['Summer Bakery', 'Bäckerei Sommer'], ['Customer', 'Kunde'], ['Quantity', 'Menge'], ['Enter at least 1.', 'Mindestens 1 eintragen.'], ['Notify the customer by email', 'Kunde per E-Mail benachrichtigen']] },
  combobox: { name: 'Suchbare Auswahl', text: 'Für lange Listen. Tippen filtert, Pfeiltasten wählen, Escape schließt.', words: [['Location', 'Standort'], ['No match. Try another spelling.', 'Kein Treffer.'], ['Copenhagen', 'Kopenhagen']] },
  state: { name: 'Zustände', text: 'Punkt und Wort. Nur Warnung und Fehler sind hinterlegt.', words: [['Draft', 'Entwurf'], ['In progress', 'In Arbeit'], ['Shipped', 'Versendet'], ['Waiting for stock', 'Wartet auf Ware'], ['Address missing', 'Adresse fehlt']] },
  table: { name: 'Tabelle', text: 'Zeilenauswahl mit Maus und Pfeiltasten, Zahlen rechtsbündig.', words: [['Item', 'Artikel'], ['State', 'Zustand'], ['Stock', 'Bestand'], ['Desk lamp', 'Schreibtischlampe'], ['Office chair', 'Bürostuhl'], ['Filing cabinet', 'Aktenschrank'], ['Available', 'Verfügbar'], ['Low', 'Knapp'], ['Ordered', 'Bestellt'], ['Total', 'Gesamt']] },
  band: { name: 'Hinweise', text: 'Erst was passiert ist, dann was zu tun ist.', words: [['Two items are running low. Reorder by Friday.', 'Zwei Artikel sind knapp. Bis Freitag nachbestellen.'], ['The order was not saved because the connection dropped. Your input is still here, please save again.', 'Der Auftrag wurde nicht gespeichert, die Verbindung ist unterbrochen. Ihre Eingaben sind noch da, bitte erneut speichern.']] },
  facts: { name: 'Angaben und Reiter', text: 'Datensätze werden lesend angezeigt, Felder erscheinen beim Bearbeiten.', words: [['Order', 'Auftrag'], ['Overview', 'Übersicht'], ['History', 'Verlauf'], ['Customer', 'Kunde'], ['Summer Bakery', 'Bäckerei Sommer'], ['Delivery', 'Lieferung'], ['14 January', '14. Januar'], ['Handled by', 'Bearbeitet von']] },
  dialog: { name: 'Rückfrage', text: 'Nur für Schritte, die sich nicht zurücknehmen lassen.', words: [['Delete order 1042?', 'Auftrag 1042 löschen?'], ['The order and its items will be removed for good.', 'Der Auftrag und seine Positionen werden endgültig entfernt.'], ['Keep order', 'Auftrag behalten'], ['Delete order', 'Auftrag löschen']] },
};

export const examples = source.map((e) => {
  const d = de[e.id];
  if (!d) throw new Error(`Mercy UI: deutsche Fassung für „${e.id}“ fehlt in mercyExamples.ts`);
  let html = e.html;
  for (const [from, to] of d.words) {
    // nur Text und Attributwerte ersetzen, keine Klassen oder IDs
    const next = html.split(`>${from}`).join(`>${to}`).split(`"${from}"`).join(`"${to}"`).split(`> ${from}`).join(`> ${to}`);
    if (next === html) throw new Error(`Mercy UI: „${from}“ steht nicht mehr im Beispiel „${e.id}“`);
    html = next;
  }
  return { id: e.id, name: { de: d.name, en: e.name }, text: { de: d.text, en: e.text }, html: { de: html, en: e.html } };
});
