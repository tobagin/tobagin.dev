---
title: Wharf
description: OpenPak's experimental Xbox 360 emulator based on Xenia Edge, booting the console dashboard with user-mode NAT networking.
category: Experimental Research
status: Experimental
stack: [C++, Clang, Xbox 360]
repository: https://github.com/openpak/wharf
reference: {label: Documentation, url: 'https://openpak.org/'}
order: 11
icon: /images/icons/wharf.svg
---

## Overview

Wharf is OpenPak's experimental Xbox 360 emulator. It boots the user-supplied 17559 Xbox 360 dashboard with `xam.xex` loaded, composites XAM system UI over titles, and routes guest traffic through a virtual network interface with user-mode NAT toward OpenPak's replacement Xbox 360 services.

## Upstream attribution and scope

Wharf is built on [Xenia Edge](https://github.com/has207/xenia-edge) (a fork of Xenia Canary) under BSD 3-Clause and is not an official Xenia release. Online verification and onboarding remain experimental and in progress.

## Source and further reading

[OpenPak case study](/projects/openpak/) · [Wharf documentation](https://github.com/openpak/wharf#readme) · [OpenPak website](https://openpak.org/)
