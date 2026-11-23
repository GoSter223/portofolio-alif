"use client";

import React from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Noise } from "@react-three/postprocessing";
import type { ThemeMode } from "@/hooks/useTheme";

interface StudioLightingProps {
  theme: ThemeMode;
  enablePostProcessing?: boolean;
}

/**
 * Monochrome studio lighting setup + subtle postprocessing grain.
 * Uses procedural Lightformers inside <Environment> (compatible with preset="studio"
 * or a local .hdr in /public/models/studio.hdr without requiring external network fetches).
 */
export function StudioLighting({
  theme,
  enablePostProcessing = true,
}: StudioLightingProps) {
  const isLight = theme === "light";

  return (
    <>
      <ambientLight intensity={isLight ? 0.85 : 0.45} />
      <directionalLight
        position={[5, 6, 5]}
        intensity={isLight ? 1.6 : 2.1}
        color="#ffffff"
      />
      <directionalLight
        position={[-6, -4, -3]}
        intensity={isLight ? 0.7 : 0.9}
        color={isLight ? "#525252" : "#a3a3a3"}
      />
      <pointLight position={[0, 3, 3]} intensity={isLight ? 0.8 : 1.2} color="#f5f5f5" />

      {/*
        Environment lighting:
        To use a custom local HDR file instead, drop `studio.hdr` into `/public/`
        and change to: <Environment files="/studio.hdr" /> or <Environment preset="studio" />
      */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={isLight ? 2.5 : 3.5}
          position={[0, 5, -4]}
          scale={[10, 5, 1]}
          onUpdate={(self) => self.lookAt(0, 0, 0)}
        />
        <Lightformer
          form="ring"
          intensity={isLight ? 1.8 : 2.4}
          position={[-5, 2, 2]}
          scale={[4, 4, 1]}
          onUpdate={(self) => self.lookAt(0, 0, 0)}
        />
        <Lightformer
          form="rect"
          intensity={isLight ? 1.4 : 1.8}
          position={[6, -2, 3]}
          scale={[6, 3, 1]}
          onUpdate={(self) => self.lookAt(0, 0, 0)}
        />
      </Environment>

      {enablePostProcessing && (
        <EffectComposer multisampling={0}>
          <Noise opacity={isLight ? 0.025 : 0.038} />
        </EffectComposer>
      )}
    </>
  );
}
