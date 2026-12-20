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
//  {typ:"zeitstrahl", intro:"...", momente:[{src:"assets/photos/x.jpg", datum:"15. März", titel:"Ort", text:"..."}]}
//  {typ:"awards", intro:"...", knopf:"...", gewinnerin:"...", schluss:"...", awards:[{titel:"...", zahl:123, text:"...", gegen:true}]}
//  {typ:"memory", intro:"...", zaehler:"Züg", schluss:"...", paare:[{src:"assets/photos/x.jpg", name:"...", ort:"...", datum:"..."}]}
//  {typ:"wegmarken", titel:"...", knopf:"Wegmarkierig", src:"assets/photos/x.jpg", hinweise:["...","...","..."]}
//  {typ:"erinnerungen", intro:"...", knopf:"...", leer:"...", stempel:"BEWEISFOTO", orte:[{platz:1, ort:"...", foto:"assets/photos/x.jpg oder leer", text:"..."}]}
//  {typ:"wunschliste", intro:"...", knopf:"...", danach:"...", orte:["...","..."]}
//  (Türchen-Option reset:true = Türchen startet bei jedem Öffnen von vorne)
//  (Türchen-Option look:"geheim" = dunkler Look mit Stempeln)
//  {typ:"code", titel:"...", hinweis:"...", frage:"...", richtig:"...", antworten:["...","..."], falsch:"...", ok:"..."}  (sperrt den Rest des Türchens bis zur richtigen Antwort)
//  {typ:"duoder", intro:"...", namen:["Flo","Almira"], weiter:"...", ende:"...", gleich:"...", nichtgleich:"...", legende:"...", auswertung:{titel:"...", listenTitel:"...", stufen:[{ab:13,text:"..."},{ab:0,text:"..."}]}, fragen:[{frage:"...", antwort:"Flo"}]}
//  {typ:"schallplatte", src:"assets/audio/x.m4a", etikett:"Titel · Untertitel", knopf:"Abspile", pause:"Pause", schluss:"..."}
//  {typ:"anruf", src:"assets/audio/x.m4a", name:"Flo", sub:"mobile", knopf:"Annehmen", ablehnen:"Ablehnen", text:"Zeile nach dem Anruf", abschluss:"..."}
//  {typ:"zahlen", untertitel:"...", karten:[{zahl:123 oder live:"JJJJ-MM-TT" oder teile:[1,2,3], text:"...", extra:"optional", gold:true}]}
//  {typ:"captcha", kopf:"…png", bilder:[6 Bilder], intro, checkLabel, dodge:[3 Texte], fragen:[{frage, falsch, spinne:Index, treffer}], bestaetige, ueberspringe, skipMsg, slider:{aufforderung,falsch}, hilfe:{knopf,msg}, ergebnis:{titel,unter,knopf}, zaehler, naechstes, schluss}
//  {typ:"daneglas", intro:"...", knopf:"Zettel ziehe", zaehler:"zoge", ende:"...", zettel:["Satz 1","Satz 2"]}
//  {typ:"unterwasser", intro:"...", foto:"...", fotoText:"...", uebergang:"...", geschenk:"...", bild:"...", tipp:"...", schluss:"..."}  (Türchen-Option look:"uwelt" = Unterwasser-Look)
//  {typ:"dobble", intro, rundeText, rekordText, startKnopf, ergebnisTitel, gesamtzeit, neuerRekord, ersterRekord, nochmal, infoKnopf, infoTitel, zurueck, symbole:[31 x {name,bild,text}]}  (genau 31 Symbole, 6 pro Karte)
//  {typ:"aufdecken", knopf:"Klick mich", text:"Versteckte Überraschung"}

