# Closed Error Codes

> ForgeAX Engine 0.7.2 · 1137 closed Result error codes extracted from public TypeScript unions

## @forgeax/engine/animation (26)

| Code | Type | Summary |
|---|---|---|
| `animation-asset-kind-mismatch` | `AnimationAssetErrorCode` | Closed animation-domain failure codes for durable GUID projection. |
| `animation-asset-not-found` | `AnimationAssetErrorCode` | Closed animation-domain failure codes for durable GUID projection. |
| `animation-asset-stale` | `AnimationAssetErrorCode` | Closed animation-domain failure codes for durable GUID projection. |
| `animation-blend-space-invalid` | `AnimationBlendErrorCode` |  |
| `animation-mask-invalid` | `AnimationBlendErrorCode` |  |
| `animation-playback-invalid` | `AnimationPlaybackErrorCode` |  |
| `animation-player-mask-length-mismatch` | `AnimationBlendErrorCode` |  |
| `animation-player-slot-invalid` | `AnimationBlendErrorCode` |  |
| `animation-retarget-clip-invalid` | `AnimationBindingErrorCode` |  |
| `animation-rig-invalid` | `AnimationBindingErrorCode` |  |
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

## @forgeax/engine/app (27)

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
| `level-assets-unavailable` | `LevelErrorCode` |  |
| `level-invalid-scene` | `LevelErrorCode` |  |
| `level-invalid-target` | `LevelErrorCode` |  |
| `level-load-failed` | `LevelErrorCode` |  |
| `level-owner-closed` | `LevelErrorCode` |  |
| `level-participation-failed` | `LevelErrorCode` |  |
| `level-release-failed` | `LevelErrorCode` |  |
| `level-request-superseded` | `LevelErrorCode` |  |
| `point-shadow-budget-exceeded` | `PointShadowRecipeErrorCode` |  |
| `point-shadow-capability-missing` | `PointShadowRecipeErrorCode` |  |
| `point-shadow-invalid-request` | `PointShadowRecipeErrorCode` |  |
| `world-streaming-invalid-budget` | `WorldStreamingErrorCode` |  |
| `world-streaming-invalid-object` | `WorldStreamingErrorCode` |  |
| `world-streaming-invalid-world` | `WorldStreamingErrorCode` |  |

## @forgeax/engine/app/world-cook (3)

| Code | Type | Summary |
|---|---|---|
| `world-cook-invalid-input` | `WorldCookErrorCode` |  |
| `world-cook-limit` | `WorldCookErrorCode` |  |
| `world-cook-unresolved-asset` | `WorldCookErrorCode` |  |

## @forgeax/engine/assets-runtime (12)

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
| `video-autoplay-blocked` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |
| `video-frame-capture-failed` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |
| `video-frame-unsupported` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |
| `video-load-failed` | `VideoFrameBridgeErrorCode` | Expected bridge failures. |

## @forgeax/engine/audio (7)

| Code | Type | Summary |
|---|---|---|
| `bus-not-found` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `context-creation-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `context-suspended` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `control-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `decode-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `invalid-clip-handle` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `stream-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |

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

## @forgeax/engine/devkit/host (9)

| Code | Type | Summary |
|---|---|---|
| `host-assembly-activation-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-cleanup-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-invalid` | `HostAssemblyErrorCode` |  |
| `host-assembly-reload-required` | `HostAssemblyErrorCode` |  |
| `host-assembly-request-aborted` | `HostAssemblyErrorCode` |  |
| `host-assembly-revision-mismatch` | `HostAssemblyErrorCode` |  |
| `host-assembly-service-unavailable` | `HostAssemblyErrorCode` |  |
| `host-assembly-stale-request` | `HostAssemblyErrorCode` |  |
| `host-transport-failure` | `HostAssemblyErrorCode` |  |

## @forgeax/engine/devkit/host/protocol (9)

| Code | Type | Summary |
|---|---|---|
| `host-assembly-activation-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-cleanup-timeout` | `HostAssemblyErrorCode` |  |
| `host-assembly-invalid` | `HostAssemblyErrorCode` |  |
| `host-assembly-reload-required` | `HostAssemblyErrorCode` |  |
| `host-assembly-request-aborted` | `HostAssemblyErrorCode` |  |
| `host-assembly-revision-mismatch` | `HostAssemblyErrorCode` |  |
| `host-assembly-service-unavailable` | `HostAssemblyErrorCode` |  |
| `host-assembly-stale-request` | `HostAssemblyErrorCode` |  |
| `host-transport-failure` | `HostAssemblyErrorCode` |  |

## @forgeax/engine/devkit/project (6)

| Code | Type | Summary |
|---|---|---|
| `forge-guid-malformed` | `GameProjectErrorCode` |  |
| `forge-missing` | `GameProjectErrorCode` |  |
| `forge-parse-failed` | `GameProjectErrorCode` |  |
| `forge-scene-unresolved` | `GameProjectErrorCode` |  |
| `forge-schema-invalid` | `GameProjectErrorCode` |  |
| `forge-unknown-field` | `GameProjectErrorCode` |  |

