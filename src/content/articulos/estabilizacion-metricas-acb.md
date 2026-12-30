---
title: "¿Cuándo fiarse de un dato? Cuántos tiros, pérdidas y minutos pide cada métrica en la ACB"
description: "El 3P% de un jugador de la ACB pide 206 triples para ser más señal que ruido; el AST%, 28 minutos. Umbrales de 14 métricas con diez temporadas."
pubDate: "2026-12-30T07:00:00.000Z"
category: "Análisis"
draft: false
---

Tras catorce jornadas, Dylan Osetkowski (Valencia Basket) lidera la ACB en porcentaje de triples entre quienes han intentado al menos 40: 23 de 40, un 57,5%. La tentación es escribir que es el mejor tirador de la liga.

He mirado qué fue de los líderes a estas alturas en las diez temporadas anteriores. Entre todos llevaban un 52,8% en triples. En lo que quedaba de liga regular tiraron un 39,9%, y ninguno llegó al 50%. Eran buenos tiradores, pero el dato de la jornada 14 exageraba mucho.

¿Cuánto hay que esperar para fiarse? Depende de la métrica, y se puede medir. Con diez temporadas de la ACB he calculado cuántos tiros, pérdidas o minutos necesitan catorce métricas para decir más del jugador que del azar.

## La tabla

El umbral es la muestra a partir de la cual pesan más las diferencias reales entre jugadores que el ruido. Entre paréntesis, su intervalo al 90%. La columna de partidos lo traduce a un jugador típico de los que entran en el estudio.

| Métrica | Umbral (fiabilidad 0,5) | En partidos | Fiabilidad 0,7 | Umbral dentro del puesto |
|---|---|---:|---:|---:|
| 3PAr | 5 tiros de campo (4–5) | 0,8 | 11 | 9 |
| AST% | 28 minutos (25–31) | 1,4 | 64 | 75 |
| USG% | 36 minutos (33–39) | 1,9 | 83 | 39 |
| ORB% | 53 minutos (49–57) | 2,8 | 123 | 195 |
| BLK% | 56 minutos (48–67) | 2,9 | 131 | 128 |
| DRB% | 65 minutos (60–71) | 3,4 | 152 | 178 |
| FTr | 44 tiros de campo (39–50) | 7,5 | 103 | 53 |
| TOV% | 81 usos (74–91) | 11 | 189 | 126 |
| TL% | 22 tiros libres (19–25) | 12 | 51 | 29 |
| STL% | 353 minutos (312–399) | 18 | 824 | 455 |
| 2P% | 65 tiros de 2 (56–74) | 19 | 151 | 118 |
| TS% | 162 posesiones de tiro (131–197) | 25 | 379 | 201 |
| eFG% | 159 tiros de campo (136–189) | 27 | 371 | 239 |
| 3P% | 206 triples (165–250) | 69 | 481 | 196 |

