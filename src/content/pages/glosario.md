---
title: "Glosario de Basketball Analytics"
description: "Definiciones y fórmulas de las métricas y conceptos clave del análisis moderno del baloncesto, con enlaces a los hilos donde se aplican."
heroImage: "../../assets/pages/glosario/glosario-basketball-analytics.webp"
heroAlt: "Balón de baloncesto rodeado de gráficos y métricas como eFG %, TS %, USG %, PER y ORTG/DRTG"
---

¡Bienvenido al Glosario de Basketball Analytics! Este recurso está diseñado para ayudarte a descubrir y entender las métricas y conceptos clave que están transformando el análisis del baloncesto moderno. Aquí encontrarás definiciones claras y ejemplos prácticos de las estadísticas avanzadas más utilizadas por analistas, entrenadores y aficionados de todo el mundo.

Este glosario se actualiza regularmente con nuevos términos que vamos explorando en nuestros hilos de X y artículos. Puedes acceder a mi cuenta de X pulsando [aquí](https://x.com/basketmatica). Ya seas un principiante en el análisis de datos aplicado al baloncesto, un experto buscando afinar tus conocimientos o simplemente un amante de este deporte, este glosario es tu punto de referencia. ¡Espero que encuentres esta herramienta útil y educativa! Te dejo un índice con buscador para que encuentres el término que estás buscando fácilmente.

### Notación de las fórmulas

Todas las fórmulas usan las mismas siglas, las habituales en Basketball Reference y NBA.com. Los porcentajes (métricas cuyo nombre termina en %) se expresan de 0 a 100, y los ratios (2PR, 3PR, FTR, PPA) como cociente.

| Sigla | Significado |
| --- | --- |
| FGA / FGM | Tiros de campo intentados / convertidos |
| 2PA / 3PA / 3PM | Tiros de 2 intentados / tiros de 3 intentados / triples convertidos |
| FTA / FTM | Tiros libres intentados / convertidos |
| ORB / DRB / REB | Rebotes ofensivos / defensivos / totales |
| AST / STL / BLK | Asistencias / robos / tapones realizados |
| BLKA | Tapones recibidos |
| TOV | Pérdidas de balón |
| PF / FD | Faltas personales cometidas / recibidas |
| PTS | Puntos |
| MP | Minutos jugados por el jugador |
| PJ | Partidos jugados |
| POS | Posesiones |
| DFGM / DFGA | Tiros anotados / intentados por el rival con el jugador como defensor más cercano |
| Subíndice <sub>eq</sub> | Valor del equipo (por ejemplo, MP<sub>eq</sub> son los minutos totales del equipo, la suma de los cinco jugadores en pista, de modo que MP<sub>eq</sub>/5 equivale a los minutos de un jugador que jugase todo el partido) |
| Subíndice <sub>riv</sub> | Valor del equipo rival |
| Subíndice *ast* / *uast* | Solo los tiros convertidos con asistencia / sin asistencia |

Sobre el multiplicador de los tiros libres: en la fórmula de POS se usa 0,4 y en TS%, TOV% y USG% se usa 0,44. Son dos aproximaciones distintas de cuántos tiros libres cierran una posesión (0,44 es el valor calibrado que usan Basketball Reference y NBA.com para las métricas de jugador; el 0,4 de POS tiene su [hilo explicativo](https://x.com/basketmatica/status/1948051932029001903)).

#### 2 Point Percentage (2P%)

**Definición:** Porcentaje de tiros de 2 puntos que convierte un jugador o equipo.

**Fórmula:**

$$
\mathrm{2P\%} = 100 \times \frac{\FGM - \threePM}{\twoPA}
$$

**Es útil para:** Medir el acierto dentro de la línea de tres sin mezclarlo con el triple. En la ACB hacen falta unos 65 tiros de 2 para que diga más del jugador que del azar.

[**Ampliación/Aplicación**](/2026/12/30/estabilizacion-metricas-acb/)

#### 2 Point Rate (2PR)

**Definición:** Mide la proporción de tiros de 2 puntos respecto al total de tiros de campo intentados por un jugador o equipo.

**Fórmula:**

$$
\mathrm{2PR} = \frac{\twoPA}{\FGA}
$$

**Es útil para:** Evaluar el enfoque ofensivo de un jugador o equipo, especialmente en comparación con su tendencia a lanzar desde el perímetro.

[**Ampliación/Aplicación**](/2024/06/13/como-se-corono-lebron-james-como-maximo-anotador-de-la-historia/#:~:text=Ratios%3A,de%2010%20temporadas\).)

#### 3 Point Percentage (3P%)

**Definición:** Porcentaje de triples que convierte un jugador o equipo.

**Fórmula:**

$$
\mathrm{3P\%} = 100 \times \frac{\threePM}{\threePA}
$$

**Es útil para:** Medir el acierto desde la línea de tres. Es de las métricas más ruidosas: en la ACB hacen falta unos 206 triples para que pesen más las diferencias entre jugadores que el azar.

[**Ampliación/Aplicación**](/2026/12/30/estabilizacion-metricas-acb/)

#### 3 Point Rate (3PR)

**Definición:** Mide la proporción de tiros de 3 puntos respecto al total de tiros de campo intentados por un jugador o equipo. También se escribe 3PAr (*3-Point Attempt Rate*).

**Fórmula:**

$$
\mathrm{3PR} = \frac{\threePA}{\FGA}
$$

**Es útil para:** Analizar la dependencia de un jugador o equipo en los tiros de larga distancia y su estrategia ofensiva.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1818345457757688107)

#### Adjusted Plus-Minus (APM)

**Definición:** Ajusta el Plus-Minus básico al considerar la calidad de los compañeros de equipo y oponentes, usando modelos estadísticos (regresiones) para aislar el impacto individual de un jugador.

**Es útil para:** Medir el valor verdadero de un jugador más allá de su entorno, proporcionando una evaluación más justa de su impacto en el juego. Es la base sobre la que se construye el Real Plus-Minus (RPM), que además incorpora información del boxscore.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1828039347926335824)

#### Assist Percentage (AST%)

**Definición:** Estima el porcentaje de tiros de campo convertidos por sus compañeros, mientras el jugador está en pista, que provienen de una asistencia suya.

**Fórmula:**

$$
\mathrm{AST\%} = 100 \times \frac{\AST}{\left(\dfrac{\MP}{\MP_{eq}/5}\right) \times \FGM_{eq} - \FGM}
$$

**Es útil para:** Evaluar la capacidad de un jugador para crear oportunidades de anotación para sus compañeros, reflejando su rol en la distribución del juego. En un equipo, la fórmula se simplifica a AST/FGM del equipo, que coincide con el FGM %AST. Tiene dos límites: depende de que el compañero enceste y deja fuera a quien atrae ayudas sin dar el último pase (lo que intenta cubrir el Box Creation).

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1818345462295908558)

#### Block Percentage (BLK%)

**Definición:** Estima el porcentaje de intentos de tiro de 2 puntos del equipo rival que un jugador bloquea mientras está en cancha. Se ajusta en función de los minutos jugados y del volumen de tiros de 2 intentados por los oponentes (los triples se excluyen porque rara vez se taponan) para proporcionar una medición relativa del impacto en protección del aro.

**Fórmula:**

$$
\mathrm{BLK\%} = 100 \times \frac{\BLK \times (\MP_{eq}/5)}{\MP \times (\FGA_{riv} - \threePA_{riv})}
$$

**Es útil para:** Evaluar la capacidad de un jugador como protector del aro más allá del número total de tapones. Permite comparar jugadores con diferentes roles y tiempos de juego, identificando a aquellos que realmente disuaden intentos de tiro cerca del aro.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1903766101458129336)

