# Magic Box — Dulce Universo

Una experiencia web cinematográfica que transforma el scroll en un viaje visual por las estaciones del año. El recorrido comienza con el nacimiento de una historia, atraviesa primavera, verano, otoño e invierno y termina en un paisaje lunar multicapa.

**Sitio público:** [magic-box-parallax.moscrates.chatgpt.site](https://magic-box-parallax.moscrates.chatgpt.site)

## ¿Qué representa el proyecto?

Magic Box explora una forma de contar historias en la web donde la interfaz no se limita a mostrar secciones: el escenario cambia, avanza y reacciona al usuario.

Cada estación tiene una identidad visual propia —color, iluminación, clima, vegetación, animales, tipografía y ritmo— mientras la Magic Box funciona como el hilo conductor de toda la experiencia. El resultado es una mezcla de landing page, relato interactivo y escena 2.5D dirigida por scroll.

## Experiencia

- Recorrido horizontal controlado mediante scroll vertical.
- Parallax multicapa con velocidades distintas según la profundidad.
- Transiciones cinematográficas construidas por etapas, no como un carrusel de imágenes.
- Escenarios independientes para inicio, primavera, verano, otoño, invierno y Luna.
- Animaciones ambientales: nubes, viento, lluvia, nieve, hojas, estrellas, cometa y partículas.
- Elementos con vida propia, como aves, abejas, mariposas, conejos, cangrejos, delfín, zorro, ciervo y búho.
- Navegación inferior por estaciones con desplazamiento automático y pausas narrativas.
- Movimiento sutil con el cursor para reforzar la sensación de profundidad.
- Adaptación para pantallas de escritorio y dispositivos móviles.
- Respeto por la preferencia del sistema `prefers-reduced-motion`.

## Estructura narrativa

1. **Inicio** — La Magic Box presenta el viaje y despierta el universo.
2. **Primavera** — Flores, animales y movimiento representan el regreso de la vida.
3. **Verano** — El paisaje se abre hacia el mar, los riscos y la luz solar.
4. **Otoño** — El bosque cambia de color y las hojas dominan la atmósfera.
5. **Invierno** — La cámara llega a una cabaña cálida rodeada de nieve.
6. **Luna** — El invierno se disuelve en polvo estelar y el viaje culmina en un escenario lunar.

## Cómo está construido

Los paisajes se dividen en imágenes transparentes organizadas por profundidad. Cada plano posee su propia posición, escala, opacidad y velocidad de desplazamiento. El progreso del scroll se convierte en variables CSS que coordinan el parallax, las fusiones entre escenas, las entradas de contenido y los momentos de reposo de cada estación.

La transición no mueve todas las imágenes como una sola pieza: primero desaparecen los elementos cercanos, después cambian los planos medios y finalmente se transforma el fondo. Este orden produce la sensación de que la cámara realmente atraviesa el escenario.

## Tecnologías

- React y TypeScript.
- Vinext y Vite.
- CSS moderno para composición, animaciones y parallax.
- Assets rasterizados con transparencia para los distintos planos de profundidad.
- OpenAI Sites para construcción y despliegue.

## Ejecución local

Requiere Node.js `22.13.0` o posterior.

```bash
npm install
npm run dev
```

Para generar una compilación de producción:

```bash
npm run build
```

## Archivos principales

- `app/page.tsx`: estructura de las escenas, actores y lógica de progreso.
- `app/globals.css`: composición visual, profundidad, animaciones y adaptación responsive.
- `public/assets/`: paisajes y elementos gráficos separados por capas.
- `.openai/hosting.json`: configuración de despliegue en OpenAI Sites.

## Plugin instalable para Codex

El aprendizaje del proyecto está empaquetado como el plugin `cinematic-parallax-web`. Incluye el skill `$build-cinematic-parallax`, referencias de arquitectura por profundidad, movimiento dirigido por scroll y auditoría responsive.

Después de clonar el repositorio en Linux, macOS o Windows, registrar su marketplace local e instalar el plugin:

```bash
codex plugin marketplace add /ruta/al/magic-box-parallax
codex plugin add cinematic-parallax-web@magic-box-parallax
```

Abrir una nueva tarea de Codex y utilizarlo explícitamente:

```text
$build-cinematic-parallax Convierte esta idea en una experiencia web narrativa por escenas.
```

También puede activarse automáticamente cuando la solicitud menciona storytelling web, parallax multicapa, escenas cinematográficas o transiciones dirigidas por scroll.

## Estado

El proyecto es una exploración activa de narrativa web, dirección visual y parallax cinematográfico. La experiencia publicada contiene el recorrido completo desde el amanecer hasta la Luna y continuará evolucionando con nuevas transiciones, optimizaciones y detalles interactivos.
