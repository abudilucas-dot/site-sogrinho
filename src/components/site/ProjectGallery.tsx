import { Maximize2, X } from "lucide-react";
import { useRef } from "react";

export type Project = {
  image: string;
  thumbnail: string;
  title: string;
  category: string;
  alt: string;
  width: number;
  height: number;
};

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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridColumns =
    projects.length === 1
      ? "grid-cols-1"
      : projects.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : projects.length === 4
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  const thumbnailSizes =
    projects.length === 1
      ? "auto, min(calc(100vw - 3rem), 80rem)"
      : "auto, (min-width: 48rem) 50vw, calc(100vw - 3rem)";

  return (
    <div className={`craft-gallery grid items-start gap-4 ${gridColumns}`}>
      {projects.map((project) => {
        const isSelected = selectedProject?.title === project.title;

        return (
          <article
            key={project.title}
            data-craft
            onKeyDown={(event) => {
              if (!isSelected || event.key !== "Escape") return;
              triggerRef.current?.focus({ preventScroll: true });
              onClose();
            }}
            className={`relative overflow-hidden ${
              isSelected
                ? "col-span-full border border-flame bg-[#080a0e] p-2 sm:p-3"
                : "craft-gallery-photo bg-[#201915]"
            }`}
          >
            {isSelected && (
              <button
                type="button"
                onClick={() => {
                  triggerRef.current?.focus({ preventScroll: true });
                  onClose();
                }}
                aria-label="Fechar imagem ampliada"
                className="absolute right-4 top-4 z-20 flex min-h-11 items-center gap-2 rounded-full bg-white px-4 font-bold text-[#111111] shadow-xl"
              >
                <X className="size-5" /> Fechar
              </button>
            )}

            <button
              type="button"
              ref={isSelected ? triggerRef : undefined}
              onClick={() => (isSelected ? onClose() : onSelect(project))}
              className="group relative block w-full overflow-hidden text-left"
              aria-expanded={isSelected}
            >
              <span className="sr-only">{isSelected ? "Fechar foto" : "Ampliar foto"}</span>
              <img
                src={isSelected ? project.image : project.thumbnail}
                srcSet={
                  isSelected
                    ? undefined
                    : `${project.thumbnail} 700w, ${project.image} ${project.width}w`
                }
                sizes={isSelected ? undefined : thumbnailSizes}
                alt={project.alt}
                width={project.width}
                height={project.height}
                decoding="async"
                loading={isSelected ? "eager" : "lazy"}
                className={
                  isSelected
                    ? "max-h-[75svh] min-h-[320px] w-full bg-black object-contain"
                    : "aspect-[6/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035] lg:aspect-[5/6]"
                }
              />
              {!isSelected && <span className="absolute inset-0 bg-image-overlay" />}
              <span
                className={
                  isSelected
                    ? "flex items-center justify-between gap-4 bg-[#080a0e] px-3 py-4 sm:px-5"
                    : "craft-gallery-photo__caption absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5"
                }
              >
                <span>
                  <small className="mb-1 block text-xs font-bold uppercase tracking-[0.18em] text-flame-soft">
                    {project.category}
                  </small>
                  <strong className="font-display text-xl text-image-foreground">
                    {project.title}
                  </strong>
                </span>
                {!isSelected && (
                  <span className="flex size-10 shrink-0 items-center justify-center border border-image-border bg-image-chip text-image-foreground backdrop-blur-sm">
                    <Maximize2 className="size-4" />
                  </span>
                )}
              </span>
            </button>
            {isSelected && (
              <div className="craft-gallery-reference">
                <a href="#contato" className="craft-button" onClick={() => onUseReference(project)}>
                  Usar como referência no orçamento
                </a>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