#### Bottom Up Metrics

**Definición:** Métricas que se centran en la producción individual de un jugador, como la valoración (VAL).

**Es útil para:** Analizar el rendimiento individual de un jugador de manera aislada, sin considerar el contexto del equipo.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1816082554312609954)

#### Box Creation

**Definición:** Métrica desarrollada por Ben Taylor (Thinking Basketball) que estima cuántos tiros abiertos genera un jugador para sus compañeros por cada 100 posesiones. Es una estimación basada en el boxscore: a partir de las asistencias, el volumen anotador y la amenaza en el tiro exterior, una regresión aproxima la creación que el jugador produce, dé o no el último pase.

**Es útil para:** Cubrir los dos puntos ciegos del AST%: no depende de que el compañero enceste y reconoce al jugador que atrae ayudas aunque no dé la asistencia. Es la pieza que convierte el USG% en Offensive Load. Al ser una estimación, conviene leerla como orden de magnitud y no como un recuento exacto.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2014770253348110381)

#### Consistencia y suelo

**Definición:** Dos formas de medir la regularidad de un equipo a partir de su Net Rating partido a partido. La consistencia es la desviación típica de esos Net Rating: cuánto se aleja cada noche del nivel medio del equipo. El suelo es su peor partido.

**Fórmula:**

$$
\text{Consistencia} = \sigma\left(\mathrm{NetRtg}_1, \dots, \mathrm{NetRtg}_n\right)
$$

$$
\text{Suelo} = \min_k \, \mathrm{NetRtg}_k
$$

donde $\mathrm{NetRtg}_k$ es el Net Rating del equipo en el partido $k$ y $n$, los partidos jugados.

**Es útil para:** Distinguir equipos estables de equipos imprevisibles con el mismo nivel medio. La desviación típica tiene un punto ciego: es simétrica y castiga igual una paliza a favor que una en contra. Tras siete jornadas de la ACB 2026/27, Manresa (1-6, desviación de 14,8) salía más regular que el Real Madrid (7-0, 17,1), cuyos picos de +41 y +46 inflaban la cifra. El suelo lo corrige: el Madrid no había bajado de +2 en ningún partido. Regularidad no es fiabilidad: la primera mide la dispersión; la segunda, el suelo. Con pocos partidos, la desviación todavía mezcla estilo y ruido de muestra.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2119701834919207314)

#### Creation-Adjusted Turnover Percentage (cTOV%)

**Definición:** Reformulación del TOV% que divide las pérdidas entre el Offensive Load en lugar de entre las posesiones que el jugador finaliza. Así, las pérdidas se reparten sobre todo lo que el jugador hace en ataque, incluida la creación para otros.

**Fórmula:**

$$
\mathrm{cTOV\%} = 100 \times \frac{\TOV}{\text{Offensive Load}}
$$

con las pérdidas expresadas, como el Offensive Load, por cada 100 posesiones.

**Es útil para:** Comparar la seguridad con el balón de creadores y anotadores sin castigar a quien crea mucho y tira poco. En 2004-05, Steve Nash tuvo un TOV% del 20,3%, frente al 8,9%-12,7% de Carmelo Anthony en su mejor etapa; con el cTOV%, los dos quedan parecidos.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2117949325255102509)

#### Defensive Field Goal Percentage (DFG%)

**Definición:** Mide el porcentaje de tiros que el rival convierte cuando un jugador es su defensor más cercano. No cuenta cuántos tiros tapona, sino cuánto degrada la eficiencia del rival en los lanzamientos que defiende. El dato lo genera el tracking óptico, que asigna un único defensor a cada tiro según la proximidad en el momento del lanzamiento, por lo que es un *proxy* (en esquemas de ayudas o cambios puede atribuir el tiro a quien rotaba y no al responsable real de la cobertura).

**Fórmula:**

$$
\mathrm{DFG\%} = 100 \times \frac{\DFGM}{\DFGA}
$$

**Es útil para:** Evaluar el impacto defensivo individual al contestar tiros, algo que el boxscore tradicional no recoge. Debe leerse segmentado por distancia (protección de aro vs. cierre perimetral) y, sobre todo, mediante el DIFF%: la diferencia entre el porcentaje real del rival y la media de la liga en esa zona. El número bruto engaña —un pívot siempre tendrá un DFG% más alto que un base por defender tiros cercanos al aro— y tampoco captura la disuasión, los tiros que el rival decide no intentar.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2062429183570239647)

#### Defensive Box Plus-Minus (DBPM)

**Definición:** Métrica complementaria al OBPM que estima el impacto defensivo de un jugador por cada 100 posesiones del equipo, respecto a un jugador promedio de la liga (0 = promedio). Es una métrica basada en el boxscore, creada por Daniel Myers y publicada por Basketball Reference. A diferencia del OBPM, el DBPM depende más del contexto del equipo, ya que las estadísticas individuales defensivas son más limitadas y menos representativas del impacto real.

**Es útil para:** Tener una referencia aproximada del impacto defensivo de un jugador en comparación con el promedio de la liga. Aunque menos precisa que su contraparte ofensiva, ayuda a detectar tendencias y comparar aportes defensivos entre jugadores con roles distintos.

#### Defensive Rating (DefRtg)

**Definición:** Mide la cantidad de puntos permitidos cada 100 posesiones. En un equipo se calcula con todos sus partidos; en un jugador, con las posesiones del equipo mientras él está en pista (es el DefRtg *de pista*, el que muestra, por ejemplo, NBA.com). No hay que confundirlo con el DRtg individual de Dean Oliver, el que publica Basketball Reference, que estima los puntos que permite el propio jugador a partir de su rebote defensivo, robos, tapones y faltas, y que parte del DefRtg de su equipo.

