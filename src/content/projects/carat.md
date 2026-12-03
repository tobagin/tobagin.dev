---
title: Carat
description: Match-3 puzzle game for GNOME in Rust with GTK4, Libadwaita, and a decoupled deterministic core engine.
category: Linux Desktop
status: In development
stack: [Rust, GTK4, Libadwaita, SQLite]
repository: https://github.com/tobagin/Carat
reference: {label: Documentation, url: 'https://github.com/tobagin/Carat#readme'}
order: 20
icon: /images/icons/carat.svg
---

## Overview

Carat is a Bejeweled-style match-3 game for GNOME offering classic endless, timed, and moves-limited modes. Fourteen gems use distinct shapes as well as colours for colour-blind accessibility, with full pointer and keyboard controls and reduced-motion support.

## Architecture

The workspace separates `carat-core`—a headless, deterministic engine with a seedable RNG and full unit tests—from the `carat` GTK4/Libadwaita frontend, custom board widget, and SQLite leaderboard store.

## Source and further reading

[Repository documentation](https://github.com/tobagin/Carat#readme)
