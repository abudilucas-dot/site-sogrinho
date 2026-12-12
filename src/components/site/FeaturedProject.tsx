import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./featured-project.css";

type ProjectView = {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
};

type FeaturedProjectProps = {
  project: {
    title: string;
    summary: string;
    openingSequence: string;
    views: readonly [ProjectView, ProjectView, ProjectView];
  };
  onQuote: () => void;
};

const columns = 4;
const rows = 3;
const lastFrame = columns * rows - 1;
const openingStart = 0.16;
const detailStart = 0.72;

export function FeaturedProject({ project, onQuote }: FeaturedProjectProps) {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const chapters = useRef<HTMLOListElement>(null);
  const opening = useRef<HTMLImageElement>(null);
  const manualScroll = useRef<number | null>(null);

  useEffect(() => {
    const showcase = panel.current;
    const layout = showcase?.parentElement;
    const media = stage.current;
    const list = chapters.current;
    const film = opening.current;
    if (!showcase || !layout || !media || !list || !film) return;

    if (film.complete && film.naturalWidth) film.setAttribute("data-loaded", "");

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stacked = window.matchMedia("(max-width: 48rem)");
    const roomToPin = window.matchMedia("(min-height: 33rem)");
    const steps = Array.from(list.children);
    let frame = 0;
    let still = -1;

    function update() {
      frame = 0;
      if (!showcase || !layout || !media || !film || preference.matches) return;
      const bounds = layout.getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom < 0) return;
      if (stacked.matches && !roomToPin.matches) return;
      if (manualScroll.current !== null && Math.abs(scrollY - manualScroll.current) < 56) return;
      manualScroll.current = null;
      media.removeAttribute("data-manual-view");

      let current = 0;
      let openingProgress = 0;
      if (stacked.matches) {
        const panelBounds = showcase.getBoundingClientRect();
        const distance = bounds.height - panelBounds.height;
        if (distance <= 0) return;
        const progress = (panelBounds.top - bounds.top) / distance;
        current = progress >= detailStart ? 2 : progress >= openingStart ? 1 : 0;
        openingProgress = (progress - openingStart) / (detailStart - openingStart);
      } else {
        const marker = innerHeight * 0.53;
        const positions = steps.map((step) => step.getBoundingClientRect());
        current = positions.reduce(
          (match, position, index) => (position.top <= marker ? index : match),
          0,
        );
        const shot = positions[1];
        if (shot) openingProgress = (marker - shot.top) / (shot.height * 0.86);
      }
      setActive(current);

      if (current !== 1) return;
      const progress = Math.min(1, Math.max(0, openingProgress));
      const next = Math.round(progress * lastFrame);
      if (next === still) return;
      still = next;
      film.style.setProperty("--film-x", `${(-(next % columns) * 100) / columns}%`);
      film.style.setProperty("--film-y", `${(-Math.floor(next / columns) * 100) / rows}%`);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);
    };
  }, []);

  function chooseView(index: number) {
    manualScroll.current = window.scrollY;
    stage.current?.setAttribute("data-manual-view", "");
    setActive(index);
  }

  return (
    <section
      id="destaque"
      tabIndex={-1}
      className="featured-project craft-dark"
      data-craft
      aria-labelledby="destaque-titulo"
    >
      <div className="craft-shell" data-clear-floating-quote>
        <div className="featured-project__intro">
          <div>
            <p className="craft-kicker">Projeto em destaque</p>
            <h2 id="destaque-titulo">Veja por dentro.</h2>
          </div>
          <div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
          </div>
        </div>

        <div className="featured-project__layout">
          <div className="featured-project__panel" ref={panel}>
            <div className="featured-project__stage" ref={stage} data-view={active}>
              <div id="vistas-do-projeto" className="featured-project__views">
                {project.views.map(({ label, image, alt, width, height }, index) => (
                  <div
                    className="featured-project__view"
                    key={label}
                    data-visible={index === active}
                    aria-hidden={index !== active}
                  >
                    <img
                      className="featured-project__photo"
                      src={image}
                      alt={alt}
                      width={width}
                      height={height}
                      loading="lazy"
                      decoding="async"
                    />
                    {index === 1 && (
                      <img
                        ref={opening}
                        className="featured-project__film"
                        loading="lazy"
                        src={project.openingSequence}
                        alt=""
                        width={1440}
                        height={1350}
                        decoding="async"
                        onLoad={(event) => event.currentTarget.setAttribute("data-loaded", "")}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div
                className="featured-project__controls"
                role="group"
                aria-label="Vistas do projeto"
              >
                {project.views.map(({ label }, index) => (
                  <button
                    key={label}
                    type="button"
                    aria-controls="vistas-do-projeto descricoes-do-projeto"
                    aria-pressed={index === active}
                    onClick={() => chooseView(index)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <ol id="descricoes-do-projeto" className="featured-project__chapters" ref={chapters}>
              {project.views.map(({ label, title, description }, index) => (
                <li key={label} data-current={active === index}>
                  <div>
                    <p className="craft-kicker">{label}</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="featured-project__actions">
          <a className="craft-button" href="#contato" onClick={onQuote}>
            Quero algo parecido <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="craft-text-link" href="#projetos">
            Ver mais trabalhos <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
