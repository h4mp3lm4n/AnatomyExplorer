import type { KnowledgeLevel, PlateId } from '../../types/anatomy';

export type ExplodedScope = 'organ' | 'system';

export interface PartTrajectoryHint {
  /** Explicit anatomical direction vector in GLB space (-X=anatomical right, +X=left, +Y=up, +Z=front) */
  dir: [number, number, number];
  /** Relative distance multiplier (default 1.0) */
  scale?: number;
}

export interface MedicalPartRule {
  id: string;
  match: string[] | RegExp;
  label?: string;
  latin?: string;
  color?: string;
  opacity?: number;
  clearcoat?: number;
  desc?: Record<KnowledgeLevel, string>;
  explodeDir?: [number, number, number];
  explodeScale?: number;
}

export interface WholeBodyPartKey {
  key: string;
  label: string;
  latin: string;
  color: string;
  roughness?: number;
  clearcoat?: number;
  explodeDir?: [number, number, number];
  explodeScale?: number;
}

export interface MedicalAssemblySpec {
  source: 'medical-glb' | 'wholebody-glb';
  filename?: string;
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  attribution: string;
  cameraDir: [number, number, number];
  explodeAxis?: 'radial' | 'z-axis' | 'x-axis' | 'y-axis';
  includeNodes?: string[] | RegExp;
  groupRules?: MedicalPartRule[];
  /** Explicit trajectories for ungrouped GLB meshes (keyed by GLB node name) */
  partTrajectories?: Record<string, PartTrajectoryHint>;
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
    { key: 'esophagus', label: 'Speiseröhre', latin: 'Oesophagus', color: '#c97666', clearcoat: 0.2, explodeDir: [0.0, 1.0, -0.15], explodeScale: 1.05 },
    { key: 'liver', label: 'Leber', latin: 'Hepar', color: '#7d2f20', clearcoat: 0.42, explodeDir: [-0.95, 0.55, 0.35], explodeScale: 1.05 },
    { key: 'gallbladder', label: 'Gallenblase', latin: 'Vesica biliaris', color: '#279e54', clearcoat: 0.48, explodeDir: [-0.82, 0.12, 0.85], explodeScale: 1.15 },
    { key: 'stomach', label: 'Magen', latin: 'Gaster', color: '#d47c62', clearcoat: 0.3, explodeDir: [0.78, 0.45, 0.48], explodeScale: 1.05 },
    { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860', clearcoat: 0.28, explodeDir: [1.0, 0.48, -0.58], explodeScale: 1.15 },
    { key: 'pancreas', label: 'Bauchspeicheldrüse', latin: 'Pancreas', color: '#deb268', roughness: 0.54, explodeDir: [0.22, 0.08, -0.95], explodeScale: 1.05 },
    { key: 'small_intestine', label: 'Dünndarm', latin: 'Intestinum tenue', color: '#e2a382', clearcoat: 0.22, explodeDir: [0.0, -0.45, 0.92], explodeScale: 1.0 },
    { key: 'colon', label: 'Dickdarm', latin: 'Intestinum crassum', color: '#c78862', clearcoat: 0.18, explodeDir: [0.0, -0.82, -0.45], explodeScale: 1.0 },
    { key: 'appendix', label: 'Wurmfortsatz', latin: 'Appendix vermiformis', color: '#b57450', explodeDir: [-0.88, -0.85, 0.38], explodeScale: 1.18 }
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
    { key: 'kidney_r', label: 'Rechte Niere', latin: 'Ren dexter', color: '#873328', clearcoat: 0.38, explodeDir: [-0.95, 0.42, -0.15], explodeScale: 1.05 },
    { key: 'kidney_l', label: 'Linke Niere', latin: 'Ren sinister', color: '#873328', clearcoat: 0.38, explodeDir: [0.95, 0.42, -0.15], explodeScale: 1.05 },
    { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26', explodeDir: [-0.75, 0.95, 0.18], explodeScale: 1.15 },
    { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26', explodeDir: [0.75, 0.95, 0.18], explodeScale: 1.15 },
    { key: 'ureter_r', label: 'Rechter Harnleiter', latin: 'Ureter dexter', color: '#e6cfa8', explodeDir: [-0.65, -0.25, 0.42], explodeScale: 0.85 },
    { key: 'ureter_l', label: 'Linker Harnleiter', latin: 'Ureter sinister', color: '#e6cfa8', explodeDir: [0.65, -0.25, 0.42], explodeScale: 0.85 },
    { key: 'bladder', label: 'Harnblase', latin: 'Vesica urinaria', color: '#d98f71', clearcoat: 0.26, explodeDir: [0.0, -0.95, 0.48], explodeScale: 1.1 }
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
    { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc', clearcoat: 0.3, explodeDir: [0, 1.0, 0.25], explodeScale: 1.05 },
    { key: 'thymus', label: 'Thymus', latin: 'Thymus', color: '#2eb886', explodeDir: [0, 0.38, 0.92], explodeScale: 1.0 },
    { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860', clearcoat: 0.28, explodeDir: [0.95, -0.18, -0.35], explodeScale: 1.05 },
    { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26', explodeDir: [-0.92, -0.58, 0.22], explodeScale: 1.05 },
    { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26', explodeDir: [0.68, -0.78, 0.25], explodeScale: 1.05 }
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
    { id: 'lymph-thymus', match: /thymus/i, label: 'Thymus (T-Zell-Schule)', latin: 'Thymus', color: '#2eb886', explodeDir: [0, 0.42, 0.95], explodeScale: 1.05 },
    { id: 'lymph-head-neck', match: /cervical|jugular|submandibular|submental|parotid|occipital|mastoid|retropharyngeal|supraclavicular/i, label: 'Kopf- & Halslymphknoten', latin: 'Nodi lymphoidei cervicales', color: '#34d399', explodeDir: [0, 1.0, 0.15], explodeScale: 1.1 },
    { id: 'lymph-axillary', match: /axillary|pectoral|subscapular|humeral|deltopectoral|cubital|apical/i, label: 'Achsel- & Armlymphknoten', latin: 'Nodi lymphoidei axillares', color: '#10b981', explodeDir: [-0.92, 0.45, 0.28], explodeScale: 1.05 },
    { id: 'lymph-thorax', match: /mediastinal|bronchopulmonary|tracheobronchial|thoracic|parasternal|intercostal|diaphragmatic|phrenic|pulmonary/i, label: 'Brust- & Mediastinallymphknoten', latin: 'Nodi thoracici & Ductus thoracicus', color: '#2dd4bf', explodeDir: [0.85, 0.28, -0.45], explodeScale: 1.0 },
    { id: 'lymph-abdomen', match: /aortic|caval|coeliac|celiac|mesenteric|colic|gastric|hepatic|pancreatic|splenic|cystic|lumbar|renal|epigastric|intestinal/i, label: 'Bauch- & Darmlymphknoten', latin: 'Nodi abdominales & mesenterici', color: '#059669', explodeDir: [0, -0.35, -0.92], explodeScale: 0.95 },
    { id: 'lymph-pelvis-leg', match: /iliac|inguinal|sacral|pelvic|obturator|popliteal|femoral|gluteal/i, label: 'Becken- & Leistenlymphknoten', latin: 'Nodi iliaci & inguinales', color: '#6ee7b7', explodeDir: [0, -1.0, 0.22], explodeScale: 1.1 }
  ]
};

const NERVOUS_SYSTEM_SPEC: MedicalAssemblySpec = {
  source: 'medical-glb',
  filename: 'z-nervous.glb',
  title: 'Nervensystem — 3D-Gesamtsystem',
  subtitle: {
    grundschule: 'Das komplette elektrische Leitungsnetz aus Hirnstamm, Rückenmark und allen Körpernerven!',
    matura: 'Zentrales & peripheres Nervensystem: Hirnnerven, Rückenmark, Arm-, Rumpf- & Beinnerven',
    uni: 'Systema nervosum (Z-Anatomy): ZNS-Kerne, Plexus brachialis/lumbosacralis & periphere Nerven'
  },
  attribution: ATTR_ZANAT,
  cameraDir: [0.35, 0.14, 1.0],
  groupRules: [
    { id: 'ns-brainstem', match: /ventricle|medulla|pons|midbrain|olive|pyramid|nucleus|cerebell|peduncle|thalam|collicul|trigeminal|facial|vagus|glossopharyng|hypogloss|oculomotor|optic|olfactory|trochlear|abducen|vestibulocochlear|accessory|cranial/i, label: 'Hirnstamm & Hirnnerven', latin: 'Truncus encephali & Nn. craniales', color: '#fde047', explodeDir: [0, 1.0, 0.18], explodeScale: 1.1 },
    { id: 'ns-spine', match: /spinal cord|cauda|filum|cervical|thoracic|lumbar|sacral|coccygeal|dorsal root|ventral root|ganglion|sympathetic|phrenic/i, label: 'Rückenmark & Spinalwurzeln', latin: 'Medulla spinalis & Radices', color: '#facc15', explodeDir: [0, 0.12, -0.95], explodeScale: 0.85 },
    { id: 'ns-arm', match: /brachial|median|ulnar|radial|musculocutaneous|axillary|suprascapular|thoracodorsal|digital.*hand|palmar|antebrachial/i, label: 'Armplexus & Armnerven', latin: 'Plexus brachialis (N. medianus/ulnaris/radialis)', color: '#fbbf24', explodeDir: [0.95, 0.35, 0.22], explodeScale: 1.05 },
    { id: 'ns-trunk', match: /intercostal|subcostal|iliohypogastric|ilioinguinal|genitofemoral|splanchnic|celiac|mesenteric|hypogastric|pudendal/i, label: 'Rumpf- & Zwischenrippennerven', latin: 'Nn. intercostales & Plexus autonomici', color: '#eab308', explodeDir: [-0.88, 0.05, 0.55], explodeScale: 1.0 },
    { id: 'ns-leg', match: /sciatic|tibial|fibular|peroneal|femoral|obturator|saphenous|sural|plantar|gluteal|cutane.*thigh|cutane.*leg/i, label: 'Beinplexus & Ischiasnerv', latin: 'Plexus lumbosacralis (N. ischiadicus/femoralis)', color: '#f59e0b', explodeDir: [0, -1.0, 0.2], explodeScale: 1.1 }
  ]
};

const VESSELS_FULL_RULES: MedicalPartRule[] = [
  { id: 'v-head', match: ['carotid-arteries', 'vertebral-arteries', 'jugular-veins'], label: 'Kopf- & Halsgefäße', latin: 'Aa. carotides, vertebrales & Vv. jugulares', color: '#dc2626', clearcoat: 0.45, explodeDir: [0, 1.0, 0.18], explodeScale: 1.1 },
  { id: 'v-central', match: ['ascending-aorta', 'aortic-arch', 'thoracic-aorta', 'brachiocephalic-trunk', 'pulmonary-trunk', 'pulmonary-arteries', 'pulmonary-veins', 'superior-vena-cava', 'brachiocephalic-veins', 'azygos-system', 'internal-thoracic-arteries'], label: 'Herz- & Brustgefäße', latin: 'Aorta thoracica, V. cava sup. & Vasa pulmonalia', color: '#ef4444', clearcoat: 0.45, explodeDir: [0, 0.38, 0.92], explodeScale: 0.95 },
  { id: 'v-arms', match: ['subclavian-arteries', 'axillary-arteries', 'brachial-arteries', 'radial-arteries', 'ulnar-arteries', 'palmar-arches', 'subclavian-veins', 'axillary-veins', 'cephalic-veins', 'basilic-veins'], label: 'Arm- & Handgefäße', latin: 'Aa. & Vv. membri superioris', color: '#e11d48', clearcoat: 0.42, explodeDir: [0.95, 0.32, 0.15], explodeScale: 1.05 },
  { id: 'v-abdomen', match: ['abdominal-aorta', 'celiac-trunk', 'hepatic-artery', 'splenic-artery', 'superior-mesenteric-artery', 'inferior-mesenteric-artery', 'renal-arteries', 'inferior-vena-cava', 'renal-veins', 'portal-vein', 'splenic-mesenteric-veins'], label: 'Bauch- & Organgefäße', latin: 'Aorta abdominalis, V. cava inf. & V. portae', color: '#b91c1c', clearcoat: 0.42, explodeDir: [-0.85, -0.08, -0.58], explodeScale: 0.95 },
  { id: 'v-pelvis', match: ['common-iliac-arteries', 'internal-iliac-arteries', 'external-iliac-arteries', 'common-iliac-veins', 'internal-iliac-veins', 'external-iliac-veins'], label: 'Beckengefäße', latin: 'Aa. & Vv. iliacae', color: '#3b82f6', clearcoat: 0.4, explodeDir: [0, -0.45, 0.85], explodeScale: 0.95 },
  { id: 'v-legs', match: ['femoral-arteries', 'deep-femoral-arteries', 'popliteal-arteries', 'anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'foot-arteries', 'femoral-veins', 'popliteal-veins', 'great-saphenous-veins', 'small-saphenous-veins'], label: 'Bein- & Fußgefäße', latin: 'Aa. & Vv. membri inferioris', color: '#2563eb', clearcoat: 0.4, explodeDir: [0, -1.0, 0.12], explodeScale: 1.1 }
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
    { id: 'sk-skull', match: /frontal-bone|parietal-bone|occipital-bone|temporal-bone|sphenoid-bone|ethmoid-bone|nasal-bone|lacrimal-bone|zygomatic-bone|maxilla|palatine-bone|nasal-concha|vomer|mandible|hyoid-bone/i, label: 'Schädel (Cranium)', latin: 'Cranium & Mandibula', color: '#f2ead8', explodeDir: [0, 1.0, 0.18], explodeScale: 1.1 },
    { id: 'sk-spine', match: /atlas-c1|axis-c2|vertebra|sacrum|intervertebral-disc/i, label: 'Wirbelsäule & Bandscheiben', latin: 'Columna vertebralis', color: '#e6dcc6', explodeDir: [0, 0.15, -0.95], explodeScale: 0.95 },
    { id: 'sk-thorax', match: /sternum|xiphoid|rib|costal-cartilage|clavicle|scapula/i, label: 'Brustkorb & Schultergürtel', latin: 'Cavea thoracis & Cingulum pectorale', color: '#ece3d0', explodeDir: [0, 0.32, 0.92], explodeScale: 1.0 },
    { id: 'sk-pelvis', match: /hip-bone/i, label: 'Becken (Hüftbeine)', latin: 'Ossa coxae (Pelvis)', color: '#dfd3b8', explodeDir: [0, -0.32, 0.85], explodeScale: 0.9 },
    { id: 'sk-arms', match: /humerus|radius|ulna|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|thumb|finger/i, label: 'Arme & Hände', latin: 'Skeleton membri superioris', color: '#efe6d2', explodeDir: [0.95, 0.18, 0.22], explodeScale: 1.05 },
    { id: 'sk-legs', match: /femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|toe|sesamoid/i, label: 'Beine & Füße', latin: 'Skeleton membri inferioris', color: '#e8dec8', explodeDir: [0, -1.0, 0.12], explodeScale: 1.1 }
  ]
};

/** Indicates whether `organ` vs `system` scope produces two distinct 3D views */
export function hasDistinctSystemScope(plateId: PlateId, organId?: string): boolean {
  if (
    organId === 'auge' ||
    organId === 'ohr' ||
    organId === 'haut' ||
    organId === 'lunge' ||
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
 * Resolves the REAL medical 3D scan GLB, grouping rules, and anatomically intuitive
 * explosion trajectories for every organ and scope.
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
            { key: 'brain', label: 'Großhirn', latin: 'Cerebrum', color: '#dba095', clearcoat: 0.14, explodeDir: [0, 0.92, 0.28], explodeScale: 1.0 },
            { key: 'cerebellum', label: 'Kleinhirn', latin: 'Cerebellum', color: '#c47e74', explodeDir: [0, 0.08, -0.98], explodeScale: 1.05 },
            { key: 'brainstem', label: 'Hirnstamm', latin: 'Truncus encephali', color: '#d4a398', explodeDir: [0, -0.25, -0.35], explodeScale: 0.65 },
            { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc', clearcoat: 0.3, explodeDir: [0, 0.28, 0.95], explodeScale: 1.05 },
            { key: 'cranial_nerves', label: 'Hirnnerven', latin: 'Nn. craniales', color: '#facc15', roughness: 0.32, explodeDir: [0.85, 0.22, 0.55], explodeScale: 1.0 },
            { key: 'spinal_cord', label: 'Rückenmark', latin: 'Medulla spinalis', color: '#fde047', roughness: 0.34, explodeDir: [0, -1.0, -0.15], explodeScale: 1.1 }
          ]
        };
      case 'digestion':
        return DIGESTION_SYSTEM_SPEC;
      case 'kidney':
        return URINARY_SYSTEM_SPEC;
      case 'musculoskeletal':
        return SKELETON_SYSTEM_SPEC;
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
    // --- BRAIN (19 real BodyParts3D parts — crisp symmetric lobe + vertical brainstem staging!) ---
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
          { id: 'left-frontal', match: ['left-frontal'], explodeDir: [0.78, 0.52, 0.92], explodeScale: 1.08 },
          { id: 'right-frontal', match: ['right-frontal'], explodeDir: [-0.78, 0.52, 0.92], explodeScale: 1.08 },
          { id: 'left-parietal', match: ['left-parietal'], explodeDir: [0.72, 0.95, -0.32], explodeScale: 1.08 },
          { id: 'right-parietal', match: ['right-parietal'], explodeDir: [-0.72, 0.95, -0.32], explodeScale: 1.08 },
          { id: 'left-temporal', match: ['left-temporal'], explodeDir: [1.0, -0.22, 0.08], explodeScale: 1.15 },
          { id: 'right-temporal', match: ['right-temporal'], explodeDir: [-1.0, -0.22, 0.08], explodeScale: 1.15 },
          { id: 'left-occipital', match: ['left-occipital'], explodeDir: [0.58, 0.14, -1.0], explodeScale: 1.12 },
          { id: 'right-occipital', match: ['right-occipital'], explodeDir: [-0.58, 0.14, -1.0], explodeScale: 1.12 },
          { id: 'left-hippocampus', match: ['left-hippocampus'], explodeDir: [0.62, -0.06, 0.42], explodeScale: 0.62 },
          { id: 'right-hippocampus', match: ['right-hippocampus'], explodeDir: [-0.62, -0.06, 0.42], explodeScale: 0.62 },
          {
            id: 'ventricles-group',
            match: ['left-lateral-ventricle', 'right-lateral-ventricle', 'third-ventricle', 'cerebral-aqueduct', 'fourth-ventricle'],
            explodeDir: [0, 0.42, 0.12],
            explodeScale: 0.38
          },
          { id: 'cerebellum', match: ['cerebellum'], explodeDir: [0, -0.56, -0.96], explodeScale: 1.16 },
          { id: 'midbrain', match: ['midbrain'], explodeDir: [0, -0.82, 0.18], explodeScale: 0.54 },
          { id: 'pons', match: ['pons'], explodeDir: [0, -0.92, 0.28], explodeScale: 0.92 },
          { id: 'medulla', match: ['medulla'], explodeDir: [0, -1.0, 0.08], explodeScale: 1.32 }
        ]
      };

    // --- SPINAL CORD & PERIPHERAL NERVES ---
    case 'rueckenmark':
    case 'periphere-nerven':
      return {
        source: 'medical-glb',
        filename: 'spinal-cord.glb',
        title: organId === 'rueckenmark' ? 'Rückenmark & Nervenwurzeln — 3D-Zerlegung' : 'Spinalnerven & Plexus — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Entdecke das Rückenmark und alle Nervenstränge für Hals, Arme, Brust und Beine!',
          matura: 'Medulla oblongata, Rückenmark, Hals-/Brust-/Lendennerven, Armplexus & Cauda equina',
          uni: 'Medulla spinalis & Radices spinales (BodyParts3D): C1–S5, Plexus brachialis & Cauda equina'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.55, 0.16, 1.0],
        groupRules: [
          { id: 'medulla-oblongata', match: ['medulla-oblongata'], label: 'Verlängertes Mark', latin: 'Medulla oblongata', color: '#e6cfa8', explodeDir: [0, 1.0, 0.12], explodeScale: 1.05 },
          { id: 'spinal-cord', match: ['spinal-cord'], label: 'Rückenmark', latin: 'Medulla spinalis', color: '#facc15', explodeDir: [0, 0.05, -0.92], explodeScale: 0.72 },
          { id: 'cervical-nerves', match: /^nerve-c[1-8]$/i, label: 'Halsnerven (C1–C8)', latin: 'Nervi cervicales', color: '#fde047', explodeDir: [-0.88, 0.65, 0.35], explodeScale: 1.0 },
          { id: 'brachial-plexus', match: /brachial-plexus/i, label: 'Armnervengeflecht', latin: 'Plexus brachialis', color: '#fbbf24', explodeDir: [0.95, 0.45, 0.32], explodeScale: 1.1 },
          { id: 'thoracic-nerves', match: /^nerve-t\d+$/i, label: 'Brustnerven (Th1–Th12)', latin: 'Nervi thoracici', color: '#eab308', explodeDir: [0, 0.05, 0.95], explodeScale: 0.95 },
          { id: 'lumbar-sacral', match: /^nerve-[ls]\d+|lumbar|sacral|sciatic/i, label: 'Lenden- & Sakralnerven', latin: 'Nervi lumbales & sacrales', color: '#f59e0b', explodeDir: [-0.72, -0.68, 0.35], explodeScale: 1.05 },
          { id: 'cauda-equina', match: /cauda-equina/i, label: 'Pferdeschweif (Cauda equina)', latin: 'Cauda equina', color: '#fef08a', explodeDir: [0.22, -1.0, 0.25], explodeScale: 1.15 }
        ]
      };

    // --- HEART (11 real BodyParts3D parts — crisp chamber, vessel & coronary separation!) ---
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
        cameraDir: [0.65, 0.24, 1.0],
        partTrajectories: {
          'aortic-arch': { dir: [0.08, 1.0, -0.30], scale: 1.22 },
          'ascending-aorta': { dir: [-0.18, 0.88, 0.25], scale: 0.78 },
          'pulmonary-trunk': { dir: [0.46, 0.78, 0.65], scale: 1.08 },
          'superior-vena-cava': { dir: [-0.82, 0.78, -0.18], scale: 1.12 },
          'right-atrium': { dir: [-1.0, 0.14, 0.24], scale: 1.12 },
          'left-atrium': { dir: [0.58, 0.26, -0.88], scale: 1.10 },
          'right-ventricle': { dir: [-0.46, -0.52, 0.88], scale: 1.04 },
          'left-ventricle': { dir: [0.82, -0.66, -0.14], scale: 1.12 },
          'ventricular-wall': { dir: [0.10, -0.96, 0.44], scale: 0.94 },
          'left-coronary': { dir: [0.92, -0.18, 0.78], scale: 1.18 },
          'right-coronary': { dir: [-0.74, -0.32, 0.88], scale: 1.18 }
        }
      };

    // --- VESSELS (Arteries, Veins, Capillaries/Peripheral) ---
    case 'arterien':
      return {
        source: 'medical-glb',
        filename: 'vessels.glb',
        title: 'Arteriensystem — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Alle roten Schlagadern, die frisches sauerstoffreiches Blut vom Herzen in den Körper tragen!',
          matura: 'Aorta, Kopf-, Arm-, Organ-, Becken- und Beinarterien (bilateral)',
          uni: 'Systema arteriosum (BodyParts3D): Hochdruck-Windkessel- und Widerstandsgefäße'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.35, 0.14, 1.0],
        includeNodes: /aorta|arter|trunk|palmar-arches/i,
        groupRules: [
          { id: 'art-head', match: ['carotid-arteries', 'vertebral-arteries'], label: 'Kopf- & Halsarterien', latin: 'Aa. carotides & vertebrales', color: '#dc2626', clearcoat: 0.45, explodeDir: [0, 1.0, 0.18], explodeScale: 1.1 },
          { id: 'art-aorta', match: ['ascending-aorta', 'aortic-arch', 'thoracic-aorta', 'abdominal-aorta', 'brachiocephalic-trunk'], label: 'Aorta (Hauptschlagader)', latin: 'Aorta ascendens, Arcus, thoracica & abdominalis', color: '#ef4444', clearcoat: 0.48, explodeDir: [0, 0.18, 0.92], explodeScale: 0.85 },
          { id: 'art-arms', match: ['subclavian-arteries', 'axillary-arteries', 'brachial-arteries', 'radial-arteries', 'ulnar-arteries', 'palmar-arches', 'internal-thoracic-arteries'], label: 'Arm- & Handarterien (L & R)', latin: 'Aa. subclaviae bis Arcus palmares', color: '#f43f5e', clearcoat: 0.44, explodeDir: [0.95, 0.35, 0.18], explodeScale: 1.05 },
          { id: 'art-organs', match: ['celiac-trunk', 'hepatic-artery', 'splenic-artery', 'superior-mesenteric-artery', 'inferior-mesenteric-artery', 'renal-arteries', 'pulmonary-trunk', 'pulmonary-arteries'], label: 'Organ- & Lungenarterien', latin: 'Truncus coeliacus, Aa. renales & pulmonales', color: '#e11d48', clearcoat: 0.42, explodeDir: [-0.85, -0.06, -0.58], explodeScale: 0.95 },
          { id: 'art-legs', match: ['common-iliac-arteries', 'internal-iliac-arteries', 'external-iliac-arteries', 'femoral-arteries', 'deep-femoral-arteries', 'popliteal-arteries', 'anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'foot-arteries'], label: 'Becken-, Bein- & Fußarterien (L & R)', latin: 'Aa. iliacae, femorales, tibiales & pedis', color: '#b91c1c', clearcoat: 0.44, explodeDir: [0, -1.0, 0.15], explodeScale: 1.1 }
        ]
      };

    case 'venen':
      return {
        source: 'medical-glb',
        filename: 'vessels.glb',
        title: 'Venensystem — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Alle blauen Venen, die das Blut aus Kopf, Armen, Bauch und Beinen zurück zum Herzen sammeln!',
          matura: 'Obere & untere Hohlvene, Pfortader, Drossel-, Arm-, Becken- und Beinvenen (bilateral)',
          uni: 'Systema venosum (BodyParts3D): Kapazitätsgefäße & venöser Rückstrom'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.35, 0.14, 1.0],
        includeNodes: /vein|vena-cava|azygos/i,
        groupRules: [
          { id: 'vn-head', match: ['jugular-veins'], label: 'Hals- & Drosselvenen', latin: 'Vv. jugulares', color: '#2563eb', clearcoat: 0.4, explodeDir: [0, 1.0, 0.18], explodeScale: 1.1 },
          { id: 'vn-cava', match: ['superior-vena-cava', 'inferior-vena-cava', 'brachiocephalic-veins', 'azygos-system', 'pulmonary-veins'], label: 'Hohlvenen & Brustvenen', latin: 'Vv. cavae superior & inferior, V. azygos', color: '#1d4ed8', clearcoat: 0.42, explodeDir: [0, 0.22, 0.92], explodeScale: 0.85 },
          { id: 'vn-arms', match: ['subclavian-veins', 'axillary-veins', 'cephalic-veins', 'basilic-veins'], label: 'Armvenen (L & R)', latin: 'Vv. subclaviae, cephalicae & basilicae', color: '#3b82f6', clearcoat: 0.4, explodeDir: [0.95, 0.35, 0.18], explodeScale: 1.05 },
          { id: 'vn-portal', match: ['portal-vein', 'splenic-mesenteric-veins', 'renal-veins'], label: 'Pfortader- & Nierenvenen', latin: 'V. portae hepatis & Vv. renales', color: '#6366f1', clearcoat: 0.38, explodeDir: [-0.85, -0.1, -0.58], explodeScale: 0.95 },
          { id: 'vn-legs', match: ['common-iliac-veins', 'internal-iliac-veins', 'external-iliac-veins', 'femoral-veins', 'popliteal-veins', 'great-saphenous-veins', 'small-saphenous-veins'], label: 'Becken- & Beinvenen (L & R)', latin: 'Vv. iliacae, femorales & saphenae', color: '#1e40af', clearcoat: 0.4, explodeDir: [0, -1.0, 0.15], explodeScale: 1.1 }
        ]
      };

    case 'kapillaren':
      return {
        source: 'medical-glb',
        filename: 'vessels.glb',
        title: 'Periphere Gefäßäste & Endstrombahn — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Die feinsten Verzweigungen in Händen, Füßen, Lunge und Bauchorganen versorgen jede Zelle!',
          matura: 'Distale Endarterien, Gefäßarkaden und Übergangsgebiete in die kapillare Mikrozirkulation',
          uni: 'Periphere Endstrombahn (BodyParts3D): Hand-/Fußarkaden, viszerale & pulmonale Verzweigungen'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.38, 0.16, 1.0],
        includeNodes: ['palmar-arches', 'radial-arteries', 'ulnar-arteries', 'foot-arteries', 'anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'pulmonary-arteries', 'pulmonary-veins', 'hepatic-artery', 'splenic-artery', 'renal-arteries', 'renal-veins', 'portal-vein', 'splenic-mesenteric-veins', 'superior-mesenteric-artery', 'inferior-mesenteric-artery'],
        groupRules: [
          { id: 'cap-pulm', match: ['pulmonary-arteries', 'pulmonary-veins'], label: 'Lungen-Austauschgefäße', latin: 'Vasa pulmonalia (Alveolarbett)', color: '#60a5fa', clearcoat: 0.4, explodeDir: [0, 1.0, 0.25], explodeScale: 1.05 },
          { id: 'cap-hands', match: ['radial-arteries', 'ulnar-arteries', 'palmar-arches'], label: 'Unterarm- & Handarkaden', latin: 'Arcus palmares & Aa. digitales', color: '#ef4444', clearcoat: 0.44, explodeDir: [0.95, 0.28, 0.3], explodeScale: 1.05 },
          { id: 'cap-viscera', match: ['hepatic-artery', 'splenic-artery', 'superior-mesenteric-artery', 'inferior-mesenteric-artery', 'portal-vein', 'splenic-mesenteric-veins'], label: 'Darm- & Leber-Kapillarbett', latin: 'Rete capillare mesentericum & hepaticum', color: '#a855f7', clearcoat: 0.4, explodeDir: [-0.88, 0.08, 0.45], explodeScale: 0.95 },
          { id: 'cap-renal', match: ['renal-arteries', 'renal-veins'], label: 'Nieren-Filtrationsgefäße', latin: 'Vasa renalia (Glomeruli)', color: '#dc2626', clearcoat: 0.42, explodeDir: [0, -0.15, -0.95], explodeScale: 0.95 },
          { id: 'cap-feet', match: ['anterior-tibial-arteries', 'posterior-tibial-arteries', 'fibular-arteries', 'foot-arteries'], label: 'Unterschenkel- & Fußgefäße', latin: 'Aa. tibiales, fibulares & pedis', color: '#f43f5e', clearcoat: 0.42, explodeDir: [0, -1.0, 0.18], explodeScale: 1.1 }
        ]
      };

    // --- EAR (16 real Z-Anatomy scan parts — lateral -X to medial +X staging!) ---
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
        cameraDir: [0.32, 0.36, 1.0],
        explodeAxis: 'x-axis',
        partTrajectories: {
          helix: { dir: [-1.0, 0.44, -0.18], scale: 1.32 },
          'scapha-and-fossa': { dir: [-1.0, 0.24, 0.22], scale: 1.10 },
          antihelix: { dir: [-0.96, 0.02, -0.06], scale: 0.92 },
          concha: { dir: [-0.88, -0.10, 0.32], scale: 0.74 },
          tragus: { dir: [-0.82, -0.22, 0.68], scale: 0.92 },
          lobule: { dir: [-0.95, -0.82, 0.12], scale: 1.22 },
          'back-of-auricle': { dir: [-1.0, -0.12, -0.62], scale: 1.26 },
          'tympanic-membrane': { dir: [-0.46, -0.20, 0.38], scale: 0.56 },
          malleus: { dir: [-0.14, 0.68, 0.38], scale: 0.66 },
          incus: { dir: [0.14, 0.82, -0.28], scale: 0.78 },
          stapes: { dir: [0.38, 0.42, 0.26], scale: 0.70 },
          'chorda-tympani': { dir: [0.04, -0.58, 0.58], scale: 0.84 },
          'auditory-tube': { dir: [0.78, -0.86, 0.48], scale: 1.24 },
          vestibule: { dir: [0.78, 0.64, -0.44], scale: 1.04 },
          cochlea: { dir: [0.88, -0.20, 0.54], scale: 1.08 },
          'vestibulocochlear-nerve': { dir: [1.0, 0.16, -0.26], scale: 1.44 }
        }
      };

    // --- EYE (21 real BodyParts3D parts — linear Z-axis optics + radial 6-muscle fan-out!) ---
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
          { id: 'cornea', match: ['cornea'], explodeDir: [0, 0, 1], explodeScale: 1.48 },
          { id: 'anterior-chamber', match: ['anterior-chamber'], explodeDir: [0, 0, 1], explodeScale: 1.16 },
          { id: 'iris', match: ['iris'], explodeDir: [0, 0, 1], explodeScale: 0.84 },
          { id: 'suspensory-ligament', match: ['suspensory-ligament'], explodeDir: [0, 0, 1], explodeScale: 0.54 },
          { id: 'lens', match: ['lens'], explodeDir: [0, 0, 1], explodeScale: 0.24 },
          { id: 'vitreous-body', match: ['vitreous-body'], explodeDir: [0, 0, -1], explodeScale: 0.20 },
          { id: 'retina', match: ['retina'], explodeDir: [0, 0, -1], explodeScale: 0.54 },
          { id: 'choroid', match: ['choroid'], explodeDir: [0, 0, -1], explodeScale: 0.88 },
          { id: 'sclera', match: ['sclera'], explodeDir: [0, 0, -1], explodeScale: 1.22 },
          { id: 'optic-nerve', match: ['optic-nerve'], explodeDir: [0.16, 0.14, -1], explodeScale: 1.56 },
          { id: 'superior-muscles', match: ['superior-rectus', 'superior-oblique', 'trochlea'], explodeDir: [0, 1, 0.12], explodeScale: 1.10 },
          { id: 'inferior-muscles', match: ['inferior-rectus', 'inferior-oblique'], explodeDir: [0, -1, 0.12], explodeScale: 1.10 },
          { id: 'medial-rectus', match: ['medial-rectus'], explodeDir: [1, 0, 0.08], explodeScale: 1.10 },
          { id: 'lateral-rectus', match: ['lateral-rectus'], explodeDir: [-1, 0, 0.08], explodeScale: 1.10 },
          { id: 'lacrimal-adnexa', match: ['levator-palpebrae', 'lacrimal-gland', 'upper-tarsal-plate', 'lower-tarsal-plate'], explodeDir: [-0.82, 0.78, 0.52], explodeScale: 1.24 }
        ]
      };

