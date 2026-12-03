# PFD · Diagrama de flujo de productos · v0.1

**Proyecto:** PyDSC2026 (PistaLibre) · **Base:** PBS y red de actividades · **Autor:** Nico (Admin de Planificación)

- Cada flecha A → B significa que la actividad que crea B necesita a A. Son las mismas dependencias que en la red de actividades.
- **Sin flechas transitivas:** si A → B → C, no se dibuja A → C.
- **Un solo punto final:** la entrega en GitLab.

## Qué es (teoría)

- **Tema 03, StepWise paso 4.2 (diapositiva 20):** el PFD muestra **en qué orden se crean los productos**. Los nodos son los mismos productos de la PBS: no hay actividades.
- El punto de inicio son los productos de partida, que vienen dados, y el final es la entrega. La rúbrica (apartado 1.3) pide que sea **consistente con la PBS**.

Leyenda: gris discontinuo = producto externo · amarillo = entregable final · blanco = intermedio.

```mermaid
flowchart LR
  %% ---------- Productos de partida (externos)
  subgraph INI["Productos de partida"]
    direction TB
    E1(["Enunciado y requisitos"])
    E2(["Escenarios de CU"])
    E3(["Modelo de CU y<br/>modelo del dominio"])
    E4(["Realización en análisis"])
    E5(["Plantillas y rúbrica"])
  end

  %% ---------- Gestión
  subgraph GES["Gestión"]
    direction LR
    PBS["PBS"]
    PFD["PFD"]
    WBS["WBS"]
    RED["Red de actividades<br/>e histograma"]
    FIC["Fichas del equipo"]
    ROL["Tabla de roles"]
    MAT["Matriz de asignación"]
    GAN["Gantt y tabla de hitos"]
    TAR["Tarifas"]
    ACT["Actas"]
    HOR["Registro de horas"]
    RIE["Registro de riesgos"]
    INF["Informes semanales"]
    TIE["Tabla de tiempos"]
    COS["Informe de costes"]
    CUM["Informe de cumplimiento<br/>y desviaciones"]
    WEB["Portal web"]
    DPL["Documento PDF<br/>de planificación"]
  end

  %% ---------- Diseño
  subgraph DIS["Diseño"]
    direction LR
    DEC["Decisión de entorno"]
    DED["Apartado de decisiones<br/>tecnológicas"]
    ARQ["Arquitectura lógica"]
    DES["Estilo de descomposición"]
    USO["Estilo de usos"]
    GEN["Estilo de generalización"]
    CYC["Componentes y conectores<br/>y despliegue"]
    DAT["Modelo de datos"]
    MOC["Mockups"]
    CUD["CU reescritos en diseño"]
    CLA["Clases de diseño"]
    SQ1["Secuencia: Consultar pistas<br/>en mantenimiento"]
    SQ2["Secuencia: Registrar recepción<br/>de pista reparada"]
    AST["Modelo Visual Paradigm «Design»"]
    DOC["Documento del proyecto (PDF)"]
  end

  %% ---------- Aplicación
  subgraph APP["Aplicación"]
    direction LR
    REPO["Repositorio con<br/>doc/ models/ app/"]
    ESQ["Proyecto Spring Boot"]
    CI["Pipeline de CI"]
    BD["Base de datos<br/>(scripts SQL y datos)"]
    C1["CU Identificarse<br/>+ menús por rol"]
    C2["CU Consultar pistas<br/>en mantenimiento"]
    C3["CU Registrar fin de uso<br/>+ Añadir incidencias"]
    C4["CU Registrar recepción<br/>de pista reparada"]
    CUP["CU probados<br/>(válidos e inválidos)"]
    REV["Revisión diseño-código"]
  end

  ENT["Entrega en GitLab<br/>(repo + PDF + acceso Reporter)"]

  %% ---------- Gestión
  E1 --> PBS
  E5 --> FIC
  E5 --> ACT
  E5 --> HOR
  E5 --> RIE
  PBS --> PFD --> WBS --> RED --> MAT
  FIC --> ROL --> MAT
  MAT --> GAN
  MAT --> TAR
  PBS --> WEB
  ACT --> INF
  HOR --> INF
  RIE --> INF
  HOR --> TIE
  GAN --> TIE
  TIE --> COS
  TAR --> COS
  COS --> CUM
  INF --> CUM
  CUM --> DPL
  WEB --> DPL
  DOC --> DPL

  %% ---------- Diseño
  E1 --> DEC
  E1 --> ARQ
  E3 --> ARQ
  DEC --> DED
  ARQ --> DES --> USO
  DES --> GEN
  ARQ --> CYC
  DEC --> CYC
  GEN --> DAT
  DEC --> DAT
  E2 --> MOC --> CUD
  CUD --> CLA
  USO --> CLA
  DAT --> CLA
  E4 --> CLA
  CLA --> SQ1
  CLA --> SQ2
  CYC --> AST
  SQ1 --> AST
  SQ2 --> AST
  AST --> DOC
  DED --> DOC

  %% ---------- Aplicación
  E5 --> REPO
  REPO --> ESQ
  DEC --> ESQ
  DES --> ESQ
  ESQ --> CI
  ESQ --> BD
  DAT --> BD
  CLA --> C1
  BD --> C1
  C1 --> C2
  SQ1 --> C2
  C1 --> C3
  C1 --> C4
  SQ2 --> C4
  C2 --> CUP
  C3 --> CUP
  C4 --> CUP
  CUP --> REV

  %% ---------- Entrega (único final)
  DPL --> ENT
  CI --> ENT
  REV --> ENT

  classDef externo fill:#EEEEEE,stroke:#888,stroke-dasharray:4 3,color:#444
  classDef final fill:#FFF2CC,stroke:#BF8F00,stroke-width:2px,color:#000
  class E1,E2,E3,E4,E5 externo
  class WEB,DPL,AST,DOC,ENT final
```

## Lectura rápida (camino principal)

1. **Camino crítico en la red de actividades.**
   - Sin nivelar va así: Modelo de datos → Clases de diseño → Secuencia Recepción → Modelo «Design» y documento → PDF de planificación → Entrega.
   - En la nivelada, el crítico es la cadena de Guille (modelo de datos, CU en diseño, C&C, base de datos) seguida de la implementación de Manu y las pruebas.
2. **Interfaz en paralelo:** mockups → CU reescritos en diseño, que alimentan las clases de diseño.
3. **Documentación:** cada diagrama entra en el modelo «Design». Desde ahí se monta el documento del proyecto, que entra en el PDF de planificación.
4. **Gestión, en paralelo todo el proyecto:**
   - Las actas, las horas y los riesgos alimentan los informes semanales.
   - Las horas y el Gantt dan la tabla de tiempos.
   - Tiempos y tarifas dan los costes.
   - Todo junto da el informe de cumplimiento y el PDF de planificación.
