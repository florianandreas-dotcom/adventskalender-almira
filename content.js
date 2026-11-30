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
//  {typ:"foto",      src:"assets/photos/x.jpg", text:"Bildunterschrift", drehung:-2, verdeckt:true (erst nach Antippen sichtbar)}
//  {typ:"galerie",   fotos:[{src:"...", text:"..."}, ...]}
//  {typ:"video",     src:"assets/videos/x.mp4", poster:"optional.jpg"}
//  {typ:"audio",     src:"assets/audio/x.mp3", text:"Beschriftung"}
//  {typ:"gutschein", titel:"...", text:"...", hinweis:"optional"}
//  {typ:"raetsel",   frage:"...", antworten:["lösung1","lösung2"], tipp:"...", loesung:"Text bei richtiger Antwort"}
//  {typ:"aufgabe",   text:"...", schritte:["...","..."], fertig:"Text, wenn alles erledigt"}
//  {typ:"aufdecken", knopf:"Klick mich", text:"Versteckte Überraschung"}

const TUERCHEN = {
  // ---- BEISPIELE: ersetzen oder löschen ----
  1: { titel: "Es ersts Hallo", inhalt: [
      { typ: "brief", signatur: "Wünsch dir en schöne Tag hüt, i love you", text: "Liebi Almira,\n\nHüt gaht s erste vo 24 Türli uf. Du wirsch die nächste 24 Täg jede Tag es Türli chöne öffne und dich überrasche lah, was sich dehinder verbirgt. Mir isch die Idee während de letzte Täg in Thailand cho, dir so öpis z mache. Und woni d Idee gha han, isch mir es paar Täg später bewusst worde, dass du wohl s gliche für mich am mache bisch 🙂 Etz hemmer also beidi öpis, womer jede Tag dörfed anenand denke.\n\nIch han eusi Bilder duregluegt, und das isch glaub s erste gmeinsame Video wo vo eus existiert. Unglaublich, was mit dem Aff sit dete erlebt hesch oder 😂" },
      { typ: "video", src: "assets/videos/tuerli1.MP4" } ] },
  2: { titel: "Uf Abwege", inhalt: [
      { typ: "brief", signatur: false, text: "Öpis, wo ich so toll a dir finde, isch dini Energie und din Entdecker-Drang. Ich liebs, mit dir uf Abwege z grate. Mir selber mach ich scho chli Gedanke, ob das no okay isch, was mer grad mached, oder ob s nöd vilicht gfährlich wird. Aber du bisch nöd z stoppe, bevor mer am Ziel sind. Es het ja schliesslich chlini Weg-Markierige, es mues ja scho zu irgend emne Ort füehre, oder?\n\nWeisch, um wele Ort sichs handlet?" },
      { typ: "foto", src: "assets/photos/tuerli2.jpg", text: "", verdeckt: true } ] },
  3: { titel: "Es Gschänk für spöter", inhalt: [
      { typ: "gutschein", titel: "En Znacht nach Wahl", text: "Du wählsch – ich choche.\n\nUnd demit de Guetschii öpis Bsunderigs isch, tue ich nöd nur choche (was ich ja wahrschinlich au suscht wür 😅), sondern kümmere mich au ums Ambiente und de Abwasch.", hinweis: "Ihlösbar für de nächsti Tag.", abschluss: "Gnüss din Tag, Love youu ❤️" } ] },
  4: { titel: "Wie guet kennsch mich?", inhalt: [
      { typ: "rangliste", frage: "Schätz mal: A wellne 4 Ort isch Sex für mich am beschte gsi? Bring sie i die richtig Reihenfolg – vo Platz 1 bis 4.",
        orte: ["Hostel in Kampot", "Whitsunday", "Nong Khiaw – Everest", "Züri – i de WG"],
        reihenfolge: ["Nong Khiaw – Everest", "Whitsunday", "Züri – i de WG", "Hostel in Kampot"],
        loesung: "Richtig, ergänzemer die Liste de Winter um es paar interessanti Ort? 🔥" } ] },
  5: { titel: "Für dich ❤️", inhalt: [
      { typ: "memo", src: "assets/audio/Hauptstrasse.m4a",
        titel: "Für dich ❤️",
        text: "Es git Sache womer lieber seit als schribt.",
        knopf: "Memo abspiele",
        abschluss: "Gnüss din hütige Tag ❤️" } ] },
  6: { titel: "Christmas Challenge 🎄", inhalt: [
      { typ: "aufgabe", text: "Hüt hesch 3 chliini Missione z'erledige! 🎅\nJedi erledigti Mission dörfsch abhake 😘", schritte: [
        "Find Santa! 🎅 Suech en Wiehnachtsmaa und mach es Föteli mit ihm. Bonus, wenn er extra für dich posiert! 😁 📸 Föteli als Bewis a mich schicke.",
        "Christmas Treat 🍪 Bsorg der es feins Wiehnachtsgebäck. Ob Guetzli, Lebkueche oder öppis anders isch glich, hauptsach wiehnachtlich! 📸 Föteli als Bewis a mich schicke.",
        "Christmas Lights ✨ Find die schönschti Wiehnachtsbelüchtig i dinere Umgebig und halt sie uf eme Föteli fescht. 📸 Föteli als Bewis a mich schicke."
      ], fertig: "Alli 3 Missione gschafft! 🏆🎄" }
    ] },

  9: { titel: "Weisch no?", inhalt: [
      { typ: "quiz", intro: "Wie guet kennsch du euse Chatverlauf? Drü Frage, nume e Antwort stimmt.", fragen: [
        { frage: "Ich bi dir en Falafel go hole und han dich gfrögt «Mit was wetsch?» Was hesch du gantwortet?", antworten: ["Falafelbox mit Salat, Tomate und Cocktailsauce", "Falafel im Fladebrot mit scharfer Sauce", "Nume Pommes mit Mayo", "Falafelbox mit Hummus und Chnoblauchsauce"], richtig: 0, feedback: "Richtig! abartig troche 🙂" },
        { frage: "Ich bi vor dim Huus gstande und han dir gschribe, du söllsch abechoo. Wie han ich s formuliert?", antworten: ["Kommen sie runter", "Chumm abe, ich frür", "Stahn vor der Tür", "Mach uf, ich bi da"], richtig: 0, feedback: "Genau, ganz formell 😂" },
        { frage: "Ich han dini Wohnig über de Bar mit ere Serie vergliche und gseit «Life goal». Mit welere?", antworten: ["How I Met Your Mother", "Friends", "The Office", "Gilmore Girls"], richtig: 0, feedback: "Richtig, Life goal ♥" }
      ], falsch: "Nöd ganz, probiers nomal.", fertig: "Alles richtig! Du hesch es guets Gedächtnis ♥" }
    ] },
  24: { titel: "Es grosses Finale", inhalt: [ { typ: "text", text: "Das Finale chunnt no…" } ] }
};
