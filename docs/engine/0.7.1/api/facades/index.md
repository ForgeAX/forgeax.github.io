# Public API Facades

> ForgeAX Engine 0.7.1 · 235 public `@forgeax/engine/*` entry points

| Facade | Tier | Exports | Description |
|---|---|---|---|
| [`@forgeax/engine/animation`](./animation.md) | `game` | 102 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/animated-bounds`](./animation--animated-bounds.md) | `game` | 6 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/skeletal-motion`](./animation--skeletal-motion.md) | `game` | 13 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/spline-ik`](./animation--spline-ik.md) | `game` | 11 | Animation graph and playback domain. |
| [`@forgeax/engine/animation/target-id`](./animation--target-id.md) | `game` | 2 | Animation graph and playback domain. |
| [`@forgeax/engine/app`](./app.md) | `game` | 244 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/browser`](./app--browser.md) | `game` | 19 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/configuration`](./app--configuration.md) | `game` | 17 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/host-adapter`](./app--host-adapter.md) | `game` | 3 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/internal`](./app--internal.md) | `game` | 7 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/texture-view`](./app--texture-view.md) | `game` | 7 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/workspace`](./app--workspace.md) | `game` | 77 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/app/world-cook`](./app--world-cook.md) | `game` | 6 | Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild. |
| [`@forgeax/engine/assets-runtime`](./assets-runtime.md) | `game` | 133 | Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/assets-runtime/internal`](./assets-runtime--internal.md) | `game` | 46 | Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/assets-runtime/video-importer`](./assets-runtime--video-importer.md) | `game` | 2 | Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime). |
| [`@forgeax/engine/audio`](./audio.md) | `game` | 62 | ECS audio, Host Web Audio playback, and asset import entries for ForgeAX. |
| [`@forgeax/engine/audio/importer`](./audio--importer.md) | `game` | 1 | ECS audio, Host Web Audio playback, and asset import entries for ForgeAX. |
| [`@forgeax/engine/audio/internal`](./audio--internal.md) | `game` | 2 | ECS audio, Host Web Audio playback, and asset import entries for ForgeAX. |
| [`@forgeax/engine/audio/webaudio`](./audio--webaudio.md) | `game` | 11 | ECS audio, Host Web Audio playback, and asset import entries for ForgeAX. |
| [`@forgeax/engine/codec`](./codec.md) | `game` | 70 | Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline. |
| [`@forgeax/engine/codec/basis-factory`](./codec--basis-factory.md) | `game` | 1 | Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline. |
| [`@forgeax/engine/codec/encode`](./codec--encode.md) | `game` | 9 | Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline. |
| [`@forgeax/engine/content`](./content.md) | `game` | 13 | Engine Content asset library: authored meshes, textures and materials mounted by projects through forge.json assetLibraries. |
| [`@forgeax/engine/devkit`](./devkit.md) | `game` | 126 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/cli`](./devkit--cli.md) | `game` | 0 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/host`](./devkit--host.md) | `game` | 43 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/host/backend`](./devkit--host--backend.md) | `game` | 6 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/host/frontend`](./devkit--host--frontend.md) | `game` | 7 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/host/game-time`](./devkit--host--game-time.md) | `game` | 6 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/host/platform`](./devkit--host--platform.md) | `game` | 8 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/host/protocol`](./devkit--host--protocol.md) | `game` | 13 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/host/transport`](./devkit--host--transport.md) | `game` | 16 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/plugin-build`](./devkit--plugin-build.md) | `game` | 19 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/preview`](./devkit--preview.md) | `game` | 47 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/preview/material`](./devkit--preview--material.md) | `game` | 2 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/preview/mesh`](./devkit--preview--mesh.md) | `game` | 2 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/preview/texture`](./devkit--preview--texture.md) | `game` | 2 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/preview/vfx`](./devkit--preview--vfx.md) | `game` | 2 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/devkit/project`](./devkit--project.md) | `game` | 18 | ForgeAX external game project CLI and build orchestration. |
| [`@forgeax/engine/ecs`](./ecs.md) | `game` | 87 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/externalization`](./ecs--externalization.md) | `game` | 6 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/internal`](./ecs--internal.md) | `game` | 18 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/projection`](./ecs--projection.md) | `game` | 27 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/replica`](./ecs--replica.md) | `game` | 11 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/shared`](./ecs--shared.md) | `game` | 19 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/ecs/world-read`](./ecs--world-read.md) | `game` | 3 | Archetype ECS with SoA queries, shared numeric storage, QuerySpan Kernels, schedules, World health, and remote inspection. |
| [`@forgeax/engine/fbx`](./fbx.md) | `game` | 34 | FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips). |
| [`@forgeax/engine/fbx/cli-fbx`](./fbx--cli-fbx.md) | `game` | 1 | FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips). |
| [`@forgeax/engine/font`](./font.md) | `game` | 9 | Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/font/cli-font`](./font--cli-font.md) | `game` | 12 | Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/font/font-importer`](./font--font-importer.md) | `game` | 1 | Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/geometry`](./geometry.md) | `game` | 156 | Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine. |
| [`@forgeax/engine/geometry/skinning`](./geometry--skinning.md) | `game` | 22 | Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine. |
| [`@forgeax/engine/gltf`](./gltf.md) | `game` | 116 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/cli-gltf`](./gltf--cli-gltf.md) | `game` | 1 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/importer`](./gltf--importer.md) | `game` | 3 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/node`](./gltf--node.md) | `game` | 1 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/gltf/node-importer`](./gltf--node-importer.md) | `game` | 3 | Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>. |
| [`@forgeax/engine/image`](./image.md) | `game` | 23 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/decode-image-from-file`](./image--decode-image-from-file.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/encode-pool`](./image--encode-pool.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/hdr-decoder`](./image--hdr-decoder.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/image-importer`](./image--image-importer.md) | `game` | 7 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/ktx2-encode`](./image--ktx2-encode.md) | `game` | 10 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/parse-image`](./image--parse-image.md) | `game` | 2 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/image/png`](./image--png.md) | `game` | 1 | Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union. |
| [`@forgeax/engine/import`](./import.md) | `game` | 178 | Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts. |
| [`@forgeax/engine/import/mesh-lod-generator`](./import--mesh-lod-generator.md) | `game` | 8 | Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts. |
| [`@forgeax/engine/import/navigation-bake`](./import--navigation-bake.md) | `game` | 3 | Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts. |
| [`@forgeax/engine/input`](./input.md) | `game` | 70 | Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0\|1\|2)) + browser PointerLock backend for forgeax-engine. |
| [`@forgeax/engine/input/controller-db`](./input--controller-db.md) | `game` | 10 | Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0\|1\|2)) + browser PointerLock backend for forgeax-engine. |
| [`@forgeax/engine/input/controller-db-data`](./input--controller-db-data.md) | `game` | 1 | Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0\|1\|2)) + browser PointerLock backend for forgeax-engine. |
| [`@forgeax/engine/math`](./math.md) | `game` | 37 | Pure-function SoA-friendly Vec/Mat/Quat math utilities for forgeax-engine. |
| [`@forgeax/engine/mesh-io`](./mesh-io.md) | `game` | 17 | Build-time OBJ/STL/SVG import and static mesh scene export through canonical MeshAsset values. |
| [`@forgeax/engine/modeling`](./modeling.md) | `game` | 968 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/modeling/brep`](./modeling--brep.md) | `game` | 220 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/modeling/poly`](./modeling--poly.md) | `game` | 51 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/modeling/quad`](./modeling--quad.md) | `game` | 22 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/modeling/tools`](./modeling--tools.md) | `game` | 116 | Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset. |
| [`@forgeax/engine/native-runtime`](./native-runtime.md) | `game` | 39 | ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders. |
| [`@forgeax/engine/native-runtime/batch`](./native-runtime--batch.md) | `game` | 18 | ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders. |
| [`@forgeax/engine/native-runtime/cabi`](./native-runtime--cabi.md) | `game` | 17 | ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders. |
| [`@forgeax/engine/navigation`](./navigation.md) | `game` | 30 | Bounded graph/grid and static NavMesh queries, local avoidance and ECS physical character following. |
| [`@forgeax/engine/navigation/path`](./navigation--path.md) | `game` | 18 | Bounded graph/grid and static NavMesh queries, local avoidance and ECS physical character following. |
| [`@forgeax/engine/net`](./net.md) | `game` | 75 | Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine. |
| [`@forgeax/engine/net/websocket`](./net--websocket.md) | `game` | 3 | Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine. |
| [`@forgeax/engine/net/websocket/node`](./net--websocket--node.md) | `game` | 5 | Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine. |
| [`@forgeax/engine/pack`](./pack.md) | `game` | 127 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/artifact-path`](./pack--artifact-path.md) | `game` | 3 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/build`](./pack--build.md) | `game` | 203 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/bundle`](./pack--bundle.md) | `game` | 9 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/cli-asset`](./pack--cli-asset.md) | `game` | 4 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/ddc`](./pack--ddc.md) | `game` | 41 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/ddc/entry-store`](./pack--ddc--entry-store.md) | `game` | 9 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/ddc/errors`](./pack--ddc--errors.md) | `game` | 10 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/ddc/key`](./pack--ddc--key.md) | `game` | 3 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/errors`](./pack--errors.md) | `game` | 3 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/guid`](./pack--guid.md) | `game` | 10 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/material-cook`](./pack--material-cook.md) | `game` | 42 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/mesh-bin-contract`](./pack--mesh-bin-contract.md) | `game` | 13 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/native-cooker`](./pack--native-cooker.md) | `game` | 10 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/runtime`](./pack--runtime.md) | `game` | 64 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/runtime-browser`](./pack--runtime-browser.md) | `game` | 5 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/scanner`](./pack--scanner.md) | `game` | 23 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/schema`](./pack--schema.md) | `game` | 3 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/source`](./pack--source.md) | `game` | 100 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/pack/source-node`](./pack--source-node.md) | `game` | 18 | Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry. |
| [`@forgeax/engine/physics`](./physics.md) | `game` | 188 | Physics component schemas, resource contracts, and backend-neutral plugin lifetime. |
| [`@forgeax/engine/physics-rapier2d`](./physics-rapier2d.md) | `game` | 6 | Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier2d/native`](./physics-rapier2d--native.md) | `game` | 2 | Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier2d/wasm-runtime`](./physics-rapier2d--wasm-runtime.md) | `game` | 2 | Rapier 2D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier3d`](./physics-rapier3d.md) | `game` | 12 | Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier3d/native`](./physics-rapier3d--native.md) | `game` | 2 | Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics-rapier3d/wasm-runtime`](./physics-rapier3d--wasm-runtime.md) | `game` | 2 | Rapier 3D WASM backend for forgeax-engine — compat WASM loader, three-phase tick pipeline (syncBackend / stepSimulation / writeback), transform sync, collision event translation, raycast, teleport, despawn cleanup. |
| [`@forgeax/engine/physics/rapier`](./physics--rapier.md) | `game` | 66 | Physics component schemas, resource contracts, and backend-neutral plugin lifetime. |
| [`@forgeax/engine/platform`](./platform.md) | `game` | 45 | Realm-neutral host clock, native frame, display and lifecycle contracts. |
| [`@forgeax/engine/platform-native`](./platform-native.md) | `game` | 48 | ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core). |
| [`@forgeax/engine/platform-native/node-spi`](./platform-native--node-spi.md) | `game` | 2 | ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core). |
| [`@forgeax/engine/platform-native/vite`](./platform-native--vite.md) | `game` | 17 | ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core). |
| [`@forgeax/engine/platform-native/web-compat`](./platform-native--web-compat.md) | `game` | 107 | ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core). |
| [`@forgeax/engine/platform-wechat`](./platform-wechat.md) | `game` | 35 | WeChat Mini Game host facts and native domain adapters. |
| [`@forgeax/engine/platform-wechat/standards`](./platform-wechat--standards.md) | `game` | 2 | WeChat Mini Game host facts and native domain adapters. |
| [`@forgeax/engine/platform/browser`](./platform--browser.md) | `game` | 11 | Realm-neutral host clock, native frame, display and lifecycle contracts. |
| [`@forgeax/engine/plugin`](./plugin.md) | `game` | 24 | ForgeAX entry point for the DeepSeek Cordis plugin runtime. |
| [`@forgeax/engine/profiler`](./profiler.md) | `game` | 37 | CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine. |
| [`@forgeax/engine/profiler/cli`](./profiler--cli.md) | `game` | 6 | CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine. |
| [`@forgeax/engine/profiler/schedule`](./profiler--schedule.md) | `game` | 5 | CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine. |
| [`@forgeax/engine/remote`](./remote.md) | `game` | 2 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/remote/execute`](./remote--execute.md) | `game` | 3 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/remote/introspect`](./remote--introspect.md) | `game` | 5 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/remote/server`](./remote--server.md) | `game` | 5 | ForgeAX live eval/introspection transport with structural World, renderer, assets, profiler, and execution roots. DevKit owns the public dev command surface. |
| [`@forgeax/engine/render`](./render.md) | `game` | 898 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render-kernel`](./render-kernel.md) | `game` | 1403 | Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution. |
| [`@forgeax/engine/render-kernel/kernel-module-runtime`](./render-kernel--kernel-module-runtime.md) | `game` | 1 | Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution. |
| [`@forgeax/engine/render-kernel/native`](./render-kernel--native.md) | `game` | 85 | Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution. |
| [`@forgeax/engine/render-kernel/native-cabi`](./render-kernel--native-cabi.md) | `game` | 79 | Unified Rust (WASM/native) rendering kernel with binary SceneDelta, fixed 4-BGL PSO table, FrameRecorder bytecode, transient RT pooling, and RHI/RHI-Debug execution. |
| [`@forgeax/engine/render-wasm`](./render-wasm.md) | `game` | 3 | Merged wgpu 30 + naga 30 wasm-bindgen crate exposing the render kernel and shader-pipeline raw bindings to JS; consumed by @forgeax/engine-render-kernel and @forgeax/engine-naga. AI engine users do not import this package directly. |
| [`@forgeax/engine/render-wasm/native-host`](./render-wasm--native-host.md) | `game` | 6 | Merged wgpu 30 + naga 30 wasm-bindgen crate exposing the render kernel and shader-pipeline raw bindings to JS; consumed by @forgeax/engine-render-kernel and @forgeax/engine-naga. AI engine users do not import this package directly. |
| [`@forgeax/engine/render/authoring`](./render--authoring.md) | `game` | 26 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/debug-draw`](./render--debug-draw.md) | `game` | 9 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/debug-view`](./render--debug-view.md) | `game` | 1 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal`](./render--internal.md) | `game` | 109 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/backend-contract`](./render--internal--backend-contract.md) | `game` | 3 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/host-contract`](./render--internal--host-contract.md) | `game` | 6 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/host-data`](./render--internal--host-data.md) | `game` | 14 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/internal/temporal`](./render--internal--temporal.md) | `game` | 55 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/kernel`](./render--kernel.md) | `game` | 43 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/render/tasks`](./render--tasks.md) | `game` | 2 | Canonical ECS render schemas and renderer boundary. |
| [`@forgeax/engine/rhi-debug`](./rhi-debug.md) | `game` | 209 | Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine. |
| [`@forgeax/engine/rhi-debug/browser`](./rhi-debug--browser.md) | `game` | 5 | Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine. |
| [`@forgeax/engine/rhi-debug/vite`](./rhi-debug--vite.md) | `game` | 34 | Single-file v7 RHI tape capture, FrameModel projection, deterministic fresh-backend replay, and structured AI-readable inspection for forgeax-engine. |
| [`@forgeax/engine/runtime`](./runtime.md) | `game` | 39 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/asset-publication`](./runtime--internal--asset-publication.md) | `game` | 2 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/backend-selection`](./runtime--internal--backend-selection.md) | `game` | 4 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/dev-import-transport`](./runtime--internal--dev-import-transport.md) | `game` | 2 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/renderer-host`](./runtime--internal--renderer-host.md) | `game` | 3 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/shader-publication`](./runtime--internal--shader-publication.md) | `game` | 2 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/internal/tasks`](./runtime--internal--tasks.md) | `game` | 4 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/runtime/picking`](./runtime--picking.md) | `game` | 29 | Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine. |
| [`@forgeax/engine/scene`](./scene.md) | `game` | 127 | Scene identity, hierarchy, and world transform propagation. |
| [`@forgeax/engine/scene/internal`](./scene--internal.md) | `game` | 38 | Scene identity, hierarchy, and world transform propagation. |
| [`@forgeax/engine/shader`](./shader.md) | `game` | 471 | Runtime shader registry — content-addressable manifest lookup → rhi.createShaderModule. Physically isolated from the build-time pair @forgeax/engine-shader-compiler (including ./naga) / @forgeax/engine-render-wasm (AC-06 三重闸门 grep 守护). |
| [`@forgeax/engine/shader-compiler`](./shader-compiler.md) | `game` | 133 | Build-time WGSL → wgsl/glsl/bindings 三件套 + reflection 派生 (BindGroupLayoutDescriptor[]) — 纯函数 compileShader API，AI 用户独立可复用。 |
| [`@forgeax/engine/shader-compiler/naga`](./shader-compiler--naga.md) | `game` | 36 | Build-time WGSL → wgsl/glsl/bindings 三件套 + reflection 派生 (BindGroupLayoutDescriptor[]) — 纯函数 compileShader API，AI 用户独立可复用。 |
| [`@forgeax/engine/shader-compiler/program`](./shader-compiler--program.md) | `game` | 38 | Build-time WGSL → wgsl/glsl/bindings 三件套 + reflection 派生 (BindGroupLayoutDescriptor[]) — 纯函数 compileShader API，AI 用户独立可复用。 |
| [`@forgeax/engine/terrain`](./terrain.md) | `game` | 29 | Landscape heightfield authoring, queries and deterministic section kernels. |
| [`@forgeax/engine/terrain/cook`](./terrain--cook.md) | `game` | 4 | Landscape heightfield authoring, queries and deterministic section kernels. |
| [`@forgeax/engine/three`](./three.md) | `compat` | 270 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/controls/FirstPersonControls.js`](./three--addons--controls--FirstPersonControls.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/controls/FlyControls.js`](./three--addons--controls--FlyControls.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/controls/OrbitControls.js`](./three--addons--controls--OrbitControls.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/exporters/PLYExporter.js`](./three--addons--exporters--PLYExporter.js.md) | `compat` | 5 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/helpers/AnimationPathHelper.js`](./three--addons--helpers--AnimationPathHelper.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/interactive/InteractiveGroup.js`](./three--addons--interactive--InteractiveGroup.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/interactive/SelectionHelper.js`](./three--addons--interactive--SelectionHelper.js.md) | `compat` | 2 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/libs/meshopt_decoder.module.js`](./three--addons--libs--meshopt_decoder.module.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
| [`@forgeax/engine/three/addons/loaders/DRACOLoader.js`](./three--addons--loaders--DRACOLoader.js.md) | `compat` | 1 | Three.js r187 object compatibility on the Forgeax renderer. |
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
| [`@forgeax/engine/tool-runtime`](./tool-runtime.md) | `game` | 98 | Realm-neutral typed tool contributions and terminal contracts for AI authoring. |
| [`@forgeax/engine/types`](./types.md) | `game` | 817 | POD types, union aliases, and the project-wide Result<T, E> SSOT (with `ok` / `err` factories) shared by ecs / naga / image / gltf / console / render-graph / shader / future renderer packages (math-free). |
| [`@forgeax/engine/types/inspector-client`](./types--inspector-client.md) | `game` | 5 | POD types, union aliases, and the project-wide Result<T, E> SSOT (with `ok` / `err` factories) shared by ecs / naga / image / gltf / console / render-graph / shader / future renderer packages (math-free). |
| [`@forgeax/engine/ui`](./ui.md) | `game` | 27 |  |
| [`@forgeax/engine/ui-blitz`](./ui-blitz.md) | `game` | 44 | Persistent Blitz HTML/CSS binding and standard DOM facade for native hosts. |
| [`@forgeax/engine/ui/authoring`](./ui--authoring.md) | `game` | 14 |  |
| [`@forgeax/engine/ui/importer`](./ui--importer.md) | `game` | 3 |  |
| [`@forgeax/engine/ui/localization`](./ui--localization.md) | `game` | 4 |  |
| [`@forgeax/engine/ui/native-bundle`](./ui--native-bundle.md) | `game` | 4 |  |
| [`@forgeax/engine/ui/preview`](./ui--preview.md) | `game` | 21 |  |
| [`@forgeax/engine/vfx`](./vfx.md) | `game` | 146 | Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts. |
| [`@forgeax/engine/vfx-compiler`](./vfx-compiler.md) | `game` | 35 | Build-time composition, validation, reflection, and deterministic cooking for authored VFX WGSL hooks. |
| [`@forgeax/engine/vfx/internal`](./vfx--internal.md) | `game` | 1 | Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts. |
| [`@forgeax/engine/vfx/render`](./vfx--render.md) | `game` | 42 | Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts. |
| [`@forgeax/engine/vite-plugin-pack`](./vite-plugin-pack.md) | `game` | 8 | Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system. |
| [`@forgeax/engine/vite-plugin-pack/http-artifact`](./vite-plugin-pack--http-artifact.md) | `game` | 5 | Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system. |
| [`@forgeax/engine/vite-plugin-shader`](./vite-plugin-shader.md) | `game` | 36 | Vite plugin: thin forwarding shell over @forgeax/engine-shader-compiler — 4 hook (load/transform/generateBundle/handleHotUpdate) + ShaderError → RollupLog wrap (hint 顶层 + meta 双投影). |
| [`@forgeax/engine/water`](./water.md) | `game` | 286 |  |
| [`@forgeax/engine/water/app`](./water--app.md) | `game` | 1 |  |
| [`@forgeax/engine/water/caustics`](./water--caustics.md) | `game` | 13 |  |
| [`@forgeax/engine/water/internal`](./water--internal.md) | `game` | 21 |  |
| [`@forgeax/engine/water/render`](./water--render.md) | `game` | 10 |  |
| [`@forgeax/engine/water/scene`](./water--scene.md) | `game` | 25 |  |
| [`@forgeax/engine/xr`](./xr.md) | `game` | 109 | Vendor-neutral OpenXR 1.1 Full-Space ECS core, FXR1 zero-allocation binary frame codec, spatial UI ray bridge, and Tier 1 mock XR transport. |
