import { useState } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Wrench } from "lucide-react";
import { CatalogExplorer, type CatalogPart } from "../components/site/CatalogExplorer";
import { ProjectGallery, type Project } from "../components/site/ProjectGallery";

afterEach(cleanup);

const parts: CatalogPart[] = [
  ["grate", "Grelha"],
  ["inox-door", "Porta"],
  ["frame", "Moldura"],
  ["back-support", "Suporte do fundo"],
  ["granite", "Kit granito"],
  ["oven", "Forno"],
  ["wood-storage", "Lenheiro"],
  ["drawer", "Gaveta"],
].map(([part, title]) => ({
  icon: Wrench,
  part: part!,
  title: title!,
  description: `Descrição ${title}`,
}));

describe("independent preview component review", () => {
  it("keeps all eight choices usable and quotes the selected piece after changing visual modes", () => {
    const onQuote = vi.fn();
    const onOpenProject = vi.fn();
    const { container } = render(
      <CatalogExplorer
        parts={parts}
        examples={{
          grate: {
            image: "/grelha.jpg",
            width: 700,
            height: 700,
            alt: "Grelha instalada",
            caption: "Exemplo real",
            project: "projeto-grelha",
          },
        }}
        guides={{}}
        drafts={{}}
        onDraft={vi.fn()}
        onQuote={onQuote}
        onOpenProject={onOpenProject}
      />,
    );
    const choices = screen.getByRole("group", { name: "Escolha uma peça" });
    expect(within(choices).getAllByRole("button")).toHaveLength(8);
    fireEvent.click(screen.getByRole("button", { name: /^Foto real$/ }));
    expect(screen.getByRole("img", { name: "Grelha instalada" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Ver a instalação" }));
    expect(onOpenProject).toHaveBeenCalledWith("projeto-grelha");
    for (const part of parts) {
      fireEvent.click(within(choices).getByRole("button", { name: new RegExp(`^${part.title} `) }));
      expect(screen.getByRole("heading", { name: part.title })).toBeInTheDocument();
      expect(within(choices).getByRole("button", { pressed: true })).toHaveTextContent(part.title);
      fireEvent.click(screen.getByRole("link", { name: "Orçar esta peça" }));
      expect(onQuote).toHaveBeenLastCalledWith(part.title);
    }
    expect(container.querySelector('.metal-drawing[data-part="drawer"]')).toBeInTheDocument();
  });

  it("preserves the requested measurement draft when returning to a previously selected piece", () => {
    const onDraft = vi.fn();
    render(
      <CatalogExplorer
        parts={parts}
        examples={{}}
        guides={{
          grate: { part: "grate", view: "top", instructions: "Meça o vão" },
          frame: { part: "frame", view: "front", instructions: "Meça a moldura" },
        }}
        drafts={{ Grelha: { values: { width: "73" } } }}
        onDraft={onDraft}
        onQuote={vi.fn()}
        onOpenProject={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Onde medir" }));
    const width = screen.getByRole("textbox", { name: /Largura/i });
    expect(width).toHaveValue("73");
    fireEvent.change(width, { target: { value: "75" } });
    expect(onDraft).toHaveBeenCalledWith(
      "Grelha",
      expect.objectContaining({ values: expect.objectContaining({ width: "75" }) }),
    );
    const choices = screen.getByRole("group", { name: "Escolha uma peça" });
    fireEvent.click(within(choices).getByRole("button", { name: /^Moldura / }));
    expect(screen.getByRole("textbox", { name: /Largura/i })).toHaveValue("");
    fireEvent.click(within(choices).getByRole("button", { name: /^Grelha / }));
    expect(screen.getByRole("textbox", { name: /Largura/i })).toHaveValue("73");
  });

  it("opens a project, forwards its reference and restores focus to its newly rendered trigger", () => {
    const project: Project = {
      id: "instalacao",
      image: "/original.jpg",
      thumbnail: "/thumbnail.jpg",
      title: "Instalação real",
      category: "Portas",
      alt: "Porta instalada",
      width: 700,
      height: 1000,
      detail: "Acabamento da moldura",
      piece: "Porta",
    };
    const onUseReference = vi.fn();
    function Gallery() {
      const [selected, setSelected] = useState<Project | null>(null);
      return (
        <ProjectGallery
          projects={[project]}
          selectedProject={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
          onUseReference={onUseReference}
        />
      );
    }
    render(<Gallery />);
    fireEvent.click(screen.getByRole("button", { name: "Instalação real Ver projeto" }));
    expect(screen.getByRole("button", { name: "Fechar projeto" })).toHaveFocus();
    expect(screen.getByRole("img", { name: "Porta instalada" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Usar como referência no orçamento" }));
    expect(onUseReference).toHaveBeenCalledWith(project);
    fireEvent.keyDown(screen.getByRole("button", { name: "Fechar projeto" }), { key: "Escape" });
    expect(screen.getByRole("button", { name: "Instalação real Ver projeto" })).toHaveFocus();
  });
});