**Fórmula:** ([Explicación de por qué se pondera a 100 posesiones](https://x.com/basketmatica/status/1869867724874129710))

$$
\mathrm{DefRtg} = 100 \times \frac{\PTS_{riv}}{\POS_{riv}}
$$

**Es útil para:** Medir la defensa de un equipo o de un quinteto. Con una muestra suficiente es la referencia básica para saber cuánto anota el rival, y al medirse cada 100 posesiones permite comparar equipos con ritmos distintos; junto con el OffRtg, da el NetRtg. En un jugador hay que leerlo con cuidado: recoge la defensa de los cinco que están en pista, la calidad de los rivales y el acierto del rival en el triple, que el defensor apenas controla, y con pocas posesiones oscila mucho. Por eso conviene compararlo con el DefRtg de su equipo y no con el de la liga, y mirar con quién juega y cuántas posesiones acumula. El DRtg de Oliver tampoco resuelve el problema: premia al que rebotea, roba o tapona y no ve la defensa sin balón. Para estimar el impacto defensivo individual encajan mejor el RAPM defensivo, el DBPM o, en la defensa del tiro, el DFG%.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2125567837389332892)

#### Defensive Rebound Percentage (DRB%)

**Definición:** Determina el porcentaje de rebotes defensivos disponibles que un jugador o equipo captura. Los rebotes defensivos disponibles son los que captura el equipo más los rebotes ofensivos del rival.

**Fórmula:**

$$
\mathrm{DRB\%} = 100 \times \frac{\DRB \times (\MP_{eq}/5)}{\MP \times (\DRB_{eq} + \ORB_{riv})}
$$

**Es útil para:** Evaluar la capacidad de un jugador o equipo para asegurar posesiones después de que el oponente falle un tiro. En un equipo, la fórmula se simplifica a DRB<sub>eq</sub> / (DRB<sub>eq</sub> + ORB<sub>riv</sub>).

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359563503857952)

#### Defensive Turnover Percentage (DTOV%)

**Definición:** Mide el porcentaje de posesiones del equipo rival que terminan en pérdida de balón. Es el TOV% del rival y se aplica a equipos, ya que el boxscore no permite separar qué pérdidas son provocadas por la defensa y cuáles son errores del atacante.

**Fórmula:**

$$
\mathrm{DTOV\%} = 100 \times \frac{\TOV_{riv}}{\FGA_{riv} + 0{,}44 \times \FTA_{riv} + \TOV_{riv}}
$$

**Es útil para:** Evaluar la efectividad defensiva de un equipo en términos de generar pérdidas de balón del rival.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359563503857952)

#### Dieta de tiro

**Definición:** Reparto de los tiros de campo de un jugador o equipo por zonas de la pista: junto al aro, resto de la pintura, media distancia, triple de esquina y resto de triples. Se combina con los puntos por tiro de cada zona (su porcentaje de acierto por el valor del tiro) para saber cuánto rinde esa forma de tirar.

**Fórmula:**

$$
\mathrm{PPT}_z = v_z \times \frac{\FGM_z}{\FGA_z}
$$

$$
\mathrm{PPT} = \sum_z \frac{\FGA_z}{\FGA} \times \mathrm{PPT}_z
$$

donde $z$ es cada zona, $v_z$ el valor del tiro (2 o 3) y $\FGA_z/\FGA$ el peso de la zona en la dieta. A diferencia del PPA, los puntos por tiro no cuentan los tiros libres.

**Es útil para:** Explicar la eficiencia de un equipo por la calidad de sus tiros y no solo por su puntería. En la ACB 2025-26, un tiro junto al aro rindió 1,41 puntos; un triple de esquina, 1,16; el resto de triples, 1,03, y la media distancia, 0,76. La fórmula separa un cambio de puntos por tiro en dieta (dónde se tira) y puntería (cuánto se mete en cada zona): basta con calcular la dieta de hoy con el acierto de antes. Entre 2016-17 y 2025-26, la ACB pasó de 1,057 a 1,083 puntos por tiro; con la puntería de 2016-17 y la dieta de 2025-26 habría hecho 1,089, así que toda la mejora salió de cambiar media distancia (del 13,7% al 9,4% de los tiros) por triple de esquina. Las medias de la liga no valen para cada tirador: hay especialistas que sacan más de la media distancia que de un triple medio.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2130996500855664962)

#### Dunk Score

**Definición:** Métrica desarrollada por NBA Stats basada en IA y datos de tracking que mide la calidad de un mate realizado por un jugador durante un partido o temporada.

**Es útil para:** Evaluar de manera objetiva la calidad de un mate, enriqueciendo las narrativas alrededor del juego y desglosando una acción tan compleja como es un mate en parámetros analizables (salto, estilo, potencia y contexto de los defensores).

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1863192053871444032)

#### Effective Field Goal Percentage (eFG%)

**Definición:** Mide la eficiencia en el tiro de un jugador o equipo, dando mayor peso a los tiros de tres puntos debido a su mayor valor.

**Fórmula:**

$$
\mathrm{eFG\%} = 100 \times \frac{\FGM + 0{,}5 \times \threePM}{\FGA}
$$

**Es útil para:** Comparar la eficiencia de tiro considerando el valor adicional de los triples, ofreciendo una evaluación más precisa que el porcentaje de tiro simple.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359544394420729)

#### Eight Factors

**Definición:** Expansión de los Four Factors de Dean Oliver, añadiendo las contrapartes defensivas de cada factor. Incluye Effective Field Goal Percentage (eFG%), eFG% del rival, Free Throw Rate (FTR), FTR del rival, Offensive Rebound Percentage (ORB%), Defensive Rebound Percentage (DRB%), Turnover Percentage (TOV%) y Defensive Turnover Percentage (DTOV%).

**Es útil para:** Evaluar de manera integral el rendimiento de un equipo, considerando tanto su ataque como su defensa.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359563503857952)

#### Expected Wins

**Definición:** Estima cuántas victorias merece un equipo según los puntos que anota y encaja, sin mirar cómo se repartieron entre partidos. Parte de una idea de Bill James en el béisbol, que Daryl Morey llevó al baloncesto. La diferencia entre las victorias reales y las esperadas es el desvío.

**Fórmula:**

$$
\%\mathrm{V}_{esp} = \frac{\PTS^{k}}{\PTS^{k} + \PTS_{riv}^{k}}
$$

$$
\mathrm{V}_{esp} = \mathrm{PJ} \times \%\mathrm{V}_{esp}
$$

donde PTS y PTS<sub>riv</sub> son los puntos a favor y en contra en la temporada, PJ los partidos jugados y k un exponente que depende de la competición. En béisbol ronda 2 y en la NBA se suele usar 14. Calibrado con ocho temporadas de la ACB, el valor que mejor ajusta es 10,7: cada partido tiene muchas posesiones y una ventaja pequeña de puntos se traduce en muchas victorias. Con una sola temporada el ajuste oscila (en la ACB 2025/26, los valores entre 11 y 12 daban el menor error), y por eso en los hilos de una temporada concreta se usa un k algo distinto.

**Es útil para:** Separar el nivel de un equipo de la suerte en los partidos igualados. En la ACB, el desvío no se repite de una temporada a la siguiente (r = 0,05 en 99 pares de temporadas), así que un equipo que gana muy por encima de sus puntos tiende a acercarse a ellos el año siguiente.

[**Ampliación/Aplicación**](/2026/10/29/expectativa-pitagorica-acb/)

