<p align="center">
  <img src="assets/configuration-doc-banner.svg" width="100%" alt="Configuration and Project Documentation — setup, guides and references">
</p>

<p align="center">
  <strong>Repository:</strong> <a href="https://github.com/santhoshraghuraman/santhoshraghuraman">santhoshraghuraman/santhoshraghuraman</a>
  &nbsp;·&nbsp; <strong>Purpose:</strong> GitHub profile, assets and profile automation
</p>

---

## Contents

- [Project Overview](#project-overview)
- [Setup & Configuration](#setup--configuration)
- [Technology Stack](#technology-stack)
- [Environment Configuration](#environment-configuration)
- [Installation & Development](#installation--development)
- [Profile Assets](#profile-assets)
- [Maintenance Guidelines](#maintenance-guidelines)

---

## Project Overview

This repository contains the profile `README.md`, the visual assets used by the profile, and the GitHub Actions workflow for the 3D contribution graphic. It is a **profile and documentation repository**, not a standalone application.

### AgentSentinel

A Python-based AI agent runtime security project focused on checking agent tool calls before execution.

- **Verified stack:** Python · FastAPI · scikit-learn
- **Source:** [AgentSentinel repository](https://github.com/santhoshraghuraman/AgentSentinel)

### SciPilot

An AI research assistant with a multi-stage retrieval workflow for answering questions about scientific PDFs with source citations.

- **Verified stack:** Python · Streamlit · FAISS
- **Source:** [SciPilot repository](https://github.com/santhoshraghuraman/SciPilot)

### Adaptive Layout Engine

A deterministic TypeScript layout engine for generating layouts across multiple display surfaces.

- **Verified stack:** TypeScript · React · Vite
- **Source:** [Adaptive Layout Engine repository](https://github.com/santhoshraghuraman/flamai-adaptive-layout-engine)

> Application prerequisites, environment variables, and run commands belong to each project's own documentation. This guide does not guess or duplicate project-specific instructions.

---

## Setup & Configuration

The profile is rendered from `README.md`. Supporting images and vector artwork are stored in `assets/`. The contribution visualisation is configured through [`.github/workflows/profile-3d.yml`](.github/workflows/profile-3d.yml).

**Repository areas**

| Path | Responsibility |
|---|---|
| `README.md` | Profile content, section layout and links |
| `CONFIGURATION.md` | This documentation |
| `assets/` | Hero artwork, project thumbnails, icons and SVG graphics |
| `.github/workflows/profile-3d.yml` | 3D contribution graphic workflow |

---

## Technology Stack

Technologies represented by the profile and flagship projects:

<p>
  <img src="https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?logo=scikitlearn&logoColor=white" alt="scikit-learn">
  <img src="https://img.shields.io/badge/Streamlit-FF4B4B?logo=streamlit&logoColor=white" alt="Streamlit">
  <img src="https://img.shields.io/badge/FAISS-1877F2?logoColor=white" alt="FAISS">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions">
</p>

- **Languages:** Python, TypeScript, JavaScript
- **Backend / API:** FastAPI
- **Frontend:** React
- **Application UI:** Streamlit
- **Retrieval:** FAISS
- **Build tooling:** Vite
- **Profile automation:** GitHub Actions
- **Presentation formats:** Markdown, SVG, PNG and GIF

---

## Environment Configuration

The profile repository does not require application-level environment variables, database credentials, or a local runtime to display its README.

The 3D contribution workflow uses GitHub's repository-provided `GITHUB_TOKEN` context. Its workflow definition is stored at [`.github/workflows/profile-3d.yml`](.github/workflows/profile-3d.yml).

**Security practices**

- Never commit API keys, passwords, personal access tokens, or production credentials.
- Do not place secrets in README content, SVG files, or documentation.
- For each application project, follow its own current environment example and secret-management instructions.
- Do not assume that one project's environment variables apply to another project.

---

## Installation & Development

There is no package installation or application build step for this profile repository.

**To update the profile:**

1. Edit `README.md` for profile text, section order, and verified links.
2. Update the relevant existing file under `assets/` when profile artwork needs to change.
3. Keep asset references relative to the repository root, for example `assets/hero.gif`.
4. Confirm that every referenced local asset exists.
5. Check that external links point to the intended project or profile.
6. Preview the rendered [GitHub profile README](https://github.com/santhoshraghuraman/santhoshraghuraman) before merging.

Do not add application dependencies or runtime configuration to this repository unless its purpose changes.

---

## Profile Assets

The README references artwork from the `assets/` directory.

| Asset group | Purpose |
|---|---|
| `hero*.gif`, `hero*.png` | Animated hero and static fallbacks |
| `title-*.svg` | Section heading artwork |
| `card-*.png` | Flagship project thumbnails |
| `contact-*.svg` | Contact buttons and contact-panel artwork |
| `project-documentation-pill*.svg` | Documentation link artwork |
| `configuration-doc-banner.svg` | Documentation title banner |
| `stack-compact*.svg` | Technology-stack graphic |
| `btn-*.svg` | Profile navigation artwork |

Keep referenced filenames stable unless all corresponding README references are updated in the same change. Use SVG for scalable interface artwork and appropriately optimised raster or GIF assets for detailed imagery and animation. Preserve meaningful alternative text for informative images.

---

## Maintenance Guidelines

- Keep project names, links, technologies, and claims aligned with their source repositories.
- Verify local asset paths and external destinations after README changes.
- Preserve responsive image variants when updating hero, contact, or navigation artwork.
- Prefer concise headings, short paragraphs, and readable lists over wide tables where possible.
- Add installation commands only after checking them against the relevant project's current documentation.
- Keep benchmark claims and their measurement context in the relevant project repository.
- Update this guide when the profile structure, assets, or GitHub Actions workflow changes.

---

<p align="center"><a href="README.md">← Back to the GitHub profile README</a></p>
