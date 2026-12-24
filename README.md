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
  - Echte anatomische 3D-Modelle (`open-anatomy-3d`, männlich & weiblich) mit ein- und ausblendbaren Ebenen, Muskel-Unterebenen (inkl. Gesichtsmuskulatur), peripheren Nervenbahnen, Smart-X-Ray-Fokus und Regionen-Kamera.
- **3D-Explosionsansichten & 2D-Lehrtafeln**:
  - Umschaltbar zwischen Einzelorgan und Gesamtsystem in technischen CAD-3D-Explosionsansichten sowie detaillierten 2D-Querschnittstafeln.
- **Interaktive Physiologie-Simulationen (im Detailpanel & im Labor-Modus)**:
  - Herzschlag & EKG, Atmung & Alveole, Nervenimpuls & Synapse, Verdauungsstationen (u. a. Zunge, Speiseröhre, Magen, Leber, Darm), Nierenfiltration, Muskel- & Gelenkmechanik, Auge & Ohr, Blutzucker-Regelkreis, Thermoregulation sowie Immunabwehr (bakteriell vs. viral).
- **Dual-Design**: Umschaltbar zwischen **Dark Mode** (wissenschaftlicher Atlas) und **Light Mode** (medizinisches Lehrbuch).
- **Sofortsuche** (Alltagsnamen, deutsche Begriffe, Latein wie *Cor* oder *Hepar*) und **Entdecker-Fortschritt** (`localStorage`).

## Lokal starten

```bash
npm install
npm run dev
```

`npm install` führt automatisch `postinstall` (`scripts/copy-models.mjs`) aus und kopiert `anatomy-male.glb` sowie `anatomy-female.glb` nach `public/models/`.

## Build

```bash
npx tsc --noEmit && npm run build
```

Die Vite-Konfiguration nutzt `base: './'`, sodass der Build sowohl lokal als auch unter einem Unterpfad wie GitHub Pages (`/AnatomyExplorer/`) funktioniert.

## Deployment (GitHub Pages)

Der Workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) baut und veröffentlicht `dist/` automatisch bei jedem Push auf `main` (und manuell via `workflow_dispatch`).
