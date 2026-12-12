import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  Check,
  CircleCheck,
  Flame,
  Hammer,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
  ArrowDown,
  ArrowUpRight,
  Play,
} from "lucide-react";
import heroImage from "../assets/churrasqueira-hero-800.webp";
import heroSmall from "../assets/churrasqueira-hero-480.webp";
import heroLarge from "../assets/churrasqueira-hero-1440.webp";
import churrasqueiraAbertaImage from "../assets/churrasqueira-aberta.webp";
import churrasqueiraAbertaThumbnail from "../assets/churrasqueira-aberta-700.webp";
import grelhaEspetosImage from "../assets/grelha-espetos-inox.webp";
import grelhaEspetosThumbnail from "../assets/grelha-espetos-inox-700.webp";
import grelhaFrontalImage from "../assets/grelha-frontal-inox.webp";
import grelhaFrontalThumbnail from "../assets/grelha-frontal-inox-700.webp";
import logoImage from "../assets/logo-churrasgril-440.webp";
import portaDuplaImage from "../assets/porta-dupla-inox.webp";
import portaInferiorImage from "../assets/porta-inferior-inox.webp";
import portaSuperiorImage from "../assets/porta-superior-inox.webp";
import portaSuperiorThumbnail from "../assets/porta-superior-inox-700.webp";
import videoChurrasqueira from "../assets/video-churrasqueira-inox.mp4";
import videoDetalhePorta from "../assets/video-detalhe-porta.mp4";
import videoGrelha from "../assets/video-grelha-inox.mp4";
import videoGrelhaEspetos from "../assets/video-grelha-espetos-detalhe.mp4";
import workshopImage from "../assets/oficina-inox.webp";
import openingVideo from "../assets/porta-abertura-destaque.mp4";
import portasAbertas from "../assets/portas-abertas.webp";
import posterDetalhe from "../assets/poster-detalhe.webp";
import posterChurrasqueira from "../assets/poster-churrasqueira.webp";
import posterGrelha from "../assets/poster-grelha.webp";
import { FeaturedProject } from "../components/site/FeaturedProject";
import { FloatingQuote } from "../components/site/FloatingQuote";
import { MeasurementGuide } from "../components/site/MeasurementGuide";
import {
  formatMeasurements,
  type MeasurementDraft,
  type MeasurementGuideSpec,
} from "../components/site/measurements";
import { SiteHeader } from "../components/site/SiteHeader";
import { ProjectGallery, type Project } from "../components/site/ProjectGallery";

import { useCraftScroll } from "../components/site/useCraftScroll";
import "../components/site/craft.css";

const COMPANY_NAME = "Churrasgril";
const SITE_URL = "https://churrasgril.vercel.app/";
const PRIMARY_WHATSAPP = "5544998899776";
const SECONDARY_WHATSAPP = "5544997013253";
const WHATSAPP_MESSAGE =
  "Olá! Vi o site e gostaria de solicitar um orçamento para um serviço em inox para minha churrasqueira.";
const primaryContact = `https://wa.me/${PRIMARY_WHATSAPP}`;
const whatsappUrl = `${primaryContact}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const secondaryWhatsappUrl = `https://wa.me/${SECONDARY_WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const services = [
  {
    icon: Wrench,
    part: "grate",
    title: "Acessórios em inox",
    description:
      "Acessórios em inox para deixar a churrasqueira mais prática, resistente e bem-acabada.",
  },
  {
    icon: Ruler,
    part: "frame",
    title: "Molduras",
    description:
      "Moldura em inox que contorna a abertura da churrasqueira, feita sob medida para encaixar no seu espaço.",
  },
  {
    icon: ShieldCheck,
    part: "back-support",
    title: "Suporte do fundo",
    description:
      "Suportes fabricados de acordo com as medidas e características de cada churrasqueira.",
  },
  {
    icon: Sparkles,
    part: "granite",
    title: "Kit granito",
    description:
      "Kit sob medida para complementar projetos com acabamento em granito. As peças e o encaixe são definidos para cada churrasqueira.",
  },
  {
    icon: Flame,
    part: "door",
    title: "Forno",
    description: "Forno produzido em inox de acordo com as necessidades e as medidas do projeto.",
  },
  {
    icon: Hammer,
    part: "wood-storage",
    title: "Lenheiro",
    description: "Lenheiro em inox sob medida para organizar a lenha e valorizar o espaço gourmet.",
  },
  {
    icon: CircleCheck,
    part: "drawer",
    title: "Gaveta",
    description:
      "Gavetas em inox fabricadas sob medida para oferecer praticidade e um acabamento uniforme.",
  },
] as const;

