# Closed Error Codes

> ForgeAX Engine 0.7.0 · 1199 closed Result error codes extracted from public TypeScript unions

## @forgeax/engine/animation (29)

| Code | Type | Summary |
|---|---|---|
| `animation-asset-kind-mismatch` | `AnimationAssetErrorCode` | Closed animation-domain failure codes for durable GUID projection. |
| `animation-asset-not-found` | `AnimationAssetErrorCode` | Closed animation-domain failure codes for durable GUID projection. |
| `animation-asset-stale` | `AnimationAssetErrorCode` | Closed animation-domain failure codes for durable GUID projection. |
| `animation-blend-space-invalid` | `AnimationBlendErrorCode` |  |
| `animation-mask-invalid` | `AnimationBlendErrorCode` |  |
| `animation-playback-invalid` | `AnimationPlaybackErrorCode` |  |
| `animation-player-mask-length-mismatch` | `AnimationBlendErrorCode` |  |
| `animation-property-binding-conflict` | `AnimationBindingErrorCode` |  |
| `animation-property-binding-invalid` | `AnimationBindingErrorCode` |  |
| `animation-property-binding-missing` | `AnimationBindingErrorCode` |  |
| `animation-property-sampler-invalid` | `AnimationBindingErrorCode` |  |
| `animation-property-target-stale` | `AnimationBindingErrorCode` |  |
| `animation-retarget-clip-invalid` | `AnimationBindingErrorCode` |  |
| `animation-root-motion-invalid` | `AnimationPlaybackErrorCode` |  |
| `animation-skeleton-invalid` | `AnimationBindingErrorCode` |  |
| `animation-skeleton-stale` | `AnimationBindingErrorCode` |  |
| `animation-solver-options-invalid` | `AnimationBindingErrorCode` |  |
| `animation-solver-write-failed` | `AnimationBindingErrorCode` |  |
| `animation-target-bind-failed` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-capacity-reserve-failed` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-id-duplicate` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-id-invalid` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-invalid` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-name-missing` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-outside-player-root` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-player-conflict` | `BindAnimationTargetsErrorCode` |  |
| `animation-target-player-invalid` | `BindAnimationTargetsErrorCode` |  |
| `animation-timeline-invalid` | `AnimationPlaybackErrorCode` |  |
| `animation-timeline-overflow` | `AnimationPlaybackErrorCode` |  |

## @forgeax/engine/animation/skeletal-motion (5)

| Code | Type | Summary |
|---|---|---|
| `animation-motion-conflict` | `SkeletalMotionErrorCode` |  |
| `animation-motion-failed` | `SkeletalMotionErrorCode` |  |
| `animation-motion-invalid` | `SkeletalMotionErrorCode` |  |
| `animation-motion-stale` | `SkeletalMotionErrorCode` |  |
| `animation-motion-unavailable` | `SkeletalMotionErrorCode` |  |

## @forgeax/engine/animation/spline-ik (4)

| Code | Type | Summary |
|---|---|---|
| `spline-ik-conflict` | `SplineIKErrorCode` |  |
| `spline-ik-invalid` | `SplineIKErrorCode` |  |
| `spline-ik-length-unreachable` | `SplineIKErrorCode` |  |
| `spline-ik-stale` | `SplineIKErrorCode` |  |

## @forgeax/engine/app (30)

| Code | Type | Summary |
|---|---|---|
| `app-already-running` | `AppErrorCode` |  |
| `app-canvas-detached` | `AppErrorCode` |  |
| `app-execution-bootstrap-failed` | `AppErrorCode` |  |
| `app-execution-deadline-exceeded` | `AppErrorCode` |  |
| `app-execution-kernel-failed` | `AppErrorCode` |  |
| `app-execution-rebuild-failed` | `AppErrorCode` |  |
| `app-execution-worker-unavailable` | `AppErrorCode` |  |
| `app-frame-step-invalid` | `AppErrorCode` |  |
| `app-not-started` | `AppErrorCode` |  |
| `app-plugin-activation-failed` | `AppErrorCode` |  |
| `app-pointer-lock-failed` | `AppErrorCode` |  |
| `app-renderer-inspection-unavailable` | `AppErrorCode` |  |
| `app-system-update-failed` | `AppErrorCode` |  |
| `import-failed` | `LoadGameErrorCode` |  |
| `invalid-format` | `LoadGameErrorCode` |  |
| `invalid-index` | `WorldStreamingErrorCode` |  |
| `invalid-source` | `WorldStreamingErrorCode` |  |
| `level-assets-unavailable` | `LevelErrorCode` |  |
| `level-failed` | `WorldStreamingErrorCode` |  |
| `level-invalid-scene` | `LevelErrorCode` |  |
| `level-invalid-target` | `LevelErrorCode` |  |
| `level-load-failed` | `LevelErrorCode` |  |
| `level-owner-closed` | `LevelErrorCode` |  |
| `level-participation-failed` | `LevelErrorCode` |  |
| `level-release-failed` | `LevelErrorCode` |  |
| `level-request-superseded` | `LevelErrorCode` |  |
| `module-not-found` | `LoadGameErrorCode` |  |
| `point-shadow-budget-exceeded` | `PointShadowRecipeErrorCode` |  |
| `point-shadow-capability-missing` | `PointShadowRecipeErrorCode` |  |
| `point-shadow-invalid-request` | `PointShadowRecipeErrorCode` |  |

## @forgeax/engine/assets-runtime (8)

| Code | Type | Summary |
|---|---|---|
| `asset-artifact-integrity-mismatch` | `MaterialLoadErrorCode` |  |
| `asset-artifact-missing` | `MaterialLoadErrorCode` |  |
| `material-cook-record-invalid` | `MaterialLoadErrorCode` |  |
| `material-reference-not-ready` | `MaterialLoadErrorCode` |  |
| `material-specialization-not-cooked` | `MaterialLoadErrorCode` |  |
| `mesh-ssbo-ceiling-reached` | `AssetRuntimeErrorCode` | Closed union of asset-cluster error codes. |
| `scene-collect-asset-guid-unresolved` | `AssetRuntimeErrorCode` | Closed union of asset-cluster error codes. |
| `scene-collect-entity-ref-out-of-closure` | `AssetRuntimeErrorCode` | Closed union of asset-cluster error codes. |

## @forgeax/engine/audio (7)

| Code | Type | Summary |
|---|---|---|
| `bus-not-found` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `context-creation-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `context-suspended` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `control-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `decode-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `invalid-clip-handle` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `stream-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |

## @forgeax/engine/codec (7)

| Code | Type | Summary |
|---|---|---|
| `codec-init-failed` | `CodecErrorCode` | Order-locked closed union of codec error codes. |
| `decompression-failed` | `CodecErrorCode` | Order-locked closed union of codec error codes. |
| `ktx2-encode-failed` | `CodecErrorCode` | Order-locked closed union of codec error codes. |
| `ktx2-native-unsupported` | `CodecErrorCode` | Order-locked closed union of codec error codes. |
| `ktx2-parse-failed` | `CodecErrorCode` | Order-locked closed union of codec error codes. |
| `ktx2-unsupported-scheme` | `CodecErrorCode` | Order-locked closed union of codec error codes. |
| `transcode-failed` | `CodecErrorCode` | Order-locked closed union of codec error codes. |

## @forgeax/engine/ddc (9)

| Code | Type | Summary |
|---|---|---|
| `ddc-entry-conflict` | `DdcEntryErrorCode` |  |
| `ddc-entry-incomplete` | `DdcEntryErrorCode` |  |
| `ddc-entry-invalid` | `DdcEntryErrorCode` |  |
| `ddc-generation-conflict` | `DdcContractErrorCode` |  |
| `ddc-head-conflict` | `DdcContractErrorCode` |  |
| `ddc-lease-expired` | `DdcContractErrorCode` |  |
| `ddc-object-conflict` | `DdcContractErrorCode` |  |
| `ddc-project-root-required` | `DdcContractErrorCode` |  |
| `ddc-scope-mismatch` | `DdcContractErrorCode` |  |

## @forgeax/engine/ddc/errors (9)

| Code | Type | Summary |
|---|---|---|
| `ddc-entry-conflict` | `DdcEntryErrorCode` |  |
| `ddc-entry-incomplete` | `DdcEntryErrorCode` |  |
| `ddc-entry-invalid` | `DdcEntryErrorCode` |  |
| `ddc-generation-conflict` | `DdcContractErrorCode` |  |
| `ddc-head-conflict` | `DdcContractErrorCode` |  |
| `ddc-lease-expired` | `DdcContractErrorCode` |  |
| `ddc-object-conflict` | `DdcContractErrorCode` |  |
| `ddc-project-root-required` | `DdcContractErrorCode` |  |
| `ddc-scope-mismatch` | `DdcContractErrorCode` |  |

## @forgeax/engine/debug-draw (4)

| Code | Type | Summary |
|---|---|---|
| `buffer-allocation-failed` | `DebugDrawErrorCode` | Closed {@link DebugDrawErrorCode} union. |
| `flushed-after-destroy` | `DebugDrawErrorCode` | Closed {@link DebugDrawErrorCode} union. |
| `pipeline-create-failed` | `DebugDrawErrorCode` | Closed {@link DebugDrawErrorCode} union. |
| `viewProj-required` | `DebugDrawErrorCode` | Closed {@link DebugDrawErrorCode} union. |

## @forgeax/engine/devkit (11)

| Code | Type | Summary |
|---|---|---|
| `known-project-directory-invalid` | `KnownProjectErrorCode` |  |
| `known-project-identity-changed` | `KnownProjectErrorCode` |  |
| `known-project-store-cleanup-failed` | `KnownProjectErrorCode` |  |
| `known-project-store-corrupt` | `KnownProjectErrorCode` |  |
| `known-project-store-io` | `KnownProjectErrorCode` |  |
| `known-project-store-lock-timeout` | `KnownProjectErrorCode` |  |
| `play-not-ready` | `PlayErrorCode` | Closed failure codes of `forgeax project play`. |
| `play-runtime-failed` | `PlayErrorCode` | Closed failure codes of `forgeax project play`. |
| `play-script-invalid` | `PlayErrorCode` | Closed failure codes of `forgeax project play`. |
| `play-step-failed` | `PlayErrorCode` | Closed failure codes of `forgeax project play`. |
| `play-timeout` | `PlayErrorCode` | Closed failure codes of `forgeax project play`. |

## @forgeax/engine/ecs (76)

| Code | Type | Summary |
|---|---|---|
| `array-range-out-of-bounds` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-budget-exceeded` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-cpu-data-unavailable` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-fetch-failed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-format-unsupported` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-invalid-value` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-invalidated` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-not-found` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-not-imported` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-not-ready` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-owner-closed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-parse-failed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-reference-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `asset-write-conflict` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `catalog-source-unconfigured` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `change-epoch-exhausted` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `command-failed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `component-already-present` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `component-field-invalid-value` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `component-not-defined` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `component-not-present` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `cubemap-handle-missing` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `cyclic-dependency` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `derived-range-out-of-bounds` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `derived-write-active` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `device-unsupported` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `ibl-precompute-not-dispatched` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `invalid-source-format` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `load-failed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `loader-not-registered` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `managed-array-invalid-value` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `managed-buffer-out-of-bounds` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `material-circular-inheritance` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `material-shader-ref-broken` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `memory-allocation-failed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `memory-budget-exceeded` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `memory-handle-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `memory-request-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `memory-scope-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mesh-asset-material-slot-index-out-of-range` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mesh-asset-submeshes-empty` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mesh-bin-contract-violation` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mesh-renderer-material-override-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mesh-renderer-material-override-overflow` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mesh-submesh-index-range-out-of-bounds` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mesh-vertex-stride-mismatch` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `mipgen-unsupported-compressed-format` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `relationship-detach-mismatch` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `relationship-self-cycle` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `remove-essential-component` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `resource-not-found` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `schedule-scope-mismatch` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `shared-field-invalid-value` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `shared-kernel-failed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `shared-kernel-ineligible` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `shared-ref-double-release` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `shared-ref-payload-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `shared-ref-released` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `shared-ref-stale` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `source-not-imported` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `spawn-data-unknown-field` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `stale-entity` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `system-before-unknown` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `system-failed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `system-set-not-registered` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `texture-source-not-imported` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `tileset-region-index-out-of-range` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `tileset-tile-entry-malformed` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `time-config-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `time-delta-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `time-scale-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `time-scale-lease-released` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `unique-ref-double-release` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `unique-ref-released` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `unique-ref-stale` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `world-poisoned` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |

## @forgeax/engine/fbx (3)

| Code | Type | Summary |
|---|---|---|
| `fbx-animation-target-invalid` | `FbxErrorCode` | Closed `FbxErrorCode` union derived from the private `DetailFor` map below. |
| `fbx-lod-display-mode-unsupported` | `FbxErrorCode` | Closed `FbxErrorCode` union derived from the private `DetailFor` map below. |
| `fbx-mesh-type-unsupported` | `FbxErrorCode` | Closed `FbxErrorCode` union derived from the private `DetailFor` map below. |

## @forgeax/engine/gltf (33)

| Code | Type | Summary |
|---|---|---|
| `ambiguous-source-key` | `GltfSourceKeyErrorCode` |  |
| `duplicate-source-key` | `GltfSourceKeyErrorCode` |  |
| `gltf-accessor-type-mismatch` | `GltfErrorCode` |  |
| `gltf-animation-cubicspline-unsupported` | `GltfErrorCode` |  |
| `gltf-animation-sampler-invalid` | `GltfErrorCode` |  |
| `gltf-animation-target-invalid` | `GltfErrorCode` |  |
| `gltf-buffer-out-of-bounds` | `GltfErrorCode` |  |
| `gltf-camera-invalid` | `GltfErrorCode` |  |
| `gltf-color-accessor-malformed` | `GltfErrorCode` |  |
| `gltf-color-accessor-unsupported` | `GltfErrorCode` |  |
| `gltf-draco-decode-failed` | `GltfErrorCode` |  |
| `gltf-draco-decoder-required` | `GltfErrorCode` |  |
| `gltf-extension-unsupported` | `GltfErrorCode` |  |
| `gltf-image-extract-failed` | `GltfErrorCode` |  |
| `gltf-image-mime-unsupported` | `GltfErrorCode` |  |
| `gltf-instancing-count-mismatch` | `GltfErrorCode` |  |
| `gltf-lod-invalid` | `GltfErrorCode` |  |
| `gltf-malformed-header` | `GltfErrorCode` |  |
| `gltf-material-physical-invalid` | `GltfErrorCode` |  |
| `gltf-material-transmission-invalid` | `GltfErrorCode` |  |
| `gltf-mesh-bridge-invalid` | `GltfErrorCode` |  |
| `gltf-meshopt-decode-failed` | `GltfErrorCode` |  |
| `gltf-meshopt-decoder-required` | `GltfErrorCode` |  |
| `gltf-meta-missing` | `GltfErrorCode` |  |
| `gltf-morph-invalid` | `GltfErrorCode` |  |
| `gltf-morph-unsupported` | `GltfErrorCode` |  |
| `gltf-skin-attr-asymmetric` | `GltfErrorCode` |  |
| `gltf-skin-joint-count-exceeded` | `GltfErrorCode` |  |
| `gltf-skin-joint-name-missing` | `GltfErrorCode` |  |
| `gltf-texture-load-failed` | `GltfErrorCode` |  |
| `gltf-version-unsupported` | `GltfErrorCode` |  |
| `mesh-material-slot-topology-change` | `GltfSourceKeyErrorCode` |  |
| `missing-source-key` | `GltfSourceKeyErrorCode` |  |

## @forgeax/engine/graphics-extras (4)

| Code | Type | Summary |
|---|---|---|
| `video-autoplay-blocked` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |
| `video-frame-capture-failed` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |
| `video-frame-unsupported` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |
| `video-load-failed` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |

## @forgeax/engine/host (12)

| Code | Type | Summary |
|---|---|---|
| `host-assembly-activation-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-cleanup-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-invalid` | `HostAssemblyErrorCode` |  |
| `host-assembly-module-missing` | `HostAssemblyErrorCode` |  |
| `host-assembly-module-version-mismatch` | `HostAssemblyErrorCode` |  |
| `host-assembly-not-ready` | `HostAssemblyErrorCode` |  |
| `host-assembly-reload-required` | `HostAssemblyErrorCode` |  |
| `host-assembly-request-aborted` | `HostAssemblyErrorCode` |  |
| `host-assembly-revision-mismatch` | `HostAssemblyErrorCode` |  |
| `host-assembly-service-unavailable` | `HostAssemblyErrorCode` |  |
| `host-assembly-stale-request` | `HostAssemblyErrorCode` |  |
| `host-transport-failure` | `HostAssemblyErrorCode` |  |

## @forgeax/engine/host/protocol (12)

| Code | Type | Summary |
|---|---|---|
| `host-assembly-activation-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-cleanup-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-invalid` | `HostAssemblyErrorCode` |  |
| `host-assembly-module-missing` | `HostAssemblyErrorCode` |  |
| `host-assembly-module-version-mismatch` | `HostAssemblyErrorCode` |  |
| `host-assembly-not-ready` | `HostAssemblyErrorCode` |  |
| `host-assembly-reload-required` | `HostAssemblyErrorCode` |  |
| `host-assembly-request-aborted` | `HostAssemblyErrorCode` |  |
| `host-assembly-revision-mismatch` | `HostAssemblyErrorCode` |  |
| `host-assembly-service-unavailable` | `HostAssemblyErrorCode` |  |
| `host-assembly-stale-request` | `HostAssemblyErrorCode` |  |
| `host-transport-failure` | `HostAssemblyErrorCode` |  |

## @forgeax/engine/import (24)

| Code | Type | Summary |
|---|---|---|
| `duplicate-source-key` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `guid-mismatch` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `import-internal-error` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `import-produced-no-assets` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `importer-not-registered` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `invalid-source-override-payload` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `invalid-source-overrides` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `lightmap-uv-missing` | `LightmapUvErrorCode` |  |
| `lightmap-uv-out-of-range` | `LightmapUvErrorCode` |  |
| `lightmap-uv-overlap` | `LightmapUvErrorCode` |  |
| `lod-lightmap-uv-mismatch` | `LightmapUvErrorCode` |  |
| `mesh-lod-authority-conflict` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-lod-contract-invalid` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-lod-topology-change` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-material-slot-topology-change` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `source-package-conversion-failed` | `SourcePackageErrorCode` |  |
| `source-package-ddc-failed` | `SourcePackageErrorCode` |  |
| `source-package-guid-closure-mismatch` | `SourcePackageErrorCode` |  |
| `source-package-importer-missing` | `SourcePackageErrorCode` |  |
| `source-package-meta-invalid` | `SourcePackageErrorCode` |  |
| `source-package-publication-invalid` | `SourcePackageErrorCode` |  |
| `source-read-failed` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `source-validation-failed` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `unknown-source-key` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |

