
"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function makeRibbonShape() {
  const shape = new THREE.Shape();

  // Outer arch of the INTELLLX symbol
  shape.moveTo(-1.65, -0.55);
  shape.bezierCurveTo(-1.85, -0.55, -1.9, -0.25, -1.78, 0.2);
  shape.bezierCurveTo(-1.52, 1.25, -0.9, 1.85, -0.15, 1.85);
  shape.bezierCurveTo(0.65, 1.85, 1.15, 1.15, 1.65, 0.1);
  shape.bezierCurveTo(1.9, -0.45, 1.75, -0.7, 1.5, -0.7);

  // Inner return of the ribbon
  shape.bezierCurveTo(1.2, -0.7, 1.05, -0.25, 0.8, 0.2);
  shape.bezierCurveTo(0.45, 0.85, 0.1, 1.05, -0.2, 1.05);
  shape.bezierCurveTo(-0.6, 1.05, -0.85, 0.65, -1.05, 0.05);
  shape.bezierCurveTo(-1.25, -0.55, -1.4, -0.75, -1.65, -0.55);

  shape.closePath();
  return shape;
}

function makeLowerSymbol() {
  const shape = new THREE.Shape();

  shape.moveTo(-0.2, -0.75);
  shape.bezierCurveTo(-0.2, -1.15, -0.2, -1.55, 0.05, -1.72);
  shape.bezierCurveTo(0.35, -1.95, 0.75, -1.8, 1.1, -1.45);
  shape.bezierCurveTo(0.85, -1.95, 0.35, -2.15, -0.05, -2.02);
  shape.bezierCurveTo(-0.55, -1.85, -0.55, -1.3, -0.55, -0.75);
  shape.closePath();

  return shape;
}

function Monogram() {
  const group = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const settings = {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.07,
      bevelSegments: 5,
      curveSegments: 48,
      steps: 1,
    };

    const upper = new THREE.ExtrudeGeometry(
      makeRibbonShape(),
      settings
    );

    const lower = new THREE.ExtrudeGeometry(
      makeLowerSymbol(),
      settings
    );

    upper.center();
    lower.computeVertexNormals();

    return { upper, lower };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      state.pointer.x * 0.3,
      2,
      delta
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.2,
      2,
      delta
    );
  });

  return (
    <group ref={group} scale={1.05}>
      {/* Main sculpted arch */}
      <mesh geometry={geometries.upper} position={[0, 0.45, 0]}>
        <meshPhysicalMaterial
          color="#18cfe5"
          metalness={0.65}
          roughness={0.13}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={2}
        />
      </mesh>

      {/* Violet reflective accent */}
      <mesh
        geometry={geometries.upper}
        position={[0.045, 0.45, -0.12]}
        scale={[0.985, 0.985, 1]}
      >
        <meshPhysicalMaterial
          color="#b935d9"
          metalness={0.85}
          roughness={0.16}
        />
      </mesh>

      {/* Lower signature stroke */}
      <mesh geometry={geometries.lower} position={[0, 0, 0.1]}>
        <meshPhysicalMaterial
          color="#a63ed7"
          metalness={0.7}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Central accent */}
      <mesh position={[-0.25, -0.4, 0.25]}>
        <sphereGeometry args={[0.2, 48, 48]} />
        <meshPhysicalMaterial
          color="#26d9e6"
          metalness={0.6}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>
    </group>
  );
}

export default function IntelllxMonogram3D() {
  return (
    <div
      className="relative h-full min-h-[500px] w-full"
      role="img"
      aria-label="Interactive dimensional INTELLLX monogram"
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[4, 5, 6]}
          intensity={5}
          color="#ffffff"
        />

        <directionalLight
          position={[-4, -2, 3]}
          intensity={4}
          color="#c05cff"
        />

        <pointLight
          position={[2, 1, 4]}
          intensity={20}
          color="#42e8ff"
          distance={10}
        />

        <Environment preset="city" />

        <Float
          speed={0.65}
          rotationIntensity={0.06}
          floatIntensity={0.25}
        >
          <Monogram />
        </Float>
      </Canvas>
    </div>
  );
}