const doorService = { title: "Porta em inox", part: "inox-door" };
const quoteServices = [...services, doorService];
const measurementGuides: Record<string, MeasurementGuideSpec> = {
  grate: {
    part: "grate",
    view: "top",
    instructions:
      "Para grelhas, meça entre as laterais e da frente até o fundo, na altura dos apoios. Para outro acessório, descreva o que precisa ou envie uma foto.",
  },
  frame: {
    part: "frame",
    view: "front",
    instructions: "Meça a largura entre as bordas internas e a altura livre da abertura.",
  },
  "back-support": {
    part: "back-support",
    view: "front",
    instructions: "Meça a largura e a altura da área do fundo onde o suporte ficará.",
  },
  granite: {
    part: "granite",
    view: "front",
    instructions:
      "Meça a abertura por dentro. Uma foto de frente mostrando o entorno ajuda a avaliar o encaixe do kit.",
  },
  door: {
    part: "oven",
    view: "perspective",
    instructions:
      "Meça a largura e a altura do vão do forno. Para a profundidade, meça da frente até o fundo livre.",
  },
  "wood-storage": {
    part: "wood-storage",
    view: "perspective",
    instructions: "Meça a largura, a altura e a profundidade livres do nicho para a lenha.",
  },
  drawer: {
    part: "drawer",
    view: "perspective",
    instructions:
      "Meça a abertura do nicho da gaveta de borda a borda e a profundidade livre até o fundo.",
  },
  "inox-door": {
    part: "inox-door",
    view: "front",
    instructions: "Meça a largura e a altura internas do vão que a porta vai fechar.",
  },
};

const benefits = [
  {
    title: "Feito sob medida",
    description: "Cada peça é produzida conforme as medidas e necessidades de cada projeto.",
  },
  {
    title: "Aço inox de qualidade",
    description: "Material resistente, durável e ideal para ambientes gourmet e churrasqueiras.",
  },
  {
    title: "Acabamento profissional",
    description: "Atenção aos detalhes para entregar um resultado bonito e bem finalizado.",
  },
  {
    title: "Atendimento personalizado",
    description:
      "Envie fotos, medidas e informações da churrasqueira para solicitar seu orçamento.",
  },
];

const featuredProject = {
  title: "Portas espelhadas para churrasqueira",
  summary:
    "A churrasqueira e o nicho inferior dividem a mesma parede da varanda. O conjunto em inox espelhado dá o mesmo acabamento aos dois acessos.",
  views: [
    {
      label: "Frente",
      title: "O conjunto na varanda",
      description:
        "De frente, dá pra ver como a porta da churrasqueira e a do nicho inferior se alinham no revestimento claro.",
      image: portaDuplaImage,
      alt: "Porta superior espelhada e nicho inferior aberto na mesma parede da varanda",
      width: 720,
      height: 1280,
    },
    {
      label: "Abertura",
      title: "A porta em movimento",
      description:
        "A porta superior abre para o lado e deixa à vista as grelhas e os apoios internos da churrasqueira.",
      image: portasAbertas,
      video: openingVideo,
      alt: "Porta superior aberta, mostrando a grelha e os apoios dentro da churrasqueira",
      width: 360,
      height: 450,
    },
    {
      label: "Detalhe",
      title: "O encontro com a parede",
      description:
        "No close, o acabamento espelhado revela o contorno da moldura, o puxador e o encaixe da porta inferior.",
      image: portaInferiorImage,
      alt: "Detalhe da moldura e do puxador da porta inferior em inox espelhado",
      width: 1280,
      height: 720,
    },
  ],
} as const;

const projects: Project[] = [
  {
    image: churrasqueiraAbertaImage,
    thumbnail: churrasqueiraAbertaThumbnail,
    width: 1280,
    height: 720,
    title: "Estrutura interna sob medida",
    category: "Churrasqueiras",
    alt: "Churrasqueira revestida em granito com estrutura interna em aço inox",
  },
  {
    image: grelhaEspetosImage,
    thumbnail: grelhaEspetosThumbnail,
    width: 1080,
    height: 1080,
    title: "Grelha e conjunto de espetos",
    category: "Grelhas",
    alt: "Churrasqueira com grelha e suportes para espetos em aço inox",
  },
  {
    image: portaSuperiorImage,
    thumbnail: portaSuperiorThumbnail,
    width: 1280,
    height: 720,
    title: "Porta superior em inox espelhado",
    category: "Portas em inox",
    alt: "Porta superior de aço inox instalada em parede de varanda",
  },
  {
    image: grelhaFrontalImage,
    thumbnail: grelhaFrontalThumbnail,
    width: 720,
    height: 1280,
    title: "Grelha frontal em inox",
    category: "Grelhas",
    alt: "Grelha frontal e suporte em aço inox instalados em churrasqueira",
  },
];

