import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Icosahedron, Sphere } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function NetworkObject() {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    pointer.current.x = state.pointer.x;
    pointer.current.y = state.pointer.y;
    if (!group.current) return;
    group.current.rotation.y += delta * 0.16;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.current.y * -0.28,
      0.05,
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      pointer.current.x * 0.18,
      0.05,
    );
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.12;
  });

  const scale = Math.min(1.15, viewport.width / 5.2);

  return (
    <group ref={group} scale={scale}>
      <Icosahedron args={[1.55, 1]}>
        <meshBasicMaterial color="#2E8BFF" wireframe transparent opacity={0.75} />
      </Icosahedron>
      <Icosahedron args={[1.1, 0]}>
        <meshStandardMaterial
          color="#0f1830"
          emissive="#1b3f7a"
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.6}
          transparent
          opacity={0.85}
        />
      </Icosahedron>
      <Nodes />
      <Sphere args={[2.2, 24, 24]}>
        <meshBasicMaterial color="#38e0d0" wireframe transparent opacity={0.09} />
      </Sphere>
    </group>
  );
}

function Nodes() {
  const geometry = new THREE.IcosahedronGeometry(1.55, 1);
  const positions = geometry.attributes["position"] as THREE.BufferAttribute;
  const seen = new Set<string>();
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < positions.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(positions, i);
    const key = `${v.x.toFixed(3)}|${v.y.toFixed(3)}|${v.z.toFixed(3)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    points.push(v);
  }

  return (
    <group>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color={i % 4 === 0 ? "#38e0d0" : "#7db6ff"} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 45 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 4]} intensity={40} color="#2E8BFF" />
      <pointLight position={[-4, -2, 2]} intensity={20} color="#38e0d0" />
      <NetworkObject />
    </Canvas>
  );
}
