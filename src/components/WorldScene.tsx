"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Network, buildNetwork, getGlow, mulberry32 } from "./Network";

// One continuous world: the camera flies forward through one "station" per page section.
const STEP = 14;
const IDS = ["home", "about", "skills", "projects", "esports", "services", "contact"];
const COLORS = ["#22d3ee", "#bfe3ff", "#14b8a6", "#22d3ee", "#14b8a6", "#bfe3ff", "#22d3ee"].map((c) => new THREE.Color(c));
const STATION_X = [0.5, -0.45, 0, 0, 0.45, 0, 0.45]; // fraction of half-width; keeps objects off the text
type Vec3 = [number, number, number];

function Env() {
  const gl = useThree((s) => s.gl);
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return texture;
  }, [gl]);
  return <primitive object={env} attach="environment" />;
}

const Chrome = () => <meshStandardMaterial color="#cfd8e3" metalness={1} roughness={0.16} flatShading envMapIntensity={1.2} />;
const Additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending } as const;

function Solid({ kind, size = 0.75, pos, speed = 0.3 }: { kind: "dodeca" | "icosa" | "octa" | "tetra"; size?: number; pos: Vec3; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y += dt * speed;
    g.rotation.x += dt * speed * 0.4;
    g.position.y = pos[1] + Math.sin(s.clock.elapsedTime * 0.7 + pos[0]) * 0.1;
  });
  const geo =
    kind === "dodeca" ? <dodecahedronGeometry args={[size]} /> :
    kind === "icosa" ? <icosahedronGeometry args={[size, 0]} /> :
    kind === "octa" ? <octahedronGeometry args={[size]} /> : <tetrahedronGeometry args={[size]} />;
  return (
    <group ref={ref} position={pos}>
      <mesh>{geo}<Chrome /></mesh>
      <mesh scale={1.35}>{geo}<meshBasicMaterial wireframe color="#bfe3ff" transparent opacity={0.16} /></mesh>
    </group>
  );
}

function Gyro({ pos }: { pos: Vec3 }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.4;
    ref.current.rotation.x += dt * 0.2;
  });
  const rots: Vec3[] = [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]];
  return (
    <group ref={ref} position={pos}>
      {rots.map((r, i) => (
        <mesh key={i} rotation={r}>
          <torusGeometry args={[0.75, 0.012, 8, 64]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function Cluster({ pos, seed }: { pos: Vec3; seed: number }) {
  const net = useMemo(() => buildNetwork(12, 0.55, seed), [seed]);
  const glow = useMemo(() => getGlow(), []);
  return (
    <group position={pos}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[net.linePos, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#22d3ee" opacity={0.3} {...Additive} />
      </lineSegments>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[net.nodePos, 3]} /></bufferGeometry>
        <pointsMaterial map={glow} size={0.22} color="#bfe3ff" sizeAttenuation {...Additive} />
      </points>
    </group>
  );
}

function AboutStation() {
  const ref = useRef<THREE.Group>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(2.2, 2.8)), []);
  useEffect(() => () => edges.dispose(), [edges]);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.3) * 0.35;
  });
  return (
    <group ref={ref}>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[i * 0.35 - 0.35, 0, -i * 0.7]}>
          <lineSegments geometry={edges}><lineBasicMaterial color="#bfe3ff" transparent opacity={0.35 - i * 0.08} /></lineSegments>
          <mesh>
            <planeGeometry args={[2.2, 2.8]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.035} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <Solid kind="octa" size={0.35} pos={[0, 0, 0.4]} speed={0.5} />
    </group>
  );
}

function SkillsStation() {
  const ref = useRef<THREE.Group>(null);
  const centers: Vec3[] = [[-1.5, 0.9, 0], [1.5, 0.9, 0], [0, -1.0, 0.4]];
  const links = useMemo(() => new Float32Array([...centers[0], ...centers[1], ...centers[1], ...centers[2], ...centers[2], ...centers[0]]), []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.12;
  });
  return (
    <group ref={ref}>
      {centers.map((c, i) => <Cluster key={i} pos={c} seed={30 + i} />)}
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[links, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#22d3ee" opacity={0.3} {...Additive} />
      </lineSegments>
    </group>
  );
}

function EsportsStation() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    ref.current?.children.forEach((c, i) => {
      c.rotation.z += dt * (0.15 + i * 0.05) * (i % 2 ? -1 : 1);
    });
  });
  return (
    <group ref={ref}>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[0, 0, -i * 0.6]} rotation={[0, 0, i]}>
          <torusGeometry args={[1.0 + i * 0.28, 0.014, 6, 6]} />
          <meshBasicMaterial color={i % 2 ? "#14b8a6" : "#bfe3ff"} transparent opacity={0.55 - i * 0.05} />
        </mesh>
      ))}
    </group>
  );
}

