# Public API Facades

> ForgeAX Engine 0.7.0 · 229 public `@forgeax/engine/*` entry points

| Facade | Tier | Exports | Description |
|---|---|---|---|
| [`@forgeax/engine/animation`](./animation.md) | `game` | 73 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/animated-bounds`](./animation--animated-bounds.md) | `game` | 6 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/skeletal-motion`](./animation--skeletal-motion.md) | `game` | 17 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/spline-ik`](./animation--spline-ik.md) | `game` | 11 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/target-id`](./animation--target-id.md) | `game` | 2 | Animation graph and playback domain. |
| [`@forgeax/engine/app`](./app.md) | `game` | 340 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/browser`](./app--browser.md) | `game` | 16 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/configuration`](./app--configuration.md) | `game` | 17 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/host-adapter`](./app--host-adapter.md) | `game` | 3 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/internal`](./app--internal.md) | `game` | 7 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/assets-runtime`](./assets-runtime.md) | `game` | 126 | Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/assets-runtime/internal`](./assets-runtime--internal.md) | `game` | 44 | Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/audio`](./audio.md) | `game` | 57 | Realm-neutral ForgeAX audio: ECS components, tick/plugin, backend protocol, POD clips, and closed Host intent transport. |
| [`@forgeax/engine/audio-webaudio`](./audio-webaudio.md) | `game` | 12 | Host-owned ForgeAX Web Audio consumer: decode cache, pending playback, AudioContext, buses, source nodes, and cleanup. |
| [`@forgeax/engine/audio-webaudio/audio-importer`](./audio-webaudio--audio-importer.md) | `game` | 1 | Host-owned ForgeAX Web Audio consumer: decode cache, pending playback, AudioContext, buses, source nodes, and cleanup. |
| [`@forgeax/engine/audio/internal`](./audio--internal.md) | `game` | 2 | Realm-neutral ForgeAX audio: ECS components, tick/plugin, backend protocol, POD clips, and closed Host intent transport. |
| [`@forgeax/engine/codec`](./codec.md) | `game` | 57 | Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline. |
| [`@forgeax/engine/codec/basis-factory`](./codec--basis-factory.md) | `game` | 1 | Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline. |
| [`@forgeax/engine/codec/encode`](./codec--encode.md) | `game` | 9 | Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline. |
| [`@forgeax/engine/content`](./content.md) | `game` | 11 | Engine Content asset library: authored meshes, textures and materials mounted by projects through forge.json assetLibraries. |
| [`@forgeax/engine/ddc`](./ddc.md) | `game` | 41 | Node-only v2 immutable derived data cache with project-local lifecycle evidence. |
| [`@forgeax/engine/ddc/entry-store`](./ddc--entry-store.md) | `game` | 9 | Node-only v2 immutable derived data cache with project-local lifecycle evidence. |
| [`@forgeax/engine/ddc/errors`](./ddc--errors.md) | `game` | 11 | Node-only v2 immutable derived data cache with project-local lifecycle evidence. |
| [`@forgeax/engine/ddc/key`](./ddc--key.md) | `game` | 3 | Node-only v2 immutable derived data cache with project-local lifecycle evidence. |
| [`@forgeax/engine/debug-draw`](./debug-draw.md) | `game` | 17 | Immediate-mode debug-draw convenience layer on top of RHI — line / sphere / aabb / frustum shape API with per-frame CPU staging and single-PSO line-list rendering. |
| [`@forgeax/engine/devkit`](./devkit.md) | `game` | 291 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/cli`](./devkit--cli.md) | `game` | 0 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/plugin-build`](./devkit--plugin-build.md) | `game` | 18 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/ecs`](./ecs.md) | `game` | 83 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/externalization`](./ecs--externalization.md) | `game` | 6 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/internal`](./ecs--internal.md) | `game` | 18 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/projection`](./ecs--projection.md) | `game` | 27 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/shared`](./ecs--shared.md) | `game` | 19 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/world-read`](./ecs--world-read.md) | `game` | 3 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/fbx`](./fbx.md) | `game` | 40 | FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips). |
| [`@forgeax/engine/fbx/cli-fbx`](./fbx--cli-fbx.md) | `game` | 1 | FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips). |
| [`@forgeax/engine/font`](./font.md) | `game` | 1 | Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/font/cli-font`](./font--cli-font.md) | `game` | 12 | Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/font/font-importer`](./font--font-importer.md) | `game` | 1 | Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/geometry`](./geometry.md) | `game` | 156 | Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine. |
| [`@forgeax/engine/gltf`](./gltf.md) | `game` | 116 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/cli-gltf`](./gltf--cli-gltf.md) | `game` | 1 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/importer`](./gltf--importer.md) | `game` | 3 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/node`](./gltf--node.md) | `game` | 2 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/node-importer`](./gltf--node-importer.md) | `game` | 3 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/graphics-extras`](./graphics-extras.md) | `game` | 42 | Pure-logic graphics-adjacent modules -- text glyph layout + mesh bake, tilemap bit encoding, and video playback -- for forgeax-engine (Tier 2.3 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/graphics-extras/video-importer`](./graphics-extras--video-importer.md) | `game` | 2 | Pure-logic graphics-adjacent modules -- text glyph layout + mesh bake, tilemap bit encoding, and video playback -- for forgeax-engine (Tier 2.3 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/host`](./host.md) | `game` | 50 | Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol. |
| [`@forgeax/engine/host/backend`](./host--backend.md) | `game` | 7 | Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol. |
| [`@forgeax/engine/host/frontend`](./host--frontend.md) | `game` | 7 | Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol. |
| [`@forgeax/engine/host/platform`](./host--platform.md) | `game` | 8 | Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol. |
| [`@forgeax/engine/host/protocol`](./host--protocol.md) | `game` | 18 | Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol. |
| [`@forgeax/engine/host/transport`](./host--transport.md) | `game` | 17 | Engine-owned thin frontend/backend plugin hosts and backend-derived assembly protocol. |
| [`@forgeax/engine/image`](./image.md) | `game` | 29 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/decode-image-from-file`](./image--decode-image-from-file.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/encode-pool`](./image--encode-pool.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/hdr-decoder`](./image--hdr-decoder.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/image-importer`](./image--image-importer.md) | `game` | 7 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/ktx2-encode`](./image--ktx2-encode.md) | `game` | 10 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/parse-image`](./image--parse-image.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/png`](./image--png.md) | `game` | 1 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/import`](./import.md) | `game` | 208 | Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts. |
| [`@forgeax/engine/import/mesh-lod-generator`](./import--mesh-lod-generator.md) | `game` | 8 | Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts. |
| [`@forgeax/engine/import/navigation-bake`](./import--navigation-bake.md) | `game` | 3 | Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts. |
| [`@forgeax/engine/input`](./input.md) | `game` | 63 | Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0\|1\|2)) + browser PointerLock backend for forgeax-engine. |
| [`@forgeax/engine/input/controller-db`](./input--controller-db.md) | `game` | 10 | Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0\|1\|2)) + browser PointerLock backend for forgeax-engine. |
| [`@forgeax/engine/input/controller-db-data`](./input--controller-db-data.md) | `game` | 2 | Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0\|1\|2)) + browser PointerLock backend for forgeax-engine. |
| [`@forgeax/engine/math`](./math.md) | `game` | 37 | Pure-function SoA-friendly Vec/Mat/Quat math utilities for forgeax-engine. |
| [`@forgeax/engine/mesh-io`](./mesh-io.md) | `game` | 17 | Build-time OBJ/STL/SVG import and static mesh scene export through canonical MeshAsset values. |
| [`@forgeax/engine/modeling`](./modeling.md) | `game` | 1089 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/modeling/brep`](./modeling--brep.md) | `game` | 223 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/modeling/quad`](./modeling--quad.md) | `game` | 22 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/modeling/tools`](./modeling--tools.md) | `game` | 130 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/naga`](./naga.md) | `game` | 36 | TS-only thin shell over @forgeax/engine-wgpu-wasm raw naga bindings — build-time shader pipeline tooling (parse / validate / emit_reflection). Consumed by @forgeax/engine-shader-compiler; AI engine users may import directly for WGSL syntax-check reuse. |
| [`@forgeax/engine/navigation`](./navigation.md) | `game` | 30 | Bounded graph/grid and static NavMesh queries, local avoidance and ECS physical character following. |
| [`@forgeax/engine/net`](./net.md) | `game` | 71 | Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine. |
| [`@forgeax/engine/net-websocket/browser`](./net-websocket--browser.md) | `game` | 3 | WebSocket transport adapters for the forgeax NetEndpoint contract. |
| [`@forgeax/engine/net-websocket/node`](./net-websocket--node.md) | `game` | 5 | WebSocket transport adapters for the forgeax NetEndpoint contract. |
| [`@forgeax/engine/pack`](./pack.md) | `game` | 148 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/artifact-path`](./pack--artifact-path.md) | `game` | 3 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/build`](./pack--build.md) | `game` | 225 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/bundle`](./pack--bundle.md) | `game` | 9 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/cli-asset`](./pack--cli-asset.md) | `game` | 4 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/errors`](./pack--errors.md) | `game` | 3 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/guid`](./pack--guid.md) | `game` | 10 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/material-cook`](./pack--material-cook.md) | `game` | 43 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/mesh-bin-contract`](./pack--mesh-bin-contract.md) | `game` | 13 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/name`](./pack--name.md) | `game` | 1 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/native-cooker`](./pack--native-cooker.md) | `game` | 9 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/resolve`](./pack--resolve.md) | `game` | 1 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/runtime`](./pack--runtime.md) | `game` | 57 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/runtime-browser`](./pack--runtime-browser.md) | `game` | 5 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/scanner`](./pack--scanner.md) | `game` | 21 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/schema`](./pack--schema.md) | `game` | 3 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/schema-build`](./pack--schema-build.md) | `game` | 2 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/source`](./pack--source.md) | `game` | 101 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/source-node`](./pack--source-node.md) | `game` | 18 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/path`](./path.md) | `game` | 18 | Saved Scene paths and world-distance ECS following. |
| [`@forgeax/engine/physics`](./physics.md) | `game` | 151 | Physics component schemas, resource contracts, and backend-neutral plugin lifetime. |
| [`@forgeax/engine/physics-rapier2d`](./physics-rapier2d.md) | `game` | 10 | Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier2d/native`](./physics-rapier2d--native.md) | `game` | 2 | Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier2d/wasm-runtime`](./physics-rapier2d--wasm-runtime.md) | `game` | 2 | Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier3d`](./physics-rapier3d.md) | `game` | 12 | Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier3d/native`](./physics-rapier3d--native.md) | `game` | 2 | Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier3d/wasm-runtime`](./physics-rapier3d--wasm-runtime.md) | `game` | 2 | Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics/rapier`](./physics--rapier.md) | `game` | 10 | Physics component schemas, resource contracts, and backend-neutral plugin lifetime. |
| [`@forgeax/engine/picking`](./picking.md) | `game` | 22 | Screen-to-entity + vertex-level + tile-cell picking free functions for forgeax-engine (Tier 2.2 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/platform`](./platform.md) | `game` | 47 | Realm-neutral host clock, native frame, display and lifecycle contracts. |
| [`@forgeax/engine/platform-browser`](./platform-browser.md) | `game` | 11 | Browser host facts and native lifecycle implementation. |
| [`@forgeax/engine/platform-wechat`](./platform-wechat.md) | `game` | 35 | WeChat Mini Game host facts and native domain adapters. |
| [`@forgeax/engine/platform-wechat/standards`](./platform-wechat--standards.md) | `game` | 2 | WeChat Mini Game host facts and native domain adapters. |
| [`@forgeax/engine/plugin`](./plugin.md) | `game` | 24 | ForgeAX entry point for the DeepSeek Cordis plugin runtime. |
| [`@forgeax/engine/preview`](./preview.md) | `game` | 93 | Focused Engine preview host capability and typed binding primitives. |
| [`@forgeax/engine/preview/material`](./preview--material.md) | `game` | 7 | Focused Engine preview host capability and typed binding primitives. |
| [`@forgeax/engine/preview/mesh`](./preview--mesh.md) | `game` | 9 | Focused Engine preview host capability and typed binding primitives. |
| [`@forgeax/engine/preview/texture`](./preview--texture.md) | `game` | 8 | Focused Engine preview host capability and typed binding primitives. |
| [`@forgeax/engine/preview/vfx`](./preview--vfx.md) | `game` | 9 | Focused Engine preview host capability and typed binding primitives. |
| [`@forgeax/engine/profiler`](./profiler.md) | `game` | 37 | CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine. |
| [`@forgeax/engine/profiler/cli`](./profiler--cli.md) | `game` | 6 | CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine. |
| [`@forgeax/engine/profiler/schedule`](./profiler--schedule.md) | `game` | 5 | CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine. |
| [`@forgeax/engine/project`](./project.md) | `game` | 18 | Game-project SSOT — zod schema + injectable loader + resolve layer for forge.json, the authoritative game manifest contract. |
| [`@forgeax/engine/remote`](./remote.md) | `game` | 2 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/remote/errors`](./remote--errors.md) | `game` | 4 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/remote/execute`](./remote--execute.md) | `game` | 3 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/remote/introspect`](./remote--introspect.md) | `game` | 5 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/remote/server`](./remote--server.md) | `game` | 5 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/render`](./render.md) | `game` | 961 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render-graph`](./render-graph.md) | `game` | 110 | RHI-pure typed GPU work graph: resource access declaration, immutable compilation, execution, and retirement. |
| [`@forgeax/engine/render-kernel`](./render-kernel.md) | `game` | 475 | Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution. |
| [`@forgeax/engine/render-kernel/hot-path`](./render-kernel--hot-path.md) | `game` | 7 | Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution. |
| [`@forgeax/engine/render-kernel/native`](./render-kernel--native.md) | `game` | 56 | Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution. |
| [`@forgeax/engine/render/authoring`](./render--authoring.md) | `game` | 38 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/debug-view`](./render--debug-view.md) | `game` | 1 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal`](./render--internal.md) | `game` | 208 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/backend-contract`](./render--internal--backend-contract.md) | `game` | 5 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/construct-renderer`](./render--internal--construct-renderer.md) | `game` | 11 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/host-data`](./render--internal--host-data.md) | `game` | 14 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/temporal`](./render--internal--temporal.md) | `game` | 72 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/kernel`](./render--kernel.md) | `game` | 19 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/tasks`](./render--tasks.md) | `game` | 2 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/rhi`](./rhi.md) | `game` | 171 | Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free. |
| [`@forgeax/engine/rhi-debug`](./rhi-debug.md) | `game` | 151 | Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine. |
| [`@forgeax/engine/rhi-debug/browser`](./rhi-debug--browser.md) | `game` | 5 | Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine. |
| [`@forgeax/engine/rhi-null`](./rhi-null.md) | `game` | 12 | Headless no-op RHI backend for structural unit tests — implements @forgeax/engine-rhi with zero GPU/DOM dependency. |
| [`@forgeax/engine/rhi-webgpu`](./rhi-webgpu.md) | `game` | 82 | WebGPU thin shim implementation of @forgeax/engine-rhi — shape-aligned with @webgpu/types, opaque handle, math-free. |
| [`@forgeax/engine/rhi-wgpu`](./rhi-wgpu.md) | `game` | 65 | TS-only thin shell implementation of @forgeax/engine-rhi — depends on @forgeax/engine-wgpu-wasm for the merged wgpu 30 + naga 30 wasm bindings; spec-aligned wasm-bindgen surface, math-free. |
| [`@forgeax/engine/rhi-wgpu-native`](./rhi-wgpu-native.md) | `game` | 18 | Node RHI over native wgpu with hardware Ray Query — a WebGPU-shaped GPU from an opt-in napi addon, consumed through @forgeax/engine-rhi-webgpu. |
| [`@forgeax/engine/rhi-wgpu/wasm-runtime`](./rhi-wgpu--wasm-runtime.md) | `game` | 1 | TS-only thin shell implementation of @forgeax/engine-rhi — depends on @forgeax/engine-wgpu-wasm for the merged wgpu 30 + naga 30 wasm bindings; spec-aligned wasm-bindgen surface, math-free. |
| [`@forgeax/engine/rhi/errors`](./rhi--errors.md) | `game` | 23 | Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free. |
| [`@forgeax/engine/rhi/float-texture-capabilities`](./rhi--float-texture-capabilities.md) | `game` | 5 | Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free. |
| [`@forgeax/engine/rhi/webgpu-dictionaries`](./rhi--webgpu-dictionaries.md) | `game` | 7 | Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free. |
| [`@forgeax/engine/runtime`](./runtime.md) | `game` | 59 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/dev-import-transport`](./runtime--internal--dev-import-transport.md) | `game` | 2 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/renderer-host`](./runtime--internal--renderer-host.md) | `game` | 8 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/shader-publication`](./runtime--internal--shader-publication.md) | `game` | 2 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/tasks`](./runtime--internal--tasks.md) | `game` | 4 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/scene`](./scene.md) | `game` | 103 | Scene identity, hierarchy, and world transform propagation. |
| [`@forgeax/engine/scene/internal`](./scene--internal.md) | `game` | 31 | Scene identity, hierarchy, and world transform propagation. |
| [`@forgeax/engine/shader`](./shader.md) | `game` | 272 | Runtime shader registry — content-addressable manifest lookup → rhi.createShaderModule. Physically isolated from the build-time triple @forgeax/engine-shader-compiler / @forgeax/engine-naga / @forgeax/engine-wgpu-wasm (AC-06 三重闸门 grep 守护). |
| [`@forgeax/engine/shader-compiler`](./shader-compiler.md) | `game` | 124 | Build-time WGSL → wgsl/glsl/bindings 三件套 + reflection 派生 (BindGroupLayoutDescriptor[]) — 纯函数 compileShader API，AI 用户独立可复用。 |
| [`@forgeax/engine/shader-compiler/program`](./shader-compiler--program.md) | `game` | 38 | Build-time WGSL → wgsl/glsl/bindings 三件套 + reflection 派生 (BindGroupLayoutDescriptor[]) — 纯函数 compileShader API，AI 用户独立可复用。 |
| [`@forgeax/engine/skinning`](./skinning.md) | `game` | 16 | Optional skin and joint binding domain. |
| [`@forgeax/engine/state`](./state.md) | `game` | 28 | Single-world typed-state machine with state-scoped entity lifecycle. |
| [`@forgeax/engine/terrain`](./terrain.md) | `game` | 31 | Landscape heightfield authoring, queries and deterministic section kernels. |
| [`@forgeax/engine/terrain/cook`](./terrain--cook.md) | `game` | 4 | Landscape heightfield authoring, queries and deterministic section kernels. |
| [`@forgeax/engine/three`](./three.md) | `compat` | 266 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/controls/FirstPersonControls.js`](./three--addons--controls--FirstPersonControls.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/controls/FlyControls.js`](./three--addons--controls--FlyControls.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/controls/OrbitControls.js`](./three--addons--controls--OrbitControls.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/exporters/PLYExporter.js`](./three--addons--exporters--PLYExporter.js.md) | `compat` | 5 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/helpers/AnimationPathHelper.js`](./three--addons--helpers--AnimationPathHelper.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/interactive/InteractiveGroup.js`](./three--addons--interactive--InteractiveGroup.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/interactive/SelectionHelper.js`](./three--addons--interactive--SelectionHelper.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/GLTFLoader.js`](./three--addons--loaders--GLTFLoader.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/KTX2Loader.js`](./three--addons--loaders--KTX2Loader.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/LUTImageLoader.js`](./three--addons--loaders--LUTImageLoader.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/MD2Loader.js`](./three--addons--loaders--MD2Loader.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/NRRDLoader.js`](./three--addons--loaders--NRRDLoader.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/PVRLoader.js`](./three--addons--loaders--PVRLoader.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/VOXLoader.js`](./three--addons--loaders--VOXLoader.js.md) | `compat` | 7 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/VTKLoader.js`](./three--addons--loaders--VTKLoader.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/XYZLoader.js`](./three--addons--loaders--XYZLoader.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/math/ColorConverter.js`](./three--addons--math--ColorConverter.js.md) | `compat` | 4 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/math/MeshSurfaceSampler.js`](./three--addons--math--MeshSurfaceSampler.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/misc/ConvexObjectBreaker.js`](./three--addons--misc--ConvexObjectBreaker.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/misc/MD2CharacterComplex.js`](./three--addons--misc--MD2CharacterComplex.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/misc/MorphAnimMesh.js`](./three--addons--misc--MorphAnimMesh.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/misc/MorphBlendMesh.js`](./three--addons--misc--MorphBlendMesh.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/misc/TubePainter.js`](./three--addons--misc--TubePainter.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/misc/Volume.js`](./three--addons--misc--Volume.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/misc/VolumeSlice.js`](./three--addons--misc--VolumeSlice.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/modifiers/EdgeSplitModifier.js`](./three--addons--modifiers--EdgeSplitModifier.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/objects/MarchingCubes.js`](./three--addons--objects--MarchingCubes.js.md) | `compat` | 3 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/BokehPass.js`](./three--addons--postprocessing--BokehPass.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/EffectComposer.js`](./three--addons--postprocessing--EffectComposer.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/HalftonePass.js`](./three--addons--postprocessing--HalftonePass.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/LUTPass.js`](./three--addons--postprocessing--LUTPass.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/RenderPixelatedPass.js`](./three--addons--postprocessing--RenderPixelatedPass.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/SAOPass.js`](./three--addons--postprocessing--SAOPass.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/SSAOPass.js`](./three--addons--postprocessing--SSAOPass.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/postprocessing/SSRPass.js`](./three--addons--postprocessing--SSRPass.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/utils/SortUtils.js`](./three--addons--utils--SortUtils.js.md) | `compat` | 3 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/utils/WorkerPool.js`](./three--addons--utils--WorkerPool.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/host`](./three--host.md) | `compat` | 4 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/host/three`](./three--host--three.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/tsl`](./three--tsl.md) | `compat` | 7 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/tool-runtime`](./tool-runtime.md) | `game` | 157 | Realm-neutral typed tool contributions and terminal contracts for AI authoring. |
| [`@forgeax/engine/types`](./types.md) | `game` | 814 | POD types, union aliases, and the project-wide Result<T, E> SSOT (with `ok` / `err` factories) shared by @forgeax/engine-rhi / ecs / naga / image / gltf / console / render-graph / shader / future renderer packages (math-free). |
| [`@forgeax/engine/types/inspector-client`](./types--inspector-client.md) | `game` | 5 | POD types, union aliases, and the project-wide Result<T, E> SSOT (with `ok` / `err` factories) shared by @forgeax/engine-rhi / ecs / naga / image / gltf / console / render-graph / shader / future renderer packages (math-free). |
| [`@forgeax/engine/ui`](./ui.md) | `game` | 27 |  |
| [`@forgeax/engine/ui-blitz`](./ui-blitz.md) | `game` | 40 | Persistent Blitz HTML/CSS binding and standard DOM facade for native hosts. |
| [`@forgeax/engine/ui/authoring`](./ui--authoring.md) | `game` | 15 |  |
| [`@forgeax/engine/ui/importer`](./ui--importer.md) | `game` | 3 |  |
| [`@forgeax/engine/ui/localization`](./ui--localization.md) | `game` | 4 |  |
| [`@forgeax/engine/ui/native-bundle`](./ui--native-bundle.md) | `game` | 4 |  |
| [`@forgeax/engine/ui/preview`](./ui--preview.md) | `game` | 21 |  |
| [`@forgeax/engine/vfx`](./vfx.md) | `game` | 152 | Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts. |
| [`@forgeax/engine/vfx-compiler`](./vfx-compiler.md) | `game` | 40 | Build-time composition, validation, reflection, and deterministic cooking for authored VFX WGSL hooks. |
| [`@forgeax/engine/vfx-render`](./vfx-render.md) | `game` | 43 | Downstream persistent GPU simulation and indirect renderer for cooked code-first particle effects. |
| [`@forgeax/engine/vfx/internal`](./vfx--internal.md) | `game` | 1 | Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts. |
| [`@forgeax/engine/vite-plugin-pack`](./vite-plugin-pack.md) | `game` | 8 | Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system. |
| [`@forgeax/engine/vite-plugin-pack/http-artifact`](./vite-plugin-pack--http-artifact.md) | `game` | 5 | Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system. |
| [`@forgeax/engine/vite-plugin-rhi-debug`](./vite-plugin-rhi-debug.md) | `game` | 20 | Vite serve-only raw .rhitape capture provider with strict validation and atomic persistence. |
| [`@forgeax/engine/vite-plugin-shader`](./vite-plugin-shader.md) | `game` | 36 | Vite plugin: thin forwarding shell over @forgeax/engine-shader-compiler — 4 hook (load/transform/generateBundle/handleHotUpdate) + ShaderError → RollupLog wrap (hint 顶层 + meta 双投影). |
| [`@forgeax/engine/water`](./water.md) | `game` | 349 |  |
| [`@forgeax/engine/water/caustics`](./water--caustics.md) | `game` | 13 |  |
| [`@forgeax/engine/water/internal`](./water--internal.md) | `game` | 18 |  |
| [`@forgeax/engine/wgpu-wasm`](./wgpu-wasm.md) | `game` | 3 | Merged wgpu 30 + naga 30 wasm-bindgen crate exposing RHI + shader-pipeline raw bindings to JS; consumed by @forgeax/engine-rhi-wgpu + @forgeax/engine-naga thin shells. AI engine users do not import this package directly. |
| [`@forgeax/engine/wgpu-wasm/native-host`](./wgpu-wasm--native-host.md) | `game` | 6 | Merged wgpu 30 + naga 30 wasm-bindgen crate exposing RHI + shader-pipeline raw bindings to JS; consumed by @forgeax/engine-rhi-wgpu + @forgeax/engine-naga thin shells. AI engine users do not import this package directly. |
