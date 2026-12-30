# Mojora Learn

**[Lern-App direkt öffnen – Smartphone und Desktop](https://mojora-learn.decent-rice-8696.chatgpt.site)**

[![QR-Code zur öffentlichen Mojora-Learn-App](docs/Mojora-Learn-QR.png)](https://mojora-learn.decent-rice-8696.chatgpt.site)

Die App ist ohne Installation öffentlich erreichbar. Im Querformat sind die Präsentationsfolien besonders gut lesbar.

Öffentliche interaktive Lehrdemo von Mojora AI, basierend auf der NextGen-Fassung aus Oktober 2026. Die historische Präsentation ist **nicht** das aktuelle vollständige Kursprogramm. Aktueller Workshop: https://mojora.ai/schulungen/mojora-ai-nextgen.

Kontakt: [mojora.ai](https://mojora.ai) · [office@mojora.ai](mailto:office@mojora.ai) · +43 670 350 13 37.

## Datenschutz
Diese Fassung ist eine statische Browser-Anwendung; keine Datenbank, kein externer KI-Feedback-Aufruf, keine Benutzerkonten, keine Tracker. Datenschutzübungen nutzen lokal hinterlegte Antworten, ohne Freitextübertragung. Das Quiz kann Antworten lokal im Browser speichern; kein Ergebnis wird versendet. Externe Links sind freiwillige Navigation zu Anbieter- und Quellenwebseiten; deren Datenschutzregeln gelten dort.

## Aktualität und Quellen

Die Lehrdemo enthält vereinfachte Erklärungen und historische Beispiele. Preise, Modellnamen, Funktionen und Anbieterbedingungen können sich geändert haben; nutze die Anbieterquellen. Aktuelle amtliche Grundlagen: [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [KI-Verordnung](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), [Änderungsverordnung 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj). Kein Ersatz für Rechtsberatung oder datenschutzrechtliche Prüfung durch die Einrichtung.

## Entwicklung
Node.js und npm, danach `npm ci`, `npm run dev`, `npm run build`, `npm test`. Nur offizielle npm-Abhängigkeiten installieren. Der Produktionsbetrieb ist eine statische Bereitstellung des Build-Ordners.

## Prüfstand

Die neuen Firmen- und QR-Daten sind verifiziert. Die statische Quellfassung wurde auf verbliebene Cloud- und Geheimnispfade geprüft. Die festgeschriebenen npm-Pakete wurden aus dem offiziellen Registry in einer getrennten Testkopie ohne Installationsskripte installiert. TypeScript-Prüfung, 17 Unit-Tests (2 Dateien), statischer Produktions-Build und ein zusätzlicher lokaler 13-Fälle-Test sind bestanden. Ein isolierter headless-Chrome-Kurztest bestand Startfolie, Navigation, lokale Datenschutzübung, Quizansicht und Schlussfolie mit QR; keine externen Anfragen und keine Seitenfehler. Vollständige Browser-/Geräte-/Inhaltsabnahme aller 113 Folien steht aus. Die Drittanbieterhinweise sind in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) dokumentiert.

## Rechte
© 2026 Mojora AI / Mojtaba Akhundzadeh. Alle Rechte vorbehalten. Öffentliche Ansicht der Lehrdemo erlaubt; kein Open-Source-Lizenzversprechen für Mojora-eigenen Code, Kursmaterialien, Konzept, Marken oder Designs. Selbstständige Drittkomponenten behalten ihre jeweiligen Lizenzen. Neue lokale SVG-Illustrationen ersetzen Medien mit nicht nachgewiesenen Rechten; keine Originale des alten Cloudprojekts enthalten.