## @forgeax/engine/ecs (73)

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
| `time-config-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `time-delta-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `time-scale-invalid` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `time-scale-lease-released` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `unique-ref-double-release` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `unique-ref-released` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `unique-ref-stale` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |
| `world-poisoned` | `EcsErrorCode` | Closed code projection from the errors the operation owners actually expose. |

## @forgeax/engine/ecs/replica (3)

| Code | Type | Summary |
|---|---|---|
| `replica-component-set-mismatch` | `WorldReplicaErrorCode` |  |
| `replica-section-shape` | `WorldReplicaErrorCode` |  |
| `replica-write-failed` | `WorldReplicaErrorCode` |  |

## @forgeax/engine/fbx (3)

| Code | Type | Summary |
|---|---|---|
| `fbx-animation-target-invalid` | `FbxErrorCode` | Closed `FbxErrorCode` union derived from the private `DetailFor` map below. |
| `fbx-lod-display-mode-unsupported` | `FbxErrorCode` | Closed `FbxErrorCode` union derived from the private `DetailFor` map below. |
| `fbx-mesh-type-unsupported` | `FbxErrorCode` | Closed `FbxErrorCode` union derived from the private `DetailFor` map below. |

## @forgeax/engine/geometry/navmesh (6)

| Code | Type | Summary |
|---|---|---|
| `navigation-invalid-input` | `NavigationErrorCode` |  |
| `navigation-invalid-node` | `NavigationErrorCode` |  |
| `navigation-projection-limit` | `NavigationErrorCode` |  |
| `navigation-projection-miss` | `NavigationErrorCode` |  |
| `navigation-query-limit` | `NavigationErrorCode` |  |
| `navigation-unreachable` | `NavigationErrorCode` |  |

## @forgeax/engine/geometry/skinning (6)

| Code | Type | Summary |
|---|---|---|
| `joint-count-mismatch` | `SkinErrorCode` |  |
| `joint-entity-dangling` | `SkinErrorCode` |  |
| `skeleton-resolve-failed` | `SkinErrorCode` |  |
| `skin-asset-unresolved` | `SkinErrorCode` |  |
| `skin-instances-coexist-forbidden` | `SkinErrorCode` |  |
| `skin-joint-path-unresolved` | `SkinErrorCode` |  |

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

## @forgeax/engine/import (10)

| Code | Type | Summary |
|---|---|---|
| `lightmap-uv-missing` | `LightmapUvErrorCode` |  |
| `lightmap-uv-out-of-range` | `LightmapUvErrorCode` |  |
| `lightmap-uv-overlap` | `LightmapUvErrorCode` |  |
| `lod-lightmap-uv-mismatch` | `LightmapUvErrorCode` |  |
| `source-package-conversion-failed` | `SourcePackageErrorCode` |  |
| `source-package-ddc-failed` | `SourcePackageErrorCode` |  |
| `source-package-guid-closure-mismatch` | `SourcePackageErrorCode` |  |
| `source-package-importer-missing` | `SourcePackageErrorCode` |  |
| `source-package-meta-invalid` | `SourcePackageErrorCode` |  |
| `source-package-publication-invalid` | `SourcePackageErrorCode` |  |

## @forgeax/engine/modeling (12)

| Code | Type | Summary |
|---|---|---|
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

## @forgeax/engine/pack (49)

| Code | Type | Summary |
|---|---|---|
| `asset-not-found` | `PackAuthoringErrorCode` |  |
| `asset-not-ready` | `PackAuthoringErrorCode` |  |
| `asset-subject-ambiguous` | `PackAuthoringErrorCode` |  |
| `cluster-lod-bidirectional-link-mismatch` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-bounds-violation` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-detail-page-checksum-mismatch` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-detail-page-invalid` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-detail-page-magic-mismatch` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-detail-page-truncated` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-detail-page-version-unsupported` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-duplicate-input-consumption` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-header-invalid` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-header-truncated` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-index-out-of-range` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-index-sum-overflow` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-invalid-material-range` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-level-partition-invalid` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-magic-mismatch` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-non-decreasing-faces` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-non-finite-value` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-non-monotonic-error` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-root-pack-checksum-mismatch` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-root-pack-invalid` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-root-pack-magic-mismatch` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-root-pack-truncated` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-root-pack-version-unsupported` | `ClusterLodStreamingPackErrorCode` |  |
| `cluster-lod-section-out-of-bounds` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-section-overlap` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-topological-order-violation` | `ClusterLodValidationErrorCode` |  |
| `cluster-lod-version-unsupported` | `ClusterLodValidationErrorCode` |  |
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

## @forgeax/engine/pack/ddc (9)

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

## @forgeax/engine/pack/ddc/errors (9)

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

## @forgeax/engine/physics (46)

