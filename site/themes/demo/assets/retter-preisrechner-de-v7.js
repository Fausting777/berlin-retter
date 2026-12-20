(() => {
const mount = document.getElementById('retter-calculator-mount');
if (!mount || document.getElementById('preisrechner')) return;
const mountDefaults = {area:mount.dataset.area, item:mount.dataset.item, type:mount.dataset.type};
mount.insertAdjacentHTML('beforebegin', "<style>\n#preisrechner.calc-section { padding: 32px 0 0; background: var(--paper); }\n#preisrechner .calc-card { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(260px, .85fr); border: 1px solid var(--line); border-radius: var(--radius); overflow: clip; background: #fff; box-shadow: 0 9px 32px #1617190e; }\n#preisrechner .calc-main, #preisrechner .calc-output { padding: clamp(18px, 3vw, 34px); }\n#preisrechner .calc-heading h2 { font-size: clamp(1.6rem, 3vw, 2.35rem); }\n#preisrechner .calc-heading p { color: var(--muted); font-size: .95rem; margin-top: 8px; }\n#preisrechner .calc-form, #preisrechner .calc-panel { display: grid; gap: 14px; }\n#preisrechner .calc-form { margin-top: 20px; }\n#preisrechner .calc-modes, #preisrechner .calc-choices, #preisrechner .calc-visit, #preisrechner .calc-locked { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }\n#preisrechner .calc-modes { padding: 0 0 14px; margin: 0; min-width: 0; border: 0; border-bottom: 1px solid var(--line); }\n#preisrechner .calc-visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n#preisrechner .calc-form label { display: grid; align-content: start; min-width: 0; gap: 6px; font-size: .9rem; font-weight: 700; }\n#preisrechner .calc-form .calc-modes label { position: relative; display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid #c7c8c6; border-radius: 9px; cursor: pointer; min-height: 48px; line-height: 1.25; }\n#preisrechner .calc-modes label:has(:checked) { color: #98191c; background: #fff3f2; border-color: #c6272c; }\n#preisrechner .calc-modes label:focus-within { outline: 2px solid #a7191e; outline-offset: 2px; }\n#preisrechner .calc-modes svg { width: 19px; height: 19px; }\n#preisrechner .calc-modes input { position: absolute; width: 1px; height: 1px; opacity: 0; }\n#preisrechner .calc-visit { grid-template-columns: minmax(100px, .7fr) minmax(0, 1.3fr); }\n#preisrechner .calc-postcode-feedback, #preisrechner .calc-class-help, #preisrechner .calc-cylinder { grid-column: 1 / -1; }\n#preisrechner .calc-postcode-matches { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }\n#preisrechner .postcode-choice { min-height: 38px; padding: 5px 10px; border: 1px solid #bcbfbe; border-radius: 7px; color: var(--ink); background: #f7f7f5; font-size: .88rem; }\n#preisrechner .postcode-choice:hover, #preisrechner .postcode-choice[aria-pressed=\"true\"] { border-color: #c6272c; color: #98191c; background: #fff3f2; }\n#preisrechner .calc-hint, #preisrechner .calc-class-help { font-size: .85rem; color: var(--muted); }\n#preisrechner .calc-period .calc-hint { margin-top: 5px; }\n#preisrechner .calc-form select, #preisrechner .calc-form input[type=\"text\"] { display: block; width: 100%; min-width: 0; height: 47px; font-size: 1rem; font-weight: 500; color: var(--ink); background-color: #f7f7f5; border: 1px solid #bcbfbe; border-radius: 8px; padding: 0 10px; }\n#preisrechner .calc-form select { appearance: none; padding-right: 27px; background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' stroke='%23464b4d' stroke-width='1.7'%3E%3Cpath d='m3 5 4 4 4-4'/%3E%3C/svg%3E\"); background-position: right 8px center; background-repeat: no-repeat; text-overflow: ellipsis; }\n#preisrechner .calc-output { display: grid; align-content: start; align-self: stretch; gap: 16px; color: #fff; background: #1b1f22; }\n#preisrechner .calc-quote { min-height: 145px; padding: 19px; background: #282d30; border: 1px solid #4c5054; border-top: 3px solid var(--red); border-radius: 11px; }\n#preisrechner .calc-actions { display: flex; flex-wrap: wrap; gap: 8px; }\n#preisrechner .calc-actions .button { min-height: 44px; padding: 8px 12px; }\n#preisrechner .result-label { color: #e3e4e3; font-size: .86rem; font-weight: 690; margin-bottom: 8px; }\n#preisrechner .result-main { font-size: 1.13rem; line-height: 1.32; font-weight: 730; }\n#preisrechner .result-price { display: block; color: #fff; font-size: clamp(1.9rem, 5vw, 3.05rem); line-height: 1; letter-spacing: -.04em; margin-block: 4px 10px; }\n#preisrechner .result-description { color: #e3e4e3; font-size: .88rem; margin-top: 9px; }\n#preisrechner .result-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; font-size: .94rem; border-top: 1px solid #515458; padding-block: 5px; }\n#preisrechner .result-row strong { text-align: right; white-space: nowrap; }\n#preisrechner .result-group-title { font-size: .92rem; font-weight: 740; margin-block: 13px 4px; }\n#preisrechner { --paper:#f5f6f7;--line:#d7dce1;--radius:14px;--muted:#495463;--ink:#151d27;--red:#c6272c; padding:24px 12px;scroll-margin-top:135px;color:var(--ink); }\n#preisrechner, #preisrechner * {box-sizing:border-box}\n#preisrechner .calc-card {width:min(100%,1170px);margin-inline:auto;}\n#preisrechner [hidden] {display:none!important;}\n#preisrechner :is(h2,p) {margin-block-start:0;margin-block-end:0;}\n#preisrechner .calc-heading p {margin-block-start:8px;}\n#preisrechner .calc-quote :is(p,strong,span) {color:inherit;overflow-wrap:anywhere;}\n#preisrechner .result-row strong {white-space:normal;flex-shrink:0;max-width:45%;}\n#preisrechner .result-description {margin-top:8px;}\n#preisrechner .calc-actions .button {display:inline-flex;gap:6px;align-items:center;justify-content:center;text-decoration:none;border:1px solid #fff;color:#fff;font-weight:700;border-radius:8px;line-height:1.2;}\n#preisrechner .calc-actions .primary {background:#a7191e;border-color:#a7191e;}\n#preisrechner .calc-actions svg {width:18px;height:18px;flex-shrink:0;}\n#preisrechner :is(select,input,button,a):focus-visible {outline:2px solid #b9272c;outline-offset:3px;}\n@media(max-width:750px){\n#preisrechner .calc-card,#preisrechner .calc-choices {grid-template-columns:minmax(0,1fr);}\n#preisrechner .calc-main,#preisrechner .calc-output {padding:14px;}\n}\n@media(max-width:390px){\n#preisrechner .calc-locked {grid-template-columns:minmax(0,1fr);}\n#preisrechner .calc-visit {grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);}\n}\n\n#preisrechner .rtr-eta {border-left:2px solid #e26868;padding:7px 10px;background:#282d30;border-radius:4px;}\n#preisrechner .rtr-eta p {margin:0;color:#e3e4e3;font-size:.86rem;}\n#preisrechner .rtr-eta strong {color:#fff;font-size:1rem;}\n#preisrechner .rtr-eta .rtr-eta-note {margin-top:5px;}\n#preisrechner .rtr-appt{min-width:0;margin:3px 0 0;padding:16px;border:1px solid #d5dce2;border-radius:10px;background:#fff;display:grid;gap:12px}\n#preisrechner .rtr-appt legend{padding:0 6px;font-weight:750;color:#202b36}\n#preisrechner .rtr-appt-intro,#preisrechner .rtr-appt-status{font-size:.88rem;color:#364250;line-height:1.45}\n#preisrechner .rtr-appt-inputs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n#preisrechner .rtr-appt :is(input:not([type=checkbox]),textarea){box-sizing:border-box;width:100%;min-width:0;padding:8px;font-size:16px;border:1px solid #aeb9c3;border-radius:8px;color:#17222c;background:#f8f9fa;min-height:44px}\n#preisrechner .rtr-appt textarea{resize:vertical}\n#preisrechner .rtr-appt .rtr-appt-privacy{display:flex;align-items:flex-start;gap:8px;font-size:.86rem}\n#preisrechner .rtr-appt-privacy input{margin-top:3px;flex-shrink:0;appearance:auto;width:16px;height:16px}\n#preisrechner .rtr-appt-privacy a{color:#8f1b22;text-decoration:underline}\n#preisrechner .rtr-appt-button{justify-self:start;min-height:44px;padding:8px 18px;font:inherit;font-weight:750;background:#a7191e;color:#fff;border:0;border-radius:8px;cursor:pointer}\n#preisrechner .rtr-appt-button:disabled{opacity:.6;cursor:default}\n#preisrechner .rtr-appt-status[data-state=error]{color:#8c1920}\n#preisrechner .rtr-appt-status[data-state=success]{color:#165733}\n@media(max-width:480px){#preisrechner .rtr-appt-inputs{grid-template-columns:minmax(0,1fr)}}\n</style>\n<section class=\"calc-section\" id=\"preisrechner\">\n  <div class=\"wrap calc-card\">\n    <div class=\"calc-main\">\n      <div class=\"calc-heading\"><h2>Preisrechner</h2><p>Brauchen Sie sofort Hilfe oder möchten Sie einen Termin vereinbaren?</p></div>\n      <form class=\"calc-form\" data-calcinitial=\"Wählen Sie aus, wobei Sie Hilfe brauchen.\" data-calcfixed=\"Festpreis inklusive Anfahrt\" data-calcwork=\"Öffnung\" data-calctravel=\"Anfahrt\" data-calcunavailable=\"Preis auf Anfrage.\" data-calcoutside=\"Anfahrtspreis auf Anfrage.\" data-calclockednote=\"Sobald ich das Schloss gesehen habe, kann ich sagen, wie es sich öffnen lässt.\" data-calctotal=\"Gesamtpreis\" data-calcsurcharge=\"Zuschlag\" data-calcextratravel=\"Anfahrtszuschlag\" data-calccylinderstandard=\"Standardzylinder mit drei Schlüsseln\" data-calccylinderupgrade=\"Zylinder mit höherer Schutzklasse\" data-calccylindermodel=\"Der Preis hängt vom gewählten Modell ab.\" data-calccylinderexcluded=\"Preis ohne neuen Zylinder\" data-calcappointmentprice=\"Arbeitspreis\" data-calcappointmentnote=\"Bevor wir einen Termin vereinbaren, sage ich Ihnen, was Anfahrt und eventuell nötige Teile kosten.\" data-calccarnote=\"Der Preis gilt für die Öffnung. Die Anfahrt kommt dazu.\" data-calcsafenote=\"Schicken Sie mir ein Foto vom Tresorschloss. Dann kann ich Ihnen den Preis nennen.\" data-calcdiagnosticnote=\"Sobald ich das Schloss geprüft habe, kann ich Ihnen einen Preis nennen.\" data-calcothercosts=\"Vor dem Einsatz besprechen wir die Anfahrt und mögliche Zusatzkosten.\" data-calcpostcodehint=\"Geben Sie Ihre fünfstellige PLZ ein oder wählen Sie Ihren Ortsteil aus der Liste.\" data-calcpostalincomplete=\"Geben Sie fünf Ziffern ein.\" data-calcpostaloutside=\"Diese PLZ finde ich im Rechner nicht. Prüfen Sie die Nummer oder löschen Sie sie und wählen Sie Ihren Ortsteil aus der Liste.\" data-calcpostalseveral=\"Je nach Ortsteil gilt ein anderer Preis. Wählen Sie Ihren Ortsteil, um die Kosten zu sehen.\" data-calcpostalmatch=\"Zu dieser PLZ gehört dieser Ort.\" data-calcpostalsame=\"Diese PLZ gehört zu mehreren Orten. Der Preis ist für alle gleich.\" data-calcpostaltoolong=\"Eine PLZ hat genau fünf Ziffern.\" data-calctotalbyarea=\"Preise nach Ortsteil\" data-calcdoorpreview=\"Zugefallene Türen mit Anfahrt\" data-calcpreviewstandard=\"Standardtür\" data-calcpreviewaluminium=\"Aluminiumtür mit Mehrfachverriegelung\" data-daytag=\"Mo. bis Sa., 08:00 bis 20:00 Uhr, außer an Feiertagen.\" data-from=\"ab {amount}\">\n        <fieldset class=\"calc-modes\">\n          <legend class=\"calc-visually-hidden\">Art des Einsatzes</legend>\n          <label><svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 8v4l3 2\"/></svg><input type=\"radio\" name=\"mode\" value=\"urgent\" checked>Soforthilfe</label>\n          <label><svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 6a5 5 0 0 1 6-3l-3 3 1 2 2 1 3-3a5 5 0 0 1-6 6L8 21a3 3 0 0 1-4-4l9-9a5 5 0 0 1 1-2Z\"/></svg><input type=\"radio\" name=\"mode\" value=\"appointment\">Termin vereinbaren</label>\n        </fieldset>\n        <div class=\"calc-panel\" data-mode=\"urgent\">\n          <div class=\"calc-choices\">\n            <label>Was soll geöffnet werden?<select name=\"item\"><option value=\"\">Bitte auswählen</option><option value=\"door\" selected>Tür</option><option value=\"car\">Auto</option><option value=\"safe\">Tresor</option></select></label>\n            <div class=\"calc-context\" data-item=\"door\"><label>Was ist passiert?<select name=\"type\"><option value=\"\">Bitte auswählen</option><option value=\"shut\">Eingangstür zugefallen</option><option value=\"locked\">Eingangstür, abgeschlossen</option><option value=\"interior\">Einfache Zimmertür</option><option value=\"fragment\">Schlüssel abgebrochen</option><option value=\"lockRepair\">Türschloss klemmt oder ist defekt</option><option value=\"other\">Andere Tür oder Türtyp unklar</option></select></label></div>\n          </div>\n          <div class=\"calc-context\" data-door=\"shut\" hidden><label>Welche Tür ist es?<select name=\"construction\"><option value=\"\">Bitte auswählen</option><option value=\"standard\">Standard-Eingangstür</option><option value=\"aluminium\">Aluminiumtür mit Mehrfachverriegelung</option><option value=\"unknown\">Bauart unbekannt</option></select></label></div>\n          <div class=\"calc-context calc-locked\" data-door=\"locked\" hidden>\n            <label>Marke<select name=\"brand\"><option value=\"\">Bitte auswählen</option><option value=\"abus\">ABUS</option><option value=\"dom\">DOM</option><option value=\"bks\">BKS</option><option value=\"ces\">CES</option><option value=\"evva\">EVVA</option><option value=\"ikon\">IKON</option><option value=\"keso\">KESO</option><option value=\"unknown\">Andere Marke oder nicht bekannt</option></select></label><label>Schlüsselprofil<select name=\"profile\"><option value=\"\">Bitte auswählen</option><option value=\"toothed\">Gezackter Standardschlüssel</option><option value=\"dimple\">Wendeschlüssel mit Mulden</option><option value=\"cruciform\">Kreuzbartschlüssel</option><option value=\"singleBit\">Buntbartschlüssel</option><option value=\"doubleBit\">Doppelbartschlüssel</option><option value=\"fork\">Gabelschlüssel</option><option value=\"unknown\">Profil unbekannt</option></select></label><label>Widerstandsklasse (DIN EN 1303)<select name=\"grade\"><option value=\"\">Bitte auswählen</option><option value=\"0\">0</option><option value=\"A\">A</option><option value=\"B\">B</option><option value=\"C\">C</option><option value=\"D\">D</option><option value=\"unknown\">Klasse nicht bekannt</option><option value=\"notApplicable\">Für diesen Schlosstyp nicht anwendbar</option></select></label><label>Öffnung<select name=\"method\"><option value=\"\">Bitte auswählen</option><option value=\"withoutDrilling\">Ohne Bohren</option><option value=\"withDrilling\">Mit Bohren</option><option value=\"unknown\">Öffnungsart unbekannt</option></select></label>\n            <div class=\"calc-cylinder\" hidden><label>Neuer Schließzylinder<select name=\"cylinder\"><option value=\"\">Bitte auswählen</option><option value=\"standard\">Standardzylinder mit drei Schlüsseln</option><option value=\"upgrade\">Zylinder mit höherer Schutzklasse</option></select></label></div>\n            <p class=\"calc-class-help\">Haben Sie den achtstelligen DIN-EN-1303-Code zur Hand? Wählen Sie das letzte Zeichen. Aus der Marke allein lässt sich die Klasse nicht ablesen.</p>\n          </div>\n          <div class=\"calc-period\"><label>Tag und Uhrzeit<select name=\"period\"><option value=\"\">Bitte auswählen</option><option value=\"regularDay\">Mo. bis Sa., 08:00 bis 20:00 Uhr</option><option value=\"regularNight\">Mo. bis Sa., 20:00 bis 08:00 Uhr (+60&nbsp;€)</option><option value=\"specialDay\">Sonn- oder Feiertag, 08:00 bis 20:00 Uhr (+50&nbsp;€)</option><option value=\"specialNight\">Sonn- oder Feiertag, 20:00 bis 08:00 Uhr (beide Zuschläge)</option></select></label><p class=\"calc-hint\">An Feiertagen gilt die Auswahl „Sonn- oder Feiertag“.</p></div>\n        </div>\n        <div class=\"calc-panel\" data-mode=\"appointment\" hidden>\n          <div class=\"calc-choices\">\n            <label>Welche Arbeit brauchen Sie?<select name=\"job\"><option value=\"\">Bitte auswählen</option><option value=\"repair\">Türreparatur</option><option value=\"locks\">Schlosswechsel</option><option value=\"mailbox\">Briefkasten öffnen</option></select></label>\n            <div class=\"calc-context\" data-job=\"repair\" hidden><label>Was genau ist nötig?<select name=\"repair\"><option value=\"\">Bitte auswählen</option><option value=\"lockRepair\">Schloss oder Riegel reparieren</option><option value=\"fittings\">Beschläge oder Scharniere reparieren</option><option value=\"other\">Sonstige Türreparaturen</option></select></label></div>\n            <div class=\"calc-context\" data-job=\"locks\" hidden><label>Was genau ist nötig?<select name=\"locks\"><option value=\"\">Bitte auswählen</option><option value=\"cylinder\">Standardzylinder wechseln</option><option value=\"install\">Schloss einbauen</option><option value=\"bolt\">Zusatzriegel anbringen</option></select></label></div>\n          </div>\n        </div>\n        <div class=\"calc-visit\">\n          <label>Postleitzahl\n            <input name=\"postcode\" type=\"text\" inputmode=\"numeric\" autocomplete=\"postal-code\"\n                   maxlength=\"12\" pattern=\"[0-9]{5}\" placeholder=\"z. B. 14163\"\n                   aria-describedby=\"calc-postcode-hint\">\n          </label>\n          <label>Ortsteil oder Ort<select name=\"area\"><option value=\"\">Bitte auswählen</option><optgroup label=\"Mitte\"><option value=\"gesundbrunnen\">Gesundbrunnen</option><option value=\"hansaviertel\">Hansaviertel</option><option value=\"mitte\">Mitte</option><option value=\"moabit\">Moabit</option><option value=\"tiergarten\">Tiergarten</option><option value=\"wedding\">Wedding</option></optgroup><optgroup label=\"Friedrichshain-Kreuzberg\"><option value=\"friedrichshain\">Friedrichshain</option><option value=\"kreuzberg\">Kreuzberg</option></optgroup><optgroup label=\"Pankow\"><option value=\"blankenburg\">Blankenburg</option><option value=\"blankenfelde\">Blankenfelde</option><option value=\"buch\">Buch</option><option value=\"franzoesisch-buchholz\">Französisch Buchholz</option><option value=\"heinersdorf\">Heinersdorf</option><option value=\"karow\">Karow</option><option value=\"niederschoenhausen\">Niederschönhausen</option><option value=\"pankow\">Pankow</option><option value=\"prenzlauer-berg\">Prenzlauer Berg</option><option value=\"rosenthal\">Rosenthal</option><option value=\"stadtrandsiedlung-malchow\">Stadtrandsiedlung Malchow</option><option value=\"weissensee\">Weißensee</option><option value=\"wilhelmsruh\">Wilhelmsruh</option></optgroup><optgroup label=\"Charlottenburg-Wilmersdorf\"><option value=\"charlottenburg\">Charlottenburg</option><option value=\"charlottenburg-nord\">Charlottenburg-Nord</option><option value=\"grunewald\">Grunewald</option><option value=\"halensee\">Halensee</option><option value=\"schmargendorf\">Schmargendorf</option><option value=\"westend\">Westend</option><option value=\"wilmersdorf\">Wilmersdorf</option></optgroup><optgroup label=\"Spandau\"><option value=\"falkenhagener-feld\">Falkenhagener Feld</option><option value=\"gatow\">Gatow</option><option value=\"hakenfelde\">Hakenfelde</option><option value=\"haselhorst\">Haselhorst</option><option value=\"kladow\">Kladow</option><option value=\"siemensstadt\">Siemensstadt</option><option value=\"spandau\">Spandau</option><option value=\"staaken\">Staaken</option><option value=\"wilhelmstadt\">Wilhelmstadt</option></optgroup><optgroup label=\"Steglitz-Zehlendorf\"><option value=\"dahlem\">Dahlem</option><option value=\"lankwitz\">Lankwitz</option><option value=\"lichterfelde\">Lichterfelde</option><option value=\"nikolassee\">Nikolassee</option><option value=\"schlachtensee\">Schlachtensee</option><option value=\"steglitz\">Steglitz</option><option value=\"wannsee\">Wannsee</option><option value=\"zehlendorf\">Zehlendorf</option></optgroup><optgroup label=\"Tempelhof-Schöneberg\"><option value=\"friedenau\">Friedenau</option><option value=\"lichtenrade\">Lichtenrade</option><option value=\"mariendorf\">Mariendorf</option><option value=\"marienfelde\">Marienfelde</option><option value=\"schoeneberg\">Schöneberg</option><option value=\"tempelhof\">Tempelhof</option></optgroup><optgroup label=\"Neukölln\"><option value=\"britz\">Britz</option><option value=\"buckow\">Buckow</option><option value=\"gropiusstadt\">Gropiusstadt</option><option value=\"neukoelln\">Neukölln</option><option value=\"rudow\">Rudow</option></optgroup><optgroup label=\"Treptow-Köpenick\"><option value=\"adlershof\">Adlershof</option><option value=\"alt-treptow\">Alt-Treptow</option><option value=\"altglienicke\">Altglienicke</option><option value=\"baumschulenweg\">Baumschulenweg</option><option value=\"bohnsdorf\">Bohnsdorf</option><option value=\"friedrichshagen\">Friedrichshagen</option><option value=\"gruenau\">Grünau</option><option value=\"johannisthal\">Johannisthal</option><option value=\"koepenick\">Köpenick</option><option value=\"mueggelheim\">Müggelheim</option><option value=\"niederschoeneweide\">Niederschöneweide</option><option value=\"oberschoeneweide\">Oberschöneweide</option><option value=\"plaenterwald\">Plänterwald</option><option value=\"rahnsdorf\">Rahnsdorf</option><option value=\"schmoeckwitz\">Schmöckwitz</option></optgroup><optgroup label=\"Marzahn-Hellersdorf\"><option value=\"biesdorf\">Biesdorf</option><option value=\"hellersdorf\">Hellersdorf</option><option value=\"kaulsdorf\">Kaulsdorf</option><option value=\"mahlsdorf\">Mahlsdorf</option><option value=\"marzahn\">Marzahn</option></optgroup><optgroup label=\"Lichtenberg\"><option value=\"alt-hohenschoenhausen\">Alt-Hohenschönhausen</option><option value=\"falkenberg\">Falkenberg</option><option value=\"fennpfuhl\">Fennpfuhl</option><option value=\"friedrichsfelde\">Friedrichsfelde</option><option value=\"karlshorst\">Karlshorst</option><option value=\"lichtenberg\">Lichtenberg</option><option value=\"malchow\">Malchow</option><option value=\"neu-hohenschoenhausen\">Neu-Hohenschönhausen</option><option value=\"rummelsburg\">Rummelsburg</option><option value=\"wartenberg\">Wartenberg</option></optgroup><optgroup label=\"Reinickendorf\"><option value=\"borsigwalde\">Borsigwalde</option><option value=\"frohnau\">Frohnau</option><option value=\"heiligensee\">Heiligensee</option><option value=\"hermsdorf\">Hermsdorf</option><option value=\"konradshoehe\">Konradshöhe</option><option value=\"luebars\">Lübars</option><option value=\"maerkisches-viertel\">Märkisches Viertel</option><option value=\"reinickendorf\">Reinickendorf</option><option value=\"tegel\">Tegel</option><option value=\"waidmannslust\">Waidmannslust</option><option value=\"wittenau\">Wittenau</option></optgroup><optgroup label=\"Brandenburg\"><option value=\"teltow\">Teltow</option><option value=\"ruhlsdorf\">Ruhlsdorf (Teltow)</option><option value=\"kleinmachnow\">Kleinmachnow</option><option value=\"stahnsdorf\">Stahnsdorf</option><option value=\"gueterfelde\">Güterfelde (Stahnsdorf)</option><option value=\"schenkenhorst\">Schenkenhorst (Stahnsdorf)</option><option value=\"sputendorf\">Sputendorf (Stahnsdorf)</option></optgroup><option value=\"other\">Anderer Einsatzort</option></select></label>\n          <div class=\"calc-postcode-feedback\">\n            <p id=\"calc-postcode-hint\" class=\"calc-hint\" aria-live=\"polite\">Geben Sie Ihre fünfstellige PLZ ein oder wählen Sie Ihren Ortsteil aus der Liste.</p>\n            <div class=\"calc-postcode-matches\" hidden></div>\n          </div>\n        </div>\n      <fieldset class=\"rtr-appt\" hidden disabled>\n <legend>Termin anfragen</legend><p class=\"rtr-appt-intro\">Ich melde mich telefonisch zur Terminabsprache. Ihre Anfrage wird mir über Telegram zugestellt.</p>\n <div class=\"rtr-appt-inputs\">\n <label>Name *<input name=\"appt_name\" type=\"text\" autocomplete=\"name\" maxlength=\"100\" required></label>\n <label>Rückrufnummer *<input name=\"appt_phone\" type=\"tel\" autocomplete=\"tel\" maxlength=\"35\" required></label>\n <label>Wunschtermin (optional)<input name=\"appt_date\" type=\"date\"></label>\n <label>Uhrzeit (optional)<input name=\"appt_time\" type=\"time\"></label>\n </div>\n <label>Was soll ich vor Ort wissen? (optional)<textarea name=\"appt_note\" rows=\"2\" maxlength=\"750\"></textarea></label>\n <div hidden><input name=\"appt_website\" type=\"text\" tabindex=\"-1\" autocomplete=\"off\"></div>\n <div class=\"rtr-appt-privacy\"><input id=\"rtr-appt-privacy\" name=\"appt_privacy\" value=\"1\" type=\"checkbox\" required><label for=\"rtr-appt-privacy\"><span>Ich habe die <a href=\"/datenschutz\" target=\"_blank\" rel=\"noopener\">Datenschutzhinweise</a> gelesen. *</span></label></div>\n <button class=\"rtr-appt-button\" type=\"submit\">Anfrage senden</button>\n <p class=\"rtr-appt-status\" role=\"status\" aria-live=\"polite\"></p>\n </fieldset>\n</form>\n    </div>\n    <div class=\"calc-output\">\n      <div class=\"calc-quote\" role=\"status\" aria-atomic=\"true\">\n        <p class=\"result-label\" data-default=\"Ihre Preisübersicht\">Ihre Preisübersicht</p>\n        <div id=\"retter-calc-result\"><p class=\"result-main\">Wählen Sie aus, wobei Sie Hilfe brauchen.</p></div>\n      </div>\n      <div class=\"rtr-eta\" role=\"status\" aria-atomic=\"true\" hidden data-prefix=\"ca. \" data-suffix=\" Min.\"><p>Voraussichtliche Ankunft: <strong></strong></p><p class=\"rtr-eta-note\">Je nach Verkehr und laufenden Einsätzen. Die Zeit bestätige ich am Telefon.</p></div>\n      <div class=\"calc-actions\"><a class=\"button primary\" href=\"tel:+491755328410\"><svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m7 3 3 5-2 2a16 16 0 0 0 6 6l2-2 5 3v3a2 2 0 0 1-2 2C10 22 2 14 2 5a2 2 0 0 1 2-2Z\"/></svg>Jetzt anrufen</a> <a class=\"button outline\" href=\"https://wa.me/491755328410\" rel=\"noreferrer\"><svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 18 3 21l5-1a9 9 0 1 0-3-2Z\"/><path d=\"m8 8 2 3-1 1a9 9 0 0 0 3 3l1-1 3 2\"/></svg>WhatsApp</a></div>\n    </div>\n  </div>\n</section>\n");
mount.remove();
(() => {
const root = document.getElementById("preisrechner");
if (!root) return;
const RetterAreas = {"berlin":{"Mitte":{"gesundbrunnen":"Gesundbrunnen","hansaviertel":"Hansaviertel","mitte":"Mitte","moabit":"Moabit","tiergarten":"Tiergarten","wedding":"Wedding"},"Friedrichshain-Kreuzberg":{"friedrichshain":"Friedrichshain","kreuzberg":"Kreuzberg"},"Pankow":{"blankenburg":"Blankenburg","blankenfelde":"Blankenfelde","buch":"Buch","franzoesisch-buchholz":"Französisch Buchholz","heinersdorf":"Heinersdorf","karow":"Karow","niederschoenhausen":"Niederschönhausen","pankow":"Pankow","prenzlauer-berg":"Prenzlauer Berg","rosenthal":"Rosenthal","stadtrandsiedlung-malchow":"Stadtrandsiedlung Malchow","weissensee":"Weißensee","wilhelmsruh":"Wilhelmsruh"},"Charlottenburg-Wilmersdorf":{"charlottenburg":"Charlottenburg","charlottenburg-nord":"Charlottenburg-Nord","grunewald":"Grunewald","halensee":"Halensee","schmargendorf":"Schmargendorf","westend":"Westend","wilmersdorf":"Wilmersdorf"},"Spandau":{"falkenhagener-feld":"Falkenhagener Feld","gatow":"Gatow","hakenfelde":"Hakenfelde","haselhorst":"Haselhorst","kladow":"Kladow","siemensstadt":"Siemensstadt","spandau":"Spandau","staaken":"Staaken","wilhelmstadt":"Wilhelmstadt"},"Steglitz-Zehlendorf":{"dahlem":"Dahlem","lankwitz":"Lankwitz","lichterfelde":"Lichterfelde","nikolassee":"Nikolassee","schlachtensee":"Schlachtensee","steglitz":"Steglitz","wannsee":"Wannsee","zehlendorf":"Zehlendorf"},"Tempelhof-Schöneberg":{"friedenau":"Friedenau","lichtenrade":"Lichtenrade","mariendorf":"Mariendorf","marienfelde":"Marienfelde","schoeneberg":"Schöneberg","tempelhof":"Tempelhof"},"Neukölln":{"britz":"Britz","buckow":"Buckow","gropiusstadt":"Gropiusstadt","neukoelln":"Neukölln","rudow":"Rudow"},"Treptow-Köpenick":{"adlershof":"Adlershof","alt-treptow":"Alt-Treptow","altglienicke":"Altglienicke","baumschulenweg":"Baumschulenweg","bohnsdorf":"Bohnsdorf","friedrichshagen":"Friedrichshagen","gruenau":"Grünau","johannisthal":"Johannisthal","koepenick":"Köpenick","mueggelheim":"Müggelheim","niederschoeneweide":"Niederschöneweide","oberschoeneweide":"Oberschöneweide","plaenterwald":"Plänterwald","rahnsdorf":"Rahnsdorf","schmoeckwitz":"Schmöckwitz"},"Marzahn-Hellersdorf":{"biesdorf":"Biesdorf","hellersdorf":"Hellersdorf","kaulsdorf":"Kaulsdorf","mahlsdorf":"Mahlsdorf","marzahn":"Marzahn"},"Lichtenberg":{"alt-hohenschoenhausen":"Alt-Hohenschönhausen","falkenberg":"Falkenberg","fennpfuhl":"Fennpfuhl","friedrichsfelde":"Friedrichsfelde","karlshorst":"Karlshorst","lichtenberg":"Lichtenberg","malchow":"Malchow","neu-hohenschoenhausen":"Neu-Hohenschönhausen","rummelsburg":"Rummelsburg","wartenberg":"Wartenberg"},"Reinickendorf":{"borsigwalde":"Borsigwalde","frohnau":"Frohnau","heiligensee":"Heiligensee","hermsdorf":"Hermsdorf","konradshoehe":"Konradshöhe","luebars":"Lübars","maerkisches-viertel":"Märkisches Viertel","reinickendorf":"Reinickendorf","tegel":"Tegel","waidmannslust":"Waidmannslust","wittenau":"Wittenau"}},"brandenburg":{"teltow":"Teltow","ruhlsdorf":"Ruhlsdorf (Teltow)","kleinmachnow":"Kleinmachnow","stahnsdorf":"Stahnsdorf","gueterfelde":"Güterfelde (Stahnsdorf)","schenkenhorst":"Schenkenhorst (Stahnsdorf)","sputendorf":"Sputendorf (Stahnsdorf)"},"postcodes":{"10115":["mitte","wedding"],"10117":["mitte","tiergarten"],"10119":["mitte","prenzlauer-berg"],"10178":["friedrichshain","mitte"],"10179":["friedrichshain","mitte"],"10243":["friedrichshain"],"10245":["friedrichshain"],"10247":["friedrichshain","prenzlauer-berg"],"10249":["friedrichshain","prenzlauer-berg"],"10315":["friedrichsfelde","lichtenberg","rummelsburg"],"10317":["friedrichsfelde","friedrichshain","karlshorst","rummelsburg"],"10318":["karlshorst","rummelsburg"],"10319":["friedrichsfelde"],"10365":["lichtenberg","rummelsburg"],"10367":["fennpfuhl","friedrichshain","lichtenberg"],"10369":["fennpfuhl"],"10405":["prenzlauer-berg"],"10407":["friedrichshain","prenzlauer-berg"],"10409":["prenzlauer-berg"],"10435":["mitte","prenzlauer-berg"],"10437":["prenzlauer-berg"],"10439":["pankow","prenzlauer-berg"],"10551":["moabit"],"10553":["charlottenburg","moabit"],"10555":["hansaviertel","moabit","tiergarten"],"10557":["hansaviertel","moabit","tiergarten"],"10559":["moabit"],"10585":["charlottenburg"],"10587":["charlottenburg"],"10589":["charlottenburg","charlottenburg-nord"],"10623":["charlottenburg","tiergarten"],"10625":["charlottenburg"],"10627":["charlottenburg"],"10629":["charlottenburg"],"10707":["charlottenburg","wilmersdorf"],"10709":["charlottenburg","halensee","wilmersdorf"],"10711":["charlottenburg","grunewald","halensee"],"10713":["halensee","wilmersdorf"],"10715":["wilmersdorf"],"10717":["wilmersdorf"],"10719":["charlottenburg","wilmersdorf"],"10777":["schoeneberg","wilmersdorf"],"10779":["schoeneberg","wilmersdorf"],"10781":["schoeneberg"],"10783":["kreuzberg","schoeneberg"],"10785":["kreuzberg","schoeneberg","tiergarten"],"10787":["charlottenburg","schoeneberg","tiergarten"],"10789":["charlottenburg","schoeneberg","wilmersdorf"],"10823":["schoeneberg"],"10825":["schoeneberg","wilmersdorf"],"10827":["friedenau","schoeneberg"],"10829":["schoeneberg"],"10961":["kreuzberg"],"10963":["kreuzberg","tiergarten"],"10965":["kreuzberg","neukoelln","schoeneberg","tempelhof"],"10967":["kreuzberg","neukoelln"],"10969":["kreuzberg"],"10997":["kreuzberg"],"10999":["kreuzberg"],"12043":["neukoelln"],"12045":["neukoelln"],"12047":["neukoelln"],"12049":["neukoelln"],"12051":["britz","neukoelln"],"12053":["neukoelln"],"12055":["neukoelln"],"12057":["britz","neukoelln"],"12059":["alt-treptow","neukoelln"],"12099":["britz","mariendorf","neukoelln","tempelhof"],"12101":["schoeneberg","tempelhof"],"12103":["schoeneberg","tempelhof"],"12105":["mariendorf","schoeneberg","tempelhof"],"12107":["buckow","lichtenrade","mariendorf","marienfelde"],"12109":["mariendorf","tempelhof"],"12157":["schoeneberg","steglitz"],"12159":["friedenau","schoeneberg"],"12161":["friedenau","steglitz"],"12163":["friedenau","steglitz"],"12165":["lichterfelde","steglitz"],"12167":["lankwitz","steglitz"],"12169":["schoeneberg","steglitz"],"12203":["dahlem","lichterfelde","steglitz"],"12205":["dahlem","lichterfelde"],"12207":["lankwitz","lichterfelde"],"12209":["lankwitz","lichterfelde"],"12247":["lankwitz","lichterfelde","steglitz"],"12249":["lankwitz","lichterfelde","marienfelde"],"12277":["lankwitz","lichtenrade","mariendorf","marienfelde"],"12279":["lankwitz","lichterfelde","marienfelde"],"12305":["buckow","lichtenrade","mariendorf"],"12307":["lichtenrade","marienfelde"],"12309":["lichtenrade"],"12347":["britz","neukoelln","tempelhof"],"12349":["britz","buckow"],"12351":["britz","buckow","gropiusstadt","rudow"],"12353":["buckow","gropiusstadt","rudow"],"12355":["altglienicke","rudow"],"12357":["buckow","gropiusstadt","rudow"],"12359":["britz","buckow","rudow"],"12435":["alt-treptow","kreuzberg","plaenterwald"],"12437":["baumschulenweg","johannisthal","niederschoeneweide","plaenterwald"],"12439":["adlershof","johannisthal","niederschoeneweide"],"12459":["karlshorst","koepenick","oberschoeneweide"],"12487":["adlershof","baumschulenweg","johannisthal","niederschoeneweide"],"12489":["adlershof","johannisthal"],"12524":["altglienicke","bohnsdorf"],"12526":["altglienicke","bohnsdorf","gruenau"],"12527":["gruenau","schmoeckwitz"],"12555":["kaulsdorf","koepenick","oberschoeneweide"],"12557":["koepenick"],"12559":["koepenick","mueggelheim"],"12587":["friedrichshagen","koepenick"],"12589":["rahnsdorf"],"12619":["hellersdorf","kaulsdorf"],"12621":["biesdorf","hellersdorf","kaulsdorf","mahlsdorf"],"12623":["kaulsdorf","koepenick","mahlsdorf"],"12627":["hellersdorf","kaulsdorf"],"12629":["hellersdorf"],"12679":["marzahn"],"12681":["alt-hohenschoenhausen","marzahn"],"12683":["biesdorf","marzahn"],"12685":["marzahn"],"12687":["marzahn"],"12689":["marzahn"],"13051":["alt-hohenschoenhausen","blankenburg","malchow","neu-hohenschoenhausen","stadtrandsiedlung-malchow","wartenberg"],"13053":["alt-hohenschoenhausen","marzahn","neu-hohenschoenhausen","weissensee"],"13055":["alt-hohenschoenhausen"],"13057":["falkenberg","marzahn","neu-hohenschoenhausen"],"13059":["neu-hohenschoenhausen","wartenberg"],"13086":["heinersdorf","prenzlauer-berg","weissensee"],"13088":["heinersdorf","prenzlauer-berg","stadtrandsiedlung-malchow","weissensee"],"13089":["blankenburg","heinersdorf","stadtrandsiedlung-malchow"],"13125":["blankenburg","buch","franzoesisch-buchholz","karow"],"13127":["blankenfelde","buch","franzoesisch-buchholz","niederschoenhausen","pankow"],"13129":["blankenburg","franzoesisch-buchholz","heinersdorf","pankow","stadtrandsiedlung-malchow"],"13156":["franzoesisch-buchholz","niederschoenhausen","pankow","reinickendorf","rosenthal"],"13158":["blankenfelde","franzoesisch-buchholz","niederschoenhausen","rosenthal","wilhelmsruh"],"13159":["blankenfelde","rosenthal"],"13187":["niederschoenhausen","pankow","prenzlauer-berg"],"13189":["pankow","prenzlauer-berg"],"13347":["gesundbrunnen","wedding"],"13349":["wedding"],"13351":["wedding"],"13353":["charlottenburg-nord","gesundbrunnen","moabit","wedding"],"13355":["gesundbrunnen","prenzlauer-berg"],"13357":["gesundbrunnen"],"13359":["gesundbrunnen","pankow","wedding"],"13403":["borsigwalde","reinickendorf","tegel","wittenau"],"13405":["reinickendorf","tegel","wedding"],"13407":["reinickendorf","wedding","wittenau"],"13409":["gesundbrunnen","reinickendorf","wedding"],"13435":["maerkisches-viertel","wittenau"],"13437":["reinickendorf","wittenau"],"13439":["maerkisches-viertel"],"13465":["frohnau","hermsdorf"],"13467":["hermsdorf"],"13469":["luebars","waidmannslust","wittenau"],"13503":["heiligensee","tegel"],"13505":["heiligensee","konradshoehe","tegel"],"13507":["tegel"],"13509":["borsigwalde","reinickendorf","tegel","waidmannslust"],"13581":["spandau","staaken","wilhelmstadt"],"13583":["falkenhagener-feld","spandau"],"13585":["falkenhagener-feld","hakenfelde","spandau"],"13587":["hakenfelde","spandau"],"13589":["falkenhagener-feld","hakenfelde"],"13591":["falkenhagener-feld","spandau","staaken"],"13593":["staaken","wilhelmstadt"],"13595":["wilhelmstadt"],"13597":["spandau","westend","wilhelmstadt"],"13599":["haselhorst","siemensstadt","tegel"],"13627":["charlottenburg","charlottenburg-nord","moabit","siemensstadt"],"13629":["charlottenburg-nord","siemensstadt","tegel"],"14050":["westend"],"14052":["spandau","westend"],"14053":["westend"],"14055":["grunewald","westend"],"14057":["charlottenburg","westend"],"14059":["charlottenburg","westend"],"14089":["gatow","kladow"],"14109":["nikolassee","wannsee"],"14129":["nikolassee","schlachtensee"],"14163":["nikolassee","schlachtensee","zehlendorf"],"14165":["zehlendorf"],"14167":["lichterfelde","zehlendorf"],"14169":["dahlem","lichterfelde","zehlendorf"],"14193":["dahlem","grunewald","nikolassee","schmargendorf"],"14195":["dahlem","grunewald","lichterfelde","schmargendorf","steglitz","wilmersdorf"],"14197":["friedenau","schmargendorf","steglitz","wilmersdorf"],"14199":["dahlem","grunewald","schmargendorf","wilmersdorf"],"14513":["ruhlsdorf","teltow"],"14532":["gueterfelde","kleinmachnow","schenkenhorst","sputendorf","stahnsdorf"],"15537":["schmoeckwitz"],"15566":["rahnsdorf"],"15569":["rahnsdorf"]}};
if (typeof module !== "undefined") module.exports = RetterAreas;

const RetterTariffs = (() => {
  const values = {
    shut: 85, shutAluminium: 100, locked: 95, travel: 35, interior: 30, carOlder: 140, carNewer: 190,
    cylinder: 45, mailbox: 40, fragment: 40, battery: 50, install: 70,
    bolt: 120, fittings: 40, lockRepair: 45, night: 60, sunday: 50,
    berlinTravel: 30, brandenburgTravel: 15, classStep: 20, drillCylinder: 45,
    dayStart: '08:00', dayEnd: '20:00',
    southwest: ['zehlendorf', 'dahlem', 'nikolassee', 'wannsee',
      'schlachtensee', 'lichterfelde', 'steglitz', 'grunewald'],
  };

  const areas = typeof module === 'undefined' ? RetterAreas : require('./service-areas.js');
  const berlin = new Set(Object.values(areas.berlin).flatMap(districts => Object.keys(districts)));
  const brandenburg = new Set(Object.keys(areas.brandenburg));

  const shutBase = { standard: values.shut, aluminium: values.shutAluminium };
  const carMakes = ["Audi", "BMW", "Citroën", "Dacia", "Fiat", "Ford", "Honda", "Hyundai", "Jeep", "Kia", "Land Rover", "Mazda", "Mercedes-Benz", "MINI", "Mitsubishi", "Nissan", "Opel", "Peugeot", "Renault", "SEAT", "Škoda", "Smart", "Suzuki", "Toyota", "Volkswagen", "Volvo"];
  const zoneExtras = {
    southwest: 0, berlin: values.berlinTravel, brandenburg: values.brandenburgTravel,
  };
  const surcharges = {
    regularDay: 0,
    regularNight: values.night,
    specialDay: values.sunday,
    specialNight: values.night + values.sunday,
  };

  const lockedClasses = ['0', 'A', 'B', 'C', 'D'];
  const lockedClassWork = Object.fromEntries(lockedClasses.map((grade, index) => [
    grade, values.locked + (index + 1) * values.classStep,
  ]));

  function timing(day, time) {
    const daytime = time >= values.dayStart && time < values.dayEnd;
    if (day === 'regular') return daytime ? 'regularDay' : 'regularNight';
    if (day === 'sunday' || day === 'holiday') return daytime ? 'specialDay' : 'specialNight';
    return null;
  }

  function zoneFor(area) {
    if (values.southwest.includes(area)) return 'southwest';
    if (berlin.has(area)) return 'berlin';
    if (brandenburg.has(area)) return 'brandenburg';
    return null;
  }

  function estimate({ type, construction, profile, grade, method, cylinder, area, day, time, period }) {
    if (!type || !area || (!period && (!day || !time))) return { kind: 'incomplete' };
    if (type === 'shut' && !construction) return { kind: 'incomplete' };
    if (type === 'locked' && (!profile || !grade || !method)) return { kind: 'incomplete' };

    const zone = zoneFor(area);
    if (!zone) return { kind: 'outside' };

    const band = period || timing(day, time);
    if (!Object.hasOwn(surcharges, band)) return { kind: 'unavailable' };
    const extraTravel = zoneExtras[zone];
    const surcharge = surcharges[band];

    if (type === 'shut') {
      const base = shutBase[construction];
      if (!Number.isFinite(base)) return { kind: 'unavailable' };
      return { kind: 'fixed', total: base + extraTravel + surcharge, extraTravel, surcharge };
    }

    if (type === 'locked') {
      const work = lockedClassWork[grade];
      if (!Number.isFinite(work)) return { kind: 'unavailable' };
      const travel = values.travel + extraTravel;
      const subtotal = work + travel + surcharge;
      if (method === 'withoutDrilling') {
        return { kind: 'starting', work, travel, surcharge, total: subtotal };
      }
      if (method === 'withDrilling') {
        if (cylinder === 'standard') {
          return { kind: 'starting', work, travel, surcharge, cylinderPrice: values.drillCylinder,
            total: subtotal + values.drillCylinder };
        }
        if (cylinder === 'upgrade') {
          return { kind: 'starting', work, travel, surcharge, cylinderByModel: true, total: subtotal };
        }
        return { kind: 'incomplete' };
      }
      return { kind: 'unavailable' };
    }

    if (type === 'interior' && zone === 'southwest' && band === 'regularDay') {
      return { kind: 'starting', work: values.interior };
    }

    return { kind: 'unavailable' };
  }

  const jobs = {
    repair: ['lockRepair', 'fittings', 'other'],
    locks: ['cylinder', 'install', 'bolt'],
    mailbox: ['mailbox'],
  };

  function postcodeArea(code) {
    const matches = areas.postcodes[code];
    if (!Array.isArray(matches) || !matches.length) return null;
    const first = zoneFor(matches[0]);
    return first && matches.every(area => zoneFor(area) === first) ? matches[0] : null;
  }

  function estimateVisit(form) {
    const area = form.area || postcodeArea(form.postcode);
    if (area) return estimateInArea(form, area);

    const matches = areas.postcodes[form.postcode];
    if (!Array.isArray(matches) || !matches.length) return { kind: 'incomplete' };

    const byZone = new Map();
    for (const district of matches) {
      const zone = zoneFor(district);
      if (!byZone.has(zone)) {
        byZone.set(zone, { districts: [], quote: estimateInArea(form, district) });
      }
      byZone.get(zone).districts.push(district);
    }
    const options = [...byZone.values()];
    // Work-only prices and requests for more details are the same in each zone.
    if (!Number.isFinite(options[0].quote.total)) return options[0].quote;
    options.sort((a, b) => a.quote.total - b.quote.total);
    return { kind: 'postcodeTotals', options };
  }

  function estimateInArea({ mode, item, job, repair, locks, ...details }, area) {
    const { period, type } = details;
    if (!zoneFor(area)) return { kind: 'outside' };

    if (mode === 'appointment') {
      const task = job === 'mailbox' ? job : { repair, locks }[job];
      if (!task || !Object.hasOwn(jobs, job) || !jobs[job].includes(task)) {
        return { kind: 'incomplete' };
      }
      if (task === 'other') return { kind: 'diagnosis' };
      return { kind: 'labour', work: values[task], note: 'appointment' };
    }

    if (!item || !Object.hasOwn(surcharges, period)) return { kind: 'incomplete' };
    if (item === 'car') {
      const {carMake,carYear} = details;
      if ((!carMakes.includes(carMake) && carMake !== 'other') || !carYear) return {kind:'incomplete'};
      if (carYear === 'unknown') return {kind:'carUnknown'};
      if (!['older','newer'].includes(carYear)) return {kind:'incomplete'};
      const extraTravel=zoneExtras[zoneFor(area)], surcharge=surcharges[period];
      return {kind:'starting', total:(carYear === 'newer' ? values.carNewer : values.carOlder) + extraTravel + surcharge, extraTravel, surcharge, car:true};
    }
    if (item === 'safe') return { kind: 'safe' };
    if (type === 'fragment') return { kind: 'labour', work: values.fragment, note: 'other', fixedWork: true };
    if (type === 'lockRepair') return { kind: 'labour', work: values.lockRepair, note: 'other' };
    if (type === 'interior') return { kind: 'labour', work: values.interior, note: 'other' };
    return estimate({ ...details, area });
  }

  return Object.freeze({ ...values, carMakes, lockedClasses, lockedClassWork, postcodeArea, estimate, estimateVisit });
})();
if (typeof module !== 'undefined') module.exports = RetterTariffs;
const calculator = root.querySelector('.calc-form');

if (calculator) {
  const output = root.querySelector('#retter-calc-result');
  const resultLabel = root.querySelector('.result-label');
  const copy = calculator.dataset;
  const selection = new URLSearchParams(location.search);
  const euros = value => new Intl.NumberFormat(document.documentElement.lang, {
    style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2,
  }).format(value);
  const from = value => copy.from.replace('{amount}', euros(value));
  const field = name => calculator.elements.namedItem(name);
  const carCopy = {"make": "Fahrzeugmarke", "model": "Modell (optional)", "year": "Baujahr", "select": "Bitte auswählen", "other": "Andere Marke", "older": "Bis einschließlich 2012", "newer": "Ab 2013", "unknown": "Baujahr nicht bekannt", "allIn": "Ab-Preis inklusive Anfahrt", "minimum": "Gilt für eine normale Fahrzeugöffnung. Den Endpreis klären wir vor der Anfahrt.", "newQuote": "Für Fahrzeuge ab Baujahr 2013 gilt ein höherer Preis. Den Endpreis nenne ich nach Prüfung von Modell, Baujahr und Situation.", "unknownQuote": "Bitte nennen Sie Modell und Baujahr für ein Angebot.", "missing": "Wählen Sie Marke und Baujahr und geben Sie Ortsteil oder PLZ sowie die Einsatzzeit an.", "moreArea": "Je nach Ortsteil kann die Anfahrt unterschiedlich ausfallen. Die Beträge sind Ab-Preise inklusive Anfahrt."};
  const carPanel=document.createElement('div');
  carPanel.className='rtr-car-fields';
  carPanel.hidden=true;
  const makeOptions=RetterTariffs.carMakes.map(m=>'<option value="'+m+'">'+m+'</option>').join('');
  carPanel.innerHTML='<label class="calc-field"><span>'+carCopy.make+'</span><select name="carMake"><option value="">'+carCopy.select+'</option>'+makeOptions+'<option value="other">'+carCopy.other+'</option></select></label>'
    +'<label class="calc-field"><span>'+carCopy.year+'</span><select name="carYear"><option value="">'+carCopy.select+'</option><option value="older">'+carCopy.older+'</option><option value="newer">'+carCopy.newer+'</option><option value="unknown">'+carCopy.unknown+'</option></select></label>'
    +'<label class="calc-field"><span>'+carCopy.model+'</span><input type="text" name="carModel" maxlength="45" autocomplete="off"></label>';
  const carOption=field('item');
  const carLabel=carOption.closest('label');
  carLabel.after(carPanel);
  const carStyle=document.createElement('style');
  carStyle.textContent='#preisrechner .rtr-car-fields:not([hidden]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:.25rem 0 .45rem} #preisrechner .rtr-car-fields>label:last-child{grid-column:1/-1} #preisrechner .rtr-car-fields span{display:block;font-weight:650} #preisrechner .rtr-car-fields select,#preisrechner .rtr-car-fields input{width:100%;min-width:0} @media(max-width:520px){ #preisrechner .rtr-car-fields:not([hidden]){grid-template-columns:1fr} }';
  carPanel.before(carStyle);

  const postcode = field('postcode');
  const area = field('area');
  const areaGroups = [...area.children];
  const areaOptions = [...area.options];
  const areaNames = new Map(areaOptions.map(option => [option.value, option.textContent]));
  const postcodeHint = calculator.querySelector('#calc-postcode-hint');
  const postcodeMatches = calculator.querySelector('.calc-postcode-matches');
  const postcodes = RetterAreas.postcodes;

  const etaBox=root.querySelector('.rtr-eta');
  const etaTime=etaBox.querySelector('strong');
  const etaNear = new Set(['zehlendorf','nikolassee','schlachtensee','dahlem','lichterfelde']);
  const etaMid = new Set([...RetterTariffs.southwest,
    'wilmersdorf','charlottenburg','schoeneberg','friedenau','tempelhof',
    ...Object.keys(RetterAreas.brandenburg)]);
  const etaKnown = new Set([...Object.values(RetterAreas.berlin).flatMap(d=>Object.keys(d)),...Object.keys(RetterAreas.brandenburg)]);
  function showEta(form) {
    const choices = form.area ? [form.area] : /^\d{5}$/.test(form.postcode || '') ? (postcodes[form.postcode] || []) : [];
    const minutes = form.mode !== 'urgent' ? [] : choices.filter(area=>etaKnown.has(area))
      .map(area=>etaNear.has(area)?20:etaMid.has(area)?30:40);
    etaBox.hidden = !minutes.length;
    const min=Math.min(...minutes),max=Math.max(...minutes);
    const value=minutes.length ? etaBox.dataset.prefix+(min===max?min:min+'–'+max)+etaBox.dataset.suffix : '';
    if(etaTime.textContent!==value) etaTime.textContent=value;
  }

  let previousPostcode;
  const presetPostcode = selection.get('plz');
  if (/^[0-9]{5}$/.test(presetPostcode ?? '')) postcode.value = presetPostcode;

  if (selection.get('mode') === 'appointment') field('mode').value = 'appointment';
  for (const name of ['type', 'area', 'item', 'job']) {
    const select = field(name);
    const preset = selection.get(name) || mountDefaults[name];
    if ([...select.options].some(option => option.value === preset)) select.value = preset;
  }


  const apptForm=calculator.querySelector('.rtr-appt');
  const apptStatus=apptForm.querySelector('.rtr-appt-status');
  const apptSubmit=apptForm.querySelector('button');
  const apptCopy={"title": "Termin anfragen", "hint": "Ich melde mich telefonisch zur Terminabsprache. Ihre Anfrage wird mir über Telegram zugestellt.", "name": "Name", "phone": "Rückrufnummer", "date": "Wunschtermin (optional)", "time": "Uhrzeit (optional)", "notes": "Was soll ich vor Ort wissen? (optional)", "privacy": "Ich habe die {link} gelesen.", "link": "Datenschutzhinweise", "send": "Anfrage senden", "busy": "Wird gesendet …", "ok": "Anfrage gesendet. Ich melde mich bei Ihnen. Der Termin ist noch nicht bestätigt.", "fail": "Der Versand konnte nicht bestätigt werden. Bitte rufen Sie mich an, wenn Sie sicher sein möchten, dass die Anfrage angekommen ist.", "job": "Bitte wählen Sie eine Leistung aus.", "area": "Bitte geben Sie Ihre fünfstellige PLZ ein oder wählen Sie einen Ortsteil.", "details": "Bitte prüfen Sie Name und Telefonnummer.", "timeError": "Bitte wählen Sie zur Uhrzeit auch ein Datum.", "dateError": "Bitte wählen Sie ein Datum ab heute."};
  const todayBerlin=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const apptDate=field('appt_date');
  const showAppointment=(enabled)=>{
    apptForm.hidden=!enabled;
    apptForm.disabled=!enabled;
    if(enabled) apptDate.min=todayBerlin();
  };
  let sending=false, lastSent='';
  const apptSay=(key,state='')=>{apptStatus.textContent=apptCopy[key];apptStatus.dataset.state=state;};
  const getText=(name)=>field(name)?.value ? field(name).selectedOptions[0]?.textContent.trim() || '' : '';
  const deJobs={repair:'Türreparatur',locks:'Schlosswechsel / Montage',mailbox:'Briefkasten öffnen',lockRepair:'Schloss / Riegel reparieren',fittings:'Beschläge / Scharniere',other:'Sonstige Reparatur',cylinder:'Schließzylinder wechseln',install:'Schloss einbauen',bolt:'Zusatzriegel einbauen'};
  async function sendAppointment(event){
    event.preventDefault();
    if(apptForm.disabled||sending) return;
    const data=Object.fromEntries(new FormData(calculator));
    if(data.mode!=='appointment') return;
    const name=String(data.appt_name||'').trim();
    const phone=String(data.appt_phone||'').trim();
    const phoneDigits=phone.replace(/\D/g,'').length;
    if(!name||phoneDigits<6||phoneDigits>17){apptSay('details','error');field(!name?'appt_name':'appt_phone').focus();return;}
    const task=data.job==='mailbox'?'mailbox':data[data.job];
    if(!task||!Object.hasOwn(deJobs,task)){apptSay('job','error');field(!data.job?'job':data.job).focus();return;}
    const plz=/^\d{5}$/.test(data.postcode||'')?data.postcode:'';
    const district=data.area&&data.area!=='other'?getText('area'):'';
    if(!plz&&!district){apptSay('area','error');field('postcode').focus();return;}
    if(data.appt_date&&data.appt_date<todayBerlin()){apptSay('dateError','error');apptDate.focus();return;}
    if(data.appt_time&&!data.appt_date){apptSay('timeError','error');apptDate.focus();return;}
    if(data.appt_privacy!=='1'||data.appt_website)return;
    const note=(data.appt_note||'').trim();
    const cleanPrice=RetterTariffs.estimateVisit({...data,area:data.area==='other'?'':data.area});
    const message=[
      'TERMINANFRAGE aus dem Preisrechner (kein Notfall; Termin noch nicht bestätigt).','Leistung: '+deJobs[task],plz&&'PLZ: '+plz,district&&'Ortsteil: '+district,
      data.appt_date&&'Wunschtermin (Berlin): '+data.appt_date.split('-').reverse().join('.')+(data.appt_time?' '+data.appt_time:''),
      cleanPrice.kind==='labour'&&'Preis laut Rechner: ab '+cleanPrice.work+' € (Arbeit; Anfahrt und Material ggf. separat)',
      note&&'Kundennotiz: '+note,'Sprache: DE'
    ].filter(Boolean).join('\n');
    const fingerprint=JSON.stringify([name,phone,message]);
    if(fingerprint===lastSent){apptSay('ok','success');return;}
    const form=new FormData();
    for(const [k,v] of Object.entries({name,phone,message,source:'retter_calculator_appointment',privacy:'1',website:data.appt_website||''}))form.set(k,v);
    const token=document.querySelector('meta[name=csrf-token]')?.content;
    const headers={'X-OCTOBER-REQUEST-HANDLER':'onSendContact','X-OCTOBER-REQUEST-PARTIALS':'','X-Requested-With':'XMLHttpRequest','Accept':'application/json'};
    if(token)headers['X-CSRF-TOKEN']=token;
    sending=true;apptSubmit.disabled=true;apptSubmit.textContent=apptCopy.busy;
    apptSay('busy');
    try{
      const response=await fetch('/kontakt',{method:'POST',credentials:'same-origin',headers,body:form});
      if(!response.ok||(await response.json()).success!==true)throw new Error('delivery');
      lastSent=fingerprint;
      apptSay('ok','success');
      for(const fieldName of ['appt_name','appt_phone','appt_date','appt_time','appt_note']) field(fieldName).value='';
      field('appt_privacy').checked=false;
      try { window.RetterAnalytics?.trackFormSuccess(); }catch{}
    }catch{apptSay('fail','error');}
    finally{sending=false;apptSubmit.disabled=false;apptSubmit.textContent=apptCopy.send;}
  }

  function show(node, visible) {
    node.hidden = !visible;
    for (const input of node.querySelectorAll('select, input')) input.disabled = !visible;
  }

  function updatePostcode() {
    postcode.value = postcode.value.replace(/\D/g, '');
    const code = postcode.value;
    if (code === previousPostcode) return;

    const complete = code.length === 5;
    const matches = complete ? postcodes[code] : null;
    const allowed = complete ? matches || ['other'] : null;
    const oldArea = area.value;
    const choices = allowed
      ? areaOptions.filter(option => !option.value || allowed.includes(option.value))
      : areaGroups;
    area.replaceChildren(...choices.map(choice => choice.cloneNode(true)));
    if (previousPostcode === undefined || !code) {
      if (Array.from(area.options).some(option => option.value === oldArea)) area.value = oldArea;
    }
    if (allowed?.length === 1) area.value = allowed[0];

    if (!code) postcodeHint.textContent = copy.calcpostcodehint;
    else if (code.length < 5) postcodeHint.textContent = copy.calcpostalincomplete;
    else if (!complete) postcodeHint.textContent = copy.calcpostaltoolong;
    else if (!matches) postcodeHint.textContent = copy.calcpostaloutside;
    else if (matches.length === 1) postcodeHint.textContent = copy.calcpostalmatch;
    else if (RetterTariffs.postcodeArea(code)) postcodeHint.textContent = copy.calcpostalsame;
    else postcodeHint.textContent = copy.calcpostalseveral;

    const buttons = matches ? choices.filter(option => option.value).map(option => {
      const button = line('button', option.textContent, 'postcode-choice');
      button.type = 'button';
      button.dataset.area = option.value;
      return button;
    }) : [];
    postcodeMatches.replaceChildren(...buttons);
    postcodeMatches.hidden = !buttons.length;
    previousPostcode = code;
  }

  function line(tag, content, className) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = content;
    return element;
  }

  function priceLine(label, value) {
    const row = document.createElement('div');
    row.className = 'result-row';
    row.append(line('span', label, ''), line('strong', value, ''));
    return row;
  }

  function areaLabel(districts) {
    return districts.map(district => areaNames.get(district)).join(', ');
  }

  function doorPreview(form) {
    resultLabel.textContent = copy.calcdoorpreview;
    const options = form.construction ? [form.construction] : ['standard', 'aluminium'];
    const kinds = { standard: copy.calcpreviewstandard, aluminium: copy.calcpreviewaluminium };
    const rows = [];

    for (const construction of options) {
      const quote = RetterTariffs.estimateVisit({
        ...form, construction, type: 'shut', period: form.period || 'regularDay',
      });
      if (quote.kind === 'postcodeTotals') {
        rows.push(line('p', kinds[construction], 'result-group-title'));
        for (const { districts, quote: rate } of quote.options) {
          rows.push(priceLine(areaLabel(districts), euros(rate.total)));
        }
      } else if (quote.kind === 'fixed') {
        rows.push(priceLine(kinds[construction], euros(quote.total)));
      }
    }
    if (!form.period) rows.push(line('p', copy.daytag, 'result-description'));
    return rows;
  }


  const callLink=root.querySelector('.calc-actions a[href^="tel:"]');
  const noticeText="Beim Tippen auf „Anrufen“ oder „WhatsApp“ erhält RETTER Ihre Tarifauswahl und den Ortsteil, ohne Namen oder Telefonnummer.";
  if(callLink) {
    const hint=line('p',noticeText,'result-description');
    callLink.closest('.calc-actions').after(hint);
  }
  let callDetails = null;
  const lastContactClicks = new Map();
  function quoteForNotice(form,quote,result) {
    if(!['urgent','appointment'].includes(form.mode))return null;
    const job = form.mode==='appointment'
      ? ['repair','locks','mailbox'].includes(form.job) ? 'appointment-'+form.job : ''
      : ['door','car','safe'].includes(form.item)
        ? form.item+'-'+(form.item==='door' && ['shut','locked','interior','fragment','lockRepair','unknown'].includes(form.type)?form.type:'none') : '';
    if(!job || job==='door-none')return null;
    let tariff='manual';
    if(quote.kind==='fixed' && Number.isFinite(quote.total))tariff='fixed:'+quote.total;
    if(quote.kind==='starting' && Number.isFinite(quote.total))tariff=(quote.cylinderByModel?'from-excl:':'from:')+quote.total;
    if(quote.kind==='labour')tariff=(quote.fixedWork?'work-fixed:':'work-from:')+quote.work;
    if(quote.kind==='starting' && !Number.isFinite(quote.total) && Number.isFinite(quote.work))tariff='work-from:'+quote.work;
    if(quote.kind==='postcodeTotals'){
      const totals=quote.options.map(x=>x.quote.total).filter(Number.isFinite);
      if(totals.length)tariff=(quote.options[0]?.quote.kind==='fixed'?'range:':'range-from:')+Math.min(...totals)+'-'+Math.max(...totals);
    }
    if(tariff==='manual' && resultLabel.textContent===copy.calcdoorpreview){
      const totals=result.flatMap(el=>[...el.querySelectorAll('strong')]).map(el=>Number(el.textContent.replace(/\D/g,''))).filter(x=>x>0);
      if(totals.length)tariff='preview:'+Math.min(...totals)+'-'+Math.max(...totals);
    }
    const selectedArea=/^[a-z0-9-]{1,50}$/.test(form.area||'')&&form.area!=='other'?form.area:'';
    return {job,area:selectedArea,tariff,lang:"de"};
  }
  function notifyContactClick(event, channel) {
    if (!event.isTrusted || !callDetails) return;
    const body = JSON.stringify({...callDetails, channel});
    const now = Date.now(), previous = lastContactClicks.get(channel);
    if (previous?.body === body && now - previous.at < 12000) return;
    lastContactClicks.set(channel, {body, at: now});
    const type = 'text/plain;charset=UTF-8';
    try {
      if (typeof fetch === 'function') {
        fetch('/calculator-call.php', {method:'POST', headers:{'Content-Type':type}, body, keepalive:true, credentials:'omit'}).catch(() => {});
        return;
      }
    } catch {}
    try { navigator.sendBeacon?.('/calculator-call.php', new Blob([body], {type})); } catch {}
  }
  callLink?.addEventListener('click', event => notifyContactClick(event, 'call'), {capture:true});
  root.querySelector('.calc-actions a[href^="https://wa.me/"]')?.addEventListener('click', event => notifyContactClick(event, 'whatsapp'));
  function update() {
    const mode = field('mode').value;
    const urgent = mode === 'urgent';
    showAppointment(mode === 'appointment');
    const isDoor = urgent && field('item').value === 'door';
    const isCar = urgent && field('item').value === 'car';
    show(carPanel,isCar);
    const type = field('type').value;
    const isLocked = isDoor && type === 'locked';
    const job = field('job').value;

    for (const panel of calculator.querySelectorAll('[data-mode]')) {
      show(panel, panel.dataset.mode === mode);
    }
    show(calculator.querySelector('[data-item="door"]'), isDoor);
    show(calculator.querySelector('[data-door="shut"]'), isDoor && type === 'shut');
    show(calculator.querySelector('[data-door="locked"]'), isLocked);
    show(calculator.querySelector('.calc-cylinder'), isLocked && field('method').value === 'withDrilling');
    for (const group of calculator.querySelectorAll('[data-job]')) {
      show(group, !urgent && group.dataset.job === job);
    }

    const form = Object.fromEntries(new FormData(calculator));
    if (postcode.value && postcode.value.length !== 5) form.area = '';
    showEta(form);
    for (const button of postcodeMatches.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.area === area.value));
    }
    const quote = RetterTariffs.estimateVisit(form);
    const result = [];
    resultLabel.textContent = Number.isFinite(quote.total) ? copy.calctotal : resultLabel.dataset.default;
    if (quote.cylinderByModel) resultLabel.textContent = copy.calccylinderexcluded;
    if (quote.kind === 'incomplete' && isDoor && (!type || type === 'shut') &&
        Object.hasOwn(postcodes, form.postcode) && form.construction !== 'unknown') {
      result.push(...doorPreview(form));
    } else if (quote.kind === 'postcodeTotals') {
      resultLabel.textContent = copy.calctotalbyarea;
      for (const { districts, quote: rate } of quote.options) {
        result.push(priceLine(areaLabel(districts), rate.kind === 'fixed' ? euros(rate.total) : from(rate.total)));
      }
      if (isCar) {
        resultLabel.textContent=carCopy.allIn;
        result.push(line('p',carCopy.moreArea,'result-description'));
      } else if (quote.options[0].quote.cylinderByModel) {
        result.push(line('p', copy.calccylinderexcluded, 'result-description'));
      } else if (quote.options[0].quote.kind === 'fixed') {
        result.push(line('p', copy.calcfixed, 'result-description'));
      }
    } else if (quote.kind === 'fixed') {
      result.push(line('strong', euros(quote.total), 'result-price'));
      if (quote.work !== undefined) result.push(priceLine(copy.calcwork, euros(quote.work)));
      if (quote.travel !== undefined) result.push(priceLine(copy.calctravel, euros(quote.travel)));
      if (quote.extraTravel) result.push(priceLine(copy.calcextratravel, euros(quote.extraTravel)));
      if (quote.surcharge) result.push(priceLine(copy.calcsurcharge, euros(quote.surcharge)));
      result.push(line('p', form.type === 'locked' ? copy.calclockednote : copy.calcfixed, 'result-description'));
    } else if (quote.kind === 'starting' && quote.car) {
      resultLabel.textContent=carCopy.allIn;
      result.push(line('strong',from(quote.total),'result-price'));
      if(quote.extraTravel) result.push(priceLine(copy.calcextratravel,euros(quote.extraTravel)));
      if(quote.surcharge) result.push(priceLine(copy.calcsurcharge,euros(quote.surcharge)));
      result.push(line('p',carCopy.minimum,'result-description'));
    } else if (quote.kind === 'carUnknown' || (isCar && quote.kind === 'incomplete')) {
      result.push(line('p',quote.kind === 'carUnknown' ? carCopy.unknownQuote : carCopy.missing,'result-main'));
    } else if (quote.kind === 'starting') {
      if (Number.isFinite(quote.total)) result.push(line('strong', from(quote.total), 'result-price'));
      result.push(priceLine(copy.calcwork, from(quote.work)),
        priceLine(copy.calctravel, quote.travel === undefined ? copy.pricetravelseparate : from(quote.travel)));
      if (quote.surcharge) result.push(priceLine(copy.calcsurcharge, euros(quote.surcharge)));
      if (quote.cylinderPrice) result.push(priceLine(copy.calccylinderstandard, euros(quote.cylinderPrice)));
      if (quote.cylinderByModel) result.push(priceLine(copy.calccylinderupgrade, copy.calccylindermodel));
      if (form.type === 'locked') result.push(line('p', copy.calclockednote, 'result-description'));
    } else if (quote.kind === 'labour') {
      const notes = {
        appointment: copy.calcappointmentnote, car: copy.calccarnote, other: copy.calcothercosts,
      };
      resultLabel.textContent = copy.calcappointmentprice;
      result.push(line('strong', quote.fixedWork ? euros(quote.work) : from(quote.work), 'result-price'),
        line('p', notes[quote.note], 'result-description'));
    } else {
      const messages = {
        incomplete: copy.calcinitial, unavailable: copy.calcunavailable, outside: copy.calcoutside,
        safe: copy.calcsafenote, diagnosis: copy.calcdiagnosticnote,
      };
      result.push(line('p', messages[quote.kind], 'result-main'));
    }
    callDetails=quoteForNotice(form,quote,result);
    output.replaceChildren(...result);
  }

  postcode.addEventListener('input', updatePostcode);
  postcode.addEventListener('change', updatePostcode);
  postcodeMatches.addEventListener('click', event => {
    const choice = event.target.closest('button[data-area]');
    if (!choice) return;
    area.value = choice.dataset.area;
    update();
  });
  calculator.addEventListener('input', event=>{if(!apptForm.contains(event.target))update();});
  calculator.addEventListener('change', event=>{if(!apptForm.contains(event.target))update();});
  calculator.addEventListener('submit', sendAppointment);
  updatePostcode();
  update();
}


})();

})();

