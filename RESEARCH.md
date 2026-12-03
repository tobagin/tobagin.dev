# Public content inventory

Research snapshot dated 2026-12-03. Public Git checkouts were sampled with shallow history. Commit activity and authors are representative of that window. Repository tests and manifests are evidence of implementation and intended validation. The upstream suites were not executed as part of this portfolio.

| Project | Evidence reviewed | Editorial decision |
| --- | --- | --- |
| [Rookery](https://github.com/rookerylabs/rookery/tree/bbd68ea4f6a1cd96a2fd8acf6b47296d279247c0) | README, PRD, Go modules, internal packages for Quadlet, systemd, GPU, SSH, agent, journald and registry, Makefile, full tree and releases. Recent history credited tobagin. Apache-2.0. v0.2.0-alpha in API. | Feature the design around native host tools. Keep alpha status and scope limits. |
| [Karere](https://github.com/tobagin/karere/tree/648df08c347ccd511eda59516f83007382296781) | README, Cargo, GTK/CEF modules, testing guide, changelog, packaging, releases and Flathub AppStream. Recent history includes tobagin and contributors. GPL v3 or later. Release feed includes CEF bundles. | Feature embedding, permissions and drawing paths. Persist contributor credit for heap trimming and pump diagnosis. |
| [Digger](https://github.com/tobagin/digger/tree/63500f0fd7e7976e2a261ca57aef241e0ecb89f5) | README, Vala query and related services, Meson tests, GPL license, v2.10.0 release, Flathub listing and Fedora package index. Recent commits credited tobagin. | Feature DNS output parsing, cancellation, resolver comparison and DNSSEC. Debian and Ubuntu installation described as upstream documentation. |
| [OpenPak](https://github.com/openpak) | [Profile and architecture](https://github.com/openpak/.github/tree/4e36494/profile), [NEX](https://github.com/openpak/nex/tree/d5a383218c55a144a3a6694c14f9dc8eaa1b9695), [Wii U patcher](https://github.com/openpak/wiiu-patcher/tree/6397f54), [Xbox integration tests](https://github.com/openpak/xb-e2e/tree/708431b), [docs](https://github.com/openpak/docs/tree/f5a41f2). Recent commits credited tobagin. NEX and Xbox test projects are AGPL-3.0, Wii U patcher GPL-3.0, docs CC BY-SA 4.0. The org points to a per-title matrix. | Feature the layered research scope and upstream Pretendo attribution. Switch hardware and Harbor define the documented public alpha. Keep other tracks experimental. |
| [Sonar](https://github.com/tobagin/sonar) | Webhook inspector, Vala and GTK4, public tests and packaging files. Flathub AppStream responded successfully. No GitHub releases in the API sample. | Directory entry for HTTP developer tooling. |
| [Keymaker](https://github.com/tobagin/keymaker) | Native SSH key-management app. v1.6.0 in GitHub releases and Flathub under the older Keysmith package ID. GPL v3 license text. | Directory entry for Linux and SSH relevance. |
| [AppTemplate](https://github.com/tobagin/apptemplate) | Native application skeleton with Vala, Meson, Blueprint and Flatpak. GPL v3 license text. No GitHub releases in sample. | Directory entry for packaging and recurring developer workflow. |
| [Scramble](https://github.com/tobagin/scramble) | Image metadata removal, desktop packaging, GPL-3.0, released v1.4.6, Flathub `io.github.tobagin.scramble`. | Directory entry with Flathub link (added at owner request). |
| [Tempo](https://github.com/tobagin/tempo) | Desktop metronome, Vala/GTK4, GPL-3.0, released v1.5.4, Flathub `io.github.tobagin.tempo`. | Directory entry with Flathub link (added at owner request). |
| [Ntfyr](https://github.com/tobagin/Ntfyr) | GNOME client for ntfy in Rust/GTK4, GPL-3.0, released v0.9.0, Flathub `io.github.tobagin.Ntfyr`. | Directory entry with Flathub link (added at owner request). |
| [Draughts](https://github.com/tobagin/Draughts) | GNOME checkers game with 16 variants, AI, and multiplayer, Vala/GTK4, GPL-3.0, Flathub `io.github.tobagin.Draughts`. | Directory entry with Flathub link (discovered via verified Flathub publisher catalog). |
| [Foyer](https://github.com/Foyer-Frontend/foyer) | Native libretro emulation frontend for Nintendo Switch (CFW), C++/borealis/Plutonium/SDL2, GPL-3.0, alpha v0.7.x (`v0.7.33` release). | Directory entry; preserve borealis and Plutonium upstream credits and alpha scope. |
| [Harbor](https://github.com/openpak/harbor) | OpenPak Switch emulator built on Eden (yuzu lineage), C++/CMake/Android, GPL-3.0, `v0.3.10` release. | Directory entry; preserve Eden/yuzu upstream attribution. |
| [Quay](https://github.com/openpak/quay) | OpenPak Wii U emulator built on Cemu, C++, MPL-2.0, `v0.4.9` release. | Directory entry; preserve Cemu upstream attribution. |
| [Wharf](https://github.com/openpak/wharf) | OpenPak experimental Xbox 360 emulator built on Xenia Edge, C++/Clang, BSD-3-Clause. | Directory entry; preserve Xenia Edge attribution and experimental status. |
| [Pier](https://github.com/openpak/pier) | OpenPak experimental PS3 emulator forked from RPCS3, C++, GPL-2.0-only. | Directory entry; preserve RPCS3 upstream attribution. |
| [Sidestep](https://github.com/tobagin/Sidestep) | GTK4/Libadwaita wizard in Rust for unlocking Android bootloaders and flashing mobile Linux distros, `v0.4.0` release, paired with `Sidestep-devices`. | Directory entry under Systems & Infrastructure. |
| [Seoltóir](https://github.com/tobagin/seoltoir) | Privacy-focused GNOME web browser in Python/GTK4/Libadwaita/WebKit6, GPL-3.0. | Directory entry under Linux Desktop. |
| [Truco](https://github.com/tobagin/Truco) | South American Truco card game for GNOME in Vala/GTK4 with MCTS AI and multiplayer, GPL-3.0. | Directory entry under Linux Desktop. |
| [Carat](https://github.com/tobagin/Carat) | Match-3 puzzle game for GNOME in Rust/GTK4/SQLite with decoupled `carat-core` engine. | Directory entry under Linux Desktop. |
| [Kuro](https://github.com/tobagin/Kuro) | GTK4/Libadwaita Hitori logic puzzle game in C/Blueprint forked from GNOME Hitori, GPL-3.0. | Directory entry; preserve GNOME Hitori upstream credit. |
| [Secrecy](https://github.com/tobagin/secrecy) | GTK frontend for pass. Public Python and Vala migration documentation. v0.8.0 in API sample. | Omit while release and conversion status receive further review. |
| [Issuer](https://github.com/tobagin/issuer) | Native GitHub issues client with Vala/GTK and package manifests. No GitHub releases in sample. | Omit in favor of the verified distribution and scope of Sonar and Keymaker. |

## Asset attribution

The Karere and Digger WebP images are resized or recompressed from the repository screenshots linked next to them. Upstream authors retain credit under the respective repository licenses. The portfolio's diagrams are simplified interpretations of the public architectures. The hero topology is an original graphic of focus areas. The social card is generated artwork. The Digger shell example is illustrative.

## Owner confirmation

- Confirm professional email, CV, education, certifications, work history and additional tool or language proficiency before publication.
- Confirm any personal hardware experience or specific engineering ownership to add beyond public evidence. Preserve contributor attribution and confirm project-specific AI assistance details before describing them. The case studies discuss maintenance, contributions and designs without claims of sole implementation.
- No claims about installs, active users, adoption, production deployments, performance benchmarks, or full console compatibility were added.
