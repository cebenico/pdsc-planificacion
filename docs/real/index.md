---
title: Real
nav_order: 3
has_children: true
has_toc: false
permalink: /real/
---

# Ejecución real

Lo que hicimos de verdad, del 19/11 al 22/12.

| Calendario real | Horas reales | Coste de personal |
|---|---|---|
| 19/11 a 22/12/2026 | 168,3 h | 3.666,50 € |

Para el coste usamos 25 €/h para Nico, como jefe de proyecto, y 20 €/h para Manu y Guille.

| Documento | Contenido |
|---|---|
| [PBS]({{ '/real/pbs/' | relative_url }}) | Productos construidos y entregados, por grupos |
| [PFD]({{ '/real/pfd/' | relative_url }}) | Orden en que se crearon los productos |
| [WBS]({{ '/real/wbs/' | relative_url }}) | Fases, paquetes de trabajo y actividades realizadas, con responsable y horas |
| [Red de actividades]({{ '/real/red/' | relative_url }}) | Dependencias, fechas reales, holguras y camino crítico de la ejecución |
| [Histograma de recursos]({{ '/real/histograma/' | relative_url }}) | Horas trabajadas por persona y día |
| [Gantt]({{ '/real/gantt/' | relative_url }}) | Calendario real de las actividades |
| [Hitos]({{ '/real/hitos/' | relative_url }}) | Fechas previstas y reales de los hitos |
| [Hitos]({{ '/real/hitos/' | relative_url }}) | Fechas previstas y reales de los hitos |
| [Desviaciones]({{ '/real/desviaciones/' | relative_url }}) | Comparación de cada tarea con el plan base |

## Informe

La PBS, el PFD y la WBS finales recogen lo que hemos construido: el modelo «Design» con sus diagramas, el documento de diseño, la aplicación con los cuatro casos de uso y los documentos de gestión. Cada actividad de la WBS lleva el mismo código que en la red, así que se puede seguir un producto desde la PBS hasta sus horas.

El plan base tenía 34 actividades y 124 h. Las hicimos todas y añadimos cinco que no estaban previstas: los diagramas de la ejecución, la web definitiva, la revisión de los diagramas, la revisión final de los PDF y la preparación de la VM.

El camino crítico pasaba por el modelo de datos, los casos de uso en diseño, el despliegue, los scripts SQL y el código de Manu. Hasta terminar el código, esa parte aguantó bien: el modelo de datos acabó tres días tarde, pero los scripts salieron un día antes y Recepción de pista, el último caso de uso, tres días antes. Lo que movió H2 fue una secuencia que no estaba en el camino crítico.

La redacción de las decisiones tecnológicas al final la tratamos como actividad hamaca, del 03/12 al 21/12. El texto se fue ajustando según lo que necesitaba el proyecto, por ejemplo al confirmar Thymeleaf el 10/12.