## @forgeax/engine/modeling (32)

| Code | Type | Summary |
|---|---|---|
| `delivery-invalid-argument` | `DeliveryErrorCode` |  |
| `delivery-kernel-failed` | `DeliveryErrorCode` |  |
| `delivery-no-size-fits` | `DeliveryErrorCode` |  |
| `delivery-part-refused` | `DeliveryErrorCode` |  |
| `model-cancelled` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-capability-unavailable` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-degenerate` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-internal` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-invalid-argument` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-op-no-effect` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-partial` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-precondition` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-selection-cardinality` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-selection-empty` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-solver-diverged` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `model-work-budget` | `ModelingErrorCode` | Closed failure vocabulary of the modeling kernel. |
| `pose-fixed-joint` | `RigPoseErrorCode` |  |
| `pose-follower-driven` | `RigPoseErrorCode` |  |
| `pose-out-of-range` | `RigPoseErrorCode` |  |
| `pose-unknown-joint` | `RigPoseErrorCode` |  |
| `pose-value-shape` | `RigPoseErrorCode` |  |
| `scene-asset-unmeasurable` | `SceneManifestErrorCode` |  |
| `scene-duplicate-asset-id` | `SceneManifestErrorCode` |  |
| `scene-duplicate-placement-name` | `SceneManifestErrorCode` |  |
| `scene-invalid-lod-distances` | `SceneManifestErrorCode` |  |
| `scene-invalid-position` | `SceneManifestErrorCode` |  |
| `scene-invalid-profile` | `SceneManifestErrorCode` |  |
| `scene-invalid-rotation` | `SceneManifestErrorCode` |  |
| `scene-invalid-scale` | `SceneManifestErrorCode` |  |
| `scene-no-assets` | `SceneManifestErrorCode` |  |
| `scene-no-placements` | `SceneManifestErrorCode` |  |
| `scene-unknown-asset` | `SceneManifestErrorCode` |  |