function ContactStation() {
  const orbit = useRef<THREE.Group>(null);
  const glow = useMemo(() => getGlow(), []);
  const sats = useMemo(() => {
    const a = new Float32Array(18);
    for (let i = 0; i < 6; i++) {
      const t = (i / 6) * Math.PI * 2;
      a[i * 3] = Math.cos(t) * 1.4;
      a[i * 3 + 2] = Math.sin(t) * 1.4;
    }
    return a;
  }, []);
  useFrame((_, dt) => {
    if (orbit.current) orbit.current.rotation.y += dt * 0.35;
  });
  return (
    <group>
      <mesh><icosahedronGeometry args={[0.5, 1]} /><Chrome /></mesh>
      <group ref={orbit} rotation={[0.5, 0, 0.2]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.4, 0.01, 8, 96]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} />
        </mesh>
        <points>
          <bufferGeometry><bufferAttribute attach="attributes-position" args={[sats, 3]} /></bufferGeometry>
          <pointsMaterial map={glow} size={0.25} color="#ffffff" sizeAttenuation {...Additive} />
        </points>
      </group>
    </group>
  );
}

function Dust({ lite }: { lite: boolean }) {
  const pos = useMemo(() => {
    const r = mulberry32(21);
    const n = lite ? 350 : 900;
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      a[i * 3] = (r() - 0.5) * 18;
      a[i * 3 + 1] = (r() - 0.5) * 10;
      a[i * 3 + 2] = 8 - r() * (6 * STEP + 14);
    }
    return a;
  }, [lite]);
  return (
    <points frustumCulled={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial size={0.035} color="#8fb8d4" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Station({ k, uRef, children }: { k: number; uRef: RefObject<number>; children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const size = useThree((s) => s.size);
  const halfW = 6 * Math.tan(THREE.MathUtils.degToRad(20)) * (size.width / size.height);
  const scale = Math.min(0.8, (2 * halfW) / 5);
  useFrame(() => {
    if (g.current) g.current.visible = Math.abs(k - uRef.current) < 1.6; // skip drawing far stations
  });
  return (
    <group ref={g} position={[STATION_X[k] * halfW, 0, -k * STEP]} scale={scale}>
      {children}
    </group>
  );
}

function segmentOf(c: number[], y: number) {
  let i = 0;
  while (i < c.length - 2 && y > c[i + 1]) i++;
  return i;
}

function Rig({ uRef }: { uRef: RefObject<number> }) {
  const lights = useRef<THREE.Group>(null);
  const point = useRef<THREE.PointLight>(null);
  const centers = useRef<number[]>([]);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const measure = () => {
      centers.current = IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top + window.scrollY + r.height / 2;
      });
    };
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useFrame((state, dt) => {
    const c = centers.current;
    if (c.length < 2) return;
    const y = window.scrollY + window.innerHeight / 2;
    const i = segmentOf(c, y);
    const f = THREE.MathUtils.clamp((y - c[i]) / (c[i + 1] - c[i]), 0, 1);
    const s = f * f * (3 - 2 * f);
    uRef.current = i + s;
    const cam = state.camera;
    cam.position.z = THREE.MathUtils.damp(cam.position.z, 5.6 - uRef.current * STEP, 6, dt);
    cam.position.x = THREE.MathUtils.damp(cam.position.x, pointer.current.x * 0.35, 3, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, -pointer.current.y * 0.2, 3, dt);
    cam.lookAt(cam.position.x * 0.3, cam.position.y * 0.3, cam.position.z - 5.6);
    if (lights.current) lights.current.position.z = cam.position.z;
    point.current?.color.copy(COLORS[i]).lerp(COLORS[i + 1], s); // lighting shifts from section to section
  });
  return (
    <group ref={lights}>
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#bfe3ff" />
      <pointLight ref={point} position={[-4, 2, 3]} intensity={40} color="#22d3ee" />
    </group>
  );
}

export default function WorldScene({ lite, active, onLost }: { lite: boolean; active: boolean; onLost: () => void }) {
  const uRef = useRef(0);
  return (
    <Canvas
      className="!pointer-events-none"
      frameloop={active ? "always" : "never"}
      dpr={lite ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 5.6], fov: 40 }}
      gl={{ antialias: !lite, powerPreference: "high-performance", alpha: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onLost();
        });
      }}
    >
      <fog attach="fog" args={["#050607", 7, 20]} />
      <Env />
      <Rig uRef={uRef} />
      <Dust lite={lite} />
      <Station k={0} uRef={uRef}><Network lite={lite} /></Station>
      <Station k={1} uRef={uRef}><AboutStation /></Station>
      <Station k={2} uRef={uRef}><SkillsStation /></Station>
      <Station k={3} uRef={uRef}>
        <Solid kind="dodeca" pos={[-1.8, 0.3, 0]} speed={0.3} />
        <Solid kind="icosa" pos={[0, -0.4, -0.8]} speed={0.25} />
        <Solid kind="octa" pos={[1.8, 0.3, 0]} speed={0.35} />
      </Station>
      <Station k={4} uRef={uRef}><EsportsStation /></Station>
      <Station k={5} uRef={uRef}>
        <Solid kind="icosa" size={0.65} pos={[-1.9, 0, 0]} speed={0.35} />
        <Gyro pos={[0, 0, 0]} />
        <Solid kind="tetra" size={0.8} pos={[1.9, 0, 0]} speed={0.3} />
      </Station>
      <Station k={6} uRef={uRef}><ContactStation /></Station>
    </Canvas>
  );
}
