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

    const setPointer = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        stage.style.setProperty("--mx", x.toFixed(3));
        stage.style.setProperty("--my", y.toFixed(3));
      });
    };

    const setScroll = () => {
      const amount = Math.min(window.scrollY, window.innerHeight * 1.2);
      stage.style.setProperty("--sy", `${amount}px`);
    };

    window.addEventListener("pointermove", setPointer, { passive: true });
    window.addEventListener("scroll", setScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", setPointer);
      window.removeEventListener("scroll", setScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main>
      <section className="hero" ref={stageRef} aria-label="Presentación de Magic Box">
        <div className="grain" aria-hidden="true" />
        <div className="orb orbOne layer back" aria-hidden="true" />
        <div className="orb orbTwo layer back" aria-hidden="true" />
        <div className="moon layer far" aria-hidden="true" />
        <div className="stars layer back" aria-hidden="true">✦　·　✧　　·　✦</div>

        <header className="nav shell">
          <a className="brand" href="#inicio" aria-label="Dulce Universo, inicio">
            <span className="brandMark">☾</span>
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

        <div className="heroContent shell" id="inicio">
          <div className="copy layer front">
            <p className="eyebrow">Una pequeña caja. Un gran universo.</p>
            <h1>Magic<br />Box<span>✦</span></h1>
            <p className="intro">
              Un ritual de color, calma y sorpresas para convertir
              cualquier tarde en una historia extraordinaria.
            </p>
            <div className="actions">
              <a className="primaryButton" href="#coleccion">Quiero la mía</a>
              <a className="textLink" href="#historia">Conoce su magia <b>↘</b></a>
            </div>
          </div>

          <div className="productScene layer product" aria-label="Caja rosa Magic Box">
            <div className="speech">Edición<br /><strong>Medianoche</strong><i /></div>
            <div className="sparkle s1">✦</div>
            <div className="sparkle s2">✧</div>
            <div className="boxShadow" />
            <div className="boxBase"><span /></div>
            <div className="boxLid">
              <div className="boxTop">
                <span className="miniStar">✦</span>
                <strong>Magic</strong>
                <em>BOX</em>
                <small>DULCE UNIVERSO</small>
              </div>
              <div className="boxSide" />
            </div>
          </div>
        </div>

        <div className="hill hillBack layer mid" aria-hidden="true" />
        <div className="forest layer near" aria-hidden="true">
          <div className="tree treeOne"><i /><span /></div>
          <div className="tree treeTwo"><i /><span /></div>
          <div className="tree treeThree"><i /><span /></div>
          <div className="tree treeFour"><i /><span /></div>
        </div>
        <div className="clouds layer closest" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
        <a className="scrollHint" href="#historia">
          <span>Desliza para descubrir</span>
          <i>↓</i>
        </a>
      </section>

      <section className="story" id="historia">
        <div className="storyIntro shell">
          <p className="sectionTag">Capítulo uno</p>
          <h2>Todo empieza<br />con un poco de <em>magia.</em></h2>
          <p>
            Diseñamos una experiencia para desconectarte del ruido
            y volver a jugar. Sin reglas. Sin prisa. Solo curiosidad.
          </p>
        </div>
        <div className="steps shell" id="descubre">
          {steps.map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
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
        <p>¿Lista para abrir otro universo?</p>
        <h2>La magia cabe<br />en tus manos.</h2>
        <a href="#inicio">Volver al comienzo <span>↑</span></a>
      </section>
    </main>
  );
}