## @forgeax/engine/naga (13)

| Code | Type | Summary |
|---|---|---|
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |

## @forgeax/engine/navigation (6)

| Code | Type | Summary |
|---|---|---|
| `navigation-invalid-input` | `NavigationErrorCode` |  |
| `navigation-invalid-node` | `NavigationErrorCode` |  |
| `navigation-projection-limit` | `NavigationErrorCode` |  |
| `navigation-projection-miss` | `NavigationErrorCode` |  |
| `navigation-query-limit` | `NavigationErrorCode` |  |
| `navigation-unreachable` | `NavigationErrorCode` |  |

## @forgeax/engine/net (20)

| Code | Type | Summary |
|---|---|---|
| `ack-retry-exhausted` | `NetErrorCode` |  |
| `already-closed` | `EndpointErrorCode` | Transport-level endpoint error codes (requirements AC-02, AC-13). |
| `apply-invariant-failed` | `NetErrorCode` |  |
| `connection-closed` | `EndpointErrorCode` | Transport-level endpoint error codes (requirements AC-02, AC-13). |
| `connection-failed` | `EndpointErrorCode` | Transport-level endpoint error codes (requirements AC-02, AC-13). |
| `decode-invalid-payload` | `NetErrorCode` |  |
| `decode-limit-exceeded` | `NetErrorCode` |  |
| `handshake-profile-mismatch` | `NetErrorCode` |  |
| `identity-invalid` | `NetErrorCode` |  |
| `ordering-invalid-tick` | `NetErrorCode` |  |
| `peer-not-found` | `EndpointErrorCode` | Transport-level endpoint error codes (requirements AC-02, AC-13). |
| `protocol-unsupported-version` | `NetErrorCode` |  |
| `recovery-exhausted` | `NetErrorCode` |  |
| `recovery-policy-invalid` | `NetErrorCode` |  |
| `recovery-rejected` | `NetErrorCode` |  |
| `remap-unresolved-reference` | `NetErrorCode` |  |
| `schema-invalid` | `NetErrorCode` |  |
| `send-failed` | `EndpointErrorCode` | Transport-level endpoint error codes (requirements AC-02, AC-13). |
| `session-capacity-exceeded` | `NetErrorCode` |  |
| `session-illegal-transition` | `NetErrorCode` |  |

## @forgeax/engine/pack (22)

| Code | Type | Summary |
|---|---|---|
| `asset-not-found` | `PackAuthoringErrorCode` |  |
| `asset-not-ready` | `PackAuthoringErrorCode` |  |
| `asset-subject-ambiguous` | `PackAuthoringErrorCode` |  |
| `pack-content-dependency-stalled` | `PackAuthoringErrorCode` |  |
| `pack-guid-collision` | `PackAuthoringErrorCode` |  |
| `pack-module-not-found` | `PackAuthoringErrorCode` |  |
| `pack-output-not-materialized` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-conflict` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-kind-invalid` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-missing` | `PackAuthoringErrorCode` |  |
| `pack-package-id-collision` | `PackAuthoringErrorCode` |  |
| `pack-package-id-invalid` | `PackAuthoringErrorCode` |  |
| `pack-parameter-invalid` | `PackAuthoringErrorCode` |  |
| `pack-parent-cycle` | `PackAuthoringErrorCode` |  |
| `pack-parent-has-no-parameters` | `PackAuthoringErrorCode` |  |
| `pack-parent-not-found` | `PackAuthoringErrorCode` |  |
| `pack-source-key-invalid` | `PackAuthoringErrorCode` |  |
| `pack-source-mutation-unsupported` | `PackAuthoringErrorCode` |  |
| `pack-source-not-found` | `PackAuthoringErrorCode` |  |
| `pack-source-path-invalid` | `PackAuthoringErrorCode` |  |
| `pack-source-revision-conflict` | `PackAuthoringErrorCode` |  |
| `pack-source-write-failed` | `PackAuthoringErrorCode` |  |

## @forgeax/engine/pack/build (27)

| Code | Type | Summary |
|---|---|---|
| `asset-not-found` | `PackAuthoringErrorCode` |  |
| `asset-not-ready` | `PackAuthoringErrorCode` |  |
| `asset-subject-ambiguous` | `PackAuthoringErrorCode` |  |
| `catalog-host-kind-conflict` | `CatalogBuildErrorCode` |  |
| `catalog-meta-schema-invalid` | `CatalogBuildErrorCode` |  |
| `catalog-raw-source-unsupported` | `CatalogBuildErrorCode` |  |
| `catalog-scan-failed` | `CatalogBuildErrorCode` |  |
| `catalog-scriptable-pack-invalid` | `CatalogBuildErrorCode` |  |
| `pack-content-dependency-stalled` | `PackAuthoringErrorCode` |  |
| `pack-guid-collision` | `PackAuthoringErrorCode` |  |
| `pack-module-not-found` | `PackAuthoringErrorCode` |  |
| `pack-output-not-materialized` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-conflict` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-kind-invalid` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-missing` | `PackAuthoringErrorCode` |  |
| `pack-package-id-collision` | `PackAuthoringErrorCode` |  |
| `pack-package-id-invalid` | `PackAuthoringErrorCode` |  |
| `pack-parameter-invalid` | `PackAuthoringErrorCode` |  |
| `pack-parent-cycle` | `PackAuthoringErrorCode` |  |
| `pack-parent-has-no-parameters` | `PackAuthoringErrorCode` |  |
| `pack-parent-not-found` | `PackAuthoringErrorCode` |  |
| `pack-source-key-invalid` | `PackAuthoringErrorCode` |  |
| `pack-source-mutation-unsupported` | `PackAuthoringErrorCode` |  |
| `pack-source-not-found` | `PackAuthoringErrorCode` |  |
| `pack-source-path-invalid` | `PackAuthoringErrorCode` |  |
| `pack-source-revision-conflict` | `PackAuthoringErrorCode` |  |
| `pack-source-write-failed` | `PackAuthoringErrorCode` |  |

