# WBS · Estructura de desglose del trabajo · v0.1

**Proyecto:** PyDSC2026 (PistaLibre) · **Base:** PBS, PFD y red de actividades · **Autor:** Nico (Admin de Planificación)

Cada hoja es **una actividad de la red** y lleva su mismo código, así que la traza PBS → PFD → WBS → red es directa.

## Qué es (teoría)

- **Tema 06, diapositivas 10 a 13:** esta WBS es **híbrida**. Sigue las ramas de la PBS y en cada hoja pone la actividad que crea el producto, con **verbo + sustantivo** (Tema 03, diapositiva 22).
- La rúbrica (apartado 1.4) pide que la WBS se haga con ayuda de la PBS y el PFD. Cada paquete (1.1, 2.3…) se corresponde con una issue de GitLab, que es donde se imputan las horas.

```mermaid
flowchart LR
  P["Proyecto PyDSC2026"]

  P --> W0["0. Arrancar el proyecto"]
  P --> W1["1. Gestión del proyecto"]
  P --> W2["2. Diseño"]
  P --> W3["3. Implementación"]
  P --> W4["4. Entrega"]

  W0 --> a01["0.1 Crear repo GitLab, ramas y plantillas"] & a02["0.2 Estudiar el enunciado"]

  W1 --> W11["1.1 Planificar"]
  W1 --> W12["1.2 Organizar el equipo"]
  W1 --> W13["1.3 Hacer el seguimiento (hamaca)"]
  W1 --> W14["1.4 Cerrar el proyecto"]
  W1 --> W15["1.5 Publicar la web"]
  W11 --> a111["1.1.1 Elaborar PBS"] & a112["1.1.2 Elaborar PFD"] & a113["1.1.3 Elaborar WBS"] & a114["1.1.4 Construir red, histograma y matriz de asignación"]
  W12 --> a121["1.2.1 Recoger fichas y repartir roles"]
  W13 --> a131["1.3.1 Celebrar reuniones y redactar actas"] & a132["1.3.2 Redactar informes semanales"] & a133["1.3.3 Imputar horas"] & a134["1.3.4 Registrar riesgos y conflictos"] & a135["1.3.5 Actualizar la web"]
  W14 --> a141["1.4.1 Elaborar Gantt, hitos y tarifas"] & a142["1.4.2 Cerrar y montar el PDF de planificación"]
  W15 --> a151["1.5.1 Publicar web v1"]

  W2 --> W21["2.1 Decidir tecnologías"]
  W2 --> W22["2.2 Diseñar la interfaz"]
  W2 --> W23["2.3 Diseñar la arquitectura"]
  W2 --> W24["2.4 Diseñar el modelo de datos"]
  W2 --> W25["2.5 Hacer el diseño detallado"]
  W2 --> W26["2.6 Documentar el diseño"]
  W21 --> a211["2.1.1 Decidir entorno tecnológico"] & a212["2.1.2 Redactar decisiones tecnológicas"]
  W22 --> a221["2.2.1 Dibujar mockups"] & a222["2.2.2 Reescribir los 4 CU en diseño"]
  W23 --> a231["2.3.1 Modelar arquitectura lógica"] & a232["2.3.2 Modelar estilo de descomposición"] & a233["2.3.3 Modelar estilo de usos"] & a234["2.3.4 Modelar estilo de generalización"] & a235["2.3.5 Modelar C&C y despliegue"]
  W24 --> a241["2.4.1 Diseñar modelo de datos"]
  W25 --> a251["2.5.1 Modelar clases de diseño (4 CU)"] & a252["2.5.2 Modelar secuencia Consultar pistas"] & a253["2.5.3 Modelar secuencia Recepción de pista"]
  W26 --> a262["2.6.2 Integrar PDF de diseño y modelo «Design»"]

  W3 --> W31["3.1 Preparar el entorno"]
  W3 --> W32["3.2 Crear la base de datos"]
  W3 --> W33["3.3 Implementar los casos de uso"]
  W3 --> W34["3.4 Probar la aplicación"]
  W31 --> a312["3.1.2 Crear esqueleto Spring Boot"] & a313["3.1.3 Configurar CI en GitLab"]
  W32 --> a321["3.2.1 Escribir scripts SQL y datos de prueba"]
  W33 --> a331["3.3.1 Implementar Identificarse y menús por rol"] & a332["3.3.2 Implementar Consultar pistas"] & a333["3.3.3 Implementar Fin de uso + incidencias"] & a334["3.3.4 Implementar Recepción de pista"]
  W34 --> a341["3.4.1 Probar casos válidos e inválidos (JUnit 5)"] & a342["3.4.2 Revisar coherencia diseño-código"]

  W4 --> W41["4.1 Entregar"]
  W41 --> a411["4.1.1 Entregar repo y dar acceso Reporter"]

  classDef raiz fill:#1F4E78,stroke:#1F4E78,color:#fff
  classDef fase fill:#DDEBF7,stroke:#1F4E78,color:#000
  classDef paquete fill:#E2EFDA,stroke:#548235,color:#000
  class P raiz
  class W0,W1,W2,W3,W4 fase
  class W11,W12,W13,W14,W15,W21,W22,W23,W24,W25,W26,W31,W32,W33,W34,W41 paquete
```

