# Study site

Structure and how to add chapters: see **AUTHORING.md**. Extra past papers: see below.


## Adding past papers
    papers/waves/3A1-wave-basics/June 2021 Q2 mark 3/qp.png   (question)
    papers/waves/3A1-wave-basics/June 2021 Q2 mark 3/ms.png   (mark scheme)

- Topic folder names are fixed (table below). They start with the book's topic code, so they sort in book order.
- Name each question folder: month year, Q number, `mark` or `marks`, then the marks. Example: `June 2021 Q2 mark 3`.
- qp and ms can be .png, .jpg, .jpeg or .webp.
- After adding folders run `node build-manifest.js`, then commit `papers/manifest.json` with the images.
  (Static hosting cannot list folders, so the manifest is the list the site reads.)

## Topic folders
| Folder | Topic |
|---|---|
| 3A1-wave-basics | Wave basics |
| 3A2-wave-types | Transverse and longitudinal waves |
| 3B1-phase-superposition | Phase and superposition |
| 3B2-stationary-waves | Stationary waves and harmonics |
| 3B3-huygens-principle | Huygens' principle |
| 3B3-diffraction-grating | Diffraction and the diffraction grating |
| 3B4-interference | Two-source interference |
| 3C12-refraction-tir | Refraction and total internal reflection |
| 3C3-polarisation-intensity | Polarisation and intensity |
| 3D1-wave-particle-duality | Wave-particle duality |
| 3D2-photoelectric-effect | The photoelectric effect |
| 3D3-electron-diffraction | Electron diffraction |
| 3D4-energy-levels | Atomic electron energies |

## Chapters and paper folders
    papers/waves/<topic folder>/<paper folder>/qp.png + ms.png      (Physics P1: Waves)
    papers/moments/<topic folder>/<paper folder>/qp.png + ms.png    (Mechanics M1: Moments)

| Moments folder | Topic |
|---|---|
| M1-1-resultant-moments | Moments and resultant moments |
| M1-2-equilibrium | Equilibrium of a rod |
| M1-3-centre-of-mass | Centre of mass |

If extra papers do not show: serve the site over http (`npx serve`), run `node build-manifest.js` in the folder that contains `papers/`, check the folder names match exactly, then hard refresh (Ctrl+Shift+R).

| Electricity folder | Topic |
|---|---|
| 4A1-electric-current | Electric current |
| 4A2-energy-transfer | Electrical energy transfer: emf and pd |
| 4A3-current-voltage | Resistance and I-V characteristics |
| 4A4-resistivity | Resistivity |
| 4A5-conduction | Conduction and the drift velocity |
| 4A6-semiconductors | Semiconductors, sensors and superconductivity |
| 4B1-series-parallel | Series and parallel circuits |
| 4B2-kirchhoff | Kirchhoff's laws |
| 4B3-potential-dividers | Potential dividers |
| 4B4-emf-internal-resistance | emf and internal resistance |
| 4B5-electrical-power | Power in electric circuits |

Extra papers go in `papers/electricity/<topic folder>/<paper folder>/qp.png + ms.png`.

## What is .gitkeep?
Git does not store empty folders, so an empty file called `.gitkeep` keeps each folder in the repository.
It does nothing else. Delete it once the folder has real files.

## Hosting
Works on GitHub Pages or any static host. Locally use `npx serve` (opening index.html directly blocks fetch).
