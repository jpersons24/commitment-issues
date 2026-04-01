# Copilot instructions for this repository

## Current repository state

- This repository is currently uninitialized: the workspace contains only `.git/` and no committed project files.
- There is no existing `README`, build manifest, source tree, test suite, or prior agent guidance to inherit from.
- The `main` branch has no commits yet, so do not assume any historical conventions or architecture.

## How to work here

- Treat this as a blank project scaffold until real source files are added.
- Before making implementation decisions, inspect the repo root for newly added manifests such as `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `pom.xml`, or `Dockerfile`.
- Derive stack-specific commands from committed files instead of guessing. If no manifests exist, explicitly say that build/test/run workflows are not discoverable yet.
- Keep initial changes small and foundational: project scaffolding, configuration, and documentation should match the technology actually introduced.

## Constraints for AI agents

- Do not invent service boundaries, data flows, or module names that are not present in the repository.
- Do not document commands like `npm test` or `pytest` unless the corresponding tooling appears in the repo.
- If you create the first project structure, also update this file to capture the chosen stack, entrypoints, and developer workflow.
- Prefer referencing concrete files once they exist; right now there are no examples to imitate.

## What to look for when the codebase appears

- Entry points and runtime configuration at the repo root.
- Source layout such as `src/`, `app/`, `cmd/`, or language-specific package directories.
- Test locations and their invocation commands.
- CI/CD or automation files under `.github/`, `Makefile`, or other task runners.
- External integrations declared through environment files, SDK dependencies, or container/orchestration config.

## Update trigger

- Revisit this file immediately after the first real project files are added.
- Replace these bootstrap notes with concrete guidance about architecture, workflows, conventions, and integration points discovered from the codebase.