#### FGM %AST

**Definición:** Mide la proporción de los tiros de campo anotados que provienen de una asistencia.

**Fórmula:**

$$
\mathrm{FGM\ \%AST} = \frac{\FGM_{ast}}{\FGM}
$$

**Es útil para:** Medir cuánto del ataque de un jugador o equipo depende de la creación colectiva y del movimiento de balón. Un valor alto suele indicar buen juego en equipo y circulación de balón efectiva.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1934224789121499286)

#### FGM %UAST

**Definición:** Mide la proporción de los tiros de campo anotados que fueron generados sin asistencia.

**Fórmula:**

$$
\mathrm{FGM\ \%UAST} = \frac{\FGM_{uast}}{\FGM} = 1 - \mathrm{FGM\ \%AST}
$$

**Es útil para:** Evaluar la capacidad de creación individual de un jugador o equipo. Un valor alto refleja mayor volumen de jugadas de uno contra uno, creación propia o situaciones de aclarado (ISO).

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1934224789121499286)

#### Fiabilidad y umbral de muestra

**Definición:** Parte de las diferencias que se ven entre jugadores en una métrica que corresponde a diferencias reales y no al azar. Va de 0 a 1 y crece con la muestra. El umbral (M) es la muestra con la que llega a 0,5: tanta señal como ruido.

**Fórmula:**

$$
\text{Fiabilidad}(n) = \frac{n}{n + M}
$$

$$
\text{Dato corregido} = \frac{n \cdot \text{dato} + M \cdot \text{media}}{n + M}
$$

donde $n$ es la muestra del jugador (tiros, usos o minutos), $M$ el umbral de la métrica y «media», la de la liga.

**Es útil para:** Saber si un dato ya dice algo del jugador. Por debajo de 0,5, la media de la liga suele predecir mejor que el propio dato. En la ACB, con diez temporadas, el umbral es de 28 minutos en el AST%, 81 usos en el TOV%, 162 posesiones de tiro en el TS% y 206 triples en el 3P%. Cambia de una liga a otra y al comparar solo a jugadores del mismo puesto.

[**Ampliación/Aplicación**](/2026/12/30/estabilizacion-metricas-acb/)

#### Forma

**Definición:** Nivel reciente de un equipo, medido como su Net Rating medio en una ventana móvil de las últimas jornadas (en Basketmática, cinco) y comparado con el de toda la temporada.

**Fórmula:**

$$
\text{Forma} = \frac{1}{5}\sum_{k=n-4}^{n} \mathrm{NetRtg}_k
$$

donde $\mathrm{NetRtg}_k$ es el Net Rating del equipo en la jornada $k$ y $n$, la última jornada jugada.

**Es útil para:** Separar la foto acumulada de la clasificación de la tendencia. El tamaño de la ventana es un equilibrio: un partido es una noche y toda la temporada ya no es la forma. Tras trece jornadas de la Euroliga 2026/27, Anadolu Efes era 12º en Net Rating de temporada (+0,1) y 1º en las últimas cinco (+11,7); Panathinaikos, 2º y 12º. Con cinco partidos la muestra es corta, así que conviene mirar también contra quién se jugaron.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2124050492863246374)

#### Four Factors

**Definición:** Concepto creado por Dean Oliver que engloba cuatro métricas clave que tienen una alta correlación con la victoria en un juego: Effective Field Goal Percentage (40%), Turnover Percentage (25%), Offensive Rebound Percentage (20%) y Free Throw Rate (15%). Entre paréntesis figuran los pesos aproximados que Dean Oliver asignaba a cada factor.

**Es útil para:** Analizar las áreas críticas que determinan el éxito de un equipo en un partido.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359535561216002)

#### Free Throw Percentage (TL%)

**Definición:** Porcentaje de tiros libres convertidos. En las fuentes en inglés aparece como FT%.

**Fórmula:**

$$
\mathrm{TL\%} = 100 \times \frac{\FTM}{\FTA}
$$

**Es útil para:** Medir el acierto desde la línea de tiros libres. Se estabiliza pronto: en la ACB bastan unos 22 intentos.

[**Ampliación/Aplicación**](/2026/12/30/estabilizacion-metricas-acb/)

#### Free Throw Rate (FTR)

**Definición:** Calcula la frecuencia con la que un jugador o equipo va a la línea de tiros libres en relación con los tiros de campo intentados.

**Fórmula:**

$$
\mathrm{FTR} = \frac{\FTA}{\FGA}
$$

**Es útil para:** Evaluar la capacidad de un jugador o equipo para generar oportunidades en la línea de tiros libres, lo que puede ser clave en partidos apretados. Nota: en los Four Factors, Dean Oliver usa los tiros libres convertidos (FTM/FGA) en lugar de los intentados.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359551227113715)

#### Home-Court Advantage (HCA)

**Definición:** También llamado factor cancha, es la ventaja de jugar en casa. En una liga se mide con el margen medio del equipo local en todos los partidos.

**Fórmula:**

$$
\mathrm{HCA} = \frac{1}{N}\sum_{p=1}^{N} \left(\PTS_{loc,p} - \PTS_{vis,p}\right)
$$

donde $N$ es el número de partidos de la liga y los subíndices *loc* y *vis* indican el equipo local y el visitante de cada partido $p$.

**Es útil para:** Poner en contexto los récords en casa y fuera. En la Euroliga 2026/27, tras quince jornadas, el local ganaba el 52,7% de los partidos, por +2,8 puntos de media. En un equipo, la diferencia entre su margen en casa y fuera cuenta el factor cancha dos veces (lo gana en su pista y lo cede en la ajena), así que lo esperado es el doble del de la liga (+5,6). Con 7 u 8 partidos por lado, el azar ya separa mucho a los equipos: para saber si una cancha pesa de verdad hay que comparar con la dispersión que da el azar, barajando qué partidos se jugaron en casa (test de permutación). Fenerbahce, 8-0 en casa y 2-5 fuera, tenía una diferencia de +23,4, cuatro veces la esperada. Esa diferencia no corrige por calendario: los rivales de casa y de fuera no son los mismos.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2129118520306754009)

#### Net Rating (NetRtg)

**Definición:** Métrica que mide la diferencia entre los puntos anotados y los puntos recibidos por cada 100 posesiones.

**Fórmula:**

$$
\mathrm{NetRtg} = \mathrm{OffRtg} - \mathrm{DefRtg}
$$

**Es útil para:** Evaluar de forma integral el rendimiento de un equipo (o de un jugador o alineación, mientras están en pista), combinando su eficiencia ofensiva y defensiva en una sola métrica. Al estar normalizada por 100 posesiones, permite comparar fácilmente equipos con diferentes ritmos de juego. Se puede partir en el aporte del ataque y el de la defensa (Relative Ratings) y conviene leerlo junto a la calidad de los rivales (SOS); con un solo partido y un margen corto, el error al estimar las posesiones puede pesar más que la diferencia real.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1918994269546656114)