## @forgeax/engine/pack/source (22)

| Code | Type | Summary |
|---|---|---|
| `asset-not-found` | `PackAuthoringErrorCode` |  |
| `asset-not-ready` | `PackAuthoringErrorCode` |  |
| `asset-subject-ambiguous` | `PackAuthoringErrorCode` |  |
| `pack-content-dependency-stalled` | `PackAuthoringErrorCode` |  |
| `pack-guid-collision` | `PackAuthoringErrorCode` |  |
| `pack-module-not-found` | `PackAuthoringErrorCode` |  |
| `pack-output-not-materialized` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-conflict` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-kind-invalid` | `PackAuthoringErrorCode` |  |
| `pack-output-reference-missing` | `PackAuthoringErrorCode` |  |
| `pack-package-id-collision` | `PackAuthoringErrorCode` |  |
| `pack-package-id-invalid` | `PackAuthoringErrorCode` |  |
| `pack-parameter-invalid` | `PackAuthoringErrorCode` |  |
| `pack-parent-cycle` | `PackAuthoringErrorCode` |  |
| `pack-parent-has-no-parameters` | `PackAuthoringErrorCode` |  |
| `pack-parent-not-found` | `PackAuthoringErrorCode` |  |
| `pack-source-key-invalid` | `PackAuthoringErrorCode` |  |
| `pack-source-mutation-unsupported` | `PackAuthoringErrorCode` |  |
| `pack-source-not-found` | `PackAuthoringErrorCode` |  |
| `pack-source-path-invalid` | `PackAuthoringErrorCode` |  |
| `pack-source-revision-conflict` | `PackAuthoringErrorCode` |  |
| `pack-source-write-failed` | `PackAuthoringErrorCode` |  |

## @forgeax/engine/path (4)

| Code | Type | Summary |
|---|---|---|
| `path-binding-invalid` | `PathErrorCode` |  |
| `path-invalid-input` | `PathErrorCode` |  |
| `path-motion-conflict` | `PathErrorCode` |  |
| `path-parent-frame-unsupported` | `PathErrorCode` |  |

## @forgeax/engine/physics (45)

| Code | Type | Summary |
|---|---|---|
| `backend-not-registered` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `body-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `collider-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `controller-requires-kinematic` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `derived-backend-failed` | `DerivedPhysicsErrorCode` |  |
| `derived-body-not-found` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-budget-exceeded` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-cancelled` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-invalid` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-not-found` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-pending` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-stale` | `DerivedPhysicsErrorCode` |  |
| `derived-constraint-invalid` | `DerivedPhysicsErrorCode` |  |
| `derived-constraint-not-found` | `DerivedPhysicsErrorCode` |  |
| `derived-constraint-stale` | `DerivedPhysicsErrorCode` |  |
| `derived-mass-invalid` | `DerivedPhysicsErrorCode` |  |
| `derived-physics-disposed` | `DerivedPhysicsErrorCode` |  |
| `derived-recovery-invalid` | `DerivedPhysicsErrorCode` |  |
| `derived-shape-duplicate` | `DerivedPhysicsErrorCode` |  |
| `derived-shape-invalid` | `DerivedPhysicsErrorCode` |  |
| `derived-shape-unsupported` | `DerivedPhysicsErrorCode` |  |
| `derived-world-mismatch` | `DerivedPhysicsErrorCode` |  |
| `fixed-backend-failed` | `PhysicsFixedErrorCode` |  |
| `fixed-body-missing` | `PhysicsFixedErrorCode` |  |
| `fixed-generation-stale` | `PhysicsFixedErrorCode` |  |
| `fixed-input-invalid` | `PhysicsFixedErrorCode` |  |
| `fixed-operation-unavailable` | `PhysicsFixedErrorCode` |  |
| `fixed-step-stale` | `PhysicsFixedErrorCode` |  |
| `invalid-body-config` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `managed-body-missing` | `ManagedPhysicsErrorCode` |  |
| `managed-joint-invalid` | `ManagedPhysicsErrorCode` |  |
| `managed-physics-failed` | `ManagedPhysicsErrorCode` |  |
| `managed-physics-unavailable` | `ManagedPhysicsErrorCode` |  |
| `pair-isolation-backend-unavailable` | `PairIsolationErrorCode` |  |
| `pair-isolation-body-unavailable` | `PairIsolationErrorCode` |  |
| `pair-isolation-budget-exceeded` | `PairIsolationErrorCode` |  |
| `pair-isolation-busy` | `PairIsolationErrorCode` |  |
| `pair-isolation-entity-invalid` | `PairIsolationErrorCode` |  |
| `pair-isolation-world-mismatch` | `PairIsolationErrorCode` |  |
| `physics-query-failed` | `PhysicsQueryErrorCode` |  |
| `physics-query-invalid` | `PhysicsQueryErrorCode` |  |
| `physics-query-unavailable` | `PhysicsQueryErrorCode` |  |
| `step-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `wasm-load-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `wasm-simd-unsupported` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |

## @forgeax/engine/picking (1)

| Code | Type | Summary |
|---|---|---|
| `camera-component-missing` | `PickErrorCode` |  |

## @forgeax/engine/platform (13)

| Code | Type | Summary |
|---|---|---|
| `cancelled` | `StorageErrorCode` |  |
| `closed` | `StorageErrorCode` |  |
| `commit-unknown` | `StorageErrorCode` |  |
| `invalid-input` | `StorageErrorCode` |  |
| `io` | `StorageErrorCode` |  |
| `missing` | `StorageErrorCode` |  |
| `platform-clock-invalid` | `PlatformErrorCode` |  |
| `platform-display-invalid` | `PlatformErrorCode` |  |
| `platform-disposed` | `PlatformErrorCode` |  |
| `platform-operation-failed` | `PlatformErrorCode` |  |
| `platform-unavailable` | `PlatformErrorCode` |  |
| `quota` | `StorageErrorCode` |  |
| `unavailable` | `StorageErrorCode` |  |

## @forgeax/engine/profiler (8)

| Code | Type | Summary |
|---|---|---|
| `capture-already-active` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |
| `capture-boundary-invalid` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |
| `capture-state-invalid` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |
| `phase-catalog-conflict` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |
| `phase-catalog-provider-failed` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |
| `profile-sink-failed` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |
| `profile-source-failed` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |
| `profiler-not-enabled` | `ProfilerErrorCode` | Closed expected-failure vocabulary derived from the public profiler error owner. |

## @forgeax/engine/project (6)

| Code | Type | Summary |
|---|---|---|
| `forge-guid-malformed` | `GameProjectErrorCode` |  |
| `forge-missing` | `GameProjectErrorCode` |  |
| `forge-parse-failed` | `GameProjectErrorCode` |  |
| `forge-scene-unresolved` | `GameProjectErrorCode` |  |
| `forge-schema-invalid` | `GameProjectErrorCode` |  |
| `forge-unknown-field` | `GameProjectErrorCode` |  |

## @forgeax/engine/remote (5)

| Code | Type | Summary |
|---|---|---|
| `eval-result-not-serializable` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `script-runtime-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `script-syntax-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `server-not-running` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `server-startup-failed` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |

## @forgeax/engine/remote/errors (5)

| Code | Type | Summary |
|---|---|---|
| `eval-result-not-serializable` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `script-runtime-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `script-syntax-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `server-not-running` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `server-startup-failed` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |

## @forgeax/engine/render (164)

