---
title: Rookery
description: A Quadlet-native control plane for Podman containers and systemd services across Linux hosts.
category: Systems & Infrastructure
status: Alpha
stack: [Go, Podman, systemd, React]
repository: https://github.com/rookerylabs/rookery
reference: {label: Releases, url: 'https://github.com/rookerylabs/rookery/releases'}
order: 1
icon: /images/icons/rookery.svg
featured: true
diagram: ["Browser console", "Go service", "Local host / SSH / agent", "Quadlet files + systemd"]
---

## Overview

Rookery puts systemd-managed Podman workloads in a web console. Thiago maintains the repository. The Go binary embeds the React interface and works with the Quadlet files already on the host.

## Problem and motivation

A container view alone misses the configuration that a Quadlet operator actually needs to edit and review. Rookery makes the declarative files visible and keeps changes compatible with ordinary command-line administration.

## Technical constraints

A host can have both system-wide and per-user units. Actions have to reach the right systemd session and match the Podman version installed on the target. An SSH target also needs the right permissions for the scope being administered.

## Architecture

The browser connects to the Go service over HTTP, with event and WebSocket channels for live updates. Quadlet files remain authoritative. SQLite stores administrative metadata. The host supplies unit state through systemd, logs through journald, and resource information through Podman and Linux system interfaces.

## Implementation decisions

The editor previews a diff, asks the target's Quadlet generator to validate, writes atomically, and reloads systemd. The interface handles unit lifecycle operations and can optionally store edit history in Git. Its GPU panel surfaces device inventory and generates device assignments for review. The dashboard streams logs, exposes host metrics, and checks for updated image digests.

## Engineering challenges

A single host can expose several user scopes. Rookery can group remote scopes under one node while dispatching actions to the correct user or system manager. Import is also lossy: the converter warns when a command or Compose field needs operator judgment.

## Trade-offs and alternatives

SSH keeps the target installation lean. An optional agent offers a persistent connection and host-wide scope discovery, at the cost of an extra process to update. Locally installed generator validation accepts version-specific behavior without maintaining a second implementation of Quadlet syntax.

## Testing and validation

The public Makefile wires Go tests and frontend checks into `make check`. The repository includes Quadlet parser and validator tests, and an end-to-end target that exercises the built binary, mobile shell, and WebSocket handshake.

## Current status

The public releases are labeled alpha. Some operations are scope-specific, including local SELinux hints and importing an already-running container. See the upstream alpha limits before choosing an installation mode.

## Lessons learned

Keeping workload definitions on disk gives operators a recovery path through familiar tools. Validation is most useful when it runs against the same environment that will execute the change.

## Source and further reading

[Design requirements](https://github.com/rookerylabs/rookery/blob/bbd68ea4f6a1cd96a2fd8acf6b47296d279247c0/docs/PRD.md) · [Architecture and alpha limits](https://github.com/rookerylabs/rookery/blob/bbd68ea4f6a1cd96a2fd8acf6b47296d279247c0/README.md) · [Apache 2.0 license](https://github.com/rookerylabs/rookery/blob/bbd68ea4f6a1cd96a2fd8acf6b47296d279247c0/LICENSE)
