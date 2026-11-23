"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Float, Text3D, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { StudioLighting } from "./StudioLighting";
import type { ThemeMode } from "@/hooks/useTheme";

// ============================================================================
// OPTIONAL CUSTOM .GLB MODEL CONFIGURATION FOR TECH STACK
// ============================================================================
// Drop an optimized (< 1.5 MB, Draco/meshopt compressed) model at:
//   /public/models/tech-cluster.glb
// Then flip `USE_CUSTOM_TECH_GLB` to `true`.
const USE_CUSTOM_TECH_GLB = false;
const TECH_GLB_PATH = "/models/tech-cluster.glb";

function CustomTechClusterGLB({ theme }: { theme: ThemeMode }) {
  const { scene } = useGLTF(TECH_GLB_PATH);
  const isLight = theme === "light";

  React.useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: isLight ? "#1a1a1a" : "#eaeaea",
          metalness: 0.8,
          roughness: 0.25,
        });
      }
    });
  }, [scene, isLight]);

  return <primitive object={scene} scale={1.2} />;
}

function ProceduralTechCluster({ theme }: { theme: ThemeMode }) {
  const clusterRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const isLight = theme === "light";

  const primaryColor = isLight ? "#171717" : "#f5f5f5";
  const secondaryColor = isLight ? "#4a4a4a" : "#9a9a9a";
  const chromeColor = isLight ? "#2b2b2b" : "#dcdcdc";

  useFrame((state, delta) => {
    if (clusterRef.current) {
      clusterRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.28;
      clusterRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.25) * 0.12;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.35;
      knotRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group ref={clusterRef}>
      {USE_CUSTOM_TECH_GLB ? (
        <CustomTechClusterGLB theme={theme} />
      ) : (
        <>
          {/* Center Extruded 3D Typography ("AI") via @react-three/drei <Text3D> */}
          <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.6}>
            <Center position={[0, 0.05, 0]}>
              <Text3D
                font="/fonts/tech_mono.typeface.json"
                size={0.72}
                height={0.18}
                curveSegments={8}
                bevelEnabled
                bevelThickness={0.02}
                bevelSize={0.015}
                bevelSegments={3}
              >
                AI
                <meshStandardMaterial
                  color={primaryColor}
                  metalness={0.88}
                  roughness={0.16}
                />
              </Text3D>
            </Center>
          </Float>

          {/* Left Drifting Torus Knot */}
          <Float speed={2.1} rotationIntensity={0.65} floatIntensity={0.85}>
            <mesh ref={knotRef} position={[-2.1, 0.25, -0.3]} scale={0.52}>
              <torusKnotGeometry args={[0.75, 0.22, 96, 16]} />
              <meshStandardMaterial
                color={chromeColor}
                metalness={0.92}
                roughness={0.14}
              />
            </mesh>
          </Float>

          {/* Right Drifting Wireframe Octahedron */}
          <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.7}>
            <mesh position={[2.15, -0.15, -0.2]} rotation={[0.4, 0.6, 0]}>
              <octahedronGeometry args={[0.68, 0]} />
              <meshStandardMaterial
                color={primaryColor}
                wireframe
                transparent
                opacity={0.55}
              />
            </mesh>
            <mesh position={[2.15, -0.15, -0.2]} rotation={[0.4, 0.6, 0]} scale={0.58}>
              <octahedronGeometry args={[0.68, 0]} />
              <meshStandardMaterial
                color={secondaryColor}
                metalness={0.75}
                roughness={0.28}
              />
            </mesh>
          </Float>

          {/* Floating Secondary 3D Glyph "TS" */}
          <Float speed={1.9} rotationIntensity={0.45} floatIntensity={0.65}>
            <Center position={[-1.1, -0.58, 0.35]} rotation={[0, 0.25, 0]}>
              <Text3D
                font="/fonts/tech_mono.typeface.json"
                size={0.34}
                height={0.09}
                curveSegments={6}
              >
                TS
                <meshStandardMaterial
                  color={secondaryColor}
                  metalness={0.7}
                  roughness={0.3}
                />
              </Text3D>
            </Center>
          </Float>

          {/* Floating Secondary 3D Glyph "3D" */}
          <Float speed={2.3} rotationIntensity={0.5} floatIntensity={0.75}>
            <Center position={[1.18, 0.56, 0.25]} rotation={[0, -0.28, 0]}>
              <Text3D
                font="/fonts/tech_mono.typeface.json"
                size={0.34}
                height={0.09}
                curveSegments={6}
              >
                3D
                <meshStandardMaterial
                  color={secondaryColor}
                  metalness={0.7}
                  roughness={0.3}
                />
              </Text3D>
            </Center>
          </Float>
        </>
      )}
    </group>
  );
}

export interface TechClusterSceneProps {
  theme: ThemeMode;
  active: boolean;
}

export default function TechClusterScene({ theme, active }: TechClusterSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0, 4.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Floating 3D monochrome cluster of geometric primitives and tech typography"
    >
      <Suspense fallback={null}>
        <StudioLighting theme={theme} enablePostProcessing={false} />
        <ProceduralTechCluster theme={theme} />
      </Suspense>
    </Canvas>
  );
}
