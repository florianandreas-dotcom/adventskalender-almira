// =====================================================================
// HIER befüllst du den Kalender. Das ist die einzige Datei, die du ändern musst.
// Bilder/Audio/Video kommen in den Ordner assets/ und werden hier verlinkt.
// =====================================================================
const CONFIG = {
  jahr: 2026,
  zeitzone: "Australia/Perth",          // Türchen öffnen um 00:00 Perth-Zeit
  titel: "Adventskalender für Almira",
  untertitel: "24 Täg voller chliner Überraschige",
  gruss: "Liebi Almira,\nau wenn mir de Dezember nöd zeme sind, bin ich jede Tag es bitzli bi dir. Mach s Türli uf wenn d Ziit hesch ♥",
  signatur: "Vo de Schwiz nach Australie - din Flo",
  heldFoto: "assets/photos/hero.jpg"    // optional; fehlt die Datei, wird nichts angezeigt
};

// Verfügbare Bausteine (beliebig kombinierbar, in beliebiger Reihenfolge):
//  {typ:"text",      text:"..."}
//  {typ:"brief",     text:"...", signatur:"optional"}
//  {typ:"foto",      src:"assets/photos/x.jpg", text:"Bildunterschrift", drehung:-2}
//  {typ:"galerie",   fotos:[{src:"...", text:"..."}, ...]}
//  {typ:"video",     src:"assets/videos/x.mp4", poster:"optional.jpg"}
//  {typ:"audio",     src:"assets/audio/x.mp3", text:"Beschriftung"}
//  {typ:"gutschein", titel:"...", text:"...", hinweis:"optional"}
//  {typ:"raetsel",   frage:"...", antworten:["lösung1","lösung2"], tipp:"...", loesung:"Text bei richtiger Antwort"}
//  {typ:"aufgabe",   text:"...", schritte:["...","..."], fertig:"Text, wenn alles erledigt"}
//  {typ:"aufdecken", knopf:"Klick mich", text:"Versteckte Überraschung"}

const TUERCHEN = {
  // ---- BEISPIELE: ersetzen oder löschen ----
  1: { titel: "Es erschts Hallo", inhalt: [
      { typ: "brief", text: "Liebi Almira,\n\nda chunnt dä erscht Brief. Ersetz mi eifach mit dim eigete Text." },
      { typ: "foto", src: "assets/photos/beispiel1.jpg", text: "Üses erschte Foti" } ] },
  2: { titel: "Es chlises Rätsel", inhalt: [
      { typ: "raetsel", frage: "Wo hämmer üs zum erschte Mal troffe?", antworten: ["bern", "zürich"], tipp: "Es isch e Stadt.", loesung: "Genau! 🤍" } ] },
  3: { titel: "Es Gschänk für spöter", inhalt: [
      { typ: "gutschein", titel: "Ein Znacht nach Wahl", text: "Ich choche, du wählsch." } ] },
  4: { titel: "Erinnerige", inhalt: [
      { typ: "galerie", fotos: [{ src: "assets/photos/a.jpg", text: "A" }, { src: "assets/photos/b.jpg", text: "B" }] } ] },
  5: { titel: "Ghör mi a", inhalt: [
      { typ: "audio", src: "assets/audio/beispiel.mp3", text: "Es paar Wort nur für dich" } ] },
  6: { titel: "Nikolaus", inhalt: [
      { typ: "aufgabe", text: "Es Nikolaus-Ufgab:", schritte: ["Mach der en Tee", "Schriib mir en Nachricht"], fertig: "Super gmacht! 🎅" },
      { typ: "aufdecken", knopf: "Klick mich", text: "Überraschig!" } ] },
  24: { titel: "Es grosses Finale", inhalt: [ { typ: "text", text: "Das Finale chunnt no…" } ] }
};