La lectura rápida va por grupos. El papel de un jugador (cuánto tira de tres, 3PAr; cuánto asiste, AST%; cuánto balón usa, USG%) se ve en uno o dos partidos. El rebote y los tapones, en tres. Las pérdidas (TOV%) y los tiros libres piden once o doce. Los robos y el tiro de dos, 18 o 19. La eficiencia global en el tiro (TS% y eFG%), unos 25, casi una temporada. El 3P%, 69: dos temporadas sin perderse ninguno. Las definiciones están en [el glosario](https://basketmatica.com/glosario/).

![Partidos que necesita cada métrica para llegar a una fiabilidad de 0,5 y de 0,7, de 0,8 partidos en el 3PAr a 69 en el 3P%](../../assets/blog/estabilizacion-metricas-acb/fig1_umbrales.png)

## Qué quiere decir que un dato sea fiable

Un porcentaje de triples mezcla dos cosas: lo buen tirador que es el jugador y la suerte que ha tenido con esos tiros. La fiabilidad es la parte de las diferencias entre jugadores que corresponde a lo primero. Va de 0 (todo es ruido) a 1 (todo es señal) y crece con la muestra:

$$
\text{Fiabilidad}(n) = \frac{n}{n + M}
$$

donde $n$ es la muestra del jugador y $M$, el umbral de cada métrica. Con $n = M$ sale 0,5: tanta señal como ruido.

El 0,5 tiene además un significado práctico. Es el punto en el que el dato de un jugador empieza a predecir mejor que decir, sin mirarlo, la media de la liga. Por debajo, quien no ha visto ni un partido y responde a todo «el 35,4%, la media» suele equivocarse menos que quien cita el porcentaje de triples de cada jugador.

## Cómo se ha medido

Uso las diez temporadas de liga regular de 2016/17 a 2025/26: 2.979 partidos y 1.301 jugadores. En cada métrica solo entran quienes jugaron al menos 10 partidos en la temporada y llegaron a un volumen mínimo, por ejemplo 30 triples, 50 tiros de campo o 150 minutos. Cuando hablo de los jugadores del estudio o del jugador típico, me refiero a ellos. Para cada jugador y temporada reparto sus partidos al azar en dos mitades y comparo. Lo que coincide entre ambas es señal, y lo que cambia, ruido. Lo repito 1.000 veces para que el resultado no dependa de un reparto afortunado.

Las reglas quedaron fijadas en el repositorio antes de calcular nada, y su historial lo muestra: métricas, volúmenes mínimos, criterio y hasta las conclusiones posibles para el 3P%. También probé el método con ligas simuladas en las que el umbral se conocía de antemano: repitiendo cada caso en 100 ligas, la mediana de lo estimado se desviaba menos de un 2%. Una sola medición tiene más margen, y por eso la tabla lleva intervalos.

Quedaba comprobar que la fórmula describe bien a la ACB. Los puntos del gráfico son correlaciones observadas entre grupos de partidos de un mismo jugador, y las líneas, lo que predice la fórmula. En el gráfico solo entran quienes jugaron 30 partidos o más, y las líneas usan una media que da más peso a quienes tienen menos muestra (en triples, 2,4 por partido, cuando la mediana es de tres). Por eso no cruzan el 0,5 exactamente donde dice la tabla.

![Fiabilidad de cinco métricas según los partidos jugados: AST% y DRB% suben muy rápido, TOV% y TS% a ritmo medio y el 3P% se queda en 0,28 con 34 partidos](../../assets/blog/estabilizacion-metricas-acb/fig2_curvas.png)

## El triple: 69 partidos para la mitad

El umbral del 3P% es de 206 triples intentados, con un intervalo de 165 a 250. Un jugador típico tira unos tres por partido, así que tardaría 69 partidos. En diez temporadas solo 19 veces un jugador ha llegado a esa cifra en una liga regular; el máximo son los 273 de Markus Howard en la 2023/24. Y aun él se quedó lejos de los 481 que pide una fiabilidad de 0,7.

La conclusión estaba escrita antes de ver el resultado, porque preparé una para cada desenlace: el porcentaje de triples solo llega a ser más señal que ruido en los jugadores que más tiran, y al final de la temporada.

Hay dos causas. La primera es que un triple se parece mucho a una moneda trucada: el ruido que he medido por tiro (0,224) es casi el de una moneda que cayera de cara el 35,4% de las veces (0,229). La segunda es que los tiradores de la ACB se parecen más de lo que sugiere la tabla de líderes. Descontado el azar, la desviación típica entre jugadores es de 3,3 puntos porcentuales. Cuando las diferencias reales son tan pequeñas, hacen falta muchos tiros para verlas.

El resto del tiro va por el mismo camino, con menos exageración. El TS% y el eFG% necesitan unos 25 partidos, y solo alrededor de la mitad de los jugadores del estudio (el 56% y el 50%) llega a su umbral en una temporada. El tiro libre es la excepción: bastan 22 intentos, porque entre un buen y un mal lanzador hay mucha más distancia, 9,2 puntos de desviación típica.

La buena noticia para el triple es que las temporadas se pueden sumar. La señal de un jugador se conserva casi entera de un año al siguiente, de modo que tres cursos con 80 triples cada uno dicen más que uno solo. Sumando las diez temporadas, llegan al umbral 236 jugadores, no los 15 que lo consiguen en una sola.

## Los 750 triples de la NBA

La cifra que más se repite sobre este tema es que el 3P% se estabiliza a los 750 triples. Viene de [un artículo de Darryl Blackport de 2014](https://fansided.com/2014/08/29/long-take-three-point-shooting-stabilize), con siete temporadas de la NBA. Es un buen trabajo, y al citarlo se suelen perder dos detalles.

El primero es el listón. Blackport exige una fiabilidad de 0,7 y la describe como un reparto a medias entre habilidad y ruido, pero con esa definición de fiabilidad la mitad está en 0,5. Con la misma fórmula, sus 750 equivalen a unos 321 para llegar a 0,5. La comparación correcta con la ACB es 750 frente a 481, o 321 frente a 206.

El segundo es la liga. En la ACB hacen falta menos triples, lo que cuadra con una liga donde los tiradores son más distintos entre sí. No lo he contrastado: también cambian la época, los filtros y el método. Lo que sí se puede decir es que un umbral no viaja de una liga a otra sin medirlo.

## Pérdidas, uso y rebote: ojo con el puesto

El TOV% llega a su umbral con 81 usos, unos once partidos. A estas alturas de temporada, el de un jugador habitual ya dice algo. Al final de la temporada lo ha superado el 92% de los jugadores del estudio.

En rebote y asistencias todo parece resuelto enseguida: 1,4 partidos para el AST%, 2,8 para el ORB% y 3,4 para el DRB%. Pero parte de esa rapidez es engañosa. Que un pívot rebotea más que un base se ve en un cuarto, y para eso no hace falta una métrica. La pregunta interesante suele ser otra: si este pívot rebotea más que los demás pívots.

![Partidos hasta el umbral frente a toda la liga y frente a los jugadores del mismo puesto: el ORB% pasa de 2,8 a 10 partidos y el 2P% de 19 a 34](../../assets/blog/estabilizacion-metricas-acb/fig3_puesto.png)

Al comparar a cada jugador solo con los de su puesto, el ORB% pasa de tres a diez partidos, el DRB% de tres a nueve y el AST% de uno a cuatro. El 2P% sube de 19 a 34, la temporada entera, seguramente porque gran parte de la diferencia estaba en jugar cerca o lejos del aro. En cambio, el USG% y el 3P% apenas se mueven. En todos los puestos hay jugadores que acaparan balón y jugadores que apenas lo tocan, y el triple cuesta parecido de medir se compare con quien se compare.

## La prueba: predecir el resto de la temporada

Un umbral sirve si ayuda a predecir. Para cada temporada he calculado los umbrales con las otras nueve, y con los primeros diez partidos de cada jugador he predicho el resto de tres formas: con su dato tal cual, con la media de la liga y con un dato corregido que mezcla ambos según la fiabilidad.

$$
\text{Corregido} = \frac{n \cdot \text{dato} + M \cdot \text{media}}{n + M}
$$

![Error de predicción tras diez partidos: en siete métricas el dato en bruto falla más que la media de la liga, y el corregido mejora a ambos en las catorce](../../assets/blog/estabilizacion-metricas-acb/fig4_prediccion.png)

El corregido tuvo menos error que el dato en bruto en las catorce métricas. La regla fijada pedía ganar en al menos ocho de las diez temporadas, y la cumplen trece. La excepción es el 3PAr (siete de diez), que a los diez partidos casi no tiene nada que corregir. En el 3P%, la corrección reduce el error un 37%; en el TS%, un 27%.

Dos matices. En el 3P%, el corregido mejora a la media de la liga solo en un 2%: con diez partidos, el porcentaje de triples no aporta casi nada. Y en la mitad de las métricas, el dato en bruto predijo peor que la media, justo en las que el jugador típico aún no había llegado al umbral. Al ver ese patrón hice una comprobación que no estaba en las reglas previas: con cinco, diez y quince partidos, en las catorce métricas, el dato en bruto gana a la media solo cuando se ha superado el umbral. Se cumple en los 42 casos.

Los líderes del principio son el mejor ejemplo. En la 2016/17, Rafa Martínez llegó a la jornada 14 con 32 triples de 54, un 59,3%. Su dato corregido era un 39,7%. Desde ahí tiró un 38,2%. En el conjunto de los diez líderes, el corregido anunciaba un 39,1% y la realidad fue un 39,9%.

¿Y el líder de hoy? Sus 40 triples tienen una fiabilidad de 0,16. Su corregido es un 39,7%, y su nivel de esta temporada está, con un 90% de confianza, entre el 34,7% y el 44,6%.

## Qué cambia respecto a octubre

En octubre publiqué [un hilo sobre muestras pequeñas](https://x.com/basketmatica/status/2107791283087413412) con la 25/26. Decía que el rebote, las asistencias y el uso se leen con dos partidos. Se confirma en las asistencias y el uso; el rebote, separado aquí en ofensivo y defensivo, pide unos tres. También situaba el eFG% y el TS% entre 10 y 20 partidos, y ahora salen 27 y 25. Aquel análisis usaba una sola temporada y solo a quienes jugaron 30 partidos o más, que tiran más que el jugador típico. Del tiro libre no me atreví a decir nada; con diez temporadas, son 22 intentos, unos 12 partidos.

## Lo que estos umbrales no dicen

No son una frontera. Con 205 triples no se sabe nada distinto que con 207: la fiabilidad sube poco a poco, y 0,5 y 0,7 son convenciones.

Hablan de la liga en conjunto, no de cada jugador. Y se refieren al nivel de esa temporada, con ese papel y ese equipo: si un jugador cambia de papel o de equipo, su dato de octubre puede quedarse viejo por muy fiable que fuera. Los umbrales de 3PAr, USG% y AST%, que dependen del papel, suben entre un 25% y un 41% al comparar la primera mitad de la temporada con la segunda, en lugar de mitades al azar.

Tampoco distinguen tipos de tiro. Un 3P% bajo puede venir de tirar triples más difíciles, y esta métrica no lo ve.

De los datos, dos avisos. El umbral del 3P% va de 176 a 248 triples según cómo se filtren o se repartan los partidos, y en ningún caso cambia la conclusión. A una parte de los jugadores de la 25/26 les falta el puesto, así que no cuentan en esa columna.

## Recurso y código

Para no hacer las cuentas a mano, he preparado un Excel con una calculadora (escribes el dato y la muestra, y devuelve la fiabilidad, el valor corregido y su intervalo), la tabla completa de umbrales y las catorce métricas de los jugadores de la 26/27 hasta la jornada 14, ya corregidas. Es para los suscriptores de la newsletter de Basketmática. Si ya estás suscrito, lo tienes en el correo de esta edición. Si no, [suscríbete](https://basketmatica.beehiiv.com) y te llegará en el correo de bienvenida.

El código y los datos por jugador y partido son públicos: [repositorio en GitHub](https://github.com/Basketmatica/basketmatica-estabilizacion-metrica). Con `make analisis` se regeneran las cifras y figuras calculadas con los datos reales. Las reglas previas están en `docs/preregistro.md`, y la prueba con ligas simuladas, resumida en `docs/metodo.md`. Los datos proceden de acb.com.

Los umbrales ya funcionan también en el [generador de informes de la ACB](https://basketmatica.com/herramientas/generador-reportes-acb/): las cifras con fiabilidad inferior a 0,5 salen marcadas con un asterisco.

## Cierre

Antes de citar un dato conviene hacerse una pregunta: ¿cuántos intentos hay detrás? Si es un AST% o un USG%, unos pocos partidos valen. Si es un 3P%, ni la temporada completa suele bastar, y lo honesto es dar el corregido o esperar.
