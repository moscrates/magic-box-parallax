"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

const particles = [
  { dx: -210, dy: -210, size: 19, delay: 0, glyph: "✦" },
  { dx: -145, dy: -315, size: 11, delay: 0.4, glyph: "·" },
  { dx: -75, dy: -225, size: 8, delay: 0.8, glyph: "✧" },
  { dx: -18, dy: -355, size: 16, delay: 0.2, glyph: "✦" },
  { dx: 48, dy: -245, size: 9, delay: 1.1, glyph: "·" },
  { dx: 105, dy: -335, size: 13, delay: 0.6, glyph: "✧" },
  { dx: 175, dy: -230, size: 21, delay: 1.4, glyph: "✦" },
  { dx: 250, dy: -290, size: 8, delay: 0.3, glyph: "·" },
  { dx: -265, dy: -135, size: 9, delay: 1.2, glyph: "✧" },
  { dx: -115, dy: -145, size: 12, delay: 0.9, glyph: "✦" },
  { dx: 85, dy: -125, size: 7, delay: 0.5, glyph: "·" },
  { dx: 220, dy: -150, size: 14, delay: 1.5, glyph: "✧" },
  { dx: -45, dy: -175, size: 10, delay: 1.8, glyph: "✦" },
  { dx: 145, dy: -190, size: 8, delay: 0.7, glyph: "·" },
];

const clampRange = (value: number, start: number, end: number) =>
  Math.min(Math.max((value - start) / (end - start), 0), 1);

export default function Home() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let pointerFrame = 0;
    let scrollFrame = 0;
    const introFrame = requestAnimationFrame(() => stage.classList.add("is-ready"));

    const paintPointer = (event: PointerEvent) => {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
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

    const resetPointer = () => {
      stage.style.setProperty("--mx", "0");
      stage.style.setProperty("--my", "0");
    };

    const paintScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const travel = Math.max(stage.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(-stage.getBoundingClientRect().top / travel, 0), 1);
        const open = clampRange(progress, 0.34, 0.68);
        const chapter = clampRange(progress, 0.72, 0.94);
        const copyFade = clampRange(progress, 0.16, 0.48);

        stage.style.setProperty("--p", progress.toFixed(4));
        stage.style.setProperty("--open", open.toFixed(4));
        stage.style.setProperty("--chapter", chapter.toFixed(4));
        stage.style.setProperty("--copy-fade", copyFade.toFixed(4));
        stage.dataset.act = progress < 0.34 ? "1" : progress < 0.72 ? "2" : "3";
      });
    };

    paintScroll();
    window.addEventListener("pointermove", paintPointer, { passive: true });
    window.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", paintScroll, { passive: true });
    window.addEventListener("resize", paintScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", paintPointer);
      window.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", paintScroll);
      window.removeEventListener("resize", paintScroll);
      cancelAnimationFrame(introFrame);
      cancelAnimationFrame(pointerFrame);
      cancelAnimationFrame(scrollFrame);
    };
  }, []);

  return (
    <main>
      <section
        className="hero"
        ref={stageRef}
        id="inicio"
        data-act="1"
        aria-label="Experiencia cinematográfica Magic Box"
      >
        <div className="heroStage">
          <div className="sceneLayer layer skyBaseLayer" aria-hidden="true">
            <img src="/assets/scene-sky-base-v4.png" alt="" fetchPriority="high" />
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
          <div className="cameraVignette" aria-hidden="true" />
          <div className="ambientGlow layer glowLayer" aria-hidden="true" />

          <header className="nav shell">
            <a className="brand" href="#inicio" aria-label="Dulce Universo, inicio">
              <span className="brandMark">✦</span>
              <span>Dulce<br />Universo</span>
            </a>
            <nav aria-label="Actos de la experiencia">
              <span>Encuentro</span>
              <span>Apertura</span>
              <span>Umbral</span>
            </nav>
            <div className="bag" aria-label="Once capas de profundidad">
              <span>11</span> Capas
            </div>
          </header>

          <aside className="actIndicator" aria-hidden="true">
            <span className="actNumber">01</span>
            <div className="actTrack"><i /></div>
            <div className="actNames">
              <span>Encuentro</span>
              <span>Apertura</span>
              <span>Umbral</span>
            </div>
            <span className="actTotal">03</span>
          </aside>

          <div className="heroContent shell">
            <div className="copy layer copyLayer">
              <div className="copyEntrance">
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
                  <span className="textLink">Desliza para abrirla</span>
                </div>
              </div>
            </div>

            <div className="productScene layer productLayer">
              <div className="productEntrance">
                <div className="productAura" aria-hidden="true" />
                <div className="boxBeam" aria-hidden="true" />
                <div className="boxPortal" aria-hidden="true" />

                <div className="particleField" aria-hidden="true">
                  {particles.map((particle, index) => (
                    <span
                      key={`${particle.dx}-${particle.dy}`}
                      style={{
                        "--dx": `${particle.dx}px`,
                        "--dy": `${particle.dy}px`,
                        "--size": `${particle.size}px`,
                        "--delay": `${particle.delay}s`,
                      } as CSSProperties}
                    >
                      <i>{particle.glyph}</i>
                    </span>
                  ))}
                </div>

                <img
                  className="productImage"
                  src="/assets/magic-box-v2.png"
                  alt="Caja rosa Magic Box abierta con luz y estrellas en su interior"
                  fetchPriority="high"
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
          </div>

          <div className="chapterReveal shell">
            <div>
              <p>Capítulo I · El umbral</p>
              <h2>
                Lo imposible
                <br />
                <em>cabe aquí.</em>
              </h2>
              <span>La historia comienza donde termina la gravedad.</span>
            </div>
          </div>

          <div className="sceneLayer layer cloudsLayer" aria-hidden="true">
            <img src="/assets/scene-clouds-v3.png" alt="" />
          </div>

          <div className="scrollHint" aria-hidden="true">
            <span>Desliza para entrar</span>
            <i>↓</i>
          </div>
        </div>
      </section>
    </main>
  );
}