| Code | Type | Summary |
|---|---|---|
| `alpha-mask-mismatch` | `GpuDrivenPreparationErrorCode` |  |
| `asset-binding-failed` | `RenderErrorCode` |  |
| `atmosphere-invalid-parameter` | `RenderErrorCode` |  |
| `auto-exposure-capability-unavailable` | `RenderErrorCode` |  |
| `auto-exposure-invalid-parameter` | `RenderErrorCode` |  |
| `auto-exposure-stage-failed` | `RenderErrorCode` |  |
| `auto-exposure-stale-generation` | `RenderErrorCode` |  |
| `barrel-distortion-invalid-parameter` | `RenderErrorCode` |  |
| `camera-antialias-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-bloom-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-color-grading-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-exposure-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-exposure-mode-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-projection-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-tonemap-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-transparency-invalid` | `CameraErrorCode` | Closed validation failures for the Camera authoring/column boundary. |
| `camera-view-invalid` | `RenderErrorCode` |  |
| `cleanup-failed` | `RenderErrorCode` |  |
| `cloud-layer-cache-invalid` | `RenderErrorCode` |  |
| `cloud-layer-capability-missing` | `RenderErrorCode` |  |
| `cloud-layer-invalid-parameter` | `RenderErrorCode` |  |
| `cloud-layer-owner-conflict` | `RenderErrorCode` |  |
| `cloud-layer-resource-failed` | `RenderErrorCode` |  |
| `debug-overlay-failed` | `RenderErrorCode` |  |
| `depth-of-field-invalid-params` | `DepthOfFieldErrorCode` |  |
| `depth-of-field-orthographic-unsupported` | `DepthOfFieldErrorCode` |  |
| `device-operation-failed` | `RenderErrorCode` |  |
| `domain-overflow` | `DynamicInputErrorCode` |  |
| `dynamic-geometry-budget-exceeded` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-candidate-not-found` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-candidate-state` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-disposed` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-generation-mismatch` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-gpu-failed` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-gpu-not-ready` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-invalid` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-ordering-required` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-receipt-mismatch` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-stale` | `DynamicGeometryErrorCode` |  |
| `dynamic-geometry-world-not-attached` | `DynamicGeometryErrorCode` |  |
| `dynamic-resolution-invalid-parameter` | `RenderErrorCode` |  |
| `dynamic-resolution-requires-taa` | `RenderErrorCode` |  |
| `dynamic-resolution-timing-unavailable` | `RenderErrorCode` |  |
| `editor-assistance-invalid-input` | `EditorAssistanceErrorCode` |  |
| `editor-assistance-stale-frame` | `EditorAssistanceErrorCode` |  |
| `editor-assistance-unavailable` | `EditorAssistanceErrorCode` |  |
| `environment-generation-failed` | `RenderErrorCode` |  |
| `environment-source-conflict` | `RenderErrorCode` |  |
| `equirect-projection-failed` | `RenderErrorCode` |  |
| `external-texture-invalid` | `RenderErrorCode` |  |
| `external-texture-state-invalid` | `RenderErrorCode` |  |
| `feature-plan-failed` | `RenderErrorCode` |  |
| `fog-cardinality` | `RenderErrorCode` |  |
| `frame-input-invalid` | `RenderErrorCode` |  |
| `frame-receipt-stale` | `RenderErrorCode` |  |
| `frame-submit-rejected` | `RenderErrorCode` |  |
| `framebuffer-snapshot-failed` | `RenderErrorCode` |  |
| `gpu-timing-not-enabled` | `GpuPassTimingErrorCode` |  |
| `graph-build-failed` | `RenderErrorCode` |  |
| `invalid-record` | `DynamicInputErrorCode` |  |
| `invalid-schema` | `DynamicInputErrorCode` |  |
| `invalid-timing-options` | `GpuPassTimingErrorCode` |  |
| `irradiance-volume-corrupt` | `IrradianceVolumeErrorCode` |  |
| `irradiance-volume-invalid-lattice` | `IrradianceVolumeErrorCode` |  |
| `irradiance-volume-invalid-rays` | `IrradianceVolumeErrorCode` |  |
| `lens-effects-invalid-parameter` | `RenderErrorCode` |  |
| `lens-flare-invalid-parameter` | `RenderErrorCode` |  |
| `lifecycle-construction-failed` | `RenderErrorCode` |  |
| `light-resource-unavailable` | `RenderErrorCode` |  |
| `light-shafts-invalid-parameter` | `RenderErrorCode` |  |
| `material-abi-not-executable` | `GpuDrivenPreparationErrorCode` |  |
| `material-resolution-failed` | `GpuDrivenPreparationErrorCode` |  |
| `material-sampled-texture-budget-exceeded` | `RenderErrorCode` |  |
| `material-skin-attr-missing` | `RenderErrorCode` |  |
| `mesh-residency-budget-exceeded` | `MeshResidencyErrorCode` |  |
| `mesh-residency-gpu-failed` | `MeshResidencyErrorCode` |  |
| `mesh-residency-gpu-not-ready` | `MeshResidencyErrorCode` |  |
| `mesh-residency-invalid-handle` | `MeshResidencyErrorCode` |  |
| `mesh-residency-world-not-attached` | `MeshResidencyErrorCode` |  |
| `missing-material-receipt` | `GpuDrivenPreparationErrorCode` |  |
| `missing-uv` | `GpuDrivenPreparationErrorCode` |  |
| `motion-blur-invalid-params` | `RenderErrorCode` |  |
| `not-uploaded` | `DynamicInputErrorCode` |  |
| `observation-unavailable` | `RenderErrorCode` |  |
| `outline-invalid-parameter` | `RenderErrorCode` |  |
| `owner-stage-failed` | `RenderErrorCode` |  |
| `planar-reflection-invalid` | `RenderErrorCode` |  |
| `point-shadow-atlas-bounds-violation` | `RenderErrorCode` |  |
| `point-shadow-atlas-uninitialized` | `RenderErrorCode` |  |
| `points-lines-budget-exceeded` | `RenderErrorCode` |  |
| `points-lines-invalid-style` | `RenderErrorCode` |  |
| `points-lines-material-unsupported` | `RenderErrorCode` |  |
| `points-lines-prepare-failed` | `RenderErrorCode` |  |
| `points-lines-style-unsupported` | `RenderErrorCode` |  |
| `points-lines-topology-mismatch` | `RenderErrorCode` |  |
| `projected-decal-invalid` | `RenderErrorCode` |  |
| `projector-binding-failed` | `RenderErrorCode` |  |
| `query-budget-exceeded` | `GpuPassTimingErrorCode` |  |
| `range-overflow` | `DynamicInputErrorCode` |  |
| `recovery-failed` | `RenderErrorCode` |  |
| `reflection-mismatch` | `GpuDrivenPreparationErrorCode` |  |
| `reflection-probe-budget-exceeded` | `RenderErrorCode` |  |
| `released` | `DynamicInputErrorCode` |  |
| `render-feature-batch-incomplete` | `RenderErrorCode` |  |
| `render-feature-capability-missing` | `RenderErrorCode` |  |
| `render-feature-draw-recording-failed` | `RenderErrorCode` |  |
| `render-feature-input-unavailable` | `RenderErrorCode` |  |
| `render-feature-pass-order-conflict` | `RenderErrorCode` |  |
| `render-feature-preparation-failed` | `RenderErrorCode` |  |
| `render-feature-prepared-state-mismatch` | `RenderErrorCode` |  |
| `render-feature-registration-conflict` | `RenderErrorCode` |  |
| `render-feature-stage-failed` | `RenderErrorCode` |  |
| `render-intent-invalid` | `RenderErrorCode` |  |
| `render-publication-invalid` | `RenderErrorCode` |  |
| `render-target-capability-missing` | `RenderErrorCode` |  |
| `render-target-descriptor-invalid` | `RenderErrorCode` |  |
| `render-target-layer-invalid` | `RenderErrorCode` |  |
| `render-target-operation-failed` | `RenderErrorCode` |  |
| `render-target-state-invalid` | `RenderErrorCode` |  |
| `renderer-contract-failed` | `RenderErrorCode` |  |
| `renderer-state-invalid` | `RenderErrorCode` |  |
| `resource-not-ready` | `GpuDrivenPreparationErrorCode` |  |
| `scene-data-unavailable` | `RenderErrorCode` |  |
| `scene-projection-failed` | `RenderErrorCode` |  |
| `scene-sdf-unavailable` | `RenderErrorCode` |  |
| `shadow-invalid-config` | `RenderErrorCode` |  |
| `shadow-ownership` | `GpuDrivenPreparationErrorCode` |  |
| `skin-demand-missing` | `RenderErrorCode` |  |
| `skin-material-mismatch` | `RenderErrorCode` |  |
| `skin-palette-overflow` | `RenderErrorCode` |  |
| `skin-receipt-mismatch` | `GpuDrivenPreparationErrorCode` |  |
| `stale-generation` | `GpuDrivenPreparationErrorCode` |  |
| `standard-cluster-transport-unavailable` | `RenderErrorCode` |  |
| `standard-profile-invalid` | `RenderErrorCode` |  |
| `stereo-camera-invalid` | `RenderErrorCode` |  |
| `sun-cardinality` | `RenderErrorCode` |  |
| `surface-abi-missing` | `SurfaceGpuSubmissionErrorCode` |  |
| `surface-generation-stale` | `SurfaceGpuSubmissionErrorCode` |  |
| `surface-pass-missing` | `SurfaceGpuSubmissionErrorCode` |  |
| `surface-producer-not-ready` | `SurfaceGpuSubmissionErrorCode` |  |
| `surface-unavailable` | `RenderErrorCode` |  |
| `taa-caps-insufficient` | `RenderErrorCode` |  |
| `taa-unavailable` | `RenderErrorCode` |  |
| `timestamp-owner-conflict` | `GpuPassTimingErrorCode` |  |
| `timestamp-period-unavailable` | `GpuPassTimingErrorCode` |  |
| `timestamp-query-unsupported` | `GpuPassTimingErrorCode` |  |
| `timestamp-range-invalid` | `GpuPassTimingErrorCode` |  |
| `timestamp-readback-failed` | `GpuPassTimingErrorCode` |  |
| `timestamp-resolve-failed` | `GpuPassTimingErrorCode` |  |
| `timestamp-write-unavailable` | `GpuPassTimingErrorCode` |  |
| `timing-device-generation-stale` | `GpuPassTimingErrorCode` |  |
| `timing-in-flight-exhausted` | `GpuPassTimingErrorCode` |  |
| `timing-retention-expired` | `GpuPassTimingErrorCode` |  |
| `timing-session-disposed` | `GpuPassTimingErrorCode` |  |
| `transmission-capability-missing` | `RenderErrorCode` |  |
| `vertex-color-variant-conflict` | `RenderErrorCode` |  |
| `vertex-input-mismatch` | `GpuDrivenPreparationErrorCode` |  |
| `vertex-storage-buffer-unavailable` | `RenderErrorCode` |  |
| `video-upload-unsupported` | `RenderErrorCode` |  |
| `volume-density-shape-mismatch` | `RenderErrorCode` |  |
| `volume-invalid-bounds` | `RenderErrorCode` |  |
| `volume-invalid-parameters` | `RenderErrorCode` |  |
| `volume-owner-budget-exceeded` | `RenderErrorCode` |  |
| `world-lease-invalid` | `RenderErrorCode` |  |

