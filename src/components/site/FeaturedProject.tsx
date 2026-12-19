import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { ArrowDown, ArrowUpRight, Maximize2, Play } from "lucide-react";
import { MediaLightbox } from "./MediaLightbox";
import { MotionHeading } from "./MotionHeading";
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
  const [expanded, setExpanded] = useState(false);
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
    if (window.matchMedia("(max-width: 48rem)").matches) {
      player.parentElement?.scrollIntoView({ block: "start", behavior: "instant" });
    }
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
      className="featured-project craft-paper"
      data-craft
      aria-labelledby="destaque-titulo"
    >
      <div className="craft-shell" data-clear-floating-quote>
        <div className="featured-project__intro" data-craft>
          <div className="scene-intro">
            <p className="craft-kicker">Projeto em destaque</p>
            <MotionHeading id="destaque-titulo" lines={["Veja por dentro."]} />
          </div>
          <div className="scene-copy" data-craft>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
          </div>
        </div>

        <div className="featured-project__panel" data-craft>
          <div
            className="featured-project__controls"
            role="group"
            aria-label="Vistas do projeto"
            data-craft
          >
            {project.views.map((entry, index) => (
              <button
                key={entry.label}
                type="button"
                aria-controls="vistas-do-projeto descricoes-do-projeto"
                aria-pressed={index === active}
                onClick={() => chooseView(index, entry)}
              >
                <span className="featured-project__thumbnail" aria-hidden="true">
                  <img src={entry.image} alt="" loading="lazy" decoding="async" />
                  {entry.video && <Play />}
                </span>
                {entry.video ? "Ver abrir" : entry.label}
              </button>
            ))}
          </div>

          <div className="featured-project__stage" data-craft>
            <div
              id="vistas-do-projeto"
              className="featured-project__views"
              data-view={active}
              data-video={showVideo ? "" : undefined}
              style={
                showVideo
                  ? ({ "--video-ratio": view.width / view.height } as CSSProperties)
                  : undefined
              }
            >
              {project.views.map(({ label, image, alt, width, height }, index) => (
                <img
                  key={label}
                  className="featured-project__photo"
                  data-visible={index === active && !showVideo}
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

          <div className="featured-project__context" data-craft>
            <button
              type="button"
              className="media-open-button"
              onClick={() => {
                playerRef.current?.pause();
                setExpanded(true);
              }}
            >
              <Maximize2 aria-hidden="true" />{" "}
              {showVideo ? "Ampliar vídeo do destaque" : "Ampliar foto do destaque"}
            </button>

            <ul id="descricoes-do-projeto" className="featured-project__chapters">
              {project.views.map(({ label, title, description }, index) => (
                <li key={label} data-current={active === index}>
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

            <div className="featured-project__actions">
              <a className="craft-button craft-button--ink" href="#orcamento" onClick={onQuote}>
                Quero algo parecido <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="craft-text-link" href="#projetos">
                Ver mais trabalhos <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      {expanded && (
        <MediaLightbox
          items={[
            {
              src: showVideo ? view.video! : view.image,
              title: view.title,
              alt: view.alt,
              video: showVideo,
              poster: view.image,
            },
          ]}
          onClose={() => setExpanded(false)}
        />
      )}
    </section>
  );
}
