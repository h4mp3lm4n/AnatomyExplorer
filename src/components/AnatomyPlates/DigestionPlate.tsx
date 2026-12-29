import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'nose',
    label: 'Nasenhöhle & Nasenmuscheln',
    latin: 'Cavitas nasi & Conchae nasales',
    color: '#38bdf8',
    x: 44,
    y: 14,
    desc: {
      grundschule: 'Durch die Nase gelangt frische Atemluft in den Körper. Die geschwungenen Nasenmuscheln wärmen, befeuchten und reinigen sie auf dem kurzen Weg zur Lunge, während ganz oben im Nasendach feine Riechzellen Düfte erkennen. Riechen und Schmecken arbeiten beim Essen eng zusammen und sorgen erst für das volle Aroma.',
      matura: 'Die drei paarigen Nasenmuscheln vergrößern die innere Schleimhautfläche erheblich, sodass eingeatmete Luft verwirbelt, temperiert und von Staub gereinigt wird. Oben unter der Schädelbasis liegt die Riechregion (Regio olfactoria), deren Duftwahrnehmung maßgeblich den feinen Geschmackseindruck von Speisen mitprägt. Umgebende luftgefüllte Nebenhöhlen erleichtern den Schädel und dienen als Resonanzraum der Stimme.',
      uni: 'Die Conchae nasales superior, media et inferior gliedern die Nasengänge mit respiratorischem Flimmerepithel und gut durchbluteten Schwellkörpern. Über die durchlöcherte Lamina cribrosa des Siebbeins ziehen die marklosen Fila olfactoria (N. olfactorius, I) zum Bulbus olfactorius. Der retronasale Duftweg aus dem Rachenraum verknüpft die olfaktorische und gustatorische Verarbeitung im orbitofrontalen Kortex.'
    }
  },
  {
    id: 'tongue',
    label: 'Mundhöhle & Zunge',
    latin: 'Cavitas oris & Lingua',
    color: '#fb7185',
    x: 45,
    y: 21,
    desc: {
      grundschule: 'In der Mundhöhle beginnt die eigentliche Verdauung: Die Zähne zerkleinern die Nahrung, und der Speichel weicht jeden Bissen gleitfähig ein. Die bewegliche Zunge schmeckt süß, sauer, salzig, bitter und herzhaft (umami), schiebt die Nahrung zwischen die Zähne und formt sie schließlich zu einem schluckfertigen Bissen.',
      matura: 'Die Zunge verbindet Geschmackswahrnehmung über Geschmacksknospen auf den Zungenpapillen mit der mechanischen Bolusformung und der Lautbildung beim Sprechen. Bereits im Mund startet das Speichelenzym α-Amylase den ersten Abbau von Stärke zu kürzeren Zuckerbausteinen. Beim Schlucken drückt die Zunge den Bissen gegen den harten Gaumen und löst im Rachen den unwillkürlichen Schluckreflex aus.',
      uni: 'Die komplexe Beweglichkeit beruht auf fein verzahnten intrinsischen und extrinsischen Skelettmuskeln, motorisch innerviert vom N. hypoglossus (XII). Die sensorische Geschmacksleitung trennt sich regional (vordere zwei Drittel über Chorda tympani / N. VII, hinteres Drittel über N. IX, Zungengrund über N. X). Große Speicheldrüsen (Parotis, Submandibularis, Sublingualis) liefern neben α-Amylase auch Muzine, Lysozym und sekretorisches IgA.'
    }
  },
  {
    id: 'esophagus',
    label: 'Speiseröhre',
    latin: 'Oesophagus',
    color: '#f59e0b',
    x: 51,
    y: 35,
    desc: {
      grundschule: 'Die Speiseröhre ist ein dehnbarer Muskelschlauch hinter der Luftröhre, der den geschluckten Bissen direkt in den Magen bringt. Durch wellenförmige Muskelbewegungen (Peristaltik) schiebt sie das Essen sogar im Kopfstand zuverlässig weiter. Ganz unten sitzt ein muskulärer Schließring, der nur beim Schlucken öffnet, damit keine Magensäure nach oben zurückläuft.',
      matura: 'Der rund 25 cm lange Oesophagus transportiert Nahrung in 4–8 Sekunden durch koordinierte Ring- und Längsmuskelwellen (Peristaltik) vom Rachen in den Magen. Der Schluckakt läuft in drei Phasen ab: willkürlich im Mund, reflektorisch im Rachen und wellenförmig in der Speiseröhre. Am Übergang zum Magen verhindert der untere Ösophagussphinkter gemeinsam mit dem Zwerchfell das Zurückfließen sauren Mageninhalts (Reflux).',
      uni: 'Das mehrschichtige unverhornte Plattenepithel geht an der Z-Linie (Ora serrata) abrupt in das schleimhautbildende Zylinderepithel der Kardia über. Im oberen Drittel liegt quergestreifte, im unteren glatte Muskulatur, gesteuert über den Plexus myentericus (Auerbach; Relaxation des unteren Sphinkters durch NO und VIP). Drei physiologische Engstellen — Ringknorpel, Aortenbogen/Linker Hauptbronchus und Zwerchfelldurchtritt (Th10) — sind klinisch für Fremdkörper und Endoskopie bedeutsam.'
    }
  },
  {
    id: 'liver',
    label: 'Leber',
    latin: 'Hepar',
    color: '#b91c1c',
    x: 44,
    y: 49,
    desc: {
      grundschule: 'Die Leber ist die größte und schwerste Drüse im Körper und liegt gut geschützt rechts unter dem Rippenbogen. Sie arbeitet wie eine vielseitige Stoffwechselzentrale: Sie speichert Zucker als Energiereserve, baut giftige Stoffe ab, stellt lebenswichtige Eiweiße her und produziert die grüngelbe Gallenflüssigkeit für die Fettverdauung.',
      matura: 'Mit rund 1,5 kg Gewicht erhält die Leber Blut aus zwei Quellen zugleich: sauerstoffreiches Blut über die Leberarterie und nährstoffreiches Blut direkt aus Magen und Darm über die Pfortader (V. portae). Dadurch kann sie sämtliche aufgenommenen Nährstoffe prüfen, speichern oder umbauen, bevor sie in den übrigen Körper gelangen. Außerdem bildet sie täglich bis zu einem Liter Galle sowie wichtige Gerinnungsfaktoren.',
      uni: 'Funktionell gliedert sich die Leber in 8 Couinaud-Segmente mit eigener Gefäß- und Gallengangs-Versorgung. Histologisch bilden sechseckige Leberläppchen (Lobuli hepatici) mit peripherer Glisson-Trias (Ast der A. hepatica, V. portae, Ductus bilifer) und zentraler V. centralis die Grundeinheit. Hepatozyten leisten Gluconeogenese, Harnstoffzyklus und Biotransformation (CYP450), während Kupffer-Zellen Phagozytose und Ito-Zellen die Vitamin-A-Speicherung übernehmen.'
    }
  },
  {
    id: 'gallbladder',
    label: 'Gallenblase & Gang',
    latin: 'Vesica biliaris & Ductus choledochus',
    color: '#22c55e',
    x: 43,
    y: 56,
    desc: {
      grundschule: 'Die kleine birnenförmige Gallenblase klebt an der Unterseite der Leber und bewahrt die dort gebildete Gallenflüssigkeit auf. Sobald eine fettreiche Mahlzeit in den Dünndarm gelangt, zieht sie sich zusammen und gibt einen Schwall Galle ab. Die Galle zerteilt das Fett wie Spülmittel in winzige Tröpfchen, damit die Verdauungsenzyme es gut abbauen können.',
      matura: 'Die Gallenblase speichert die von der Leber produzierte Galle und dickt sie durch Wasserentzug bis auf das Zehnfache ein. Trifft fetthaltiger Speisebrei im Zwölffingerdarm ein, setzt die Darmwand das Hormon Cholezystokinin (CCK) frei, das die Gallenblase zur Entleerung anregt. Über den Hauptgallengang (Ductus choledochus) fließt die Galle gemeinsam mit dem Pankreassaft in den Dünndarm.',
      uni: 'Der Ductus cysticus vereinigt sich mit dem Ductus hepaticus communis zum Ductus choledochus, der über die Papilla duodeni major (Vateri) ins Duodenum mündet. Das im Calot-Dreieck wichtige Gefäß-Gangs-Verhältnis dient der Orientierung bei der Cholezystektomie. Gallensäuren emulgieren Lipide zu Mizellen und werden zu etwa 95 % im terminalen Ileum rückresorbiert (enterohepatischer Kreislauf).'
    }
  },
  {
    id: 'stomach',
    label: 'Magen (mit Falten)',
    latin: 'Gaster (Plicae gastricae)',
    color: '#ef4444',
    x: 56,
    y: 56,
    desc: {
      grundschule: 'Der Magen ist ein kräftiger, dehnbarer Muskelsack mit tiefen Schleimhautfalten im Inneren, der sich bei einer Mahlzeit weit entfalten kann. Er knetet das Essen stundenlang zu einem glatten Brei und gibt starke Magensäure dazu, die Krankheitserreger zuverlässig abtötet. Eine dicke Schleimschicht schützt dabei seine eigene Wand, damit die Säure ihn nicht angreift.',
      matura: 'Im Magen wird der Nahrungsbrei (Chymus) zwischengespeichert, mechanisch durchgemischt und enzymatisch vorverdaut. Belegzellen bilden Salzsäure (pH 1–2) sowie den für die Vitamin-B₁₂-Aufnahme nötigen Intrinsic Factor; Hauptzellen geben die Eiweißschere Pepsinogen ab, während Nebenzellen schützenden Schleim sezernieren. Portionsweise entlässt der ringförmige Magenpförtner (Pylorus) den Brei in den Zwölffingerdarm.',
      uni: 'Drei Muskelschichten (Fibrae obliquae, Ring- und Längsmuskulatur) erzeugen die intensive Antrumperistaltik. Die HCl-Sekretion der Parietalzellen erfolgt über die luminale H⁺/K⁺-ATPase, stimuliert durch Gastrin, Histamin (H₂-Rezeptor) und Acetylcholin (M₃-Rezeptor). Die Schleim-Bikarbonat-Barriere, enge Tight Junctions, schnelle Epithelregeneration und Prostaglandine (PGE₂) schützen die Mukosa vor Autodigestion.'
    }
  },
  {
    id: 'pancreas',
    label: 'Bauchspeicheldrüse',
    latin: 'Pancreas',
    color: '#eab308',
    x: 50,
    y: 63,
    desc: {
      grundschule: 'Die Bauchspeicheldrüse liegt quer hinter dem Magen und hat gleich zwei ganz verschiedene Berufe. Erstens schickt sie kraftvolle Verdauungssäfte in den Dünndarm, die Fette, Eiweiße und Kohlenhydrate fein zerlegen. Zweitens gibt sie Hormone wie Insulin direkt ins Blut ab, damit dein Blutzucker genau im gesunden Bereich bleibt.',
      matura: 'Das Pankreas vereint eine exokrine und eine endokrine Funktion: Der exokrine Teil liefert täglich rund 1,5 Liter Verdauungssaft mit säureneutralisierendem Bikarbonat sowie Enzymen für Kohlenhydrate (Amylase), Fette (Lipase) und Eiweiße (Proteasen). Der endokrine Teil sitzt verstreut in den Langerhans-Inseln und reguliert den Blutzuckerspiegel über Insulin (senkend) und Glukagon (steigernd).',
      uni: 'Seröse Azini produzieren Verdauungsenzyme überwiegend als inaktive Zymogene (z. B. Trypsinogen), die erst im Duodenum durch Enteropeptidase aktiviert werden, um eine Selbstverdauung zu verhindern. Zentroazinäre und Gangzellen sezernieren sekretinabhängig HCO₃⁻ zur Neutralisation des Chymus. Endokrine Langerhans-Inseln enthalten β-Zellen (Insulin, ~70 %), α-Zellen (Glukagon, ~20 %) und δ-Zellen (Somatostatin).'
    }
  },
  {
    id: 'small-int',
    label: 'Dünndarm',
    latin: 'Intestinum tenue',
    color: '#fb923c',
    x: 50,
    y: 74,
    desc: {
      grundschule: 'Der Dünndarm liegt in vielen weichen Schlingen in der Mitte deines Bauches und ist der eigentliche Ort, an dem Nährstoffe ins Blut wandern. Seine Innenwand ist mit Millionen winziger, fingerförmiger Zotten bedeckt, die wie ein samtiger Teppich wirken. Durch diese riesige Fläche kann dein Körper fast alle wertvollen Baustoffe aus dem Essen restlos aufnehmen.',
      matura: 'Der rund 4–5 Meter lange Dünndarm gliedert sich in Zwölffingerdarm (Duodenum), Leerdarm (Jejunum) und Krummdarm (Ileum). Durch dreifache Oberflächenvergrößerung — Ringfalten, fingerförmige Zotten und mikroskopische Mikrovilli (Bürstensaum) — erreicht er rund 30–40 m² Aufnahmefläche. Hier werden Zucker, Aminosäuren, Fettsäuren, Vitamine und Mineralstoffe gezielt ins Blut und in die Lymphe transportiert.',
      uni: 'Die Resorption erfolgt selektiv über epitheliale Transporter: Glukose/Galaktose über SGLT1 (sekundär aktiv) und basolateral GLUT2, Fruktose über GLUT5, Di-/Tripeptide über PEPT1 sowie langkettige Lipide nach Resynthese als Chylomikronen in die zentralen Lymphkapillaren (Chylusgefäße). Charakteristische Wandmerkmale sind Brunner-Drüsen (Duodenum), hohe Kerckring-Falten (Jejunum) und gehäufte Peyer-Plaques (Ileum).'
    }
  },
  {
    id: 'colon',
    label: 'Dickdarm & Blinddarm',
    latin: 'Intestinum crassum & Appendix',
    color: '#a16207',
    x: 42,
    y: 68,
    desc: {
      grundschule: 'Der Dickdarm legt sich wie ein weiter Rahmen um den Dünndarm und gewinnt aus dem flüssigen Nahrungsrest wertvolles Wasser und Salze zurück. Gleichzeitig leben hier Billionen nützlicher Darmbakterien, die unverdauliche Pflanzenfasern zerlegen und wichtige Vitamine herstellen. Der kleine Wurmfortsatz unten rechts unterstützt dabei die körpereigene Abwehr.',
      matura: 'Der etwa 1,5 m lange Dickdarm umfasst Blinddarm mit Wurmfortsatz (Appendix vermiformis), aufsteigendes, queres, absteigendes und S-förmiges Kolon sowie den Mastdarm (Rektum). Charakteristisch sind seine typischen Ausbuchtungen (Haustren) und drei Längsmuskelbänder (Tänien). Neben der Eindickung des Stuhls fermentiert das Darmmikrobiom Ballaststoffe zu kurzkettigen Fettsäuren, die die Darmschleimhaut direkt ernähren.',
      uni: 'Im Gegensatz zum Dünndarm besitzt das Kolon keine Zotten, sondern tiefe, becherzellreiche Krypten. Die finale Wasser- und Elektrolytrückresorption erfolgt unter anderem über aldosteronregulierte ENaC-Natriumkanäle. Die mikrobielle Fermentation erzeugt Acetat, Propionat und vor allem Butyrat (Hauptenergiesubstrat der Kolonozyten) sowie Vitamin K; die Appendix enthält reichlich schleimhautassoziiertes Lymphgewebe (GALT).'
    }
  }
];

export const DigestionPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Verdauungssystem — Gesamtübersicht (Tafel)"
      subtitle={{
        grundschule: 'Vom ersten Bissen bis zum Dickdarm – alle Bauch-Organe auf einen Blick.',
        matura: 'Kopf-, Brust- und Bauchabschnitt mit Leber, Galle, Magen, Pankreas & Darm',
        uni: 'Systema digestorium: topografische Beziehungen & Ausführungsgänge'
      }}
      imageFile="digestion.jpg"
      imageAlt="Medizinische Lehrbuchtafel des gesamten menschlichen Verdauungssystems"
      level={level}
      pins={PINS}
    />
  );
};