#### Offensive Box Plus-Minus (OBPM)

**Definición:** Métrica desarrollada por Daniel Myers y publicada por Basketball Reference que estima la contribución ofensiva de un jugador por cada 100 posesiones del equipo, respecto a un jugador promedio de la liga (0 = promedio). Es una métrica basada en el boxscore: convierte estadísticas individuales (puntos, asistencias, pérdidas, etc.) en una estimación del impacto, mediante una regresión calibrada contra métricas de impacto en pista, y la ajusta por el contexto del equipo y el ritmo de juego.

**Es útil para:** Cuantificar el impacto ofensivo de un jugador de forma más completa que las estadísticas tradicionales. Permite comparar el valor ofensivo de jugadores con diferentes roles y minutos, identificando a aquellos que realmente elevan el rendimiento del equipo cuando están en pista.

#### Offensive Load

**Definición:** Métrica desarrollada por Ben Taylor (Thinking Basketball) que estima en qué parte de las posesiones de su equipo interviene directamente un jugador, ya sea terminándolas o creando para otros. Parte de lo que mide el USG% (tiros de campo, tiros libres y pérdidas) y le suma el Box Creation y las asistencias que no son creación. A diferencia del USG%, no suma 100% por equipo: en una misma posesión pueden implicarse quien crea y quien tira.

**Fórmula:**

$$
\text{Offensive Load} = 0{,}75 \times (\AST - 0{,}38 \times \mathrm{BC}) + \FGA + 0{,}44 \times \FTA + \mathrm{BC} + \TOV
$$

donde BC es el Box Creation y todas las cantidades se expresan por cada 100 posesiones. El término 0,38 × BC descuenta la parte de las asistencias que ya recoge el Box Creation, para no contarla dos veces, y el resto de asistencias se pondera a 0,75.

**Es útil para:** Medir la carga ofensiva real de los creadores, que el USG% infravalora porque no ve el pase. En 2004-05, Steve Nash era el tercero de los titulares de Phoenix en USG% y el primero con diferencia en Offensive Load. La mediana histórica de la NBA desde 1978 es del 27,1%.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2117949325255102509)

#### Offensive Rating (OffRtg)

**Definición:** Mide la cantidad de puntos anotados cada 100 posesiones. En un equipo se calcula con todos sus partidos; en un jugador, con las posesiones del equipo mientras él está en pista.

**Fórmula:** ([Explicación de por qué se pondera a 100 posesiones](https://x.com/basketmatica/status/1869867724874129710))

$$
\mathrm{OffRtg} = 100 \times \frac{\PTS}{\POS}
$$

**Es útil para:** Comparar el rendimiento ofensivo entre diferentes equipos, jugadores o alineaciones, ya que se ajusta el número de posesiones por fines comparativos. Se utiliza para identificar qué jugadores o alineaciones están contribuyendo más a la producción ofensiva del equipo.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1848769588194091220)

#### Offensive Rebound Percentage (ORB%)

**Definición:** Determina el porcentaje de rebotes ofensivos disponibles que un jugador o equipo captura. Los rebotes ofensivos disponibles son los que captura el equipo más los rebotes defensivos del rival.

**Fórmula:**

$$
\mathrm{ORB\%} = 100 \times \frac{\ORB \times (\MP_{eq}/5)}{\MP \times (\ORB_{eq} + \DRB_{riv})}
$$

**Es útil para:** Evaluar la capacidad de un equipo o jugador para extender posesiones y crear segundas oportunidades de anotación. En un equipo, la fórmula se simplifica a ORB<sub>eq</sub> / (ORB<sub>eq</sub> + DRB<sub>riv</sub>).

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359551227113715)

#### On/Off

**Definición:** Compara el margen de un equipo con un jugador en pista y con él en el banquillo. Desde el boxscore sale con una resta: el margen final del equipo menos el Plus-Minus del jugador es el margen con él sentado.

**Fórmula:**

$$
\text{Margen}_{off} = \text{Margen}_{eq} - \text{Plus-Minus}
$$

$$
\text{On/Off} = 40 \times \frac{\text{Plus-Minus}}{\MP} - 40 \times \frac{\text{Margen}_{off}}{\MP_{eq}/5 - \MP}
$$

donde Margen<sub>eq</sub> es la diferencia final del partido para el equipo del jugador. Los dos márgenes se llevan a 40 minutos (48 en la NBA) para poder compararlos.

**Es útil para:** Leer el Plus-Minus con su otra mitad. En la J9 de la ACB 2026/27, Tyler Kalinoski fue +33 en una victoria de Unicaja por 23: en sus 16 minutos en el banquillo, Unicaja perdió por 10. Francis Alonso fue −23 en una derrota de Breogán por 18, que ganó por 5 sus minutos sin él. Como el Plus-Minus se reparte entre los cinco de pista, lo informativo es cuánto se separa del margen del equipo. En un partido es una anécdota; con una temporada ya es una muestra (Guillem Vives, J1–J9: Zaragoza +19,2 por 40 minutos con él y −15,8 sin él). Sigue sin descontar compañeros ni rivales, que es lo que hacen el APM y el RAPM.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2124775301834224046)

#### PACE

**Definición:** Mide el número de posesiones que un equipo juega por cada 48 minutos (ponderación NBA), indicando la velocidad del juego. En competiciones FIBA (ACB, Euroliga) se normaliza a 40 minutos.

**Fórmula:**

$$
\mathrm{PACE} = 48 \times \frac{\POS_{eq} + \POS_{riv}}{2 \times (\MP_{eq}/5)}
$$

**Es útil para:** Analizar la dinámica de un equipo en cuanto a su estilo de juego, ya sea que prefiera un ritmo más rápido o uno más controlado. Al dividir por los minutos jugados, la fórmula descuenta las prórrogas: contar posesiones por partido sin ese ajuste infla el ritmo de quien juega 45 minutos. Por la misma razón, para comparar la NBA con una liga FIBA hay que llevar las dos a los mismos minutos: de las 24 posesiones por partido que separan la NBA de la ACB, más de la mitad salen de los 8 minutos de reloj.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1818345459838067053)

#### Peso de cada cuarto

**Definición:** Parte de las diferencias entre los resultados de los partidos que explica cada cuarto. Como el margen final es la suma exacta de los márgenes de cada cuarto, su varianza se reparte entre ellos sin resto.

**Fórmula:**

$$
w_q = \frac{\mathrm{Cov}(M_q, M)}{\mathrm{Var}(M)}, \qquad M = \sum_q M_q, \qquad \sum_q w_q = 1
$$

donde $M_q$ es el margen del cuarto $q$ (las prórrogas cuentan como un periodo más) y $M$, el margen final, calculados sobre todos los partidos de una competición.