## @forgeax/engine/render-graph (33)

| Code | Type | Summary |
|---|---|---|
| `access-conflict` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `alias-source-missing` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `builder-sealed` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `cap-missing` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `capability-missing` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `color-domain-mismatch` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `compiled-graph-retired` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `dangling-read` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `duplicate-pass-name` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `duplicate-resource` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `duplicate-resource-label` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `foreign-resource-handle` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `graph-preparation-invalid` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `import-usage-mismatch` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `invalid-color-domain` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `invalid-format` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `missing-color-domain` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `observation-absent` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `observation-invalid-format` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `observation-invalid-size` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `observation-missing-copy-src` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `observation-retired` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `observation-stale` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `pass-encode-failed` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `pass-preparation-failed` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `resource-alloc-failed` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `resource-allocation-failed` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `resource-descriptor-invalid` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `resource-not-declared-by-pass` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `resource-resolution-failed` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `resource-retire-failed` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `uninitialized-read` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |
| `unknown-resource` | `RenderGraphErrorCode` | Closed RenderGraphErrorCode union derived from the private detail map. |

## @forgeax/engine/render-kernel (17)

| Code | Type | Summary |
|---|---|---|
| `kernel-backend-runtime-error` | `KernelErrorCode` |  |
| `kernel-budget-exceeded` | `KernelErrorCode` |  |
| `kernel-capability-unsupported` | `KernelErrorCode` |  |
| `kernel-command-stream-malformed` | `KernelErrorCode` |  |
| `kernel-delta-base-mismatch` | `KernelErrorCode` |  |
| `kernel-delta-malformed` | `KernelErrorCode` |  |
| `kernel-device-lost` | `KernelErrorCode` |  |
| `kernel-disposed` | `KernelErrorCode` |  |
| `kernel-handle-already-destroyed` | `KernelErrorCode` |  |
| `kernel-handle-invalid` | `KernelErrorCode` |  |
| `kernel-handle-stale-generation` | `KernelErrorCode` |  |
| `kernel-pass-resource-conflict` | `KernelErrorCode` |  |
| `kernel-pipeline-create-failed` | `KernelErrorCode` |  |
| `kernel-protocol-version-mismatch` | `KernelErrorCode` |  |
| `kernel-shader-compile-failed` | `KernelErrorCode` |  |
| `kernel-surface-unavailable` | `KernelErrorCode` |  |
| `kernel-temp-texture-out-of-scope` | `KernelErrorCode` |  |

## @forgeax/engine/render/internal (3)

| Code | Type | Summary |
|---|---|---|
| `irradiance-volume-corrupt` | `IrradianceVolumeErrorCode` |  |
| `irradiance-volume-invalid-lattice` | `IrradianceVolumeErrorCode` |  |
| `irradiance-volume-invalid-rays` | `IrradianceVolumeErrorCode` |  |

## @forgeax/engine/rhi (22)

| Code | Type | Summary |
|---|---|---|
| `adapter-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `asset-not-registered` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `command-encoder-finished` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `destroy-after-destroy` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `device-lost` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `feature-not-enabled` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `hierarchy-broken` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `instancing-exceeds-uniform-cap` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `internal-error` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `limit-exceeded` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `oom` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-submit-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-write-buffer-out-of-bounds` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-pass-not-ended` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-light` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-no-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-descriptor-invalid` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-not-available` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-texture-format-capability-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `shader-compile-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `webgpu-runtime-error` | `RhiErrorCode` | Closed RhiErrorCode union. |

## @forgeax/engine/rhi-debug (11)

| Code | Type | Summary |
|---|---|---|
| `capture-busy` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `capture-snapshot-failed` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `capture-timeout` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `capture-unavailable` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `readback-failed` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `readback-unsupported` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `replay-capability-mismatch` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `replay-event-failed` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `replay-position-invalid` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `tape-invalid` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |
| `tape-version-unsupported` | `RhiDebugErrorCode` | The only error vocabulary crossing the RHI-debug core boundary. |

## @forgeax/engine/rhi-webgpu (22)

| Code | Type | Summary |
|---|---|---|
| `adapter-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `asset-not-registered` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `command-encoder-finished` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `destroy-after-destroy` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `device-lost` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `feature-not-enabled` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `hierarchy-broken` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `instancing-exceeds-uniform-cap` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `internal-error` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `limit-exceeded` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `oom` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-submit-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-write-buffer-out-of-bounds` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-pass-not-ended` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-light` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-no-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-descriptor-invalid` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-not-available` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-texture-format-capability-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `shader-compile-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `webgpu-runtime-error` | `RhiErrorCode` | Closed RhiErrorCode union. |

## @forgeax/engine/rhi-wgpu (22)

| Code | Type | Summary |
|---|---|---|
| `adapter-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `asset-not-registered` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `command-encoder-finished` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `destroy-after-destroy` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `device-lost` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `feature-not-enabled` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `hierarchy-broken` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `instancing-exceeds-uniform-cap` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `internal-error` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `limit-exceeded` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `oom` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-submit-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-write-buffer-out-of-bounds` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-pass-not-ended` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-light` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-no-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-descriptor-invalid` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-not-available` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-texture-format-capability-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `shader-compile-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `webgpu-runtime-error` | `RhiErrorCode` | Closed RhiErrorCode union. |

## @forgeax/engine/rhi/errors (22)

| Code | Type | Summary |
|---|---|---|
| `adapter-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `asset-not-registered` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `command-encoder-finished` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `destroy-after-destroy` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `device-lost` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `feature-not-enabled` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `hierarchy-broken` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `instancing-exceeds-uniform-cap` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `internal-error` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `limit-exceeded` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `oom` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-submit-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-write-buffer-out-of-bounds` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-pass-not-ended` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-light` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-no-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-descriptor-invalid` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-not-available` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-texture-format-capability-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `shader-compile-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `webgpu-runtime-error` | `RhiErrorCode` | Closed RhiErrorCode union. |

## @forgeax/engine/runtime (56)

