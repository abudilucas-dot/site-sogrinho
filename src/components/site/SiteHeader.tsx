import { useId, useRef, useState } from "react";
import { Menu, MessageCircle, RotateCw, X } from "lucide-react";

import { useActiveSection } from "./useActiveSection";

const links = [
  ["Início", "#inicio"],
  ["Peças e acessórios", "#servicos"],
  ["Projetos", "#projetos"],
  ["Vídeos", "#videos"],
  ["Sobre", "#sobre"],
  ["Contato", "#contato"],
] as const;

export function SiteHeader({
  whatsappUrl,
  companyName,
  logoSrc,
}: {
  whatsappUrl: string;
  companyName: string;
  logoSrc: string;
}) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <header
      onKeyDown={(event) => {
        if (!open || event.key !== "Escape") return;
        setOpen(false);
        trigger.current?.focus();
      }}
      className="craft-header sticky inset-x-0 top-0 z-50 isolate border-b"
      style={{
        color: "#ffffff",
        transform: "translateZ(0)",
      }}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[83rem] items-center justify-between px-5 lg:px-8">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="group flex min-w-0 items-center"
          aria-label="Ir para o início"
        >
          <img
            src={logoSrc}
            alt={`${companyName} — Acessórios para churrasqueiras`}
            width={440}
            height={148}
            className="h-[3.25rem] w-auto max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-14 sm:max-w-[200px]"
          />
        </a>

        <nav
          className="craft-header__nav hidden items-center gap-7 lg:flex"
          aria-label="Navegação principal"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              className="text-sm font-medium text-header-muted transition-colors hover:text-header-foreground"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="craft-header__quote hidden items-center gap-2 bg-flame px-5 py-3 text-sm font-bold text-flame-foreground transition-colors hover:bg-flame-strong lg:inline-flex"
        >
          <MessageCircle className="size-4" /> Solicitar orçamento
        </a>

        <button
          type="button"
          ref={trigger}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
          className="flex size-11 shrink-0 items-center justify-center border transition-colors hover:border-flame hover:text-flame lg:hidden"
          style={{ borderColor: "rgba(255,255,255,0.18)", color: "#ffffff" }}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <nav
        id={menuId}
        hidden={!open}
        className="craft-header__menu border-t px-5 py-5 lg:hidden"
        aria-label="Navegação para celular"
      >
        <div className="mx-auto flex max-w-7xl flex-col">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              onClick={() => setOpen(false)}
              className="border-b border-dark-border py-4 font-display text-lg text-dark-foreground"
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 border-b border-dark-border py-4 text-left font-display text-lg text-dark-foreground"
          >
            <RotateCw aria-hidden="true" className="size-4" /> Atualizar página
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-center gap-2 bg-flame px-5 py-4 font-bold text-flame-foreground"
          >
            <MessageCircle className="size-5" /> Solicitar orçamento
          </a>
        </div>
      </nav>
    </header>
  );
}
