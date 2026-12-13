# Updating

Upstream is [Allod](https://github.com/frnandu/allod)'s release pipeline: images
`docker.io/allodme/allod`, `allod-ldk-server`, `allod-bitcoind` and `allod-gossip`, one
multi-arch (amd64 + arm64) tag for all four.

1. Set `imageTag` in `startos/images.ts` to the release tag (without the `v`).
2. Bump `version` in `startos/versions/current.ts` (`<upstream>:<revision>`) and its release
   notes. If the package's own data layout changed, add the old version to
   `startos/versions/index.ts` with a migration.
3. Compare the service definitions in `startos/main.ts` with upstream's
   `deploy/compose.yaml` at that tag (new environment, ports, volumes).
4. `make`, install on a StartOS box (`make install`), verify: install with and without the
   Bitcoin Core service, and a backup and restore.
5. Commit `Allod <version> StartOS package`, push, tag `v<version>` and create the GitHub
   release by hand with both `.s9pk` files and `SHA256SUMS` (`sha256sum *.s9pk`): CI has no
   signing key or registry set, so its release workflows fail. allod.me links to the latest
   release. Allod's `docs/releasing.md` (step 4) has the commands.