**Es útil para:** Contrastar la idea de que el último cuarto decide. En la Euroliga 2026/27 (160 partidos), el 1º cuarto pesó un 33,5%; el 3º, un 26,6%; el 2º, un 22,9%, y el 4º, solo un 16,5%: quien gana el último cuarto gana el partido el 60% de las veces. El 4º cuarto decide cuando se llega igualado (con ±5 o menos tras el 3º, quien lo gana se lleva el 90,4% de los partidos), pero con 10 o más de ventaja el que manda lo administra: pierde ese cuarto dos de cada tres veces y aun así gana el 96% de los partidos. Es una medida descriptiva, no causal: el bajo peso del 4º cuarto mezcla gestión de ventajas y minutos de la basura.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2132023037092626621)

#### Player Efficiency Rating (PER)

**Definición:** Evalúa el rendimiento de un jugador por minuto en cancha, considerando diversas estadísticas positivas y negativas. La media de la liga se normaliza a 15.

**Es útil para:** Evaluar de manera completa la contribución de un jugador, yendo más allá de las métricas de rendimiento tradicionales. Además, permite comparar jugadores de diferentes posiciones y roles, ya que ajusta por minutos jugados y las estadísticas promedio de la NBA.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1838153088521142778)

#### Player Impact Estimate (PIE)

**Definición:** Mide la contribución global de un jugador en un partido, incorporando la mayoría de las estadísticas del boxscore para calcular el porcentaje de eventos del partido en los que el jugador ha tenido un impacto.

**Es útil para:** Evaluar la influencia general de un jugador en el resultado de un partido, considerando tanto su producción ofensiva como defensiva.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1816082569412137264)

#### Plus-Minus (+/-)

**Definición:** Mide el impacto de un jugador en el marcador mientras está en la cancha, calculando la diferencia de puntos del equipo durante los minutos que el jugador está en pista.

**Fórmula:**

$$
\text{Plus-Minus} = \PTS_{eq}^{\text{(en pista)}} - \PTS_{riv}^{\text{(en pista)}}
$$

**Es útil para:** Evaluar cómo cambia el rendimiento de un equipo con un jugador en particular en la cancha, aunque no considera el contexto de los compañeros y oponentes. Su otra mitad, el margen del equipo con el jugador en el banquillo, es el On/Off.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1828039339936215291)

#### Points Per Attempt (PPA)

**Definición:** Calcula la cantidad de puntos que un jugador promedia por cada tiro de campo que intenta. Los puntos incluyen los de tiros libres.

**Fórmula:**

$$
\mathrm{PPA} = \frac{\PTS}{\FGA}
$$

**Es útil para:** Medir la eficiencia en la anotación de un jugador, comparando cuántos puntos obtiene en relación a la cantidad de tiros que realiza.

[**Ampliación/Aplicación**](/2024/06/13/como-se-corono-lebron-james-como-maximo-anotador-de-la-historia/#:~:text=Ratios%3A,de%2010%20temporadas\).)

#### Posesiones (POS)

**Definición:** Calcula el número de oportunidades que un equipo o jugador tiene para realizar una jugada. Se usa para medir el ritmo del juego y evaluar la eficiencia de un equipo o jugador.

**Fórmula:** ([Explicación de por qué no uso el factor 0,96](https://x.com/basketmatica/status/1841114749519741018) y [qué significa el multiplicador 0,4](https://x.com/basketmatica/status/1948051932029001903))

$$
\mathrm{POS} = \FGA + \TOV + 0{,}4 \times \FTA - \ORB
$$

**Es útil para:** Evaluar el rendimiento de un equipo o jugador en relación con las oportunidades que tienen para anotar. Permite comparar el ritmo, la eficiencia ofensiva y defensiva de los equipos, ya que la posesión determina las oportunidades disponibles para anotar puntos. Importante anotar que un rebote ofensivo no genera una nueva posesión, sencillamente extiende la actual (por ello se restan los rebotes ofensivos en la fórmula). Cada equipo se estima con su propio boxscore, y en un mismo partido las dos estimaciones pueden separarse varias posesiones, porque los rebotes y pérdidas de equipo no se apuntan a ningún jugador y el multiplicador de los tiros libres es un promedio. La corrección habitual es promediar las dos y usar el mismo denominador para ambos equipos: así el signo del Net Rating siempre coincide con el del marcador.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1848769578127806966)

#### Posesiones de tiro (TSA)

**Definición:** Estima cuántas posesiones terminan en un intento de tiro de un jugador o equipo, sumando los tiros de campo y los viajes a la línea de tiros libres. En inglés, True Shooting Attempts. Es el denominador del TS%.

**Fórmula:**

$$
\mathrm{TSA} = \FGA + 0{,}44 \times \FTA
$$

**Es útil para:** Contar cuántas veces llega a tirar un equipo, algo que los porcentajes no ven: el eFG% mide los tiros que existieron, no los que nunca llegaron por una pérdida. Con las mismas posesiones, un equipo solo suma posesiones de tiro perdiendo menos balones o capturando más rebotes ofensivos. En la J4 de la ACB 2026/27, el Barça tiró por encima de la mediana de la jornada (64,4% de eFG) y perdió de 24 en Badalona con 64,3 posesiones de tiro frente a las 73,9 del Joventut. En jugadores sirve de umbral de volumen para ordenar el TS%, y dividiendo los puntos entre las posesiones de tiro se obtienen los puntos por intento, el doble del TS% expresado como cociente.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2112076537621332273)

#### RAPTOR

**Definición:** Métrica de impacto desarrollada por FiveThirtyEight que estima la contribución ofensiva (ORAPTOR) y defensiva (DRAPTOR) de un jugador por cada 100 posesiones. Combina información de tracking data, estadísticas del boxscore, datos play-by-play y Plus-Minus. Su objetivo es aislar el efecto real del jugador sobre el rendimiento del equipo, corrigiendo por calidad de compañeros y rivales. FiveThirtyEight dejó de actualizarla tras la temporada 2022-23, por lo que hoy se usa como referencia histórica.

**Es útil para:** Evaluar el impacto global o contextualizado de un jugador en ambos extremos de la cancha. Permite analizar ajustes de rotación, valoraciones comparativas históricas o proyectadas y detección de ventajas en emparejamientos ofensivos y defensivos.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1983625603812118537)

#### Real Plus-Minus (RPM)

**Definición:** Mide el impacto global de un jugador en el rendimiento de su equipo, tanto en defensa como en ataque. Utiliza un modelo estadístico que ajusta la contribución individual de un jugador según la calidad de sus compañeros y oponentes. Parte de un APM regularizado y lo combina con información del boxscore para estabilizar las estimaciones.

**Es útil para:** Ofrecer una estimación más precisa del verdadero valor de un jugador, separando su impacto del de los demás en la cancha.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1828039350086463563)

#### Regularized Adjusted Plus-Minus (RAPM)

**Definición:** Versión regularizada del Adjusted Plus-Minus. Estima el impacto de cada jugador en el margen del equipo por cada 100 posesiones con una regresión sobre los tramos de partido con los mismos diez jugadores en pista (*stints*), y añade una penalización *ridge* que acerca los efectos a cero salvo que los datos los justifiquen. Esa penalización estabiliza el resultado cuando los jugadores comparten pista casi siempre. Se puede separar en RAPM ofensivo y defensivo.

