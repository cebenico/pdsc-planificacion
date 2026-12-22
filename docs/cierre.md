---
title: Cierre
nav_order: 6
permalink: /cierre/
---

# Cierre del proyecto

## Costes

| Persona | Horas | Tarifa | Coste |
|---|---|---|---|
| Nico | 60,1 h | 25 €/h | 1.502,50 € |
| Manu | 65 h | 20 €/h | 1.300,00 € |
| Guille | 43,2 h | 20 €/h | 864,00 € |
| **Total personal** | **168,3 h** | | **3.666,50 €** |

Con las mismas tarifas, las 124 h del plan habrían costado 2.666,50 €. Son 1.000 € menos. El seguimiento y las tareas nuevas, que no tenían horas previstas, suman 1.167,50 €, y las tareas del plan salieron 167,50 € más baratas.

## Tiempos

| Bloque de trabajo | Fin previsto | Fin real | Horas previstas | Horas reales | Coste real |
|---|---|---|---|---|---|
| 0. Arrancar el proyecto | 20/11 | 24/11 | 11 | 10 | 210,00 € |
| 1. Gestión del proyecto | 17/12 | 22/12 | 22,7 | 76,1 | 1.772,50 € |
| 2. Diseño | 13/12 | 22/12 | 51,3 | 47,4 | 988,00 € |
| 3. Implementación | 18/12 | 21/12 | 38 | 33,8 | 676,00 € |
| 4. Entrega | 18/12 | 22/12 | 1 | 1 | 20,00 € |
| **Total** | **18/12** | **22/12** | **124** | **168,3** | **3.666,50 €** |

De las 76,1 h de gestión, 38,2 h son de seguimiento y 10,5 h de los diagramas de la ejecución y la web definitiva. Algunas horas son estimadas, porque no empezamos a apuntarlas desde el primer día.

## Cumplimiento de objetivos

**Cumplidos**

| Producto | Responsable | Horas (plan → real) | Dificultad observada |
|---|---|---|---|
| Arquitectura, modelo de datos y despliegue (diagramas 1 a 7) | Guille y Manu | 18,1 → 17,9 | El modelo de datos acabó tres días tarde. Los diagramas 1 y 2 se corrigieron el 01/12. |
| Clases de diseño (diagrama 8) | Manu | 6,7 → 7 | De las tareas de diseño, la de más horas. |
| Secuencias (diagramas 9 y 10) | Guille y Nico | 7,4 → 8 | Las dos necesitaron correcciones después de la primera versión. |
| Mockups y casos de uso en diseño | Guille | 6,2 → 3,5 | Costaron menos de lo previsto. |
| Aplicación con los cuatro casos de uso | Manu y Guille | 22,8 → 20,5 | Fin de uso con incidencias fue el que más horas llevó (7 h). |
| Pruebas JUnit 5 de casos válidos e inválidos | Guille y Manu | 4,2 → 4,2 | 103 pruebas. Las 21 que usan MySQL solo se ejecutan en nuestros ordenadores, no en la CI. |
| Documento de diseño | Nico | 5,2 → 2 | Varias secciones ya estaban escritas en el repo. |
| Planificación, seguimiento y web | Nico, con todos | 22,7 → 76,1 | Lo que más se nos fue de horas. |

**No cumplidos**

- Entregar el 18/12, que era el objetivo que nos pusimos el 01/12.
- Cumplir las fechas de H1, H2, H3 y H4. Solo H0 fue en fecha.

## Dificultades, desviaciones e interés futuro

**Desviaciones.** De las 31 tareas del plan con fecha, sin contar la hamaca, 23 acabaron tarde, 2 en fecha y 6 antes. La media es de 2,9 días de retraso. En horas pasó lo contrario: las tareas del plan costaron 116,1 h, 7,9 h menos de lo previsto. El exceso viene de las 52,2 h de seguimiento y tareas nuevas.

La causa principal fue la carga de exámenes y de otras asignaturas. El plan repartía el trabajo en casi todos los días, contando con los exámenes que había dicho cada uno, pero pesaron más de lo previsto: los días con otras entregas no se tocó el proyecto, y después el trabajo se concentró en sesiones más intensas en lugar de repartirse.


**Dificultades.** El modelo de Visual Paradigm es un único fichero binario que no se puede fusionar en Git, y eso complicó trabajar varios a la vez y corregir J2. La red también dio más trabajo del previsto: 6 h en vez de 4, con varias versiones hasta la del 02/12.

**Lecciones para otro proyecto.**

- Planificar con la carga real de las otras asignaturas, no solo con las fechas de examen, y dejar margen en esas semanas.
- Poner horas al seguimiento desde el principio. Fueron 38,2 h que no estaban en el plan.
- Turnarse para tocar el modelo de Visual Paradigm y comprobar que se ha guardado bien antes de darlo por hecho.
- Ir escribiendo el documento desde que se cierra cada parte, sin dejar el montaje para los últimos días.
