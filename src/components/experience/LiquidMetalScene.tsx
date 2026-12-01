
"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function LiquidRibbon({
  side,
}: {
  side: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useRef<THREE.PlaneGeometry>(null);

  useFrame(({ clock, pointer }) => {
    if (!geometry.current || !mesh.current) return;

    const time = clock.getElapsedTime() * 0.35;
    const position = geometry.current.attributes.position;

    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);

      const wave =
        Math.sin(x * 0.65 + time + side) * 0.65 +
        Math.cos(x * 1.1 + y * 0.8 - time * 0.7) * 0.3;

      const fold =
        Math.sin(y * 1.5 + x * 0.4 + time) * 0.22;

      position.setZ(i, wave + fold);
    }

    position.needsUpdate = true;
    geometry.current.computeVertexNormals();

    mesh.current.rotation.z = THREE.MathUtils.lerp(
      mesh.current.rotation.z,
      side * 0.28 + pointer.x * 0.025,
      0.025
    );

    mesh.current.rotation.x = THREE.MathUtils.lerp(
      mesh.current.rotation.x,
      -0.3 + pointer.y * 0.04,
      0.025
    );
  });

  return (
    <mesh
      ref={mesh}
      position={[side * 4.8, -2.9, -1.5]}
      rotation={[-0.3, side * 0.15, side * 0.28]}
    >
      <planeGeometry
        ref={geometry}
        args={[13, 3.6, 110, 40]}
      />

      <meshPhysicalMaterial
        color="#17202b"
        metalness={1}
        roughness={0.2}
        clearcoat={1}
        clearcoatRoughness={0.12}
        envMapIntensity={1.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function StudioLighting() {
  return (
    <Environment resolution={256}>
      <Lightformer
        form="rect"
        intensity={4}
        color="#c9f6ff"
        position={[-5, 5, 4]}
        scale={[10, 1.5, 1]}
        target={[0, 0, 0]}
      />

      <Lightformer
        form="rect"
        intensity={3}
        color="#008cbd"
        position={[-7, 0, 2]}
        scale={[3, 8, 1]}
        target={[0, 0, 0]}
      />

      <Lightformer
        form="rect"
        intensity={3}
        color="#a345cf"
        position={[7, 1, 3]}
        scale={[3, 8, 1]}
        target={[0, 0, 0]}
      />

      <Lightformer
        form="rect"
        intensity={2}
        color="#ffffff"
        position={[0, -5, 4]}
        scale={[12, 0.5, 1]}
        target={[0, 0, 0]}
      />
    </Environment>
  );
}

function MetalEnvironment() {
  return (
    <>
      <StudioLighting />
      <LiquidRibbon side={-1} />
      <LiquidRibbon side={1} />
    </>
  );
}

export default function LiquidMetalScene() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function checkSupport() {
      try {
        const canvas = document.createElement("canvas");

        const supported = Boolean(
          canvas.getContext("webgl2")
        );

        setEnabled(supported && !motion.matches);
      } catch {
        setEnabled(false);
      }
    }

    checkSupport();

    motion.addEventListener("change", checkSupport);

    return () => {
      motion.removeEventListener("change", checkSupport);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="liquid-metal-environment"
    >
      {enabled && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{
            position: [0, 0, 11],
            fov: 45,
          }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
          }}
          fallback={null}
        >
          <Suspense fallback={null}>
            <MetalEnvironment />
          </Suspense>
        </Canvas>
      )}

      <style jsx>{`
        .liquid-metal-environment {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background:
            radial-gradient(
              ellipse at 0% 85%,
              rgba(0, 135, 165, 0.13),
              transparent 50%
            ),
            radial-gradient(
              ellipse at 100% 85%,
              rgba(142, 43, 180, 0.13),
              transparent 50%
            );
          mask-image: linear-gradient(
            to bottom,
            transparent 5%,
            black 40%,
            black 85%,
            transparent 100%
          );
        }
      `}</style>
    </div>
  );
}
