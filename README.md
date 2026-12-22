# KörperAtlas — Interaktiver Anatomie-Explorer

Eine plattformunabhängige Web-Applikation zur interaktiven Erkundung der menschlichen Anatomie **von Kopf bis Fuß** — vollständig umschaltbar zwischen **drei Wissensstufen** sowie **Dark- & Light-Mode**.

## Features

- **3 umschaltbare Wissenslevel (jederzeit im Header wechselbar)**:
  - **Grundschule**: Einfach, bildhaft und mit Alltagsvergleichen erklärt.
  - **Matura**: Präzise Fachbegriffe, physiologische Abläufe und Prüfungswissen.
  - **Universität**: *Terminologia Anatomica*, Histologie, biochemische/molekulare Mechanismen & klinische Korrelationen.
- **Vollständiger Kopf-bis-Fuß-Atlas (11 Körpersysteme, 47 Strukturen)**:
  - Nervensystem, Sinnesorgane, Herz-Kreislauf-System, Atmungssystem, Verdauungssystem, Harnsystem, Bewegungsapparat, Hormonsystem, Immun- & Lymphsystem, Haut & Thermoregulation sowie Fortpflanzungssystem.
- **Interaktive Ganzkörper-SVG-Karte**:
  - Ein- und ausblendbare anatomische Ebenen (Körper & Haut, Skelett, Muskeln, Organe, Kreislauf, Nerven, Immun & Hormone).
  - Regionen-Fokus (*Ganzkörper*, *Kopf & Hals*, *Brustkorb*, *Bauch & Becken*, *Arme & Hände*, *Beine & Füße*) & Zoom-Steuerung.
- **10 interaktive Physiologie-Simulationen (im Detailpanel & im Labor-Modus)**:
  1. Herzschlag, Klappen & EKG (BPM-Regler)
  2. Atmung, Zwerchfell & Alveole (O₂/CO₂-Diffusion)
  3. Nervenimpuls (saltatorische Leitung & Synapse)
  4. Reise der Nahrung (6 Verdauungsstationen)
  5. Nierenfiltration / Nephron (Wasserhaushalt & ADH)
  6. Muskel- & Gelenkmechanik (Antagonisten & Sarkomer)
  7. Auge (Akkommodation) & Ohr (Schall & Tonotopie)
  8. Blutzucker-Hormonregelkreis (Insulin & Glukagon)
  9. Haut & Thermoregulation (Kälte vs. Hitze)
  10. Immunabwehr in Aktion (4 Phasen)
- **Dual-Design**: Umschaltbar zwischen **Dark Mode** (wissenschaftlicher Atlas) und **Light Mode** (medizinisches Lehrbuch).
- **Sofortsuche** (Alltagsnamen, deutsche Begriffe, Latein wie *Cor* oder *Hepar*), **Kurz-Quizze** auf jedem Level und **Entdecker-Fortschritt** (`localStorage`).

## Lokal starten

```bash
npm install
npm run dev
```

## Build

```bash
npx tsc --noEmit && npm run build
```
