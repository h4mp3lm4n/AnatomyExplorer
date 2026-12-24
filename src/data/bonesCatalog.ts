import type { KnowledgeLevel } from '../types/anatomy';

export interface BoneEntry {
  id: string;
  german: string;
  latin: string;
  count: string;
  part: string;
  description: Record<KnowledgeLevel, string>;
}

export interface BoneRegionGroup {
  regionKey: string;
  organId: string;
  title: string;
  latinTitle: string;
  totalCount: string;
  summary: Record<KnowledgeLevel, string>;
  bones: BoneEntry[];
}

export const BONE_ATLAS: BoneRegionGroup[] = [
  {
    regionKey: 'schaedel',
    organId: 'schaedel',
    title: 'Schädel & Gesicht',
    latinTitle: 'Cranium (Neuro- & Viscerocranium)',
    totalCount: '22 Knochen (+ 6 Gehörknöchelchen + Zungenbein)',
    summary: {
      grundschule: 'Der stabile Knochenhelm schützt Gehirn, Augen, Nase und Innenohr.',
      matura: 'Besteht aus Hirnschädel (Neurocranium) und Gesichtsschädel (Viscerocranium) plus beweglichem Unterkiefer.',
      uni: 'Desmale (Kalotte) und chondrale (Basis) Ossifikation; Schädelnähte (Suturen) und pneumatisierte Sinus.'
    },
    bones: [
      {
        id: 'os-frontale',
        german: 'Stirnbein',
        latin: 'Os frontale',
        count: '1',
        part: 'Hirnschädel',
        description: {
          grundschule: 'Bildet deine Stirn und den oberen Rand der Augenhöhlen.',
          matura: 'Enthält die luftgefüllte Stirnhöhle (Sinus frontalis) und schützt den Stirnlappen.',
          uni: 'Bildet Dach der Orbita und vordere Schädelgrube (Fossa cranii anterior).'
        }
      },
      {
        id: 'os-parietale',
        german: 'Scheitelbein',
        latin: 'Os parietale',
        count: '2',
        part: 'Hirnschädel',
        description: {
          grundschule: 'Die beiden großen Platten oben links und rechts auf deinem Kopf.',
          matura: 'Bilden den Großteil des Schädeldachs; verbunden über die Pfeilnaht (Sutura sagittalis).',
          uni: 'Trägt innen den Sulcus arteriae meningeae mediae; vier Ränder (frontal, occipital, sagittal, squamosal).'
        }
      },
      {
        id: 'os-temporale',
        german: 'Schläfenbein',
        latin: 'Os temporale',
        count: '2',
        part: 'Hirnschädel',
        description: {
          grundschule: 'Liegt bei den Ohren und versteckt sicher das Innenohr im harten Knochen.',
          matura: 'Enthält Gehörgang, Mittelohr und Innenohr sowie den Ansatz des Kiefergelenks.',
          uni: 'Pars petrosa (härtester Knochen), Pars tympanica, Pars squamosa und Processus mastoideus.'
        }
      },
      {
        id: 'os-occipitale',
        german: 'Hinterhauptbein',
        latin: 'Os occipitale',
        count: '1',
        part: 'Hirnschädel',
        description: {
          grundschule: 'Hinten am Kopf mit einem großen Tor für das Rückenmark.',
          matura: 'Trägt das große Hinterhauptloch (Foramen magnum) und gelenkt mit dem Atlas (C1).',
          uni: 'Condyli occipitales für das obere Kopfgelenk; schützt Kleinhirn und Occipitallappen.'
        }
      },
      {
        id: 'os-sphenoidale',
        german: 'Keilbein',
        latin: 'Os sphenoidale',
        count: '1',
        part: 'Hirnschädel',
        description: {
          grundschule: 'Ein schmetterlingsförmiger Knochen tief in der Mitte hinter den Augen.',
          matura: 'Schlüsselknochen der Schädelbasis; trägt den „Türkensattel“ für die Hypophyse.',
          uni: 'Sella turcica, Sinus sphenoidalis, Canalis opticus und Foramina rotundum/ovale/spinosum.'
        }
      },
      {
        id: 'os-ethmoidale',
        german: 'Siebbein',
        latin: 'Os ethmoidale',
        count: '1',
        part: 'Hirnschädel',
        description: {
          grundschule: 'Ein federleichter Knochen zwischen den Augen mit kleinen Löchern fürs Riechen.',
          matura: 'Bildet Dach der Nasenhöhle, obere Nasenmuscheln und feine Siebbeinzellen.',
          uni: 'Lamina cribrosa für die Fila olfactoria (N. I); Lamina perpendicularis als Teil des Nasenseptums.'
        }
      },
      {
        id: 'maxilla',
        german: 'Oberkiefer',
        latin: 'Maxilla',
        count: '2',
        part: 'Gesichtsschädel',
        description: {
          grundschule: 'Trägt deine oberen Zähne und rahmt Nase und Wangen ein.',
          matura: 'Enthält die größte Nasennebenhöhle (Sinus maxillaris) und bildet den harten Gaumen mit.',
          uni: 'Processus alveolaris, palatinus, zygomaticus und frontalis; Canalis infraorbitalis (V2).'
        }
      },
      {
        id: 'mandibula',
        german: 'Unterkiefer',
        latin: 'Mandibula',
        count: '1',
        part: 'Gesichtsschädel',
        description: {
          grundschule: 'Der einzige bewegliche Knochen am Schädel – fürs Kauen und Sprechen!',
          matura: 'Über das Kiefergelenk (Art. temporomandibularis) mit dem Schläfenbein verbunden.',
          uni: 'Corpus und Rami mandibulae; Canalis mandibulae für N. alveolaris inferior (V3).'
        }
      },
      {
        id: 'os-zygomaticum',
        german: 'Jochbein',
        latin: 'Os zygomaticum',
        count: '2',
        part: 'Gesichtsschädel',
        description: {
          grundschule: 'Deine festen Wangenknochen direkt unter den Augen.',
          matura: 'Bildet den lateralen Rand der Orbita und zusammen mit dem Schläfenbein den Jochbogen.',
          uni: 'Zentraler Kaudruck-Kraftpfeiler (seitlicher Gesichtspfeiler) und Ursprung des M. masseter.'
        }
      },
      {
        id: 'os-nasale',
        german: 'Nasenbein',
        latin: 'Os nasale',
        count: '2',
        part: 'Gesichtsschädel',
        description: {
          grundschule: 'Die beiden kleinen Knochenplatten oben auf deinem Nasenrücken.',
          matura: 'Bilden das knöcherne Nasendach; vorne schließt sich elastischer Knorpel an.',
          uni: 'Artikulation mit Os frontale und Processus frontalis maxillae; häufige Frakturstelle.'
        }
      },
      {
        id: 'os-palatinum',
        german: 'Gaumenbein',
        latin: 'Os palatinum',
        count: '2',
        part: 'Gesichtsschädel',
        description: {
          grundschule: 'Der hintere Teil der festen Decke in deinem Mund.',
          matura: 'Ergänzt die Maxilla zum hinteren Drittel des harten Gaumens (Palatum durum).',
          uni: 'Lamina horizontalis und perpendicularis; Foramen palatinum majus/minus.'
        }
      },
      {
        id: 'os-hyoideum',
        german: 'Zungenbein',
        latin: 'Os hyoideum',
        count: '1',
        part: 'Hals (Sonderknochen)',
        description: {
          grundschule: 'Ein kleines U-förmiges Knöchelchen im Hals – nur von Muskeln gehalten!',
          matura: 'Einziger Knochen ohne Gelenkverbindung zu anderen Knochen; verankert Zunge und Kehlkopf.',
          uni: 'Corpus, Cornua majora et minora; Aufhängung für supra- und infrahyale Muskulatur.'
        }
      }
    ]
  },
  {
    regionKey: 'wirbelsaeule',
    organId: 'wirbelsaeule',
    title: 'Wirbelsäule',
    latinTitle: 'Columna vertebralis',
    totalCount: '33–34 Wirbel (24 frei + Kreuz- & Steißbein)',
    summary: {
      grundschule: 'Eine bewegliche Knochen-Kette in sanfter S-Form mit weichen Kissen dazwischen.',
      matura: 'Doppel-S-Form federt Stöße ab: 7 Hals-, 12 Brust-, 5 Lendenwirbel, Kreuz- und Steißbein.',
      uni: 'Bewegungssegmente nach Junghanns mit 23 Disci intervertebrales und Schutz des Canalis vertebralis.'
    },
    bones: [
      {
        id: 'atlas',
        german: 'Atlas (1. Halswirbel)',
        latin: 'Atlas (C1)',
        count: '1',
        part: 'Halswirbelsäule',
        description: {
          grundschule: 'Der ringförmige Träger ganz oben – auf ihm nickt dein Kopf „Ja“!',
          matura: 'Hat keinen Wirbelkörper und keinen Dornfortsatz; bildet das obere Kopfgelenk.',
          uni: 'Arcus anterior/posterior, Massae laterales; Art. atlantooccipitalis (Flexion/Extension).'
        }
      },
      {
        id: 'axis',
        german: 'Axis (2. Halswirbel)',
        latin: 'Axis (C2)',
        count: '1',
        part: 'Halswirbelsäule',
        description: {
          grundschule: 'Hat einen kleinen Zahn nach oben, um den dein Kopf „Nein“ schütteln kann!',
          matura: 'Sein Zahn (Dens axis) dient als Drehachse für das untere Kopfgelenk.',
          uni: 'Art. atlantoaxialis mediana; stabilisiert durch Lig. transversum atlantis und Ligg. alaria.'
        }
      },
      {
        id: 'hws',
        german: 'Halswirbel C3–C7',
        latin: 'Vertebrae cervicales (C1–C7)',
        count: '5 (+ C1/C2 = 7)',
        part: 'Halswirbelsäule',
        description: {
          grundschule: 'Die kleinen, super beweglichen Wirbel in deinem Nacken.',
          matura: 'Bilden eine sanfte Lordose; C7 (Vertebra prominens) ist gut am Nacken tastbar.',
          uni: 'Foramina transversaria (A. vertebralis C6–C1), gespaltene Processus spinosi C2–C6.'
        }
      },
      {
        id: 'bws',
        german: 'Brustwirbel Th1–Th12',
        latin: 'Vertebrae thoracicae (Th1–Th12)',
        count: '12',
        part: 'Brustwirbelsäule',
        description: {
          grundschule: 'Hier sind deine 12 Rippenpaare hinten sicher angehängt.',
          matura: 'Leichte Kyphose; tragen Gelenkflächen für die Rippen und begrenzen die Rotation wenig.',
          uni: 'Foveae costales, steil abfallende Dornfortsätze (Dachziegelstellung), engster Spinalkanal.'
        }
      },
      {
        id: 'lws',
        german: 'Lendenwirbel L1–L5',
        latin: 'Vertebrae lumbales (L1–L5)',
        count: '5',
        part: 'Lendenwirbelsäule',
        description: {
          grundschule: 'Die größten und kräftigsten Wirbel – sie tragen das Gewicht deines Oberkörpers!',
          matura: 'Starke Lordose; besonders belastet (häufigste Region für Bandscheibenvorfälle: L4/L5, L5/S1).',
          uni: 'Nierenförmige mächtige Corpora, Processus costales (Rippenrudimente) und sagittale Facettengelenke.'
        }
      },
      {
        id: 'os-sacrum',
        german: 'Kreuzbein',
        latin: 'Os sacrum (S1–S5)',
        count: '1 (aus 5 verschmolzen)',
        part: 'Becken-Anker',
        description: {
          grundschule: 'Ein dreieckiges Knochenschild, das die Wirbelsäule fest ins Becken einhakt.',
          matura: 'Bildet über die Iliosakralgelenke (ISG) den festen Übergang auf die beiden Hüftbeine.',
          uni: 'Promontorium, Foramina sacralia anteriora/posteriora, Canalis sacralis und Facies auricularis.'
        }
      },
      {
        id: 'os-coccygis',
        german: 'Steißbein',
        latin: 'Os coccygis (Co1–Co4/5)',
        count: '1 (aus 3–5 verschmolzen)',
        part: 'Endabschnitt',
        description: {
          grundschule: 'Die winzige Knochenspitze ganz am unteren Ende der Wirbelsäule.',
          matura: 'Rückgebildeter Endabschnitt; wichtiger Muskel- und Bandansatz für den Beckenboden.',
          uni: 'Ansatz für M. coccygeus, M. levator ani (Lig. anococcygeum) und Lig. sacrotuberale.'
        }
      }
    ]
  },
  {
    regionKey: 'brustkorb',
    organId: 'brustkorb',
    title: 'Brustkorb & Schultergürtel',
    latinTitle: 'Cavea thoracis & Cingulum pectorale',
    totalCount: '25 Brustkorb + 4 Schultergürtel',
    summary: {
      grundschule: 'Ein beweglicher Schutzkäfig für Herz und Lunge plus Aufhängung der Arme.',
      matura: 'Brustbein, 12 Rippenpaare sowie Schlüsselbein und Schulterblatt bilden das Brust-Schulter-Gerüst.',
      uni: 'Costae verae (1–7), spuriae (8–10), fluctuantes (11–12); Sternoklavikulargelenk als einzige Rumpf-Arm-Verbindung.'
    },
    bones: [
      {
        id: 'sternum',
        german: 'Brustbein',
        latin: 'Sternum',
        count: '1',
        part: 'Vordere Mitte',
        description: {
          grundschule: 'Der flache Schwert-Knochen vorne in der Mitte deiner Brust.',
          matura: 'Gliedert sich in Handgriff (Manubrium), Körper (Corpus) und Schwertfortsatz (Xiphoid).',
          uni: 'Angulus sterni (Louis-Winkel) auf Höhe der 2. Rippe; lebenslang rotes Knochenmark.'
        }
      },
      {
        id: 'costae-verae',
        german: 'Echte Rippen (1.–7. Paar)',
        latin: 'Costae verae (I–VII)',
        count: '14 (7 Paare)',
        part: 'Brustkorb',
        description: {
          grundschule: 'Diese Rippenbögen sind vorne direkt mit dem Brustbein verbunden.',
          matura: 'Über eigenen Rippenknorpel direkt am Sternum befestigt.',
          uni: 'Art. sternocostales; Rippenwinkel und Sulcus costae (VAN-Leitungsbahn).'
        }
      },
      {
        id: 'costae-spuriae',
        german: 'Falsche & freie Rippen (8.–12. Paar)',
        latin: 'Costae spuriae (VIII–X) & fluctuantes (XI–XII)',
        count: '10 (5 Paare)',
        part: 'Brustkorb',
        description: {
          grundschule: 'Die unteren Rippen hängen am Rippenbogen – die letzten zwei schwingen frei!',
          matura: '8.–10. bilden den Rippenbogen (Arcus costalis); 11.–12. enden frei in der Bauchmuskulatur.',
          uni: 'Hohe Elastizität für die Bauchatmung; schützen Leber, Milz und Nieren (XI/XII dorsal).'
        }
      },
      {
        id: 'clavicula',
        german: 'Schlüsselbein',
        latin: 'Clavicula',
        count: '2',
        part: 'Schultergürtel',
        description: {
          grundschule: 'Die leicht gebogene Knochenstrebe vorne unter deinem Hals.',
          matura: 'Hält die Schulter auf Abstand zum Brustkorb – einzige knöcherne Verbindung zum Arm.',
          uni: 'S-förmig; verknöchert früh desmal; Art. sternoclavicularis und acromioclavicularis.'
        }
      },
      {
        id: 'scapula',
        german: 'Schulterblatt',
        latin: 'Scapula',
        count: '2',
        part: 'Schultergürtel',
        description: {
          grundschule: 'Das flache Dreieck hinten auf deinem Rücken, das mit dem Arm mitgleitet.',
          matura: 'Bildet mit seiner Gelenkpfanne (Cavitas glenoidalis) den Kugelgelenk-Partner des Oberarms.',
          uni: 'Spina scapulae, Acromion, Processus coracoideus; 17 Muskelansätze (u. a. Rotatorenmanschette).'
        }
      }
    ]
  },
  {
    regionKey: 'arme-haende',
    organId: 'arme-haende',
    title: 'Arme & Hände',
    latinTitle: 'Membrum superius',
    totalCount: '60 Knochen (30 je Seite)',
    summary: {
      grundschule: 'Vom großen Oberarm bis zu den winzigen Fingergliedern – gebaut für feines Greifen!',
      matura: 'Oberarm, zwei Unterarmknochen, 8 Handwurzel-, 5 Mittelhand- und 14 Fingerknochen je Hand.',
      uni: 'Kombination aus hoher Mobilität (Schulter) und Präzisionsgriff (Daumen-Sattelgelenk, CMC I).'
    },
    bones: [
      {
        id: 'humerus',
        german: 'Oberarmknochen',
        latin: 'Humerus',
        count: '2',
        part: 'Oberarm',
        description: {
          grundschule: 'Der lange kräftige Knochen zwischen Schulter und Ellbogen.',
          matura: 'Sein runder Kopf bildet das beweglichste Kugelgelenk des Körpers (Schultergelenk).',
          uni: 'Caput, Collum anatomicum/chirurgicum, Tuberculum majus/minus, Sulcus n. radialis.'
        }
      },
      {
        id: 'radius',
        german: 'Speiche (daumenseitig)',
        latin: 'Radius',
        count: '2',
        part: 'Unterarm',
        description: {
          grundschule: 'Der Unterarmknochen auf der Seite deines Daumens – dreht deine Handfläche um!',
          matura: 'Dreht sich bei Pronation/Supination um die Elle; trägt die Hauptlast am Handgelenk.',
          uni: 'Caput radii, Tuberositas radii (M. biceps brachii), Processus styloideus radii.'
        }
      },
      {
        id: 'ulna',
        german: 'Elle (kleinfingerseitig)',
        latin: 'Ulna',
        count: '2',
        part: 'Unterarm',
        description: {
          grundschule: 'Spürst du hinten als harte Ellbogenspitze beim Aufstützen!',
          matura: 'Bildet mit dem Humerus das stabile Scharniergelenk des Ellbogens (Olecranon).',
          uni: 'Incisura trochlearis, Processus coronoideus, Caput ulnae distal (Discus articularis).'
        }
      },
      {
        id: 'ossa-carpi',
        german: 'Handwurzelknochen (8 je Hand)',
        latin: 'Ossa carpi',
        count: '16 (8 je Seite)',
        part: 'Handgelenk',
        description: {
          grundschule: 'Acht kleine Kieselsteine, die dein Handgelenk biegsam wie Gummi machen!',
          matura: 'Proximale Reihe: Kahn-, Mond-, Dreiecks-, Erbsenbein. Distale Reihe: großes/kleines Vieleck-, Kopf-, Hakenbein.',
          uni: 'Scaphoideum, Lunatum, Triquetrum, Pisiforme | Trapezium, Trapezoideum, Capitatum, Hamatum (Karpaltunnel!).'
        }
      },
      {
        id: 'ossa-metacarpi',
        german: 'Mittelhandknochen (5 je Hand)',
        latin: 'Ossa metacarpi (I–V)',
        count: '10 (5 je Seite)',
        part: 'Handfläche',
        description: {
          grundschule: 'Die fünf schmalen Stäbe, die deine Handfläche formen.',
          matura: 'I. Strahl (Daumen) besonders beweglich über ein Sattelgelenk.',
          uni: 'Basis, Corpus, Caput; MCP-Gelenke (Art. metacarpophalangeae).'
        }
      },
      {
        id: 'phalanges-manus',
        german: 'Fingerknochen (14 je Hand)',
        latin: 'Phalanges manus',
        count: '28 (14 je Seite)',
        part: 'Finger',
        description: {
          grundschule: 'Der Daumen hat 2 Knochen, jeder andere Finger 3 – perfekt zum Schreiben und Spielen!',
          matura: 'Phalanx proximalis, media und distalis (am Daumen fehlen die Mittelglieder).',
          uni: 'PIP- und DIP-Scharniergelenke mit straffen Kollateralbändern und Ringbändern der Beugesehnen.'
        }
      }
    ]
  },
  {
    regionKey: 'becken',
    organId: 'becken',
    title: 'Becken',
    latinTitle: 'Pelvis (Os coxae)',
    totalCount: '2 Hüftbeine (je 3 verschmolzene Knochen) + Kreuz-/Steißbein',
    summary: {
      grundschule: 'Die stabile Schüssel in der Körpermitte verbindet Wirbelsäule und Beine.',
      matura: 'Jedes Hüftbein entsteht aus Darmbein, Sitzbein und Schambein, die in der Hüftpfanne zusammentreffen.',
      uni: 'Beckenring (Pelvis major/minor); geschlechtsspezifische Unterschiede (subpubischer Winkel ♀ > 90°, ♂ < 90°).'
    },
    bones: [
      {
        id: 'os-ilium',
        german: 'Darmbein',
        latin: 'Os ilium',
        count: '2',
        part: 'Oberes Becken',
        description: {
          grundschule: 'Die beiden breiten Flügel links und rechts an deiner Hüfte.',
          matura: 'Trägt den tastbaren Beckenkamm (Crista iliaca) und bildet das obere Dach der Hüftpfanne.',
          uni: 'SIAS/SIPS, Fossa iliaca, Facies auricularis zum Sakrum; wichtiger Knochenmark-Biopsieort.'
        }
      },
      {
        id: 'os-ischii',
        german: 'Sitzbein',
        latin: 'Os ischii',
        count: '2',
        part: 'Unteres Becken',
        description: {
          grundschule: 'Auf den beiden festen Sitzbeinhöckern sitzt du gerade auf deinem Stuhl!',
          matura: 'Trägt beim Sitzen das gesamte Oberkörpergewicht (Tuber ischiadicum).',
          uni: 'Spina ischiadica (Orientierungspunkt unter der Geburt), Foramen ischiadicum majus/minus.'
        }
      },
      {
        id: 'os-pubis',
        german: 'Schambein',
        latin: 'Os pubis',
        count: '2',
        part: 'Vorderes Becken',
        description: {
          grundschule: 'Schließt die knöcherne Beckenschüssel vorne sicher zusammen.',
          matura: 'Beide Schambeine verbinden sich vorne über die elastische Schambeinfuge (Symphyse).',
          uni: 'Ramus superior/inferior, Symphysis pubica (Faserknorpel), umrahmt das Foramen obturatum.'
        }
      }
    ]
  },
  {
    regionKey: 'beine-fuesse',
    organId: 'beine-fuesse',
    title: 'Beine & Füße',
    latinTitle: 'Membrum inferius',
    totalCount: '60 Knochen (30 je Seite)',
    summary: {
      grundschule: 'Die stärksten Säulen des Körpers mit einem federnden Gewölbe im Fuß!',
      matura: 'Oberschenkel, Kniescheibe, Schien-/Wadenbein sowie 7 Fußwurzel-, 5 Mittelfuß- und 14 Zehenknochen.',
      uni: 'Lastübertragung über das Hüft- und Kniegelenk auf das drei-Punkt-gelagerte Längs-/Quergewölbe des Fußes.'
    },
    bones: [
      {
        id: 'femur',
        german: 'Oberschenkelknochen',
        latin: 'Femur',
        count: '2',
        part: 'Oberschenkel',
        description: {
          grundschule: 'Der längste und stärkste Knochen in deinem ganzen Körper!',
          matura: 'Sein Kopf sitzt in der Hüftpfanne; der Schenkelhals leitet enorme Lauf- und Sprungkräfte um.',
          uni: 'Caput, Collum femoris (CCD-Winkel ~126°), Trochanter major/minor, Condyli medialis/lateralis.'
        }
      },
      {
        id: 'patella',
        german: 'Kniescheibe',
        latin: 'Patella',
        count: '2',
        part: 'Kniegelenk',
        description: {
          grundschule: 'Ein flaches Knochenschild vorne am Knie, das beim Strecken hilft.',
          matura: 'Größtes Sesambein des Körpers; verlängert den Hebelarm des M. quadriceps femoris.',
          uni: 'Eingelagert in die Quadrizepssehne; retropatellar dicker hyaliner Knorpel (~5 mm).'
        }
      },
      {
        id: 'tibia',
        german: 'Schienbein',
        latin: 'Tibia',
        count: '2',
        part: 'Unterschenkel',
        description: {
          grundschule: 'Der dicke Knochen vorne am Unterschenkel, den du beim Anstoßen sofort spürst.',
          matura: 'Trägt rund 90 % des Körpergewichts zwischen Knie und oberem Sprunggelenk.',
          uni: 'Tibiaplateau, Tuberositas tibiae (Lig. patellae), Malleolus medialis (Innenknöchel).'
        }
      },
      {
        id: 'fibula',
        german: 'Wadenbein',
        latin: 'Fibula',
        count: '2',
        part: 'Unterschenkel',
        description: {
          grundschule: 'Der schlanke Begleitknochen außen am Unterschenkel für Stabilität am Knöchel.',
          matura: 'Bildet den Außenknöchel (Malleolus lateralis) und stabilisiert die Sprunggelenkgabel.',
          uni: 'Syndesmosis tibiofibularis; Collum fibulae (Achtung: N. fibularis communis!).'
        }
      },
      {
        id: 'talus',
        german: 'Sprungbein',
        latin: 'Talus',
        count: '2',
        part: 'Fußwurzel',
        description: {
          grundschule: 'Verbindet deinen Unterschenkel beweglich mit dem Fuß.',
          matura: 'Bildet mit Tibia und Fibula das obere Sprunggelenk (Heben & Senken des Fußes).',
          uni: 'Trochlea tali (keine Muskelansätze!), Art. talocruralis und Art. subtalaris.'
        }
      },
      {
        id: 'calcaneus',
        german: 'Fersenbein',
        latin: 'Calcaneus',
        count: '2',
        part: 'Fußwurzel',
        description: {
          grundschule: 'Der größte Knochen im Fuß – hier setzt die starke Achillessehne an!',
          matura: 'Nimmt beim Auftreten den ersten Stoß auf und bildet den hinteren Pfeiler des Fußgewölbes.',
          uni: 'Tuber calcanei (Ansatz Tendo calcaneus), Sustentaculum tali (Rinne für M. flexor hallucis longus).'
        }
      },
      {
        id: 'tarsals-other',
        german: 'Kahn-, Würfel- & 3 Keilbeine',
        latin: 'Os naviculare, Os cuboideum & Ossa cuneiformia (I–III)',
        count: '10 (5 je Fuß)',
        part: 'Fußwurzel',
        description: {
          grundschule: 'Fünf perfekt verzahnte Steinchen im Mittelfuß, die wie eine Brückenfeder wirken.',
          matura: 'Ergänzen Talus und Calcaneus zu den insgesamt 7 Fußwurzelknochen (Ossa tarsi).',
          uni: 'Bilden mit den Basen der Metatarsalia das stabile Lisfranc-Gelenk und das Quergewölbe.'
        }
      },
      {
        id: 'metatarsalia',
        german: 'Mittelfußknochen (5 je Fuß)',
        latin: 'Ossa metatarsalia (I–V)',
        count: '10 (5 je Fuß)',
        part: 'Mittelfuß',
        description: {
          grundschule: 'Die fünf federnden Stäbe vom Mittelfuß bis zu den Fußballen.',
          matura: 'Bilden das vordere Fußgewölbe; I. und V. tragen die Hauptlast beim Abrollen.',
          uni: 'Tuberositas ossis metatarsalis V (Ansatz M. fibularis brevis; häufige Avulsionsfraktur).'
        }
      },
      {
        id: 'phalanges-pedis',
        german: 'Zehenknochen (14 je Fuß)',
        latin: 'Phalanges pedis',
        count: '28 (14 je Fuß)',
        part: 'Zehen',
        description: {
          grundschule: 'Große Zeh hat 2, alle anderen Zehen haben 3 kleine Knochen für gute Balance.',
          matura: 'Sorgen beim Abrollen für feines Gleichgewicht und kraftvollen Abdruck.',
          uni: 'Phalanx proximalis, media, distalis (Hallux nur proximalis/distalis).'
        }
      }
    ]
  }
];

export const BONE_REGION_BY_ORGAN_ID: Record<string, BoneRegionGroup> = Object.fromEntries(
  BONE_ATLAS.map((g) => [g.organId, g])
);
