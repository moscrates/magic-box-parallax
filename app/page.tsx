"use client";

import { useEffect, useRef } from "react";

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
      const maxTravel = window.innerHeight * 0.5;
      stage.style.setProperty(
        "--sy",
        `${Math.min(window.scrollY, maxTravel)}px`,
      );
    };

    paintScroll();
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
        <div className="heroStage">
          <div className="sceneLayer layer skyBaseLayer" aria-hidden="true">
            <img src="/assets/scene-sky-base-v4.png" alt="" />
          </div>
          <div className="sceneLayer layer starsFarLayer" aria-hidden="true">
            <img src="/assets/scene-stars-far-v4.png" alt="" />
          </div>
          <div className="sceneLayer layer starsNearLayer" aria-hidden="true">
            <img src="/assets/scene-stars-near-v4.png" alt="" />
          </div>
          <div className="sceneLayer layer planetsLayer" aria-hidden="true">
            <img src="/assets/scene-planets-v4.png" alt="" />
          </div>
          <div className="sceneLayer layer upperCloudLayer" aria-hidden="true">
            <img src="/assets/scene-upper-cloud-v4.png" alt="" />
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
            <nav aria-label="Profundidades de la escena">
              <span>Cielo</span>
              <span>Órbita</span>
              <span>Primer plano</span>
            </nav>
            <div className="bag" aria-label="Once capas de profundidad">
              <span>11</span> Capas
            </div>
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
              <div className="actions" aria-label="Instrucciones de interacción">
                <span className="primaryButton">
                  Explora con el cursor <span>↗</span>
                </span>
                <span className="textLink">11 planos de profundidad</span>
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

          <div className="scrollHint" aria-hidden="true">
            <span>Mueve el cursor · desliza</span>
            <i>↓</i>
          </div>
        </div>
      </section>
    </main>
  );
}
