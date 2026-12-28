# KörperAtlas — Interaktiver Anatomie-Explorer

Eine plattformunabhängige Web-Applikation zur interaktiven Erkundung der menschlichen Anatomie **von Kopf bis Fuß** — vollständig umschaltbar zwischen **drei Wissensstufen** sowie **Dark- & Light-Mode**.

## Features

- **3 umschaltbare Wissensstufen (jederzeit im Header wechselbar)**:
  - **Einstieg**: Anschaulich, leicht verständlich und bildhaft erklärt.
  - **Vertieft**: Detaillierte Anatomie, Physiologie und Fachbegriffe.
  - **Fachwissen**: *Terminologia Anatomica*, Histologie, Biochemie und klinische Zusammenhänge.
- **Vollständiger Kopf-bis-Fuß-Atlas (11 Körpersysteme)**:
  - Nervensystem, Sinnesorgane, Herz-Kreislauf-System, Atmungssystem, Verdauungssystem, Harnsystem, Bewegungsapparat (inkl. Knochen-Lexikon mit deutschen & lateinischen Bezeichnungen), Hormonsystem, Immun- & Lymphsystem (inkl. bakterieller vs. viraler Abwehr), Haut & Thermoregulation sowie Fortpflanzungssystem (weiblich & männlich).
- **Interaktiver 3D-Ganzkörper-Atlas (WebGL / Three.js)**:
  - Echte anatomische 3D-Scan-Modelle (`open-anatomy-3d`, **BodyParts3D**, **Z-Anatomy** & **OrganUI** — männlich & weiblich) mit ein- und ausblendbaren Ebenen, Muskel-Unterebenen (inkl. Gesichtsmuskulatur), echten 3D-Ohren, Lymphsystem, Lungen, Nervenbahnen, Smart-X-Ray-Fokus und Regionen-Kamera.
- **3D-Zerlegung / Anatomische 3D-Detailansichten & 2D-Lehrtafeln**:
  - Umschaltbar zwischen Einzelorgan und Gesamtsystem in echten medizinischen 3D-Zerlegungen (mehrteilige Scan-Baugruppen mit deutscher & lateinischer Beschriftung) sowie lehrbuchartigen 2D-Querschnittstafeln.
- **Interaktive Physiologie-Simulationen (im Detailpanel & im Labor-Modus)**:
  - Herzschlag mit interaktiver Phasenwahl (Füllung, Vorhofsystole, Anspannung S1, Austreibung, Entspannung S2) & EKG/Wiggers, Atmung & Alveole, Nervenimpuls & Synapse, Verdauungsstationen (u. a. Zunge, Speiseröhre, Magen, Leber, Darm), Nierenfiltration, Muskel- & Gelenkmechanik, Auge & Ohr, Blutzucker-Regelkreis, Thermoregulation sowie Immunabwehr (bakteriell vs. viral).
- **Dual-Design**: Umschaltbar zwischen **Dark Mode** (wissenschaftlicher Atlas) und **Light Mode** (medizinisches Lehrbuch).
- **Sofortsuche** (Alltagsnamen, deutsche Begriffe, Latein wie *Cor* oder *Hepar*) und **Entdecker-Fortschritt** (`localStorage`).

## Lokal starten

```bash
npm install
npm run dev
```

`npm install` führt automatisch `postinstall` (`scripts/copy-models.mjs`) aus:
- Kopiert `anatomy-male.glb` und `anatomy-female.glb` (`open-anatomy-3d`) nach `public/models/`.
- Kopiert den Three.js Draco-Decoder (`draco_decoder.js`, `draco_decoder.wasm`, `draco_wasm_wrapper.js`) nach `public/draco/` für Offline- und GitHub-Pages-Unterstützung.
- Lädt die 32 medizinischen 3D-Scan-GLBs (`scripts/fetch-medical-models.mjs`, idempotent) nach `public/models/medical/`.

## Build

```bash
npx tsc --noEmit && npm run build
```

Die Vite-Konfiguration nutzt `base: './'`, sodass der Build sowohl lokal als auch unter einem Unterpfad wie GitHub Pages (`/AnatomyExplorer/`) funktioniert.

## Deployment (GitHub Pages)

Der Workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) baut und veröffentlicht `dist/` automatisch bei jedem Push auf `main` (und manuell via `workflow_dispatch`).

## Quellen & Lizenzen (Open-Access 3D-Anatomie)

- **BodyParts3D** — © The Database Center for Life Science (DBCLS), lizenziert unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) / [CC BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/).
- **Z-Anatomy** — © Z-Anatomy / Gauthier Kervyn & Mitwirkende, lizenziert unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- **OrganUI** — kuratierte, mehrteilige WebGL-Organmodelle basierend auf BodyParts3D & Z-Anatomy (`github.com/organui`).
- **open-anatomy-3d** — männliches & weibliches Ganzkörper-GLB-Referenzmodell, lizenziert unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Z-Anatomy Ganzkörper-Systeme** (Lymph-, Nerven- & Gefäßsystem) via `nqwrc/3d-anatomy`.
