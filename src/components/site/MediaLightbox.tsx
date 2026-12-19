import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { lockPageScroll } from "./scrollLock";

export type LightboxItem = {
  src: string;
  title: string;
  alt?: string;
  video?: boolean;
  poster?: string;
};

export function MediaLightbox({
  items,
  initialIndex = 0,
  onClose,
}: {
  items: LightboxItem[];
  initialIndex?: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const item = items[index]!;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement as HTMLElement | null;
    const release = lockPageScroll();
    try {
      element.showModal();
    } catch {
      release();
      closeRef.current();
      return;
    }
    return () => {
      element.querySelectorAll("video").forEach((player) => player.pause());
      element.close();
      release();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const next = items[(index + 1) % items.length];
    if (next && !next.video && items.length > 1) {
      const image = new Image();
      image.src = next.src;
    }
  }, [index, items]);

  function change(direction: number) {
    video.current?.pause();
    setFailed(false);
    setIndex((current) => (current + direction + items.length) % items.length);
  }

  function close() {
    video.current?.pause();
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    onClose();
  }

  return createPortal(
    <dialog
      ref={dialog}
      className="media-lightbox"
      aria-label="Visualizador de projetos"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === "ArrowRight" && items.length > 1) {
          event.preventDefault();
          change(1);
        }
        if (event.key === "ArrowLeft" && items.length > 1) {
          event.preventDefault();
          change(-1);
        }
      }}
    >
      <div className="media-lightbox__toolbar">
        <p aria-live="polite">
          {item.title}
          {items.length > 1 && (
            <small>
              {" "}
              {index + 1} / {items.length}
            </small>
          )}
        </p>
        <div>
          {item.video && (
            <button
              type="button"
              aria-label="Tela cheia"
              onClick={() => {
                void video.current?.requestFullscreen?.().catch(() => {});
              }}
            >
              <Expand aria-hidden="true" />
            </button>
          )}
          <button type="button" autoFocus onClick={close} aria-label="Fechar visualizador">
            <X aria-hidden="true" />
            <span>Fechar</span>
          </button>
        </div>
      </div>
      <div className="media-lightbox__stage">
        {failed ? (
          <p role="status">
            Não foi possível carregar.{" "}
            <a href={item.src} target="_blank" rel="noreferrer">
              Abrir arquivo original
            </a>
            <button type="button" onClick={() => setFailed(false)}>
              Tentar novamente
            </button>
          </p>
        ) : item.video ? (
          <video
            ref={video}
            key={item.src}
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            muted
            playsInline
            preload="metadata"
            aria-label={item.title}
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt ?? item.title}
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {items.length > 1 && (
        <div className="media-lightbox__navigation">
          <button type="button" onClick={() => change(-1)} aria-label="Foto anterior">
            <ChevronLeft aria-hidden="true" /> Anterior
          </button>
          <button type="button" onClick={() => change(1)} aria-label="Próxima foto">
            Próxima <ChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>,
    document.body,
  );
}