const projectVideos = [
  {
    src: videoGrelhaEspetos,
    poster: grelhaEspetosThumbnail,
    title: "Grelha e espetos de perto",
    description:
      "Uma aproximação da foto da instalação mostra a grelha perfurada e os apoios para espetos.",
  },
  {
    src: videoDetalhePorta,
    poster: posterDetalhe,
    title: "Detalhes do acabamento espelhado",
    description: "Uma visão de perto do brilho e da precisão do conjunto instalado.",
  },
  {
    src: videoChurrasqueira,
    poster: posterChurrasqueira,
    title: "Estrutura interna da churrasqueira",
    description: "Confira a estrutura, os suportes e o espaço preparado para uso.",
  },
  {
    src: videoGrelha,
    poster: posterGrelha,
    title: "Grelha e suportes em funcionamento",
    description: "Veja de perto o conjunto de grelha e espetos instalado na churrasqueira.",
  },
];

type ProjectCategory = "Todos" | "Portas em inox" | "Churrasqueiras" | "Grelhas";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: SITE_URL }],
    meta: [
      { title: "Acessórios em Inox para Churrasqueiras em Maringá | Churrasgril" },
      {
        name: "description",
        content:
          "Acessórios, molduras, fornos, lenheiros e gavetas em inox para churrasqueiras. Fabricação sob medida em Maringá e região. Peça seu orçamento.",
      },
      { property: "og:title", content: "Churrasgril | Acessórios em Inox para Churrasqueiras" },
      {
        property: "og:description",
        content:
          "Fabricação sob medida de acessórios em inox para churrasqueiras em Maringá e região.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: COMPANY_NAME },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: `${SITE_URL}churrasgril-social.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Churrasqueira com acabamento em inox em espaço gourmet",
      },
      { name: "theme-color", content: "#181614" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChurrasgrilPage,
});

const categories: ProjectCategory[] = ["Todos", "Portas em inox", "Churrasqueiras", "Grelhas"];
const steps = [
  ["Entre em contato", "Conte o que você precisa pelo WhatsApp."],
  ["Envie fotos e medidas", "Uma foto de frente e as dimensões ajudam a entender o encaixe."],
  ["Receba seu orçamento", "A gente analisa o projeto e informa o valor."],
  ["Fabricação sob medida", "Com a aprovação, produzimos a peça para a sua churrasqueira."],
];
const questions = [
  [
    "Como solicito um orçamento?",
    "Envie fotos, medidas e uma breve explicação do que você precisa pelo WhatsApp. Assim conseguimos avaliar melhor o projeto.",
  ],
  [
    "As peças são feitas sob medida?",
    "Sim. Cada peça é planejada de acordo com as medidas e as necessidades informadas para o projeto.",
  ],
  [
    "Quais cidades vocês atendem?",
    "Atendemos Maringá, Sarandi, Marialva, Paiçandu, Floresta e Mandaguaçu. Para locais mais distantes, consulte a possibilidade de envio.",
  ],
  [
    "Quais produtos vocês fabricam?",
    "Acessórios, portas e molduras em inox, suporte do fundo, kit granito, forno, lenheiro e gaveta.",
  ],
];

