# Scroll, ritmo y movimiento

## Modelo de progreso

Mantener un progreso crudo `raw` entre 0 y 1. Convertirlo en:

- capítulo activo;
- segmento entre capítulos;
- progreso local del segmento;
- estado `hold` cuando la cámara descansa;
- intensidad de viaje;
- variables de entrada y salida por capa.

Usar funciones acotadas para ventanas narrativas:

```ts
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, from: number, to: number) =>
  clamp01((p - from) / (to - from));
const ease = (t: number) => t * t * (3 - 2 * t);
```

No derivar cada animación directamente de `scrollY`. Centralizar el mapeo y exponer variables CSS como `--scene-p`, `--far-enter`, `--front-exit` y `--copy-alpha`.

## Capítulos y topes

Asignar peso a cada zona:

```text
hold A → viaje A/B → hold B → viaje B/C → hold C
```

Dar más peso al viaje que al hold cuando el valor principal está en la transformación. Aplicar snap únicamente cerca del ancla y después de una pausa breve del usuario. Cancelar autoscroll en rueda, touch o teclado.

## Suavizado

Renderizar hacia el objetivo mediante interpolación temporal:

```ts
const alpha = 1 - Math.exp(-deltaMs / 78);
rendered += (target - rendered) * alpha;
```

Usar una constante menor para respuesta más firme y mayor para sensación flotante. Evitar que el snap compita con la interpolación. Al llegar al capítulo, terminar en el valor exacto para producir el “puff, quedó firme”.

## Patrón de transición lateral

1. Salir contenido.
2. Acelerar primer plano.
3. Mover plano medio a menor velocidad.
4. Mantener el fondo casi continuo.
5. Introducir atmósfera y silueta de la siguiente escena.
6. Frenar cada plano con diferente fase.
7. Entrar contenido al final.

## Patrón dolly hacia delante

1. Escalar y desplazar planos cercanos fuera de cuadro.
2. Revelar una apertura central o horizonte.
3. Aumentar lentamente el plano lejano.
4. Hacer subir desde abajo los nuevos riscos o terreno.
5. Mantener el cielo continuo para evitar sensación de corte.

Usarlo para atravesar montañas, entrar a un valle, acercarse al mar o aproximarse a la luna.

## Patrón de fusión estacional

Crear entre 3 y 5 variantes del mismo paisaje:

1. estación original con vida;
2. estación original sin actores;
3. señales tempranas del cambio;
4. paisaje transformado parcialmente;
5. estación nueva.

Fundir por zonas o capas, no toda la pantalla a la vez. Conservar alineación de relieve, árboles y horizonte para que se perciba paso del tiempo, no cambio de fotografía.

## Entrada de contenido

Separar contenido de escenario. Orden sugerido:

1. fondo completo;
2. plano lejano;
3. plano medio;
4. primer plano y actores;
5. card principal;
6. cards secundarios escalonados con solapamiento temporal;
7. microanimación de reposo.

Permitir un rebote pequeño sólo al final. Evitar que cards, animales y decoraciones compartan la misma transformación; parecerán estar en la misma profundidad.

## Movimiento autónomo

Usar ciclos independientes para:

- brillo de estrellas;
- oleaje y espuma;
- humo de chimenea;
- alas de abejas y mariposas;
- hojas, lluvia o nieve;
- cometas y eventos raros.

No hacer depender todo del puntero. El escenario debe sentirse vivo sin interacción lateral.
