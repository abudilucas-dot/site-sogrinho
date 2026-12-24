import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, Plus, type LucideIcon } from "lucide-react";
import { MeasurementGuide } from "./MeasurementGuide";
import { startSiteTransition } from "./siteTransition";
import type { MeasurementDraft, MeasurementGuideSpec } from "./measurements";
import { axesByView, labels } from "./measurements";
import { useCatalogAssembly } from "./useCatalogAssembly";
import "./catalog-assembly.css";

export type CatalogPart = {
  icon: LucideIcon;
  part: string;
  title: string;
  description: string;
  details?: {
    purpose?: string;
    fit?: string;
    send?: string;
  };
};

export type PartExample = {
  image: string;
  thumbnail?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  project: string;
};

const drawingPoints = [
  { part: "frame", label: "Moldura" },
  { part: "inox-door", label: "Porta" },
  { part: "grate", label: "Grelha" },
] as const;

export function CatalogExplorer({
  parts,
  examples,
  guides,
  drafts,
  onDraft,
  onQuote,
  onOpenProject,
}: {
  parts: readonly CatalogPart[];
  examples: Partial<Record<string, PartExample>>;
  guides: Record<string, MeasurementGuideSpec>;
  drafts: Record<string, MeasurementDraft>;
  onDraft: (part: string, draft: MeasurementDraft) => void;
  onQuote: (piece: string) => void;
  onOpenProject: (project: string) => void;
}) {
  const [selected, setSelected] = useState("grate");
  const [view, setView] = useState<"drawing" | "photo" | "measure">("drawing");
  const [photoTransition, setPhotoTransition] = useState(false);
  const { region, visual, phase } = useCatalogAssembly();
  const transition = useRef<ViewTransition | undefined>(undefined);
  const viewRequest = useRef(0);
  const current = parts.find(({ part }) => part === selected) ?? parts[0]!;
  const example = examples[current.part];
  const guide = guides[current.part];
  const showingPhoto = view === "photo" && !!example;
  const showingMeasure = view === "measure" && !!guide;
  const isOven = current.part === "oven";

  function cancelTransition() {
    viewRequest.current++;
    transition.current?.skipTransition();
    transition.current = undefined;
    visual.current?.removeAttribute("data-switching-view");
  }

  function choosePart(part: string) {
    cancelTransition();
    setSelected(part);
    setPhotoTransition(false);
  }

  function switchView(nextView: "drawing" | "photo") {
    const frame = visual.current;
    if (transition.current) {
      cancelTransition();
      setView(nextView);
      return;
    }
    if (!frame || showingMeasure || !example) {
      setView(nextView);
      return;
    }
    if ((nextView === "photo") === showingPhoto) return;

    frame.setAttribute("data-switching-view", nextView);
    const request = ++viewRequest.current;
    const active = startSiteTransition(async () => {
      if (request !== viewRequest.current) return;
      flushSync(() => setView(nextView));
      const photo = frame.querySelector("img");
      if (transition.current && photo) {
        // Give the photo a chance to enter the snapshot, even on the first tap.
        await Promise.race([
          photo.decode().catch(() => {}),
          new Promise<void>((resolve) => window.setTimeout(resolve, 120)),
        ]);
      }
    });
    transition.current = active;
    if (active) {
      const cleanup = () => {
        if (transition.current === active) cancelTransition();
      };
      void active.finished.then(cleanup, cleanup);
    } else {
      frame.removeAttribute("data-switching-view");
    }
  }

  function showMeasurements() {
    cancelTransition();
    setPhotoTransition(showingPhoto);
    setView("measure");
  }

  return (
    <div
      className="part-explorer"
      id="produtos"
      ref={region}
      data-assembly={phase}
      data-clear-floating-quote
    >
      <div className="part-explorer__presentation" id="part-explorer-apresentacao" data-craft>
        <div className="part-explorer__views" role="group" aria-label="Modo de visualização">
          <button
            type="button"
            aria-pressed={!showingPhoto && !showingMeasure}
            onClick={() => switchView("drawing")}
          >
            Desenho
          </button>
          {example && (
            <button type="button" aria-pressed={showingPhoto} onClick={() => switchView("photo")}>
              Foto real
            </button>
          )}
          {guide && (
            <button type="button" aria-pressed={showingMeasure} onClick={showMeasurements}>
              Onde medir
            </button>
          )}
        </div>
        <div className="part-explorer__visual" ref={visual}>
          {showingMeasure ? (
            <div className="part-explorer__measure" key={current.part}>
              <MeasurementGuide
                guide={guide}
                draft={drafts[current.title] ?? { values: {} }}
                onChange={(draft) => onDraft(current.title, draft)}
              />
              {photoTransition && example && (
                <img
                  className="part-explorer__measure-transition"
                  src={example.image}
                  alt=""
                  aria-hidden="true"
                />
              )}
            </div>
          ) : showingPhoto ? (
            <figure className="part-explorer__example" data-part={current.part} key={example.image}>
              <div className="part-explorer__example-photo">
                <img
                  src={example.thumbnail ?? example.image}
                  srcSet={
                    example.thumbnail
                      ? `${example.thumbnail} 700w, ${example.image} ${example.width}w`
                      : undefined
                  }
                  sizes="(max-width: 42rem) calc(100vw - 2.15rem), (max-width: 83rem) 64vw, 52rem"
                  width={example.width}
                  height={example.height}
                  alt={example.alt}
                  decoding="async"
                />
              </div>
              <figcaption>{example.caption}</figcaption>
            </figure>
          ) : (
            <div className="metal-drawing" data-part={current.part}>
              <i
                className="metal-drawing__caliper metal-drawing__caliper--top"
                aria-hidden="true"
              />
              <i
                className="metal-drawing__caliper metal-drawing__caliper--side"
                aria-hidden="true"
              />
              <div className="metal-drawing__assembly" aria-hidden="true">
                {isOven ? (
                  <div className="metal-drawing__oven">
                    <div className="metal-drawing__oven-mouth" />
                  </div>
                ) : (
                  <>
                    <div className="metal-drawing__part metal-drawing__back" />
                    <div className="metal-drawing__part metal-drawing__support" />
                    <div className="metal-drawing__part metal-drawing__grate" />
                    <div className="metal-drawing__part metal-drawing__frame" />
                    <div className="metal-drawing__granite" />
                    <div className="metal-drawing__part metal-drawing__door">
                      <i />
                    </div>
                    <div className="metal-drawing__part metal-drawing__base">
                      <i />
                    </div>
                    <div className="metal-drawing__part metal-drawing__wood" />
                  </>
                )}
              </div>
              {!isOven &&
                drawingPoints.map(({ part, label }) => (
                  <button
                    key={part}
                    type="button"
                    className="metal-drawing__point"
                    data-point={part}
                    aria-pressed={current.part === part}
                    aria-controls="part-explorer-texto"
                    onClick={() => choosePart(part)}
                  >
                    <Plus aria-hidden="true" /> {label}
                  </button>
                ))}
              <span>Vista ilustrativa</span>
            </div>
          )}
        </div>

        <div className="part-explorer__choices" role="group" aria-label="Escolha uma peça">
          {parts.map(({ icon: Icon, part, title }) => (
            <button
              key={part}
              type="button"
              aria-pressed={current.part === part}
              aria-controls="part-explorer-apresentacao"
              onClick={() => choosePart(part)}
            >
              <span className="part-explorer__thumbnail" aria-hidden="true">
                {examples[part] ? (
                  <img
                    src={examples[part]!.thumbnail ?? examples[part]!.image}
                    alt=""
                    width="72"
                    height="60"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <Icon />
                )}
              </span>
              <span className="part-explorer__choice-label">
                {title}
                <small>{examples[part] ? "Foto real" : "Ilustração"}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="part-explorer__copy">
          <div aria-live="polite" id="part-explorer-texto">
            <div className="part-explorer__description" key={current.part}>
              <h3>{current.title}</h3>
              <dl className="part-explorer__details">
                <div>
                  <dt>Para que serve</dt>
                  <dd>{current.details?.purpose ?? current.description}</dd>
                </div>
                <div>
                  <dt>Onde encaixa</dt>
                  <dd>{current.details?.fit ?? guide?.instructions ?? "Conforme o projeto."}</dd>
                </div>
                <div>
                  <dt>O que enviar</dt>
                  <dd>
                    {current.details?.send ??
                      (guide
                        ? `Foto do local e medidas de ${axesByView[guide.view].map((axis) => labels[axis].toLowerCase()).join(", ")}.`
                        : "Foto do local e descrição da peça desejada.")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="part-explorer__actions">
            <a
              className="craft-button craft-button--ink"
              href="#orcamento"
              onClick={() => onQuote(current.title)}
            >
              {showingMeasure ? "Continuar para o orçamento" : "Orçar esta peça"}{" "}
              <ArrowUpRight aria-hidden="true" />
            </a>
            {example && (
              <a
                className="craft-text-link"
                href={example.project === "destaque" ? "#destaque" : `#${example.project}`}
                onClick={() => onOpenProject(example.project)}
              >
                Ver a instalação
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
