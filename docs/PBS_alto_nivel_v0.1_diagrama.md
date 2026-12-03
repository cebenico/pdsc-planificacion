# PBS de alto nivel (diagrama) · v0.1

**Base:** enunciado 2026-27 y red de actividades · **Autor:** Nico (Admin de Planificación)

Leyenda: azul = grupo de productos · gris discontinuo = producto externo (dado por los profesores) · amarillo = entregable final · blanco = producto intermedio.

```mermaid
flowchart LR
  P["Proyecto PyDSC2026<br/>(PistaLibre)"]

  P --> G0["Productos de partida"]
  P --> G1["Productos de gestión"]
  P --> G2["Productos de diseño"]
  P --> G3["Aplicación (app/)"]
  P --> G4["Entrega"]

  G0 --> E1(["Enunciado y especificación<br/>de requisitos"])
  G0 --> E2(["Escenarios de casos de uso"])
  G0 --> E3(["Modelo de CU y<br/>modelo del dominio"])
  G0 --> E4(["Realización en análisis"])
  G0 --> E5(["Plantillas y rúbrica"])

  G1 --> G11["Plan del proyecto"]
  G1 --> G12["Organización del equipo"]
  G1 --> G13["Seguimiento"]
  G1 --> G14["Cierre"]
  G1 --> F15["Portal web"]
  G1 --> F16["Documento PDF<br/>de planificación"]
  G11 --> a1["PBS"] & a2["PFD"] & a3["WBS"] & a4["Red de actividades<br/>e histograma"] & a5["Matriz de asignación"] & a6["Gantt y tabla de hitos"]
  G12 --> b1["Fichas del equipo"] & b2["Tabla de roles"]
  G13 --> c1["Actas"] & c2["Informes semanales"] & c3["Registro de horas"] & c4["Registro de riesgos"]
  G14 --> d0["Tarifas"] & d1["Informe de costes"] & d2["Tabla de tiempos"] & d3["Informe de cumplimiento<br/>y desviaciones"]

  G2 --> G21["Decisiones tecnológicas"]
  G2 --> G22["Diseño de la interfaz"]
  G2 --> G23["Arquitectura"]
  G2 --> e4["Modelo de datos"]
  G2 --> G25["Diseño detallado"]
  G2 --> F26["Modelo Visual Paradigm «Design»"]
  G2 --> F27["Documento del proyecto (PDF)"]
  G21 --> e1["Decisión de entorno"] & e2["Apartado de decisiones<br/>tecnológicas"]
  G22 --> f1["Mockups"] & f2["CU reescritos en diseño"]
  G23 --> g1["Arquitectura lógica"] & g2["Estilo de descomposición"] & g3["Estilo de usos"] & g4["Estilo de generalización"] & g5["Componentes y conectores<br/>y despliegue"]
  G25 --> h1["Clases de diseño"] & h2["Secuencia: Consultar pistas<br/>en mantenimiento"] & h3["Secuencia: Registrar recepción<br/>de pista reparada"]

  G3 --> G31["Entorno"]
  G3 --> i1["Base de datos<br/>(scripts SQL y datos)"]
  G3 --> G33["Casos de uso implementados"]
  G3 --> G34["Pruebas"]
  G31 --> j1["Repositorio con doc/ models/ app/"] & j2["Proyecto Spring Boot"] & j3["Pipeline de CI"]
  G33 --> k1["CU Identificarse<br/>+ menús por rol"] & k2["CU Consultar pistas<br/>en mantenimiento"] & k3["CU Registrar fin de uso<br/>+ Añadir incidencias"] & k4["CU Registrar recepción<br/>de pista reparada"]
  G34 --> l1["CU probados<br/>(válidos e inválidos)"] & l2["Revisión diseño-código"]

  G4 --> F41["Entrega en GitLab<br/>(repo + PDF + acceso Reporter)"]

  classDef grupo fill:#DDEBF7,stroke:#1F4E78,color:#000
  classDef externo fill:#EEEEEE,stroke:#888,stroke-dasharray:4 3,color:#444
  classDef final fill:#FFF2CC,stroke:#BF8F00,stroke-width:2px,color:#000
  classDef raiz fill:#1F4E78,stroke:#1F4E78,color:#fff
  class P raiz
  class G0,G1,G2,G3,G4,G11,G12,G13,G14,G21,G22,G23,G25,G31,G33,G34 grupo
  class E1,E2,E3,E4,E5 externo
  class F15,F16,F26,F27,G3,F41 final
```

## Producto → actividad que lo crea (WBS y red de actividades)

| Producto | Actividad |
|---|---|
| Repositorio con doc/ models/ app/ | 0.1 |
| PBS · PFD · WBS | 1.1.1 · 1.1.2 · 1.1.3 |
| Red de actividades e histograma · Matriz de asignación | 1.1.4 |
| Fichas del equipo · Tabla de roles | 1.2.1 |
| Actas · Informes semanales · Registro de horas · Registro de riesgos | 1.3 (hamaca) |
| Gantt y tabla de hitos · Tarifas | 1.4.1 |
| Tabla de tiempos · Informe de costes · Informe de cumplimiento · PDF de planificación | 1.4.2 |
| Portal web | 1.5.1 (y se actualiza en 1.3) |
| Decisión de entorno · Apartado de decisiones | 2.1.1 · 2.1.2 |
| Mockups · CU reescritos en diseño | 2.2.1 · 2.2.2 |
| Arquitectura lógica · Descomposición · Usos · Generalización · C&C y despliegue | 2.3.1 · 2.3.2 · 2.3.3 · 2.3.4 · 2.3.5 |
| Modelo de datos | 2.4.1 |
| Clases de diseño · Secuencia Consultar pistas · Secuencia Recepción | 2.5.1 · 2.5.2 · 2.5.3 |
| Modelo «Design» · Documento del proyecto (PDF) | 2.6.2 |
| Proyecto Spring Boot · Pipeline de CI | 3.1.2 · 3.1.3 |
| Base de datos (scripts SQL y datos) | 3.2.1 |
| Los 4 CU implementados | 3.3.1 · 3.3.2 · 3.3.3 · 3.3.4 |
| CU probados · Revisión diseño-código | 3.4.1 · 3.4.2 |
| Entrega en GitLab | 4.1.1 |
