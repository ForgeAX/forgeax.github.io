# ForgeAX Engine: Zaohua production AI bootstrap contract

<!-- game-builder-engine-version: 0.6.0 -->
<!-- forgeax-publish-owner: engine-doc-zaohua-prod -->
<!-- game-builder-engine-bootstrap: embedded -->

This stable Zaohua production URL selects the exact ForgeAX Engine release recorded in
this document. Use the public npm registry and keep the selected version in the new
project's dependencies and lockfile. For pre-release validation on Zaohua, use the
[Zaohua validation guide](https://forgeax.github.io/download/engine-ai-zaohua-test.md).

This release ships the CLI, project templates, and authoring skills in
`@forgeax/engine`. Create the game with that package's CLI. Existing games use
their installed dependencies and their own `AGENTS.md`.

## Create a new game

Use Node.js `>=22.13.0` and a fresh parent directory. The 0.6.0 template
requires pnpm `12.15.0`. The commands use that exact version through Corepack
when the default pnpm is different.
The following creates the empty starter. For a 3D starter, use the template ID
reported by the selected release's CLI, such as `--template game-3d` when available.

```sh
set -eu

RELEASE_VERSION="0.6.0"
PNPM_VERSION="12.15.0"
REGISTRY="https://registry.npmjs.org/"
GAME_ROOT="$PWD/forgeax-game"

node -e '
  const [major, minor] = process.versions.node.split(".").map(Number);
  if (major < 22 || (major === 22 && minor < 13)) {
    throw new Error("Node.js >=22.13.0 is required");
  }
'
if command -v pnpm >/dev/null 2>&1 && [ "$(pnpm --version)" = "$PNPM_VERSION" ]; then
  run_pnpm() { pnpm "$@"; }
elif command -v corepack >/dev/null 2>&1; then
  run_pnpm() { corepack "pnpm@$PNPM_VERSION" "$@"; }
else
  echo "ForgeAX 0.6.0 requires pnpm $PNPM_VERSION or Corepack." >&2
  exit 1
fi
test "$(run_pnpm --version)" = "$PNPM_VERSION"

ENGINE_VERSION="$(npm view "@forgeax/engine@$RELEASE_VERSION" version --registry="$REGISTRY")"
test "$ENGINE_VERSION" = "$RELEASE_VERSION"
test ! -e "$GAME_ROOT"
test ! -L "$GAME_ROOT"
run_pnpm --registry="$REGISTRY" dlx "@forgeax/engine@$ENGINE_VERSION" project new "$GAME_ROOT" --template empty --json

cd "$GAME_ROOT"
cat AGENTS.md
node -e '
  const fs = require("node:fs");
  const version = process.argv[1];
  const declared = JSON.parse(fs.readFileSync("package.json", "utf8")).dependencies?.["@forgeax/engine"];
  const installed = JSON.parse(fs.readFileSync("node_modules/@forgeax/engine/package.json", "utf8"));
  if (declared !== version || installed.name !== "@forgeax/engine" || installed.version !== version) {
    throw new Error("The declared and installed Engine versions must match the selected release");
  }
' "$RELEASE_VERSION"
run_pnpm exec forgeax project skill verify --json
run_pnpm exec forgeax project check --json
```

Follow the onboarding files returned by `project new`, beginning with the
generated `AGENTS.md` and the installed authoring skill. Use
`pnpm exec forgeax help --tree --json` to inspect the installed CLI's available
commands. Stop and report any failed bootstrap step. Include the production URL,
exact selected and installed versions, Node and pnpm versions, game path, and
results of the two checks.

## Existing ForgeAX game

Preserve the pinned Engine identity in the existing project. Follow its own
`AGENTS.md` and installed skills for the Run, test, build, and release workflow.
