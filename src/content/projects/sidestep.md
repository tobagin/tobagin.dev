---
title: Sidestep
description: GTK4 and Libadwaita wizard in Rust for unlocking Android bootloaders and installing mobile Linux distributions via ADB and Fastboot.
category: Systems & Infrastructure
status: Alpha
stack: [Rust, GTK4, Libadwaita, ADB/Fastboot]
repository: https://github.com/tobagin/Sidestep
reference: {label: Releases, url: 'https://github.com/tobagin/Sidestep/releases'}
order: 17
icon: /images/icons/sidestep.svg
---

## Overview

Sidestep guides users step by step through identifying an Android phone over USB, unlocking its bootloader, and downloading, verifying, and flashing mobile Linux distributions such as Ubuntu Touch, postmarketOS, LineageOS, /e/OS, Droidian, and Mobian.

## Implementation

Written in Rust with GTK4 and Libadwaita, Sidestep pairs a guided installation pipeline (including checksum verification, firmware checks, and expandable terminal logs) with an offline device catalog maintained in [Sidestep-devices](https://github.com/tobagin/Sidestep-devices).

## Source and further reading

[Sidestep releases](https://github.com/tobagin/Sidestep/releases) · [Device definitions](https://github.com/tobagin/Sidestep-devices) · [Repository documentation](https://github.com/tobagin/Sidestep#readme)
