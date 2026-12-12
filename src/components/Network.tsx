"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Nodes on an irregular sphere, each linked to its nearest neighbours.
export function buildNetwork(n: number, R = 2.1, seed = 7) {
  const rand = mulberry32(seed);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const a = golden * i;
    pts.push(new THREE.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad).multiplyScalar(R * (0.92 + rand() * 0.16)));
  }
  const nodePos = new Float32Array(n * 3);
  pts.forEach((v, i) => v.toArray(nodePos, i * 3));
  const link = Math.sqrt((4 * Math.PI * R * R) / n) * 1.4;
  const edges: [number, number][] = [];
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) if (pts[i].distanceTo(pts[j]) < link) edges.push([i, j]);
  const linePos = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], k) => {
    pts[a].toArray(linePos, k * 6);
    pts[b].toArray(linePos, k * 6 + 3);
  });
  return { pts, nodePos, edges, linePos };
}

let glowTex: THREE.CanvasTexture | null = null;
export function getGlow() {
  if (!glowTex) {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(34,211,238,0.75)");
    g.addColorStop(1, "rgba(34,211,238,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    glowTex = new THREE.CanvasTexture(c);
  }
  return glowTex;
}

export function Network({ lite }: { lite: boolean }) {
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pulses = useRef<THREE.Points>(null);
  const pulseState = useRef<{ e: number; t: number }[]>([]);
  const pointer = useRef({ x: 0, y: 0 });
  const PULSES = lite ? 0 : 14;
  const net = useMemo(() => buildNetwork(lite ? 40 : 72), [lite]);
  const glow = useMemo(() => getGlow(), []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const { x: px, y: py } = pointer.current;
    const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
    const r = root.current;
    if (r) {
      r.rotation.y = THREE.MathUtils.damp(r.rotation.y, t * 0.08 + px * 0.5 + p * 1.4, 3, dt);
      r.rotation.x = THREE.MathUtils.damp(r.rotation.x, py * 0.3 + p * 0.3, 3, dt);
      r.position.y = Math.sin(t * 0.6) * 0.08;
    }
    if (inner.current) inner.current.rotation.y -= dt * 0.25;
    if (ring.current) {
      const y = (((t % 7) / 7) * 2 - 1) * 2.5; // scan sweep, artistic only
      ring.current.position.y = y;
      (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.6 * (1 - Math.abs(y) / 2.5);
    }
    if (pulses.current && PULSES) {
      const s = pulseState.current;
      if (s.length === 0) for (let i = 0; i < PULSES; i++) s.push({ e: (i * 11) % net.edges.length, t: i / PULSES });
      const arr = pulses.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < PULSES; i++) {
        const d = s[i];
        d.t += dt * 0.4;
        if (d.t >= 1) {
          d.t = 0;
          d.e = Math.floor(Math.random() * net.edges.length);
        }
        const A = net.pts[net.edges[d.e][0]];
        const B = net.pts[net.edges[d.e][1]];
        arr[i * 3] = A.x + (B.x - A.x) * d.t;
        arr[i * 3 + 1] = A.y + (B.y - A.y) * d.t;
        arr[i * 3 + 2] = A.z + (B.z - A.z) * d.t;
      }
      pulses.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={root}>
      <mesh>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color="#cfd8e3" metalness={1} roughness={0.16} flatShading envMapIntensity={1.2} />
      </mesh>
      <group ref={inner}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial wireframe color="#bfe3ff" transparent opacity={0.16} />
        </mesh>
      </group>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.22} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.nodePos, 3]} />
        </bufferGeometry>
        <pointsMaterial map={glow} size={0.3} color="#bfe3ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
      {PULSES > 0 && (
        <points ref={pulses}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[new Float32Array(PULSES * 3), 3]} />
          </bufferGeometry>
          <pointsMaterial map={glow} size={0.22} color="#ffffff" transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
        </points>
      )}
      {!lite && (
        <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.35, 0.006, 8, 160]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      )}
    </group>
  );
}