const TUERCHEN = {
  // ---- BEISPIELE: ersetzen oder löschen ----
  1: { titel: "Es ersts Hallo", inhalt: [
      { typ: "brief", signatur: "Wünsch dir en schöne Tag hüt, i love you", text: "Liebi Almira,\n\nHüt gaht s erste vo 24 Türli uf. Du wirsch die nächste 24 Täg jede Tag es Türli chöne öffne und dich überrasche lah, was sich dehinder verbirgt. Mir isch die Idee während de letzte Täg in Thailand cho, dir so öpis z mache. Und woni d Idee gha han, isch mir es paar Täg später bewusst worde, dass du wohl s gliche für mich am mache bisch 🙂 Etz hemmer also beidi öpis, womer jede Tag dörfed anenand denke.\n\nIch han eusi Bilder duregluegt, und das isch glaub s erste gmeinsame Video wo vo eus existiert. Unglaublich, was mit dem Aff sit dete erlebt hesch oder 😂" },
      { typ: "video", src: "assets/videos/tuerli1.MP4" } ] },
  2: { titel: "Euses Tierli-Memory", inhalt: [
    { typ: "brief", signatur: false, text: "Hello my Love, extra für de hüttig Tag han ich immer alli Tier fotografiert, wo mir zäme gseh hend. Bi jedem han ich dänkt: Das zeig ich dir mal. Findsch alli Päärli?" },
    { typ: "memory", intro: "", zaehler: "Züg", schluss: "Alli Päärli gfunde, so wie mir zwei zäme ghöred. ♥", paare: [
      { src: "assets/photos/tuerli2_1.jpg", name: "Wallaby", ort: "Cape Hillsborough", datum: "14. Juni" },
      { src: "assets/photos/tuerli2_2.jpg", name: "Povel", ort: "Noosa River", datum: "26. Juni" },
      { src: "assets/photos/tuerli2_3.jpg", name: "Kuh", ort: "Kambodscha", datum: "2. November" },
      { src: "assets/photos/tuerli2_4.jpg", name: "Einsiedlerkrebs", ort: "Koh Kood", datum: "11. November" },
      { src: "assets/photos/tuerli2_5.jpg", name: "Schildkröte", ort: "Koh Chang", datum: "16. November" },
      { src: "assets/photos/tuerli2_6.jpg", name: "Riesefrosch", ort: "Kepayang Besar Cave", datum: "12. September" },
      { src: "assets/photos/tuerli2_7.jpg", name: "Schnabeltier", ort: "Eungella", datum: "19. Juni" },
      { src: "assets/photos/tuerli2_8.jpg", name: "Mekong Flussdelfine", ort: "Kratie", datum: "26. Oktober" }
    ] }
  ] },
  3: { titel: "Es Gschänk für spöter", inhalt: [
      { typ: "gutschein", titel: "En Znacht nach Wahl", text: "Du wählsch – ich choche.\n\nUnd demit de Guetschii öpis Bsunderigs isch, tue ich nöd nur choche (was ich ja wahrschinlich au suscht wür 😅), sondern kümmere mich au ums Ambiente und de Abwasch.", hinweis: "Ihlösbar für de nächsti Tag.", abschluss: "Gnüss din Tag, Love youu ❤️" } ] },
  4: { titel: "Wie guet kennsch mich?", look: "geheim", reset: true, inhalt: [
    { typ: "code", titel: "Zugangscode", hinweis: "Nur für Almiras Auge. Beantworte d Frog, um s Türli z öffne.",
      frage: "Was han ich zu dir imene intime Moment mal gseit?", richtig: "Du dummi Sau",
      antworten: ["Du dummi Sau", "Ich han dich so unglaublich gern.", "Du bisch s Schönschte, wo mir passiert isch.", "Bliib bi mir, für immer."],
      falsch: "Falsche Code. Probier s nomal.", ok: "Code akzeptiert. Willkomme." },
    { typ: "rangliste", frage: "Schätz mal: A wellne 4 Ort isch Sex für mich am beschte gsi? Bring sie i die richtig Reihenfolg – vo Platz 1 bis 4.",
        orte: ["Hostel in Kampot", "Whitsunday", "Nong Khiaw – Everest", "Züri – i de WG"],
        reihenfolge: ["Nong Khiaw – Everest", "Whitsunday", "Züri – i de WG", "Hostel in Kampot"],
        loesung: "Richtig, ergänzemer die Liste de Winter um es paar interessanti Ort? 🔥" },
    { typ: "erinnerungen", intro: "Beweisfotos, nur für de Gebruuch vo de Almira.", knopf: "Nächschti Erinnerig", leer: "Kei Foti, nur Erinnerig.", stempel: "BEWEISFOTO", orte: [
        { platz: 4, ort: "Hostel in Kampot", foto: "", text: "Ich glaub, wieso ich das ufschriebe han, isch, wills au en öffentliche Ort gsii isch, wo jeder Ziit öper het chöne dur d Tüüre cho. Das het mir gfalle." },
        { platz: 3, ort: "Züri – i de WG", foto: "", text: "Unglaublich emotionale Sex gsii, womer eus soo näch hend welle sii. Es letzts Mal Sex für e langi Ziit." },
        { platz: 2, ort: "Whitsunday", foto: "assets/photos/tuerli4_whitsunday.jpg", text: "Das isch wohl de schönsti Ort gsii, womer bis jetzt zeme Sex gha hend. Mit dene Farbe vom Wasser und Strand. Und denn die Kajakfahrer. Was für e schöni Erinnerig." },
        { platz: 1, ort: "Nong Khiaw – Everest", foto: "assets/photos/tuerli4_nongkhiaw.jpg", text: "Direkt unterem Sternehimmel mit Blick uf das herzige Dörfli abe, unfassbare Moment!" }
    ] },
    { typ: "wunschliste", intro: "Für de Winter hani no e chlini Liste. Tipp a, wo du Luscht druf hesch.", knopf: "Das sind mini Favorite", danach: "Kommunizier mir dini Favorite, ich lueg für de Rest.",
      orte: ["Irgendwo zmitzt im Schnee", "Cinema Top Bar", "Salon Rouge", "I de Sauna", "Im Zauberwald", "Irgendwo inere Berghütte"] }
  ] },
  5: { titel: "Für dich ❤️", inhalt: [
    { typ: "anruf", src: "assets/audio/Hauptstrasse.m4a", name: "Florian Stoller Cinema", sub: "mobile", knopf: "Annehmen", ablehnen: "Ablehnen",
      text: "Es git Sache womer lieber seit als schribt.", abschluss: "Gnüss din hütige Tag ❤️" } ] },
  6: { titel: "Christmas Challenge 🎄", inhalt: [
      { typ: "aufgabe", text: "Hüt hesch 3 chliini Missione z'erledige! 🎅\nJedi erledigti Mission dörfsch abhake 😘", schritte: [
        "Find Santa! 🎅 Suech en Wiehnachtsmaa und mach es Föteli mit ihm. Bonus, wenn er extra für dich posiert! 😁 📸 Föteli als Bewis a mich schicke.",
        "Christmas Treat 🍪 Bsorg der es feins Wiehnachtsgebäck. Ob Guetzli, Lebkueche oder öppis anders isch glich, hauptsach wiehnachtlich! 📸 Föteli als Bewis a mich schicke.",
        "Christmas Lights ✨ Find die schönschti Wiehnachtsbelüchtig i dinere Umgebig und halt sie uf eme Föteli fescht. 📸 Föteli als Bewis a mich schicke."
      ], fertig: "Alli 3 Missione gschafft! 🏆🎄" }
    ] },


  7: { titel: "10 Sache, wo ich a dir liebe ❤️", inhalt: [
    { typ: "siegel", punkte: [
      { titel: "Din Muet für Neus", text: "Ich finds schön z gseh wie of du dich uf öpis neus ihlahsch. Du blibsch offe für Abentüür, probiersch Sache uns und hesch kei Angst, au mal öpis unbekannts z erlebe" },
      { titel: "Dini Zärtlichkeit und Berüehrige", text: "Ich lieb dini Art, mir Nächi zgeh. Dini Umarmige, Berüehrige und die chline Momänt, wo du mir zeigsch, dass du da bisch." },
      { titel: "Dini Stärchi im Umgang mit fremde Mensche", text: "Ich bewundere, wie unkompliziert und selbstbewusst du uf fremdi Lüüt zuegahsch. Du chasch mit ganz unterschiedliche Mensche umgah und findsch fascht immer en Zugang." },
      { titel: "Dini Unkompliziertheit", text: "Mit dir muess nöd immer alles plant oder perfekt sii. Ich finds schön, dass mer spontan sii, Sache eifach mache und s Läbe neh chönd, wies chunnt." },
      { titel: "Dini Energie", text: "Du bringsch so viel Energie mit. Du hesch Lust, öppis zerlebe, bisch aktiv und bringsch Bewegig is Läbe. Das steckt aa." },
      { titel: "Dis Interesse a de Welt", text: "Ich finds schön, wie interessiert du a de Welt bisch. Du wetsch Sache verstah, Neus entdecke und bisch neugierig uf das, was um dich ume passiert." },
      { titel: "Din Humor", text: "Ich lieb din Humor und dass du mich immer wieder zum Lache bringsch. Mit dir wirds eigentlich nie langwiilig und ich cha au über die dümmste Sache mit dir lache." },
      { titel: "Dini ehrlichi Art", text: "Ich schätze, dass du seisch, was du dänksch. Du verstellsch dich nöd und ich weiss bi dir, woni dra bin." },
      { titel: "Din Umgang mit schwierige Situatione", text: "Ich finds stark, wie du mit schwierige Situatione umgahsch. Au wenn nöd alles immer eifach isch, lahsch dich nöd grad unterkriege." },
      { titel: "Dini Hilfsbereitschaft", text: "Ich finds schön, wie du für anderi da bisch. Du luegsch nöd nur uf dich, sondern hesch au es Auge für die Mensche um dich ume." }
    ] }
  ] },
  17: { titel: "10 wiiteri Sache wo ich ah dir liebe ❤️", inhalt: [
    { typ: "briefbogen", punkte: [
      { titel: "Dini Offeheit", text: "Ich finds mega mega schön wie  du Mensche und anderi Sichtwise nöd vorschnell beurteilsch. Das isch öpis wo ich no vill vo dir chan lerne. Du bisch offe für anderi Meinige und lahsch dich uf verschiedeni Mensche und Perspektive ii." },
      { titel: "Dini soziali Art", text: "Ich bewundere wie du uf Mensche zuegahsch unds schaffsch, dass sich Lüüt i dinere Umgebig wohlfühled. Du bringsch Lüüt zäme und es isch für dich keis Problem mit andere in Kontakt z cho. Scho klar liebed dich alli Arbeitgeber und Gäst so sehr. " },
      { titel: "Wie ich bi dir sii chan", text: "Ich liebs dass ich bi dir eifach ich selber chan sii. Ich muess mich nie verstelle und chan de Mensch sii woni bin. Amigs übermüetig und chindisch, oder ruhig und glasse. Du nimmsch mich so wie ich bin. " },
      { titel: "Dini Art, mir Sicherheit z geh", text: "Bi dir fühl ich mich wohl und ufghobe. Es git mir so es guets Gfühl z wüsse, dass ich dich a minere Siite ha. Au uf Distanz gspühr ich die Sicherheit sehr sehr starch." },
      { titel: "Wie mir zäme funktioniered", text: "Ich finds schön wie mir eus zeme ergänzed. Mir sind nöd immer gliich, aber genau das macht eus als Team us und ich finde, mir funktioniered zäme richtig guet. Egal ob mer uf engstem Ruum zeme lebe oder  mehreri tusig Kilometer entfernt sind. " },
      { titel: "Dini chline Geste", text: "Ich lieb die chline Sache, wo du machsch, ohni gross drüber nachzdänke. Oft sinds genau die Momänt, wo mir am meiste bedütet. Packsch mis Zügs ii für mich, luegsch das mer am Morge ufstönd, übernimmsch s rede mit fremde, machsch mer chlini Gschänkli und und und. Danke!" },
      { titel: "Wie gern du Sache erlebsch", text: "Ich finds schön, dass du nöd nume vom Läbe redsch, sondern würkli öppis drus machsch. Du wetsch öppis erlebe, Neues entdecke und Erinnerige sammle. Viellicht übernimsch dich au mängisch es bizli, aber bliibsch immer dra und das macht mich mega stolz." },
      { titel: "Dini Art, mini Welt schöner z'mache", text: "Mit dir werded au ganz gwöhnlichi Täg zu schöne Momänt. Es brucht nöd immer öppis Bsunndrigs, demit ich gern Ziit mit dir verbringe. Au wenn bis jetzt wahrschinlich s meiste sehr bsundrigs gsii isch 😄. Freu mich ufs eifach zeme sii i de Lenzerheid." },
      { titel: "Dini Unterstützig", text: "Ich weiss dass du immer hinter mir stahsch und mich bi mine Idee und Plän unterstützisch. Es isch schön, öpper a minere Siite zha, wo a mich glaubt." },
      { titel: "Wie du mich motiviersch", text: "Weiss gar nöd ob das weisch, aber du bringsch mich dezue Sache ahzpacke, Neus zprobiere und über mich usezwachse. Gahn go Snowboarde, laufe ufs Lenzerhorn, mach doch Social Host im Cinema. Danke au für das." }
    ] }
  ] },
  8: { titel: "Euses Winter-Date", inhalt: [
    { typ: "winterdate", intro: "4 Erlebnis - 1 Wunsch. Suech dir es Date us, uf das du am meiste Lust hesch. Ich lueg für der Rest. ❤️",
      label: "WÄHL EUSES WINTER-DATE", kicker: "ERLEBNIS", detailLabel: "DIS USGWÄHLTE ERLEBNIS", dates: [
      { id: "hamam", nummer: "01", titel: "Wellness-Usziit", name: "Hamam im Schwizerhof", icon: "hamam", beschreibung: "Abtauche, Wärmi gnüsse und de Alltag für es paar Stunde vergesse." },
      { id: "schneeschuh", nummer: "02", titel: "Winterabentüür", name: "Schneeschuehwanderig", icon: "schneeschuh", beschreibung: "Zäme dur verschneiti Landschaft stapfe und d Winterrueh gnüsse." },
      { id: "eislauf", nummer: "03", titel: "Ufs Glattiis", name: "Schlittschuehlaufe bim WOW Plaza", icon: "eislauf", beschreibung: "Zäme e Rundi uf em Iis treie und en Glüewii trinke." },
      { id: "rothorn", nummer: "04", titel: "Über de Wolke", name: "Sunneufgangs-Brunch ufem Rothorn", icon: "sonnenaufgang", beschreibung: "Früeh uufstah, de Sunneufgang bestune und zäme zmörgele." }
    ], bestaetigung: "Tolli Wahl, ich freu mich scho jetzt! Seg mer dini Wahl, und ich lueg dases stattfindet. Und wennd ganz e liebi bisch, chömer ja vielicht au no e anderi Wahl zeme umsetze." }
  ] },
  9: { titel: "Weisch no?", inhalt: [
      { typ: "quiz", intro: "Wie guet kennsch du euse Chatverlauf? Siebe Frage us eusem Chat. Alles echt, nüt erfunde. ❤️",
        tipp: "Flo schreibt …", weiter: "Witer", gelesen: "Gelesen ✓✓",
        fertig: "Alles richtig! Du hesch es guets Gedächtnis ♥\nIch lese die Nachrichte immer no gern. Uf villi witeri Nachrichte ♥",
        fragen: [
        { datum: "27. Januar, 21:13", frage: "Ich bi vor dim Huus gstande und han dir gschribe, du söllsch abechoo. Wie han ich s formuliert?", antworten: ["Kommen sie runter", "Chumm abe, ich frür", "Stahn vor der Tür", "Mach uf, ich bi da"], richtig: 0 },
        { datum: "3. Februar, 11:24", frage: "Ich bi dir en Falafel go hole und han dich gfrägt «Mit was wetsch?» Was hesch du gantwortet?", antworten: ["Falafelbox mit Salat, Tomate und Cocktailsauce", "Falafel im Fladebrot mit scharfer Sauce", "Nume Pommes mit Mayo", "Falafelbox mit Hummus und Chnoblauchsauce"], richtig: 0 },
        { datum: "20. Februar, 15:59", frage: "Ich han dir e Pflanze gschänkt. Wie han ich s kommentiert?", antworten: ["En Baum wo sich um dini Lebere sorgt", "Etz isch dini Wohnig vill schöner", "De wird mal riesig werde", "Lueg ihm guet"], richtig: 0 },
        { datum: "31. März, 12:39", frage: "Du hesch mich gfrägt: «Wa häsch welle mache?» Was han ich dir gantwortet?", antworten: ["Mich untere Decki verchrüche, kuschle, Snacks ässe und Film luege", "Im Kurhus e Pizza esse", "Uf d Piste und nachher i d Sauna", "Seerundi"], richtig: 0 },
        { datum: "9. April, 14:48", frage: "Ich han dir gschribe: «Mich laht de Gedanke nöd los zum no uf Züri zcho.» Was hesch du gantwortet?", antworten: ["Flooo, ich cha dir gar ned beschriibe, wie mini Körper gad uf die Nachricht reagiert hät", "Flooo, das isch so en liebi Idee, ich freu mich!", "Flooo, bisch sicher? Das chunnt zimli spontan", "Flooo, weiss grad nöd was sege"], richtig: 0 },
        { datum: "9. April, 20:39", frage: "Ich han dich gfrögt, öb du mis Shotglas hesch. Wänn hesch versproche, dass ich s wieder überchume?", antworten: ["Wemmer zämmä in Barcelona gsi sind", "Wemmer wieder i de Lenzerheid sind", "Wemmer eus s nächst mal wieder gsehnd", "Sölls der per Post schicke?"], richtig: 0 },
        { datum: "12. April, 15:33", frage: "Du hesch dich am Packe gstresst. Was han ich dir gschribe, was du für s Handgepäck bruchsch?", antworten: ["Zwei Pulli, en Brief und es Shotglas", "Zwei Pulli, Sunnecreme und din Pass", "En Pulli, mis Foti und es Buech", "Nume s Handy und e Zahnbürschte"], richtig: 0 }
      ] }
    ] },
  10: { titel: "Euses Jahr in Bilder", inhalt: [
    { typ: "zeitstrahl", intro: "Was für es Jahr, sovill isch passiert. es par gmeinsami Moment vo eus..", momente: [
      { src: "assets/photos/tuerli10_1.jpg", datum: "15. März", titel: "Arosa Electronica", text: "Euses erste Hotelzimmer ellei – wer hätti denkt, dass mer am Schluss vom Jahr i 100 wiitere Zimmer zäme gschlafe hend." },
      { src: "assets/photos/tuerli10_2.jpg", datum: "11. April", titel: "Erschts Date in Züri", text: "Euses erste und wohl beste Date in Zürii. Wow, was isch das für en Tag gsii mit soo vill Emotione." },
      { src: "assets/photos/tuerli10_3.jpg", datum: "5. Juni", titel: "Wiedersehe in Australie", text: "Für dich flügi immer wieder um die ganzi Welt, wenns sie muess. Wahrschinlich isch das öpe de Tag gsii, woni gwüsst han, dass ich dich nüme los lahn." },
      { src: "assets/photos/tuerli10_4.jpg", datum: "Juni", titel: "Irgendwo z Australie", text: "Het eus wohl beidne zeigt, wie guet mir als Team funktioniered und uf wie engem Ruum mir mitenand chöne lebe." },
      { src: "assets/photos/tuerli10_5.jpg", datum: "9. September", titel: "Kuala Lumpur", text: "Und zack, sind die zwei Mönet uf Distanz verbii und mir sind wieder vereint. Und dasmal für richtig richtig langi Ziit. Wie toll!" },
      { src: "assets/photos/tuerli10_6.jpg", datum: "15. Oktober", titel: "Nong Khiaw", text: "Mit dir chamer d Welt entdecke, und es macht soo unglaublich vill Spass. Was mir nöd alles gseh und erlebt hend." },
      { src: "assets/photos/tuerli10_7.jpg", datum: "18. November", titel: "Bangkok Airport", text: "Irgendwie witzig, dass das euses letzte gmeinsame Bild vo dem Jahr isch. Chotzend und schissend eus am Flughafe verabschieded, bravo." }
    ] }
  ] },
  11: { titel: "Eusi Gschicht", look: "comic", inhalt: [
    { typ: "comic", intro: "Acht Kapitel us eusem Läbe. Es isch en Comic worde, wo mir beidi drin vorchömed. Nimm der Ziit zum Blättere.",
      kapitel: "Kapitel", zurueck: "Zrugg", weiter: "Witer", hinweis: "Tipp uf s Bild zum Vergrössere",
      schluss: "Freu mich druf so vill wiiteri Kapitel gmeinsam zschriebe. ♥",
      seiten: [
        { titel: "Titelbild", bild: "assets/comic/titel.jpg", cover: true },
        { titel: "Eine Silvesternacht", bild: "assets/comic/kapitel1.jpg" },
        { titel: "Nur eine Saison … oder doch nicht?", bild: "assets/comic/kapitel2.jpg" },
        { titel: "Zwei Flüge, zwei Richtungen", bild: "assets/comic/kapitel3.jpg" },
        { titel: "Der Anruf, der alles veränderte", bild: "assets/comic/kapitel4.jpg" },
        { titel: "Wiedersehen am anderen Ende der Welt", bild: "assets/comic/kapitel5.jpg" },
        { titel: "Zwei Monate auf verschiedenen Kontinenten", bild: "assets/comic/kapitel6.jpg" },
        { titel: "Südostasien, endlich wieder zusammen", bild: "assets/comic/kapitel7.jpg" },
        { titel: "Zurück in die Berge und ein neues Kapitel", bild: "assets/comic/kapitel8.jpg" }
      ] }
  ] },
  12: { titel: "Du oder ich?", reset: true, inhalt: [
    { typ: "duoder", intro: "Wer vo eus beidne isch eigentlich…? Ich han mini Antworte scho gä. Bisch du gliicher Meinig?",
      namen: ["Flo", "Almira"], weiter: "Wiiter", ende: "Zur Uswertig", gleich: "Gliichi Meinig ✓", nichtgleich: "Nöd ganz gliich ✗", legende: "♥ = mini Antwort",
      auswertung: { titel: "Dini Uswertig", listenTitel: "Da sind mir nöd gliicher Meinig:", stufen: [
        { ab: 13, text: "Wahnsinn, mir ticked fast gliich. ♥" },
        { ab: 9, text: "Mir kenned eus guet, und de Rest isch Spass" },
        { ab: 5, text: "Mir hend no ordentlich z entdecke anenand. Zum Glück bliibt gnueg Ziit." },
        { ab: 0, text: "Mir send wohl zwei ganz unterschiedlichi Mänsche, drum passed mir so guet zäme." } ] },
      fragen: [
        { frage: "Wer isch am Morge meh de Morgemuffel?", antwort: "Flo" },
        { frage: "Wer verlüürt öfter s Handy oder d Schlüssel?", antwort: "Almira" },
        { frage: "Wer isch schneller hungrig?", antwort: "Almira" },
        { frage: "Wer isch spontaner?", antwort: "Flo" },
        { frage: "Wer isch de besser Navigator?", antwort: "Flo" },
        { frage: "Wer wird zerscht ungeduldig bim Warte?", antwort: "Flo" },
        { frage: "Wer cha besser choche?", antwort: "Flo" },
        { frage: "Wer lacht meh über sini eigene Witz?", antwort: "Flo" },
        { frage: "Wer isch de besser Fotograf?", antwort: "Almira" },
        { frage: "Wer packt de Rucksack besser?", antwort: "Flo" },
        { frage: "Wer schlaft schneller ii?", antwort: "Almira" },
        { frage: "Wer chan nöd gnueg Sex becho?", antwort: "Almira" },
        { frage: "Wer wött jedes Tier streichle, wo mir träffed?", antwort: "Flo" },
        { frage: "Wer lat meh Sache umeligge?", antwort: "Flo" },
        { frage: "Wer het zerscht «I love you» gseit?", antwort: "Almira" }
      ] }
  ] },
  13: { titel: "Es Lied für dich", inhalt: [
    { typ: "schallplatte", src: "assets/audio/wonderwall.m4a", etikett: "Wonderwall · mit vill Liebi ufzeichnet", knopf: "Abspile", pause: "Pause",
      schluss: "Du hesch gmeint das passt supper zu minere Stimm. immerno dere Meinig? 😄 Gnüss din Tag mini Liebi ❤️" }
  ] },
  14: { titel: "Es Glas voll Danke", reset: true, inhalt: [
    { typ: "daneglas", intro: "Es git so viel, für das ich dir Danke säge möcht. Zieh en Zettel.", knopf: "Zettel ziehe", zaehler: "zoge",
      ende: "Und das sind nur es paar vo vielne. Danke für alles. ♥", zettel: [
        "Danke das du immer s zahle übernimsch",
        "Danke das ich immer dis esse dörf ufesse",
        "Danke das du mich so oft streichlisch",
        "Danke das du mich immer mini Videos luege lahsch",
        "Danke das du mich so glücklich fühle lahsch",
        "Danke das mir so guet chönd zeme feste",
        "Danke das ich mich so fest uf dich verlah chan",
        "Danke das ich dir immer betrunke dörf ahlüte und du mich vertreisch",
        "Danke für dini soo grossi Liebi",
        "Danke das du mir immer es riese Bier bstellsch",
        "Danke das du au scharfs Esse liebsch",
        "Danke das du mir au us de ferni s Gfühl gisch das ich nöd ellei bin",
        "Danke das mer mit dir würklich ALLES mache chan",
        "Danke das du mich so nimmsch wie ich bin",
        "Danke für alli Selfies gege s Sunneliecht mit Auge zue",
        "Danke das du d Berge au so liebsch",
        "Danke das du s Meer au so liebsch",
        "Danke bisch du so unkompliziert",
        "Danke fürs zeme chindisch sii",
        "Danke das du Fisch Sauce hassisch",
        "Danke das du kei Hemmige vor mir hesch",
        "Danke das ich immer am Fenster sitze därf",
        "Danke für all die Minute wo du mim Lebe schenksch wenni uf dich warte wennd ufs WC muesch"
      ] }
  ] },
  15: { titel: "Euses Jahr in Zahle", inhalt: [
    { typ: "zahlen", untertitel: "Zwüsched em 16. Januar und em 30. November", schluss: "Danke für jedi einzelni Nachricht und jedes Telefon ♥", karten: [
      { live: "2025-12-31", text: "Täg sit mir eus kenned" },
      { live: "2026-01-16", text: "Täg sit eusere erste Nachricht (16. Januar)" },
      { zahl: 16206, text: "Nachrichte zeme gschribe. Im Schnitt 51 pro Tag." },
      { zahl: 110000, text: "Wörter zeme gschribe. Meh als es dicks Buech." },
      { zahl: 89, text: "Täg am Stuck hemmer eus gschribe (14. März – 10. Juni)" },
      { teile: [{ n: 691, l: "Föteli" }, { n: 224, l: "Videos" }, { n: 94, l: "Sprachnachrichte" }], text: "Föteli, Videos und Sprachnachrichte, wo mir eus gschickt hend." },
      { zahl: 136, text: "Aarüef, de längsti zwei Stund", info: "Zeme simmer 46 Stund am Telefon gsii." },
      { zahl: 837, text: "Nachrichte mit emne Herz drin." },
      { zahl: 334, gold: true, text: "Mal hemmer eus ich lieb dich gschribe.", extra: "Flo 172 · Almira 162" }
    ] }
  ] },
  16: { titel: "Ragebait", reset: true, inhalt: [
    { typ: "captcha", kopf: "assets/photos/flo-kopf.png", bilder: ["assets/photos/cartoon_1.jpg", "assets/photos/cartoon_2.jpg", "assets/photos/cartoon_3.jpg", "assets/photos/cartoon_4.jpg", "assets/photos/cartoon_5.jpg", "assets/photos/cartoon_6.jpg"],
      intro: "Bevor s los gaht: Bewiis, dass du kei Roboter bisch.", checkLabel: "Ich bin kein Roboter",
      dodge: ["Haha, versuechs namal.", "Fast. Nomal.", "Okay, okay. Du dörfsch."],
      bestaetige: "Bestätige", ueberspringe: "Überspringe", skipMsg: "Nöd so schnell.",
      slider: { aufforderung: "Schieb de Regler ganz nach rechts.", falsch: "Probier die ander Richtig." },
      hilfe: { knopf: "Hilf mir", msg: "Okay, ich bin doch nett. Wiiter." },
      ergebnis: { titel: "Zuegriff verweigert, bisch zu liebevoll gnervt worde.", unter: "Ich lah dich trotzdem ine.", knopf: "Wiiter" },
      zaehler: "Bild", naechstes: "Nächschts Bild",
      bewertung: { frage: "Wie nervig ich das gsii?", tief: "fast gar nöd", hoch: "abartig", auswertung: "Dini Wertig: Ø {n} Nerv-Sterne. Aber 5 vo 5 Herze. ♥" },
      schluss: "Ahh, mängisch nerv ich dich ja scho gern absichtlich. Danke, dass du mich trotzdem immer liebsch, wenn ich mir uf dini Chöste en Spass erlaube. Du wünschisch dir für mich, dass mis innere Chind nie verschwindet, und weisch, dass du dur das au mit dene chline Späss muesch läbe.\n\nMit gaaaanz viel Liebi, min Lieblingsmensch ❤️" }
  ] },
  18: { titel: "My love ❤️", look: "uwelt", inhalt: [
    { typ: "unterwasser",
      intro: "Ich finds ja sooo toll, dass mir zäme es Hobby teiled und gmeinsam i die wunderschöni Unterwasserwelt iitauche chönd! Es isch öppis ganz Bsundrigs für mich, die Momänt mit dir därfe z teile und immer wieder zeme Neus z entdecke. Das isch öpis, wo ich unglaublich a dir liebe.",
      foto: "assets/photos/tauchen.jpg", fotoText: "Buddys underwater",
      uebergang: "A little something for you",
      geschenk: "Han no es chliises Gschenk für dich vorbereitet, wo i de Lenzerheid uf dich wartet.  Du muesch zum Glück nöd bis denn warte sondern därfschs hüt scho mal als Foti aluege. S Original wartet uf dich. ❤️\nLove youu ❤️",
      bild: "assets/photos/schildkroete-bild.jpg", tipp: "Wetsch gseh, was uf dich wartet?",
      schluss: "S Original wartet uf dich i de Lenzerheid. Ich freu mich, dirs persönlich z schenke. ❤️" }
  ] },
  19: { titel: "Dobble", inhalt: [
    { typ: "dobble", intro: "Hüt chasch leider nur geg dich selber spiele, aber wünsch der viel Spass ❤️",
      rundeText: "Runde", rekordText: "Din Rekord", startKnopf: "Spiel starte", ergebnisTitel: "Gschafft!", gesamtzeit: "Gsamtziit",
      neuerRekord: "Neue Rekord!", ersterRekord: "Din erste Rekord!", nochmal: "Nomal spiele", infoKnopf: "Alli Symbol aluege", infoTitel: "Alli Symbol", zurueck: "Zrug",
      symbole: [
      { name: "Camper", bild: "assets/symbole/01-camper.png", text: "Euses rollende Zimmer z Australie." },
      { name: "Känguru", bild: "assets/symbole/02-kaengeru.png", text: "Hesch das Foti im Chopf wo du au wie es Känguru i de hocki bisch?" },
      { name: "Schildkrot", bild: "assets/symbole/03-schildkroete.png", text: "Die vo Koh Chang under Wasser" },
      { name: "Bialetti", bild: "assets/symbole/04-bialetti.png", text: "Natürlich eigentlich in Kombination mit eusem Milchschümer." },
      { name: "Taucherbrülle", bild: "assets/symbole/05-taucherbrille.png", text: "Euses Ticket id Unterwasserwelt." },
      { name: "Roller", bild: "assets/symbole/06-roller.png", text: "Din persönliche Grab Fahrer" },
      { name: "Bierturm", bild: "assets/symbole/07-bierturm.png", text: "Münd namal uf Phnom Penh" },
      { name: "Discochugle", bild: "assets/symbole/08-discokugel.png", text: "Für alli eusi gmeinsame Partynächt." },
      { name: "Moskito", bild: "assets/symbole/09-moskito.png", text: "Dä Plagegeischt vo Asie." },
      { name: "Boot", bild: "assets/symbole/10-longboat.png", text: "Schifffahre liebemer." },
      { name: "Angkor Wat", bild: "assets/symbole/11-angkorwat.png", text: "Natürlich zum Sunneufgang." },
      { name: "Buddha-Statue", bild: "assets/symbole/12-buddha.png", text: "Ich find die mit beidne Ärm nach use no." },
      { name: "Pelikan", bild: "assets/symbole/13-pelikan.png", text: "Du nebed ihm isch eis vo mine Lieblingsfotis." },
      { name: "Reisepass", bild: "assets/symbole/14-reisepass.png", text: "Gmeinsam am Stempel sammle (oder nöd Abstämple lah)." },
      { name: "Ski & Snowboard", bild: "assets/symbole/15-skisnowboard.png", text: "Euse WOW Moment." },
      { name: "Schneeberge", bild: "assets/symbole/16-schneeberg.png", text: "Und namal euse WOW Moment." },
      { name: "Postkarte", bild: "assets/symbole/17-postkarte.png", text: "Grüess us de Ferni." },
      { name: "SAC-Hütte", bild: "assets/symbole/18-saccabane.png", text: "En gmeinsame Summertraum." },
      { name: "Alti Kinokamera", bild: "assets/symbole/19-kinokamera.png", text: "Für s Cinema und alli eusi Filmäbige." },
      { name: "Wanderschueh", bild: "assets/symbole/20-wanderschuh.png", text: "Kein Berg isch z hoch." },
      { name: "Thai Curry", bild: "assets/symbole/21-thaicurry.png", text: "Scharf, genau so wie du s liebsch." },
      { name: "Tuk-Tuk", bild: "assets/symbole/22-tuktuk.png", text: "Wo blibt eusi Fahrt im Party Tuk-Tuk?." },
      { name: "Hängematte", bild: "assets/symbole/23-haengematte.png", text: "Nüt tue, aber zäme." },
      { name: "Falafel-Wrap", bild: "assets/symbole/24-falafelwrap.png", text: "Danke bisch au vegii." },
      { name: "Flip-Flop", bild: "assets/symbole/25-flipflop.png", text: "De einzig Schueh wo mir uf Reise bruched. Ab und zue en Neue." },
      { name: "Fruchtsaft", bild: "assets/symbole/26-fruchtsaft.png", text: "Frisch presst, Mango, Ananas, Passionsfrucht." },
      { name: "Backpack", bild: "assets/symbole/27-backpack.png", text: "Alles was mir bruched passt inen vill chlinnere." },
      { name: "Höhli", bild: "assets/symbole/28-hoehle.png", text: "Mit dir ah minere Site getraui mich sogar inere Höhli in Pool." },
      { name: "Badehose & Bikini", bild: "assets/symbole/29-badehose.png", text: "Hauptsach s Meer isch i de Nächi." },
      { name: "Mekong-Flussdelfin", bild: "assets/symbole/30-flussdelfin.png", text: "Und s beste Esse überhaupt." },
      { name: "Tofu", bild: "assets/symbole/31-tofu.png", text: "& Fried Rice." }
      ] }
  ] },
  21: { titel: "Uf Abwege", inhalt: [
    { typ: "brief", signatur: false, text: "Öpis, wo ich so toll a dir finde, isch dini Energie und din Entdecker-Drang. Ich liebs, mit dir uf Abwege z grate. Mir selber mach ich scho chli Gedanke, ob das no okay isch, was mer grad mached, oder ob s nöd vilicht gfährlich wird. Aber du bisch nöd z stoppe, bevor mer am Ziel sind. Es het ja schliesslich chlini Weg-Markierige, es mues ja scho zu irgend emne Ort füehre, oder?\n\nWeisch, um wele Ort sichs handlet?" },
    { typ: "wegmarken", titel: "Folg de Wegmarkierige …", knopf: "Wegmarkierig", src: "assets/photos/tuerli2.jpg", hinweise: [
      "Es isch en Nationalpark, wo Regewald uf s Meer trifft.",
      "Dört stönd bi Sunneufgang Wallabys am Strand.",
      "Z Australie, öppe 50 Kilometer nördlich vo Mackay."
    ] }
  ] },
  20: { titel: "Euse Soundtrack", inhalt: [
    { typ: "mixtape", titel: "Euse Soundtrack",
      zaehler: [ { n: 42, l: "Lieder vo mir" }, { n: 17, l: "Lieder vo dir" } ],
      text: "Ich han us allne Songs wo mir eus gschickt hend und sottige wo mich ah dich erinnered e Playlist gmacht. Anschienend liebs ich meh mini Musig mit dir z teile. Du muesch also im nächste Jahr no meh Lieder vo diir schicke!!\nGnüss euse Soundtrack hüt - I love you",
      knopf: "Playlist öffne ♥", link: "https://open.spotify.com/playlist/6kxCHrkRs6VHDqwHGgleFb?si=V8-YyjIoThGjqzS-6gp_Dg&utm_source=native-share-menu&pt=c721f21552c9b2e1c7fb9ff37f69d703&pi=cOLLW1x2QhO7t" }
  ] },
  22: { titel: "Almira-Awards", inhalt: [
    { typ: "awards", intro: "Es isch Ziit für d Priisverleihig. Es het es paar Nominatione gäh, aber nur öper chan am Schluss günne. Mini Jury hät sich entschiede:", knopf: "Nächsti Uszeichnig", knopfFinale: "Award überreiche ♥",
      gewinnerin: "Gwünnerin: Almira", schluss: "",
      awards: [
      { titel: "Schriibmaschine vom Jahr", icon: "⌨️", zahl: 9001, text: "9'001 Nachrichte hesch du mir gschickt, ich dir nume 7'205. Lieht das echt a de Textlängi?" },
      { titel: "Die meiste WC-Bsüech", icon: "🚽", text: "Isch e reini Schätzig, aber de hesch safe gunne!" },
      { titel: "Schatz-Weltrekord", icon: "💛", zahl: 262, text: "262 Mal hesch du mich „Schatz“ gnännt, ich dich 155 Mal. Ich muess ufhole." },
      { titel: "Die meiste Stir-Fried Vegetables", icon: "🥘", text: "Niemals hett das Gricht in Asie öper so oft bstellt wie du. Wieso au 🤔." },
      { titel: "Sorry-Meisterin", icon: "🙏", zahl: 97, text: "97 Mal „sorry“ vo dir, 32 vo mir. Gsehsch, sogar i eusem Chatverlauf entschuldigsch dich zuu oft. Nöd eimal für öpis ernsthafts, nur für Spam." },
      { titel: "Suubersti Bode", icon: "🧽", text: "Niemals isch de Bode imene andere Hushalt uf de Welt so clean wie bi dir." },
      { titel: "Schnellsti Ihstig ines Telefon", icon: "📞", text: "So schnell wie du stellt niemert i de erste 3 Sekunde so vill Frage." },
      { titel: "Glace-Ess-Weltmeisterin", icon: "🍨", text: "Gratuliere, das Jahr hesch du die meiste Gelatos weltwiit verdruckt." },
      { titel: "Besti Fründin vom Jahr", finale: true, text: "Danke viel mal das du mis Jahr so grossartig gmacht hesch. Ich überreich dir vo Herze din Award!" }
    ] }
  ] },
  23: { titel: "Skip-Bo", inhalt: [
    { typ: "skipbo", intro: "Zit für e ganz spezielli Rundi Skip-Bo.",
      hinweis: "Schatz nöd scho wieder... du chasch doch vo dim Stock spiele", ablegen: "Ablege",
      gewinn: "Wow, dasmal hesch du gunne!",
      anrede: "", signatur: "Din Flo",
      karten: [
        { text: "Mini Almira\nDu glaubsch nöd wie vill Spass mir s erstelle vo dem Kalender gmacht het. Vor allem will ich dur das namal so Tüüf i euses gmeinsame Jahr han dörfe iitauche, mich ah soo vill schöni Sache erinneret han und dich täglich vor mir gha han. Ja richtig ghört, bin eigentlich de ganzi Dezember immer wieder dra gsesse – de Vorteil wenn jede Tag nur 1 Türli ufgaht." },
        { text: "Wie fremd mir eus i de erste Cinema Schichte gsii sind, hend während de Arbeit chuum mitenand gredet. Und glich han ich öpis ah dir vo Ahfang ah toll gfunde. Du bisch so selbstbewusst überchoo, hesch hinter de Bar soo guet usgseh, und hesch 1A gschaffet, was ich scho au sehr attraktiv gfunde han. Dass drus aber mal so öpis grosses wird, hett ich dete nöd dänkt gha." },
        { text: "Und denn isch din Tequila-Abig choo, wo mir zeigt het das ich wüki e Chance bi dir han. Das het mir Muet gmacht, und scho bald simmer zeme zu dir heii. Und us eimal nebed em schaffe öpis mache, bini scho bald di halbi Wuche bi dir gsii. Es het sich für eus beidi direkt soo Vertraut ahgfühlt, soo unkompliziert zum mitenand ziit verbringe. Ich han mich soo i dich verliebt, und denn simmer plötzlich nüme ufem gliche Kontinent gsii." },
        { text: "S Verabschiede isch eus schwer gfalle, aber es het wohl dezue ghört dasmer hüt a dem Punkt stönd. Mir hend müsse lerne eus z Vertraue, eus Sicherheit z geh, wie bliibemer im Kontakt und und und. Ich glaub, die Distanz het eusi Beziehig sogar gstärkt. Mir hend beidi mit voller Überzügig welle dra bliibe, au wenn dur d Distanz neui gmeinsami Momänt gfählt hend. Und mir hends gschafft eus überall uf de Welt z treffe." },
        { text: "Was hend mir nöd alles mitenand erlebt, fallt eim mängisch fast schwer sich ah alles z erinnere. Was mir bliibt isch d Erkenntnis, wie vill Spass das mit dir gmacht het. Du machsch alles mit: Wanderige dur de tüfsti Dschungel, Dinner-Dates ganz eifach vorem 7/11, Schnorcheltrips so wiit use wies nur gaht, Übernachtige i de grösste Crack Unterkünft. Und nach de Distanz hets sich immer vom erste Moment ah wieder soo guet ahgfühlt, als wäremer nie trennt gsii. Mit dir bini überall diheii." },
        { text: "Ich glaub das ich dir das so no nie gseit han, aber dur dich han ich mich selber namal besser därfe kenne lerne. Ich han glernt, mini eigene Gedanke z hiterfräge, uf mini Gfühl ihzgah und z verstah wie ich gege usse würke. Du hilfsch mir e besseri Version vo mir selber zwerde. Das isch es riese Gschänk wo du mir gmacht hesch." },
        { text: "Und denn isch es es riese Gschänk wie mir mitenand sind. Wie chinder chömmer im Wasser spiele und chömed nöd gnueg über. Mit dir chamer Lache und Spass haa und das isch soo grossartig. Mit dir chamer aber au eifach still nebenand hocke und en Sunnenuntergang gnüsse. Beidi i de eigene Gedanke, und d Stilli würkt nöd merkwürdig." },
        { text: "Ich will das du weisch dass kein Konflikt wo mir zeme hend ah mine Gfühl rüttlet. Ich will das du weisch wie fest ich dich liebe und wie fest du zu mim Lebe ghörsch. Du bisch s wichtigste für mich und ich wird immer alles für eus geh." },
        { text: "Ich bin so unglaublich dankbar, dass sich eusi Weg im verschissenigste Club uf dere Erde krüzt hend. Ich bin dankbar für dini sooo grossi Liebi wo du mir jede Tag gisch und ich die soo fest z gspüre bechume. Du gisch mir es Gfühl vo Geborgeheit, dass ich en Mensch uf dere Erde han wo immer zu mir hebt. Die Dankbarkeit laht sich chuum in Wort fasse." },
        { text: "Mis Verspreche a dich isch, dass ich mir Müeh gib, no meh us mir usezcho, dir z säge was i mim Chopf vorgaht, und dir gegenüber immer ehrlich bin. Loyalty uf de Brust staht für mini Familie und mini Fründe, und genau so für dich. Du wirsch dir nie müsse Sorge mache und ich wird immer zu dir stah." },
        { text: "Und ich freu mich ja so sehr uf d Zuekunft mit dir. Uf d Moment, womer scho sehr bald wieder i eusne eigene 4 Wänd i de Lenzerheid d Gmeinsamkeit gnüssed, wemmer namal irgendwo zäme ane reised und d Welt zäme entdecked (das chömmer ja soo guet), und irgendwenn en normale Alltag hend, zäme wohned, eus am Abig gsehnd und eus vo eusem Tag verzelled. Wenn ich das so schriib, freu ich mich uf genau das fast am meiste." },
        { text: "Ich lieb dich ❤️" }
      ] }
  ] },
  24: { titel: "Es grosses Finale", inhalt: [ {"typ": "finale", "titel": "Fröhlichi Wiehnachte ♥", "frage": "Hesch hinter dem letzte Türli meh erwartet?", "ja": "Ja, scho echli", "nei": "Nei, passt scho", "reaktion": "Zeig mir wie guet du dich ah die einzelne Türli magsch erinnere und lös alli Rätsel richtig zum zu dinere Überraschig z glange.", "wort": "ALMIRA", "fragen": [{"frage": "Welles Tier isch bim Memory nöd vorcho?", "antworten": ["Pelikan", "Wallaby", "Flussdelfin", "Schildchrot"], "richtig": 0, "tipp": "Lueg nomal i Türli 2."}, {"frage": "Welli Stadt gseht mer im Hintergrund wo mir eus am Flughafe i Kapitel 8 verabschiedet hend?", "antworten": ["Sydney", "Bangkok", "Kuala Lumpur", "Zürich"], "richtig": 0, "tipp": "Lueg nomal i Türli 11."}, {"frage": "Wie lang isch mini Ufnahm vo Wonderwall gange?", "antworten": ["4:17 min", "4:05 min", "3:59 min", "4:11 min"], "richtig": 0, "tipp": "Lueg nomal i Türli 13."}, {"frage": "Welles Symbol hets bim Spiel Dobble nöd geh?", "antworten": ["Shotglas", "Fruchtsaft", "Känguru", "Hängematte"], "richtig": 0, "tipp": "Lueg nomal i Türli 19."}, {"frage": "Wie vill Stund hend mir das Jahr zeme telefoniert?", "antworten": ["46 Stund", "43 Stund", "48 Stund", "51 Stund"], "richtig": 0, "tipp": "Lueg nomal i Türli 15."}, {"frage": "Wer günnt bi Skip-Bo nie?", "antworten": ["Du", "Ich"], "richtig": 0, "tipp": "Dänk a euses Skip-Bo."}], "baumTitel": "Din Baum. Vo 23 Türli gschmückt.", "stern": "Ein Stern fehlt no …", "sternText": "Frohi Wiehnachte, mini Liebi ♥", "geschenk": "Eigentlich han ich e anderi Idee gha für das Gschenk daa, aber ich phalt mir die Idee no chli im Hinterchopf.\nWas du statt desse vo mir bechunsch? En wiitere Kalender bis zum Tag wo mir eus wieder gsehnd. Jede Tag es Türli, viellicht chli weniger ufwendig als de Kalender, aber so das du dich glich jede Tag dörfsch freue bis mir eus wieder gsehnd.\nIch hoffe das bereitet dir Freud ❤️", "link": "https://florianandreas-dotcom.github.io/wiedersehen/", "linkText": "Zum Wiedersehe-Kalender", "kugeln": ["affe", "tier", "gutschein", "schloss", "telefon", "muetze", "herz", "flocke", "chat", "kamera", "buch", "handschlag", "platte", "glas", "balken", "wut", "brief", "brille", "brett", "kassette", "wegweiser", "pokal", "karten"], "popJa": "Kei Sorg, natürlich wirds hüt ganz speziell! Muesch dich namal churz bewiese, aber chasch dich freue es lohnt sich.", "popNei": "Du bisch ja sooo bescheide, han aber glich öpis chlises für dich. Lös d Rätsel und freu dich über d Überraschig.", "los": "Los gahts", "ordnen": "Alli Rätsel glöst! Jetz bring d Buchstabe i d richtig Reihefolge."} ] }
};

