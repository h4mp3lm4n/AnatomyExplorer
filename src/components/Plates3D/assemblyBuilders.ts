import type { KnowledgeLevel, PlateId } from '../../types/anatomy';

export type ExplodedScope = 'organ' | 'system';

export interface MedicalPartRule {
  id: string;
  match: string[] | RegExp;
  label?: string;
  latin?: string;
  color?: string;
  opacity?: number;
  clearcoat?: number;
  desc?: Record<KnowledgeLevel, string>;
  /** For strictly planar/optical models (eye Z-stack, skin Y-stack): 'axial' expands smoothly along axis around C; 'radial' fans outward */
  axialRole?: 'axial' | 'radial';
  /** Optional ordering index along the primary stack axis (only used for 'axial' parts in eye/skin) */
  axialOrder?: number;
}

export interface WholeBodyPartKey {
  key: string;
  label: string;
  latin: string;
  color: string;
  roughness?: number;
  clearcoat?: number;
}

export interface MedicalAssemblySpec {
  source: 'medical-glb' | 'wholebody-glb';
  filename?: string;
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  attribution: string;
  cameraDir: [number, number, number];
  /** Uniform expansion mode: 'radial' (default symmetric outward from one center C), 'z-axis' (eye optics), 'y-axis' (skin stratigraphy) */
  explodeAxis?: 'radial' | 'z-axis' | 'y-axis';
  includeNodes?: string[] | RegExp;
  groupRules?: MedicalPartRule[];
  wholeBodyKeys?: WholeBodyPartKey[];
}

const ATTR_BP3D = 'BodyParts3D (© DBCLS, CC BY 4.0) · OrganUI';
const ATTR_ZANAT = 'Z-Anatomy (CC BY-SA 4.0)';
const ATTR_WHOLE = 'BodyParts3D / open-anatomy-3d (CC BY 4.0)';

