---
title: "RAPM de la ACB: el +/- ajustado de cada jugador, puesto a prueba"
description: "RAPM de la ACB con diez temporadas de jugada a jugada. Predice mejor el margen futuro que el +/- bruto y el on/off, y su ranking trae intervalos."
pubDate: "2026-11-30T08:00:00.000Z"
category: "Análisis"
heroImage: "../../assets/blog/rapm-acb/hero.jpg"
heroAlt: "Silueta luminosa de un jugador botando el balón sobre una pista con diez jugadores, una matriz de quintetos a la izquierda y un gráfico de barras con intervalos de incertidumbre a la derecha, ilustrando el RAPM de la ACB"
draft: false
---

En las tres últimas temporadas, con Yankuba Sima en pista, su equipo superó al rival por 12,1 puntos cada 100 posesiones. Es una cifra de superestrella. Pero el +/- bruto atribuye al jugador todo lo que ocurre mientras está en pista: lo que hacen sus compañeros y lo que hacen los rivales. Una vez ajustado por quién le acompaña y quién tiene enfrente, el RAPM de Sima es +1,1 puntos por 100 posesiones, con un intervalo al 90% de −0,8 a +2,9. Compatible con un jugador normal.

Este artículo calcula el RAPM (*Regularized Adjusted Plus-Minus*) de la ACB. Antes de enseñar un ranking, la pregunta es si sirve para algo: ¿predice mejor que el +/- bruto? Con 1.993 partidos de prueba, sí, unas 1,7 veces mejor, pero en términos absolutos el efecto es pequeño y los intervalos de cada jugador son anchos. Las dos cosas son ciertas a la vez, y conviene tener presentes ambas.

Detrás hay un trabajo de datos que el resultado no deja ver: he reconstruido los quintetos de 2.763 partidos de diez temporadas y los he contrastado, jugador a jugador, con el boxscore oficial. Con ellos he ajustado el modelo y, sobre todo, lo he sometido a una prueba predictiva fuera de muestra contra tres alternativas.

## Del +/- al RAPM

El +/- de un jugador es la diferencia de puntos de su equipo mientras él está en pista. Es fácil de calcular y está en el boxscore, pero mezcla al jugador con su contexto. Si siempre juega con los mejores o contra los suplentes rivales, su +/- lo refleja sin que sea mérito suyo.

El *adjusted plus-minus* (APM) intenta separar ese efecto con una regresión. Cada tramo de partido en que no cambia ninguno de los diez jugadores en pista (un *stint*) es una observación. Para cada uno se plantea:

$$
y_s = \mu + h \cdot \text{local} + \sum_{j \,\in\, \text{ataque}} o_j + \sum_{k \,\in\, \text{defensa}} d_k + \varepsilon_s
$$

donde $y_s$ son los puntos por 100 posesiones del equipo que ataca, $h$ es la ventaja de campo, $o_j$ el efecto ofensivo de cada jugador de ataque y $d_k$ el efecto defensivo de cada jugador rival. El problema es que hay cientos de incógnitas y los jugadores de un mismo equipo aparecen juntos una y otra vez, así que la solución sin más es muy inestable.

El RAPM añade una penalización *ridge*: acerca todos los efectos a cero, y los aleja de él solo cuando los datos lo justifican. Los resultados se expresan en puntos por 100 posesiones respecto a un jugador medio de la liga, y el RAPM total es el ofensivo más el defensivo.

## Los datos

Uso el *play-by-play* que publica acb.com para las últimas diez temporadas de liga regular (desde 2016/17 a 2025/26). De cada partido se reconstruyen los quintetos a partir de titulares y cambios, y se contrasta con el boxscore oficial: los minutos de cada jugador deben coincidir con un margen de 30 segundos y el +/- debe coincidir exactamente, además del marcador final.

Es la parte que más tiempo ha llevado, y la que da sentido a todo lo demás. El *play-by-play* trae errores, y cada partido que pasa el filtro es uno cuyos quintetos reproducen el +/- oficial de todos sus jugadores. Por el camino detecté y corregí fallos propios de los datos. En la 2019/20, por ejemplo, los diez titulares de cada partido vienen marcados como locales y los eventos de inicio de periodo llegan antes que los titulares: corregirlo llevó la validación de esa temporada del 0% al 81%. También cuento los rebotes y las pérdidas de equipo, que el *play-by-play* trae sin jugador, y los tiros de campo y libres coinciden exactamente con el boxscore.