    // --- LUNGS (5 real lobes fan right/left + up/mid/down around centered trachea & bronchi!) ---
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
          { id: 'lung-trachea', match: ['FMA7394'], explodeDir: [0, 0.95, -0.15], explodeScale: 0.68 },
          { id: 'lung-r-upper', match: ['FMA7338', 'FMA7339', 'FMA7359'], explodeDir: [-0.92, 0.62, -0.10], explodeScale: 1.14 },
          { id: 'lung-r-middle', match: ['FMA7360', 'FMA7361'], explodeDir: [-1.0, -0.05, 0.45], explodeScale: 1.14 },
          { id: 'lung-r-lower', match: ['FMA7362', 'FMA7363', 'FMA7364', 'FMA7366'], explodeDir: [-0.88, -0.66, -0.26], explodeScale: 1.16 },
          { id: 'lung-l-upper', match: ['FMA7372', 'FMA7373', 'FMA7374', 'FMA7375'], explodeDir: [0.94, 0.50, 0.14], explodeScale: 1.14 },
          { id: 'lung-l-lower', match: ['FMA7376', 'FMA7378', 'FMA7379', 'FMA7380'], explodeDir: [0.90, -0.64, -0.24], explodeScale: 1.16 },
          { id: 'lung-bronchi-r', match: ['FMA26661'], explodeDir: [-0.42, -0.20, 0.72], explodeScale: 0.54 },
          { id: 'lung-bronchi-l', match: ['FMA26662'], explodeDir: [0.42, -0.20, 0.72], explodeScale: 0.54 }
        ]
      };

    // --- LARYNX (20 real BodyParts3D parts) ---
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
          { id: 'hyoid-bone', match: ['hyoid-bone'], explodeDir: [0, 1.0, 0.22], explodeScale: 1.15 },
          { id: 'epiglottis', match: ['epiglottis', 'epiglottic-ligaments'], explodeDir: [0, 0.78, -0.68], explodeScale: 1.05 },
          { id: 'thyroid-cartilage', match: ['thyroid-cartilage', 'thyrohyoid-membrane'], explodeDir: [0, 0.22, 0.98], explodeScale: 1.05 },
          { id: 'cricoid-cartilage', match: ['cricoid-cartilage', 'cricothyroid-ligament', 'conus-elasticus'], explodeDir: [-0.88, -0.15, 0.35], explodeScale: 0.95 },
          { id: 'larynx-arytenoids', match: ['arytenoid-cartilages', 'corniculate-cuneiform-cartilages', 'vocal-ligaments'], label: 'Stellknorpel & Stimmbänder', latin: 'Cartilagines arytenoideae & Ligamenta vocalia', color: '#fde047', explodeDir: [0.85, 0.22, -0.45], explodeScale: 1.0 },
          { id: 'larynx-muscles', match: ['cricothyroid-muscle', 'posterior-crico-arytenoid', 'lateral-crico-arytenoid', 'arytenoid-muscles', 'thyro-arytenoid', 'vocalis', 'aryepiglottic-muscle'], label: 'Kehlkopfmuskulatur', latin: 'Musculi laryngis (inkl. M. vocalis)', color: '#dc2626', explodeDir: [0.92, -0.18, 0.35], explodeScale: 1.0 },
          { id: 'trachea', match: ['trachea'], explodeDir: [0, -1.0, -0.15], explodeScale: 1.1 },
          { id: 'thyroid-gland', match: ['thyroid-gland'], explodeDir: [0, -0.48, 0.92], explodeScale: 1.15 }
        ]
      };

    // --- PHARYNX (20 real BodyParts3D parts — ZERO chest artifacts!) ---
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
          { id: 'ph-constrictors', match: ['superior-constrictor', 'middle-constrictor', 'inferior-constrictor', 'pharyngeal-raphe'], label: '3 Rachenschnürer & Raphe', latin: 'Mm. constrictores pharyngis sup./med./inf.', color: '#d16b73', explodeDir: [0, 0.05, -1.0], explodeScale: 1.1 },
          { id: 'ph-elevators', match: ['stylopharyngeus', 'palatopharyngeus', 'salpingopharyngeus'], label: 'Rachenheber (Schluckmuskeln)', latin: 'Mm. stylo-, palato- & salpingopharyngeus', color: '#e07a7c', explodeDir: [0.95, 0.32, -0.25], explodeScale: 1.05 },
          { id: 'ph-palate', match: ['levator-veli-palatini', 'tensor-veli-palatini', 'musculus-uvulae'], label: 'Gaumensegel & Zäpfchen', latin: 'Velum palatinum & M. uvulae', color: '#f472b6', explodeDir: [0, 1.0, 0.35], explodeScale: 1.1 },
          { id: 'tongue', match: ['tongue'], explodeDir: [0, 0.25, 1.0], explodeScale: 1.1 },
          { id: 'epiglottis', match: ['epiglottis'], explodeDir: [-0.82, -0.08, 0.55], explodeScale: 0.95 },
          { id: 'ph-cartilage', match: ['hyoid-bone', 'thyroid-cartilage', 'cricoid-cartilage', 'arytenoid-cartilages'], label: 'Zungenbein & Kehlkopfknorpel', latin: 'Os hyoideum & Cartilagines laryngis', color: '#93c5fd', explodeDir: [0, -1.0, 0.35], explodeScale: 1.1 },
          { id: 'ph-neurovasc', match: ['ascending-pharyngeal-artery', 'pharyngeal-venous-plexus', 'glossopharyngeal-nerves', 'pharyngeal-nerves'], label: 'Gefäße & Schlucknerven', latin: 'A./V. pharyngea & N. glossopharyngeus (IX)', color: '#facc15', explodeDir: [-0.95, 0.25, -0.45], explodeScale: 1.1 }
        ]
      };

    // --- NOSE (Real BodyParts3D nasal, ethmoid, conchae & sinus bones from skeleton.glb!) ---
    case 'nase':
      return {
        source: 'medical-glb',
        filename: 'skeleton.glb',
        title: 'Nase, Nasenmuscheln & Nebenhöhlen — 3D-Zerlegung',
        subtitle: {
          grundschule: 'Echter 3D-Knochenscan: Nasenbeine, Nasenmuscheln, Nasenscheidewand und Nebenhöhlen-Knochen!',
          matura: 'Siebbein (Riechplatte), Nasenbeine, Nasenmuscheln, Pflugscharbein, Stirn-, Kiefer- & Keilbein',
          uni: 'Cavitas nasi ossea (BodyParts3D): Os ethmoidale, Conchae, Vomer, Maxilla, Os frontale & sphenoidale'
        },
        attribution: ATTR_BP3D,
        cameraDir: [0.65, 0.22, 1.0],
        includeNodes: ['ethmoid-bone', 'right-nasal-bone', 'left-nasal-bone', 'right-inferior-nasal-concha', 'left-inferior-nasal-concha', 'vomer', 'right-maxilla', 'left-maxilla', 'frontal-bone', 'sphenoid-bone', 'right-lacrimal-bone', 'left-lacrimal-bone', 'right-palatine-bone', 'left-palatine-bone'],
        groupRules: [
          { id: 'nasal-bones', match: ['right-nasal-bone', 'left-nasal-bone'], label: 'Nasenbeine (Nasenrücken)', latin: 'Ossa nasalia', color: '#f5efe0', explodeDir: [0, 0.32, 1.0], explodeScale: 1.2 },
          { id: 'ethmoid-bone', match: ['ethmoid-bone'], label: 'Siebbein (Riechplatte & obere Muscheln)', latin: 'Os ethmoidale & Lamina cribrosa', color: '#facc15', explodeDir: [0, 0.55, 0.25], explodeScale: 0.72 },
          { id: 'nasal-conchae', match: ['right-inferior-nasal-concha', 'left-inferior-nasal-concha'], label: 'Untere Nasenmuscheln', latin: 'Conchae nasales inferiores', color: '#fb7185', explodeDir: [0.92, -0.18, 0.45], explodeScale: 0.95 },
          { id: 'vomer', match: ['vomer'], label: 'Pflugscharbein (Nasenscheidewand)', latin: 'Vomer (Septum nasi osseum)', color: '#e8dec8', explodeDir: [-0.88, -0.22, 0.22], explodeScale: 0.92 },
          { id: 'maxilla-sinus', match: ['right-maxilla', 'left-maxilla', 'right-palatine-bone', 'left-palatine-bone', 'right-lacrimal-bone', 'left-lacrimal-bone'], label: 'Oberkiefer (Kieferhöhlen & Nasenboden)', latin: 'Maxillae (Sinus maxillaris) & Ossa palatina', color: '#efe6d2', explodeDir: [0, -0.92, 0.45], explodeScale: 1.05 },
          { id: 'frontal-sinus', match: ['frontal-bone'], label: 'Stirnbein (Stirnhöhlen)', latin: 'Os frontale (Sinus frontales)', color: '#e6dcc6', explodeDir: [0, 1.0, 0.15], explodeScale: 1.1 },
          { id: 'sphenoid-sinus', match: ['sphenoid-bone'], label: 'Keilbein (Keilbeinhöhle)', latin: 'Os sphenoidale (Sinus sphenoidalis)', color: '#d8caa9', explodeDir: [0, 0.05, -1.0], explodeScale: 1.1 }
        ]
      };

    // --- LIVER (7 real BodyParts3D parts — crisp portal triad & biliary fan-out!) ---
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
        cameraDir: [0.42, 0.25, 1.0],
        partTrajectories: {
          liver: { dir: [0.42, 0.28, -0.45], scale: 0.52 },
          'hepatic-veins': { dir: [-0.28, 1.0, -0.18], scale: 1.15 },
          artery: { dir: [-0.72, 0.58, 0.52], scale: 1.05 },
          portal: { dir: [-0.24, -0.35, -0.92], scale: 1.08 },
          biliary: { dir: [0.22, -0.95, 0.28], scale: 1.05 },
          cystic: { dir: [-0.62, -0.58, 0.72], scale: 0.92 },
          gallbladder: { dir: [-0.95, -0.82, 0.92], scale: 1.25 }
        }
      };

    // --- GALLBLADDER (15 real BodyParts3D parts) ---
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
          { id: 'gallbladder', match: ['gallbladder'], explodeDir: [-0.92, -0.35, 0.78], explodeScale: 1.15 },
          { id: 'cystic', match: ['cystic-duct'], explodeDir: [-0.62, 0.12, 0.85], explodeScale: 0.95 },
          { id: 'biliary', match: ['common-hepatic-duct', 'right-hepatic-duct', 'left-hepatic-duct', 'intrahepatic-ducts'], explodeDir: [0, 0.95, 0.25], explodeScale: 1.05 },
          { id: 'pancreatic-duct', match: ['pancreatic-duct'], explodeDir: [0.88, -0.25, 0.55], explodeScale: 1.05 },
          { id: 'liver', match: ['liver'], opacity: 0.72, explodeDir: [-0.65, 0.65, -0.62], explodeScale: 0.95 },
          { id: 'duodenum', match: ['duodenum'], explodeDir: [-0.35, -0.95, 0.22], explodeScale: 1.08 },
          { id: 'pancreas', match: ['pancreas'], explodeDir: [0.92, -0.58, -0.22], explodeScale: 1.08 },
          { id: 'portal-vein', match: ['portal-vein'], explodeDir: [0.18, -0.18, -0.95], explodeScale: 1.02 },
          { id: 'artery', match: /artery/i, explodeDir: [0.68, 0.55, 0.42], explodeScale: 1.02 }
        ]
      };

    // --- STOMACH (9 real BodyParts3D parts) ---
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
        cameraDir: [0.46, 0.22, 1.0],
        partTrajectories: {
          esophagus: { dir: [-0.25, 1.0, -0.35], scale: 1.12 },
          stomach: { dir: [0.45, 0.22, 0.85], scale: 0.82 },
          spleen: { dir: [1.0, 0.12, -0.48], scale: 1.18 },
          duodenum: { dir: [-0.82, -0.78, 0.42], scale: 1.12 },
          pancreas: { dir: [-0.25, -0.85, -0.55], scale: 1.08 },
          'celiac-trunk': { dir: [-0.45, -0.12, -0.92], scale: 0.92 },
          'left-gastric-artery': { dir: [-0.15, 0.45, 0.88], scale: 0.95 },
          'splenic-artery': { dir: [0.72, -0.38, -0.62], scale: 0.98 },
          'common-hepatic-artery': { dir: [-0.95, 0.18, 0.45], scale: 1.08 }
        }
      };

    // --- ESOPHAGUS (17 real BodyParts3D parts) ---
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
          { id: 'esophagus', match: ['esophagus'], explodeDir: [0, 0.1, -0.25], explodeScale: 0.35 },
          { id: 'stomach', match: ['stomach'], explodeDir: [0.35, -1.0, 0.38], explodeScale: 1.12 },
          { id: 'trachea', match: ['trachea', 'main-bronchi'], explodeDir: [0, 0.45, 0.92], explodeScale: 1.02 },
          { id: 'thyroid-gland', match: ['thyroid-gland'], explodeDir: [0, 1.0, 0.55], explodeScale: 1.15 },
          { id: 'left-atrium', match: ['left-atrium'], explodeDir: [0.78, -0.12, 0.72], explodeScale: 1.05 },
          { id: 'aortic-arch', match: ['aortic-arch', 'descending-aorta'], explodeDir: [0.95, 0.25, -0.35], explodeScale: 1.08 },
          { id: 'esoph-arteries', match: /arter/i, label: 'Ösophagus-Arterien', latin: 'Rr. oesophagei (Aorta & A. gastrica sin.)', color: '#ef4444', explodeDir: [-0.88, 0.28, 0.35], explodeScale: 1.02 },
          { id: 'esoph-veins', match: /vein|azygos/i, label: 'Venenabfluss (V. azygos)', latin: 'V. azygos, hemiazygos & V. gastrica sin.', color: '#2563eb', explodeDir: [-0.88, -0.22, -0.58], explodeScale: 1.05 }
        ]
      };

    // --- TONGUE (13 real BodyParts3D parts) ---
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

    // --- ORAL CAVITY & TEETH (33 real BodyParts3D parts) ---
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
          { id: 'teeth-up-inc', match: /upper.*incisor/i, label: 'Obere Schneidezähne', latin: 'Dentes incisivi superiores', color: '#f8fafc', clearcoat: 0.85, explodeDir: [0, 0.65, 0.95], explodeScale: 1.15 },
          { id: 'teeth-up-can', match: /upper.*canine/i, label: 'Obere Eckzähne', latin: 'Dentes canini superiores', color: '#f1f5f9', clearcoat: 0.85, explodeDir: [0.48, 0.72, 0.65], explodeScale: 1.0 },
          { id: 'teeth-up-pre', match: /upper.*premolar/i, label: 'Obere Vormahlzähne', latin: 'Dentes praemolares superiores', color: '#e2e8f0', clearcoat: 0.85, explodeDir: [-0.65, 0.72, 0.25], explodeScale: 1.0 },
          { id: 'teeth-up-mol', match: /upper.*molar/i, label: 'Obere Mahlzähne (Backenzähne)', latin: 'Dentes molares superiores', color: '#cbd5e1', clearcoat: 0.85, explodeDir: [0, 0.85, -0.75], explodeScale: 1.1 },
          { id: 'teeth-lo-inc', match: /lower.*incisor/i, label: 'Untere Schneidezähne', latin: 'Dentes incisivi inferiores', color: '#f8fafc', clearcoat: 0.85, explodeDir: [0, -0.65, 0.95], explodeScale: 1.15 },
          { id: 'teeth-lo-can', match: /lower.*canine/i, label: 'Untere Eckzähne', latin: 'Dentes canini inferiores', color: '#f1f5f9', clearcoat: 0.85, explodeDir: [0.48, -0.72, 0.65], explodeScale: 1.0 },
          { id: 'teeth-lo-pre', match: /lower.*premolar/i, label: 'Untere Vormahlzähne', latin: 'Dentes praemolares inferiores', color: '#e2e8f0', clearcoat: 0.85, explodeDir: [-0.65, -0.72, 0.25], explodeScale: 1.0 },
          { id: 'teeth-lo-mol', match: /lower.*molar/i, label: 'Untere Mahlzähne (Backenzähne)', latin: 'Dentes molares inferiores', color: '#cbd5e1', clearcoat: 0.85, explodeDir: [0, -0.85, -0.75], explodeScale: 1.1 },
          { id: 'teeth-jaw', match: /mandible|maxilla|jaw|gum/i, label: 'Kieferknochen', latin: 'Maxilla & Mandibula', color: '#e6dcc6', explodeDir: [0, -0.25, -0.95], explodeScale: 0.95 }
        ]
      };

    // --- PANCREAS (16 real BodyParts3D parts) ---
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
          { id: 'pancreatic-head', match: ['pancreatic-head'], explodeDir: [-0.65, -0.25, 0.55], explodeScale: 0.85 },
          { id: 'pancreatic-body-and-tail', match: ['pancreatic-body-and-tail'], explodeDir: [0.55, 0.25, 0.48], explodeScale: 0.85 },
          { id: 'pancreatic-duct', match: ['pancreatic-duct'], explodeDir: [0.15, 0.12, 1.0], explodeScale: 1.15 },
          { id: 'duodenum', match: ['duodenum'], explodeDir: [-1.0, -0.45, 0.18], explodeScale: 1.15 },
          { id: 'spleen', match: ['spleen'], explodeDir: [1.0, 0.42, -0.35], explodeScale: 1.18 },
          { id: 'pan-arteries', match: /arter|celiac-trunk/i, label: 'Arterielle Versorgung', latin: 'Truncus coeliacus, Aa. pancreaticoduodenales & AMS', color: '#ef4444', explodeDir: [0, 0.95, -0.28], explodeScale: 1.05 },
          { id: 'pan-veins', match: /vein|portal/i, label: 'Venöser Abfluss (Pfortader)', latin: 'V. splenica, V. mesenterica sup. & V. portae', color: '#6366f1', explodeDir: [0, -0.68, -0.82], explodeScale: 1.08 }
        ]
      };

    // --- SMALL & LARGE INTESTINES (11 real BodyParts3D parts) ---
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
          { id: 'duodenum', match: ['duodenum'], explodeDir: [-0.45, 0.85, -0.45], explodeScale: 1.08 },
          { id: 'jejunum', match: ['jejunum'], explodeDir: [0.42, 0.22, 0.88], explodeScale: 0.95 },
          { id: 'ileum', match: ['ileum'], explodeDir: [-0.32, -0.42, 0.88], explodeScale: 0.95 },
          { id: 'appendix', match: ['appendix'], explodeDir: [-0.95, -0.82, 0.35], explodeScale: 1.18 },
          { id: 'ascending-colon', match: ['ascending-colon'], explodeDir: [-1.0, -0.05, -0.22], explodeScale: 1.1 },
          { id: 'transverse-colon', match: ['transverse-colon'], explodeDir: [0, 0.98, 0.42], explodeScale: 1.12 },
          { id: 'descending-colon', match: ['descending-colon'], explodeDir: [1.0, -0.12, -0.22], explodeScale: 1.1 },
          { id: 'rectum', match: ['rectum'], explodeDir: [0, -1.0, -0.45], explodeScale: 1.15 },
          { id: 'taeniae', match: ['mesocolic-taenia', 'omental-taenia', 'free-taenia'], label: '3 Längsmuskelbänder (Tänien)', latin: 'Taeniae coli (libera, mesocolica, omentalis)', color: '#eab308', explodeDir: [0, 0.15, -0.95], explodeScale: 0.95 }
        ]
      };

    // --- KIDNEYS & URETERS (6 real BodyParts3D parts) ---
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
        cameraDir: [0.38, 0.18, 1.0],
        partTrajectories: {
          'right-kidney': { dir: [-1.0, 0.35, -0.15], scale: 1.12 },
          'left-kidney': { dir: [1.0, 0.35, -0.15], scale: 1.12 },
          'right-renal-artery': { dir: [-0.55, 0.85, 0.48], scale: 1.02 },
          'left-renal-artery': { dir: [0.55, 0.85, 0.48], scale: 1.02 },
          'right-ureter': { dir: [-0.72, -0.82, 0.25], scale: 1.05 },
          'left-ureter': { dir: [0.72, -0.82, 0.25], scale: 1.05 }
        }
      };

    // --- BLADDER (12 real BodyParts3D parts) ---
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
          { id: 'urinary-bladder', match: ['urinary-bladder'], explodeDir: [0, 0.65, 0.82], explodeScale: 0.95 },
          { id: 'right-ureter', match: ['right-ureter'], explodeDir: [-0.88, 0.72, -0.18], explodeScale: 1.1 },
          { id: 'left-ureter', match: ['left-ureter'], explodeDir: [0.88, 0.72, -0.18], explodeScale: 1.1 },
          { id: 'urethra', match: ['urethra'], explodeDir: [0, -1.0, 0.65], explodeScale: 1.12 },
          { id: 'prostate', match: ['prostate', 'right-seminal-vesicle', 'left-seminal-vesicle'], label: 'Blasenausgang & Drüsen', latin: 'Prostata & Gll. vesiculosae', color: '#d16b85', explodeDir: [0, -0.35, -0.45], explodeScale: 0.68 },
          { id: 'pelvic-floor', match: /pubococcygeus|puborectalis/i, label: 'Beckenbodenmuskulatur', latin: 'M. levator ani (Pubococcygeus & Puborectalis)', color: '#b91c1c', explodeDir: [0, -0.95, -0.35], explodeScale: 1.08 },
          { id: 'rectum', match: ['rectum'], explodeDir: [0, 0.25, -1.0], explodeScale: 1.15 }
        ]
      };

    // --- FEMALE REPRODUCTIVE (27 real BodyParts3D parts — crisp symmetric textbook fan-out!) ---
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
          { id: 'uterus-corpus', match: ['fundus', 'body', 'cornua', 'tubal-ostia', 'lower-segment'], label: 'Gebärmutter (Fundus & Korpus)', latin: 'Fundus & Corpus uteri', color: '#c94c6f', clearcoat: 0.28, explodeDir: [0, 0.45, 0.35], explodeScale: 0.48 },
          { id: 'uterus-cervix', match: ['cervix', 'internal-os', 'external-os', 'cervicovaginal-junction'], label: 'Gebärmutterhals (Zervix)', latin: 'Cervix uteri & Ostia', color: '#b83d62', explodeDir: [0, -0.58, -0.18], explodeScale: 0.62 },
          { id: 'vagina', match: ['vagina'], label: 'Scheide (Vagina)', latin: 'Vagina', color: '#d46a88', explodeDir: [0, -1.0, 0.15], explodeScale: 1.18 },
          { id: 'tubes', match: ['isthmus', 'ampulla', 'infundibulum'], label: 'Eileiter (Isthmus & Ampulle)', latin: 'Tubae uterinae', color: '#e67e98', explodeDir: [0, 0.98, 0.25], explodeScale: 1.05 },
          { id: 'fimbriae', match: ['fimbriae'], label: 'Fimbrientrichter', latin: 'Fimbriae tubae', color: '#f472b6', explodeDir: [0.82, 0.85, 0.32], explodeScale: 1.2 },
          { id: 'ovaries', match: ['left-ovary', 'right-ovary'], label: 'Eierstöcke (L & R)', latin: 'Ovaria (sinistrum & dextrum)', color: '#f5d0d8', clearcoat: 0.28, explodeDir: [-0.88, 0.58, 0.35], explodeScale: 1.18 },
          { id: 'uterus-ligs', match: /ligament|mesosalpinx|mesovarium/i, label: 'Haltebänder (Parametrium)', latin: 'Ligg. latum, teres, sacrouterina & ovarii', color: '#e5dcc8', opacity: 0.72, explodeDir: [0, 0.12, -1.0], explodeScale: 1.12 },
          { id: 'uterus-vessels', match: /arter|vein/i, label: 'Uterusgefäße', latin: 'Aa. & Vv. uterinae', color: '#ef4444', explodeDir: [0.95, -0.22, -0.35], explodeScale: 1.08 },
          { id: 'urinary-bladder', match: ['bladder'], explodeDir: [0, -0.32, 1.0], explodeScale: 1.18 }
        ]
      };

    // --- MALE REPRODUCTIVE (13 real BodyParts3D parts — sagittal + lateral separation!) ---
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
        cameraDir: [0.85, 0.26, 1.0],
        partTrajectories: {
          'urinary-bladder': { dir: [0, 1.0, 0.22], scale: 1.15 },
          rectum: { dir: [0, 0.52, -1.0], scale: 1.2 },
          'seminal-vesicles': { dir: [-0.62, 0.48, -0.78], scale: 1.05 },
          prostate: { dir: [0.58, 0.15, -0.58], scale: 0.85 },
          'deferent-ducts': { dir: [0.95, 0.45, 0.18], scale: 1.08 },
          testes: { dir: [-0.35, -1.0, 0.42], scale: 1.18 },
          epididymides: { dir: [-0.88, -0.75, 0.15], scale: 1.12 },
          'corpora-cavernosa': { dir: [0.72, -0.22, 0.72], scale: 0.98 },
          'corpus-spongiosum': { dir: [-0.55, -0.45, 0.82], scale: 0.98 },
          urethra: { dir: [0.15, -0.25, 0.65], scale: 0.58 },
          'glans-penis': { dir: [0, -0.52, 1.0], scale: 1.28 },
          'dorsal-arteries': { dir: [0.52, 0.28, 0.88], scale: 1.05 },
          'dorsal-veins': { dir: [-0.52, 0.18, 0.88], scale: 1.05 }
        }
      };

    // --- LYMPH NODE & IMMUNE (7 concentric cross-section parts — Russian-doll cutaway fan-out!) ---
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
          { id: 'capsule', match: ['capsule'], explodeDir: [-0.95, 0.22, -0.48], explodeScale: 1.12 },
          { id: 'follicles', match: ['follicles'], explodeDir: [-0.35, 0.35, 0.96], explodeScale: 1.02 },
          { id: 'paracortex', match: ['paracortex'], explodeDir: [0.42, 0.14, 0.88], explodeScale: 0.86 },
          { id: 'lymph-medulla', match: ['medulla'], explodeDir: [0.96, -0.14, 0.18], explodeScale: 0.98 },
          { id: 'afferent-vessels', match: ['afferent-vessels'], explodeDir: [-0.88, -0.85, -0.32], explodeScale: 1.18 },
          { id: 'efferent-vessel', match: ['efferent-vessel'], explodeDir: [0.85, 0.82, 0.36], explodeScale: 1.18 },
          { id: 'blood-vessels', match: ['blood-vessels'], explodeDir: [0.12, 1.0, -0.42], explodeScale: 1.08 }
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
          { id: 'th-right', match: ['right-lobe'], label: 'Rechter Thymuslappen', latin: 'Lobus dexter thymi', color: '#2eb886', explodeDir: [-0.72, 0.35, 0.92], explodeScale: 1.12 },
          { id: 'th-left', match: ['left-lobe'], label: 'Linker Thymuslappen', latin: 'Lobus sinister thymi', color: '#10b981', explodeDir: [0.72, 0.35, 0.92], explodeScale: 1.12 },
          { id: 'th-heart', match: ['heart'], label: 'Herz (Lagebezug)', latin: 'Cor', color: '#a8222d', opacity: 0.72, explodeDir: [0.12, -0.95, 0.25], explodeScale: 1.05 },
          { id: 'th-arteries', match: ['ascending-aorta', 'aortic-arch', 'brachiocephalic-trunk', 'left-common-carotid', 'left-subclavian', 'pulmonary-trunk'], label: 'Aortenbogen & Lungenarterie', latin: 'Arcus aortae & Truncus pulmonalis', color: '#ef4444', explodeDir: [0.42, 0.85, -0.25], explodeScale: 0.98 },
          { id: 'th-veins', match: ['superior-vena-cava', 'right-brachiocephalic-vein', 'left-brachiocephalic-vein'], label: 'Obere Hohlvene & Kopf-Arm-Venen', latin: 'V. cava superior & Vv. brachiocephalicae', color: '#2563eb', explodeDir: [-0.88, 0.65, 0.15], explodeScale: 1.02 },
          { id: 'trachea', match: ['trachea'], explodeDir: [0, 0.45, -0.95], explodeScale: 1.05 }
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
          { id: 'thy-r', match: ['right-lobe'], label: 'Rechter Schilddrüsenlappen', latin: 'Lobus dexter', color: '#c084fc', explodeDir: [-0.95, 0.08, 0.52], explodeScale: 1.05 },
          { id: 'thy-l', match: ['left-lobe'], label: 'Linker Schilddrüsenlappen', latin: 'Lobus sinister', color: '#a855f7', explodeDir: [0.95, 0.08, 0.52], explodeScale: 1.05 },
          { id: 'thy-isthmus', match: ['isthmus'], label: 'Isthmus (Mittelbrücke)', latin: 'Isthmus glandulae thyroideae', color: '#d8b4fe', explodeDir: [0, -0.15, 1.0], explodeScale: 1.15 },
          { id: 'thy-para', match: /parathyroid/i, label: '4 Nebenschilddrüsen', latin: 'Glandulae parathyroideae (PTH)', color: '#facc15', explodeDir: [0, 0.15, -0.95], explodeScale: 1.08 },
          { id: 'thy-cart', match: ['hyoid-bone', 'thyroid-cartilage', 'cricoid-cartilage', 'trachea'], label: 'Kehlkopfknorpel & Luftröhre', latin: 'Larynx & Trachea', color: '#cbd5e1', explodeDir: [0, 0.95, -0.18], explodeScale: 0.92 },
          { id: 'thy-arteries', match: /arter/i, label: 'Schilddrüsen- & Halsarterien', latin: 'A. carotis & Aa. thyroideae', color: '#ef4444', explodeDir: [-0.75, 0.65, -0.35], explodeScale: 1.08 },
          { id: 'thy-veins', match: /vein/i, label: 'Schilddrüsen- & Halsvenen', latin: 'Vv. thyroideae & jugulares', color: '#2563eb', explodeDir: [0.75, -0.65, -0.35], explodeScale: 1.08 }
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
          { id: 'right-adrenal-gland', match: ['right-adrenal-gland'], explodeDir: [-0.88, 0.85, 0.28], explodeScale: 1.15 },
          { id: 'left-adrenal-gland', match: ['left-adrenal-gland'], explodeDir: [0.88, 0.85, 0.28], explodeScale: 1.15 },
          { id: 'right-kidney', match: ['right-kidney'], opacity: 0.78, explodeDir: [-1.0, -0.45, -0.15], explodeScale: 1.1 },
          { id: 'left-kidney', match: ['left-kidney'], opacity: 0.78, explodeDir: [1.0, -0.45, -0.15], explodeScale: 1.1 },
          { id: 'adr-arteries', match: ['aorta', 'middle-suprarenal-arteries', 'inferior-suprarenal-arteries', 'renal-arteries'], label: 'Aorta & Nebennierenarterien', latin: 'Aorta & Aa. suprarenales/renales', color: '#ef4444', explodeDir: [0.18, 0.15, 0.95], explodeScale: 0.92 },
          { id: 'adr-veins', match: ['inferior-vena-cava', 'right-suprarenal-vein', 'left-suprarenal-vein', 'renal-veins'], label: 'Untere Hohlvene & Nebennierenvenen', latin: 'V. cava inferior & Vv. suprarenales', color: '#2563eb', explodeDir: [-0.22, -0.25, -0.95], explodeScale: 0.92 }
        ]
      };

    // --- SKIN (13 real 3D layered parts — crisp Y stratigraphy + front/lateral appendage fan-out!) ---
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
        partTrajectories: {
          epidermis: { dir: [0, 1.0, -0.15], scale: 1.32 },
          'papillary-dermis': { dir: [0, 0.68, -0.12], scale: 0.72 },
          'reticular-dermis': { dir: [0, -0.48, -0.12], scale: 0.62 },
          hypodermis: { dir: [0, -1.0, -0.15], scale: 1.30 },
          'hair-shaft': { dir: [0.38, 0.95, 0.35], scale: 1.24 },
          'hair-follicle': { dir: [0.28, 0.22, 0.78], scale: 0.82 },
          'sebaceous-gland': { dir: [-0.85, 0.52, 0.72], scale: 1.12 },
          'arrector-pili': { dir: [-1.0, 0.05, 0.62], scale: 1.18 },
          'sweat-gland': { dir: [0.92, 0.16, 0.72], scale: 1.14 },
          arteries: { dir: [-0.55, -0.35, 0.95], scale: 1.02 },
          veins: { dir: [-0.08, -0.62, 0.98], scale: 1.12 },
          nerve: { dir: [0.72, -0.42, 0.88], scale: 1.12 },
          'lamellar-corpuscle': { dir: [0.95, -0.84, 0.74], scale: 1.24 }
        }
      };

    // --- SKELETON REGIONS (All from real 242-bone BodyParts3D skeleton.glb!) ---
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
          { id: 'frontal-bone', match: ['frontal-bone'], label: 'Stirnbein', latin: 'Os frontale', color: '#f5efe0', explodeDir: [0, 0.58, 0.95], explodeScale: 1.12 },
          { id: 'parietal-bones', match: ['right-parietal-bone', 'left-parietal-bone'], label: 'Scheitelbeine (L & R)', latin: 'Ossa parietalia', color: '#ece3d0', explodeDir: [0, 1.0, -0.18], explodeScale: 1.1 },
          { id: 'occipital-bone', match: ['occipital-bone'], label: 'Hinterhauptsbein', latin: 'Os occipitale', color: '#dfd3b8', explodeDir: [0, -0.12, -1.0], explodeScale: 1.15 },
          { id: 'temporal-bones', match: ['right-temporal-bone', 'left-temporal-bone'], label: 'Schläfenbeine (L & R)', latin: 'Ossa temporalia', color: '#e2d7be', explodeDir: [0.95, -0.08, -0.25], explodeScale: 1.08 },
          { id: 'sphenoid-ethmoid', match: ['sphenoid-bone', 'ethmoid-bone'], label: 'Keilbein & Siebbein', latin: 'Os sphenoidale & Os ethmoidale', color: '#d8caa9', explodeDir: [-0.92, 0.08, 0.12], explodeScale: 0.95 },
          { id: 'facial-mid', match: ['right-nasal-bone', 'left-nasal-bone', 'right-lacrimal-bone', 'left-lacrimal-bone', 'right-zygomatic-bone', 'left-zygomatic-bone', 'right-maxilla', 'left-maxilla', 'right-palatine-bone', 'left-palatine-bone', 'right-inferior-nasal-concha', 'left-inferior-nasal-concha', 'vomer'], label: 'Oberkiefer, Joch- & Nasenbeine', latin: 'Maxillae, Ossa zygomatica & nasalia', color: '#efe6d2', explodeDir: [0, -0.18, 1.0], explodeScale: 1.12 },
          { id: 'mandible', match: ['mandible'], label: 'Unterkiefer', latin: 'Mandibula', color: '#e8dec8', explodeDir: [0, -0.88, 0.65], explodeScale: 1.15 },
          { id: 'hyoid-bone', match: ['hyoid-bone'], explodeDir: [0, -1.0, -0.25], explodeScale: 1.2 }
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
          { id: 'sp-c1c2', match: ['atlas-c1', 'axis-c2'], label: 'Atlas (C1) & Axis (C2)', latin: 'Atlas & Axis (Kopfgelenke)', color: '#f5efe0', explodeDir: [0, 1.0, 0.25], explodeScale: 1.2 },
          { id: 'sp-cervical', match: /cervical-vertebra/i, label: 'Halswirbelsäule (C3–C7)', latin: 'Vertebrae cervicales', color: '#efe6d2', explodeDir: [0, 0.78, 0.18], explodeScale: 0.78 },
          { id: 'sp-thoracic', match: /thoracic-vertebra/i, label: 'Brustwirbelsäule (Th1–Th12)', latin: 'Vertebrae thoracicae', color: '#e8dec8', explodeDir: [0, 0.08, -0.78], explodeScale: 0.72 },
          { id: 'sp-discs', match: /intervertebral-disc/i, label: '23 Bandscheiben', latin: 'Disci intervertebrales', color: '#38bdf8', explodeDir: [0.45, 0.05, 0.95], explodeScale: 1.02 },
          { id: 'sp-lumbar', match: /lumbar-vertebra/i, label: 'Lendenwirbelsäule (L1–L5)', latin: 'Vertebrae lumbales', color: '#e2d7be', explodeDir: [0, -0.68, 0.15], explodeScale: 0.85 },
          { id: 'sp-sacrum', match: ['sacrum'], label: 'Kreuzbein', latin: 'Os sacrum', color: '#d8caa9', explodeDir: [0, -1.0, -0.32], explodeScale: 1.22 }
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
          { id: 'thx-sternum', match: /sternum|xiphoid/i, label: 'Brustbein (Sternum)', latin: 'Manubrium, Corpus & Xiphoid', color: '#f2ead8', explodeDir: [0, 0.08, 1.0], explodeScale: 1.22 },
          { id: 'thx-cart', match: /costal-cartilage/i, label: 'Rippenknorpel', latin: 'Cartilagines costales', color: '#93c5fd', explodeDir: [0, -0.18, 0.85], explodeScale: 0.78 },
          { id: 'thx-ribs-r', match: /^right-.*-rib$/i, label: 'Rechte Rippen (1–12)', latin: 'Costae dextrae I–XII', color: '#e8dec8', explodeDir: [-1.0, -0.12, 0.05], explodeScale: 1.08 },
          { id: 'thx-ribs-l', match: /^left-.*-rib$/i, label: 'Linke Rippen (1–12)', latin: 'Costae sinistrae I–XII', color: '#e2d7be', explodeDir: [1.0, -0.12, 0.05], explodeScale: 1.08 },
          { id: 'thx-clav', match: /clavicle/i, label: 'Schlüsselbeine (L & R)', latin: 'Claviculae', color: '#f5efe0', explodeDir: [0, 1.0, 0.42], explodeScale: 1.15 },
          { id: 'thx-scap', match: /scapula/i, label: 'Schulterblätter (L & R)', latin: 'Scapulae', color: '#dfd3b8', explodeDir: [0, 0.28, -1.0], explodeScale: 1.18 }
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
          { id: 'pel-hip-r', match: ['right-hip-bone'], label: 'Rechtes Hüftbein (Darm-/Sitz-/Schambein)', latin: 'Os coxae dextrum', color: '#efe6d2', explodeDir: [-1.0, -0.15, 0.35], explodeScale: 1.08 },
          { id: 'pel-hip-l', match: ['left-hip-bone'], label: 'Linkes Hüftbein (Darm-/Sitz-/Schambein)', latin: 'Os coxae sinistrum', color: '#e8dec8', explodeDir: [1.0, -0.15, 0.35], explodeScale: 1.08 },
          { id: 'pel-sacrum', match: ['sacrum'], label: 'Kreuzbein', latin: 'Os sacrum', color: '#dfd3b8', explodeDir: [0, -0.15, -1.0], explodeScale: 1.1 },
          { id: 'pel-l5', match: ['fifth-lumbar-vertebra-l5', 'intervertebral-disc-l5-s1'], label: '5. Lendenwirbel & Bandscheibe', latin: 'Vertebra L5 & Discus L5/S1', color: '#93c5fd', explodeDir: [0, 1.0, -0.18], explodeScale: 1.15 }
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
          { id: 'arm-girdle', match: ['right-clavicle', 'right-scapula'], label: 'Schlüsselbein & Schulterblatt', latin: 'Clavicula & Scapula', color: '#e6dcc6', explodeDir: [0.35, 1.0, -0.22], explodeScale: 1.15 },
          { id: 'arm-humerus', match: ['right-humerus'], label: 'Oberarmknochen (Humerus)', latin: 'Humerus', color: '#f2ead8', explodeDir: [0, 0.45, 0.18], explodeScale: 0.65 },
          { id: 'arm-radius', match: ['right-radius'], label: 'Speiche (Radius)', latin: 'Radius', color: '#ece3d0', explodeDir: [-0.88, -0.15, 0.45], explodeScale: 0.95 },
          { id: 'arm-ulna', match: ['right-ulna'], label: 'Elle (Ulna)', latin: 'Ulna', color: '#dfd3b8', explodeDir: [0.85, -0.18, -0.35], explodeScale: 0.95 },
          { id: 'arm-carpals', match: /scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate/i, label: '8 Handwurzelknochen', latin: 'Ossa carpi', color: '#93c5fd', explodeDir: [0, -0.68, 0.45], explodeScale: 0.85 },
          { id: 'arm-meta', match: /metacarpal/i, label: '5 Mittelhandknochen', latin: 'Ossa metacarpi I–V', color: '#efe6d2', explodeDir: [0, -0.88, 0.35], explodeScale: 1.08 },
          { id: 'arm-phal', match: /thumb|finger/i, label: '14 Fingerknochen', latin: 'Phalanges manus', color: '#f5efe0', explodeDir: [0, -1.0, 0.25], explodeScale: 1.32 }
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
          { id: 'leg-femur-r', match: ['right-femur'], label: 'Rechter Oberschenkel (Femur)', latin: 'Femur dextrum', color: '#f2ead8', explodeDir: [-0.75, 0.85, 0.12], explodeScale: 1.05 },
          { id: 'leg-femur-l', match: ['left-femur'], label: 'Linker Oberschenkel (Femur)', latin: 'Femur sinistrum', color: '#efe6d2', explodeDir: [0.75, 0.85, 0.12], explodeScale: 1.05 },
          { id: 'leg-patella', match: ['right-patella', 'left-patella'], label: 'Kniescheiben (L & R)', latin: 'Patellae', color: '#93c5fd', explodeDir: [0, 0.15, 1.0], explodeScale: 1.15 },
          { id: 'leg-tibia', match: ['right-tibia', 'left-tibia'], label: 'Schienbeine (L & R)', latin: 'Tibiae', color: '#e8dec8', explodeDir: [0, -0.35, 0.25], explodeScale: 0.65 },
          { id: 'leg-fibula', match: ['right-fibula', 'left-fibula'], label: 'Wadenbeine (L & R)', latin: 'Fibulae', color: '#dfd3b8', explodeDir: [0, -0.35, -0.92], explodeScale: 1.02 },
          { id: 'leg-tarsus', match: /talus|calcaneus|navicular|cuboid|cuneiform/i, label: 'Fußwurzel (Sprung-/Fersenbein)', latin: 'Ossa tarsi (Talus, Calcaneus u. a.)', color: '#e2d7be', explodeDir: [0, -0.92, -0.25], explodeScale: 1.08 },
          { id: 'leg-foot', match: /metatarsal|toe|sesamoid/i, label: 'Mittelfuß & Zehen', latin: 'Ossa metatarsi & Phalanges pedis', color: '#f5efe0', explodeDir: [0, -0.96, 0.62], explodeScale: 1.24 }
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
          { id: 'j-femur', match: ['right-femur'], label: 'Oberschenkelknochen (Kondylen)', latin: 'Femur (Condyli femoris)', color: '#f2ead8', explodeDir: [0, 1.0, 0.05], explodeScale: 1.08 },
          { id: 'j-patella', match: ['right-patella'], label: 'Kniescheibe (Sesambein)', latin: 'Patella', color: '#93c5fd', explodeDir: [0, 0.12, 1.0], explodeScale: 1.2 },
          { id: 'j-tibia', match: ['right-tibia'], label: 'Schienbein (Tibiaplateau)', latin: 'Tibia (Condyli tibiae)', color: '#e8dec8', explodeDir: [0.32, -0.95, 0.12], explodeScale: 1.05 },
          { id: 'j-fibula', match: ['right-fibula'], label: 'Wadenbein', latin: 'Fibula (Caput fibulae)', color: '#dfd3b8', explodeDir: [-0.95, -0.58, -0.28], explodeScale: 1.12 }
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
          { id: 'bm-sternum', match: /sternum|xiphoid/i, label: 'Brustbein (Sternum)', latin: 'Sternum (rotes Mark)', color: '#ef4444', explodeDir: [0, 0.85, 0.65], explodeScale: 1.1 },
          { id: 'bm-pelvis', match: /hip-bone|sacrum/i, label: 'Beckenkamm & Kreuzbein', latin: 'Crista iliaca & Os sacrum', color: '#dc2626', explodeDir: [0, -0.15, -0.95], explodeScale: 0.95 },
          { id: 'bm-humerus', match: /humerus/i, label: 'Oberarmknochen (L & R)', latin: 'Humeri (prox. Metaphyse)', color: '#efe6d2', explodeDir: [0.95, 0.45, 0.18], explodeScale: 1.08 },
          { id: 'bm-femur', match: /femur/i, label: 'Oberschenkelknochen (L & R)', latin: 'Femora (Epiphysen & Markhöhle)', color: '#e8dec8', explodeDir: [0, -1.0, 0.25], explodeScale: 1.1 }
        ]
      };

    // --- SKELETAL MUSCULATURE (177 real BodyParts3D muscles!) ---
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
          { id: 'm-face', match: /frontalis|occipitalis|epicranial|temporoparietalis|orbicularis|corrugator|procerus|nasalis|depressor-septi|levator-labii|zygomaticus|levator-anguli|risorius|buccinator|depressor-anguli|depressor-labii|mentalis|masseter|temporalis|pterygoid/i, label: 'Gesichts- & Kaumuskulatur (24 Muskeln)', latin: 'Musculi faciei & masticatorii', color: '#dc4c54', explodeDir: [0, 1.0, 0.35], explodeScale: 1.15 },
          { id: 'm-neck', match: /platysma|sternocleidomastoid|scalene|omohyoid|sternohyoid|thyrohyoid|mylohyoid|digastric|splenius|longus-colli|suboccipital/i, label: 'Hals- & Nackenmuskeln', latin: 'Musculi colli', color: '#c9434b', explodeDir: [0, 0.72, -0.58], explodeScale: 0.92 },
          { id: 'm-chest-abs', match: /pectoral|serratus-anterior|intercostal|rectus-abdominis|external-oblique|internal-oblique|transversus-abdominis|diaphragm|subclavius/i, label: 'Brust- & Bauchmuskeln', latin: 'Mm. thoracis & abdominis', color: '#b83740', explodeDir: [0, 0.22, 0.98], explodeScale: 1.05 },
          { id: 'm-back', match: /trapezius|latissimus|rhomboid|levator-scapulae|erector|multifidus|quadratus-lumborum|serratus-posterior|iliocostalis|longissimus|spinalis/i, label: 'Rückenmuskulatur', latin: 'Musculi dorsi', color: '#a82d36', explodeDir: [0, 0.12, -1.0], explodeScale: 1.08 },
          { id: 'm-arms', match: /deltoid|supraspinatus|infraspinatus|teres|subscapularis|biceps-brachii|triceps|brachialis|coracobrachialis|brachioradialis|pronator|supinator|flexor-carpi|extensor-carpi|flexor-digitorum|extensor-digitorum|palmaris|thenar|hypothenar|lumbrical|pollicis|indicis|anconeus/i, label: 'Schulter-, Arm- & Handmuskeln', latin: 'Musculi membri superioris', color: '#cc3d46', explodeDir: [0.95, 0.25, 0.18], explodeScale: 1.08 },
          { id: 'm-pelvis-thigh', match: /gluteus|piriformis|obturator|gemellus|quadratus-femoris|tensor-fasciae|iliopsoas|psoas|iliacus|sartorius|rectus-femoris|vastus|gracilis|pectineus|adductor|biceps-femoris|semitendinosus|semimembranosus/i, label: 'Gesäß- & Oberschenkelmuskeln', latin: 'Mm. gluteales & femoris', color: '#b3323b', explodeDir: [-0.62, -0.58, 0.42], explodeScale: 0.95 },
          { id: 'm-lower-leg', match: /tibialis|gastrocnemius|soleus|plantaris|popliteus|fibularis|peroneus|hallucis|digitorum.*(longus|brevis)|flexor-digitorum-brevis|abductor-hallucis|abductor-digiti/i, label: 'Unterschenkel- & Fußmuskeln', latin: 'Mm. cruris & pedis', color: '#c43b44', explodeDir: [0, -1.0, 0.18], explodeScale: 1.15 }
        ]
      };
  }

  // Fallback by plateId
  switch (plateId) {
    case 'eye':
      return getMedicalAssemblySpec('eye', 'auge', 'organ');
    case 'ear':
      return getMedicalAssemblySpec('ear', 'ohr', 'organ');
    case 'heart':
      return getMedicalAssemblySpec('heart', 'herz', 'organ');
    case 'lungs':
      return getMedicalAssemblySpec('lungs', 'lunge', 'organ');
    case 'digestion':
      return getMedicalAssemblySpec('digestion', 'leber', 'organ');
    case 'kidney':
      return getMedicalAssemblySpec('kidney', 'nieren', 'organ');
    case 'brain':
      return getMedicalAssemblySpec('brain', 'grosshirn', 'organ');
    case 'musculoskeletal':
      return getMedicalAssemblySpec('musculoskeletal', 'brustkorb', 'organ');
    case 'skin':
      return getMedicalAssemblySpec('skin', 'haut', 'organ');
    case 'endocrineImmune':
      return getMedicalAssemblySpec('endocrineImmune', 'lymphknoten', 'organ');
    default:
      return getMedicalAssemblySpec('heart', 'herz', 'organ');
  }
}