| Code | Type | Summary |
|---|---|---|
| `adapter-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `asset-budget-exceeded` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-cpu-data-unavailable` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-fetch-failed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-format-unsupported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-invalid-value` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-invalidated` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-not-found` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-not-imported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-not-ready` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-not-registered` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `asset-owner-closed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-parse-failed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-reference-invalid` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-write-conflict` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `catalog-source-unconfigured` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `command-encoder-finished` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `cubemap-handle-missing` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `destroy-after-destroy` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `device-lost` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `device-unsupported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `feature-not-enabled` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `hierarchy-broken` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `ibl-precompute-not-dispatched` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `instancing-exceeds-uniform-cap` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `internal-error` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `invalid-source-format` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `limit-exceeded` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `load-failed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `loader-not-registered` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `material-circular-inheritance` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `material-shader-ref-broken` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-asset-material-slot-index-out-of-range` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-asset-submeshes-empty` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-bin-contract-violation` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-renderer-material-override-invalid` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-renderer-material-override-overflow` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-submesh-index-range-out-of-bounds` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-vertex-stride-mismatch` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mipgen-unsupported-compressed-format` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `oom` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-submit-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `queue-write-buffer-out-of-bounds` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-pass-not-ended` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-multi-light` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `render-system-no-camera` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-descriptor-invalid` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-not-available` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `rhi-texture-format-capability-unavailable` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `shader-compile-failed` | `RhiErrorCode` | Closed RhiErrorCode union. |
| `source-not-imported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `texture-source-not-imported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `tileset-region-index-out-of-range` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `tileset-tile-entry-malformed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `webgpu-runtime-error` | `RhiErrorCode` | Closed RhiErrorCode union. |

## @forgeax/engine/scene (4)

| Code | Type | Summary |
|---|---|---|
| `component-not-defined` | `SceneInstanceErrorCode` | Scene-instantiation failures owned by the scene package. |
| `hierarchy-broken` | `SceneErrorCode` |  |
| `hierarchy-cycle` | `SceneErrorCode` |  |
| `scene-override-type-mismatch` | `SceneInstanceErrorCode` | Scene-instantiation failures owned by the scene package. |

## @forgeax/engine/shader (13)

| Code | Type | Summary |
|---|---|---|
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |

## @forgeax/engine/shader-compiler (13)

| Code | Type | Summary |
|---|---|---|
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |

## @forgeax/engine/skinning (6)

| Code | Type | Summary |
|---|---|---|
| `joint-count-mismatch` | `SkinErrorCode` |  |
| `joint-entity-dangling` | `SkinErrorCode` |  |
| `skeleton-resolve-failed` | `SkinErrorCode` |  |
| `skin-asset-unresolved` | `SkinErrorCode` |  |
| `skin-instances-coexist-forbidden` | `SkinErrorCode` |  |
| `skin-joint-path-unresolved` | `SkinErrorCode` |  |

## @forgeax/engine/state (4)

| Code | Type | Summary |
|---|---|---|
| `invalid-variant` | `StateErrorCode` | Closed {@link StateErrorCode} union -- 4 members, order-locked. |
| `state-already-defined` | `StateErrorCode` | Closed {@link StateErrorCode} union -- 4 members, order-locked. |
| `state-default-required` | `StateErrorCode` | Closed {@link StateErrorCode} union -- 4 members, order-locked. |
| `state-not-registered` | `StateErrorCode` | Closed {@link StateErrorCode} union -- 4 members, order-locked. |

## @forgeax/engine/terrain (5)

| Code | Type | Summary |
|---|---|---|
| `terrain-input-invalid` | `TerrainErrorCode` |  |
| `terrain-layer-budget-exceeded` | `TerrainErrorCode` |  |
| `terrain-layer-invalid` | `TerrainErrorCode` |  |
| `terrain-pose-unsupported` | `TerrainErrorCode` |  |
| `terrain-query-unavailable` | `TerrainErrorCode` |  |

## @forgeax/engine/three (9)

| Code | Type | Summary |
|---|---|---|
| `renderer-capture-busy` | `ThreeCompatibilityErrorCode` |  |
| `renderer-disposed` | `ThreeCompatibilityErrorCode` |  |
| `renderer-not-ready` | `ThreeCompatibilityErrorCode` |  |
| `three-direct-kernel-unsupported` | `ThreeCompatibilityErrorCode` |  |
| `three-interop-invalid` | `ThreeCompatibilityErrorCode` |  |
| `three-invalid-value` | `ThreeCompatibilityErrorCode` |  |
| `three-migration-required` | `ThreeCompatibilityErrorCode` |  |
| `three-owner-failed` | `ThreeCompatibilityErrorCode` |  |
| `three-unsupported` | `ThreeCompatibilityErrorCode` |  |

## @forgeax/engine/tool-runtime (28)

| Code | Type | Summary |
|---|---|---|
| `carrier-capture-failed` | `CarrierErrorCode` |  |
| `carrier-cleanup-failed` | `CarrierErrorCode` |  |
| `carrier-consumer-mismatch` | `CarrierErrorCode` |  |
| `carrier-descriptor-mismatch` | `CarrierErrorCode` |  |
| `carrier-exited` | `CarrierErrorCode` |  |
| `carrier-lease-required` | `CarrierErrorCode` |  |
| `carrier-offer-expired` | `CarrierErrorCode` |  |
| `carrier-payload-live-state` | `CarrierErrorCode` |  |
| `carrier-provider-exit` | `CarrierErrorCode` |  |
| `carrier-recipe-mismatch` | `CarrierErrorCode` |  |
| `carrier-started` | `CarrierErrorCode` |  |
| `carrier-token-invalid` | `CarrierErrorCode` |  |
| `tool-artifact-incomplete` | `ToolRuntimeErrorCode` |  |
| `tool-artifact-manifest-invalid` | `ToolRuntimeErrorCode` |  |
| `tool-bootstrap-not-clone-safe` | `ToolRuntimeErrorCode` |  |
| `tool-capability-unavailable` | `ToolRuntimeErrorCode` |  |
| `tool-cleanup-failed` | `ToolRuntimeErrorCode` |  |
| `tool-command-conflict` | `ToolCommandErrorCode` |  |
| `tool-command-invalid-path` | `ToolCommandErrorCode` |  |
| `tool-command-not-found` | `ToolCommandErrorCode` |  |
| `tool-domain-failed` | `ToolRuntimeErrorCode` |  |
| `tool-invalid-args` | `ToolRuntimeErrorCode` |  |
| `tool-migration-live-state` | `ToolRuntimeErrorCode` |  |
| `tool-run-cancelled` | `ToolRuntimeErrorCode` |  |
| `tool-run-disconnected` | `ToolRuntimeErrorCode` |  |
| `tool-run-terminal` | `ToolRuntimeErrorCode` |  |
| `tool-run-timeout` | `ToolRuntimeErrorCode` |  |
| `tool-snapshot-stale` | `ToolRuntimeErrorCode` |  |

## @forgeax/engine/types (198)

| Code | Type | Summary |
|---|---|---|
| `asset-artifact-codec-unsupported` | `AssetArtifactErrorCode` |  |
| `asset-artifact-decode-failed` | `AssetArtifactErrorCode` |  |
| `asset-artifact-encoding-unsupported` | `AssetArtifactErrorCode` |  |
| `asset-artifact-integrity-mismatch` | `AssetArtifactErrorCode` |  |
| `asset-artifact-media-unsupported` | `AssetArtifactErrorCode` |  |
| `asset-artifact-missing` | `AssetArtifactErrorCode` |  |
| `asset-artifact-path-invalid` | `AssetArtifactErrorCode` |  |
| `asset-budget-exceeded` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-cpu-data-unavailable` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-decode-failed` | `AssetLoadErrorCode` |  |
| `asset-decoder-missing` | `AssetLoadErrorCode` |  |
| `asset-dependency-failed` | `AssetLoadErrorCode` |  |
| `asset-evidence-capability-missing` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-digest-mismatch` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-locator-conflict` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-receipt-conflict` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-source-conflict` | `AssetEvidenceErrorCode` |  |
| `asset-fetch-failed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-format-unsupported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-guid-invalid` | `AssetLoadErrorCode` |  |
| `asset-integrity-failed` | `AssetLoadErrorCode` |  |
| `asset-invalid-value` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-invalidated` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-kind-mismatch` | `AssetLoadErrorCode` |  |
| `asset-load-cancelled` | `AssetLoadErrorCode` |  |
| `asset-not-found` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-not-imported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-not-ready` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-owner-closed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-package-invalid` | `AssetLoadErrorCode` |  |
| `asset-parse-failed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-reference-invalid` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `asset-runtime-disposed` | `AssetLoadErrorCode` |  |
| `asset-superseded` | `AssetLoadErrorCode` |  |
| `asset-write-conflict` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `atlas-empty-input` | `ImageErrorCode` |  |
| `atlas-region-mismatch` | `ImageErrorCode` |  |
| `atlas-size-exceeded` | `ImageErrorCode` |  |
| `author-validation-failed` | `AssetStageErrorCode` |  |
| `backend-not-registered` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `bake-failed` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors (plan-strategy D-11). |
| `body-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `bus-not-found` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `catalog-discontinuous` | `AssetLoadErrorCode` |  |
| `catalog-source-unconfigured` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `catalog-unavailable` | `AssetLoadErrorCode` |  |
| `collider-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `context-creation-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `context-suspended` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `control-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `controller-requires-kinematic` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `cubemap-handle-missing` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `ddc-validation-failed` | `AssetStageErrorCode` |  |
| `decode-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `device-unsupported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `duplicate-field` | `MaterialDynamicInputLayoutErrorCode` |  |
| `duplicate-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `editor-capability-unavailable` | `AssetStageErrorCode` |  |
| `eval-result-not-serializable` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `external-declaration-invalid` | `AssetStageErrorCode` |  |
| `font-atlas-corrupted` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors (plan-strategy D-11). |
| `font-atlas-missing` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors (plan-strategy D-11). |
| `font-concurrency-exceeded` | `TextErrorCode` | Closed `TextErrorCode` union — runtime glyph layout and text rendering errors (plan-strategy D-11). |
| `gltf-material-uv-set-missing` | `MaterialErrorCode` |  |
| `glyph-layout-failed` | `TextErrorCode` | Closed `TextErrorCode` union — runtime glyph layout and text rendering errors (plan-strategy D-11). |
| `guid-mismatch` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `ibl-precompute-not-dispatched` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `image-decode-failed` | `ImageErrorCode` |  |
| `image-dimension-out-of-bounds` | `ImageErrorCode` |  |
| `image-format-unsupported` | `ImageErrorCode` |  |
| `image-hdr-decode-failed` | `ImageErrorCode` |  |
| `image-meta-missing` | `ImageErrorCode` |  |
| `image-surface-invalid` | `ImageErrorCode` |  |
| `import-failed` | `AssetStageErrorCode` |  |
| `import-internal-error` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `import-produced-no-assets` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `importer-not-registered` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `invalid-body-config` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `invalid-clip-handle` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `invalid-field` | `MaterialDynamicInputLayoutErrorCode` |  |
| `invalid-limit` | `MaterialDynamicInputLayoutErrorCode` |  |
| `invalid-name` | `MaterialDynamicInputLayoutErrorCode` |  |
| `invalid-producer-fact` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-format` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `invalid-source-index` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-override-payload` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-overrides` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `load-failed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `loader-not-registered` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-child-contract-invalid` | `MaterialErrorCode` |  |
| `material-circular-inheritance` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `material-contract-program-mismatch` | `MaterialErrorCode` |  |
| `material-derived-interface-mismatch` | `MaterialErrorCode` |  |
| `material-layer-unsupported` | `MaterialErrorCode` |  |
| `material-no-effective-pass` | `MaterialErrorCode` |  |
| `material-output-contract-invalid` | `MaterialErrorCode` |  |
| `material-parallax-contract-invalid` | `MaterialErrorCode` |  |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-parameter-type-unsupported` | `MaterialErrorCode` |  |
| `material-parent-not-found` | `MaterialErrorCode` |  |
| `material-payload-bounds` | `MaterialErrorCode` |  |
| `material-physical-contract-invalid` | `MaterialErrorCode` |  |
| `material-reflection-binding-mismatch` | `MaterialErrorCode` |  |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `material-shader-ref-broken` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `material-specialization-not-cooked` | `MaterialErrorCode` |  |
| `material-specialization-stale-generation` | `MaterialErrorCode` |  |
| `material-surface-abi-mismatch` | `MaterialErrorCode` |  |
| `material-surface-forbidden-interface` | `MaterialErrorCode` |  |
| `material-surface-slot-missing` | `MaterialErrorCode` |  |
| `material-tangent-required` | `MaterialErrorCode` |  |
| `material-texture-coordinate-invalid` | `MaterialErrorCode` |  |
| `material-transmission-contract-invalid` | `MaterialErrorCode` |  |
| `material-value-type-mismatch` | `MaterialErrorCode` |  |
| `material-value-unknown` | `MaterialErrorCode` |  |
| `mesh-asset-material-slot-index-out-of-range` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-asset-submeshes-empty` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-bin-contract-violation` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-lod-authority-conflict` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-lod-contract-invalid` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-lod-topology-change` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-material-slot-topology-change` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-renderer-material-override-invalid` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-renderer-material-override-overflow` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-submesh-index-range-out-of-bounds` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `mesh-vertex-stride-mismatch` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `metric-kind-unknown` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1). |
| `metric-not-declared` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1). |
| `metric-schema-malformed` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1). |
| `metric-status-not-ok` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1). |
| `mipgen-unsupported-compressed-format` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `missing-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `native-cook-failed` | `AssetStageErrorCode` |  |
| `pack-cyclic-reference` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-guid-collision` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-guid-malformed` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-malformed-meta` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-malformed-pack` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-meta-missing` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-module-not-found` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-mount-count-mismatch` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-mount-localid-overlap` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-mount-override-localid-out-of-range` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-mount-override-unknown-field` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-orphan-meta` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-subasset-index-out-of-range` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pack-v2-artifact-descriptor-invalid` | `PackV2ErrorCode` |  |
| `pack-v2-duplicate-artifact-key` | `PackV2ErrorCode` |  |
| `pack-v2-duplicate-guid` | `PackV2ErrorCode` |  |
| `pack-v2-envelope-invalid` | `PackV2ErrorCode` |  |
| `pack-v2-version-unsupported` | `PackV2ErrorCode` |  |
| `page-too-small` | `MaterialDynamicInputLayoutErrorCode` |  |
| `payload-schema-mismatch` | `PackErrorCode` | Closed PackErrorCode union — 14 members. |
| `pixel-parity-capture-failed` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1). |
| `pixel-parity-threshold-exceeded` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1). |
| `runtime-parse-failed` | `AssetStageErrorCode` |  |
| `script-runtime-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `script-syntax-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `server-not-running` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `server-startup-failed` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05). |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `shader-module-id-duplicate` | `MaterialErrorCode` |  |
| `shader-module-id-missing` | `MaterialErrorCode` |  |
| `shader-module-namespace-reserved` | `MaterialErrorCode` |  |
| `shader-module-not-found` | `MaterialErrorCode` |  |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition). |
| `source-index-ambiguous` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `source-not-imported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `source-read-failed` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `source-validation-failed` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `step-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `stream-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8). |
| `terrain-input-invalid` | `TerrainErrorCode` |  |
| `terrain-layer-budget-exceeded` | `TerrainErrorCode` |  |
| `terrain-layer-invalid` | `TerrainErrorCode` |  |
| `terrain-pose-unsupported` | `TerrainErrorCode` |  |
| `terrain-query-unavailable` | `TerrainErrorCode` |  |
| `texture-format-dimension-unsupported` | `TextureErrorCode` |  |
| `texture-mip-policy-invalid` | `TextureErrorCode` |  |
| `texture-packing-invalid` | `TextureErrorCode` |  |
| `texture-shape-invalid` | `TextureErrorCode` |  |
| `texture-source-not-imported` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `tileset-region-index-out-of-range` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `tileset-tile-entry-malformed` | `AssetErrorCode` | Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp |
| `unknown-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `unsupported-font-format` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors (plan-strategy D-11). |
| `wasm-load-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |
| `wasm-simd-unsupported` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11). |