function QuoteForm({
  service,
  onService,
  reference,
  onClearReference,
}: {
  service: string;
  onService: (service: string) => void;
  reference: string;
  onClearReference: () => void;
}) {
  const [drafts, setDrafts] = useState<Record<string, MeasurementDraft>>({});
  const cityRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);
  const messageRef = useRef<HTMLInputElement>(null);
  const selected = quoteServices.find((item) => item.title === service);
  const guide = selected && measurementGuides[selected.part];
  const draft = drafts[service] ?? { values: {}, photo: false };

  function prepareQuote() {
    const field = messageRef.current;
    if (!field) return;

    const city = cityRef.current?.value.trim();
    const details = detailsRef.current?.value.trim();
    field.value = [
      WHATSAPP_MESSAGE,
      service && `Peça: ${service}`,
      reference && `Projeto de referência: ${reference}`,
      city && `Cidade: ${city}`,
      guide && formatMeasurements(guide, draft),
      details && `${guide ? "Detalhes" : "Medidas e detalhes"}: ${details}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return (
    <form
      id="orcamento"
      tabIndex={-1}
      aria-labelledby="titulo-orcamento"
      className="quote-form"
      data-clear-floating-quote
      onSubmit={prepareQuote}
      action={primaryContact}
      method="get"
      target="_blank"
      rel="noopener noreferrer"
    >
      <input ref={messageRef} type="hidden" name="text" defaultValue={WHATSAPP_MESSAGE} />
      <h3 id="titulo-orcamento" className="quote-form__title">
        Monte seu orçamento
      </h3>
      <noscript>
        <div className="quote-form__fallback">
          <p>Conte qual peça você precisa na conversa. Se tiver, envie também fotos e medidas.</p>
          <a
            className="craft-button craft-button--ink"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" /> Pedir orçamento pelo WhatsApp
          </a>
        </div>
      </noscript>
      {reference && (
        <div className="quote-form__reference">
          <p>
            <strong>Projeto de referência</strong> {reference}
          </p>
          <button type="button" onClick={onClearReference}>
            Remover
          </button>
        </div>
      )}
      <label>
        Qual peça você precisa?
        <select value={service} onChange={(event) => onService(event.target.value)}>
          <option value="">Ainda estou decidindo</option>
          {quoteServices.map((item) => (
            <option key={item.title}>{item.title}</option>
          ))}
        </select>
      </label>
      {guide && (
        <MeasurementGuide
          key={service}
          guide={guide}
          draft={draft}
          onChange={(nextDraft) => setDrafts((current) => ({ ...current, [service]: nextDraft }))}
        />
      )}
      <label>
        <span>
          Cidade <small>(opcional)</small>
        </span>
        <input
          ref={cityRef}
          autoComplete="address-level2"
          placeholder="Ex. Maringá"
          maxLength={90}
        />
      </label>
      <label>
        <span>
          {guide ? "Detalhes" : "Medidas e detalhes"} <small>(opcional)</small>
        </span>
        <textarea
          ref={detailsRef}
          rows={3}
          placeholder={guide ? "Ex. quero substituir a peça atual" : "Ex. abertura de 70 × 50 cm"}
          maxLength={600}
        />
      </label>
      <button className="craft-button craft-button--ink" type="submit">
        <MessageCircle aria-hidden="true" /> Continuar no WhatsApp
      </button>
      <p className="quote-form__hint">A mensagem abre pronta para você revisar e enviar.</p>
    </form>
  );
}

function ProjectVideos() {
  const [selected, setSelected] = useState(0);
  const [playbackIssue, setPlaybackIssue] = useState<"permission" | "media" | null>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const video = projectVideos[selected] ?? projectVideos[0]!;

  function playVideo(index: number) {
    if (index !== selected) playerRef.current?.pause();

    // Mount the new video before calling play so Safari treats it as part of the tap.
    flushSync(() => {
      setSelected(index);
      setPlaybackIssue(null);
    });

    const player = playerRef.current;
    if (!player) return;
    void player.play().catch((error: DOMException) => {
      if (playerRef.current !== player || error.name === "AbortError") return;
      setPlaybackIssue(error.name === "NotAllowedError" ? "permission" : "media");
    });

    if (window.matchMedia("(max-width: 42rem)").matches) {
      figureRef.current?.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }

  return (
    <section
      id="videos"
      tabIndex={-1}
      aria-labelledby="videos-titulo"
      className="forge-video craft-dark"
      data-craft
    >
      <div className="craft-shell forge-video__layout">
        <div className="forge-video__intro">
          <p className="craft-kicker">Vídeos dos projetos</p>
          <h2 id="videos-titulo">Em movimento.</h2>
          <p>
            Veja as instalações de perto, do encaixe das portas aos detalhes das grelhas e dos
            suportes.
          </p>
        </div>
        <div className="forge-video__choices" role="group" aria-label="Escolher vídeo">
          {projectVideos.map((entry, index) => (
            <button
              type="button"
              key={entry.title}
              aria-pressed={index === selected}
              aria-controls="churrasgril-video"
              onClick={() => playVideo(index)}
            >
              <Play aria-hidden="true" /> {entry.title}
            </button>
          ))}
        </div>
        <figure
          ref={figureRef}
          className="forge-video__player"
          data-craft
          data-clear-floating-quote
        >
          <video
            key={video.src}
            ref={playerRef}
            id="churrasgril-video"
            src={video.src}
            controls
            playsInline
            preload="none"
            poster={video.poster}
            aria-label={video.title}
            onPlaying={() => setPlaybackIssue(null)}
            onError={() => setPlaybackIssue("media")}
          />
          <figcaption>{video.description}</figcaption>
          {playbackIssue && (
            <div className="forge-video__status" role="status">
              {playbackIssue === "permission" ? (
                "Toque no play do vídeo para assistir."
              ) : (
                <a href={video.src}>Abrir vídeo diretamente</a>
              )}
            </div>
          )}
        </figure>
      </div>
    </section>
  );
}

export function ChurrasgrilPage() {
  const pageRef = useCraftScroll();
  const [selectedPart, setSelectedPart] = useState(0);
  const [service, setService] = useState("");
  const [reference, setReference] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const currentPart = services[selectedPart] ?? services[0]!;
  const artwork =
    category === "Todos" ? projects : projects.filter((project) => project.category === category);

  function startQuote(piece: string, projectReference = "") {
    setService(piece);
    setReference(projectReference);
  }

  return (
    <div className="craft-site" ref={pageRef}>
      <a className="craft-skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader whatsappUrl={whatsappUrl} companyName={COMPANY_NAME} logoSrc={logoImage} />
      <main id="conteudo" tabIndex={-1}>
        <section id="inicio" tabIndex={-1} className="forge-hero" data-craft>
          <div className="craft-shell forge-hero__layout">
            <div className="forge-hero__copy">
              <p className="craft-kicker">
                <MapPin aria-hidden="true" /> Maringá e região
              </p>
              <h1>
                Inox que <em>encaixa.</em>
              </h1>
              <p>Peças e acabamentos sob medida para churrasqueiras, feitos para o seu espaço.</p>
              <div className="forge-hero__actions">
                <a className="craft-button" href="#contato">
                  Pedir orçamento <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="craft-text-link" href="#destaque">
                  Ver um projeto <ArrowDown aria-hidden="true" />
                </a>
              </div>
            </div>
            <figure className="forge-hero__photo">
              <div className="forge-hero__frame">
                <img
                  src={heroImage}
                  srcSet={`${heroSmall} 480w, ${heroImage} 800w, ${heroLarge} 1440w`}
                  sizes="(max-width: 42rem) calc(100vw - 2.15rem), (max-width: 83rem) 55vw, 720px"
                  alt="Área gourmet com churrasqueira e acabamentos em aço inox"
                  width={1536}
                  height={1024}
                  fetchPriority="high"
                />
                <span className="forge-hero__corner" aria-hidden="true" />
                <span className="forge-hero__measure" aria-hidden="true" />
              </div>
              <figcaption>
                <span>Aço inox</span>
                <span>Fabricação sob medida</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="servicos" tabIndex={-1} className="forge-workbench craft-paper" data-craft>
          <div className="craft-shell">
            <div className="craft-section-head">
              <div>
                <p className="craft-kicker">Peças e acessórios</p>
                <h2>
                  Do seu jeito.
                  <br />
                  Na sua medida.
                </h2>
              </div>
              <p>Selecione uma peça para explorar as opções para a sua churrasqueira.</p>
            </div>
            <div className="part-explorer" id="produtos" data-clear-floating-quote>
              <div className="part-explorer__choices" role="group" aria-label="Escolha uma peça">
                {services.map(({ icon: Icon, title }, index) => (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={selectedPart === index}
                    onClick={() => setSelectedPart(index)}
                  >
                    <Icon aria-hidden="true" />
                    <span>{title}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div className="part-explorer__presentation" data-craft>
                <div className="metal-drawing" data-part={currentPart.part} aria-hidden="true">
                  <i className="metal-drawing__caliper metal-drawing__caliper--top" />
                  <i className="metal-drawing__caliper metal-drawing__caliper--side" />
                  <div className="metal-drawing__assembly">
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
                  </div>
                  <span>Vista ilustrativa</span>
                </div>
                <div className="part-explorer__copy">
                  <div aria-live="polite">
                    <h3>{currentPart.title}</h3>
                    <p>{currentPart.description}</p>
                  </div>
                  <a
                    className="craft-text-link"
                    href="#orcamento"
                    onClick={() => startQuote(currentPart.title)}
                  >
                    Orçar esta peça <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FeaturedProject
          project={featuredProject}
          onQuote={() => startQuote(doorService.title, featuredProject.title)}
        />

        <section id="projetos" tabIndex={-1} className="forge-gallery craft-dark" data-craft>
          <div className="craft-shell">
            <div className="craft-section-head">
              <div>
                <p className="craft-kicker">Projetos realizados</p>
                <h2>
                  O inox no
                  <br />
                  seu lugar.
                </h2>
              </div>
              <p>
                Grelhas, portas e estruturas internas instaladas. Abra uma foto para ver o
                acabamento de perto.
              </p>
            </div>
            <div className="forge-gallery__filters" role="group" aria-label="Filtrar projetos">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => {
                    setCategory(item);
                    setSelectedProject(null);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
            <ProjectGallery
              projects={artwork}
              selectedProject={selectedProject}
              onSelect={setSelectedProject}
              onClose={() => setSelectedProject(null)}
              onUseReference={(project) => {
                const piece =
                  project.category === "Portas em inox"
                    ? doorService.title
                    : project.category === "Grelhas"
                      ? services[0].title
                      : "";
                startQuote(piece, project.title);
              }}
            />
          </div>
        </section>

        <ProjectVideos />

        <section id="sobre" tabIndex={-1} className="forge-workshop craft-paper" data-craft>
          <div className="craft-shell forge-workshop__layout">
            <figure className="forge-workshop__photo" data-craft>
              <img
                src={workshopImage}
                alt="Profissional trabalhando em uma peça de aço inox"
                width={860}
                height={860}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="craft-kicker">Sobre a Churrasgril</p>
              <h2>Precisão é o nosso acabamento.</h2>
              <p className="craft-intro">
                Fabricamos cada peça de acordo com o espaço e o uso da sua churrasqueira. Do
                primeiro contato ao acabamento, você conversa direto com quem faz.
              </p>
              <ul className="forge-workshop__benefits">
                {benefits.map(({ title, description }) => (
                  <li key={title}>
                    <Check aria-hidden="true" />
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="forge-process craft-paper" data-craft>
          <div className="craft-shell">
            <p className="craft-kicker">Como funciona</p>
            <h2>Do orçamento à peça pronta.</h2>
            <ol className="forge-steps" data-craft>
              {steps.map(([title, description], index) => (
                <li key={title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="forge-faq craft-paper" data-craft>
          <div className="craft-shell forge-faq__layout">
            <div>
              <p className="craft-kicker">Perguntas frequentes</p>
              <h2>Antes de pedir.</h2>
            </div>
            <div className="forge-faq__questions">
              {questions.map(([question, answer]) => (
                <details key={question} data-craft>
                  <summary>
                    {question}
                    <Plus aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" tabIndex={-1} className="forge-contact" data-craft>
          <div className="craft-shell forge-contact__layout">
            <div>
              <p className="craft-kicker">Orçamento sob medida</p>
              <h2>
                Vamos fazer
                <br />a sua peça?
              </h2>
              <p className="craft-intro">
                Conte o que você precisa e continue pelo WhatsApp. Você pode anexar as fotos da sua
                churrasqueira na conversa.
              </p>
              <ul className="forge-contact__links">
                <li>
                  <MessageCircle aria-hidden="true" />
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    +55 (44) 99889-9776
                  </a>
                </li>
                <li>
                  <Phone aria-hidden="true" />
                  <a href={secondaryWhatsappUrl} target="_blank" rel="noreferrer">
                    +55 (44) 99701-3253
                  </a>
                </li>
                <li>
                  <MapPin aria-hidden="true" />
                  <span>Maringá e região</span>
                </li>
              </ul>
            </div>
            <QuoteForm
              service={service}
              onService={setService}
              reference={reference}
              onClearReference={() => setReference("")}
            />
          </div>
        </section>

        <FloatingQuote url={whatsappUrl} />
      </main>

      <footer className="forge-footer craft-dark" data-craft>
        <div className="craft-shell">
          <div className="forge-footer__main">
            <a href="#inicio">
              <img
                src={logoImage}
                width={440}
                height={148}
                loading="lazy"
                decoding="async"
                alt={COMPANY_NAME}
              />
            </a>
            <nav aria-label="Navegação no rodapé">
              <a href="#servicos">Peças</a>
              <a href="#projetos">Projetos</a>
              <a href="#sobre">Sobre</a>
              <a href="#contato">Contato</a>
            </nav>
          </div>
          <p>© 2026 {COMPANY_NAME}. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
