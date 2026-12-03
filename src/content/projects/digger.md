---
title: Digger
description: A GNOME DNS workbench for comparing resolvers, examining DNSSEC and tracing inconsistent answers.
category: Networking
status: On Flathub
stack: [Vala, GTK4, Libadwaita, BIND]
repository: https://github.com/tobagin/digger
reference: {label: Flathub, url: 'https://flathub.org/apps/io.github.tobagin.digger'}
order: 3
icon: /images/icons/digger.svg
featured: true
diagram: ["GTK query form", "Vala query service", "BIND dig subprocess", "Resolver answers and flags"]
screenshot:
  path: /images/digger.webp
  alt: Digger showing a DNS lookup and its structured result table
  width: 1050
  height: 780
  source: https://github.com/tobagin/digger/blob/63500f0fd7e7976e2a261ca57aef241e0ecb89f5/data/screenshots/lookup.png
---

## Overview

Digger is a Vala and GTK4 application for querying DNS and comparing resolver behavior. Thiago maintains the public project.

## Problem and motivation

Split DNS, cached answers and resolver-specific settings can make a lookup behave differently across networks. Digger puts the answers, resolver address and response flags side by side so the user can see what changed.

## Technical constraints

A resolver can be specified by hostname, IPv4 or IPv6 address, with a non-default port. Queries can time out independently. A GUI must keep input responsive while lookups are running and represent incomplete results.

## Architecture

Libadwaita views and dialogs call Vala services for lookups, propagation checks and related diagnostics. The core query service runs BIND's `dig` asynchronously and parses the response into record and result models consumed by the interface.

## Implementation decisions

Resolver comparisons fan out in parallel with cancellation. Reports show the responding server alongside flags such as AD, AA and TC. DNSSEC tools surface validation and chain information, while a dedicated IPv6 view checks reachability and AAAA resolution.

## Engineering challenges

Human-readable resolver output still has to be parsed carefully. The 2.10.0 release notes describe fixes for quoted TXT whitespace and preserving system-default resolver semantics when copying a command. Propagation here means a comparison of selected resolver views at query time.

## Trade-offs and alternatives

Wrapping an established utility avoids implementing the DNS client again and gives users a reproducible CLI command. It adds subprocess and parser failure modes, and packaging must make the utility available consistently.

For example, this equivalent command requests DNSSEC data and an AAAA answer. The output's flags and responding server are useful when comparing the same query across resolver configurations.

```bash
dig +dnssec example.org AAAA
```

## Testing and validation

Meson registers tests for DNS query behavior, comparisons, IPv6, record validation and query templates. These cover the parsing and input rules that can regress independently of the desktop interface.

## Current status

The public 2.10.0 release documents custom resolver comparisons and DNS engine fixes. Digger is listed on [Flathub](https://flathub.org/apps/io.github.tobagin.digger) and in [Fedora Packages](https://packages.fedoraproject.org/pkgs/digger/digger/). The upstream README also documents Debian and Ubuntu installation paths.

## Lessons learned

A DNS diagnostic needs to preserve context as well as records. A timestamped answer from one resolver becomes much more useful when the resolver, flags and equivalent query are available together.

## Source and further reading

[Query service](https://github.com/tobagin/digger/blob/63500f0fd7e7976e2a261ca57aef241e0ecb89f5/src/services/DnsQuery.vala) · [Features and installation](https://github.com/tobagin/digger/blob/63500f0fd7e7976e2a261ca57aef241e0ecb89f5/README.md) · [GPL license](https://github.com/tobagin/digger/blob/63500f0fd7e7976e2a261ca57aef241e0ecb89f5/LICENSE)
