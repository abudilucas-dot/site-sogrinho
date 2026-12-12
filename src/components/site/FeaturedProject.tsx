import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import "./featured-project.css";

type ProjectView = {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  video?: string;
};

type FeaturedProjectProps = {
  project: {
    title: string;
    summary: string;
    views: readonly [ProjectView, ProjectView, ProjectView];
  };
  onQuote: () => void;
};

export function FeaturedProject({ project, onQuote }: FeaturedProjectProps) {
  const [active, setActive] = useState(0);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const playerRef = useRef<HTMLVideoElement>(null);
  const view = project.views[active] ?? project.views[0];
  const showVideo = Boolean(view.video && !videoUnavailable);

  function chooseView(index: number, nextView: ProjectView) {
    if (!nextView.video) {
      playerRef.current?.pause();
      setActive(index);
      return;
    }

    // Mount the inline player while Safari still recognizes the tap as a user gesture.
    flushSync(() => {
      setActive(index);
      setVideoUnavailable(false);
    });

    const player = playerRef.current;
    if (!player) return;
    void player.play().catch((error: DOMException) => {
      if (playerRef.current !== player || error.name === "AbortError") return;
      // The native play button remains available if automatic playback is blocked.
      if (error.name !== "NotAllowedError") setVideoUnavailable(true);
    });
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

        <div className="featured-project__panel" data-craft>
          <div className="featured-project__stage">
            <div className="featured-project__controls" role="group" aria-label="Vistas do projeto">
              {project.views.map((entry, index) => (
                <button
                  key={entry.label}
                  type="button"
                  aria-controls="vistas-do-projeto descricoes-do-projeto"
                  aria-pressed={index === active}
                  onClick={() => chooseView(index, entry)}
                >
                  {entry.video ? (
                    <>
                      <Play aria-hidden="true" /> Ver abrir
                    </>
                  ) : (
                    entry.label
                  )}
                </button>
              ))}
            </div>
            <div id="vistas-do-projeto" className="featured-project__views">
              {project.views.map(({ label, image, alt, width, height }, index) => (
                <img
                  key={label}
                  className="featured-project__photo"
                  data-visible={index === active}
                  aria-hidden={index !== active || showVideo}
                  src={image}
                  alt={alt}
                  width={width}
                  height={height}
                  loading="lazy"
                  decoding="async"
                />
              ))}
              {showVideo && (
                <video
                  key={view.video}
                  ref={playerRef}
                  className="featured-project__video"
                  src={view.video}
                  poster={view.image}
                  aria-label={view.title}
                  width={view.width}
                  height={view.height}
                  controls
                  muted
                  playsInline
                  preload="none"
                  onError={() => setVideoUnavailable(true)}
                />
              )}
            </div>
          </div>

          <ul id="descricoes-do-projeto" className="featured-project__chapters">
            {project.views.map(({ label, title, description }, index) => (
              <li key={label} data-current={active === index}>
                <p className="craft-kicker">{label}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                {index === active && view.video && videoUnavailable && (
                  <p className="featured-project__status" role="status">
                    O vídeo não carregou. Toque em Ver abrir para tentar de novo.
                  </p>
                )}
              </li>
            ))}
          </ul>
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