## Actividades (una por hoja, igual que en la red de actividades)

| Código | Letra | Actividad | Producto de la PBS | Rol · responsable | Horas plan |
|---|---|---|---|---|---|
| 0.1 | — | Crear repo GitLab, ramas y plantillas | Repositorio con estructura doc/ models/ app/ | GitAdmin · Manu | 2 |
| 0.2 | — | Estudiar el enunciado | (entrada a todo el proyecto) | Todos | 3 c/u |
| 1.1.1 | — | Elaborar PBS | PBS | PM · Nico | 1,5 |
| 1.1.2 | — | Elaborar PFD | PFD | PM · Nico | 2 |
| 1.1.3 | — | Elaborar WBS | WBS | PM · Nico | 2 |
| 1.1.4 | — | Construir red, histograma y matriz de asignación | Red de actividades, histograma, matriz | PM · Nico | 4 |
| 1.2.1 | — | Recoger fichas y repartir roles | Fichas del equipo, tabla de roles | PM · Nico + todos | 1 c/u |
| 1.3.x | — | Seguimiento (actividad hamaca, de H0 a 1.4.2) | Actas, informes semanales, registro de horas, registro de riesgos | PM · Nico + todos | real |
| 1.4.1 | O | Elaborar Gantt, hitos y tarifas | Gantt, tabla de hitos, tarifas | PM · Nico | 2 |
| 1.4.2 | Q | Cerrar y montar el PDF de planificación | Tiempos, costes, cumplimiento, PDF de planificación | PM · Nico | 5 |
| 1.5.1 | — | Publicar web v1 | Portal web | PM · Nico | 3,2 |
| 2.1.1 | — | Decidir entorno tecnológico | Decisión de entorno | Todos | 1,5 c/u |
| 2.1.2 | A | Redactar decisiones tecnológicas | Apartado de decisiones tecnológicas | Documentación · Nico | 3,2 |
| 2.2.1 | — | Dibujar mockups | Mockups | Diseño UI · Guille | 3 |
| 2.2.2 | D | Reescribir los 4 CU en diseño | CU reescritos en diseño | Diseño UI · Guille | 3,2 |
| 2.3.1 | — | Modelar arquitectura lógica | Arquitectura lógica | Diseño · Guille | 3,2 |
| 2.3.2 | — | Modelar estilo de descomposición | Estilo de descomposición | Diseño · Manu | 3,2 |
| 2.3.3 | — | Modelar estilo de usos | Estilo de usos | Diseño · Manu | 2,2 |
| 2.3.4 | E | Modelar estilo de generalización | Estilo de generalización | Diseño · Manu | 2,1 |
| 2.3.5 | H | Modelar C&C y despliegue | Componentes y conectores, despliegue | Diseño · Guille | 3,7 |
| 2.4.1 | F | Diseñar modelo de datos | Modelo de datos | BD · Guille | 3,7 |
| 2.5.1 | I | Modelar clases de diseño (4 CU) | Clases de diseño | Diseño · Manu | 6,7 |
| 2.5.2 | J1 | Modelar secuencia Consultar pistas | Secuencia Consultar pistas en mantenimiento | Diseño · Guille | 3,7 |
| 2.5.3 | J2 | Modelar secuencia Recepción de pista | Secuencia Registrar recepción de pista reparada | Diseño · Nico | 3,7 |
| 2.6.2 | N | Integrar PDF de diseño y modelo «Design» | Documento del proyecto (PDF), modelo «Design» | Documentación · Nico | 5,2 |
| 3.1.2 | B | Crear esqueleto Spring Boot | Proyecto Spring Boot | Desarrollo · Manu | 4 |
| 3.1.3 | C | Configurar CI en GitLab | Pipeline de CI | GitAdmin · Manu | 2,2 |
| 3.2.1 | G | Escribir scripts SQL y datos de prueba | Base de datos (scripts) | BD · Guille | 3,2 |
| 3.3.1 | K | Implementar Identificarse y menús por rol | CU Identificarse + menús «Not implemented yet» | Desarrollo · Manu | 5,2 |
| 3.3.2 | L1 | Implementar Consultar pistas | CU Consultar pistas en mantenimiento | Desarrollo · Guille | 5,2 |
| 3.3.3 | L2 | Implementar Fin de uso + incidencias | CU Registrar fin de uso + Añadir incidencias | Desarrollo · Manu | 6,2 |
| 3.3.4 | L3 | Implementar Recepción de pista | CU Registrar recepción de pista reparada | Desarrollo · Manu | 6,2 |
| 3.4.1 | M | Probar casos válidos e inválidos (JUnit 5) | CU probados | QA · Guille + Manu | 2,1 c/u |
| 3.4.2 | S | Revisar coherencia diseño-código | Revisión diseño-código | Diseño · Guille | 1,6 |
| 4.1.1 | R | Entregar repo y dar acceso Reporter | Entrega (repo + PDF + web) | GitAdmin · Manu | 1 |