De 3.054 partidos descargados, 2.763 pasan la validación (90,5%). Los descartes son discrepancias de las propias fuentes, no un filtro por rendimiento. La cobertura es del 96% al 100% de la 2020/21 a la 2025/26, salvo la 2024/25 (87%), y del 75% al 87% de la 2016/17 a la 2019/20, con 43 partidos de la 2017/18 sin datos *play-by-play*. Las posesiones se estiman ![con la fórmula estándar](https://basketmatica.com/glosario/#posesiones-pos). Como dato, el ritmo de la liga ha subido de 74,3 posesiones por equipo y partido en la 2016/17 a 78,1 en la 2025/26.

## Cómo se ajusta

El modelo principal usa las tres últimas temporadas cerradas (2023/24 a 2025/26): 875 partidos, 590 jugadores y 28.936 *stints*. La fuerza de la penalización se elige por validación cruzada agrupada por partidos, entre cinco valores de 300 a 30.000. Gana 3.000, y la curva es bastante plana: la diferencia entre el mejor y el peor valor es de un 0,4% del error. A cada jugador se le sigue por su identificador, no por equipo, así que un traspaso no parte su historial.

El ajuste da 110,3 puntos por 100 posesiones de media de la liga y una ventaja de campo de +2,5. Los intervalos son percentiles al 90% de 1.000 remuestreos de partidos completos.

## La prueba: ¿predice?

Un ranking solo vale si lo que mide se repite. La prueba es predictiva y fuera de muestra: se estima cada valoración con las tres temporadas anteriores y se usa para predecir el margen de los *stints* de la temporada siguiente, como suma de la valoración de los cinco jugadores locales menos la de los cinco visitantes. Los jugadores sin historial valen cero. La métrica es el r² entre el margen predicho y el real, ponderado por posesiones, que no depende de la escala. Así compiten en igualdad el RAPM, el +/- bruto, el on/off y el APM sin apenas regularizar (λ = 1). Se evalúa en siete temporadas de prueba, de la 2019/20 a la 2025/26: 1.993 partidos. Es una prueba exigente: ninguna valoración ha visto los partidos que predice, y las cuatro compiten con los mismos datos y la misma métrica.

![r² fuera de muestra de cada valoración con su intervalo al 90%: RAPM 0,46%, +/- bruto 0,26%, APM 0,14% y on/off 0,03%](../../assets/blog/rapm-acb/fig1_validacion.png)

El RAPM obtiene un r² del 0,46%, frente al 0,26% del +/- bruto, el 0,14% del APM y el 0,03% del on/off. La diferencia con el +/- bruto es de +0,19 puntos porcentuales, con un intervalo al 90% de +0,14 a +0,25, y ninguno de los tres intervalos de diferencia con las otras valoraciones incluye el cero. Entrenando con una sola temporada previa en lugar de tres, el orden es el mismo.

Por temporada, el RAPM supera al +/- bruto en las siete, pero no con la misma claridad:

![r² del RAPM y del +/- bruto en cada una de las siete temporadas de prueba](../../assets/blog/rapm-acb/fig2_temporadas.png)

En la 2021/22 y la 2022/23 la diferencia es de unas milésimas. Donde más se nota es en la 2020/21, con diferencia, y luego en la 2025/26 y la 2019/20.

Los números absolutos son pequeños, y hay que decirlo. Un *stint* dura de media 64 segundos (mediana: 51), unas dos posesiones por equipo, y el margen en un tramo así es casi todo azar. Además, en el 94% de los *stints* de prueba hay al menos un jugador sin historial en el entrenamiento, para el que no hay predicción. Lo que se compara es qué valoración extrae más de esa señal sobre los mismos datos, no cuánto explica del total. Y el intervalo solo remuestrea los partidos de prueba: no recoge la incertidumbre de la estimación con los datos de entrenamiento.

## El ranking

Con el modelo validado, el ranking de las tres últimas temporadas. Solo entran jugadores con al menos 1.500 posesiones: 160, con una mediana de 2.509.

![Los 20 mejores RAPM de la ACB 2023/24-2025/26 con su intervalo al 90%: Juani Marcos 7,3, Matt Costello 7,1, Edy Tavares 6,9, Tyler Kalinoski 6,8](../../assets/blog/rapm-acb/fig3_ranking.png)

Arriba están Juani Marcos (+7,3), Matt Costello (+7,1), Edy Tavares (+6,9), Tyler Kalinoski (+6,8), Kameron Taylor (+5,6) y Facu Campazzo (+5,3). Pero conviene leer el ranking con tres cautelas.

La primera es la anchura. El intervalo al 90% mide de media 4,4 puntos, y solo 49 de los 160 jugadores (37 por encima de la media y 12 por debajo) se separan de cero. Para la mayoría, el dato correcto es que no se distingue de un jugador medio. La segunda es la selección: los veinte primeros tienen todos el intervalo fuera de cero, pero al escoger a los mejores se escogen también a los que han tenido más suerte en la estimación, y ese intervalo no lo corrige. La tercera son los compañeros: 16 de los 20 primeros tienen como último equipo uno de estos cinco: Valencia, Unicaja, Real Madrid, Tenerife y Barça. Cuando varios jugadores comparten pista casi siempre, el modelo no puede repartir el mérito con precisión.

![+/- bruto frente a RAPM de cada jugador: correlación 0,87, con Sima, Kravish, López-Arostegui y Barreiro lejos de la recta](../../assets/blog/rapm-acb/fig4_pm_vs_rapm.png)

Si el RAPM fuera redundante, coincidiría con el +/- bruto. La correlación entre ambos es de 0,87, así que coinciden en lo grueso y discrepan en los casos concretos. Sima pasa de +12,1 a +1,1. David Kravish, de +6,2 a −0,3, con un on/off de −6,6. Tryggvi Hlinason es un caso distinto: su +/- bruto es de solo +3,3 y su RAPM de +3,7 (intervalo de +1,4 a +6,1), pero su on/off es de +14,1. Tres medidas, tres lecturas del mismo jugador. En el extremo, Jonathan Barreiro cierra la lista con −5,4 (−7,5 a −3,2), con un +/- bruto de −6,5.

![RAPM ofensivo frente a defensivo de cada jugador](../../assets/blog/rapm-acb/fig5_ataque_defensa.png)

Separar ataque y defensa da información adicional. La correlación entre ambos efectos es de solo 0,18. Edy Tavares destaca por la defensa (+4,5), y Marcelinho Huertas por el ataque (+4,4) con una defensa de −1,1. Cada componente tiene un intervalo al 90% de unos tres puntos de anchura, así que también conviene leerlos con prudencia.

## Lo que el RAPM no dice

No dice quién es mejor jugador, sino cuánto ha cambiado el margen del equipo con él en pista, ya descontados compañeros y rivales, en estas tres temporadas. No distingue un papel de un talento: un jugador cuyo entrenador lo usa en los momentos difíciles no se corrige por eso. No separa a quienes juegan siempre juntos. Supone que el efecto de cada jugador es constante en tres temporadas, aunque haya lesiones o cambios de rol. Y la penalización ridge sesga todos los valores hacia cero, también los de los mejores.

Los límites de los datos son estos. El 9,5% de los partidos queda fuera por no cuadrar con el boxscore. Las posesiones son una estimación. El r² es bajo porque la unidad, el *stint*, es muy corta. Y la prueba predictiva compara valoraciones entre sí, no demuestra que el RAPM mida el impacto causal de un jugador.

## Recurso y código

El código es público y reproducible, con los *stints* derivados incluidos: [repositorio en GitHub](https://github.com/Basketmatica/basketmatica-rapm-acb). El jugada a jugada en bruto no se redistribuye. Todo el proceso está en el repositorio, desde la descarga hasta la última figura: la reconstrucción y validación de los quintetos, el modelo, los intervalos y la prueba predictiva. Con `make analisis` se regeneran todas las tablas y figuras de este artículo en unos dos minutos, con una semilla fija, y dos ejecuciones dan resultados idénticos. Los datos proceden de acb.com.

## Cierre

El RAPM de la ACB funciona: en siete temporadas de prueba predice el margen futuro mejor que el +/- bruto, aunque con una ventaja moderada. Detrás hay diez temporadas de jugada a jugada reconstruidas y validadas partido a partido, un modelo probado fuera de muestra contra tres alternativas en 1.993 partidos, un intervalo para cada cifra y todo el código abierto para quien quiera comprobarlo. El ranking es una lectura útil si se mira con sus intervalos, y engañosa si se mira sin ellos.
