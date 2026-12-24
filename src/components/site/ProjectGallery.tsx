import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { Maximize2, Play, X } from "lucide-react";
import { MediaLightbox, type LightboxItem } from "./MediaLightbox";
import { startSiteTransition } from "./siteTransition";
import "./project-cases.css";

export type Project = {
  id: string;
  image: string;
  thumbnail: string;
  title: string;
  category: string;
  alt: string;
  width: number;
  height: number;
  detail: string;
  piece: string;
  purpose?: string;
  video?: { src: string; poster: string; description: string; width: number; height: number };
};

function ProjectCase({
  project,
  onUseReference,
  onExpand,
}: {
  project: Project;
  onUseReference: () => void;
  onExpand: (video: boolean) => void;
}) {
  const [showVideo, setShowVideo] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const video = showVideo && !mediaFailed ? project.video : undefined;

  function playVideo() {
    flushSync(() => {
      setMediaFailed(false);
      setShowVideo(true);
    });
    const video = player.current;
    if (window.matchMedia("(max-width: 48rem)").matches) {
      video
        ?.closest(".project-case__media")
        ?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    void video?.play().catch((error: DOMException) => {
      if (
        video !== player.current ||
        error.name === "AbortError" ||
        error.name === "NotAllowedError"
      )
        return;
      setMediaFailed(true);
    });
  }

  return (
    <div className="project-case__layout">
      <div
        className="project-case__media"
        data-video={video ? "" : undefined}
        style={
          {
            viewTransitionName: `photo-${project.id}`,
            "--video-ratio": video && video.width / video.height,
          } as CSSProperties
        }
      >
        {video ? (
          <video
            ref={player}
            aria-label={`Vídeo de ${project.title}`}
            src={video.src}
            poster={video.poster}
            width={video.width}
            height={video.height}
            controls
            muted
            playsInline
            preload="none"
            onError={() => setMediaFailed(true)}
          />
        ) : (
          <img
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="project-case__copy">
        <p className="craft-kicker">{project.category}</p>
        <h3>{project.title}</h3>
        <dl className="project-case__facts">
          <div>
            <dt>Peça / conjunto</dt>
            <dd>{project.piece || project.title}</dd>
          </div>
          <div>
            <dt>{project.purpose ? "Função no projeto" : "Aplicação"}</dt>
            <dd>{project.purpose || project.category}</dd>
          </div>
          <div className="project-case__observation">
            <dt>O que observar</dt>
            <dd>{project.detail}</dd>
          </div>
        </dl>
        {project.video && (
          <>
            <div className="project-case__views" role="group" aria-label="Mídia da instalação">
              <button
                type="button"
                aria-pressed={!showVideo || mediaFailed}
                onClick={() => {
                  player.current?.pause();
                  setShowVideo(false);
                  setMediaFailed(false);
                }}
              >
                Foto
              </button>
              <button type="button" aria-pressed={showVideo && !mediaFailed} onClick={playVideo}>
                <Play aria-hidden="true" /> Reproduzir vídeo
              </button>
            </div>
            {showVideo && !mediaFailed && (
              <p className="project-case__media-caption">{project.video.description}</p>
            )}
            {mediaFailed && (
              <p role="status" className="project-case__media-caption">
                O vídeo não abriu. Toque em Reproduzir vídeo para tentar de novo ou{" "}
                <a href={project.video.src}>abra o arquivo</a>.
              </p>
            )}
          </>
        )}
        <button
          type="button"
          className="media-open-button"
          onClick={() => {
            player.current?.pause();
            onExpand(Boolean(video));
          }}
        >
          <Maximize2 aria-hidden="true" /> {video ? "Ampliar vídeo" : "Ampliar foto"}
        </button>
        <div className="project-case__actions">
          <a className="craft-button" href="#orcamento" onClick={onUseReference}>
            Usar como referência no orçamento
          </a>
          {(!showVideo || mediaFailed) && (
            <a
              className="project-case__original"
              href={project.image}
              target="_blank"
              rel="noreferrer"
            >
              Abrir foto original
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectGallery({
  projects,
  selectedProject,
  onSelect,
  onClose,
  onUseReference,
}: {
  projects: Project[];
  selectedProject: Project | null;
  onSelect: (project: Project) => void;
  onClose: () => void;
  onUseReference: (project: Project) => void;
}) {
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const thumbnailSizes =
    projects.length === 1
      ? "auto, min(calc(100vw - 3rem), 80rem)"
      : "auto, (min-width: 80rem) 38rem, (min-width: 40rem) 50vw, calc(100vw - 3rem)";

  return (
    <>
      <div
        className="craft-gallery project-gallery"
        data-single={projects.length === 1 ? "" : undefined}
      >
        {projects.map((project) => {
          const isSelected = selectedProject?.id === project.id;
          const panelId = `${project.id}-detalhes`;
          const triggerId = `${project.id}-abrir`;

          function closeProject() {
            startSiteTransition(() => {
              flushSync(onClose);
              const trigger = document.getElementById(triggerId);
              trigger?.focus({ preventScroll: true });
            });
          }

          return (
            <article
              key={project.id}
              id={project.id}
              data-craft
              onKeyDown={(event) => {
                if (isSelected && event.key === "Escape") closeProject();
              }}
              className={isSelected ? "project-case project-gallery__expanded" : "project-card"}
            >
              <button
                id={triggerId}
                type="button"
                hidden={isSelected}
                onClick={() => {
                  startSiteTransition(() => {
                    flushSync(() => onSelect(project));
                    document.getElementById(`${panelId}-fechar`)?.focus({ preventScroll: true });
                  });
                }}
                className="project-card__trigger"
                aria-expanded={isSelected}
                aria-controls={panelId}
                aria-labelledby={`${triggerId}-title ${triggerId}-action`}
                aria-describedby={`${triggerId}-summary`}
              >
                {!isSelected && (
                  <>
                    <span
                      className="project-card__image"
                      data-portrait={project.height > project.width ? "" : undefined}
                    >
                      <img
                        src={project.thumbnail}
                        srcSet={`${project.thumbnail} 700w, ${project.image} ${project.width}w`}
                        sizes={thumbnailSizes}
                        alt=""
                        width={project.width}
                        height={project.height}
                        decoding="async"
                        loading="lazy"
                        style={{ viewTransitionName: `photo-${project.id}` }}
                      />
                      {project.video && (
                        <span className="project-card__video-label">
                          <Play aria-hidden="true" /> Vídeo disponível
                        </span>
                      )}
                    </span>
                    <span className="project-card__copy">
                      <small className="project-card__category">{project.category}</small>
                      <strong id={`${triggerId}-title`} className="project-card__title">
                        {project.title}
                      </strong>
                      <span id={`${triggerId}-summary`} className="project-card__summary">
                        {project.detail}
                      </span>
                      <span id={`${triggerId}-action`} className="project-card__action">
                        Ver projeto <Maximize2 aria-hidden="true" />
                      </span>
                    </span>
                  </>
                )}
              </button>
              <div id={panelId} hidden={!isSelected} data-clear-floating-quote>
                {isSelected && (
                  <>
                    <button
                      id={`${panelId}-fechar`}
                      type="button"
                      onClick={closeProject}
                      className="project-case__close"
                    >
                      <X aria-hidden="true" /> Fechar projeto
                    </button>
                    <ProjectCase
                      project={project}
                      onUseReference={() => onUseReference(project)}
                      onExpand={(video) => {
                        if (video && project.video)
                          setLightbox({
                            items: [
                              {
                                src: project.video.src,
                                title: project.title,
                                video: true,
                                poster: project.video.poster,
                              },
                            ],
                            index: 0,
                          });
                        else
                          setLightbox({
                            items: projects.map((entry) => ({
                              src: entry.image,
                              alt: entry.alt,
                              title: entry.title,
                            })),
                            index: projects.indexOf(project),
                          });
                      }}
                    />
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {lightbox && (
        <MediaLightbox
          items={lightbox.items}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
