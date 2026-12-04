# Artwork Manifest — TRB VOL.03

Asset specification and integration status for `public/artwork/` and `public/portraits/`.

## Personal Portrait (`public/portraits/`)
| Subject | Files | Dimensions & Size | Status |
| :--- | :--- | :--- | :--- |
| **Tarun R.** | `tarun-editorial.webp` (primary), `tarun-editorial.png` (source/fallback) | `768×1024` (51,332 B WebP / 819,280 B PNG) | **Integrated** (`isPlaceholderPortrait: false`) |

## Branded Posters (`public/branding/`)
- **Status**: `0 / 7` supplied (`public/branding/` directory not present yet: `vortex.png`, `pxt.png`, `parallax.png`, `aura.png`, `cpi-x.png`, `one-planet.png`, `medremind.png`).
- **Active Fallback**: Existing optimized WebP assets in `public/artwork/` (`-card.webp`, `-bg.webp`, `-cover.webp`) remain active until `public/branding/*.png` files are supplied.

## Project Artwork (`public/artwork/`)
All 7 engineering projects use optimized local WebP assets derived from the supplied master imagery, with SVG placeholders (`<slug>.svg`) preserved as `fallbackSrc`:

| Index | Project | Background (`-bg.webp`) | Carousel (`-card.webp`) | Cover (`-cover.webp`) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | **VORTEX** | `1024×768` (68,890 B) | `576×768` (58,548 B) | `1024×576` (58,102 B) | **Integrated** |
| `02` | **PXT** | `1024×768` (78,042 B) | `576×768` (52,310 B) | `1024×576` (59,146 B) | **Integrated** |
| `03` | **PARALLAX** | `1024×768` (55,938 B) | `576×768` (43,894 B) | `1024×576` (53,058 B) | **Integrated** |
| `04` | **AURA** | `1024×768` (67,648 B) | `576×768` (61,204 B) | `1024×576` (56,198 B) | **Integrated** |
| `05` | **CPI//X** | `1024×768` (71,058 B) | `576×768` (61,234 B) | `1024×576` (61,228 B) | **Integrated** |
| `06` | **ONE PLANET** | `1024×768` (57,906 B) | `576×768` (55,828 B) | `1024×576` (56,142 B) | **Integrated** |
| `07` | **MEDREMIND** | `1024×576` (46,184 B) | `432×576` (34,996 B) | `1024×576` (46,184 B) | **Integrated** |

### Global Asset Rules
- No embedded typography, titles, or watermarks.
- Per-image `objectPosition` values are configured in `src/data/projects.ts` and `src/data/profile.ts`.
- Local SVG placeholders (`public/artwork/<slug>.svg`) remain active as `fallbackSrc`.
