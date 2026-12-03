---
title: Foyer
description: Native libretro emulation frontend for Nintendo Switch (CFW), pairing a borealis game browser with per-core Plutonium player NROs.
category: Experimental Research
status: Alpha
stack: [C++, SDL2, libretro, CMake]
repository: https://github.com/Foyer-Frontend/foyer
reference: {label: Releases, url: 'https://github.com/Foyer-Frontend/foyer/releases'}
order: 8
icon: /images/icons/foyer.webp
---

## Overview

Foyer is a native homebrew emulation frontend for custom-firmware Nintendo Switch consoles. It splits the experience into a lightweight browser NRO for picking systems and titles and per-system player NROs that launch ROMs directly through libretro cores.

## Architecture and implementation

The browser builds on [XITRIX/borealis](https://github.com/XITRIX/borealis), while the 0.7.x per-core players run on SDL2 and [XorTroll/Plutonium](https://github.com/XorTroll/Plutonium) with an in-game pause overlay, shader previews, and libretro audio output. Companion repositories manage core build recipes (`foyer-cores`), shaders, bezels, and cheat packs separately so the main binary stays lean.

## Scope and status

The 0.7.x line is alpha software under active development. Core compatibility varies across libretro cores on physical hardware, and issue reports rely on on-device logs and Atmosphère crash reports.

## Source and further reading

[Foyer organization](https://github.com/Foyer-Frontend) · [Core build recipes](https://github.com/Foyer-Frontend/foyer-cores) · [GPL-3.0 license](https://github.com/Foyer-Frontend/foyer/blob/main/LICENSE)
