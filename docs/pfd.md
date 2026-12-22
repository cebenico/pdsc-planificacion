---
title: PFD
parent: Planificación inicial
nav_order: 2
permalink: /planificacion/pfd/
---

# PFD: flujo de productos

En qué orden había que hacer los productos de la PBS. Cada flecha va de un producto a otro que lo necesita.

{% capture documento %}{% include_relative PFD_v0.1.md %}{% endcapture %}{% assign partes = documento | split: "```" %}
```{{ partes[1] }}```
