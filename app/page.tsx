"use client";

import { useEffect, useRef } from "react";

const steps = [
  ["01", "Elige tu universo", "Selecciona una caja inspirada en tu ánimo."],
  ["02", "Ábrela despacio", "Cada capa guarda un pequeño descubrimiento."],
  ["03", "Hazlo tuyo", "Combina, crea y comparte tu propio ritual."],
];

export default function Home() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let frame = 0;

    const paintPointer = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stage.style.setProperty(
          "--mx",
          ((event.clientX / window.innerWidth - 0.5) * 2).toFixed(3),
        );
        stage.style.setProperty(
          "--my",
          ((event.clientY / window.innerHeight - 0.5) * 2).toFixed(3),
        );
      });
    };

    const paintScroll = () => {
      stage.style.setProperty(
        "--sy",
        `${Math.min(window.scrollY, window.innerHeight)}px`,
      );
    };

    window.addEventListener("pointermove", paintPointer, { passive: true });
    window.addEventListener("scroll", paintScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", paintPointer);
      window.removeEventListener("scroll", paintScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main>
      <section
        className="hero"
        ref={stageRef}
        id="inicio"
        aria-label="Presentación de Magic Box"
      >
        <div className="sceneLayer layer skyLayer" aria-hidden="true">
          <img src="/assets/scene-sky-v3.png" alt="" />
        </div>
        <div className="sceneLayer layer farHillsLayer" aria-hidden="true">
          <img src="/assets/scene-far-hills-v3.png" alt="" />
        </div>
        <div className="sceneLayer layer midHillsLayer" aria-hidden="true">
          <img src="/assets/scene-mid-hills-v3.png" alt="" />
        </div>
        <div className="sceneLayer layer nearRidgesLayer" aria-hidden="true">
          <img src="/assets/scene-near-ridges-v3.png" alt="" />
        </div>
        <div className="sceneLayer layer treesLayer" aria-hidden="true">
          <img src="/assets/scene-trees-v3.png" alt="" />
        </div>
        <div className="heroShade" aria-hidden="true" />
        <div className="ambientGlow layer glowLayer" aria-hidden="true" />

        <header className="nav shell">
          <a className="brand" href="#inicio" aria-label="Dulce Universo, inicio">
            <span className="brandMark">✦</span>
            <span>Dulce<br />Universo</span>
          </a>
          <nav aria-label="Navegación principal">
            <a href="#historia">La historia</a>
            <a href="#descubre">Descubre</a>
            <a href="#coleccion">Colección</a>
          </nav>
          <a className="bag" href="#coleccion" aria-label="Ver colección">
            <span>02</span> Bolsita
          </a>
        </header>

        <div className="heroContent shell">
          <div className="copy layer copyLayer">
            <p className="eyebrow">Dulce Universo presenta</p>
            <h1>
              Magic
              <br />
              Box
            </h1>
            <p className="tagline">Una pequeña caja. Un gran universo.</p>
            <div className="actions">
              <a className="primaryButton" href="#coleccion">
                Descubre la caja <span>↘</span>
              </a>
              <a className="textLink" href="#historia">
                Conoce la historia
              </a>
            </div>
          </div>

          <div className="productScene layer productLayer">
            <div className="productAura" aria-hidden="true" />
            <img
              className="productImage"
              src="/assets/magic-box-v2.png"
              alt="Caja rosa Magic Box abierta con luz y estrellas en su interior"
            />
            <div className="floatingNote">
              <span>Edición</span>
              <strong>Medianoche</strong>
            </div>
            <span className="spark sparkOne" aria-hidden="true">✦</span>
            <span className="spark sparkTwo" aria-hidden="true">✦</span>
            <span className="spark sparkThree" aria-hidden="true">·</span>
          </div>
        </div>

        <div className="sceneLayer layer cloudsLayer" aria-hidden="true">
          <img src="/assets/scene-clouds-v3.png" alt="" />
        </div>

        <a className="scrollHint" href="#historia">
          <span>Desliza para descubrir</span>
          <i>↓</i>
        </a>
      </section>

      <section className="story" id="historia">
        <div className="storyIntro shell">
          <p className="sectionTag">Capítulo uno</p>
          <h2>
            Todo empieza
            <br />
            con un poco de <em>magia.</em>
          </h2>
          <p>
            Diseñamos una experiencia para desconectarte del ruido y volver a
            jugar. Sin reglas. Sin prisa. Solo curiosidad.
          </p>
        </div>

        <div className="steps shell" id="descubre">
          {steps.map(([number, title, description]) => (
            <article key={number}>
              <span className="stepNumber">{number}</span>
              <div className={`stepPlanet planet${number}`} aria-hidden="true">
                <i />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="collection" id="coleccion">
        <div className="collectionStars" aria-hidden="true">✦　·　✧　　✦　·</div>
        <p>El próximo capítulo es tuyo</p>
        <h2>
          La magia cabe
          <br />
          en tus manos.
        </h2>
        <a href="#inicio">
          Volver al comienzo <span>↑</span>
        </a>
      </section>
    </main>
  );
}
