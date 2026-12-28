# Configuration & Project Documentation

A practical guide to the **santhoshraghuraman/santhoshraghuraman** profile repository. This repository publishes the GitHub profile README, its visual assets, and the workflow that generates the 3D contribution graphic. It is a profile/documentation repository, not a standalone application.

---

## Contents

- [Project Setup & Configuration](#project-setup--configuration)
- [Technology Stack](#technology-stack)
- [Environment Configuration](#environment-configuration)
- [Installation & Development Instructions](#installation--development-instructions)
- [Profile Assets](#profile-assets)
- [Maintenance & Documentation Guidelines](#maintenance--documentation-guidelines)

---

## Project Setup & Configuration

The profile repository is centred on `README.md`. GitHub renders that file on the owner's profile when the repository name matches the account name.

| Project | Verified technology summary | Repository |
|---|---|---|
| AgentSentinel | Python · FastAPI · React | [Open repository](https://github.com/santhoshraghuraman/AgentSentinel) |
| SciPilot | Python · Streamlit · FAISS | [Open repository](https://github.com/santhoshraghuraman/SciPilot) |
| Adaptive Layout Engine | TypeScript · React · Vite | [Open repository](https://github.com/santhoshraghuraman/flamai-adaptive-layout-engine) |

For application prerequisites, setup commands, environment variables, and run instructions, use the README and configuration examples in the relevant project repository. Those requirements are project-specific and are not duplicated here.

---

## Technology Stack

| Area | Technologies / tools represented in the profile |
|---|---|
| Languages | Python, TypeScript, JavaScript |
| Backend & APIs | FastAPI |
| Frontend | React |
| Application UI | Streamlit |
| Retrieval / search | FAISS |
| Build tooling | Vite |
| Profile automation | GitHub Actions |
| Presentation assets | Markdown, SVG, PNG, GIF |

The profile's technology artwork is maintained separately in the `assets/` directory. Update the artwork only when the corresponding profile content or verified skills change.

---

## Environment Configuration

The profile repository does **not** require application-level environment variables, database credentials, or a local runtime to display its README.

The 3D contribution workflow uses GitHub Actions and the repository-provided `GITHUB_TOKEN` secret context. The workflow is configured in [`.github/workflows/profile-3d.yml`](.github/workflows/profile-3d.yml). Do not create or paste a personal access token into the README or committed files.

For the individual application repositories:

1. Read that project's current README first.
2. Check its tracked environment example file, if one exists.
3. Use the exact variable names and setup instructions documented by that project.
4. Keep real credentials in the project's approved local secret store; never commit them.

---

## Installation & Development Instructions

There is no package installation or application build step for this profile repository.

To update the profile safely:

1. Edit `README.md` for profile text, section order, and links.
2. Edit the relevant existing file under `assets/` when a profile image or icon needs to change.
3. Keep asset paths relative to the repository root (for example, `assets/hero.gif`).
4. Check every changed link and asset path before committing.
5. Open the repository's [README preview](https://github.com/santhoshraghuraman/santhoshraghuraman) and confirm the rendered result at the widths you use.

Do not add application dependencies or environment variables to this repository unless its purpose genuinely changes.

---

## Profile Assets

The README references static files from `assets/`. Common asset groups include:

| Asset group | Purpose |
|---|---|
| `hero*.gif`, `hero*.png` | Animated profile hero and static fallbacks |
| `title-*.svg` | Section title artwork |
| `card-*.png` | Project-card imagery |
| `contact-*.svg` | Email, LinkedIn, GitHub, and portfolio buttons |
| `project-documentation-pill.svg` | Link artwork for this document |
| `stack-compact*.svg` | Technology-stack graphic |
| `btn-*.svg` | Profile navigation artwork |
| LeetCode SVG asset(s) | Coding-practice summary |

Keep referenced filenames stable unless all corresponding README references are updated in the same change. Prefer optimised SVG for simple vector artwork and appropriately compressed raster/GIF assets for imagery and animation. Provide meaningful alt text for informative images.

---

## Maintenance & Documentation Guidelines

- Keep project names, links, technologies, and claims aligned with the current project repositories.
- Do not publish credentials, access tokens, private URLs, or personal data in Markdown or assets.
- Keep links descriptive and verify that they resolve to the intended destination.
- Preserve the profile's existing visual language and responsive image variants when editing contact or navigation artwork.
- Use concise headings, readable tables, and fenced code blocks only when a verified command or example is available.
- Update this guide whenever the repository structure, profile assets, or GitHub Actions workflow changes.
- Keep performance figures and benchmark claims accompanied by their measurement context in the relevant project documentation.

---

*Last reviewed: 28 December 2026.*
