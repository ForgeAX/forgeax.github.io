# ForgeAX cloud texture authoring

> ForgeAX Engine 0.7.0 · Guide `forgeax-engine-cloud-authoring`


`Simplified Chinese`

## Choose the route

This recipe changes cloud shape and coverage through a texture set. To mount an
existing cloud layer, change lighting, wind or shadows, or use the starter
material, follow [Render Pipeline: Volumetric clouds](./forgeax-engine-render-pipeline.md#volumetric-clouds).
If an unmodified set shows the same defect under identical controls, start with
[RHI Debug](./forgeax-engine-rhi-debug.md) on a real failing frame.

Before baking, identify the active Engine revision, texture Pack, sampled cloud
program and comparison set. This workflow needs a program with four compatible
texture parameters: layout pattern, regional mask, height profile, and 3D body
noise. The copyable Render example demonstrates layer and instance adoption and
does not declare these four slots. In a standalone game, use a compatible
project-owned Pack and sampled program; report any missing input. For the
pinned VC source path, see VC inputs and bindings.
A user image sets the
visual target; a compatible texture set and the live kernel calibrate the bake.

## Author and verify

1. Record the reference view, cloud family, amount of open sky, and layer base
   and top in meters. Inspect the actual channel order, sampling coordinates,
   world tile scale, and relative strength of the profile, mask and body terms.
   Read Texture recipes before designing the inputs.
2. Author the weather layout and mask, fit the smooth height profiles to the
   weather strengths, then tune the unblurred body volume against the
   silhouettes. Build every production texel and voxel on a hardware GPU from a
   fixed seed. If no hardware adapter is available, report the bake as blocked.
   Export correctly decoded channel previews, including XY and XZ mid-slices.
3. Cook the four outputs under stable GUIDs. Bind them through the sampled base
   material's supported override route; use a cooked `cloud-material-instance`
   for texture-only switching. Keep the base program, runtime scale, runtime
   density controls and selected preset unchanged. Read the
   [asset entry](./forgeax-engine-assets.md#volumetric-cloud-assets) for
   source and Cook ownership.
4. Follow Cook and rendering checks to match
   GPU readback hashes to Cook texels, confirm actual slot adoption, and inspect
   completed hardware frames. Compare the reference heading, horizon, a nearby
   upward view and other requested headings. Exercise both detail variants and
   a clear-sky mask check when the program exposes those controls. For VC
   texture banding, use the fixed-step comparison.
   Keep the camera, clock, wind, sun, exposure, sample budget and material
   controls fixed across candidates; keep visual tuning separate from
   requested lighting or sampling changes. Repeat the rendered comparison
   after every final texture or test adjustment.
5. Deliver the four files, their role and format metadata, seed and recipe,
   adapter and readback hashes, preview settings, channel images, and actual
   hardware screenshots. Report the tested build and views, visible differences,
   and measured sampling cost if relevant. For a preview URL, verify a fresh
   session reaches a frame and can switch sets on that exact URL. If the user
   asks for an asset and screenshot review first, hand off the rendered
   candidate at that point.

Use Alpine Valley to calibrate rounded
cumulus volume and Sunrise Thin-Sheet
for thin clouds with wispy edges at fixed sampling. Their numerical settings
are calibration evidence for their own program and build.

---

## Reference: Worked example — Alpine Valley Clouds


The target was a reference-inspired sky with rounded cumulus groups, blue openings, and lower distant banks. The requested layer ran from 1 km to 10 km. The first hardware shot showed smooth pillars with banded edges. Inspection found narrow, isolated layout footprints and height-profile peaks near 0.97. The profile contributed far more shape than the body texture across many columns.

The two historical VC production captures used different presets. Treat the observed
silhouette change as case evidence; compare new texture sets with fixed controls.

## What changed

| Role | Evidence and rework |
| :--- | :--- |
| Layout | The UE pattern's RGB lanes showed textured cloud regions at several scales. The new `1024 x 1024 RGBA16F` pattern used continuous periodic fields and warps, an elongated R band, a broad G cumulus field, and B crests correlated with the stronger G regions. The world tile was 144 km. |
| Mask | The UE mask showed a regional envelope with edge structure. The new `1024 x 1024 RGBA8` mask added weak density inside selected weather regions, using the half-tile shift for this kernel. |
| Profile | Sampled R and G values in `T_Profile_08` were commonly around 0.3 to 0.6. The new `256 x 256 RGBA16F` LUT used rounded asymmetric curves with peaks around 0.67. Low cloud and cumulus used different profile widths. With base 1000 m and thickness 9000 m, the most visible cloud groups could occupy a subset of the shell. |
| Volume | The UE volume slice showed increasing cellular detail across lanes. The new `128 x 128 x 128 RGBA16F` field combined periodic Perlin and inverted Worley at several scales. R warped the coordinates, G provided broad lobes and folds, and B supplied fine variation through the enabled detail variant. |

These values describe the case. Recalibrate the field scales and signal ranges against the next reference and its active density kernel.

## Review outcome

The Cook published a material referencing all four texture GUIDs. The `1280 x 720` production playthrough used Apple Metal WebGPU. It exercised the HUD and captured the reference view, horizon, upward view, and left, right, and rear headings. The new layout gave thicker cloud groups, horizontal low banks, and blue gaps that remained while turning. The review still showed softer near edges and more upper-frame coverage than the art reference. The flat VC test scene provided the background. That historical render used 2.5 times view sampling with blue noise off. The main shot's instantaneous HUD readout was about 8 FPS, which motivates a quality-versus-cost comparison for a production target.

---

## Reference: Repair parallel bands at fixed sampling


## Capture paired frames

For VC stripe repairs, capture the old set, UE textures (`sample-ue`), Generated Clouds (`shape`) and each candidate at **`viewSampleCountScale = 1`** and **`viewBlueNoise = false`**. Never mask texture banding by raising view sample scale or enabling blue noise. Use the same shadow path on both sides. The Nubis comparison uses `selfShadow = true` and `shadowMode = 0` for secondary light rays. Check all four live values after applying a preset and before taking each screenshot. Use the same camera, light, exposure, bounds, wind offset, frozen clock and viewport, and capture **both `useDetail = false` and `useDetail = true`** so detail erosion is verified across both static variants. Keep these settings in the delivered snapshot.

Save normal color and transmittance for the same completed frame configuration. Inspect a near edge, a grazing horizon, an upward overhead view, and alternate headings. Compare identical pixel crops at native resolution. Measure transmittance buffers jointly across the following measures so neither fading clouds away nor smearing out detail can pass as a repair:

- **Coverage & translucency**: `clearSkyPct`, `cloudCovPct`, `translucentSharePct` (`T > 0.35`), and `coreT` percentiles (`p05 / p25 / p50`) — prevents vanishing clouds or black opaque cores (`p05 = 0`).
- **Horizontal edge detail (`detailRmsGx`)**: RMS horizontal gradient of transmittance across cloud pixels — confirms crisp lateral erosion (VC UE reference sits around `0.0085`; over-blurred sets drop below `0.0067`).
- **Band anisotropy (`bandAnisotropy`)**: vertical-to-horizontal gradient ratio across cloud interiors — exposes horizontal raymarch terrace striping (steep profiles reach `6.90`, whereas UE/Generated references sit at `~2.15–2.20` and clean smooth profiles reach `~1.65–1.80`).

## Read and edit the four slots

| Input | Measurement | Adjustment |
|:--|:--|:--|
| Height profile | Compare maximum adjacent **height-axis** change (`maxStepH`) at fixed weak, medium and strong weather (`p = 0.03, 0.2, 0.5, 0.8`). Convert the optical shoulder to metres using the layer thickness. Reference calibration: UE `T_Profile_08` peaks at `0.525..0.625` with `maxStepH ≈ 0.0022`; peaks near `0.80` with `maxStepH > 0.02` trigger severe 1× terraces. | Use a rounded hyperbolic height-distance curve (`maxStepH <= 0.0055`, peak `<= 0.58` for luminous thin sheets) with a gradual threshold crossing. Ramp `peak(p)` below visibility (`~0.18`) *before* the `V = 0 / 1` wrap-fade `active` drops to zero to avoid V-axis vertical cutoff seams. |
| Body volume | Decode actual byte order (`bgra8unorm` is `[B, G, R, A]`). Measure G percentiles and 3D gradient RMS (`rmsX`, `rmsY`, `rmsZ`) on R, G, and B against UE/Generated references. Compare the G contribution with the profile around the zero crossing. | **Do not rely on multi-pass box-blurring G** (blur kills edge erosion without fixing steep profile terraces). Keep G unblurred with balanced horizontal detail (`rmsX/Y ≈ 0.040–0.045`) and slightly smoother vertical gradient (`rmsZ ≈ 0.030–0.034`), stretch along a curl-bent crosswind/diagonal basis for sheet clouds, keep vigorous horizontal warp in R (`rmsX/Y ≈ 0.025–0.028`, amplified at higher `h` by `heightScale = 0.05 + h * 0.95`), and match crisp erosion contrast in B for `useDetail = true`. |
| Weather layout | Inspect channel footprints and all eight compass sectors at the true runtime `layoutScaleMeters`. | Preserve sweeping streaks and clean zero-valued sky corridors. Rotate orthogonal periodic bases across R/G/B to break parallel uniformity; use $C^\infty$ smooth ridges (never `1 - abs(x)`). Avoid adding coarse cluster offsets inside per-lane signal sums; modulate outer envelopes instead. |
| Regional mask | Align the sampled `(-0.5, -0.5)` half-tile offset and inspect values inside openings. Inspect the checked-out kernel's height gate. | Confine the mask to supported interiors (`0` outside pattern support), taper margins, and verify `maskWeight = 1` on hardware produces zero haze in clear sky. |

When ownership is uncertain, substitute one reference slot at a time, then test profile and body together. Record the slot GUIDs, content hashes and base program. A profile-only change can expose a mismatch with the old body. Use reference measurements as calibration for that material and variant. Always re-build, re-measure transmittance metrics, and visually re-inspect hardware renders after **every** late layout or test-compliance edit (even a small corridor gate can wipe out reference-view coverage). Recheck normal color and transmittance before attributing any residual bands to reconstruction or lighting.

---

## Reference: Cook and rendering checks


## Follow the project through Cook and runtime

1. Record the bake adapter and backend, and verify hardware execution. For each of the four slots, compare SHA-256 of the GPU readback with the corresponding uncompressed Cook texel payload in the same channel order, with transfer-row padding removed. From the owning project root, confirm the texture Pack produces the four expected GUIDs. Inspect Cook receipts and compare the published descriptors with the generated assets. Read the base material interface at Cook time. For the exact VC overrides and HUD route, see `VC bindings`.
2. For a frozen build, run `forgeax project build` and `forgeax project play <script> --release --backend hardware --require-ui` using the already available local CLI. Discover the installed flags through `forgeax help <path> --json`; see the [CLI quick contract](./forgeax-engine-cli.md#quick-contract). Use `--dist` for a named output directory. For live tuning, check the owner with `forgeax dev status` and `forgeax dev verify --require-ui` when available. Record the actual preview adapter alongside the revision, Engine binding and build identity. Require a completed frame on hardware.
3. Apply a few distinctive controls manually, then switch sets through the game's normal selection path. Check each of the four texture GUIDs, shared material and kernel identity, program variant, numeric and static settings, preset identity, and camera. Freeze the clock while comparing its full snapshot. Wait for a completed frame after the binding change in the active device generation. Match `completedAdoption` to the request revision when the layer reports it. Capture the selection UI when present and clean frames for review. If the program exposes these controls, exercise both `useDetail` variants and a `maskWeight = 1` clear-sky pass. Switch back and repeat the preservation check.

## Inspect the images

Keep the live view-ray blue noise and sample budget when switching assets. For VC stripe repairs, apply the `fixed-step texture comparison` on every capture. Freeze pose, lens, resolution, sun, exposure, and history settle time for each comparison. Read the actual PNGs at full size around cloud edges and shaded interiors.

| View | Look for |
| :--- | :--- |
| Reference heading | Cloud proportions, spacing, blue openings, light direction, and visible depth |
| Horizon | Low horizontal banks, gaps between distant groups, and repeated or vertically stacked silhouettes |
| Nearby upward view | Rounded lobes, local erosion, edge quality, and optical thickness |
| Other headings | Coherent weather distribution as the camera turns. Check left, right, and rear for an explorable sky, or the directions requested by the user. |

## Route findings

The numerical tuning examples below apply to the VC reference program. Read
the bound program before applying those values elsewhere.

| Observation | Isolate and act |
| :--- | :--- |
| Thin smooth pillars or identical silhouettes | Compare weather footprint widths and the active profile term against body variation. Broaden and vary the weather field, soften its profile range, and restore multiple scales in G before tuning optics. |
| Dense fog in a sky gap | Inspect all active pattern lanes and the mask at its actual sample offset. Test the mask contribution at zero and at the authored weight. |
| Featureless cloud edges after selecting the mode | Check whether `body.g` was over-blurred, verify `body.r` warp strength and deck height (`heightScale = 0.05 + h * 0.95` amplifies R-warp at higher altitudes), check effective world wavelengths, and verify whether the `useDetail` (B) variant was adopted. Inspect a close silhouette after the renderer settles. |
| Sharp vertical cutoff wall or straight overhead crease | Inspect a GPU transmittance frame and an orthogonal volume slice. A vertical contour wall usually means `height-profile`'s `peak(p)` stayed above the density zero-crossing down to the `V = 0` wrap-fade `active` ramp—taper `peak(p)` smoothly below visibility (`~0.18`) before `active` decays. A straight overhead crease usually means a $C^0$ `1 - abs(x)` ridge kink—replace with $C^\infty$ `smoothRidge`. |
| One compass sector floods with clouds or fails sector-balance checks | Check per-channel occupancy across all eight sectors at true runtime `layoutScaleMeters`. If a coarse low-frequency cluster/climate field is added inside a lane's signal threshold sum (`+ w * cluster`), troughs lift above the threshold across an entire sector; move macro cluster terms to the outer amplitude envelope instead, and re-verify rendered reference-view coverage after any adjustment. |
| Bands, mosaic, or grain also appear in an unchanged mode | Run a controlled comparison with identical camera, lighting, resolution, and sample budget. Check the loaded Engine build and GPU resource adoption. Read transmittance and normal-color frames at the locked budget. Attribute a shared residual to rendering only after checking the reference sets and resource adoption. Start with [RHI Debug](./forgeax-engine-rhi-debug.md) for a shared or unexplained failure. |
| Pack build expires | Inspect the nested diagnostic for the exact source and phase. First cut recipe cost with bandwidth-matched periodic resampling (`64³ → 128³` trilinear lookup for low-frequency 3D Worley bands and `512² → 1024²` bilinear resampling for 2D weather maps), which typically reduces cold cook times 6–8× with `< 0.5 LSB` difference. Only use a bounded CLI timeout override (e.g. `FORGEAX_SCRIPTABLE_PACK_BUILD_TIMEOUT_MS`) when the optimized recipe still needs extra cold-generation budget. |
| Missing terminal worklist product after moving a checkout or reusing its cache | Check the named source subject and cache provenance. Retry with a fresh workspace build cache or the checkout where the inputs and artifacts were produced. Use the supported `FORGEAX_BUILD_CACHE_DIR` override if available. Verify source-library and Engine bindings before retrying. |
| Built Engine differs from source | Rebuild through the owning checkout's workflow, restart or reload the preview, and verify the loaded revision before retrying the visual comparison. |

If the user explicitly requests lighting or quality changes, apply and compare them through their own controls. Keep the binding switch texture-only. Report measured GPU cost with its workload and the cost of any preview-only settings. A HUD FPS value is a snapshot of that run.

## Hand off a preview URL

Serve the tested distribution with `forgeax project preview` when a URL is requested. Open the exact reported URL in a fresh browser session. Verify it reaches a rendered frame and that the user can switch to the authored texture set. Share the tested revision and identify the URL as a frozen build or a live checkout.

---

## Reference: Texture recipes


## Inspect the active inputs

Read the active Pack descriptors, texels, and sampled kernel. Use one
compatible comparison set. Verify dimensions, formats, byte order, color
space, mips, sampler, texture coordinates, world scale, and density weights
before comparing. Decode half-floats and packed channels before measuring.
Compare channel previews at the same display gain: inspect the weather
composite and its lanes, the mask at its sampled offset, profile rows at
weak and strong weather, and orthogonal body-volume slices.

Use the observed coordinates and contribution strengths to choose the
bandwidth and signal ranges. The values below are VC starting points,
not a requirement of every sampled shader. See
`VC inputs and density transfer`
when working with that program.

## Bake a candidate on hardware

Dispatch build-time compute passes for the three 2D outputs and all slices of the 3D body volume at their declared dimensions. Evaluate noise, warps, masks and profile curves on the GPU, including any intermediate noise grids. The host supplies the seed, dimensions and parameters, submits work, and reads back completed output for serialization, previews and checksums. Reject software adapters and CPU-generated payloads, including textures computed on the host and uploaded for a GPU screenshot.

| Output | Starting recipe | Inspect before the next pass |
| :--- | :--- | :--- |
| `layout-pattern` | Blend periodic Perlin octaves and bend their coordinates with coarse and fine warps (`1, 2, 4, 8` with weights `0.60, 0.25, 0.11, 0.04`). For cumulus, start with broad contiguous families, then add smaller lobes and gaps. For thin-sheet or cirrus skies, use distinct rotated integer orthogonal periodic bases per lane—such as `(1,2)/(-2,1)`, `(1,3)/(-3,1)`, and `(2,3)/(-3,2)`—to mimic upper-level wind shear and eliminate parallel stripe regularity while keeping exact periodicity. Use $C^\infty$ smooth ridges (`1 - sqrt(v^2 * k^2 + eps)`) rather than `1 - abs(v)` (which leaves straight creases overhead). Snap invisible sub-threshold dust (e.g. `<= 0.08..0.10`, strictly zero rendered density) cleanly to `0` so sky gaps are exact `[0, 0, 0, 0]`, and apply coarse macro cluster fields to the outer amplitude envelope rather than adding large offsets inside per-lane signal sums (which can flood a whole compass sector). | RGB composite and individual lanes show varied clusters, clean pure-zero open-sky corridors, and continuity across tile edges. Verify all eight compass sectors at the effective world scale. |
| `layout-mask` | Generate a lower-frequency regional envelope and break up its margin with the weather field. Apply the inverse of the actual sample offset when baking the world envelope. Start with a weak additive contribution (`<= 0.18`) confined strictly inside supported weather spines (`0` wherever `pattern` is empty). | Compare with the weather map after undoing the sample offset. Test at both `maskWeight = 0` and `maskWeight = 1` on hardware to ensure zero ghost haze in clear sky openings. |
| `height-profile` | Bake a smooth asymmetric or rounded hyperbolic signed-height-distance curve (`peak - slope * (sqrt(d^2 + r^2) - r)`) per active lane across height and weather strength. Keep peaks where the body term can sculpt silhouettes (`~0.55–0.67`, not `0.80+`) and keep adjacent height-axis steps gentle (`maxStepH <= 0.0055` for fixed-step 1× thin sheets). **Prevent V-axis cutoff walls:** ramp `peak(p)` smoothly below the visibility threshold (e.g. down to `~0.18`) *before* the neutral wrap-fade `active` drops to zero at `V = 0` and `V = 1`; otherwise strong `body.g` voxels crossing the wrap-fade create sharp vertical contour cuts. | Plot weak, medium, and strong strength rows (`p = 0.03, 0.2, 0.5, 0.8`) and measure `max abs(dH/dh)` per texel. Confirm both `V = 0` and `V = 1` rows are neutral zero and that `peak(p)` already yields zero density before `active` begins tapering. |
| `body-noise` | Build periodic 3D noise by mixing Perlin and inverted Worley bands without heavy multi-pass box-blurring of G. In the VC kernel, use R for crisp horizontal coordinate warp, G for volume structure and hollows, B for `useDetail = true` erosion, and A for fine microcells. For rounded cumulus, use isotropic lobes and hollows in G. For wind-swept thin sheets, stretch G along a curl-bent diagonal basis `(cu + cv, cv - cu)` with slightly lower vertical frequency (`rmsZ < rmsX/Y`) so silhouettes read as feathery strands rather than cotton balls or horizontal slabs. | Inspect XY and XZ slices of R, G, B, and A separately (explicitly mapping `[2, 1, 0, 3]` when decoding `bgra8unorm` `[B, G, R, A]` bytes for RGB previews so R and B are never swapped). Verify gradient RMS on X/Y vs Z, seams, and that `useDetail = true` (B) stays luminous and eroded. |

Estimate a volume feature size in meters by dividing the world tile size by the kernel sampling multiplier and the noise frequency. Use that estimate to set bands before adding finer detail.

### Fast periodic baking and test-size hygiene

- If a GPU bake exceeds its budget, time each pass. For low-frequency fields, test smaller periodic GPU intermediates and measure the readback error against the full-resolution GPU bake before adopting them.
- **Guard small preview/test grids against aliasing**: When unit tests call the 3D generator at small sizes (`size = 12` or `32`), cap spatial frequencies proportionally (`maxBand = size >= 128 ? 32 : Math.max(2, Math.floor(size / 6))`) so small-grid gradient checks remain unaliased while keeping full `128³` output untouched.

When a distant bank reads like a wall, reduce tall weather selectively outside the near region. Use a gradual warped transition and check the horizon from multiple directions. For a specifically requested sun opening, project the sightline through the relevant cloud shell at the reference pose and author a clearing in **world space**. Check its rim and neighboring headings. The mode's material and density stay usable with another camera or sun direction.

## Export and compare

- Keep the seed, parameters, and generation entry point with the recipe. Export one RAW or native texture file and one preview per role outside the source checkout. When decoding `bgra8unorm` (`layout-mask`, `body-noise`) into PNG previews, map `[B, G, R, A]` bytes via `[2, 1, 0, 3]` to logical `[R, G, B, A]`. For a volume, export both XY and XZ mid-slices and label the slice index and channel order. Label which image axes represent height and strength in the profile, and record any preview display gain (e.g. `4×` on weak `layout-mask`).
- Record each role's GUID, byte count, format, dimensions, channel meanings, linear or sRGB encoding, mip policy, and a content digest. Verify the manifest against the exported bytes and the Cook graph / runtime `textureGuids`. Keep authored layout distances in recipe metadata. Record runtime controls separately with the render evidence.
- Inspect a GPU density slice or hardware transmittance frame to locate cutoff walls, creases and profile/body imbalance. Follow the `hardware frame checks`.

---

## Reference: Worked example — Sunrise Thin-Sheet Clouds (`nubis-dawn`)


The target was a low-coverage, translucent sunrise sky with irregular wind-swept diagonal cirrus/altostratus ribbons, feathered shredded edges, and wide open blue sky. All comparisons were locked to **`viewSampleCountScale = 1`**, **`viewBlueNoise = false`**, **`selfShadow = true`**, **`shadowMode = 0`**, and `backlit` (`sunElevation = 8°`) on Apple Metal WebGPU so texture quality could not be masked by extra view samples or dithering.

Decoding `sample-ue` (`T_Profile_08` and the body volume), `shape` (Generated Clouds), and the baseline `nubis-dawn` exposed two coupled root causes behind the baseline's parallel horizontal stripes (`bandAnisotropy = 6.90`) and plastic featureless edges (`detailRmsGx = 0.00672`):

1. **Steep height-profile cliff**: Baseline `height-profile` peaked at `0.794` (`vertical = +0.294`) and dropped to `0` at `maxStepH = 0.0256` per texel—11.6× steeper than UE `T_Profile_08` (`peak = 0.525..0.625`, `maxStepH = 0.0022`)—creating harsh fixed-step terraces and opaque black cores (`coreT p05 = 0.000`).
2. **Over-blurred volume and weak R-warp**: Baseline ran a 7-pass box blur on `body.g`, attenuated `body.r` warp (`grad rms = 0.0158` vs UE `0.0248`), and placed sheets low (`h ≈ 0.15`), suppressing `medium.wgsl`'s lateral R-warp (`heightScale = 0.05 + h * 0.95`). Enabling `useDetail = true` collapsed translucency to `45.8%`.

## What changed

| Role | Rework on `vc-sunrise` (`7e69458f51`) |
| :--- | :--- |
| `layout-pattern` | `1024 × 1024 RGBA16F` at true runtime `256 km` tile scale. R/G/B use rotated integer orthogonal periodic bases `(1,2)/(-2,1)`, `(1,3)/(-3,1)`, and `(2,3)/(-3,2)` with multi-scale wind-streamline warps and $C^\infty$ `smoothRidge` filigree (fixing a v1 overhead crease from `1 - abs(x)`). Sub-threshold dust (`<= 0.10`) snaps cleanly to `0`, and coarse cluster terms modulate outer envelopes rather than signal sums (preventing sector flooding). |
| `layout-mask` | `1024 × 1024 BGRA8` (`[B, G, R, A]`) evaluated at UV minus `(0.5, 0.5)`, confined strictly inside pattern support (`<= 0.18`, `0` in sky gaps), verified haze-free at `maskWeight = 1`. |
| `height-profile` | `256 × 256 RGBA16F` three-deck hyperbolic signed-height-distance LUT (R `h ≈ 0.25..0.29` peak `0.568`; G `h ≈ 0.39..0.43` peak `0.562`; B `h ≈ 0.54..0.57` peak `0.556`), keeping `maxStepH <= 0.0052`. Ramping `peak(p)` down to `0.18` *before* `active` fades at `V = 0 / 1` fixed a v2 vertical cutoff seam. |
| `body-noise` | `128 × 128 × 128 BGRA8`, unblurred. R restores crisp horizontal wind warp (`rmsX/Y ≈ 0.028`) amplified by the higher sheet decks; G stretches Perlin + Worley cavities on a curl-bent diagonal basis `(cu + cv, cv - cu)` (`rmsX/Y ≈ 0.040`, `rmsZ ≈ 0.030`); B matches UE-style high-contrast erosion for `useDetail = true`. |

## Measured hardware outcome (`1×`, `viewBlueNoise = false`, `backlit`)

| Texture set | Clear sky | Cloud cov | Translucent (`T > 0.35`) | Core `T` (`p05 / p50`) | `detailRmsGx` ↑ | `bandAnisotropy` ↓ |
|---|---:|---:|---:|---|---:|---:|
| Generated Clouds (`shape`) | 28.7% | 71.3% | 78.4% | 0.090 / 0.671 | 0.00851 | 2.18 |
| UE Original (`sample-ue`) | 52.6% | 47.4% | 82.5% | 0.114 / 0.710 | 0.00849 | 2.15 |
| Baseline `nubis-dawn` (`useDetail=false / true`) | 67.3% / 51.5% | 32.7% / 48.5% | 73.8% / 45.8% | 0.000 / 0.565 | 0.00672 | **6.90 / 3.63** |
| **Reworked `nubis-dawn` (`useDetail=false / true`)** | **75.9% / 81.5%** | **24.1% / 18.5%** | **93.7% / 100.0%** | **0.286 / 0.702** | **0.00872** | **1.67 / 1.68** |

The table records the visual study. For a new build, verify all four production textures against GPU readbacks, then repeat the fixed-step hardware views. See `Cook and rendering checks`.

---

## Reference: VC texture inputs and bindings


## Inspect the source and the renderer

Resolve these two technical references directly from `forgeax-engine-assets/demo-assets/volumetric-clouds/` in the local source checkout. Use the asset revision pinned by the active Engine checkout and read its shader source. In VC, report either missing shared input rather than substituting an application copy, installed dependency, or synthetic UE reference. A standalone game uses its own compatible Pack and reference; it need not have the VC library.

| Reference | Files under the shared library | What to inspect |
| :--- | :--- | :--- |
| Converted UE | `sample-ue/assets/texture-definitions.ts` and its `textures/` directory | `T_CloudPattern.raw`, `T_CloudMask.raw`, `T_Profile_08.raw`, `VT_PerlinWorley_Balanced.raw` |
| Generated Clouds | `assets/clouds.pack.ts`, `assets/reference-textures.ts`, `assets/texture-noise.ts` | Slot bindings, reference noise functions and channel ranges. Use this source as a recipe when implementing GPU kernels. |

Read the Pack descriptors and texel data. Decode packed byte order and half-floats before making channel previews or computing percentiles. Use the same display range when comparing signal strengths. Inspect the UE layout composite, individual mask lanes, weak and strong rows of its profile, and a representative volume slice. Compare them with the Generated Clouds source. Use the observations to choose field bandwidth, signal range, and which lanes carry distinct weather types.

> [!NOTE]
> Texture roles are stable across VC modes. Formats are versioned by the producer. A converted UE body volume can be `RGBA16F` while an authored mode uses `BGRA8`. Verify dimension, format, channel order, color space, mip count, and sampler in the actual Pack and kernel.

## Read the density transfer function

These are reference values for the documented VC sampled program. Confirm the bound program before using them.

The VC reference kernel maps horizontal world coordinates to $(-Z, X)$ and divides by `layoutScaleMeters`. It samples the pattern there, the mask half a tile away on each axis, and the volume at separately scaled and warped coordinates. The shared scale changes the world size of both weather features and volume noise. Match recipe frequencies to the current scale. Keep that runtime scale fixed when swapping sets. The reference profile uses $U=h=(a-b)/t$ and $V=P_c$, where $a$ is altitude, $b$ is the layer base, $t$ is thickness, and $P_c$ is the pattern value in the matching lane. Derive thickness as top minus base.

For the reference program at full layout and profile weights, read the density before extinction and distance fade as

$$
\rho = \max\left(0,\ m + \max(P_R,P_G,P_B)\left[\max_c H_c(h,P_c)-0.5+d\right]\right).
$$

Here $m$ is the weighted additive mask term and $d$ is the body term. In the checked kernel $d$ starts at $0.8[(G-0.5)w_\mathrm{body}+b_\mathrm{coverage}]$ (so at default $b_\mathrm{coverage} = -0.2$, $d = 0.8(G - 0.7)$). `body.r` (sampled at high frequency, e.g. `(60, 60, 75)`) warps the `body.g` lookup (`(4.167, 4.444, 9.091)`) by `distortion = (body.r - 0.8) * 0.08 * erosionWeight`, scaled laterally by `heightScale = 0.05 + h * 0.95`. **When `useDetail = false`, this height-scaled `body.r` warp is the primary high-frequency wispy edge-erosion engine**: placing thin sheets too low ($h \approx 0.15$) suppresses lateral warp to ~`0.19×`, whereas placing mid-high/high sheets at $h = 0.25..0.58$ unlocks `0.30..0.60×` lateral shredding without increasing vertical stepping. The static `useDetail` variant samples `body.b` (`(30, 40, 25)`) and mixes its contribution according to `erosionWeight`. `body.a` can carry micro-cellular data. Read the live variant for weights, gates, and alternate kernel behavior. A profile peak close to `1` leaves a vertical term around `0.5` and overpowers $d$; verify both terms on representative points before committing the profile range.

## Bind a VC texture set

- Keep the current sampled base program, selected preset and density controls.
  In the cooked instance, set only `layoutPattern`, `layoutMask`,
  `heightProfile`, and `bodyNoise` in `overrides`. Use the HUD Cloud Assets
  selector for texture sets and keep render type separate.
- Verify the effective `layoutScaleMeters` from the finished frame; for the
  thin-sheet case it was 256 km, even though older recipe metadata said 80 km.
  Record authored tile distance as recipe metadata.
- In this kernel, clear each active pattern lane and the corresponding
  half-tile-offset mask region for a sky opening. Inspect the active
  height-profile gate for additive mask density. Check the opening at
  `maskWeight = 1` and render both `useDetail` variants.
- Use `fixed-step comparisons` for VC texture banding
  and `Cook and rendering checks` for adoption evidence.