const DIGESTION_SYSTEM_SPEC: MedicalAssemblySpec = {
  source: 'wholebody-glb',
  title: 'Verdauungssystem — 3D-Gesamtsystem',
  subtitle: {
    grundschule: 'Alle Bauch- und Verdauungsorgane zusammen in 3D zerlegen und erkunden!',
    matura: 'Speiseröhre, Magen, Leber, Galle, Pankreas, Milz, Dünn- & Dickdarm als Gesamtsystem',
    uni: 'Systema digestorium: vollständige Topografie aus dem 3D-Anatomiescan'
  },
  attribution: ATTR_WHOLE,
  cameraDir: [0.42, 0.2, 1.0],
  wholeBodyKeys: [
    { key: 'esophagus', label: 'Speiseröhre', latin: 'Oesophagus', color: '#c97666', clearcoat: 0.2 },
    { key: 'liver', label: 'Leber', latin: 'Hepar', color: '#7d2f20', clearcoat: 0.42 },
    { key: 'gallbladder', label: 'Gallenblase', latin: 'Vesica biliaris', color: '#279e54', clearcoat: 0.48 },
    { key: 'stomach', label: 'Magen', latin: 'Gaster', color: '#d47c62', clearcoat: 0.3 },
    { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860', clearcoat: 0.28 },
    { key: 'pancreas', label: 'Bauchspeicheldrüse', latin: 'Pancreas', color: '#deb268', roughness: 0.54 },
    { key: 'small_intestine', label: 'Dünndarm', latin: 'Intestinum tenue', color: '#e2a382', clearcoat: 0.22 },
    { key: 'colon', label: 'Dickdarm', latin: 'Intestinum crassum', color: '#c78862', clearcoat: 0.18 },
    { key: 'appendix', label: 'Wurmfortsatz', latin: 'Appendix vermiformis', color: '#b57450' }
  ]
};

const URINARY_SYSTEM_SPEC: MedicalAssemblySpec = {
  source: 'wholebody-glb',
  title: 'Harnsystem — 3D-Gesamtsystem',
  subtitle: {
    grundschule: 'Beide Nieren, Nebennieren, Harnleiter und Harnblase zusammen in 3D!',
    matura: 'Nieren, Nebennieren, beide Ureteren & Harnblase in realer 3D-Topografie',
    uni: 'Systema urinarium: bilaterale Renes, Glandulae suprarenales, Ureteres & Vesica urinaria'
  },
  attribution: ATTR_WHOLE,
  cameraDir: [0.35, 0.2, 1.0],
  wholeBodyKeys: [
    { key: 'kidney_r', label: 'Rechte Niere', latin: 'Ren dexter', color: '#873328', clearcoat: 0.38 },
    { key: 'kidney_l', label: 'Linke Niere', latin: 'Ren sinister', color: '#873328', clearcoat: 0.38 },
    { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26' },
    { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26' },
    { key: 'ureter_r', label: 'Rechter Harnleiter', latin: 'Ureter dexter', color: '#e6cfa8' },
    { key: 'ureter_l', label: 'Linker Harnleiter', latin: 'Ureter sinister', color: '#e6cfa8' },
    { key: 'bladder', label: 'Harnblase', latin: 'Vesica urinaria', color: '#d98f71', clearcoat: 0.26 }
  ]
};

const ENDOCRINE_SYSTEM_SPEC: MedicalAssemblySpec = {
  source: 'wholebody-glb',
  title: 'Hormon- & Drüsensystem — 3D-Gesamtsystem',
  subtitle: {
    grundschule: 'Hypophyse, Thymus, Milz und beide Nebennieren im Körperüberblick!',
    matura: 'Zentrale endokrine und lymphatische Organe in 3D-Topografie',
    uni: 'Systema endocrinium: Hypophysis, Thymus, Splen & Glandulae suprarenales'
  },
  attribution: ATTR_WHOLE,
  cameraDir: [0.4, 0.2, 1.0],
  wholeBodyKeys: [
    { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc', clearcoat: 0.3 },
    { key: 'thymus', label: 'Thymus', latin: 'Thymus', color: '#2eb886' },
    { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860', clearcoat: 0.28 },
    { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26' },
    { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26' }
  ]
};

const LYMPHATIC_SYSTEM_SPEC: MedicalAssemblySpec = {
  source: 'medical-glb',
  filename: 'z-lymphatic.glb',
  title: 'Lymphsystem — 3D-Gesamtsystem',
  subtitle: {
    grundschule: 'Entdecke das gesamte Netz aus Thymus, Lymphknoten-Stationen und Lymphbahnen im Körper!',
    matura: 'Thymus, zervikale, axilläre, thorakale, abdominale & inguinale Lymphknotenketten',
    uni: 'Systema lymphoideum: 158 Z-Anatomy-Strukturen von Ductus thoracicus bis Nodi inguinales'
  },
  attribution: ATTR_ZANAT,
  cameraDir: [0.32, 0.16, 1.0],
  groupRules: [
    { id: 'lymph-thymus', match: /thymus/i, label: 'Thymus (T-Zell-Schule)', latin: 'Thymus', color: '#2eb886' },
    { id: 'lymph-head-neck', match: /cervical|jugular|submandibular|submental|parotid|occipital|mastoid|retropharyngeal|supraclavicular/i, label: 'Kopf- & Halslymphknoten', latin: 'Nodi lymphoidei cervicales', color: '#34d399' },
    { id: 'lymph-axillary', match: /axillary|pectoral|subscapular|humeral|deltopectoral|cubital|apical/i, label: 'Achsel- & Armlymphknoten', latin: 'Nodi lymphoidei axillares', color: '#10b981' },
    { id: 'lymph-thorax', match: /mediastinal|bronchopulmonary|tracheobronchial|thoracic|parasternal|intercostal|diaphragmatic|phrenic|pulmonary/i, label: 'Brust- & Mediastinallymphknoten', latin: 'Nodi thoracici & Ductus thoracicus', color: '#2dd4bf' },
    { id: 'lymph-abdomen', match: /aortic|caval|coeliac|celiac|mesenteric|colic|gastric|hepatic|pancreatic|splenic|cystic|lumbar|renal|epigastric|intestinal/i, label: 'Bauch- & Darmlymphknoten', latin: 'Nodi abdominales & mesenterici', color: '#059669' },
    { id: 'lymph-pelvis-leg', match: /iliac|inguinal|sacral|pelvic|obturator|popliteal|femoral|gluteal/i, label: 'Becken- & Leistenlymphknoten', latin: 'Nodi iliaci & inguinales', color: '#6ee7b7' }
  ]
};

const PNS_INCLUDE_RE =
  /^(?!.*(nucleus|nuclei|choroid)).*(nerve|plexus|spinal[\s_]cord|cauda[\s_]equina|filum|sympathetic|ganglion|ramus|branch|root)/i;

const PNS_GROUP_RULES: MedicalPartRule[] = [
  {
    id: 'pns-cranial',
    match: /(?:^|[\s_-])(olfactory|optic|oculomotor|trochlear|trigeminal|ophthalmic|maxillary|mandibular|buccal|mental|mylohyoid|alveolar|lingual|abducens|facial|vestibulocochlear|cochlear|vestibular|glossopharyngeal|vagus|accessory|hypoglossal)/i,
    label: 'Hirnnerven (Nn. I–XII)',
    latin: 'Nervi craniales (I–XII)',
    color: '#fef08a'
  },
  {
    id: 'pns-spine',
    match: /(?:^|[\s_-])(spinal[\s_]cord|cauda[\s_]equina|filum|spinal[\s_]ganglion|anterior[\s_]root|posterior[\s_]root|sympathetic)/i,
    label: 'Rückenmark, Wurzeln & Grenzstrang',
    latin: 'Medulla spinalis, Radices & Truncus sympathicus',
    color: '#facc15'
  },
  {
    id: 'pns-brachial',
    match: /(?:^|[\s_-])(brachial|pectoral|musculocutaneous|antebrachial|ulnar|axillary|subscapular|radial|median|suprascapular|thoracodorsal|interosseous|palmar|dorsal[\s_]digital|long[\s_]thoracic|dorsal[\s_]scapular|subclavian|deltoid)/i,
    label: 'Armplexus & Armnerven',
    latin: 'Plexus brachialis (N. medianus, ulnaris & radialis)',
    color: '#fbbf24'
  },
  {
    id: 'pns-trunk',
    match: /(?:^|[\s_-])(intercostal|subcostal|iliohypogastric|ilio-?inguinal|genitofemoral|pudendal|splanchnic|phrenic|cervical|supraclavicular|auricular|occipital|transverse[\s_]cervical|ansa)/i,
    label: 'Rumpf- & Zwischenrippennerven',
    latin: 'Nn. intercostales, N. phrenicus & Rumpfwurzeln',
    color: '#eab308'
  },
  {
    id: 'pns-lumbosacral',
    match: /(?:^|[\s_-])(femoral|obturator|gluteal|saphenous|lumbosacral|piriformis|quadratus[\s_]femoris|thigh)/i,
    label: 'Beinplexus & Oberschenkelnerven',
    latin: 'Plexus lumbosacralis (N. femoralis & obturatorius)',
    color: '#f59e0b'
  },
  {
    id: 'pns-sciatic',
    match: /(?:^|[\s_-])(sciatic|tibial|fibular|peroneal|sural|plantar|calcaneal|foot|toe|metatarsal|dorsal[\s_]cutaneous)/i,
    label: 'Ischias-, Unterschenkel- & Fußnerven',
    latin: 'N. ischiadicus, N. tibialis & N. fibularis',
    color: '#d97706'
  }
];

const NERVOUS_SYSTEM_SPEC: MedicalAssemblySpec = {
  source: 'medical-glb',
  filename: 'z-nervous.glb',
  title: 'Nervensystem — 3D-Gesamtsystem',
  subtitle: {
    grundschule: 'Das komplette elektrische Leitungsnetz aus Hirnnerven, Rückenmark und allen Körpernerven!',
    matura: 'Hirnnerven, Rückenmark, Armplexus, Rumpfnerven, Beinplexus und Ischiasnerv im Zusammenhang',
    uni: 'Systema nervosum (Z-Anatomy): 256 segmentierte ZNS-/PNS-Bahnen bis in Hände und Füße'
  },
  attribution: ATTR_ZANAT,
  cameraDir: [0.35, 0.14, 1.0],
  includeNodes: PNS_INCLUDE_RE,
  groupRules: PNS_GROUP_RULES
};

const VESSELS_FULL_RULES: MedicalPartRule[] = [
  { id: 'v-art-head', match: ['carotid-arteries', 'vertebral-arteries'], label: 'Kopf- & Halsarterien (rot)', latin: 'Aa. carotides & vertebrales', color: '#dc2626', clearcoat: 0.45 },
  { id: 'v-art-central', match: ['ascending-aorta', 'aortic-arch', 'thoracic-aorta', 'brachiocephalic-trunk', 'internal-thoracic-arteries', 'pulmonary-trunk', 'pulmonary-arteries'], label: 'Aorta & Brustarterien (rot)', latin: 'Aorta thoracica & Truncus pulmonalis', color: '#ef4444', clearcoat: 0.48 },
  { id: 'v-art-arms', match: ['subclavian-arteries', 'axillary-arteries', 'brachial-arteries', 'radial-arteries', 'ulnar-arteries', 'palmar-arches'], label: 'Arm- & Handarterien (rot)', latin: 'Aa. subclaviae bis Arcus palmares', color: '#f43f5e', clearcoat: 0.44 },
  { id: 'v-art-abdomen-legs', match: ['abdominal-aorta', 'celiac-trunk', 'hepatic-artery', 'splenic-artery', 'superior-mesenteric-artery', 'inferior-mesenteric-artery', 'renal-arteries', 'common-iliac-arteries', 'internal-iliac-arteries', 'external-iliac-arteries', 'femoral-arteries', 'deep-femoral-arteries', 'popliteal-arteries', 'anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'foot-arteries'], label: 'Bauch-, Becken- & Beinarterien (rot)', latin: 'Aorta abdominalis, Aa. iliacae & femorales', color: '#b91c1c', clearcoat: 0.44 },
  { id: 'v-vn-central-head', match: ['jugular-veins', 'superior-vena-cava', 'brachiocephalic-veins', 'azygos-system', 'pulmonary-veins', 'inferior-vena-cava'], label: 'Hohl-, Kopf- & Brustvenen (blau)', latin: 'Vv. cavae, jugulares & pulmonales', color: '#1d4ed8', clearcoat: 0.42 },
  { id: 'v-vn-arms-portal', match: ['subclavian-veins', 'axillary-veins', 'cephalic-veins', 'basilic-veins', 'renal-veins', 'portal-vein', 'splenic-mesenteric-veins'], label: 'Arm-, Nieren- & Pfortadervenen (blau)', latin: 'Vv. membri sup., renales & V. portae', color: '#3b82f6', clearcoat: 0.4 },
  { id: 'v-vn-pelvis-legs', match: ['common-iliac-veins', 'internal-iliac-veins', 'external-iliac-veins', 'femoral-veins', 'popliteal-veins', 'great-saphenous-veins', 'small-saphenous-veins'], label: 'Becken- & Beinvenen (blau)', latin: 'Vv. iliacae, femorales & saphenae', color: '#2563eb', clearcoat: 0.4 }
];

const SKELETON_SYSTEM_SPEC: MedicalAssemblySpec = {
  source: 'medical-glb',
  filename: 'skeleton.glb',
  title: 'Gesamtskelett — 3D-Zerlegung',
  subtitle: {
    grundschule: 'Alle 206 Knochen deines Körpers in 6 großen Regionen zum Zerlegen!',
    matura: 'Schädel, Wirbelsäule, Brustkorb, Becken, Arme & Hände sowie Beine & Füße',
    uni: 'Systema skeletale: vollständiges BodyParts3D-Knochenskelett (242 Meshes)'
  },
  attribution: ATTR_BP3D,
  cameraDir: [0.36, 0.14, 1.0],
  groupRules: [
    { id: 'sk-skull', match: /frontal-bone|parietal-bone|occipital-bone|temporal-bone|sphenoid-bone|ethmoid-bone|nasal-bone|lacrimal-bone|zygomatic-bone|maxilla|palatine-bone|nasal-concha|vomer|mandible|hyoid-bone/i, label: 'Schädel (Cranium)', latin: 'Cranium & Mandibula', color: '#f2ead8' },
    { id: 'sk-spine', match: /atlas-c1|axis-c2|vertebra|sacrum|intervertebral-disc/i, label: 'Wirbelsäule & Bandscheiben', latin: 'Columna vertebralis', color: '#e6dcc6' },
    { id: 'sk-thorax', match: /sternum|xiphoid|rib|costal-cartilage|clavicle|scapula/i, label: 'Brustkorb & Schultergürtel', latin: 'Cavea thoracis & Cingulum pectorale', color: '#ece3d0' },
    { id: 'sk-pelvis', match: /hip-bone/i, label: 'Becken (Hüftbeine)', latin: 'Ossa coxae (Pelvis)', color: '#dfd3b8' },
    { id: 'sk-arms', match: /humerus|radius|ulna|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|thumb|finger/i, label: 'Arme & Hände', latin: 'Skeleton membri superioris', color: '#efe6d2' },
    { id: 'sk-legs', match: /femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|toe|sesamoid/i, label: 'Beine & Füße', latin: 'Skeleton membri inferioris', color: '#e8dec8' }
  ]
};

/** Indicates whether `organ` vs `system` scope produces two distinct 3D views */
export function hasDistinctSystemScope(plateId: PlateId, organId?: string): boolean {
  if (
    organId === 'auge' ||
    organId === 'ohr' ||
    organId === 'haut' ||
    organId === 'lunge' ||
    organId === 'periphere-nerven' ||
    organId === 'fortpflanzung-w' ||
    organId === 'fortpflanzung-m' ||
    organId === 'skelettmuskulatur' ||
    plateId === 'eye' ||
    plateId === 'ear' ||
    plateId === 'skin'
  ) {
    return false;
  }
  return true;
}

/**
 * Resolves the REAL medical 3D scan GLB & grouping rules for every organ and scope.
 * Uses clean uniform outward expansion from a single common center C (with centered axial
 * expansion strictly for eye optical Z-stack and skin Y-stratigraphy).
 */
export function getMedicalAssemblySpec(
  plateId: PlateId,
  organId?: string,
  scope: ExplodedScope = 'organ'
): MedicalAssemblySpec {
  // === SYSTEM SCOPE ===
  if (scope === 'system') {
    if (organId === 'nase' || organId === 'rachen') {
      return getMedicalAssemblySpec('lungs', 'kehlkopf', 'organ');
    }
    if (organId === 'kehlkopf' || organId === 'luftroehre' || organId === 'zwerchfell' || organId === 'lunge') {
      return getMedicalAssemblySpec('lungs', 'lunge', 'organ');
    }
    if (organId === 'zunge' || organId === 'mundhoehle') {
      return DIGESTION_SYSTEM_SPEC;
    }
    if (organId === 'fortpflanzung-w') return getMedicalAssemblySpec(plateId, 'fortpflanzung-w', 'organ');
    if (organId === 'fortpflanzung-m') return getMedicalAssemblySpec(plateId, 'fortpflanzung-m', 'organ');

    switch (plateId) {
      case 'heart':
        return {
          source: 'medical-glb',
          filename: 'vessels.glb',
          title: 'Herz-Kreislauf-System — 3D-Gesamtsystem',
          subtitle: {
            grundschule: 'Das gesamte Gefäßnetz aus Arterien und Venen von Kopf bis Fuß in 3D!',
            matura: 'Aorta, Hohlvenen, Lungen-, Kopf-, Arm-, Bauch-, Becken- und Beingefäße',
            uni: 'Systema cardiovasculare: vollständiges BodyParts3D-Gefäßsystem (52 Gefäßgruppen)'
          },
          attribution: ATTR_BP3D,
          cameraDir: [0.36, 0.14, 1.0],
          groupRules: VESSELS_FULL_RULES
        };
      case 'brain':
        if (organId === 'rueckenmark' || organId === 'periphere-nerven') {
          return NERVOUS_SYSTEM_SPEC;
        }
        return {
          source: 'wholebody-glb',
          title: 'Zentrales Nervensystem — 3D-Gesamtsystem',
          subtitle: {
            grundschule: 'Gehirn, Kleinhirn, Hirnstamm, Hirnnerven und Rückenmark im Zusammenhang!',
            matura: 'Encephalon, Hypophyse, Hirnnerven & Medulla spinalis als Gesamtsystem',
            uni: 'Systema nervosum centrale: Echt-Scan-Baugruppe aus Gehirn und Rückenmark'
          },
          attribution: ATTR_WHOLE,
          cameraDir: [0.55, 0.22, 1.0],
          wholeBodyKeys: [
            { key: 'brain', label: 'Großhirn', latin: 'Cerebrum', color: '#dba095', clearcoat: 0.14 },
            { key: 'cerebellum', label: 'Kleinhirn', latin: 'Cerebellum', color: '#c47e74' },
            { key: 'brainstem', label: 'Hirnstamm', latin: 'Truncus encephali', color: '#d4a398' },
            { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc', clearcoat: 0.3 },
            { key: 'cranial_nerves', label: 'Hirnnerven', latin: 'Nn. craniales', color: '#facc15', roughness: 0.32 },
            { key: 'spinal_cord', label: 'Rückenmark', latin: 'Medulla spinalis', color: '#fde047', roughness: 0.34 }
          ]
        };
      case 'digestion':
        return DIGESTION_SYSTEM_SPEC;
      case 'kidney':
      case 'bladder':
        return URINARY_SYSTEM_SPEC;
      case 'nose':
        return getMedicalAssemblySpec('lungs', 'kehlkopf', 'organ');
      case 'pharynxLarynx':
        return getMedicalAssemblySpec('lungs', 'lunge', 'organ');
      case 'musculoskeletal':
        return SKELETON_SYSTEM_SPEC;
      case 'endocrine':
        return ENDOCRINE_SYSTEM_SPEC;
      case 'endocrineImmune':
        if (['lymphknoten', 'immunsystem-abwehr', 'milz', 'thymus'].includes(organId ?? '')) {
          return LYMPHATIC_SYSTEM_SPEC;
        }
        return ENDOCRINE_SYSTEM_SPEC;
      default:
        break;
    }
  }

  // === INDIVIDUAL ORGAN SCOPE (default) ===
  switch (organId) {
    case 'grosshirn':
    case 'kleinhirn':
    case 'hirnstamm':
    case 'hypothalamus-hypophyse':
      return {
        source: 'medical-glb',
        filename: 'brain.glb',
        title:
          organId === 'kleinhirn'
            ? 'Kleinhirn & Gehirn — 3D-Zerlegung'
            : organId === 'hirnstamm'
              ? 'Hirnstamm & Gehirn — 3D-Zerlegung'
              : 'Gehirn — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Gehirnscan: zerlege alle Lappen, Hippocampus, Kleinhirn, Hirnstamm & Hirnkammern!',
          matura: 'Großhirnlappen (L/R), Hippocampus, Kleinhirn, Mittelhirn, Brücke, Medulla & Ventrikelsystem',
          uni: 'Encephalon (BodyParts3D): Telencephalon mit Gyri/Sulci, Hippocampus, Cerebellum, Truncus & Ventriculi'
        },
        attribution: ATTR_BP3D,
        cameraDir: [1.35, 0.38, 1.85],
        groupRules: [
          { id: 'left-frontal', match: ['left-frontal'] },
          { id: 'right-frontal', match: ['right-frontal'] },
          { id: 'left-parietal', match: ['left-parietal'] },
          { id: 'right-parietal', match: ['right-parietal'] },
          { id: 'left-temporal', match: ['left-temporal'] },
          { id: 'right-temporal', match: ['right-temporal'] },
          { id: 'left-occipital', match: ['left-occipital'] },
          { id: 'right-occipital', match: ['right-occipital'] },
          { id: 'left-hippocampus', match: ['left-hippocampus'] },
          { id: 'right-hippocampus', match: ['right-hippocampus'] },
          {
            id: 'ventricles-group',
            match: ['left-lateral-ventricle', 'right-lateral-ventricle', 'third-ventricle', 'cerebral-aqueduct', 'fourth-ventricle']
          },
          { id: 'cerebellum', match: ['cerebellum'] },
          { id: 'midbrain', match: ['midbrain'] },
          { id: 'pons', match: ['pons'] },
          { id: 'medulla', match: ['medulla'] }
        ]
      };

    case 'rueckenmark':
      return {
        source: 'medical-glb',
        filename: 'spinal-cord.glb',
        title: 'Rückenmark & Nervenwurzeln — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Entdecke das Rückenmark und alle Nervenstränge für Hals, Arme, Brust und Beine!',
          matura: 'Medulla oblongata, Rückenmark, Hals-/Brust-/Lendennerven, Armplexus & Cauda equina',
          uni: 'Medulla spinalis & Radices spinales (BodyParts3D): C1–S5, Plexus brachialis & Cauda equina'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.55, 0.16, 1.0],
        groupRules: [
          { id: 'medulla-oblongata', match: ['medulla-oblongata'], label: 'Verlängertes Mark', latin: 'Medulla oblongata', color: '#e6cfa8' },
          { id: 'spinal-cord', match: ['spinal-cord'], label: 'Rückenmark', latin: 'Medulla spinalis', color: '#facc15' },
          { id: 'cervical-nerves', match: /^nerve-c[1-8]$/i, label: 'Halsnerven (C1–C8)', latin: 'Nervi cervicales', color: '#fde047' },
          { id: 'brachial-plexus', match: /brachial-plexus/i, label: 'Armnervengeflecht', latin: 'Plexus brachialis', color: '#fbbf24' },
          { id: 'thoracic-nerves', match: /^nerve-t\d+$/i, label: 'Brustnerven (Th1–Th12)', latin: 'Nervi thoracici', color: '#eab308' },
          { id: 'lumbar-sacral', match: /^nerve-[ls]\d+|lumbar|sacral|sciatic/i, label: 'Lenden- & Sakralnerven', latin: 'Nervi lumbales & sacrales', color: '#f59e0b' },
          { id: 'cauda-equina', match: /cauda-equina/i, label: 'Pferdeschweif (Cauda equina)', latin: 'Cauda equina', color: '#fef08a' }
        ]
      };

    case 'periphere-nerven':
      return {
        source: 'medical-glb',
        filename: 'z-nervous.glb',
        title: 'Periphere Nerven & Nervengeflechte — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Vollständiges 3D-Nervennetz: Hirnnerven, Rückenmark, Armplexus, Rumpf-, Bein- & Ischiasnerven!',
          matura: 'Hirnnerven (I–XII), Rückenmark & Grenzstrang, Plexus brachialis, Zwischenrippen- & Beinnerven',
          uni: 'Systema nervosum periphericum (Z-Anatomy): 256 segmentierte periphere & spinale Nervenbahnen'
        },
        attribution: ATTR_ZANAT,
        cameraDir: [0.35, 0.14, 1.0],
        includeNodes: PNS_INCLUDE_RE,
        groupRules: PNS_GROUP_RULES
      };

    case 'herz':
      return {
        source: 'medical-glb',
        filename: 'heart.glb',
        title: 'Herz — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Herzscan: zerlege Vorhöfe, Kammern, Herzmuskelwand, Aortenbogen & Herzkranzgefäße!',
          matura: 'Atrien, Ventrikel, Myokard, Aorta ascendens/Aortenbogen, Truncus pulmonalis, VCS & Koronararterien',
          uni: 'Cor (BodyParts3D): 11 segmentierte Herz- und Koronarstrukturen ohne Rumpfarterien'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.65, 0.24, 1.0]
      };

    case 'arterien':
      return {
        source: 'medical-glb',
        filename: 'vessels.glb',
        title: 'Arteriensystem (Schlagadern) — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Alle roten Schlagadern, die frisches sauerstoffreiches Blut vom Herzen in den Körper tragen!',
          matura: 'Aorta, Kopf-, Arm-, Organ-, Becken- und Beinarterien (bilateral, streng arteriell in Rot)',
          uni: 'Systema arteriosum (BodyParts3D): Hochdruck-Windkessel- und Widerstandsgefäße (rein arteriell)'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.35, 0.14, 1.0],
        includeNodes: /^(?!.*(vein|cava|azygos|saphenous)).*(aorta|arter|trunk|palmar-arches)/i,
        groupRules: [
          { id: 'art-head', match: ['carotid-arteries', 'vertebral-arteries'], label: 'Kopf- & Halsarterien', latin: 'Aa. carotides & vertebrales', color: '#dc2626', clearcoat: 0.45 },
          { id: 'art-aorta', match: ['ascending-aorta', 'aortic-arch', 'thoracic-aorta', 'abdominal-aorta', 'brachiocephalic-trunk'], label: 'Aorta (Hauptschlagader)', latin: 'Aorta ascendens, Arcus, thoracica & abdominalis', color: '#ef4444', clearcoat: 0.48 },
          { id: 'art-arms', match: ['subclavian-arteries', 'axillary-arteries', 'brachial-arteries', 'radial-arteries', 'ulnar-arteries', 'palmar-arches', 'internal-thoracic-arteries'], label: 'Arm- & Handarterien (L & R)', latin: 'Aa. subclaviae bis Arcus palmares', color: '#f43f5e', clearcoat: 0.44 },
          { id: 'art-organs', match: ['celiac-trunk', 'hepatic-artery', 'splenic-artery', 'superior-mesenteric-artery', 'inferior-mesenteric-artery', 'renal-arteries', 'pulmonary-trunk', 'pulmonary-arteries'], label: 'Organ- & Lungenarterien', latin: 'Truncus coeliacus, Aa. renales & pulmonales', color: '#e11d48', clearcoat: 0.42 },
          { id: 'art-pelvis', match: ['common-iliac-arteries', 'internal-iliac-arteries', 'external-iliac-arteries'], label: 'Beckenarterien (L & R)', latin: 'Aa. iliacae communes, internae & externae', color: '#fb7185', clearcoat: 0.44 },
          { id: 'art-legs', match: ['femoral-arteries', 'deep-femoral-arteries', 'popliteal-arteries', 'anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'foot-arteries'], label: 'Bein- & Fußarterien (L & R)', latin: 'Aa. femorales, popliteae, tibiales & pedis', color: '#b91c1c', clearcoat: 0.44 }
        ]
      };

    case 'venen':
      return {
        source: 'medical-glb',
        filename: 'vessels.glb',
        title: 'Venensystem — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Alle blauen Venen, die das Blut aus Kopf, Armen, Bauch und Beinen zurück zum Herzen sammeln!',
          matura: 'Obere & untere Hohlvene, Pfortader, Drossel-, Arm-, Becken- und Beinvenen (streng venös in Blau)',
          uni: 'Systema venosum (BodyParts3D): Kapazitätsgefäße & venöser Rückstrom (rein venös)'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.35, 0.14, 1.0],
        includeNodes: /^(?!.*(aorta|arter|trunk|palmar-arches)).*(vein|vena-cava|azygos)/i,
        groupRules: [
          { id: 'vn-head', match: ['jugular-veins'], label: 'Hals- & Drosselvenen', latin: 'Vv. jugulares', color: '#2563eb', clearcoat: 0.4 },
          { id: 'vn-cava', match: ['superior-vena-cava', 'inferior-vena-cava', 'brachiocephalic-veins', 'azygos-system', 'pulmonary-veins'], label: 'Hohlvenen & Brustvenen', latin: 'Vv. cavae superior & inferior, V. azygos', color: '#1d4ed8', clearcoat: 0.42 },
          { id: 'vn-arms', match: ['subclavian-veins', 'axillary-veins', 'cephalic-veins', 'basilic-veins'], label: 'Armvenen (L & R)', latin: 'Vv. subclaviae, cephalicae & basilicae', color: '#3b82f6', clearcoat: 0.4 },
          { id: 'vn-portal', match: ['portal-vein', 'splenic-mesenteric-veins', 'renal-veins'], label: 'Pfortader- & Nierenvenen', latin: 'V. portae hepatis & Vv. renales', color: '#60a5fa', clearcoat: 0.38 },
          { id: 'vn-legs', match: ['common-iliac-veins', 'internal-iliac-veins', 'external-iliac-veins', 'femoral-veins', 'popliteal-veins', 'great-saphenous-veins', 'small-saphenous-veins'], label: 'Becken- & Beinvenen (L & R)', latin: 'Vv. iliacae, femorales & saphenae', color: '#1e40af', clearcoat: 0.4 }
        ]
      };

    case 'kapillaren':
      return {
        source: 'medical-glb',
        filename: 'vessels.glb',
        title: 'Periphere Gefäßäste & Endstrombahn — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Die feinsten roten Zuflüsse und blauen Abflüsse in Händen, Füßen, Lunge und Organen!',
          matura: 'Distale arterielle Endäste (rot), venöse Rückflussbahnen (blau) & kapillare Übergangszonen',
          uni: 'Periphere Endstrombahn (BodyParts3D): Hand-/Fußarkaden, viszerale & pulmonale Verzweigungen'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.38, 0.16, 1.0],
        includeNodes: ['palmar-arches', 'radial-arteries', 'ulnar-arteries', 'foot-arteries', 'anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'pulmonary-arteries', 'pulmonary-veins', 'hepatic-artery', 'splenic-artery', 'renal-arteries', 'renal-veins', 'portal-vein', 'splenic-mesenteric-veins', 'superior-mesenteric-artery', 'inferior-mesenteric-artery'],
        groupRules: [
          { id: 'cap-hands', match: ['radial-arteries', 'ulnar-arteries', 'palmar-arches'], label: 'Unterarm- & Handarterien (rot)', latin: 'Arcus palmares & Aa. digitales', color: '#ef4444', clearcoat: 0.44 },
          { id: 'cap-viscera-art', match: ['hepatic-artery', 'splenic-artery', 'superior-mesenteric-artery', 'inferior-mesenteric-artery', 'renal-arteries'], label: 'Organ- & Nierenarterien (rot)', latin: 'Aa. mesentericae, hepatica & renales', color: '#dc2626', clearcoat: 0.42 },
          { id: 'cap-feet', match: ['anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'foot-arteries'], label: 'Unterschenkel- & Fußarterien (rot)', latin: 'Aa. tibiales, fibulares & pedis', color: '#f43f5e', clearcoat: 0.42 },
          { id: 'cap-pulm', match: ['pulmonary-arteries', 'pulmonary-veins'], label: 'Lungen-Austauschgefäße (Lungenbett)', latin: 'Vasa pulmonalia (Alveolarkapillaren)', color: '#a855f7', clearcoat: 0.4 },
          { id: 'cap-viscera-vn', match: ['portal-vein', 'splenic-mesenteric-veins', 'renal-veins'], label: 'Pfortader- & Nierenvenen (blau)', latin: 'V. portae hepatis & Vv. renales', color: '#2563eb', clearcoat: 0.4 }
        ]
      };

    case 'ohr':
      return {
        source: 'medical-glb',
        filename: 'ear.glb',
        title: 'Ohr — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Ohrscan: Ohrmuschel, Trommelfell, Hammer, Amboss, Steigbügel, Bogengänge & Hörschnecke!',
          matura: 'Außen-, Mittel- & Innenohr: Auricula, Membrana tympanica, Ossicula auditus, Cochlea & N. VIII',
          uni: 'Auris externa, media & interna (Z-Anatomy): 16 originalgetreue anatomische Teilstrukturen'
        },
        attribution: ATTR_ZANAT,
        cameraDir: [0.32, 0.36, 1.0]
      };

    // Eye: centered Z-axis optical stack + clean uniform radial fan-out for extraocular muscles!
    case 'auge':
      return {
        source: 'medical-glb',
        filename: 'eye.glb',
        title: 'Auge — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Augenscan: Hornhaut, Iris, Linse, Glaskörper, Netzhaut, 6 Augenmuskeln & Sehnerv!',
          matura: 'Cornea, Vorderkammer, Iris, Linse, Zonulafasern, Retina, Aderhaut, Sklera & äußere Augenmuskeln',
          uni: 'Bulbus oculi & Organa oculi accessoria (BodyParts3D): Dioptrischer Apparat, Tunicae & Mm. externi'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.92, 0.32, 0.96],
        explodeAxis: 'z-axis',
        groupRules: [
          { id: 'cornea', match: ['cornea'], axialRole: 'axial', axialOrder: 4.5 },
          { id: 'anterior-chamber', match: ['anterior-chamber'], axialRole: 'axial', axialOrder: 3.5 },
          { id: 'iris', match: ['iris'], axialRole: 'axial', axialOrder: 2.5 },
          { id: 'suspensory-ligament', match: ['suspensory-ligament'], axialRole: 'axial', axialOrder: 1.5 },
          { id: 'lens', match: ['lens'], axialRole: 'axial', axialOrder: 0.5 },
          { id: 'vitreous-body', match: ['vitreous-body'], axialRole: 'axial', axialOrder: -0.5 },
          { id: 'retina', match: ['retina'], axialRole: 'axial', axialOrder: -1.5 },
          { id: 'choroid', match: ['choroid'], axialRole: 'axial', axialOrder: -2.5 },
          { id: 'sclera', match: ['sclera'], axialRole: 'axial', axialOrder: -3.5 },
          { id: 'optic-nerve', match: ['optic-nerve'], axialRole: 'axial', axialOrder: -4.5 },
          { id: 'superior-muscles', match: ['superior-rectus', 'superior-oblique', 'trochlea'], axialRole: 'radial' },
          { id: 'inferior-muscles', match: ['inferior-rectus', 'inferior-oblique'], axialRole: 'radial' },
          { id: 'medial-rectus', match: ['medial-rectus'], axialRole: 'radial' },
          { id: 'lateral-rectus', match: ['lateral-rectus'], axialRole: 'radial' },
          { id: 'lacrimal-adnexa', match: ['levator-palpebrae', 'lacrimal-gland', 'upper-tarsal-plate', 'lower-tarsal-plate'], axialRole: 'radial' }
        ]
      };

    case 'lunge':
    case 'luftroehre':
    case 'zwerchfell':
      return {
        source: 'medical-glb',
        filename: 'lungs.glb',
        title:
          organId === 'luftroehre'
            ? 'Luftröhre, Bronchien & Lunge — 3D-Zerlegung'
            : 'Lunge & Bronchialbaum — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Lungenscan: alle 3 rechten und 2 linken Lungenlappen rund um Luftröhre & Bronchien!',
          matura: 'Trachea, Bronchialbaum, rechter 3-lappiger & linker 2-lappiger Lungenflügel (20 Segmente)',
          uni: 'Pulmo dexter/sinister & Arbor bronchialis (BodyParts3D): alle 5 Lappen & 20 FMA-Lungensegmente'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.35, 0.16, 1.0],
        groupRules: [
          { id: 'lung-trachea', match: ['FMA7394'] },
          { id: 'lung-r-upper', match: ['FMA7338', 'FMA7339', 'FMA7359'] },
          { id: 'lung-r-middle', match: ['FMA7360', 'FMA7361'] },
          { id: 'lung-r-lower', match: ['FMA7362', 'FMA7363', 'FMA7364', 'FMA7366'] },
          { id: 'lung-l-upper', match: ['FMA7372', 'FMA7373', 'FMA7374', 'FMA7375'] },
          { id: 'lung-l-lower', match: ['FMA7376', 'FMA7378', 'FMA7379', 'FMA7380'] },
          { id: 'lung-bronchi-r', match: ['FMA26661'] },
          { id: 'lung-bronchi-l', match: ['FMA26662'] }
        ]
      };

    case 'kehlkopf':
      return {
        source: 'medical-glb',
        filename: 'larynx.glb',
        title: 'Kehlkopf — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Kehlkopfscan: Schildknorpel, Kehldeckel, Stimmbänder, Muskeln & Luftröhre!',
          matura: 'Zungenbein, Schild-/Ring-/Stellknorpel, Epiglottis, Stimmlippen, Kehlkopfmuskeln & Trachea',
          uni: 'Larynx (BodyParts3D): Cartilagines laryngis, Ligamenta vocalia, innere Muskeln & Trachea'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.55, 0.22, 1.0],
        groupRules: [
          { id: 'hyoid-bone', match: ['hyoid-bone'] },
          { id: 'epiglottis', match: ['epiglottis', 'epiglottic-ligaments'] },
          { id: 'thyroid-cartilage', match: ['thyroid-cartilage', 'thyrohyoid-membrane'] },
          { id: 'cricoid-cartilage', match: ['cricoid-cartilage', 'cricothyroid-ligament', 'conus-elasticus'] },
          { id: 'larynx-arytenoids', match: ['arytenoid-cartilages', 'corniculate-cuneiform-cartilages', 'vocal-ligaments'], label: 'Stellknorpel & Stimmbänder', latin: 'Cartilagines arytenoideae & Ligamenta vocalia', color: '#fde047' },
          { id: 'larynx-muscles', match: ['cricothyroid-muscle', 'posterior-crico-arytenoid', 'lateral-crico-arytenoid', 'arytenoid-muscles', 'thyro-arytenoid', 'vocalis', 'aryepiglottic-muscle'], label: 'Kehlkopfmuskulatur', latin: 'Musculi laryngis (inkl. M. vocalis)', color: '#dc2626' },
          { id: 'trachea', match: ['trachea'] },
          { id: 'thyroid-gland', match: ['thyroid-gland'] }
        ]
      };

    case 'rachen':
      return {
        source: 'medical-glb',
        filename: 'pharynx.glb',
        title: 'Rachen — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Rachenscan: Schluckmuskeln, Gaumensegel, Zunge, Kehldeckel und Kehlkopfeingang!',
          matura: 'Rachenschnürer, Hebermuskeln, Gaumensegel, Zunge, Epiglottis, Zungenbein & Gefäß-Nerven-Bündel',
          uni: 'Pharynx (BodyParts3D): Mm. constrictores & levatores pharyngis, Velum palatinum, N. IX & Plexus'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.75, 0.24, 1.0],
        groupRules: [
          { id: 'ph-constrictors', match: ['superior-constrictor', 'middle-constrictor', 'inferior-constrictor', 'pharyngeal-raphe'], label: '3 Rachenschnürer & Raphe', latin: 'Mm. constrictores pharyngis sup./med./inf.', color: '#d16b73' },
          { id: 'ph-elevators', match: ['stylopharyngeus', 'palatopharyngeus', 'salpingopharyngeus'], label: 'Rachenheber (Schluckmuskeln)', latin: 'Mm. stylo-, palato- & salpingopharyngeus', color: '#e07a7c' },
          { id: 'ph-palate', match: ['levator-veli-palatini', 'tensor-veli-palatini', 'musculus-uvulae'], label: 'Gaumensegel & Zäpfchen', latin: 'Velum palatinum & M. uvulae', color: '#f472b6' },
          { id: 'tongue', match: ['tongue'] },
          { id: 'epiglottis', match: ['epiglottis'] },
          { id: 'ph-cartilage', match: ['hyoid-bone', 'thyroid-cartilage', 'cricoid-cartilage', 'arytenoid-cartilages'], label: 'Zungenbein & Kehlkopfknorpel', latin: 'Os hyoideum & Cartilagines laryngis', color: '#93c5fd' },
          { id: 'ph-neurovasc', match: ['ascending-pharyngeal-artery', 'pharyngeal-venous-plexus', 'glossopharyngeal-nerves', 'pharyngeal-nerves'], label: 'Gefäße & Schlucknerven', latin: 'A./V. pharyngea & N. glossopharyngeus (IX)', color: '#facc15' }
        ]
      };

    case 'nase':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Nasenhöhle, Nasenmuscheln & Siebbein — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Kompakter 3D-Nasenscan: Nasenrücken, Nasenmuscheln, Nasenscheidewand & Riechplatte im Siebbein!',
          matura: 'Nasenbeine, Siebbein (Riechplatte & Siebbeinzellen), untere Nasenmuscheln, Pflugscharbein & Tränenbeine',
          uni: 'Cavitas nasi ossea (BodyParts3D): kompakt isolierte Nasen- und Riechregion ohne Hirnschädel'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.78, 0.24, 1.0],
        includeNodes: [
          'ethmoid-bone',
          'right-nasal-bone',
          'left-nasal-bone',
          'right-inferior-nasal-concha',
          'left-inferior-nasal-concha',
          'vomer',
          'right-lacrimal-bone',
          'left-lacrimal-bone'
        ],
        groupRules: [
          { id: 'nasal-bones', match: ['right-nasal-bone', 'left-nasal-bone'], label: 'Nasenbeine (Nasenrücken)', latin: 'Ossa nasalia', color: '#f5efe0' },
          { id: 'ethmoid-bone', match: ['ethmoid-bone'], label: 'Siebbein (Riechplatte, obere Muscheln & Siebbeinzellen)', latin: 'Os ethmoidale & Lamina cribrosa', color: '#facc15' },
          { id: 'nasal-conchae', match: ['right-inferior-nasal-concha', 'left-inferior-nasal-concha'], label: 'Untere Nasenmuscheln (L & R)', latin: 'Conchae nasales inferiores', color: '#fb7185' },
          { id: 'vomer', match: ['vomer'], label: 'Pflugscharbein (Nasenscheidewand)', latin: 'Vomer (Septum nasi osseum)', color: '#e8dec8' },
          { id: 'lacrimal-bones', match: ['right-lacrimal-bone', 'left-lacrimal-bone'], label: 'Tränenbeine (Nasentränengang)', latin: 'Ossa lacrimalia', color: '#93c5fd' }
        ]
      };

    case 'leber':
      return {
        source: 'medical-glb',
        filename: 'liver.glb',
        title: 'Leber — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Leberscan: Leber, Gallenblase, Gallengänge, Pfortader, Leberarterie & Lebervenen!',
          matura: 'Hepar, Vesica biliaris, Ductus cysticus/choledochus, V. portae, A. hepatica & Vv. hepaticae',
          uni: 'Hepar & Leberpforte (BodyParts3D): Glisson-Trias-Zuleitungen, Gallenwege & Venenabfluss'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.42, 0.25, 1.0]
      };

    case 'gallenblase':
      return {
        source: 'medical-glb',
        filename: 'gallbladder.glb',
        title: 'Gallenblase & Gallenwege — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: Gallenblase, alle Gallengänge, Zwölffingerdarm, Leber und Pankreasgang!',
          matura: 'Vesica biliaris, Ductus cysticus, Leber- & Hauptgallengang, Pankreasgang & Gefäße',
          uni: 'Extra- & intrahepatische Gallenwege (BodyParts3D) mit Pfortader und A. hepatica'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.48, 0.22, 1.0],
        groupRules: [
          { id: 'gallbladder', match: ['gallbladder'] },
          { id: 'cystic', match: ['cystic-duct'] },
          { id: 'biliary', match: ['common-hepatic-duct', 'right-hepatic-duct', 'left-hepatic-duct', 'intrahepatic-ducts'] },
          { id: 'pancreatic-duct', match: ['pancreatic-duct'] },
          { id: 'liver', match: ['liver'], opacity: 0.72 },
          { id: 'duodenum', match: ['duodenum'] },
          { id: 'pancreas', match: ['pancreas'] },
          { id: 'portal-vein', match: ['portal-vein'] },
          { id: 'artery', match: /artery/i }
        ]
      };

    case 'magen':
      return {
        source: 'medical-glb',
        filename: 'stomach.glb',
        title: 'Magen & Nachbarorgane — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Magenscan: Magen, Speiseröhre, Zwölffingerdarm, Blutgefäße, Milz & Pankreas!',
          matura: 'Gaster, Ösophagus, Duodenum, Truncus coeliacus mit Ästen, Pankreas & Milz',
          uni: 'Gaster & Oberbauch-Gefäßversorgung (BodyParts3D): Truncus coeliacus, A. gastrica/splenica/hepatica'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.46, 0.22, 1.0]
      };

    case 'speiseroehre':
      return {
        source: 'medical-glb',
        filename: 'esophagus.glb',
        title: 'Speiseröhre & Brusttopografie — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: Speiseröhre direkt neben Luftröhre, Aortenbogen und Magen-Eingang!',
          matura: 'Oesophagus-Verlauf mit Engstellen an Aortenbogen, linkem Vorhof & Mageneingang',
          uni: 'Oesophagus (BodyParts3D): Topografie im Mediastinum, arterielle/venöse Versorgung (V. azygos)'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.58, 0.18, 1.0],
        groupRules: [
          { id: 'esophagus', match: ['esophagus'] },
          { id: 'stomach', match: ['stomach'] },
          { id: 'trachea', match: ['trachea', 'main-bronchi'] },
          { id: 'thyroid-gland', match: ['thyroid-gland'] },
          { id: 'left-atrium', match: ['left-atrium'] },
          { id: 'aortic-arch', match: ['aortic-arch', 'descending-aorta'] },
          { id: 'esoph-arteries', match: /arter/i, label: 'Ösophagus-Arterien', latin: 'Rr. oesophagei (Aorta & A. gastrica sin.)', color: '#ef4444' },
          { id: 'esoph-veins', match: /vein|azygos/i, label: 'Venenabfluss (V. azygos)', latin: 'V. azygos, hemiazygos & V. gastrica sin.', color: '#2563eb' }
        ]
      };

    case 'zunge':
      return {
        source: 'medical-glb',
        filename: 'tongue.glb',
        title: 'Zunge, Mundboden & Speicheldrüsen — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Zungenscan: Zunge, Zungenmuskeln, Speicheldrüsen, Zungenbein, Nerven & Gefäße!',
          matura: 'Lingua, Außenmuskeln (M. genioglossus/hyoglossus), Unterkiefer-/Unterzungendrüse & N. XII/V3',
          uni: 'Lingua & Mundboden (BodyParts3D): Extrinsische Muskulatur, Gll. salivariae, N. hypoglossus & lingualis'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.85, 0.32, 1.0]
      };

    case 'mundhoehle':
      return {
        source: 'medical-glb',
        filename: 'teeth.glb',
        title: 'Mundhöhle & Gebiss — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Gebissscan: Schneidezähne, Eckzähne, Vormahlzähne und Backenzähne oben & unten!',
          matura: 'Ober- und Unterkiefer-Zahnbögen: Incisivi, Canini, Praemolares & Molares',
          uni: 'Arcus dentalis superior & inferior (BodyParts3D): 32 permanente Zähne nach Zahngruppen'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.72, 0.30, 1.0],
        groupRules: [
          { id: 'teeth-up-inc', match: /upper.*incisor/i, label: 'Obere Schneidezähne', latin: 'Dentes incisivi superiores', color: '#f8fafc', clearcoat: 0.85 },
          { id: 'teeth-up-can', match: /upper.*canine/i, label: 'Obere Eckzähne', latin: 'Dentes canini superiores', color: '#f1f5f9', clearcoat: 0.85 },
          { id: 'teeth-up-pre', match: /upper.*premolar/i, label: 'Obere Vormahlzähne', latin: 'Dentes praemolares superiores', color: '#e2e8f0', clearcoat: 0.85 },
          { id: 'teeth-up-mol', match: /upper.*molar/i, label: 'Obere Mahlzähne (Backenzähne)', latin: 'Dentes molares superiores', color: '#cbd5e1', clearcoat: 0.85 },
          { id: 'teeth-lo-inc', match: /lower.*incisor/i, label: 'Untere Schneidezähne', latin: 'Dentes incisivi inferiores', color: '#f8fafc', clearcoat: 0.85 },
          { id: 'teeth-lo-can', match: /lower.*canine/i, label: 'Untere Eckzähne', latin: 'Dentes canini inferiores', color: '#f1f5f9', clearcoat: 0.85 },
          { id: 'teeth-lo-pre', match: /lower.*premolar/i, label: 'Untere Vormahlzähne', latin: 'Dentes praemolares inferiores', color: '#e2e8f0', clearcoat: 0.85 },
          { id: 'teeth-lo-mol', match: /lower.*molar/i, label: 'Untere Mahlzähne (Backenzähne)', latin: 'Dentes molares inferiores', color: '#cbd5e1', clearcoat: 0.85 },
          { id: 'teeth-jaw', match: /mandible|maxilla|jaw|gum/i, label: 'Kieferknochen', latin: 'Maxilla & Mandibula', color: '#e6dcc6' }
        ]
      };

    case 'bauchspeicheldruese':
      return {
        source: 'medical-glb',
        filename: 'pancreas.glb',
        title: 'Bauchspeicheldrüse — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: Pankreaskopf, Körper & Schwanz, Verdauungsgang, Duodenum und Milz!',
          matura: 'Caput, Corpus/Cauda, Ductus pancreaticus, Zwölffingerdarm, Milz & Oberbauchgefäße',
          uni: 'Pancreas (BodyParts3D): Ductus Wirsungianus, Truncus coeliacus, A./V. splenica & mesenterica sup.'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.45, 0.24, 1.0],
        groupRules: [
          { id: 'pancreatic-head', match: ['pancreatic-head'] },
          { id: 'pancreatic-body-and-tail', match: ['pancreatic-body-and-tail'] },
          { id: 'pancreatic-duct', match: ['pancreatic-duct'] },
          { id: 'duodenum', match: ['duodenum'] },
          { id: 'spleen', match: ['spleen'] },
          { id: 'pan-arteries', match: /arter|celiac-trunk/i, label: 'Arterielle Versorgung', latin: 'Truncus coeliacus, Aa. pancreaticoduodenales & AMS', color: '#ef4444' },
          { id: 'pan-veins', match: /vein|portal/i, label: 'Venöser Abfluss (Pfortader)', latin: 'V. splenica, V. mesenterica sup. & V. portae', color: '#6366f1' }
        ]
      };

    case 'duenndarm':
    case 'dickdarm':
      return {
        source: 'medical-glb',
        filename: 'intestines.glb',
        title: organId === 'duenndarm' ? 'Dünndarm & Darmtrakt — 3D-Zerlegung' : 'Dickdarm & Darmtrakt — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Darmscan: Zwölffinger-, Leer- und Krummdarm, Blinddarm, Dickdarm & Mastdarm!',
          matura: 'Duodenum, Jejunum, Ileum, Appendix, Colon ascendens/transversum/descendens, Rektum & Tänien',
          uni: 'Intestinum tenue & crassum (BodyParts3D): alle 11 segmentierten Darmabschnitte & Taeniae coli'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.42, 0.18, 1.0],
        groupRules: [
          { id: 'duodenum', match: ['duodenum'] },
          { id: 'jejunum', match: ['jejunum'] },
          { id: 'ileum', match: ['ileum'] },
          { id: 'appendix', match: ['appendix'] },
          { id: 'ascending-colon', match: ['ascending-colon'] },
          { id: 'transverse-colon', match: ['transverse-colon'] },
          { id: 'descending-colon', match: ['descending-colon'] },
          { id: 'rectum', match: ['rectum'] },
          { id: 'taeniae', match: ['mesocolic-taenia', 'omental-taenia', 'free-taenia'], label: '3 Längsmuskelbänder (Tänien)', latin: 'Taeniae coli (libera, mesocolica, omentalis)', color: '#eab308' }
        ]
      };

    case 'nieren':
    case 'harnleiter':
      return {
        source: 'medical-glb',
        filename: 'kidneys.glb',
        title: organId === 'harnleiter' ? 'Harnleiter & Nieren — 3D-Zerlegung' : 'Nieren & Harnleiter — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Nierenscan: rechte und linke Niere, beide Harnleiter und die Nierenarterien!',
          matura: 'Ren dexter & sinister, beide Ureteren und Aa. renales in realer 3D-Proportion',
          uni: 'Renes, Ureteres & Aa. renales (BodyParts3D): Retroperitoneale Lage & Gefäßstiel'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.38, 0.18, 1.0]
      };

    case 'harnblase':
      return {
        source: 'medical-glb',
        filename: 'bladder.glb',
        title: 'Harnblase & Beckenboden — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Blasenscan: Harnblase, Harnleiter-Mündungen, Harnröhre & Beckenbodenmuskeln!',
          matura: 'Vesica urinaria, Ureteren, Urethra, Beckenboden (M. levator ani) & Nachbarorgane',
          uni: 'Vesica urinaria & Diaphragma pelvis (BodyParts3D): Kontinenzapparat in 3D'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.68, 0.28, 1.0],
        groupRules: [
          { id: 'urinary-bladder', match: ['urinary-bladder'] },
          { id: 'right-ureter', match: ['right-ureter'] },
          { id: 'left-ureter', match: ['left-ureter'] },
          { id: 'urethra', match: ['urethra'] },
          { id: 'prostate', match: ['prostate', 'right-seminal-vesicle', 'left-seminal-vesicle'], label: 'Blasenausgang & Drüsen', latin: 'Prostata & Gll. vesiculosae', color: '#d16b85' },
          { id: 'pelvic-floor', match: /pubococcygeus|puborectalis/i, label: 'Beckenbodenmuskulatur', latin: 'M. levator ani (Pubococcygeus & Puborectalis)', color: '#b91c1c' },
          { id: 'rectum', match: ['rectum'] }
        ]
      };

    case 'fortpflanzung-w':
      return {
        source: 'medical-glb',
        filename: 'reproductive.glb',
        title: 'Weibliche Fortpflanzungsorgane — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: Gebärmutter, Gebärmutterhals, Scheide, Eileiter, Eierstöcke & Haltebänder!',
          matura: 'Uterus (Fundus/Korpus/Zervix), Tubae uterinae mit Fimbrien, Ovarien, Vagina, Bänder & Gefäße',
          uni: 'Organa genitalia feminina interna (BodyParts3D): 27 Originalstrukturen inkl. Bandapparat'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.46, 0.28, 1.0],
        groupRules: [
          { id: 'uterus-corpus', match: ['fundus', 'body', 'cornua', 'tubal-ostia', 'lower-segment'], label: 'Gebärmutter (Fundus & Korpus)', latin: 'Fundus & Corpus uteri', color: '#c94c6f', clearcoat: 0.28 },
          { id: 'uterus-cervix', match: ['cervix', 'internal-os', 'external-os', 'cervicovaginal-junction'], label: 'Gebärmutterhals (Zervix)', latin: 'Cervix uteri & Ostia', color: '#b83d62' },
          { id: 'vagina', match: ['vagina'], label: 'Scheide (Vagina)', latin: 'Vagina', color: '#d46a88' },
          { id: 'tubes', match: ['isthmus', 'ampulla', 'infundibulum'], label: 'Eileiter (Isthmus & Ampulle)', latin: 'Tubae uterinae', color: '#e67e98' },
          { id: 'fimbriae', match: ['fimbriae'], label: 'Fimbrientrichter', latin: 'Fimbriae tubae', color: '#f472b6' },
          { id: 'ovaries', match: ['left-ovary', 'right-ovary'], label: 'Eierstöcke (L & R)', latin: 'Ovaria (sinistrum & dextrum)', color: '#f5d0d8', clearcoat: 0.28 },
          { id: 'uterus-ligs', match: /ligament|mesosalpinx|mesovarium/i, label: 'Haltebänder (Parametrium)', latin: 'Ligg. latum, teres, sacrouterina & ovarii', color: '#e5dcc8', opacity: 0.72 },
          { id: 'uterus-vessels', match: /arter|vein/i, label: 'Uterusgefäße', latin: 'Aa. & Vv. uterinae', color: '#ef4444' },
          { id: 'urinary-bladder', match: ['bladder'] }
        ]
      };

    case 'fortpflanzung-m':
      return {
        source: 'medical-glb',
        filename: 'prostate.glb',
        title: 'Männliche Fortpflanzungsorgane — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: Blase, Prostata, Samenbläschen, Samenleiter, Nebenhoden, Hoden & Harnröhre!',
          matura: 'Vesica, Prostata, Glandulae vesiculosae, Ductus deferentes, Epididymides, Testes & Urethra',
          uni: 'Organa genitalia masculina (BodyParts3D): 13 segmentierte Originalstrukturen'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.85, 0.26, 1.0]
      };

    case 'lymphknoten':
    case 'immunsystem-abwehr':
      return {
        source: 'medical-glb',
        filename: 'lymph-node.glb',
        title: 'Lymphknoten — 3D-Schnitt & Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Schnitt: Kapsel, B-Zell-Follikel, T-Zell-Zone, Mark und Lymphgefäße!',
          matura: 'Capsula, B-Follikel (Keimzentren), T-Parakortex, Medulla & zu-/abführende Lymphgefäße',
          uni: 'Nodus lymphoideus (BodyParts3D): Subkapsulärsinus, Keimzentren, HEVs & Hilusgefäße'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.58, 0.34, 1.0],
        groupRules: [
          { id: 'capsule', match: ['capsule'] },
          { id: 'follicles', match: ['follicles'] },
          { id: 'paracortex', match: ['paracortex'] },
          { id: 'lymph-medulla', match: ['medulla'] },
          { id: 'afferent-vessels', match: ['afferent-vessels'] },
          { id: 'efferent-vessel', match: ['efferent-vessel'] },
          { id: 'blood-vessels', match: ['blood-vessels'] }
        ]
      };

    case 'milz':
      return {
        source: 'medical-glb',
        filename: 'spleen.glb',
        title: 'Milz & Oberbauch-Topografie — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Milzscan: Milz mit Milzarterie, Milzvene und den direkten Nachbarorganen!',
          matura: 'Splen, A./V. splenica, Truncus coeliacus, Pankreas, Magen und linke Niere',
          uni: 'Splen (BodyParts3D): Gefäßstiel im Lig. splenorenale & topografische Nachbarschaft'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.55, 0.25, 1.0]
      };

    case 'thymus':
      return {
        source: 'medical-glb',
        filename: 'thymus.glb',
        title: 'Thymus (T-Zell-Reifung) — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Thymusscan: liegt schützend direkt vor Herz, Aortenbogen und Luftröhre!',
          matura: 'Rechter & linker Thymuslappen im oberen Mediastinum vor den großen Herzgefäßen',
          uni: 'Thymus (BodyParts3D): Primäres lymphatisches Organ (positive/negative T-Zell-Selektion)'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.46, 0.22, 1.0],
        groupRules: [
          { id: 'th-right', match: ['right-lobe'], label: 'Rechter Thymuslappen', latin: 'Lobus dexter thymi', color: '#2eb886' },
          { id: 'th-left', match: ['left-lobe'], label: 'Linker Thymuslappen', latin: 'Lobus sinister thymi', color: '#10b981' },
          { id: 'th-heart', match: ['heart'], label: 'Herz (Lagebezug)', latin: 'Cor', color: '#a8222d', opacity: 0.72 },
          { id: 'th-arteries', match: ['ascending-aorta', 'aortic-arch', 'brachiocephalic-trunk', 'left-common-carotid', 'left-subclavian', 'pulmonary-trunk'], label: 'Aortenbogen & Lungenarterie', latin: 'Arcus aortae & Truncus pulmonalis', color: '#ef4444' },
          { id: 'th-veins', match: ['superior-vena-cava', 'right-brachiocephalic-vein', 'left-brachiocephalic-vein'], label: 'Obere Hohlvene & Kopf-Arm-Venen', latin: 'V. cava superior & Vv. brachiocephalicae', color: '#2563eb' },
          { id: 'trachea', match: ['trachea'] }
        ]
      };

    case 'schilddruese':
      return {
        source: 'medical-glb',
        filename: 'thyroid.glb',
        title: 'Schilddrüse & Nebenschilddrüsen — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Schilddrüsenscan: beide Schmetterlingsflügel, Isthmus, 4 Nebenschilddrüsen & Luftröhre!',
          matura: 'Lobus dexter/sinister, Isthmus, 4 Glandulae parathyroideae, Kehlkopf, Trachea & Gefäße',
          uni: 'Glandula thyroidea & parathyroideae (BodyParts3D) mit A. carotis & Vasa thyroidea'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.52, 0.22, 1.0],
        groupRules: [
          { id: 'thy-r', match: ['right-lobe'], label: 'Rechter Schilddrüsenlappen', latin: 'Lobus dexter', color: '#c084fc' },
          { id: 'thy-l', match: ['left-lobe'], label: 'Linker Schilddrüsenlappen', latin: 'Lobus sinister', color: '#a855f7' },
          { id: 'thy-isthmus', match: ['isthmus'], label: 'Isthmus (Mittelbrücke)', latin: 'Isthmus glandulae thyroideae', color: '#d8b4fe' },
          { id: 'thy-para', match: /parathyroid/i, label: '4 Nebenschilddrüsen', latin: 'Glandulae parathyroideae (PTH)', color: '#facc15' },
          { id: 'thy-cart', match: ['hyoid-bone', 'thyroid-cartilage', 'cricoid-cartilage', 'trachea'], label: 'Kehlkopfknorpel & Luftröhre', latin: 'Larynx & Trachea', color: '#cbd5e1' },
          { id: 'thy-arteries', match: /arter/i, label: 'Schilddrüsen- & Halsarterien', latin: 'A. carotis & Aa. thyroideae', color: '#ef4444' },
          { id: 'thy-veins', match: /vein/i, label: 'Schilddrüsen- & Halsvenen', latin: 'Vv. thyroideae & jugulares', color: '#2563eb' }
        ]
      };

    case 'nebennieren':
      return {
        source: 'medical-glb',
        filename: 'adrenals.glb',
        title: 'Nebennieren & Nierengefäße — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: beide Nebennieren direkt oben auf den Nieren mit ihren Hormon-Blutgefäßen!',
          matura: 'Glandulae suprarenales, Nieren (Lagebezug), Aorta, Hohlvene & Nebennierengefäße',
          uni: 'Glandulae suprarenales (BodyParts3D): arterielle Versorgung & asymmetrischer Venenabfluss'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.42, 0.22, 1.0],
        groupRules: [
          { id: 'right-adrenal-gland', match: ['right-adrenal-gland'] },
          { id: 'left-adrenal-gland', match: ['left-adrenal-gland'] },
          { id: 'right-kidney', match: ['right-kidney'], opacity: 0.78 },
          { id: 'left-kidney', match: ['left-kidney'], opacity: 0.78 },
          { id: 'adr-arteries', match: ['aorta', 'middle-suprarenal-arteries', 'inferior-suprarenal-arteries', 'renal-arteries'], label: 'Aorta & Nebennierenarterien', latin: 'Aorta & Aa. suprarenales/renales', color: '#ef4444' },
          { id: 'adr-veins', match: ['inferior-vena-cava', 'right-suprarenal-vein', 'left-suprarenal-vein', 'renal-veins'], label: 'Untere Hohlvene & Nebennierenvenen', latin: 'V. cava inferior & Vv. suprarenales', color: '#2563eb' }
        ]
      };

    // Skin: centered Y-axis stratigraphy for the 4 planar skin layers + uniform radial fan-out for appendages!
    case 'haut':
      return {
        source: 'medical-glb',
        filename: 'skin.glb',
        title: 'Haut — 3D-Schichten-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Hautblock: Oberhaut, Lederhaut, Unterhaut, Haar, Talgdrüse, Schweißdrüse & Tastfühler!',
          matura: 'Epidermis, Papillar-/Geflechtschicht, Subkutis, Haarfollikel, M. arrector pili, Drüsen & Nerven',
          uni: 'Integumentum commune (BodyParts3D): 13 anatomische Hautschichten und Anhangsgebilde'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.78, 0.56, 1.0],
        explodeAxis: 'y-axis',
        groupRules: [
          { id: 'epidermis', match: ['epidermis'], axialRole: 'axial', axialOrder: 1.5 },
          { id: 'papillary-dermis', match: ['papillary-dermis'], axialRole: 'axial', axialOrder: 0.5 },
          { id: 'reticular-dermis', match: ['reticular-dermis'], axialRole: 'axial', axialOrder: -0.5 },
          { id: 'hypodermis', match: ['hypodermis'], axialRole: 'axial', axialOrder: -1.5 },
          { id: 'hair-shaft', match: ['hair-shaft'], axialRole: 'radial' },
          { id: 'hair-follicle', match: ['hair-follicle'], axialRole: 'radial' },
          { id: 'sebaceous-gland', match: ['sebaceous-gland'], axialRole: 'radial' },
          { id: 'arrector-pili', match: ['arrector-pili'], axialRole: 'radial' },
          { id: 'sweat-gland', match: ['sweat-gland'], axialRole: 'radial' },
          { id: 'arteries', match: ['arteries'], axialRole: 'radial' },
          { id: 'veins', match: ['veins'], axialRole: 'radial' },
          { id: 'nerve', match: ['nerve'], axialRole: 'radial' },
          { id: 'lamellar-corpuscle', match: ['lamellar-corpuscle'], axialRole: 'radial' }
        ]
      };

    case 'schaedel':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Schädel — 3D-Knochen-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Schädelscan: zerlege Stirn-, Scheitel-, Schläfen-, Hinterhaupts-, Ober- & Unterkiefer!',
          matura: 'Hirnschädel (Neurocranium) & Gesichtsschädel (Viscerocranium) mit allen Schädelknochen',
          uni: 'Cranium (BodyParts3D): 23 segmentierte Schädelknochen inkl. Os sphenoidale, ethmoidale & Mandibula'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.76, 0.22, 1.0],
        includeNodes: /frontal-bone|parietal-bone|occipital-bone|temporal-bone|sphenoid-bone|ethmoid-bone|nasal-bone|lacrimal-bone|zygomatic-bone|maxilla|palatine-bone|nasal-concha|vomer|mandible|hyoid-bone/i,
        groupRules: [
          { id: 'frontal-bone', match: ['frontal-bone'], label: 'Stirnbein', latin: 'Os frontale', color: '#f5efe0' },
          { id: 'parietal-bones', match: ['right-parietal-bone', 'left-parietal-bone'], label: 'Scheitelbeine (L & R)', latin: 'Ossa parietalia', color: '#ece3d0' },
          { id: 'occipital-bone', match: ['occipital-bone'], label: 'Hinterhauptsbein', latin: 'Os occipitale', color: '#dfd3b8' },
          { id: 'temporal-bones', match: ['right-temporal-bone', 'left-temporal-bone'], label: 'Schläfenbeine (L & R)', latin: 'Ossa temporalia', color: '#e2d7be' },
          { id: 'sphenoid-ethmoid', match: ['sphenoid-bone', 'ethmoid-bone'], label: 'Keilbein & Siebbein', latin: 'Os sphenoidale & Os ethmoidale', color: '#d8caa9' },
          { id: 'facial-mid', match: ['right-nasal-bone', 'left-nasal-bone', 'right-lacrimal-bone', 'left-lacrimal-bone', 'right-zygomatic-bone', 'left-zygomatic-bone', 'right-maxilla', 'left-maxilla', 'right-palatine-bone', 'left-palatine-bone', 'right-inferior-nasal-concha', 'left-inferior-nasal-concha', 'vomer'], label: 'Oberkiefer, Joch- & Nasenbeine', latin: 'Maxillae, Ossa zygomatica & nasalia', color: '#efe6d2' },
          { id: 'mandible', match: ['mandible'], label: 'Unterkiefer', latin: 'Mandibula', color: '#e8dec8' },
          { id: 'hyoid-bone', match: ['hyoid-bone'] }
        ]
      };

    case 'wirbelsaeule':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Wirbelsäule — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: Atlas & Axis, Hals-, Brust-, Lendenwirbel, alle 23 Bandscheiben & Kreuzbein!',
          matura: 'C1–C7, Th1–Th12, L1–L5, Bandscheiben (Disci intervertebrales) & Os sacrum',
          uni: 'Columna vertebralis (BodyParts3D): Doppel-S-Statik mit allen Wirbeln und Zwischenwirbelscheiben'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.85, 0.16, 1.0],
        includeNodes: /atlas-c1|axis-c2|vertebra|sacrum|intervertebral-disc/i,
        groupRules: [
          { id: 'sp-c1c2', match: ['atlas-c1', 'axis-c2'], label: 'Atlas (C1) & Axis (C2)', latin: 'Atlas & Axis (Kopfgelenke)', color: '#f5efe0' },
          { id: 'sp-cervical', match: /cervical-vertebra/i, label: 'Halswirbelsäule (C3–C7)', latin: 'Vertebrae cervicales', color: '#efe6d2' },
          { id: 'sp-thoracic', match: /thoracic-vertebra/i, label: 'Brustwirbelsäule (Th1–Th12)', latin: 'Vertebrae thoracicae', color: '#e8dec8' },
          { id: 'sp-discs', match: /intervertebral-disc/i, label: '23 Bandscheiben', latin: 'Disci intervertebrales', color: '#38bdf8' },
          { id: 'sp-lumbar', match: /lumbar-vertebra/i, label: 'Lendenwirbelsäule (L1–L5)', latin: 'Vertebrae lumbales', color: '#e2d7be' },
          { id: 'sp-sacrum', match: ['sacrum'], label: 'Kreuzbein', latin: 'Os sacrum', color: '#d8caa9' }
        ]
      };

    case 'brustkorb':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Brustkorb & Schultergürtel — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan: Brustbein, alle 12 Rippenpaare, elastischer Rippenknorpel, Schlüsselbeine & Schulterblätter!',
          matura: 'Sternum (3 Teile), Costae 1–12, Rippenknorpel, Claviculae & Scapulae',
          uni: 'Cavea thoracis & Cingulum pectorale (BodyParts3D): Sternum, Costae verae/spuriae/fluctuantes'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.58, 0.22, 1.0],
        includeNodes: /sternum|xiphoid|rib|costal-cartilage|clavicle|scapula/i,
        groupRules: [
          { id: 'thx-sternum', match: /sternum|xiphoid/i, label: 'Brustbein (Sternum)', latin: 'Manubrium, Corpus & Xiphoid', color: '#f2ead8' },
          { id: 'thx-cart', match: /costal-cartilage/i, label: 'Rippenknorpel', latin: 'Cartilagines costales', color: '#93c5fd' },
          { id: 'thx-ribs-r', match: /^right-.*-rib$/i, label: 'Rechte Rippen (1–12)', latin: 'Costae dextrae I–XII', color: '#e8dec8' },
          { id: 'thx-ribs-l', match: /^left-.*-rib$/i, label: 'Linke Rippen (1–12)', latin: 'Costae sinistrae I–XII', color: '#e2d7be' },
          { id: 'thx-clav', match: /clavicle/i, label: 'Schlüsselbeine (L & R)', latin: 'Claviculae', color: '#f5efe0' },
          { id: 'thx-scap', match: /scapula/i, label: 'Schulterblätter (L & R)', latin: 'Scapulae', color: '#dfd3b8' }
        ]
      };

    case 'becken':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Becken & Hüftgelenk — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Beckenscan: beide Hüftbeine, Kreuzbein und der Übergang zur Lendenwirbelsäule!',
          matura: 'Rechtes & linkes Hüftbein (Darm-, Sitz-, Schambein), Kreuzbein & L5-Übergang',
          uni: 'Cingulum pelvicum (BodyParts3D): Ossa coxae, Os sacrum, ISG & Symphysis pubica'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.55, 0.28, 1.0],
        includeNodes: ['right-hip-bone', 'left-hip-bone', 'sacrum', 'fifth-lumbar-vertebra-l5', 'intervertebral-disc-l5-s1'],
        groupRules: [
          { id: 'pel-hip-r', match: ['right-hip-bone'], label: 'Rechtes Hüftbein (Darm-/Sitz-/Schambein)', latin: 'Os coxae dextrum', color: '#efe6d2' },
          { id: 'pel-hip-l', match: ['left-hip-bone'], label: 'Linkes Hüftbein (Darm-/Sitz-/Schambein)', latin: 'Os coxae sinistrum', color: '#e8dec8' },
          { id: 'pel-sacrum', match: ['sacrum'], label: 'Kreuzbein', latin: 'Os sacrum', color: '#dfd3b8' },
          { id: 'pel-l5', match: ['fifth-lumbar-vertebra-l5', 'intervertebral-disc-l5-s1'], label: '5. Lendenwirbel & Bandscheibe', latin: 'Vertebra L5 & Discus L5/S1', color: '#93c5fd' }
        ]
      };

    case 'arme-haende':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Arm & Hand — 3D-Knochen-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Armscan: Schulterblatt, Schlüsselbein, Oberarm, Speiche, Elle & alle 27 Handknochen!',
          matura: 'Clavicula, Scapula, Humerus, Radius, Ulna, 8 Handwurzel-, 5 Mittelhand- & 14 Fingerknochen',
          uni: 'Skeleton membri superioris (BodyParts3D): vollständige Knochenkette der oberen Extremität'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.62, 0.18, 1.0],
        includeNodes: /^right-(clavicle|scapula|humerus|radius|ulna|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate|.*metacarpal|.*thumb|.*finger)/i,
        groupRules: [
          { id: 'arm-girdle', match: ['right-clavicle', 'right-scapula'], label: 'Schlüsselbein & Schulterblatt', latin: 'Clavicula & Scapula', color: '#e6dcc6' },
          { id: 'arm-humerus', match: ['right-humerus'], label: 'Oberarmknochen (Humerus)', latin: 'Humerus', color: '#f2ead8' },
          { id: 'arm-radius', match: ['right-radius'], label: 'Speiche (Radius)', latin: 'Radius', color: '#ece3d0' },
          { id: 'arm-ulna', match: ['right-ulna'], label: 'Elle (Ulna)', latin: 'Ulna', color: '#dfd3b8' },
          { id: 'arm-carpals', match: /scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate/i, label: '8 Handwurzelknochen', latin: 'Ossa carpi', color: '#93c5fd' },
          { id: 'arm-meta', match: /metacarpal/i, label: '5 Mittelhandknochen', latin: 'Ossa metacarpi I–V', color: '#efe6d2' },
          { id: 'arm-phal', match: /thumb|finger/i, label: '14 Fingerknochen', latin: 'Phalanges manus', color: '#f5efe0' }
        ]
      };

    case 'beine-fuesse':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Beine & Füße — 3D-Knochen-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Beinscan: beide Oberschenkel, Kniescheiben, Schien- & Wadenbeine sowie Fußskelett!',
          matura: 'Femur (L/R), Patella, Tibia, Fibula, Fußwurzel (Talus/Calcaneus), Mittelfuß & Zehen',
          uni: 'Skeleton membri inferioris (BodyParts3D): bilaterale Tragachse bis Ossa pedis'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.46, 0.14, 1.0],
        includeNodes: /femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|toe|sesamoid/i,
        groupRules: [
          { id: 'leg-femur-r', match: ['right-femur'], label: 'Rechter Oberschenkel (Femur)', latin: 'Femur dextrum', color: '#f2ead8' },
          { id: 'leg-femur-l', match: ['left-femur'], label: 'Linker Oberschenkel (Femur)', latin: 'Femur sinistrum', color: '#efe6d2' },
          { id: 'leg-patella', match: ['right-patella', 'left-patella'], label: 'Kniescheiben (L & R)', latin: 'Patellae', color: '#93c5fd' },
          { id: 'leg-tibia', match: ['right-tibia', 'left-tibia'], label: 'Schienbeine (L & R)', latin: 'Tibiae', color: '#e8dec8' },
          { id: 'leg-fibula', match: ['right-fibula', 'left-fibula'], label: 'Wadenbeine (L & R)', latin: 'Fibulae', color: '#dfd3b8' },
          { id: 'leg-tarsus', match: /talus|calcaneus|navicular|cuboid|cuneiform/i, label: 'Fußwurzel (Sprung-/Fersenbein)', latin: 'Ossa tarsi (Talus, Calcaneus u. a.)', color: '#e2d7be' },
          { id: 'leg-foot', match: /metatarsal|toe|sesamoid/i, label: 'Mittelfuß & Zehen', latin: 'Ossa metatarsi & Phalanges pedis', color: '#f5efe0' }
        ]
      };

    case 'gelenke':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Kniegelenk & Gelenkpartner — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Scan des größten Gelenks: Oberschenkel, Kniescheibe, Schien- und Wadenbein!',
          matura: 'Articulatio genus: Femurkondylen, Patella, Tibiaplateau und Fibulaköpfchen',
          uni: 'Articulatio genus (BodyParts3D): Dreh-Scharniergelenk mit patellofemoraler Gleitbahn'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.68, 0.22, 1.0],
        includeNodes: ['right-femur', 'right-patella', 'right-tibia', 'right-fibula'],
        groupRules: [
          { id: 'j-femur', match: ['right-femur'], label: 'Oberschenkelknochen (Kondylen)', latin: 'Femur (Condyli femoris)', color: '#f2ead8' },
          { id: 'j-patella', match: ['right-patella'], label: 'Kniescheibe (Sesambein)', latin: 'Patella', color: '#93c5fd' },
          { id: 'j-tibia', match: ['right-tibia'], label: 'Schienbein (Tibiaplateau)', latin: 'Tibia (Condyli tibiae)', color: '#e8dec8' },
          { id: 'j-fibula', match: ['right-fibula'], label: 'Wadenbein', latin: 'Fibula (Caput fibulae)', color: '#dfd3b8' }
        ]
      };

    case 'knochenmark':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Knochenmark-Hauptorte (Blutbildung) — 3D-Zerlegung',
        subtitle: {
          grundschule: 'In Brustbein, Becken, Rippen und den großen Röhrenknochen entstehen deine Blutzellen!',
          matura: 'Hauptorte des roten blutbildenden Knochenmarks (Hämatopoese) beim Erwachsenen',
          uni: 'Medulla ossium rubra (BodyParts3D): Sternum, Pelvis, Rippen, Wirbel & proximale Epiphysen'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.42, 0.16, 1.0],
        includeNodes: /sternum|xiphoid|hip-bone|sacrum|femur|humerus/i,
        groupRules: [
          { id: 'bm-sternum', match: /sternum|xiphoid/i, label: 'Brustbein (Sternum)', latin: 'Sternum (rotes Mark)', color: '#ef4444' },
          { id: 'bm-pelvis', match: /hip-bone|sacrum/i, label: 'Beckenkamm & Kreuzbein', latin: 'Crista iliaca & Os sacrum', color: '#dc2626' },
          { id: 'bm-humerus', match: /humerus/i, label: 'Oberarmknochen (L & R)', latin: 'Humeri (prox. Metaphyse)', color: '#efe6d2' },
          { id: 'bm-femur', match: /femur/i, label: 'Oberschenkelknochen (L & R)', latin: 'Femora (Epiphysen & Markhöhle)', color: '#e8dec8' }
        ]
      };

    case 'skelettmuskulatur':
      return {
        source: 'medical-glb',
        filename: 'muscles.glb',
        title: 'Skelett- & Gesichtsmuskulatur — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Muskelscan: zerlege Mimik-, Nacken-, Brust-, Bauch-, Rücken-, Arm- & Beinmuskeln!',
          matura: 'Alle großen Skelettmuskelgruppen inkl. vollständiger mimischer Gesichtsmuskulatur',
          uni: 'Systema musculare (BodyParts3D): 177 segmentierte Muskeln in 7 funktionellen Gruppen'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.42, 0.16, 1.0],
        groupRules: [
          { id: 'm-face', match: /frontalis|occipitalis|epicranial|temporoparietalis|orbicularis|corrugator|procerus|nasalis|depressor-septi|levator-labii|zygomaticus|levator-anguli|risorius|buccinator|depressor-anguli|depressor-labii|mentalis|masseter|temporalis|pterygoid/i, label: 'Gesichts- & Kaumuskulatur (24 Muskeln)', latin: 'Musculi faciei & masticatorii', color: '#dc4c54' },
          { id: 'm-neck', match: /platysma|sternocleidomastoid|scalene|omohyoid|sternohyoid|thyrohyoid|mylohyoid|digastric|splenius|longus-colli|suboccipital/i, label: 'Hals- & Nackenmuskeln', latin: 'Musculi colli', color: '#c9434b' },
          { id: 'm-chest-abs', match: /pectoral|serratus-anterior|intercostal|rectus-abdominis|external-oblique|internal-oblique|transversus-abdominis|diaphragm|subclavius/i, label: 'Brust- & Bauchmuskeln', latin: 'Mm. thoracis & abdominis', color: '#b83740' },
          { id: 'm-back', match: /trapezius|latissimus|rhomboid|levator-scapulae|erector|multifidus|quadratus-lumborum|serratus-posterior|iliocostalis|longissimus|spinalis/i, label: 'Rückenmuskulatur', latin: 'Musculi dorsi', color: '#a82d36' },
          { id: 'm-arms', match: /deltoid|supraspinatus|infraspinatus|teres|subscapularis|biceps-brachii|triceps|brachialis|coracobrachialis|brachioradialis|pronator|supinator|flexor-carpi|extensor-carpi|flexor-digitorum|extensor-digitorum|palmaris|thenar|hypothenar|lumbrical|pollicis|indicis|anconeus/i, label: 'Schulter-, Arm- & Handmuskeln', latin: 'Musculi membri superioris', color: '#cc3d46' },
          { id: 'm-pelvis-thigh', match: /gluteus|piriformis|obturator|gemellus|quadratus-femoris|tensor-fasciae|iliopsoas|psoas|iliacus|sartorius|rectus-femoris|vastus|gracilis|pectineus|adductor|biceps-femoris|semitendinosus|semimembranosus/i, label: 'Gesäß- & Oberschenkelmuskeln', latin: 'Mm. gluteales & femoris', color: '#b3323b' },
          { id: 'm-lower-leg', match: /tibialis|gastrocnemius|soleus|plantaris|popliteus|fibularis|peroneus|hallucis|digitorum.*(longus|brevis)|flexor-digitorum-brevis|abductor-hallucis|abductor-digiti/i, label: 'Unterschenkel- & Fußmuskeln', latin: 'Mm. cruris & pedis', color: '#c43b44' }
        ]
      };
  }

  // Fallback by plateId (includes Wave 6 dedicated plates: nose, pharynxLarynx, bladder, endocrine)
  switch (plateId) {
    case 'eye':
      return getMedicalAssemblySpec('eye', 'auge', 'organ');
    case 'ear':
      return getMedicalAssemblySpec('ear', 'ohr', 'organ');
    case 'nose':
      return getMedicalAssemblySpec(plateId, 'nase', 'organ');
    case 'pharynxLarynx':
      return getMedicalAssemblySpec(plateId, organId === 'kehlkopf' ? 'kehlkopf' : 'rachen', 'organ');
    case 'heart':
      return getMedicalAssemblySpec('heart', 'herz', 'organ');
    case 'lungs':
      return getMedicalAssemblySpec('lungs', 'lunge', 'organ');
    case 'digestion':
      return getMedicalAssemblySpec('digestion', 'leber', 'organ');
    case 'kidney':
      return getMedicalAssemblySpec('kidney', 'nieren', 'organ');
    case 'bladder':
      return getMedicalAssemblySpec(plateId, 'harnblase', 'organ');
    case 'brain':
      return getMedicalAssemblySpec('brain', 'grosshirn', 'organ');
    case 'musculoskeletal':
      return getMedicalAssemblySpec('musculoskeletal', 'brustkorb', 'organ');
    case 'skin':
      return getMedicalAssemblySpec('skin', 'haut', 'organ');
    case 'endocrine':
      return getMedicalAssemblySpec(plateId, organId ?? 'schilddruese', 'organ');
    case 'endocrineImmune':
      return getMedicalAssemblySpec('endocrineImmune', 'lymphknoten', 'organ');
    default:
      return getMedicalAssemblySpec('heart', 'herz', 'organ');
  }
}
