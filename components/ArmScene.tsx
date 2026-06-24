"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Color ramp matching the three pipeline stages: actuation (base) -> planning (mid) -> perception (end effector)
const STAGE_COLORS = ["#FF8C5A", "#4CC9F0", "#8B7CFF"];

function lerpColor(t: number) {
  const c = new THREE.Color();
  if (t < 0.5) c.lerpColors(new THREE.Color(STAGE_COLORS[0]), new THREE.Color(STAGE_COLORS[1]), t * 2);
  else c.lerpColors(new THREE.Color(STAGE_COLORS[1]), new THREE.Color(STAGE_COLORS[2]), (t - 0.5) * 2);
  return c;
}

const JOINT_COUNT = 5;
const LINK_COUNT = JOINT_COUNT - 1;

// Rest-pose joint positions; the sway each frame is computed around these.
const BASE_JOINTS: [number, number, number][] = [
  [0, -1.6, 0],
  [0.15, -0.7, 0.1],
  [0.45, 0.25, 0.2],
  [0.65, 1.05, 0.1],
  [0.55, 1.75, -0.1],
];

// All position math happens here, once per frame, writing into pre-allocated
// vectors. Nothing here goes through React state/props, so it can't get
// stale and never re-runs React's render pass.
function computeJoints(time: number, out: THREE.Vector3[]) {
  const sway = Math.sin(time * 0.35) * 0.25;
  const sway2 = Math.cos(time * 0.28) * 0.18;
  const offsets: [number, number, number][] = [
    [0, 0, 0],
    [sway2 * 0.2, 0, 0],
    [sway, 0, sway2 * 0.3],
    [sway * 1.2, 0, sway],
    [sway * 1.4, 0, sway2],
  ];
  for (let i = 0; i < JOINT_COUNT; i++) {
    out[i].set(
      BASE_JOINTS[i][0] + offsets[i][0],
      BASE_JOINTS[i][1] + offsets[i][1],
      BASE_JOINTS[i][2] + offsets[i][2]
    );
  }
}

function ArmChain() {
  const jointRefs = useRef<(THREE.Mesh | null)[]>([]);
  const linkRefs = useRef<(THREE.Mesh | null)[]>([]);
  const positions = useMemo(() => Array.from({ length: JOINT_COUNT }, () => new THREE.Vector3()), []);
  const time = useRef(0);

  // Scratch objects reused every frame so we never allocate inside the loop.
  const dir = useMemo(() => new THREE.Vector3(), []);
  const mid = useMemo(() => new THREE.Vector3(), []);
  const quat = useMemo(() => new THREE.Quaternion(), []);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  useFrame((_, delta) => {
    time.current += delta;
    computeJoints(time.current, positions);

    for (let i = 0; i < JOINT_COUNT; i++) {
      jointRefs.current[i]?.position.copy(positions[i]);
    }
    // Links are unit-height cylinders, stretched via scale.y and re-oriented
    // via quaternion each frame -- geometry itself never changes, so there's
    // no per-frame allocation/disposal (which is what causes hitching).
    for (let i = 0; i < LINK_COUNT; i++) {
      const a = positions[i];
      const b = positions[i + 1];
      dir.subVectors(b, a);
      const length = dir.length();
      mid.addVectors(a, b).multiplyScalar(0.5);
      quat.setFromUnitVectors(up, dir.clone().normalize());
      const link = linkRefs.current[i];
      if (link) {
        link.position.copy(mid);
        link.quaternion.copy(quat);
        link.scale.set(1, length, 1);
      }
    }
  });

  return (
    <group>
      {BASE_JOINTS.map((_, i) => {
        const color = lerpColor(i / (JOINT_COUNT - 1));
        const size = i === JOINT_COUNT - 1 ? 0.22 : 0.15;
        return (
          <mesh key={`joint-${i}`} ref={(el) => { jointRefs.current[i] = el; }}>
            <icosahedronGeometry args={[size, 1]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.9}
              wireframe
              transparent
              opacity={0.95}
            />
          </mesh>
        );
      })}
      {Array.from({ length: LINK_COUNT }).map((_, i) => {
        const color = lerpColor((i + 0.5) / (JOINT_COUNT - 1));
        return (
          <mesh key={`link-${i}`} ref={(el) => { linkRefs.current[i] = el; }}>
            <cylinderGeometry args={[0.045, 0.045, 1, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={0.85} />
          </mesh>
        );
      })}
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 140;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#4CC9F0" size={0.018} transparent opacity={0.45} sizeAttenuation />
    </points>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    pointer.current.x = state.pointer.x;
    pointer.current.y = state.pointer.y;
    if (groupRef.current) {
      const targetY = 0.5 + pointer.current.x * 0.5;
      const targetX = pointer.current.y * 0.18;
      // Exponential damping normalized to elapsed time, not frame count --
      // converges at the same real-world speed whether frames are arriving
      // at 60fps or in irregular bursts (e.g. during scroll-induced jank),
      // instead of visibly jumping when frame timing is uneven.
      const damp = 1 - Math.exp(-4 * delta);
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * damp;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * damp;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={25} color="#4CC9F0" />
      <pointLight position={[-3, -2, 2]} intensity={15} color="#8B7CFF" />
      <group ref={groupRef} position={[-0.3, -0.3, 0]}>
        <ArmChain />
      </group>
      <Particles />
    </>
  );
}

export default function ArmScene() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop="always"
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.4, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