## @forgeax/engine/ui (16)

| Code | Type | Summary |
|---|---|---|
| `capture-failed` | `UiErrorCode` |  |
| `capture-not-ready` | `UiErrorCode` |  |
| `inspection-failed` | `UiErrorCode` |  |
| `invalid-asset` | `UiErrorCode` |  |
| `invalid-environment` | `UiErrorCode` |  |
| `invalid-layer` | `UiErrorCode` |  |
| `invalid-preview-rect` | `UiErrorCode` |  |
| `invalid-root` | `UiErrorCode` |  |
| `preview-disposed` | `UiErrorCode` |  |
| `preview-invalid-transition` | `UiErrorCode` |  |
| `preview-load-failed` | `UiErrorCode` |  |
| `preview-scenario-failed` | `UiErrorCode` |  |
| `preview-scenario-missing-part` | `UiErrorCode` |  |
| `preview-scenario-timeout` | `UiErrorCode` |  |
| `preview-stale-completion` | `UiErrorCode` |  |
| `ui-resource-invalid` | `UiErrorCode` |  |

## @forgeax/engine/water (15)

| Code | Type | Summary |
|---|---|---|
| `body-unregistered` | `WaterErrorCode` |  |
| `fluid-force-capacity` | `WaterFluidErrorCode` |  |
| `fluid-force-invalid` | `WaterFluidErrorCode` |  |
| `fluid-instance-invalid` | `WaterFluidErrorCode` |  |
| `fluid-instance-missing` | `WaterFluidErrorCode` |  |
| `fluid-recipe-invalid` | `WaterFluidErrorCode` |  |
| `fluid-step-stale` | `WaterFluidErrorCode` |  |
| `invalid-query-flags` | `WaterErrorCode` |  |
| `invalid-source` | `WaterErrorCode` |  |
| `missing-dependency` | `WaterErrorCode` |  |
| `null-spline-metadata` | `WaterErrorCode` |  |
| `query-data-unavailable` | `WaterErrorCode` |  |
| `stale-generation` | `WaterErrorCode` |  |
| `wave-upload-capacity-exceeded` | `WaterErrorCode` |  |
| `zone-unbound` | `WaterErrorCode` |  |
