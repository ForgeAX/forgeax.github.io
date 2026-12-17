# ForgeAX Command Line

> ForgeAX Engine 0.7.1 · 52 commands extracted from DevKit tool definitions

Run any command with `forgeax <command> [flags]`. Add `--json` for machine-readable output and `--help` for runtime schema help.

## asset

| Command | Description | Key flags |
|---|---|---|
| `forgeax asset atlas` | Builds a deterministic PNG atlas and sidecar through the Pack producer. | `--max-atlas-size`, `--json`, `--input`, `--name`, `--output` |
| `forgeax asset guid` | Prints the stable AssetGuid a Pack package id and sourceKey derive (UUIDv5), for example for material refs and effect renderer fields. | `--json`, `--package-id`, `--key` |
| `forgeax asset import` | Imports a source asset through the project asset authority. | `--path`, `--dry-run`, `--json` |
| `forgeax asset plugin create` | Creates a same-file .pack.ts behavior, or a Pack referencing an existing module. | `--path`, `--module`, `--export`, `--config`, `--dry-run`, `--package-id`, `--source-key` |
| `forgeax asset plugin inspect` | Inspects source plugin definitions and project root references. | `--guid` |
| `forgeax asset preview` | Produces canonical GUID-based resource evidence through the owning preview plugin; --kind scene renders a SceneAsset through its authored camera without running the game. | `--backend`, `--kind`, `--guid`, `--output`, `--headless`, `--json`, `--width`, `--height` |
| `forgeax asset shader-check` | Checks authored shader sources. | — |

## backend

| Command | Description | Key flags |
|---|---|---|
| `forgeax backend start` | start the Engine workspace backend independently of browsers and runs. | `--host-pack` |
| `forgeax backend status` | status the Engine workspace backend independently of browsers and runs. | — |
| `forgeax backend stop` | stop the Engine workspace backend independently of browsers and runs. | — |

## dev

| Command | Description | Key flags |
|---|---|---|
| `forgeax dev capture` | Capture live project | `--output`, `--checkpoint` |
| `forgeax dev eval` | Evaluate live project | `--code`, `--timeout-ms`, `--lease` |
| `forgeax dev find` | Find scene entities | `--name`, `--limit` |
| `forgeax dev focus` | Focus observation camera | `--distance`, `--name`, `--ref`, `--target`, `--position`, `--up` |
| `forgeax dev look` | Look at live project | `--output`, `--cameras`, `--max-items`, `--viewports`, `--hide-ui`, `--view`, `--samples` |
| `forgeax dev reload` | Reload live project | — |
| `forgeax dev start` | Starts one persistent DevKit owner and its controlled browser Page. | `--backend`, `--workers`, `--animation`, `--headless`, `--rhi-capture` |
| `forgeax dev status` | Live status | — |
| `forgeax dev stop` | Stop live project | — |
| `forgeax dev verify` | Verify live runtime | `--require-ui`, `--timeout-ms`, `--output`, `--checkpoint` |

## native

| Command | Description | Key flags |
|---|---|---|
| `forgeax native doctor` | Reports local V8 13.6 SDK cache, built Layer 1/2 V8 Host artifacts, mobile host templates, and Android SDK availability. | — |
| `forgeax native scaffold-host` | Generates a committable Android Gradle or iOS XcodeGen commercial host shell backed by forgeax-runtime.aar or ForgeaxRuntime.xcframework. | — |
| `forgeax native scan-node` | Enforces the zero-node:* redline on a built JS bundle file or directory before packaging for V8 Host. | — |

## preview

| Command | Description | Key flags |
|---|---|---|
| `forgeax preview analyze` | Validates artifact identity and required evidence without starting a browser. | — |

## profile

