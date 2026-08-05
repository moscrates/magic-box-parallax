# Arquitectura visual por profundidad

## Inventario mínimo

Usar esta jerarquía como punto de partida:

| Plano | Contenido típico | Movimiento relativo | Función |
|---|---|---:|---|
| Cielo | gradiente, estrellas, clima lejano | 0–4 % | continuidad y paleta |
| Lejano | luna, montañas, horizonte | 4–12 % | escala del mundo |
| Medio | colinas, islas, bosque | 12–28 % | viaje perceptible |
| Cercano | laderas, árboles, riscos | 28–55 % | profundidad fuerte |
| Primer plano | nubes, ramas, nieve, rocas | 55–100 % | paso frente a cámara |
| Oclusión | terreno que tapa bases | ligada al plano anfitrión | anclaje físico |
| Interfaz | títulos, cards, navegación | independiente | lectura y ritmo |

Los porcentajes son relaciones, no valores CSS literales. Ajustarlos según encuadre y dirección de cámara.

## Separación de assets

1. Identificar siluetas completas y su profundidad, aunque compartan color.
2. Extraer cada plano con transparencia real.
3. Reconstruir detrás de los recortes cuando el movimiento revele zonas antes ocultas.
4. Conservar un lienzo común o registrar posición, escala y punto de anclaje de cada recorte.
5. Exportar PNG/WebP sin estirar y comprobar sus bordes sobre fondo contrastante.

Preferir una capa con varias formas de igual profundidad antes que una capa por objeto. Separar objetos individualmente cuando necesiten velocidad, dirección o ciclo propio.

## Z-order estable

Asignar rangos de `z-index` por sistema:

- 0–9: cielo y atmósfera;
- 10–29: paisaje por profundidad;
- 30–39: actores y oclusiones;
- 40–49: clima frente a cámara;
- 50–69: contenido e interfaz;
- 70+: navegación y controles críticos.

No intentar resolver una capa incorrecta aumentando `z-index` sin revisar su contenedor, porque un stacking context impide que el hijo escape.

## Unión sin costuras

- Solapar assets entre 5 % y 15 %.
- Usar máscaras suaves o gradientes sólo si las texturas coinciden.
- Cubrir bordes con elementos que pertenecen al mundo.
- Evitar que dos terrenos vecinos tengan exactamente el mismo tono y textura si deben percibirse como planos diferentes.
- Revisar el punto medio de la transición: ahí aparecen las costuras que no existen en las escenas estáticas.

## Anclaje de actores

Posicionar el bitmap completo y ocultar su base detrás de una capa de oclusión. Para un conejo entre montañas, mantener patas y sombra dentro del asset, bajar su `bottom` y colocar la cresta del terreno por encima. Para un árbol, alinear el tronco con la superficie, no con el borde inferior del archivo.

Usar sombras de contacto pequeñas y coherentes con la luz. No usar flotación vertical continua en animales terrestres. Reservar oscilación para respiración, orejas, cola, alas o viento.

## Assets repetidos

Para nubes, aves, abejas, hojas o estrellas, variar:

- escala;
- altura;
- dirección;
- distancia recorrida;
- duración;
- retraso o fase;
- saturación y contraste por profundidad.

No usar una lámina con aves orientadas en direcciones opuestas para un vuelo unidireccional. Separar cada silueta o cada grupo compatible.
