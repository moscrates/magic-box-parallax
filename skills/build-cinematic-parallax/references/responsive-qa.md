# Responsive y auditoría visual

## Estrategia

Crear tres composiciones:

1. escritorio cinematográfico;
2. teléfono vertical dirigido;
3. teléfono horizontal compacto.

No limitarse a `scale()`. Reencuadrar fondos, cambiar tamaños, mover protagonistas y asignar zonas seguras al contenido.

## Teléfono vertical

- Colocar navegación y topbar en zonas seguras con `env(safe-area-inset-*)`.
- Reservar una zona superior para el card narrativo y otra inferior para cards secundarios.
- Reducir cantidad de actores, no las capas narrativas esenciales.
- Mantener botones táctiles de al menos 44×44 px.
- Evitar que el protagonista choque con la navegación inferior.
- Desplazar luna, sol u objetos grandes fuera de cuadro parcialmente antes que reducirlos hasta perder impacto.

## Teléfono horizontal

Anular cualquier `min-height` de escritorio. Usar `height: 100dvh; min-height: 0`. Diseñar un layout corto de dos columnas y una navegación de 48–54 px. Reducir textos y altura de cards; conservar horizonte y profundidad.

## Rendimiento móvil

- Desactivar pointer parallax en dispositivos táctiles.
- Mantener `will-change` sólo en elementos que realmente animan.
- Preferir WebP/AVIF y dimensiones cercanas al uso real.
- Cargar primero la escena actual y preparar la siguiente; no desmontar capas necesarias para una transición activa.
- Reducir partículas con selectores o cantidades adaptativas.
- Evitar filtros grandes y múltiples `backdrop-filter` en cada frame.

## Matriz de prueba mínima

| Tamaño | Objetivo |
|---|---|
| 360×800 | teléfono pequeño y cards estrechos |
| 390×844 | referencia móvil principal |
| 430×932 | teléfono grande |
| 844×390 | horizontal compacto |
| 1366×768 | portátil |
| 1920×1080 | escritorio amplio |

En cada tamaño revisar escenas estables y 25 %, 50 %, 75 % de cada transición.

## Señales y diagnóstico

### Parece carrusel

Todas las capas comparten desplazamiento o sólo cambia una imagen completa. Separar velocidades, sostener el fondo y escalonar entradas.

### Paisaje cortado

El bitmap termina dentro del viewport o dos piezas no solapan. Aumentar lienzo, reconstruir bordes y añadir cobertura diegética.

### Actor flotando

La base está visible o se mueve igual que un card. Reubicarlo en su plano, añadir oclusión y eliminar oscilación corporal completa.

### Scroll trabado

Snap demasiado amplio, interpolación lenta o trabajo excesivo por frame. Reducir ventana de snap, medir `deltaTime`, centralizar estilos y bajar partículas/filtros.

### Click de navegación desplaza el escenario

Un descendiente enfocado hizo scroll dentro de un contenedor `overflow: hidden`. Usar `overflow: clip` en el viewport inmersivo y comprobar `scrollTop === 0` después del click.

### Texto ilegible

El fondo comparte tono o partículas cruzan encima. Reencuadrar el objeto dominante, agregar superficie translúcida o sombra y mantener atmósfera decorativa detrás del contenido.

### Imágenes deformadas

Se fijaron ancho y alto sin preservar relación. Usar `object-fit: cover/contain`, tamaños fluidos y crops por breakpoint; nunca compensar con `scaleX/scaleY` diferentes.

## Auditoría por navegador

Comprobar:

- `innerWidth`, `innerHeight` y `documentElement.scrollWidth`;
- rectángulos de topbar, contenido, protagonista y navegación;
- `scrollTop` del viewport inmersivo;
- escena, segmento y estado hold;
- opacidad y transform de capas activas;
- consola y carga de imágenes;
- captura visual después de terminar animaciones de entrada.

No confiar únicamente en métricas: una caja puede estar dentro del viewport y aun tapar el protagonista. Combinar geometría con captura visual.