| Command | Description | Key flags |
|---|---|---|
| `forgeax profile capture` | Captures one bounded CPU profile from a live App host. | `--json`, `--output`, `--revision`, `--frame-limit`, `--event-limit` |
| `forgeax profile compare` | Compares two profile ArtifactRefs without starting a browser. | `--json`, `--left-file`, `--right-file` |
| `forgeax profile frame` | Selects one frame from a profile ArtifactRef. | `--artifact`, `--frame-id`, `--json` |
| `forgeax profile phase` | Selects one phase from a profile ArtifactRef. | `--json`, `--artifact`, `--source`, `--phase` |
| `forgeax profile summary` | Projects a profile ArtifactRef into an offline summary. | — |

## project

| Command | Description | Key flags |
|---|---|---|
| `forgeax project browse` | Read or register Node-visible project metadata without preparing a runtime. | — |
| `forgeax project build` | Builds the project through the existing Vite and Pack authorities. | `--target`, `--player`, `--native`, `--platform`, `--arch`, `--appid`, `--material-profile`, `--html-head`, `--min-length`, `--sourcemap`, `--viewport-debug-view`, `--json`, `--animation`, `--base`, `--out-dir` |
| `forgeax project capture` | Starts a temporary project and captures evidence. | `--output`, `--backend`, `--width`, `--height`, `--wait-ms`, `--headless`, `--require-ui`, `--deterministic` |
| `forgeax project check` | Runs project diagnostics, dry-cooks authored material and particle-effect packs offline, and reports the supported HTML/CSS authoring profile without starting a live instance. | — |
| `forgeax project engine check` | Checks the project Engine binding. | — |
| `forgeax project engine status` | Reports the project Engine binding. | — |
| `forgeax project engine unlink` | Removes the local Engine binding. | — |
| `forgeax project engine use-local` | Binds the project to a local Engine source. | — |
| `forgeax project import` | Read or register Node-visible project metadata without preparing a runtime. | `--path`, `--json` |
| `forgeax project init` | Initializes the local project and its dependencies. | `--install`, `--dry-run` |
| `forgeax project list` | Read or register Node-visible project metadata without preparing a runtime. | — |
| `forgeax project new` | Creates a project from an Engine template. | `--dry-run`, `--template`, `--id`, `--name`, `--package-name` |
| `forgeax project package` | Packages the built project for delivery. | `--format`, `--platform`, `--arch`, `--sign-store`, `--prepare-only`, `--compress`, `--json`, `--portable` |
| `forgeax project play` | Starts a temporary project (or serves its built release with --release), runs a playthrough module with real input, and verifies the final frame. | `--script`, `--backend`, `--headless`, `--viewports`, `--require-ui`, `--timeout-ms`, `--from`, `--steps`, `--a`, `--time-scale`, `--session`, `--owner`, `--release`, `--dist`, `--headers`, `--detail`, `--progress`, `--json` |
| `forgeax project preview` | Serves the built project for inspection. | `--dist`, `--json` |
| `forgeax project root set` | References a plugin asset in one realm; null removes the root reference. | `--realm`, `--guid` |
| `forgeax project skill install` | Installs the project skill surface. | — |
| `forgeax project skill verify` | Verifies the project skill surface. | — |
| `forgeax project test` | Runs the project test gate. | — |
| `forgeax project view` | Starts the installed Engine View and opens the selected project. | — |

## xr

| Command | Description | Key flags |
|---|---|---|
| `forgeax xr build-apk` | Cross-compiles libforgeax_native_runtime.so (aarch64-linux-android, openxr-vulkan) and builds a signed vendor-neutral OpenXR 1.1 APK. | — |
| `forgeax xr doctor` | Reports Android SDK/NDK/JDK, Rust aarch64-linux-android target, OpenXR flavor manifests, build/verify scripts, and online ADB emulators/headsets. | — |
| `forgeax xr verify` | Installs/launches the OpenXR APK on an explicit ADB target or emulator, collects structured FORGEAX_XR_TELEMETRY, enforces Tier 2/3 acceptance gates, and writes JSON + HTML reports. | — |
