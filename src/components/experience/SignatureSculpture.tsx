
"use client";

import Image from "next/image";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";

function ChromeSculpture() {
  const group = useRef<THREE.Group>(null);
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      state.pointer.x * 0.4,
      2,
      delta
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.25,
      2,
      delta
    );

    if (outer.current) {
      outer.current.rotation.z += delta * 0.045;
    }

    if (inner.current) {
      inner.current.rotation.y -= delta * 0.09;
    }
  });

  return (
    <group ref={group} scale={1.18}>
      {/* Sculptural liquid-chrome form */}
      <mesh ref={outer} rotation={[0.35, 0.15, 0.2]}>
        <torusKnotGeometry args={[1.35, 0.42, 260, 40, 2, 5]} />
        <meshPhysicalMaterial
          color="#c6d8e0"
          metalness={1}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={2.8}
        />
      </mesh>

      {/* Glass-like internal structure */}
      <mesh ref={inner} scale={0.85}>
        <icosahedronGeometry args={[1.1, 5]} />
        <MeshTransmissionMaterial
          color="#7ad9ec"
          transmission={1}
          thickness={1.5}
          roughness={0.08}
          ior={1.4}
          chromaticAberration={0.12}
          backside
        />
      </mesh>

      {/* Reflective lighting */}
      <pointLight
        position={[3, 2, 3]}
        intensity={30}
        distance={9}
        color="#8deaff"
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={20}
        distance={8}
        color="#a78bfa"
      />
    </group>
  );
}

export default function SignatureSculpture() {
  return (
    <div className="relative h-full min-h-[500px] w-full overflow-hidden">

      {/* Atmospheric glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(56,189,248,0.10),transparent_65%)]" />

      {/* Interactive 3D scene */}
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={1.4} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={5}
          color="#ffffff"
        />

        <directionalLight
          position={[-4, -2, 2]}
          intensity={3}
          color="#8b5cf6"
        />

        <Environment preset="city" />

        <Float
          speed={0.8}
          rotationIntensity={0.08}
          floatIntensity={0.3}
        >
          <ChromeSculpture />
        </Float>
      </Canvas>

      {/* Original INTELLLX brand identity */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-[#08090b]/55 shadow-[0_0_90px_rgba(0,0,0,0.65)] backdrop-blur-md sm:h-48 sm:w-48">
          <Image
            src="/images/logo/Intelllxherologo.png"
            alt="INTELLLX original logo"
            width={190}
            height={190}
            priority
            className="h-full w-full object-contain drop-shadow-[0_0_30px_rgba(103,232,249,0.25)]"
          />
        </div>
      </div>
    </div>
  );
}
