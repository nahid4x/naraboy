"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Generated studio lighting for chrome reflections: no HDR download, no extra network request.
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

function Core({ lite }: { lite: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.current.x * 0.5, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.3, 3, dt);
    g.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
    if (ring.current) ring.current.rotation.z += dt * 0.12;
  });

  const offsetX = viewport.width * 0.24;
  const scale = Math.min(0.8, viewport.width / 5);

  return (
    <group ref={group} position={[offsetX, 0, 0]} scale={scale}>
      <mesh>
        <icosahedronGeometry args={[1.25, lite ? 1 : 2]} />
        <meshStandardMaterial color="#cfd8e3" metalness={1} roughness={0.16} flatShading envMapIntensity={1.2} />
      </mesh>
      {!lite && (
        <mesh ref={ring} rotation={[Math.PI / 2.3, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.012, 12, 160]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
        </mesh>
      )}
    </group>
  );
}

export default function HeroScene({
  lite,
  active,
  onLost,
}: {
  lite: boolean;
  active: boolean;
  onLost: () => void;
}) {
  return (
    <Canvas
      className="!pointer-events-none"
      frameloop={active ? "always" : "never"}
      dpr={lite ? 1 : [1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      gl={{ antialias: !lite, powerPreference: "high-performance", alpha: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onLost();
        });
      }}
    >
      <Env />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#bfe3ff" />
      <pointLight position={[-4, 2, 3]} intensity={40} color="#22d3ee" />
      <Core lite={lite} />
    </Canvas>
  );
}