**Fórmula:**

$$
\hat{\beta} = \underset{\beta}{\arg\min} \; \sum_{s} w_s \left( y_s - X_s \beta \right)^2 + \lambda \lVert \beta \rVert^2
$$

donde $y_s$ son los puntos por 100 posesiones de cada *stint*, $X_s$ marca quién está en pista, $w_s$ son las posesiones y $\lambda$ fija la fuerza de la penalización.

**Es útil para:** Valorar a un jugador descontando el efecto de sus compañeros y de sus rivales. A diferencia del Plus-Minus bruto, sirve para comparar jugadores que juegan en contextos muy distintos, siempre que se lea con su intervalo de incertidumbre.

[**Ampliación/Aplicación**](/2026/11/30/rapm-acb/)

#### Relative Ratings (rOffRtg / rDefRtg)

**Definición:** Expresan el ataque y la defensa de un equipo como distancia a la media de la liga, de forma que los dos se leen igual (positivo es mejor que la media) y su suma da el Net Rating.

**Fórmula:**

$$
\mathrm{rOffRtg} = \mathrm{OffRtg} - \mathrm{OffRtg}_{liga}
$$

$$
\mathrm{rDefRtg} = \mathrm{DefRtg}_{liga} - \mathrm{DefRtg}
$$

$$
\mathrm{NetRtg} = \mathrm{rOffRtg} + \mathrm{rDefRtg}
$$

La suma cuadra porque en una liga los puntos anotados y encajados son los mismos, así que OffRtg<sub>liga</sub> = DefRtg<sub>liga</sub>. Algunas fuentes publican el relativo defensivo con el signo contrario (negativo es mejor).

**Es útil para:** Ver de dónde sale el Net Rating de un equipo y comparar perfiles con el mismo nivel. Tras once jornadas de la Euroliga 2026/27, el Real Madrid (+9,5 en ataque, +0,1 en defensa) y Estrella Roja (−2,7 y +11,0) eran 3º y 4º en Net Rating con recetas opuestas. Medir la distancia a la media es mejor que mirar el puesto en el ranking: en mitad de la tabla el puesto exagera las diferencias (del 8º al 11º en defensa había 1,7 puntos) y en los extremos las encoge.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2121547736105582687)

#### Shot Making Efficiency

**Definición:** Métrica desarrollada por BBall Index que mide el rendimiento en el tiro de un jugador en comparación con lo esperado. Calcula un eFG% esperado basado en la dificultad del tiro, considerando factores como localización, tipo de tiro y nivel de contestación, y lo compara con el eFG% real.

**Es útil para:** Evaluar con precisión la efectividad de un jugador, ajustando los resultados según el promedio de la liga en tiros de dificultad equivalente. Esto permite minimizar sesgos derivados de tamaños de muestra pequeños y tener en cuenta múltiples factores que influyen en la calidad del tiro.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1880950972861591804)

#### Simple Rating System (SRS)

**Definición:** Rating de equipo que ajusta la diferencia media de puntos por la calidad de los rivales. Es la suma de la diferencia media del equipo y el SRS medio de sus rivales; como la calidad de cada rival depende a su vez de sus propios rivales, la definición es circular y se resuelve por iteración. Es el que publica Basketball Reference.

**Fórmula:**

$$
\mathrm{SRS}_i = \overline{\mathrm{Dif}}_i + \frac{1}{n_i}\sum_{j \in R_i} \mathrm{SRS}_j
$$

donde $\overline{\mathrm{Dif}}_i$ es la diferencia media de puntos por partido del equipo $i$, $R_i$ son sus rivales (uno por partido) y $n_i$, sus partidos jugados. Se centra en cero: la media de la liga es 0. La versión de un solo partido es el margen ajustado al rival:

$$
\text{Margen ajustado} = \text{Margen} + \overline{\mathrm{Dif}}_{riv}
$$

**Es útil para:** Leer una clasificación o una racha según contra quién se ha jugado. El SRS se lee como los puntos por partido que un equipo es mejor o peor que uno medio ante un calendario medio. En la ACB 2026/27, el Manresa ganó cinco seguidos con +7,6 de margen medio ante rivales con −7,0 de diferencia media: ajustada, la racha quedaba en +0,6 por partido. Tras doce jornadas, el Unicaja iba 5-7 pero era 6º en SRS (+2,5), y el Real Madrid, con el calendario más fácil, bajaba de +20,4 a +17,4. La versión básica no ajusta por cancha ni por ritmo, y con pocas jornadas los calendarios todavía están muy desequilibrados.

<!-- PENDIENTE: [**Ampliación/Aplicación**](URL) — hilo ACB J11-J12 (SRS) -->

#### Steal Percentage (STL%)

**Definición:** Métrica que estima el porcentaje de posesiones del equipo rival que terminan en un robo del jugador mientras está en pista. Se ajusta por los minutos disputados para ofrecer una medición más precisa del impacto en generación de pérdidas.

**Fórmula:**

$$
\mathrm{STL\%} = 100 \times \frac{\STL \times (\MP_{eq}/5)}{\MP \times \POS_{riv}}
$$

**Es útil para:** Determinar qué jugadores fuerzan más pérdidas en defensa de manera eficiente, sin depender únicamente del conteo total de robos. Es clave para identificar defensores disruptivos en el perímetro o en líneas de pase, ajustando las comparaciones según el contexto de juego.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1903766108357664824)

#### Strength of Schedule (SOS)

**Definición:** Mide la dificultad del calendario de un equipo como la calidad media de los rivales a los que se ha enfrentado. La calidad de cada rival se mide con su Net Rating o su diferencia de puntos de la temporada.

**Fórmula:**

$$
\mathrm{SOS}_i = \frac{1}{n_i}\sum_{j \in R_i} \mathrm{NetRtg}_j
$$

donde $R_i$ son los rivales del equipo $i$ (uno por partido) y $n_i$, sus partidos jugados.

**Es útil para:** Saber cuánto de un Net Rating es del equipo y cuánto del rival: un +10 ante el último no vale lo mismo que ante el primero. Tras nueve jornadas de la Euroliga 2026/27, los cuatro mejores Net Rating tenían el calendario en negativo (Panathinaikos −4,8, Real Madrid −4,0) y el más duro era el de Anadolu Efes (+5,3). Tiene una objeción de circularidad: la calidad de los rivales se mide con un Net Rating que a su vez depende de sus propios rivales. El SRS la corrige calculando todos los ratings a la vez.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2116587776804262211)

#### Top Down Metrics

**Definición:** Métricas que evalúan el rendimiento de un jugador en el contexto del rendimiento del equipo completo, como el Plus-Minus.

**Es útil para:** Analizar cómo el rendimiento individual de un jugador se integra en el éxito global del equipo, proporcionando una visión global de su impacto.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1816082554312609954)

