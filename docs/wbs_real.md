---
title: WBS
parent: Real
nav_order: 3
permalink: /real/wbs/
---

# WBS: desglose del trabajo

El trabajo que hicimos, con los mismos códigos que en la red. El seguimiento (1.3) y la redacción de las decisiones tecnológicas (2.1.2) fueron actividades hamaca que duraron todo el proyecto.

{% capture documento %}{% include_relative WBS_real_2026-12-22.md %}{% endcapture %}{% assign partes = documento | split: "```" %}
```{{ partes[1] }}```

{% assign resto = partes[2] | split: "## Actividades" %}
## Actividades{{ resto[1] | replace: " (una por hoja, igual que en la red de actividades)", "" }}

