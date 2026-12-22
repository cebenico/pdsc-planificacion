---
title: WBS
parent: Planificación inicial
nav_order: 3
permalink: /planificacion/wbs/
---

# WBS: desglose del trabajo

El trabajo dividido en fases, paquetes y actividades. Cada actividad lleva el mismo código que en la red y en el Gantt.

{% capture documento %}{% include_relative WBS_v0.1.md %}{% endcapture %}{% assign partes = documento | split: "```" %}
```{{ partes[1] }}```

{{ partes[2] | replace: " (una por hoja, igual que en la red de actividades)", "" | replace: " (issues de GitLab)", "" | replace: "E, F, H, I, J1 y J2 incluyen 0,5 h para redactar la sección de su diagrama. Por eso 2.6.2 solo integra.", "" | replace: "| real |", "| — |" }}
