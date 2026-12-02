import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

function Character({ pointer, scroll }) {
  const root = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = pointer.current;

    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y, p.x * 0.28 + Math.sin(t * 0.45) * 0.025, 4, state.clock.getDelta()
      );
      root.current.position.y = -1.1 + Math.sin(t * 1.25) * 0.035 - scroll.current * 0.22;
      root.current.scale.setScalar(1 - scroll.current * 0.08);
    }
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, p.x * 0.42, 5, state.clock.getDelta());
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -p.y * 0.16, 5, state.clock.getDelta());
    }
    if (leftArm.current) leftArm.current.rotation.z = Math.sin(t * 1.1) * 0.018;
    if (rightArm.current) rightArm.current.rotation.z = -Math.sin(t * 1.1) * 0.018;
  });

  const skin = "#ad795f";
  const suit = "#111b2a";
  const cyan = "#45c7ff";

  return (
    <group ref={root} position={[0, -1.1, 0]}>
      {/* Stylised placeholder avatar. Replace with a personalised rigged GLB when available. */}
      <mesh position={[0, 1.62, 0]} castShadow>
        <capsuleGeometry args={[0.39, 0.76, 8, 18]} />
        <meshStandardMaterial color={suit} metalness={0.48} roughness={0.34} />
      </mesh>
      <mesh position={[0, 1.66, 0.37]}>
        <boxGeometry args={[0.035, 0.63, 0.018]} />
        <meshStandardMaterial color={cyan} emissive={cyan} emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[0, 2.22, 0]}>
        <cylinderGeometry args={[0.11, 0.12, 0.22, 18]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <group ref={head} position={[0, 2.58, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.285, 32, 32]} />
          <meshStandardMaterial color={skin} roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.17, -0.02]}>
          <sphereGeometry args={[0.29, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color="#10131b" roughness={0.82} />
        </mesh>
        {[-0.105, 0.105].map((x) => (
          <mesh key={x} position={[x, 0.015, 0.26]}>
            <sphereGeometry args={[0.022, 16, 16]} />
            <meshStandardMaterial color="#e9f8ff" emissive="#45c7ff" emissiveIntensity={0.35} />
          </mesh>
        ))}
        <mesh position={[0, -0.055, 0.276]}>
          <coneGeometry args={[0.032, 0.075, 8]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>

      <group ref={leftArm} position={[-0.47, 1.91, 0]}>
        <mesh position={[0, -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.105, 0.64, 6, 12]} />
          <meshStandardMaterial color={suit} metalness={0.35} />
        </mesh>
        <mesh position={[0, -0.77, 0]}>
          <sphereGeometry args={[0.105, 16, 16]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.47, 1.91, 0]}>
        <mesh position={[0, -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.105, 0.64, 6, 12]} />
          <meshStandardMaterial color={suit} metalness={0.35} />
        </mesh>
        <mesh position={[0, -0.77, 0]}>
          <sphereGeometry args={[0.105, 16, 16]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>

      {[-0.19, 0.19].map((x) => (
        <group key={x} position={[x, 0.82, 0]}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <capsuleGeometry args={[0.16, 0.68, 8, 12]} />
            <meshStandardMaterial color="#111a27" roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.76, 0.07]}>
            <boxGeometry args={[0.27, 0.15, 0.43]} />
            <meshStandardMaterial color="#05080d" />
          </mesh>
          <mesh position={[0, -0.76, 0.29]}>
            <boxGeometry args={[0.12, 0.018, 0.018]} />
            <meshStandardMaterial color={cyan} emissive={cyan} emissiveIntensity={1.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function OrbitRing() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.11;
      ref.current.rotation.x = 0.45 + Math.sin(state.clock.elapsedTime * 0.25) * 0.06;
    }
  });
  return (
    <mesh ref={ref} position={[0, 1.45, -1.25]}>
      <torusGeometry args={[1.7, 0.008, 12, 140]} />
      <meshStandardMaterial color="#45c7ff" emissive="#168bff" emissiveIntensity={1.8} />
    </mesh>
  );
}

function Particles() {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 13;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.012;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={positions.length / 3} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#8bd8ff" size={0.022} transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

function CameraRig({ pointer, scroll }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const p = pointer.current;
    const s = scroll.current;
    target.set(p.x * 0.38, 0.65 + p.y * 0.16 + s * 0.2, 7 - s * 0.48);
    camera.position.lerp(target, 0.035);
    camera.lookAt(p.x * 0.1, s * 0.14, 0);
  });
  return null;
}

function Scene({ pointer, scroll }) {
  return (
    <>
      <CameraRig pointer={pointer} scroll={scroll} />
      <ambientLight intensity={0.75} />
      <spotLight position={[3, 6, 5]} intensity={85} angle={0.45} penumbra={1} color="#d9f2ff" />
      <pointLight position={[-3, 2, 1]} intensity={28} color="#087bff" />
      <pointLight position={[3, 1, -2]} intensity={22} color="#9333ea" />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
      <Stars radius={55} depth={35} count={1100} factor={2.5} saturation={0} fade />
      <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.18}>
        <OrbitRing />
      </Float>
      <Character pointer={pointer} scroll={scroll} />
      <Particles />
      <ContactShadows position={[0, -1.25, 0]} opacity={0.55} scale={6} blur={2.5} />
    </>
  );
}

export default function HeroScene({ pointer, scroll }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.65, 7], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene pointer={pointer} scroll={scroll} />
    </Canvas>
  );
}