// Reserve: fertige Türchen, die gerade keinen Platz haben (nicht im Kalender sichtbar)
const RESERVE = {
  awards: { titel: "Almira-Awards", inhalt: [
    { typ: "awards", intro: "Es isch Ziit für d Priisverleihig. Alli Nominatione send uf Basis vo üsem Chat.", knopf: "Nächsti Uszeichnig",
      gewinnerin: "Gwünnerin: Almira", gegenVor: "Und denn gits no en Gegepriis …",
      schluss: "Das isch d Priisverleihig gsii. Merci, dass du mis Jahr so guet gmacht hesch.", awards: [
      { titel: "Schriibmaschine vom Jahr", zahl: 9001, text: "9'001 Nachrichte hesch du gschickt, ich nume 7'205. Ich han nie e Chance gha." },
      { titel: "Schatz-Weltrekord", zahl: 262, text: "262 Mal hesch du mich „Schatz“ gnännt, ich dich 155 Mal. Ich muess ufhole." },
      { titel: "Träne-Preis", zahl: 70, text: "70 Mal 🥹 oder 😭 vo dir. Bi mir: 1. Ich han s Gfühl, mir hend da en Unterschied." },
      { titel: "Sorry-Meisterin", zahl: 97, text: "97 Mal „sorry“ vo dir, 32 vo mir. Meischtens für Spam, nie für öpis Schlimms." },
      { titel: "Wie-gahts-Weltmeisterin", zahl: 82, text: "82 Mal hesch du gfrägt, wie s mir gaht, 59 Mal ich dich. Ich han s immer gern ghört." },
      { titel: "Müedeste Maa vo de Schwiz", zahl: 315, gegen: true, gewinner: "Gwünner: Flo", text: "315 Nachrichte mit „schlaf“ vo mir, 176 vo dir. Ich ha mini Kategorie gfunde." }
    ] }
  ] }
};