#### True Shooting Percentage (TS%)

**Definición:** Mide la eficiencia en el tiro de un jugador o equipo considerando tiros de campo, triples y tiros libres, proporcionando una visión más completa que el eFG%.

**Fórmula:**

$$
\mathrm{TS\%} = 100 \times \frac{\PTS}{2 \times (\FGA + 0{,}44 \times \FTA)}
$$

**Es útil para:** Evaluar la eficiencia total en el tiro, integrando tiros de campo, triples y tiros libres, lo que permite comparar jugadores con diferentes estilos de anotación. No es un porcentaje de acierto: puede pasar del 100% (el máximo es 150%, un triple en cada posesión de tiro). Con pocas posesiones de tiro, un solo partido lo mueve mucho, así que para ordenar jugadores necesita un umbral de volumen.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1819680396662984860)

#### Turnover Percentage (TOV%)

**Definición:** Mide el porcentaje de posesiones de un jugador o equipo que terminan en pérdida de balón. Para un jugador, las posesiones se estiman como sus tiros de campo intentados, sus tiros libres (con el factor 0,44) y sus pérdidas.

**Fórmula:**

$$
\mathrm{TOV\%} = 100 \times \frac{\TOV}{\FGA + 0{,}44 \times \FTA + \TOV}
$$

**Es útil para:** Evaluar la seguridad con la que un jugador o equipo maneja el balón y cómo influye en la eficiencia de las posesiones de su equipo. En jugadores, castiga a quien crea mucho pero tira poco, porque sus pérdidas se dividen entre pocas posesiones finalizadas; para ellos es mejor el cTOV%.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1809359548433723871)

#### Usage Percentage (USG%)

**Definición:** Indica el porcentaje de jugadas ofensivas de un equipo en las que un jugador termina la jugada mientras está en cancha, ya sea intentando un tiro (de campo o libre) o perdiendo el balón. Las asistencias no cuentan como jugada finalizada.

**Fórmula:**

$$
\mathrm{JF} = \FGA + 0{,}44 \times \FTA + \TOV
$$

$$
\mathrm{USG\%} = 100 \times \frac{\mathrm{JF} \times (\MP_{eq}/5)}{\MP \times \mathrm{JF}_{eq}}
$$

donde JF son las jugadas finalizadas (tiros de campo, tiros libres y pérdidas), del jugador o, con el subíndice *eq*, del equipo.

**Es útil para:** Ver la cantidad de posesiones en la que un jugador es el "foco" y detectar qué jugadores tienen más protagonismo en términos de finalización de jugadas ofensivas. No recoge lo que el jugador crea para otros: para eso está el Offensive Load.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1838153083026592179)

#### Valoración (VAL)

**Definición:** Métrica que se utiliza para medir el rendimiento global de los jugadores en la pista de baloncesto (conocida como PIR en la Euroliga). Se basa en estadísticas acumulativas: suma las acciones positivas (puntos, rebotes, asistencias, robos, tapones y faltas recibidas) y resta las negativas (tiros fallados, pérdidas, tapones recibidos y faltas cometidas).

**Fórmula:**

$$
\begin{aligned}
\mathrm{VAL} ={} & \PTS + \REB + \AST + \STL \\
& + \BLK + \FD \\
& - (\FGA - \FGM) - (\FTA - \FTM) \\
& - \TOV - \BLKA - \PF
\end{aligned}
$$

**Es útil para:** Proporcionar una visión rápida y comprensible del rendimiento total de un jugador en un partido, aunque no ajusta para el contexto o la calidad de la competición.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1804495718205247706)

#### Volumen y acierto

**Definición:** Descomposición exacta del margen de un partido en dos partes: el volumen (cuántas veces tira cada equipo) y el acierto (cuántos puntos saca de cada intento). Los intentos son las posesiones de tiro.

**Fórmula:**

$$
\text{Volumen} = (I - I_{riv}) \times \frac{p + p_{riv}}{2}
$$

$$
\text{Acierto} = (p - p_{riv}) \times \frac{I + I_{riv}}{2}
$$

$$
\text{Margen} = \text{Volumen} + \text{Acierto}
$$

donde $I = \FGA + 0{,}44 \times \FTA$ son los intentos (posesiones de tiro) y $p = \PTS / I$, los puntos por intento, del equipo o, con el subíndice *riv*, del rival.

**Es útil para:** Saber si un equipo gana por tirar mejor o por tirar más. Como los dos equipos juegan casi las mismas posesiones, el volumen solo sale de perder menos balones y capturar más rebotes ofensivos. En la J14 de la Euroliga 2026/27, Olympiacos ganó de 25 a Hapoel con prácticamente el mismo acierto (1,31 y 1,29 puntos por intento): 23,7 puntos fueron volumen y 1,3, acierto. A diferencia del eFG%, el acierto incluye los tiros libres. En la temporada, el ganador anotó más por intento en 111 de 140 partidos: el acierto manda, pero hay equipos que viven del volumen (Valencia, +8,4 por partido de volumen y −1,5 de acierto).

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2126636109904154759)

#### Win Probability (WP)

**Definición:** Probabilidad de que un equipo gane un partido según el marcador y el tiempo que queda. La versión empírica cuenta, en partidos anteriores, cuántas veces ganó el equipo que mandaba por esa misma ventaja en ese mismo minuto.

**Fórmula:**

$$
\mathrm{WP}(v, t) = \frac{\text{victorias de quien mandaba de } v \pm 1 \text{ en el minuto } t}{\text{partidos con esa ventaja en ese minuto}}
$$

donde $v$ es la ventaja en puntos y $t$, el minuto. Agrupar cada ventaja con ±1 punto da más muestra.

**Es útil para:** Poner precio a una ventaja, que vale puntos y reloj. Con 2.924 partidos de la ACB (de 2016/17 a 2025/26), quien mandaba de 16 a 18 en el minuto 23 ganó el 93,2% de las veces; de 11 a 13 en el minuto 28, el 94,5%, y de 8 a 10 al acabar el primer cuarto, solo el 76,9%. Hay que leerla con una objeción: lo improbable en un partido es frecuente en una jornada. Con nueve partidos, en el 88,1% de las jornadas alguien pierde una ventaja de 9 o más. Los modelos más completos añaden quién tiene la posesión, la calidad de los equipos o el factor cancha.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/2129848389449973966)

#### Win Shares (WS)

**Definición:** Métrica que estima el número de victorias que un jugador aporta a su equipo. Combina el impacto ofensivo y defensivo en un único valor, y el total de WS de todos los jugadores de un equipo se aproxima al total real de victorias del equipo.

**Es útil para:** Evaluar el impacto global de los jugadores más allá de las estadísticas tradicionales, identificar quiénes contribuyen al éxito del equipo y orientar las decisiones de los entrenadores en la confección de la plantilla, las rotaciones y el desarrollo de los jugadores.

[**Ampliación/Aplicación**](https://x.com/basketmatica/status/1976006603427254294)
