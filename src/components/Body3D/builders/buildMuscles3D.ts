import * as THREE from 'three';
import type { BiologicalSex } from '../../../types/anatomy';
import type { TissueMaterialSet } from '../../../three/tissueMaterials';

function addMuscleBell(
  parent: THREE.Group,
  pos: [number, number, number],
  scale: [number, number, number],
  rot: [number, number, number],
  mat: THREE.Material
) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), mat);
  m.position.set(...pos);
  m.scale.set(...scale);
  m.rotation.set(...rot);
  parent.add(m);
  return m;
}

export function buildMuscles3D(sex: BiologicalSex, mats: TissueMaterialSet): THREE.Group {
  const g = new THREE.Group();
  g.name = 'layer_muscles';
  const isF = sex === 'female';
  const shX = isF ? 0.175 : 0.204;

  // Neck: Sternocleidomastoid & Trapezius
  [-1, 1].forEach((s) => {
    addMuscleBell(g, [s * 0.036, 0.675, 0.022], [0.018, 0.088, 0.018], [0.15, 0, s * 0.34], mats.muscle);
    // Trapezius (back)
    addMuscleBell(g, [s * 0.086, 0.575, -0.058], [0.068, 0.105, 0.030], [0, 0, s * 0.42], mats.muscle);
    // Deltoid shoulder cap
    addMuscleBell(g, [s * shX, 0.575, 0.0], [0.058, 0.082, 0.058], [0, 0, s * 0.22], mats.muscle);
    // Pectoralis major
    addMuscleBell(
      g,
      [s * (isF ? 0.082 : 0.094), 0.505, 0.072],
      [isF ? 0.076 : 0.092, 0.070, 0.042],
      [0.1, s * -0.18, 0],
      mats.muscle
    );
    // Latissimus dorsi (back)
    addMuscleBell(g, [s * 0.118, 0.37, -0.055], [0.064, 0.145, 0.034], [0, 0, s * -0.16], mats.muscle);
    // Erector spinae (back)
    addMuscleBell(g, [s * 0.032, 0.30, -0.070], [0.026, 0.19, 0.024], [0, 0, 0], mats.muscle);
    // External Obliques
    addMuscleBell(g, [s * 0.125, 0.285, 0.020], [0.036, 0.135, 0.060], [0, 0, s * -0.08], mats.muscle);
    // Gluteus maximus
    addMuscleBell(
      g,
      [s * (isF ? 0.078 : 0.072), 0.065, -0.076],
      [isF ? 0.082 : 0.074, 0.086, isF ? 0.066 : 0.058],
      [0.1, 0, 0],
      mats.muscle
    );
  });

  // Rectus abdominis (6-pack + white Linea alba)
  const lineaAlba = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.30, 0.016), mats.tendon);
  lineaAlba.position.set(0, 0.285, 0.095);
  g.add(lineaAlba);

  [0.38, 0.31, 0.24, 0.16].forEach((ay, idx) => {
    [-1, 1].forEach((s) => {
      addMuscleBell(g, [s * 0.038, ay, 0.086], [0.034, idx === 3 ? 0.048 : 0.030, 0.020], [0, 0, 0], mats.muscle);
    });
  });

  // Arms: Biceps, Triceps, Forearms
  [-1, 1].forEach((s) => {
    addMuscleBell(g, [s * (shX + 0.036), 0.455, 0.018], [0.034, 0.095, 0.034], [0, 0, s * 0.22], mats.muscle);
    addMuscleBell(g, [s * (shX + 0.036), 0.455, -0.026], [0.034, 0.092, 0.032], [0, 0, s * 0.22], mats.muscle);
    addMuscleBell(g, [s * (shX + 0.088), 0.255, 0.008], [0.028, 0.11, 0.028], [0.06, 0, s * 0.20], mats.muscle);
    // Forearm tendons
    addMuscleBell(g, [s * (shX + 0.112), 0.135, 0.018], [0.014, 0.052, 0.012], [0.06, 0, s * 0.20], mats.tendon);
  });

  // Legs: Quadriceps, Hamstrings, Calves & Achilles tendons
  const hipX = isF ? 0.098 : 0.092;
  [-1, 1].forEach((s) => {
    // Rectus femoris + Vastus lateralis/medialis
    addMuscleBell(g, [s * hipX, -0.20, 0.030], [0.044, 0.21, 0.042], [0, 0, s * 0.03], mats.muscle);
    addMuscleBell(g, [s * (hipX + 0.028), -0.20, 0.008], [0.036, 0.18, 0.040], [0, 0, s * 0.06], mats.muscle);
    addMuscleBell(g, [s * (hipX - 0.028), -0.24, 0.018], [0.034, 0.15, 0.036], [0, 0, s * -0.05], mats.muscle);
    // Hamstrings (back)
    addMuscleBell(g, [s * hipX, -0.21, -0.040], [0.048, 0.20, 0.042], [0, 0, s * 0.02], mats.muscle);
    // Patellar tendon
    addMuscleBell(g, [s * (hipX - 0.012), -0.49, 0.034], [0.014, 0.046, 0.010], [0, 0, 0], mats.tendon);
    // Gastrocnemius (medial & lateral heads)
    addMuscleBell(g, [s * (hipX - 0.026), -0.66, -0.034], [0.030, 0.115, 0.034], [0, 0, 0], mats.muscle);
    addMuscleBell(g, [s * (hipX + 0.008), -0.66, -0.034], [0.028, 0.115, 0.034], [0, 0, 0], mats.muscle);
    // Tibialis anterior
    addMuscleBell(g, [s * (hipX - 0.008), -0.68, 0.014], [0.024, 0.125, 0.024], [0, 0, 0], mats.muscle);
    // Achilles Tendon (thick white tendon!)
    addMuscleBell(g, [s * (hipX - 0.014), -0.84, -0.034], [0.011, 0.088, 0.012], [0, 0, 0], mats.tendon);
  });

  return g;
}