| Code | Type | Summary |
|---|---|---|
| `backend-not-registered` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `body-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `collider-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `controller-requires-kinematic` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `deformable-asset-unavailable` | `DeformableErrorCode` |  |
| `deformable-conflict` | `DeformableErrorCode` |  |
| `deformable-create-failed` | `DeformableErrorCode` |  |
| `deformable-instance-invalid` | `DeformableErrorCode` |  |
| `deformable-transform-invalid` | `DeformableErrorCode` |  |
| `derived-backend-failed` | `DerivedPhysicsErrorCode` |  |
| `derived-body-not-found` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-budget-exceeded` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-cancelled` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-invalid` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-not-found` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-pending` | `DerivedPhysicsErrorCode` |  |
| `derived-candidate-stale` | `DerivedPhysicsErrorCode` |  |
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
| `invalid-body-config` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `joint-body-missing` | `JointErrorCode` |  |
| `joint-create-failed` | `JointErrorCode` |  |
| `joint-invalid` | `JointErrorCode` |  |
| `joint-same-body` | `JointErrorCode` |  |
| `managed-body-missing` | `ManagedPhysicsErrorCode` |  |
| `managed-joint-invalid` | `ManagedPhysicsErrorCode` |  |
| `managed-physics-failed` | `ManagedPhysicsErrorCode` |  |
| `managed-physics-unavailable` | `ManagedPhysicsErrorCode` |  |
| `static-residency-closed` | `StaticResidencyErrorCode` |  |
| `static-residency-fault` | `StaticResidencyErrorCode` |  |
| `static-residency-invalid` | `StaticResidencyErrorCode` |  |
| `static-residency-stale` | `StaticResidencyErrorCode` |  |
| `step-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `wasm-load-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `wasm-simd-unsupported` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |

## @forgeax/engine/physics-rapier3d (4)

| Code | Type | Summary |
|---|---|---|
| `static-residency-closed` | `StaticResidencyErrorCode` |  |
| `static-residency-fault` | `StaticResidencyErrorCode` |  |
| `static-residency-invalid` | `StaticResidencyErrorCode` |  |
| `static-residency-stale` | `StaticResidencyErrorCode` |  |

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

## @forgeax/engine/platform-native (4)

| Code | Type | Summary |
|---|---|---|
| `bridge-invalid-payload` | `NativeBridgeErrorCode` |  |
| `bridge-method-failed` | `NativeBridgeErrorCode` |  |
| `bridge-plugin-unavailable` | `NativeBridgeErrorCode` |  |
| `bridge-timeout` | `NativeBridgeErrorCode` |  |

## @forgeax/engine/platform-wechat (4)

| Code | Type | Summary |
|---|---|---|
| `already-closed` | `WechatSocketErrorCode` |  |
| `connection-closed` | `WechatSocketErrorCode` |  |
| `connection-failed` | `WechatSocketErrorCode` |  |
| `send-failed` | `WechatSocketErrorCode` |  |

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

## @forgeax/engine/remote (5)

| Code | Type | Summary |
|---|---|---|
| `eval-result-not-serializable` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `script-runtime-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `script-syntax-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `server-not-running` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `server-startup-failed` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |

## @forgeax/engine/render (112)

| Code | Type | Summary |
|---|---|---|
| `asset-binding-failed` | `RenderErrorCode` |  |
| `atmosphere-invalid-parameter` | `RenderErrorCode` |  |
| `auto-exposure-capability-unavailable` | `RenderErrorCode` |  |
| `auto-exposure-invalid-parameter` | `RenderErrorCode` |  |
| `auto-exposure-stage-failed` | `RenderErrorCode` |  |
| `auto-exposure-stale-generation` | `RenderErrorCode` |  |
| `camera-antialias-invalid` | `CameraErrorCode` |  |
| `camera-bloom-invalid` | `CameraErrorCode` |  |
| `camera-color-grading-invalid` | `CameraErrorCode` |  |
| `camera-exposure-invalid` | `CameraErrorCode` |  |
| `camera-exposure-mode-invalid` | `CameraErrorCode` |  |
| `camera-projection-invalid` | `CameraErrorCode` |  |
| `camera-tonemap-invalid` | `CameraErrorCode` |  |
| `camera-transparency-invalid` | `CameraErrorCode` |  |
| `camera-view-invalid` | `RenderErrorCode` |  |
| `cleanup-failed` | `RenderErrorCode` |  |
| `cloud-layer-cache-invalid` | `RenderErrorCode` |  |
| `cloud-layer-capability-missing` | `RenderErrorCode` |  |
| `cloud-layer-invalid-parameter` | `RenderErrorCode` |  |
| `cloud-layer-owner-conflict` | `RenderErrorCode` |  |
| `cloud-layer-resource-failed` | `RenderErrorCode` |  |
| `debug-overlay-failed` | `RenderErrorCode` |  |
| `device-operation-failed` | `RenderErrorCode` |  |
| `domain-overflow` | `DynamicInputErrorCode` |  |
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
| `graph-build-failed` | `RenderErrorCode` |  |
| `invalid-record` | `DynamicInputErrorCode` |  |
| `invalid-schema` | `DynamicInputErrorCode` |  |
| `lens-effects-invalid-parameter` | `RenderErrorCode` |  |
| `lens-flare-invalid-parameter` | `RenderErrorCode` |  |
| `lifecycle-construction-failed` | `RenderErrorCode` |  |
| `light-resource-unavailable` | `RenderErrorCode` |  |
| `light-shafts-invalid-parameter` | `RenderErrorCode` |  |
| `material-domain-mismatch` | `RenderErrorCode` |  |
| `material-sampled-texture-budget-exceeded` | `RenderErrorCode` |  |
| `material-skin-attr-missing` | `RenderErrorCode` |  |
| `motion-blur-invalid-params` | `RenderErrorCode` |  |
| `not-uploaded` | `DynamicInputErrorCode` |  |
| `observation-unavailable` | `RenderErrorCode` |  |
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
| `range-overflow` | `DynamicInputErrorCode` |  |
| `recovery-failed` | `RenderErrorCode` |  |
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
| `scene-data-unavailable` | `RenderErrorCode` |  |
| `scene-projection-failed` | `RenderErrorCode` |  |
| `scene-sdf-unavailable` | `RenderErrorCode` |  |
| `shadow-invalid-config` | `RenderErrorCode` |  |
| `skin-demand-missing` | `RenderErrorCode` |  |
| `skin-material-mismatch` | `RenderErrorCode` |  |
| `skin-palette-overflow` | `RenderErrorCode` |  |
| `stale-generation` | `DynamicInputErrorCode` |  |
| `standard-cluster-transport-unavailable` | `RenderErrorCode` |  |
| `standard-profile-invalid` | `RenderErrorCode` |  |
| `sun-cardinality` | `RenderErrorCode` |  |
| `surface-unavailable` | `RenderErrorCode` |  |
| `taa-caps-insufficient` | `RenderErrorCode` |  |
| `taa-unavailable` | `RenderErrorCode` |  |
| `transmission-capability-missing` | `RenderErrorCode` |  |
| `vertex-color-variant-conflict` | `RenderErrorCode` |  |
| `vertex-storage-buffer-unavailable` | `RenderErrorCode` |  |
| `video-upload-unsupported` | `RenderErrorCode` |  |
| `volume-density-shape-mismatch` | `RenderErrorCode` |  |
| `volume-invalid-bounds` | `RenderErrorCode` |  |
| `volume-invalid-parameters` | `RenderErrorCode` |  |
| `volume-owner-budget-exceeded` | `RenderErrorCode` |  |
| `world-lease-invalid` | `RenderErrorCode` |  |

## @forgeax/engine/render-kernel (185)

| Code | Type | Summary |
|---|---|---|
| `asset-binding-failed` | `RendererOperationErrorCode` |  |
| `atmosphere-invalid-parameter` | `RenderErrorCode` |  |
| `auto-exposure-capability-unavailable` | `RenderErrorCode` |  |
| `auto-exposure-invalid-parameter` | `RenderErrorCode` |  |
| `auto-exposure-stage-failed` | `RenderErrorCode` |  |
| `auto-exposure-stale-generation` | `RenderErrorCode` |  |
| `camera-antialias-invalid` | `CameraErrorCode` |  |
| `camera-bloom-invalid` | `CameraErrorCode` |  |
| `camera-color-grading-invalid` | `CameraErrorCode` |  |
| `camera-exposure-invalid` | `CameraErrorCode` |  |
| `camera-exposure-mode-invalid` | `CameraErrorCode` |  |
| `camera-projection-invalid` | `CameraErrorCode` |  |
| `camera-tonemap-invalid` | `CameraErrorCode` |  |
| `camera-transparency-invalid` | `CameraErrorCode` |  |
| `camera-view-invalid` | `RenderErrorCode` |  |
| `cleanup-failed` | `RendererOperationErrorCode` |  |
| `cloud-layer-cache-invalid` | `RenderErrorCode` |  |
| `cloud-layer-capability-missing` | `RenderErrorCode` |  |
| `cloud-layer-invalid-parameter` | `RenderErrorCode` |  |
| `cloud-layer-owner-conflict` | `RenderErrorCode` |  |
| `cloud-layer-resource-failed` | `RenderErrorCode` |  |
| `co-depth-overdraw-detected` | `SceneGeometryValidationErrorCode` |  |
| `conflicting-pixel-attribution` | `SceneGeometryValidationErrorCode` |  |
| `culled-object-has-visible-pixels` | `SceneGeometryValidationErrorCode` |  |
| `debug-overlay-failed` | `RenderErrorCode` |  |
| `depth-of-field-invalid-params` | `DepthOfFieldErrorCode` |  |
| `depth-of-field-orthographic-unsupported` | `DepthOfFieldErrorCode` |  |
| `device-operation-failed` | `RendererOperationErrorCode` |  |
| `duplicate-selected-and-fallback-draw` | `SceneGeometryValidationErrorCode` |  |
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
| `empty-inventory` | `SceneGeometryValidationErrorCode` |  |
| `environment-generation-failed` | `RenderErrorCode` |  |
| `environment-source-conflict` | `RenderErrorCode` |  |
| `equirect-projection-failed` | `RenderErrorCode` |  |
| `external-texture-invalid` | `RenderErrorCode` |  |
| `external-texture-state-invalid` | `RenderErrorCode` |  |
| `feature-plan-failed` | `RendererOperationErrorCode` |  |
| `fog-cardinality` | `RenderErrorCode` |  |
| `frame-input-invalid` | `RendererOperationErrorCode` |  |
| `frame-receipt-stale` | `RenderErrorCode` |  |
| `frame-submit-rejected` | `RendererOperationErrorCode` |  |
| `framebuffer-snapshot-failed` | `RenderErrorCode` |  |
| `fullscreen-input-not-found` | `PostProcessErrorCode` |  |
| `gpu-timing-not-enabled` | `GpuPassTimingErrorCode` |  |
| `graph-build-failed` | `RendererOperationErrorCode` |  |
| `invalid-timing-options` | `GpuPassTimingErrorCode` |  |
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
| `lens-effects-invalid-parameter` | `RenderErrorCode` |  |
| `lens-flare-invalid-parameter` | `RenderErrorCode` |  |
| `lifecycle-construction-failed` | `RenderErrorCode` |  |
| `light-resource-unavailable` | `RenderErrorCode` |  |
| `light-shafts-invalid-parameter` | `RenderErrorCode` |  |
| `main-pass-visibility-mismatch` | `SceneGeometryValidationErrorCode` |  |
| `material-domain-mismatch` | `RenderErrorCode` |  |
| `material-sampled-texture-budget-exceeded` | `RenderErrorCode` |  |
| `material-skin-attr-missing` | `RenderErrorCode` |  |
| `material-slot-mismatch` | `SceneGeometryValidationErrorCode` |  |
| `mesh-residency-budget-exceeded` | `MeshResidencyErrorCode` |  |
| `mesh-residency-gpu-failed` | `MeshResidencyErrorCode` |  |
| `mesh-residency-gpu-not-ready` | `MeshResidencyErrorCode` |  |
| `mesh-residency-invalid-handle` | `MeshResidencyErrorCode` |  |
| `mesh-residency-world-not-attached` | `MeshResidencyErrorCode` |  |
| `missing-ordinary-reason` | `SceneGeometryValidationErrorCode` |  |
| `missing-path-attribution` | `SceneGeometryValidationErrorCode` |  |
| `missing-scene-object` | `SceneGeometryValidationErrorCode` |  |
| `missing-submitted-draw-record` | `SceneGeometryValidationErrorCode` |  |
| `motion-blur-invalid-params` | `RenderErrorCode` |  |
| `observation-unavailable` | `RenderErrorCode` |  |
| `owner-stage-failed` | `RenderErrorCode` |  |
| `params-size-mismatch` | `PostProcessErrorCode` |  |
| `params-update-size-mismatch` | `PostProcessErrorCode` |  |
| `pixel-partition-mismatch` | `SceneGeometryValidationErrorCode` |  |
| `planar-reflection-invalid` | `RenderErrorCode` |  |
| `point-shadow-atlas-bounds-violation` | `RenderErrorCode` |  |
| `point-shadow-atlas-uninitialized` | `RenderErrorCode` |  |
| `points-lines-budget-exceeded` | `RenderErrorCode` |  |
| `points-lines-invalid-style` | `RenderErrorCode` |  |
| `points-lines-material-unsupported` | `RenderErrorCode` |  |
| `points-lines-prepare-failed` | `RenderErrorCode` |  |
| `points-lines-style-unsupported` | `RenderErrorCode` |  |
| `points-lines-topology-mismatch` | `RenderErrorCode` |  |
| `post-process-already-registered` | `PostProcessErrorCode` |  |
| `post-process-not-found` | `PostProcessErrorCode` |  |
| `projected-decal-invalid` | `RenderErrorCode` |  |
| `projector-binding-failed` | `RenderErrorCode` |  |
| `query-budget-exceeded` | `GpuPassTimingErrorCode` |  |
| `recover-adapter-unavailable` | `RecoverErrorCode` |  |
| `recover-device-unavailable` | `RecoverErrorCode` |  |
| `recover-not-implemented` | `RecoverErrorCode` |  |
| `recover-not-needed` | `RecoverErrorCode` |  |
| `recovery-failed` | `RendererOperationErrorCode` |  |
| `reflection-probe-budget-exceeded` | `RenderErrorCode` |  |
| `render-feature-batch-incomplete` | `RenderFeatureErrorCode` |  |
| `render-feature-capability-missing` | `RenderFeatureErrorCode` |  |
| `render-feature-draw-recording-failed` | `RenderFeatureErrorCode` |  |
| `render-feature-input-unavailable` | `RenderFeatureErrorCode` |  |
| `render-feature-pass-order-conflict` | `RenderFeatureErrorCode` |  |
| `render-feature-preparation-failed` | `RenderFeatureErrorCode` |  |
| `render-feature-prepared-state-mismatch` | `RenderFeatureErrorCode` |  |
| `render-feature-registration-conflict` | `RenderFeatureErrorCode` |  |
| `render-feature-stage-failed` | `RenderFeatureErrorCode` |  |
| `render-intent-invalid` | `RenderErrorCode` |  |
| `render-publication-invalid` | `RenderErrorCode` |  |
| `render-target-capability-missing` | `RenderErrorCode` |  |
| `render-target-descriptor-invalid` | `RenderErrorCode` |  |
| `render-target-layer-invalid` | `RenderErrorCode` |  |
| `render-target-operation-failed` | `RenderErrorCode` |  |
| `render-target-state-invalid` | `RenderErrorCode` |  |
| `renderer-contract-failed` | `RenderErrorCode` |  |
| `renderer-state-invalid` | `RendererOperationErrorCode` |  |
| `scene-data-unavailable` | `RenderErrorCode` |  |
| `scene-projection-failed` | `RendererOperationErrorCode` |  |
| `scene-sdf-unavailable` | `RenderErrorCode` |  |
| `shadow-invalid-config` | `RenderErrorCode` |  |
| `skin-demand-missing` | `RenderErrorCode` |  |
| `skin-material-mismatch` | `RenderErrorCode` |  |
| `skin-palette-overflow` | `RenderErrorCode` |  |
| `sky-ordinary-conflation` | `SceneGeometryValidationErrorCode` |  |
| `ssao-bias-negative` | `PostProcessErrorCode` |  |
| `ssao-parameter-invalid` | `PostProcessErrorCode` |  |
| `ssao-radius-non-positive` | `PostProcessErrorCode` |  |
| `stale-or-mismatched-receipt` | `SceneGeometryValidationErrorCode` |  |
| `standard-cluster-transport-unavailable` | `RenderErrorCode` |  |
| `standard-profile-invalid` | `RenderErrorCode` |  |
| `sun-cardinality` | `RenderErrorCode` |  |
| `surface-unavailable` | `RendererOperationErrorCode` |  |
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
| `triangle-count-mismatch` | `SceneGeometryValidationErrorCode` |  |
| `unattributed-geometry-pixels` | `SceneGeometryValidationErrorCode` |  |
| `unexpected-ghost-object` | `SceneGeometryValidationErrorCode` |  |
| `vertex-color-variant-conflict` | `RenderErrorCode` |  |
| `vertex-storage-buffer-unavailable` | `RenderErrorCode` |  |
| `video-upload-unsupported` | `RenderErrorCode` |  |
| `visible-pixels-unavailable` | `SceneGeometryValidationErrorCode` |  |
| `volume-density-shape-mismatch` | `RenderErrorCode` |  |
| `volume-invalid-bounds` | `RenderErrorCode` |  |
| `volume-invalid-parameters` | `RenderErrorCode` |  |
| `volume-owner-budget-exceeded` | `RenderErrorCode` |  |
| `world-lease-invalid` | `RendererOperationErrorCode` |  |

## @forgeax/engine/render/internal (17)

| Code | Type | Summary |
|---|---|---|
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
| `mesh-residency-budget-exceeded` | `MeshResidencyErrorCode` |  |
| `mesh-residency-gpu-failed` | `MeshResidencyErrorCode` |  |
| `mesh-residency-gpu-not-ready` | `MeshResidencyErrorCode` |  |
| `mesh-residency-invalid-handle` | `MeshResidencyErrorCode` |  |
| `mesh-residency-world-not-attached` | `MeshResidencyErrorCode` |  |

## @forgeax/engine/rhi-debug (10)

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

## @forgeax/engine/runtime/picking (1)

| Code | Type | Summary |
|---|---|---|
| `camera-component-missing` | `PickErrorCode` |  |

## @forgeax/engine/scene (5)

| Code | Type | Summary |
|---|---|---|
| `component-not-defined` | `SceneInstanceErrorCode` | Scene-instantiation failures owned by the scene package. |
| `hierarchy-broken` | `SceneErrorCode` |  |
| `hierarchy-cycle` | `SceneErrorCode` |  |
| `scene-override-type-mismatch` | `SceneInstanceErrorCode` | Scene-instantiation failures owned by the scene package. |
| `tween-binding-invalid` | `SceneErrorCode` |  |

## @forgeax/engine/scene/hierarchy (5)

| Code | Type | Summary |
|---|---|---|
| `component-not-defined` | `SceneInstanceErrorCode` | Scene-instantiation failures owned by the scene package. |
| `hierarchy-broken` | `SceneErrorCode` |  |
| `hierarchy-cycle` | `SceneErrorCode` |  |
| `scene-override-type-mismatch` | `SceneInstanceErrorCode` | Scene-instantiation failures owned by the scene package. |
| `tween-binding-invalid` | `SceneErrorCode` |  |

## @forgeax/engine/scene/path (1)

| Code | Type | Summary |
|---|---|---|
| `path-invalid-input` | `PathErrorCode` |  |

## @forgeax/engine/shader (13)

| Code | Type | Summary |
|---|---|---|
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |

## @forgeax/engine/shader-compiler (13)

| Code | Type | Summary |
|---|---|---|
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |

## @forgeax/engine/shader-compiler/naga (13)

| Code | Type | Summary |
|---|---|---|
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |

## @forgeax/engine/shader/kernel-srp (17)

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

## @forgeax/engine/tool-runtime (14)

| Code | Type | Summary |
|---|---|---|
| `tool-artifact-incomplete` | `ToolRuntimeErrorCode` |  |
| `tool-artifact-manifest-invalid` | `ToolRuntimeErrorCode` |  |
| `tool-capability-unavailable` | `ToolRuntimeErrorCode` |  |
| `tool-cleanup-failed` | `ToolRuntimeErrorCode` |  |
| `tool-command-conflict` | `ToolCommandErrorCode` |  |
| `tool-command-invalid-path` | `ToolCommandErrorCode` |  |
| `tool-command-not-found` | `ToolCommandErrorCode` |  |
| `tool-domain-failed` | `ToolRuntimeErrorCode` |  |
| `tool-invalid-args` | `ToolRuntimeErrorCode` |  |
| `tool-run-cancelled` | `ToolRuntimeErrorCode` |  |
| `tool-run-disconnected` | `ToolRuntimeErrorCode` |  |
| `tool-run-terminal` | `ToolRuntimeErrorCode` |  |
| `tool-run-timeout` | `ToolRuntimeErrorCode` |  |
| `tool-snapshot-stale` | `ToolRuntimeErrorCode` |  |

## @forgeax/engine/types (191)

| Code | Type | Summary |
|---|---|---|
| `asset-artifact-codec-unsupported` | `AssetArtifactErrorCode` |  |
| `asset-artifact-decode-failed` | `AssetArtifactErrorCode` |  |
| `asset-artifact-encoding-unsupported` | `AssetArtifactErrorCode` |  |
| `asset-artifact-integrity-mismatch` | `AssetArtifactErrorCode` |  |
| `asset-artifact-media-unsupported` | `AssetArtifactErrorCode` |  |
| `asset-artifact-missing` | `AssetArtifactErrorCode` |  |
| `asset-artifact-path-invalid` | `AssetArtifactErrorCode` |  |
| `asset-budget-exceeded` | `AssetErrorCode` |  |
| `asset-cpu-data-unavailable` | `AssetErrorCode` |  |
| `asset-decode-failed` | `AssetLoadErrorCode` |  |
| `asset-decoder-missing` | `AssetLoadErrorCode` |  |
| `asset-dependency-failed` | `AssetLoadErrorCode` |  |
| `asset-evidence-capability-missing` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-digest-mismatch` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-locator-conflict` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-receipt-conflict` | `AssetEvidenceErrorCode` |  |
| `asset-evidence-source-conflict` | `AssetEvidenceErrorCode` |  |
| `asset-fetch-failed` | `AssetErrorCode` |  |
| `asset-format-unsupported` | `AssetErrorCode` |  |
| `asset-guid-invalid` | `AssetLoadErrorCode` |  |
| `asset-integrity-failed` | `AssetLoadErrorCode` |  |
| `asset-invalid-value` | `AssetErrorCode` |  |
| `asset-invalidated` | `AssetErrorCode` |  |
| `asset-kind-mismatch` | `AssetLoadErrorCode` |  |
| `asset-load-cancelled` | `AssetLoadErrorCode` |  |
| `asset-not-found` | `AssetErrorCode` |  |
| `asset-not-imported` | `AssetErrorCode` |  |
| `asset-not-ready` | `AssetErrorCode` |  |
| `asset-owner-closed` | `AssetErrorCode` |  |
| `asset-package-invalid` | `AssetLoadErrorCode` |  |
| `asset-parse-failed` | `AssetErrorCode` |  |
| `asset-reference-invalid` | `AssetErrorCode` |  |
| `asset-runtime-disposed` | `AssetLoadErrorCode` |  |
| `asset-superseded` | `AssetLoadErrorCode` |  |
| `asset-write-conflict` | `AssetErrorCode` |  |
| `atlas-empty-input` | `ImageErrorCode` |  |
| `atlas-region-mismatch` | `ImageErrorCode` |  |
| `atlas-size-exceeded` | `ImageErrorCode` |  |
| `backend-not-registered` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `bake-failed` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors. |
| `body-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `bus-not-found` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `catalog-discontinuous` | `AssetLoadErrorCode` |  |
| `catalog-source-unconfigured` | `AssetErrorCode` |  |
| `catalog-unavailable` | `AssetLoadErrorCode` |  |
| `collider-not-found` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `compiler-init-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `context-creation-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `context-suspended` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `control-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `controller-requires-kinematic` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `cubemap-handle-missing` | `AssetErrorCode` |  |
| `decode-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `device-unsupported` | `AssetErrorCode` |  |
| `duplicate-field` | `MaterialDynamicInputLayoutErrorCode` |  |
| `duplicate-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `eval-result-not-serializable` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `font-atlas-corrupted` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors. |
| `font-atlas-missing` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors. |
| `font-concurrency-exceeded` | `TextErrorCode` | Closed `TextErrorCode` union — runtime glyph layout and text rendering errors. |
| `gltf-material-uv-set-missing` | `MaterialErrorCode` |  |
| `glyph-layout-failed` | `TextErrorCode` | Closed `TextErrorCode` union — runtime glyph layout and text rendering errors. |
| `guid-mismatch` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `ibl-precompute-not-dispatched` | `AssetErrorCode` |  |
| `image-decode-failed` | `ImageErrorCode` |  |
| `image-dimension-out-of-bounds` | `ImageErrorCode` |  |
| `image-format-unsupported` | `ImageErrorCode` |  |
| `image-hdr-decode-failed` | `ImageErrorCode` |  |
| `image-meta-missing` | `ImageErrorCode` |  |
| `image-surface-invalid` | `ImageErrorCode` |  |
| `import-internal-error` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `import-produced-no-assets` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `importer-not-registered` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `invalid-body-config` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `invalid-clip-handle` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `invalid-field` | `MaterialDynamicInputLayoutErrorCode` |  |
| `invalid-limit` | `MaterialDynamicInputLayoutErrorCode` |  |
| `invalid-name` | `MaterialDynamicInputLayoutErrorCode` |  |
| `invalid-producer-fact` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-format` | `AssetErrorCode` |  |
| `invalid-source-index` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-override-payload` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `invalid-source-overrides` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `load-failed` | `AssetErrorCode` |  |
| `loader-not-registered` | `AssetErrorCode` |  |
| `manifest-malformed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-contract-program-mismatch` | `MaterialErrorCode` |  |
| `material-derived-interface-mismatch` | `MaterialErrorCode` |  |
| `material-layer-unsupported` | `MaterialErrorCode` |  |
| `material-light-function-abi-mismatch` | `MaterialErrorCode` |  |
| `material-light-function-contract-invalid` | `MaterialErrorCode` |  |
| `material-light-function-forbidden-interface` | `MaterialErrorCode` |  |
| `material-no-effective-pass` | `MaterialErrorCode` |  |
| `material-not-found` | `MaterialErrorCode` |  |
| `material-output-contract-invalid` | `MaterialErrorCode` |  |
| `material-parallax-contract-invalid` | `MaterialErrorCode` |  |
| `material-param-missing-required` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-type-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-param-unknown` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-parameter-type-unsupported` | `MaterialErrorCode` |  |
| `material-parent-unsupported` | `MaterialErrorCode` |  |
| `material-payload-bounds` | `MaterialErrorCode` |  |
| `material-physical-contract-invalid` | `MaterialErrorCode` |  |
| `material-reflection-binding-mismatch` | `MaterialErrorCode` |  |
| `material-schema-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-binding-mismatch` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `material-shader-ref-broken` | `AssetErrorCode` |  |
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
| `mesh-asset-material-slot-index-out-of-range` | `AssetErrorCode` |  |
| `mesh-asset-submeshes-empty` | `AssetErrorCode` |  |
| `mesh-bin-contract-violation` | `AssetErrorCode` |  |
| `mesh-lod-authority-conflict` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-lod-contract-invalid` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-lod-topology-change` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-material-slot-topology-change` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `mesh-renderer-material-override-invalid` | `AssetErrorCode` |  |
| `mesh-renderer-material-override-overflow` | `AssetErrorCode` |  |
| `mesh-submesh-index-range-out-of-bounds` | `AssetErrorCode` |  |
| `mesh-vertex-stride-mismatch` | `AssetErrorCode` |  |
| `metric-kind-unknown` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members. |
| `metric-not-declared` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members. |
| `metric-schema-malformed` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members. |
| `metric-status-not-ok` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members. |
| `mipgen-unsupported-compressed-format` | `AssetErrorCode` |  |
| `missing-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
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
| `pixel-parity-capture-failed` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members. |
| `pixel-parity-threshold-exceeded` | `MetricErrorCode` | Closed `MetricErrorCode` union — 4 members. |
| `script-runtime-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `script-syntax-error` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `server-not-running` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `server-startup-failed` | `RemoteErrorCode` | Closed `RemoteErrorCode` union — 5 members. |
| `shader-circular-import` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-compile-failed` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-define-conflict` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-import-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `shader-module-id-duplicate` | `MaterialErrorCode` |  |
| `shader-module-id-missing` | `MaterialErrorCode` |  |
| `shader-module-namespace-reserved` | `MaterialErrorCode` |  |
| `shader-module-not-found` | `MaterialErrorCode` |  |
| `shader-not-found` | `ShaderErrorCode` | Shader compile-time error-code closed union — 7 members. |
| `source-index-ambiguous` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `source-not-imported` | `AssetErrorCode` |  |
| `source-read-failed` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `source-validation-failed` | `ImportErrorCode` | Closed `ImportErrorCode` union for build-time import failures. |
| `step-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `stream-failed` | `AudioErrorCode` | Closed `AudioErrorCode` union. |
| `terrain-input-invalid` | `TerrainErrorCode` |  |
| `terrain-layer-budget-exceeded` | `TerrainErrorCode` |  |
| `terrain-layer-invalid` | `TerrainErrorCode` |  |
| `terrain-pose-unsupported` | `TerrainErrorCode` |  |
| `terrain-query-unavailable` | `TerrainErrorCode` |  |
| `texture-format-dimension-unsupported` | `TextureErrorCode` |  |
| `texture-mip-policy-invalid` | `TextureErrorCode` |  |
| `texture-packing-invalid` | `TextureErrorCode` |  |
| `texture-shape-invalid` | `TextureErrorCode` |  |
| `texture-source-not-imported` | `AssetErrorCode` |  |
| `unknown-source-key` | `ProducerContractErrorCode` | Closed set of contract failures returned by producer validation. |
| `unsupported-font-format` | `FontErrorCode` | Closed `FontErrorCode` union — build-time bake + load-time resolution errors. |
| `wasm-load-failed` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |
| `wasm-simd-unsupported` | `PhysicsErrorCode` | Closed `PhysicsErrorCode` union -- 8 members. |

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

## @forgeax/engine/ui/decoder (16)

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

## @forgeax/engine/xr (12)

| Code | Type | Summary |
|---|---|---|
| `xr-abi-version-mismatch` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-feature-not-enabled` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-frame-token-mismatch` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-loader-init-failed` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-reference-space-unsupported` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-runtime-unavailable` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-session-lost` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-session-not-running` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-swapchain-acquire-failed` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-swapchain-format-unsupported` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-ui-layer-limit-exceeded` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
| `xr-vulkan-interop-failed` | `XrErrorCode` | Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract. |
