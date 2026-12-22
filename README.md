# PistaLibre · Planificación (PDSC 2026-27)

Documentos de planificación del proyecto de Planificación y Diseño de Sistemas Computacionales (UVa, curso 2026-27).

Equipo: Nico (jefe de proyecto, Admin de Planificación y documentación), Manu (GitAdmin y desarrollo) y Guille (análisis-diseño y BD). Entrega objetivo: 18/12/2026.

## Documentos

| Documento | Versión | Fichero |
|---|---|---|
| PBS de alto nivel | v0.1 | [PBS_alto_nivel_v0.1_diagrama.md](https://github.com/cebenico/pdsc-planificacion/blob/main/docs/PBS_alto_nivel_v0.1_diagrama.md) |
| PFD (flujo de productos) | v0.1 | [PFD_v0.1.md](https://github.com/cebenico/pdsc-planificacion/blob/main/docs/PFD_v0.1.md) |
| WBS (desglose del trabajo) | v0.1 | [WBS_v0.1.md](https://github.com/cebenico/pdsc-planificacion/blob/main/docs/WBS_v0.1.md) |
| Red de actividades (PERT) | v0.1 | [Ver diagrama](https://viewer.diagrams.net/?highlight=0000ff&nav=1&url=https%3A%2F%2Fraw.githubusercontent.com%2Fcebenico%2Fpdsc-planificacion%2Fmain%2Fdocs%2FPERT_v0.1.drawio) · [PERT_v0.1.drawio](docs/PERT_v0.1.drawio) |
| Histograma de recursos | v0.1 | [Ver diagrama](https://viewer.diagrams.net/?highlight=0000ff&nav=1&url=https%3A%2F%2Fraw.githubusercontent.com%2Fcebenico%2Fpdsc-planificacion%2Fmain%2Fdocs%2FHistograma_recursos_v0.1.drawio) · [Histograma_recursos_v0.1.drawio](docs/Histograma_recursos_v0.1.drawio) |
| Gantt planificado | v0.1 | [Gantt_plan_v0.1.pdf](docs/Gantt_plan_v0.1.pdf) · [Gantt_plan_v0.1.drawio](docs/Gantt_plan_v0.1.drawio) · [Gantt_plan_v0.1.gan](docs/Gantt_plan_v0.1.gan) (GanttProject) |

## Web

La web se hace con [Just the Docs](https://just-the-docs.com/) y se publica con GitHub Pages desde la carpeta `docs/` de `main`.

- **Páginas:** `docs/index.md`, `docs/planificacion/`, `docs/real/` y, junto a sus documentos, `docs/pbs.md`, `docs/pfd.md`, `docs/wbs.md` y sus versiones `_real`. Para añadir una, basta con crear un `.md` con la misma cabecera; sale sola en el menú. Las tablas de desviaciones se generan con `Seguimiento/Docs_seguimiento/Real/generador_real/mk_web_desviaciones.py`.
- **PBS, PFD y WBS:** la web lee sus `.md` de `docs/`. Si se cambia el fichero, cambia la web.
- **Red, histograma y Gantt:** son imágenes. Si cambia el plan, hay que volver a exportarlas (la red y el histograma desde draw.io) o sustituirlas (el Gantt de la web es `docs/img/Gantt_plan_v0.1_ganttproject.png`).