E, F, H, I, J1 y J2 incluyen 0,5 h para redactar la sección de su diagrama. Por eso 2.6.2 solo integra.

## Paquetes de trabajo (issues de GitLab)

| ID | Paquete | Actividades | Responsable |
|---|---|---|---|
| 0 | Arrancar el proyecto | 0.1, 0.2 | Manu (repo), todos |
| 1.1 | Planificar | 1.1.1 – 1.1.4 | Nico |
| 1.2 | Organizar el equipo | 1.2.1 | Nico (todos rellenan su ficha) |
| 1.3 | Hacer el seguimiento | 1.3.1 – 1.3.5 | Nico (todos imputan horas) |
| 1.4 | Cerrar el proyecto | 1.4.1, 1.4.2 | Nico |
| 1.5 | Publicar la web | 1.5.1 | Nico |
| 2.1 | Decidir tecnologías | 2.1.1, 2.1.2 | Todos decide, Nico redacta |
| 2.2 | Diseñar la interfaz | 2.2.1, 2.2.2 | Guille |
| 2.3 | Diseñar la arquitectura | 2.3.1 – 2.3.5 | Guille (2.3.1, 2.3.5), Manu (2.3.2 – 2.3.4) |
| 2.4 | Diseñar el modelo de datos | 2.4.1 | Guille |
| 2.5 | Hacer el diseño detallado | 2.5.1 – 2.5.3 | Manu (clases), Guille (J1), Nico (J2) |
| 2.6 | Documentar el diseño | 2.6.2 | Nico |
| 3.1 | Preparar el entorno | 3.1.2, 3.1.3 | Manu |
| 3.2 | Crear la base de datos | 3.2.1 | Guille |
| 3.3 | Implementar los casos de uso | 3.3.1 – 3.3.4 | Manu (K, L2, L3), Guille (L1) |
| 3.4 | Probar la aplicación | 3.4.1, 3.4.2 | Guille + Manu (pruebas), Guille (coherencia) |
| 4.1 | Entregar | 4.1.1 | Manu |
