---
title: PBS de alto nivel
parent: Planificación inicial
nav_order: 1
permalink: /planificacion/pbs/
---

# PBS de alto nivel

Los productos que esperábamos hacer al empezar, sacados del enunciado. Los grupos van en azul y los entregables finales en amarillo. En gris discontinuo está lo que nos dieron los profesores.

{% capture documento %}{% include_relative PBS_alto_nivel_v0.1_diagrama.md %}{% endcapture %}{% assign partes = documento | split: "```" %}
```{{ partes[1] }}```

{{ partes[2] | replace: "Producto → actividad que lo crea (WBS y red de actividades)", "Actividad que crea cada producto" }}
