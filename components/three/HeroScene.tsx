"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { StudioLighting } from "./StudioLighting";
import type { ThemeMode } from "@/hooks/useTheme";

// ============================================================================
// OPTIONAL CUSTOM .GLB MODEL CONFIGURATION
// ============================================================================
// Drop an optimized (< 1.5 MB, Draco/meshopt compressed) model at:
//   /public/models/hero.glb
// Free CC0 sources: Sketchfab CC, Poly Pizza, or Spline export.
// Then flip `USE_CUSTOM_HERO_GLB` to `true`.
const USE_CUSTOM_HERO_GLB = false;
const HERO_GLB_PATH = "/models/hero.glb";

interface CustomHeroGLBProps {
  theme: ThemeMode;
}

function CustomHeroGLB({ theme }: CustomHeroGLBProps) {
  const { scene } = useGLTF(HERO_GLB_PATH);
  const isLight = theme === "light";

  React.useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: isLight ? "#1f1f1f" : "#e5e5e5",
          metalness: 0.85,
          roughness: 0.2,
        });
      }
    });
  }, [scene, isLight]);

  return <primitive object={scene} scale={1.5} />;
}

interface ProceduralHeroSculptureProps {
  theme: ThemeMode;
  scrollProgress: number;
  mousePosition: { x: number; y: number };
}

/**
 * Procedural monochrome chrome + wireframe architectural core.
 * Reacts smoothly to pointer parallax, continuous idle rotation, and GSAP scroll progress.
 */
function ProceduralHeroSculpture({
  theme,
  scrollProgress,
  mousePosition,
}: ProceduralHeroSculptureProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const innerCore = useRef<THREE.Mesh>(null);
  const outerCage = useRef<THREE.Mesh>(null);
  const gyroRingA = useRef<THREE.Mesh>(null);
  const gyroRingB = useRef<THREE.Mesh>(null);
  const satelliteGroup = useRef<THREE.Group>(null);

  const isLight = theme === "light";

  // Strictly monochrome grayscale materials that switch on theme toggle
  const coreColor = isLight ? "#1a1a1a" : "#f0f0f0";
  const wireframeColor = isLight ? "#171717" : "#f5f5f5";
  const ringColor = isLight ? "#363636" : "#c7c7c7";
  const accentGray = isLight ? "#4d4d4d" : "#9a9a9a";

  useFrame((state, delta) => {
    if (!rootGroup.current) return;

    // Continuous rotation + scroll-driven angular offset + mouse parallax tilt
    const targetRotX = mousePosition.y * 0.42 + scrollProgress * Math.PI * 0.85;
    const targetRotY = mousePosition.x * 0.55 + scrollProgress * Math.PI * 1.4;

    rootGroup.current.rotation.x = THREE.MathUtils.lerp(
      rootGroup.current.rotation.x,
      targetRotX,
      0.06
    );
    rootGroup.current.rotation.y = THREE.MathUtils.lerp(
      rootGroup.current.rotation.y,
      targetRotY,
      0.06
    );

    // Subtle scale expansion on scroll
    const targetScale = 1 + scrollProgress * 0.16;
    rootGroup.current.scale.setScalar(
      THREE.MathUtils.lerp(rootGroup.current.scale.x, targetScale, 0.08)
    );

    if (innerCore.current) {
      innerCore.current.rotation.y += delta * 0.32;
      innerCore.current.rotation.z += delta * 0.18;
    }

    if (outerCage.current) {
      outerCage.current.rotation.y -= delta * 0.2;
      outerCage.current.rotation.x += delta * 0.12;
    }

    if (gyroRingA.current) {
      gyroRingA.current.rotation.x += delta * 0.45;
      gyroRingA.current.rotation.y += delta * 0.15;
    }

    if (gyroRingB.current) {
      gyroRingB.current.rotation.y -= delta * 0.38;
      gyroRingB.current.rotation.z += delta * 0.25;
    }

    if (satelliteGroup.current) {
      satelliteGroup.current.rotation.y = state.clock.elapsedTime * 0.35;
      satelliteGroup.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.25;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={rootGroup}>
        {USE_CUSTOM_HERO_GLB ? (
          <CustomHeroGLB theme={theme} />
        ) : (
          <>
            {/* Inner Chrome Faceted Icosahedron */}
            <mesh ref={innerCore}>
              <icosahedronGeometry args={[1.05, 1]} />
              <MeshTransmissionMaterial
                backside
                samples={4}
                thickness={0.45}
                chromaticAberration={0}
                anisotropy={0.15}
                distortion={0.12}
                distortionScale={0.2}
                temporalDistortion={0.05}
                roughness={isLight ? 0.18 : 0.14}
                metalness={0.85}
                color={coreColor}
              />
            </mesh>

            {/* Inner solid core nucleus for high-contrast silhouette */}
            <mesh scale={0.58}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={isLight ? "#0d0d0d" : "#ffffff"}
                metalness={0.92}
                roughness={0.12}
              />
            </mesh>

            {/* Architectural Wireframe Geodesic Exoskeleton */}
            <mesh ref={outerCage}>
              <icosahedronGeometry args={[1.48, 1]} />
              <meshStandardMaterial
                color={wireframeColor}
                wireframe
                transparent
                opacity={isLight ? 0.42 : 0.36}
                roughness={0.2}
                metalness={0.8}
              />
            </mesh>

            {/* Outer Gyroscopic Chrome Ring A */}
            <mesh ref={gyroRingA} rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[1.82, 0.024, 16, 100]} />
              <meshStandardMaterial
                color={ringColor}
                metalness={0.9}
                roughness={0.15}
              />
            </mesh>

            {/* Outer Gyroscopic Matte Ring B */}
            <mesh ref={gyroRingB} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
              <torusGeometry args={[2.06, 0.014, 12, 100]} />
              <meshStandardMaterial
                color={accentGray}
                metalness={0.6}
                roughness={0.4}
              />
            </mesh>

            {/* Orbiting Data Nodes */}
            <group ref={satelliteGroup}>
              {[0, 1, 2, 3].map((i) => {
                const angle = (i * Math.PI) / 2;
                const radius = 1.85;
                return (
                  <mesh
                    key={i}
                    position={[
                      Math.cos(angle) * radius,
                      Math.sin(angle * 2) * 0.35,
                      Math.sin(angle) * radius,
                    ]}
                  >
                    <boxGeometry args={[0.11, 0.11, 0.11]} />
                    <meshStandardMaterial
                      color={coreColor}
                      metalness={0.85}
                      roughness={0.2}
                    />
                  </mesh>
                );
              })}
            </group>
          </>
        )}
      </group>
    </Float>
  );
}

export interface HeroSceneProps {
  theme: ThemeMode;
  scrollProgress: number;
  mousePosition: { x: number; y: number };
  active: boolean;
}

export default function HeroScene({
  theme,
  scrollProgress,
  mousePosition,
  active,
}: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Interactive 3D monochrome geometric sculpture"
    >
      <Suspense fallback={null}>
        <StudioLighting theme={theme} enablePostProcessing />
        <ProceduralHeroSculpture
          theme={theme}
          scrollProgress={scrollProgress}
          mousePosition={mousePosition}
        />
      </Suspense>
    </Canvas>
  );
}
