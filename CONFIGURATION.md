<p align="center">
  <img src="assets/configuration-doc-banner.svg" width="100%" alt="Configuration and Project Documentation — complete setup, configuration and usage guide">
</p>

<p align="center">
  <a href="https://github.com/santhoshraghuraman/santhoshraghuraman">⌂ Repository</a>
  &nbsp;·&nbsp; <strong>Profile assets · Project references · GitHub Actions</strong>
</p>

---

<p align="center">
  <a href="#project-overview">Project Overview</a> &nbsp;•&nbsp;
  <a href="#setup--configuration">Setup</a> &nbsp;•&nbsp;
  <a href="#technology-stack">Technology Stack</a> &nbsp;•&nbsp;
  <a href="#environment-configuration">Environment</a> &nbsp;•&nbsp;
  <a href="#installation--development">Development</a> &nbsp;•&nbsp;
  <a href="#profile-assets">Profile Assets</a> &nbsp;•&nbsp;
  <a href="#maintenance-guidelines">Maintenance</a>
</p>

---

## 🚀 Project Overview

This repository powers the GitHub profile: its `README.md`, visual assets and the workflow that generates the 3D contribution graphic. It is a **profile and documentation repository**, not a standalone application.

The three featured engineering projects are documented below. Each project name links to its source repository.

### 🛡️ AgentSentinel

**AI agent tool-call governance and runtime security.**

Checks an AI agent's tool call before execution and provides an allow, alert or block decision.

<p>
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white" alt="scikit-learn">
</p>

[**View AgentSentinel repository →**](https://github.com/santhoshraghuraman/AgentSentinel)

---

### 📚 SciPilot

**AI research assistant with retrieval-augmented generation (RAG).**

A multi-stage retrieval workflow for answering questions about scientific PDFs with source citations.

<p>
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white" alt="Streamlit">
  <img src="https://img.shields.io/badge/FAISS-1877F2?style=flat-square&logoColor=white" alt="FAISS">
</p>

[**View SciPilot repository →**](https://github.com/santhoshraghuraman/SciPilot)

---

### 🧩 Adaptive Layout Engine

**Deterministic multi-surface layout generation.**

A TypeScript layout engine designed to generate and validate layouts across different display surfaces.

<p>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
</p>

[**View Adaptive Layout Engine repository →**](https://github.com/santhoshraghuraman/flamai-adaptive-layout-engine)

---

## ⚙️ Setup & Configuration

This repository is maintained through GitHub's web interface or standard Git workflows. The profile is rendered from `README.md`; the supporting visual files live in `assets/`.

| Repository path | Responsibility |
|---|---|
| `README.md` | Profile content, project cards and links |
| `CONFIGURATION.md` | This technical reference |
| `assets/` | Hero artwork, project thumbnails, icons and SVG graphics |
| `.github/workflows/profile-3d.yml` | 3D contribution graphic workflow |

**Working with the repository**

- Keep image paths relative to the repository root, such as `assets/hero.gif`.
- Preserve the existing hero, contact buttons and flagship project thumbnails when editing unrelated documentation.
- Update documentation and referenced assets together when filenames or destinations change.
- Keep project-specific setup instructions in the relevant project repository.

---

## 💻 Technology Stack

The badges below represent technologies used by the three featured projects or profile automation.

<p>
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" alt="scikit-learn">
  <img src="https://img.shields.io/badge/Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white" alt="Streamlit">
  <img src="https://img.shields.io/badge/FAISS-1877F2?style=for-the-badge&logoColor=white" alt="FAISS">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions">
</p>

| Area | Technologies |
|---|---|
| Languages | Python, TypeScript |
| API / backend | FastAPI |
| Machine learning | scikit-learn |
| Retrieval and RAG UI | FAISS, Streamlit |
| Frontend / layout | React |
| Build tooling | Vite |
| Profile automation | GitHub Actions |
| Profile artwork | Markdown, SVG, PNG, GIF |

---

## 🗄️ Environment Configuration

The profile repository does not require application-level environment variables, database credentials or a local runtime to render the README.

The 3D contribution workflow is defined in [`.github/workflows/profile-3d.yml`](.github/workflows/profile-3d.yml) and uses GitHub's repository-provided `GITHUB_TOKEN` context.

**Security checklist**

- Never commit API keys, passwords, access tokens or production credentials.
- Do not embed secrets in Markdown, SVG files or images.
- Use each application's own documented environment example for its local configuration.
- Store deployment secrets in the relevant platform's secret manager.
- Do not assume that environment variables are shared between the three project repositories.

---

## 🧰 Installation & Development

There is no package installation or application build step for this profile repository.

**Update workflow**

1. Edit `README.md` to change profile text, section order or verified links.
2. Update the relevant file under `assets/` when artwork needs to change.
3. Keep referenced filenames stable unless every reference is updated.
4. Check local image paths and external destinations before committing.
5. Preview the rendered [GitHub profile](https://github.com/santhoshraghuraman/santhoshraghuraman).
6. Review the final diff and merge only the intended files.

For application installation, dependency versions and run commands, follow the current README or setup guide inside the corresponding project repository.

---

## 🖼️ Profile Assets

The `assets/` directory contains the visual resources used by the profile.

| Asset family | Purpose |
|---|---|
| `hero*.gif`, `hero*.png` | Animated hero and reduced-motion fallbacks |
| `card-*.png`, `*-thumbnail.*` | Flagship project previews |
| `title-*.svg`, `h-*.svg` | Section headings and icons |
| `contact-*.svg` | Contact panel artwork |
| `nav-*.svg`, `btn-*.svg` | Profile navigation artwork |
| `project-documentation-pill*.svg` | Desktop and mobile documentation link |
| `configuration-doc-banner.svg` | This document's title banner |
| `stack-*.svg` | Technology-stack graphics |

**Asset guidelines**

- Prefer SVG for scalable interface artwork.
- Use optimised PNG or GIF for detailed imagery and animation.
- Keep meaningful alternative text on informative images.
- Preserve mobile variants where they are already used.
- Verify every local reference after renaming or replacing an asset.

---

## 🔧 Maintenance Guidelines

- Keep project descriptions and technology claims consistent with their source repositories.
- Do not add unverified metrics, capabilities, credentials or technology badges.
- Check repository links, internal anchors and image paths after edits.
- Preserve the hero animation, contact controls and project thumbnail assets during documentation-only updates.
- Prefer short paragraphs, compact lists and readable tables.
- Keep project-specific setup and environment instructions with the relevant application source.
- Update this document when repository structure, profile assets or workflow configuration changes.

---

<p align="center">
  <a href="README.md">← Back to GitHub profile</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/santhoshraghuraman/santhoshraghuraman">Open repository ↗</a>
</p>
