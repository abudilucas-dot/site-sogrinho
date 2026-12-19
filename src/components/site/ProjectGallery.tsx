import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { Maximize2, Play, X } from "lucide-react";
import { MediaLightbox, type LightboxItem } from "./MediaLightbox";
import { startSiteTransition } from "./siteTransition";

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
        <p>{project.detail}</p>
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
                <Play aria-hidden="true" /> Ver vídeo
              </button>
            </div>
            {showVideo && !mediaFailed && (
              <p className="project-case__media-caption">{project.video.description}</p>
            )}
            {mediaFailed && (
              <p role="status" className="project-case__media-caption">
                O vídeo não abriu. Toque em Ver vídeo para tentar de novo ou{" "}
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
  const gridColumns =
    projects.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  const thumbnailSizes =
    projects.length === 1
      ? "auto, min(calc(100vw - 3rem), 80rem)"
      : "auto, (min-width: 40rem) 50vw, calc(100vw - 3rem)";

  return (
    <>
      <div
        className={`craft-gallery grid items-start gap-4 ${gridColumns} ${projects.length === 4 ? "craft-gallery--complete" : ""}`}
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
              className={
                isSelected ? "project-case col-span-full" : "craft-gallery-photo bg-[#201915]"
              }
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
                className="group relative w-full overflow-hidden text-left"
                aria-expanded={isSelected}
                aria-controls={panelId}
              >
                {!isSelected && (
                  <>
                    <span className="sr-only">Abrir projeto</span>
                    <img
                      src={project.thumbnail}
                      srcSet={`${project.thumbnail} 700w, ${project.image} ${project.width}w`}
                      sizes={thumbnailSizes}
                      alt={project.alt}
                      width={project.width}
                      height={project.height}
                      decoding="async"
                      loading="lazy"
                      style={{ viewTransitionName: `photo-${project.id}` }}
                      className="aspect-[6/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035] lg:aspect-[5/6]"
                    />
                    <span className="absolute inset-0 bg-image-overlay" />
                    <span className="craft-gallery-photo__caption absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <span>
                        <small className="mb-1 block text-xs font-bold text-flame-soft">
                          {project.category}
                        </small>
                        <strong className="block font-display text-xl leading-tight text-image-foreground">
                          {project.title}
                        </strong>
                        {project.video && (
                          <small className="project-case__video-label">Foto e vídeo</small>
                        )}
                      </span>
                      <Maximize2
                        aria-hidden="true"
                        className="size-5 shrink-0 text-image-foreground"
                      />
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
