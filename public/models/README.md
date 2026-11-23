# 3D Models Directory (`/public/models`)

Drop your optimized `.glb` models (Draco or meshopt compressed, `< 1.5 MB` each) into this folder to swap the procedural 3D geometry with custom 3D assets.

## Expected Model Slots

1. **Hero 3D Object**: `/public/models/hero.glb`
   - Configured in `components/three/HeroScene.tsx` (`HERO_GLB_PATH`).
2. **Tech Stack Cluster**: `/public/models/tech-cluster.glb`
   - Configured in `components/three/TechClusterScene.tsx` (`TECH_GLB_PATH`).
3. **Project Folder**: `/public/models/folder.glb`
   - Configured in `components/sections/ProjectsSection.tsx`.

## Recommended Free CC0 / CC-BY Model Sources

- **Poly Pizza**: https://poly.pizza
- **Sketchfab (CC-BY / CC0)**: https://sketchfab.com
- **Spline Export (`.glb`)**: https://spline.design

## Optimization Command (`gltf-transform`)

```bash
npx @gltf-transform/cli optimize input.glb public/models/hero.glb --compress draco --texture-compress webp
```
