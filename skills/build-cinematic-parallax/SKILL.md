---
name: build-cinematic-parallax
description: Diseñar, construir, mejorar y auditar experiencias web narrativas cinematográficas con escenas conectadas por scroll, parallax multicapa, profundidad 2.5D, transiciones estacionales o ambientales, actores animados y composición responsive. Usar cuando Codex deba crear una web que cuente una historia en lugar de una landing estática; convertir una referencia visual en capas; planear escenas y transiciones; corregir un parallax que parece carrusel; mejorar profundidad, ritmo, scroll o animaciones; o adaptar una experiencia inmersiva a móvil sin perder la narrativa.
---

# Construir parallax cinematográfico

Crear una experiencia dirigida por escenas y profundidad. Tratar cada transición como parte de la historia, no como espacio vacío entre pantallas.

## Flujo obligatorio

1. Inspeccionar el proyecto, sus assets, framework, scroll existente y restricciones de publicación.
2. Definir entre 3 y 7 escenas con una frase narrativa, estado visual y destino emocional para cada una.
3. Diseñar una imagen de referencia por escena cuando la dirección artística todavía sea ambigua. Usar `imagegen` para assets raster originales y `separa-por-capas` cuando una imagen deba convertirse en planos de profundidad.
4. Inventariar las capas antes de programar movimiento. Leer [scene-architecture.md](references/scene-architecture.md).
5. Construir primero dos escenas completas y su transición. Usarlas como patrón antes de producir el resto.
6. Modelar el recorrido con progreso continuo, zonas de viaje y topes narrativos. Leer [scroll-motion.md](references/scroll-motion.md).
7. Integrar contenido y actores sólo después de que fondo, planos y transición produzcan profundidad sin ellos.
8. Crear un corte móvil dirigido, no una reducción proporcional del escritorio. Leer [responsive-qa.md](references/responsive-qa.md).
9. Compilar y probar visualmente cada escena, cada punto medio y cada tamaño objetivo. Corregir por evidencia, no por suposición.

## Contrato de escena

Definir para cada escena:

- `nombre`: capítulo y posición narrativa;
- `hold`: punto de descanso donde el scroll se detiene perceptualmente;
- `paleta`: cielo, atmósfera, terreno, interfaz y contraste del texto;
- `capas`: fondo, profundidad lejana, media, cercana, primer plano y oclusión;
- `actores`: objetos vivos con anclaje físico y ciclo de animación;
- `contenido`: texto o cards que entran después del escenario;
- `salida`: orden exacto en que cada elemento abandona la escena;
- `entrada siguiente`: primera señal visual del próximo capítulo.

No continuar si una escena sólo tiene “una imagen de fondo + cards”. Eso produce una galería, no parallax.

## Reglas de composición

- Mantener fondos de cielo grandes y continuos; nunca estirar imágenes para llenar el viewport.
- Separar el paisaje por profundidad real, no sólo por color o tipo de objeto.
- Mover planos lejanos menos que planos cercanos. Reservar el movimiento más amplio para elementos que cruzan frente a cámara.
- Ocultar uniones con vegetación, niebla, espuma, nieve, nubes u otros elementos diegéticos; evitar bordes rectos y finales de bitmap visibles.
- Anclar árboles, animales y props detrás de una capa de oclusión. Si se ven sus bases flotando, bajar el elemento completo; no recortar arbitrariamente el bitmap.
- Mantener nubes y partículas ambientales detrás del texto salvo que exista una oclusión deliberada y legible.
- Variar escala, altura, velocidad y fase de objetos repetidos. No duplicar actores con movimiento idéntico.
- Diferenciar movimiento por scroll de movimiento autónomo: el primero comunica viaje; el segundo comunica vida.

## Reglas de transición

- Evitar mover todas las capas juntas como diapositiva.
- Escalonar salidas y entradas: contenido, protagonista, primer plano, plano medio, fondo y nueva atmósfera.
- Mantener durante parte del recorrido elementos de ambas escenas. La transición debe tener identidad visual propia.
- Usar fundido por capas para transformaciones estacionales del mismo paisaje; usar dolly/zoom para avanzar hacia un lugar; usar desplazamiento lateral para viaje panorámico.
- Introducir el escenario antes que los cards. Hacer que el contenido llegue al final y se asiente con un rebote leve o una parada firme.
- Conservar suficientes vueltas de scroll para apreciar el cambio. No forzar una transición completa en una sola rueda.

## Animación y rendimiento

- Controlar el estado visual con variables CSS derivadas de un único progreso normalizado.
- Aplicar `transform` y `opacity` para movimiento frecuente; evitar animar propiedades de layout en cada frame.
- Interpolar el scroll renderizado para suavidad, pero hacer snap sólo dentro de una ventana pequeña alrededor de cada `hold`.
- Desactivar parallax de puntero con `(hover: none)` o `(pointer: coarse)`.
- Reducir actores secundarios y partículas en móvil; mantener los elementos narrativos.
- Respetar `prefers-reduced-motion` con una versión estática legible.
- Usar `overflow: clip` en el viewport inmersivo cuando botones enfocados puedan desplazar internamente un contenedor `overflow: hidden`.

## Iteración recomendada

Trabajar capítulo por capítulo:

1. fondo y paleta;
2. planos de profundidad;
3. protagonista y elementos vivos;
4. contenido;
5. animación en reposo;
6. transición de entrada;
7. transición de salida;
8. responsive y rendimiento.

Mostrar resultados intermedios o capturas cuando una decisión sea principalmente visual. Nombrar capas con identificadores estables como `CAPA_01_CIELO`, `CAPA_02_LEJANA`, `CAPA_03_MEDIA`, `CAPA_04_CERCANA`, `CAPA_05_PRIMER_PLANO` y `CAPA_06_OCLUSION` para que el usuario pueda reorganizarlas sin ambigüedad.

## Validación final

- Confirmar que todas las imágenes carguen y mantengan proporción.
- Revisar escena estable, 25 %, 50 % y 75 % de cada transición.
- Verificar que ninguna base de actor flote ni atraviese terreno.
- Buscar cortes verticales, rectángulos de transparencia, fondos que terminan y elementos duplicados sincronizados.
- Probar navegación por clicks, rueda, trackpad, touch y teclado.
- Probar al menos 360×800, 390×844, 430×932 y un teléfono horizontal cercano a 844×390.
- Ejecutar build de producción y revisar consola.
- Publicar sólo después de comprobar la misma versión que se va a desplegar.

## Resultado esperado

Entregar una web donde el usuario perciba tiempo, viaje y transformación. La calidad no se mide por el número de animaciones, sino por la claridad de profundidad, continuidad visual, ritmo del scroll, legibilidad y coherencia entre escenas.
