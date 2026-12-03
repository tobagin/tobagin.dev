---
title: Sonar
description: A native desktop webhook inspector for viewing HTTP requests while developing integrations.
category: Developer Tools
status: On Flathub
stack: [Vala, GTK4, Libadwaita]
repository: https://github.com/tobagin/sonar
reference: {label: Flathub, url: 'https://flathub.org/apps/io.github.tobagin.sonar'}
order: 5
icon: /images/icons/sonar.svg
---

## Overview

Sonar provides a desktop workspace for capturing and inspecting webhook requests. The Vala application uses GTK4 and Libadwaita, with Meson build and Flatpak packaging files in the repository.

## Implementation

The UI pairs a request list with a detailed inspection view. Its local listener lets developers reproduce a request and inspect headers and payloads while working on an integration.

## Source and further reading

[Repository documentation](https://github.com/tobagin/sonar/blob/6b24be350009c2f3a80016d0a05b04139b441a0c/README.md)
