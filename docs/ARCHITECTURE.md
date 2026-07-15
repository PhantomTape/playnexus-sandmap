# Architecture — Playnexus Sandmap

## Purpose

Play Nexus Enhanced Sandmap with Cyan Galaxy UI.

## Detected components

- `package.json` — Node.js metadata, scripts, and dependencies
- `src/` — Primary source code

## Primary workflow signals

1. Command-line interface
1. Background or asynchronous processing
1. Component-based browser interface
1. Desktop application experience
1. Cross-platform desktop packaging
1. Documented runnable entry point

## Runtime and dependencies

- **Project type:** Electron Desktop Application
- **Runtime:** Node.js 18 or newer recommended
- **Package manager:** npm
- **Frameworks:** React, Electron, TypeScript

## Configuration boundary

Environment-specific credentials and settings must remain outside source control. The detected environment variable names are documented in the main README and, when applicable, in `.env.example`.

## Maintenance note

This file was generated from static project signals. Update it when major components, data flows, deployment targets, or runtime assumptions change.
