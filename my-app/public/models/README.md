# 3D Asset & `.glb` / `.gltf` Pipeline Guide

Prepared asset directories:
- `public/models/` — Compressed runtime `.glb` models (e.g., future rigged character avatar, workspace props)
- `public/textures/` — KTX2 / WebP environment maps and baked textures
- `public/images/` — Static studio portraits and fallback media (`kishore-avatar-studio.jpg`)

## Recommended Future `.glb` Optimization Workflow (`gltf-transform`)

When replacing or augmenting procedural/2.5D scene assets with a rigged `.glb` character or custom workspace mesh:

```bash
# 1. Inspect geometry/material/texture budget before optimization
npx @gltf-transform/cli inspect input.glb

# 2. Deduplicate, prune unused nodes, and apply Draco + WebP compression
npx @gltf-transform/cli optimize input.glb my-app/public/models/avatar-optimized.glb \
  --compress draco \
  --texture-compress webp \
  --texture-size 1024
```

Target runtime budgets for Hero 3D assets:
- Compressed `.glb` size: `< 2.5 MB`
- Draw calls in Hero scene: `< 40`
- Max texture dimension: `1024px` (`512px` on mobile)
- Always call `.dispose()` on dynamically loaded textures/geometries on component unmount.
