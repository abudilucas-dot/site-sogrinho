import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import {
  Camera,
  CircleCheck,
  DoorOpen,
  Flame,
  Hammer,
  MapPin,
  MessageCircle,
  Paperclip,
  Phone,
  Plus,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";
import churrasqueiraAbertaImage from "../assets/churrasqueira-aberta.jpeg";
import churrasqueiraAbertaThumbnail from "../assets/churrasqueira-aberta-700.webp";
import conjuntoPortasImage from "../assets/conjunto-portas-inox.jpeg";
import grelhaEspetosImage from "../assets/grelha-espetos-inox.jpeg";
import grelhaEspetosThumbnail from "../assets/grelha-espetos-inox-700.webp";
import grelhaFrontalImage from "../assets/grelha-frontal-inox.jpeg";
import grelhaFrontalThumbnail from "../assets/grelha-frontal-inox-700.webp";
import logoImage from "../assets/logo-churrasgril-440.webp";
import portaDuplaImage from "../assets/porta-dupla-inox.jpeg";
import portaInferiorImage from "../assets/porta-inferior-inox.jpeg";
import portaSuperiorImage from "../assets/porta-superior-inox.jpeg";
import portaSuperiorThumbnail from "../assets/porta-superior-inox-700.webp";
import videoChurrasqueira from "../assets/video-churrasqueira-inox.mp4";
import videoDetalhePorta from "../assets/video-detalhe-porta.mp4";
import videoGrelha from "../assets/video-grelha-inox.mp4";
import videoGrelhaEspetos from "../assets/video-grelha-espetos-detalhe.mp4";
import churrasqueiraLateralImage from "../assets/churrasqueira-lateral.webp";
import openingVideo from "../assets/porta-abertura-destaque.mp4";
import portasAbertas from "../assets/portas-abertas.webp";
import posterDetalhe from "../assets/poster-detalhe.webp";
import posterChurrasqueira from "../assets/poster-churrasqueira.webp";
import posterGrelha from "../assets/poster-grelha.webp";
import { CatalogExplorer, type PartExample } from "../components/site/CatalogExplorer";
import { FeaturedProject } from "../components/site/FeaturedProject";
import { BrandIntro } from "../components/site/BrandIntro";
import { CopyContact } from "../components/site/CopyContact";
import "../components/site/experience.css";
import { FloatingQuote } from "../components/site/FloatingQuote";
import { MeasurementGuide } from "../components/site/MeasurementGuide";
import { MotionHeading } from "../components/site/MotionHeading";
import {
  formatMeasurements,
  type MeasurementDraft,
  type MeasurementGuideSpec,
} from "../components/site/measurements";
import { SiteHeader } from "../components/site/SiteHeader";
import { ProjectGallery, type Project } from "../components/site/ProjectGallery";

import { useCraftScroll } from "../components/site/useCraftScroll";
import { useMouseWheelScroll } from "../components/site/useMouseWheelScroll";
import "../components/site/craft.css";
import "../components/site/project-journey.css";
import "../components/site/craft-motion.css";
import "../components/site/craft-cinema.css";
import "../components/site/showcase-preview.css";

const COMPANY_NAME = "Churrasgril";
const SITE_URL = "https://churrasgrill.vercel.app/";
const PRIMARY_WHATSAPP = "5544998899776";
const PRIMARY_WHATSAPP_LABEL = "+55 (44) 99889-9776";
const SECONDARY_WHATSAPP = "5544997013253";
const SERVICE_CITIES = ["Maringá", "Sarandi", "Marialva", "Paiçandu", "Floresta", "Mandaguaçu"];
const WHATSAPP_MESSAGE =
  "Olá! Vi o site e gostaria de solicitar um orçamento para um serviço em inox para minha churrasqueira.";
const primaryContact = `https://wa.me/${PRIMARY_WHATSAPP}`;
const whatsappUrl = `${primaryContact}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const secondaryWhatsappUrl = `https://wa.me/${SECONDARY_WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const doorService = {
  icon: DoorOpen,
  title: "Porta em inox",
  part: "inox-door",
  description: "Portas em inox sob medida para a churrasqueira e para nichos no espaço gourmet.",
  details: {
    purpose: "Fechar a abertura com uma porta feita para o seu projeto.",
    fit: "Na abertura da churrasqueira ou no nicho do espaço gourmet.",
  },
} as const;

const services = [
  {
    icon: Wrench,
    part: "grate",
    title: "Acessórios em inox",
    description:
      "Acessórios em inox para deixar a churrasqueira mais prática, resistente e bem-acabada.",
    details: {
      purpose: "Equipar a churrasqueira com a grelha ou o acessório que você precisa.",
      fit: "Na área interna da churrasqueira, conforme a peça escolhida.",
    },
  },
  doorService,
  {
    icon: Ruler,
    part: "frame",
    title: "Molduras",
    description: "Molduras em inox feitas sob medida para contornar a abertura da churrasqueira.",
    details: {
      purpose: "Dar acabamento ao contorno da abertura.",
      fit: "Ao redor do vão da churrasqueira.",
    },
  },
  {
    icon: ShieldCheck,
    part: "back-support",
    title: "Suporte do fundo",
    description:
      "Suportes fabricados de acordo com as medidas e características de cada churrasqueira.",
    details: {
      purpose: "Compor o apoio interno de acordo com a churrasqueira.",
      fit: "Na área do fundo, conforme as medidas e o projeto.",
    },
  },
  {
    icon: Sparkles,
    part: "granite",
    title: "Kit granito",
    description:
      "Kit sob medida para complementar projetos com acabamento em granito. As peças e o encaixe são definidos para cada churrasqueira.",
    details: {
      purpose: "Complementar o acabamento do projeto com granito.",
      fit: "Junto à abertura e ao acabamento em granito, conforme o projeto.",
    },
  },
  {
    icon: Flame,
    part: "oven",
    title: "Forno",
    description: "Forno produzido em inox de acordo com as necessidades e as medidas do projeto.",
    details: {
      purpose: "Incluir um forno em inox feito para o espaço disponível.",
      fit: "No vão reservado para o forno, conforme o projeto.",
    },
  },
  {
    icon: Hammer,
    part: "wood-storage",
    title: "Lenheiro",
    description: "Lenheiro em inox sob medida para organizar a lenha e valorizar o espaço gourmet.",
    details: {
      purpose: "Organizar a lenha no espaço gourmet.",
      fit: "No nicho destinado ao armazenamento da lenha.",
    },
  },
  {
    icon: CircleCheck,
    part: "drawer",
    title: "Gaveta",
    description:
      "Gavetas em inox fabricadas sob medida para oferecer praticidade e um acabamento uniforme.",
    details: {
      purpose: "Aproveitar o nicho com uma gaveta sob medida.",
      fit: "Na abertura do nicho, considerando a profundidade disponível.",
    },
  },
] as const;

const measurementGuides: Record<string, MeasurementGuideSpec> = {
  grate: {
    part: "grate",
    view: "top",
    instructions:
      "Na altura dos apoios, meça a largura entre as laterais e a profundidade da frente até o fundo. Se procura outro acessório, descreva a peça desejada ou envie uma foto.",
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
  oven: {
    part: "oven",
    view: "perspective",
    instructions:
      "Meça a largura e a altura do vão onde o forno vai entrar. Para a profundidade, meça da frente até o fundo livre.",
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

const featuredProject = {
  title: "Portas espelhadas para churrasqueira",
  summary:
    "Na varanda, a churrasqueira e o nicho inferior ficam na mesma parede. As duas portas sob medida dão ao conjunto um acabamento em inox espelhado.",
  views: [
    {
      label: "Vista geral",
      title: "Dois vãos, o mesmo acabamento",
      description:
        "A churrasqueira fica na parte superior, e a porta inferior fecha o nicho. Nesta vista, dá para comparar o contorno espelhado dos dois vãos.",
      image: conjuntoPortasImage,
      alt: "Churrasqueira aberta acima do nicho inferior, cuja porta espelhada está fechada",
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
      label: "Nicho inferior",
      title: "O puxador e o encaixe",
      description:
        "De perto, dá para ver o puxador e o contorno onde a porta inferior encontra o revestimento da varanda.",
      image: portaInferiorImage,
      alt: "Detalhe da moldura e do puxador da porta inferior em inox espelhado",
      width: 1280,
      height: 720,
    },
  ],
} as const;

const projects: Project[] = [
  {
    id: "projeto-estrutura-interna",
    image: churrasqueiraAbertaImage,
    thumbnail: churrasqueiraAbertaThumbnail,
    width: 1280,
    height: 720,
    title: "Estrutura interna sob medida",
    category: "Churrasqueiras",
    alt: "Churrasqueira revestida de granito com estrutura interna em aço inox",
    detail:
      "O revestimento em pedra delimita a abertura. Por dentro, os apoios em inox acompanham as laterais da churrasqueira.",
    purpose: "Apoios em inox nas laterais da churrasqueira.",
    piece: "",
    video: {
      src: videoChurrasqueira,
      poster: posterChurrasqueira,
      width: 360,
      height: 646,
      description:
        "Registro em vídeo dos apoios e do espaço interno de uma churrasqueira instalada.",
    },
  },
  {
    id: "projeto-grelha-espetos",
    image: grelhaEspetosImage,
    thumbnail: grelhaEspetosThumbnail,
    width: 1080,
    height: 1080,
    title: "Grelha e conjunto de espetos",
    category: "Grelhas",
    alt: "Churrasqueira com grelha e suportes para espetos em aço inox",
    detail:
      "A grelha perfurada ocupa a parte de baixo. Na parte de cima, os suportes acomodam os espetos em mais de uma altura.",
    purpose: "Grelha e apoios para acomodar os espetos em diferentes alturas.",
    piece: services[0].title,
    video: {
      src: videoGrelhaEspetos,
      poster: grelhaEspetosThumbnail,
      width: 576,
      height: 576,
      description: "O vídeo amplia a foto da instalação para mostrar as perfurações e os apoios.",
    },
  },
  {
    id: "projeto-porta-espelhada",
    image: portaSuperiorImage,
    thumbnail: portaSuperiorThumbnail,
    width: 1280,
    height: 720,
    title: "Porta superior em inox espelhado",
    category: "Portas em inox",
    alt: "Porta superior de aço inox instalada na parede da varanda",
    detail:
      "O inox espelhado acompanha o contorno da abertura. O vídeo mostra de perto os puxadores e o nicho inferior.",
    purpose: "Fechamento sob medida da abertura superior.",
    piece: doorService.title,
    video: {
      src: videoDetalhePorta,
      poster: posterDetalhe,
      width: 360,
      height: 646,
      description: "Veja o contorno espelhado e os detalhes das duas portas instaladas na varanda.",
    },
  },
  {
    id: "projeto-grelha-frontal",
    image: grelhaFrontalImage,
    thumbnail: grelhaFrontalThumbnail,
    width: 720,
    height: 1280,
    title: "Grelha frontal em inox",
    category: "Grelhas",
    alt: "Grelha frontal e suporte em aço inox instalados em churrasqueira",
    detail:
      "A grelha ocupa o vão entre as laterais de tijolo. Os puxadores na frente facilitam o acesso à peça.",
    purpose: "Grelha com acesso pelos puxadores frontais.",
    piece: services[0].title,
    video: {
      src: videoGrelha,
      poster: posterGrelha,
      width: 360,
      height: 646,
      description: "Veja a grelha e os apoios internos pelo lado da abertura.",
    },
  },
];

const partExamples: Partial<Record<string, PartExample>> = {
  grate: {
    image: grelhaEspetosImage,
    thumbnail: grelhaEspetosThumbnail,
    width: 1080,
    height: 1080,
    alt: "Grelha perfurada e espetos instalados em uma churrasqueira",
    caption: "Grelha perfurada e apoios para espetos em uma instalação real.",
    project: "projeto-grelha-espetos",
  },
  frame: {
    image: conjuntoPortasImage,
    width: 720,
    height: 1280,
    alt: "Contorno espelhado ao redor da abertura da churrasqueira",
    caption: "Veja a moldura metálica ao redor da abertura desta churrasqueira.",
    project: "destaque",
  },
  "inox-door": {
    image: portaSuperiorImage,
    thumbnail: portaSuperiorThumbnail,
    width: 1280,
    height: 720,
    alt: "Porta superior espelhada instalada na varanda",
    caption: "Porta superior em inox espelhado fabricada para a varanda.",
    project: "destaque",
  },
  "back-support": {
    image: churrasqueiraAbertaImage,
    thumbnail: churrasqueiraAbertaThumbnail,
    width: 1280,
    height: 720,
    alt: "Apoios internos visíveis na abertura da churrasqueira",
    caption: "Apoios metálicos por dentro de uma churrasqueira revestida em pedra.",
    project: "projeto-estrutura-interna",
  },
};

const photoQuoteMessage =
  "Posso enviar uma foto da churrasqueira na conversa para ajudar na avaliação.";
const photoTypes = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
} as const;
const acceptedPhotos = [
  ...Object.keys(photoTypes).map((extension) => `.${extension}`),
  ...new Set(Object.values(photoTypes)),
].join(",");
const photoSizeLimit = 16 * 1024 * 1024;
type QuoteMode = "measure" | "photo";
type QuoteReference = { title: string; thumbnail: string };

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
  ["Mostre o espaço", "Envie uma foto de frente e, se souber, as medidas internas do vão."],
  ["Defina o que precisa", "Conferimos a peça e o encaixe com você e informamos o valor."],
  [
    "Aprove o orçamento",
    "Após a aprovação, fabricamos a peça sob medida para o seu projeto. O prazo de entrega é de 1 a 2 dias após o pedido.",
  ],
];
const questions = [
  [
    "Como solicito um orçamento?",
    "Escolha a peça no formulário de orçamento. Você pode informar as medidas ou selecionar uma foto da churrasqueira antes de continuar pelo WhatsApp.",
  ],
  [
    "As peças são feitas sob medida?",
    "Sim. Cada peça é planejada de acordo com as medidas e as necessidades informadas para o projeto.",
  ],
  [
    "Quais cidades vocês atendem?",
    `Atendemos ${SERVICE_CITIES.slice(0, -1).join(", ")} e ${SERVICE_CITIES.at(-1)}. Para locais mais distantes, consulte a possibilidade de envio.`,
  ],
  [
    "Quais produtos vocês fabricam?",
    "Fabricamos acessórios, portas, molduras, suportes do fundo, fornos, lenheiros e gavetas, além de kits para acabamento em granito.",
  ],
];

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY_NAME,
  url: SITE_URL,
  telephone: `+${PRIMARY_WHATSAPP}`,
  description: "Peças em inox sob medida para churrasqueiras em Maringá e região.",
  areaServed: SERVICE_CITIES.map((name) => ({ "@type": "City", name })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Peças sob medida para churrasqueiras",
    itemListElement: services.map(({ title, description }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: title, description },
    })),
  },
};

function QuoteForm({
  service,
  onService,
  reference,
  onClearReference,
  mode,
  onMode,
  draft,
  onDraft,
}: {
  service: string;
  onService: (service: string) => void;
  reference: QuoteReference | null;
  onClearReference: () => void;
  mode: QuoteMode;
  onMode: (mode: QuoteMode) => void;
  draft: MeasurementDraft;
  onDraft: (draft: MeasurementDraft) => void;
}) {
  const cityRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);
  const messageRef = useRef<HTMLInputElement>(null);
  const photoRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState("");
  const [shareError, setShareError] = useState("");
  const [sharing, setSharing] = useState(false);
  const selected = services.find((item) => item.title === service);
  const guide = selected && measurementGuides[selected.part];
  const photoSelected = mode === "photo" && photo !== null;
  const canSharePhoto =
    photoSelected &&
    typeof navigator.share === "function" &&
    navigator.canShare?.({ files: [photo] });

  function selectPhoto(input: HTMLInputElement) {
    const file = input.files?.[0];
    const extension = file?.name.split(".").pop()?.toLowerCase();
    const type =
      extension && Object.prototype.hasOwnProperty.call(photoTypes, extension)
        ? photoTypes[extension as keyof typeof photoTypes]
        : undefined;
    setShareError("");
    if (!file) {
      setPhoto(null);
      setPhotoError("");
      return;
    }
    if (!type || (file.type && !Object.values(photoTypes).includes(file.type as typeof type))) {
      input.value = "";
      setPhoto(null);
      setPhotoError("Escolha uma foto em JPG, PNG, WebP, HEIC ou HEIF.");
      return;
    }
    if (file.size === 0 || file.size > photoSizeLimit) {
      input.value = "";
      setPhoto(null);
      setPhotoError(
        file.size === 0
          ? "A foto selecionada está vazia. Escolha outro arquivo."
          : "Escolha uma foto com até 16 MB.",
      );
      return;
    }
    setPhotoError("");
    setPhoto(
      file.type ? file : new File([file], file.name, { type, lastModified: file.lastModified }),
    );
  }

  async function prepareQuote(event: FormEvent<HTMLFormElement>) {
    const field = messageRef.current;
    if (!field) return;

    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const sharePhoto = submitter?.getAttribute("value") === "share-photo" && canSharePhoto;
    const city = cityRef.current?.value.trim();
    const details = detailsRef.current?.value.trim();
    const message = [
      WHATSAPP_MESSAGE,
      service && `Peça: ${service}`,
      reference && `Projeto de referência: ${reference.title}`,
      city && `Cidade: ${city}`,
      mode === "photo"
        ? sharePhoto
          ? "Segue uma foto da churrasqueira para ajudar na avaliação."
          : photoQuoteMessage
        : guide && formatMeasurements(guide, draft),
      details && `${guide || mode === "photo" ? "Detalhes" : "Medidas e detalhes"}: ${details}`,
    ]
      .filter(Boolean)
      .join("\n");
    if (!sharePhoto || !photo) {
      field.value = message;
      return;
    }

    event.preventDefault();
    setShareError("");
    setSharing(true);
    try {
      await navigator.share({ files: [photo], text: message });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setShareError(
          "Não foi possível compartilhar a foto. Abra a conversa com a mensagem e anexe a foto no WhatsApp.",
        );
      }
    } finally {
      setSharing(false);
    }
  }

  return (
    <form
      id="orcamento"
      tabIndex={-1}
      aria-labelledby="titulo-orcamento"
      className="quote-form"
      data-craft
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
      <p className="quote-form__welcome">
        Não sabe as medidas? Comece com uma foto ou conte o que precisa. A gente orienta você.
      </p>
      <noscript>
        <div className="quote-form__fallback">
          <p>
            Na conversa, diga de qual peça você precisa. Se tiver fotos ou medidas, envie também.
          </p>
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
          <img
            src={reference.thumbnail}
            alt=""
            width={96}
            height={72}
            loading="lazy"
            decoding="async"
          />
          <p>
            <strong>Projeto de referência</strong> {reference.title}
          </p>
          <button type="button" onClick={onClearReference}>
            Remover
          </button>
        </div>
      )}
      <label>
        De qual peça você precisa?
        <select value={service} onChange={(event) => onService(event.target.value)}>
          <option value="">Ainda estou decidindo</option>
          {services.map((item) => (
            <option key={item.title}>{item.title}</option>
          ))}
        </select>
      </label>
      <div
        className="quote-form__modes"
        role="group"
        aria-label="Como prefere passar as informações?"
      >
        <button type="button" aria-pressed={mode === "measure"} onClick={() => onMode("measure")}>
          <Ruler aria-hidden="true" /> Usar medidas
        </button>
        <button type="button" aria-pressed={mode === "photo"} onClick={() => onMode("photo")}>
          <Camera aria-hidden="true" /> Enviar foto
        </button>
      </div>
      {mode === "measure" && guide && (
        <MeasurementGuide key={service} guide={guide} draft={draft} onChange={onDraft} />
      )}
      <div className="quote-form__photo" hidden={mode !== "photo"}>
        <label>
          <span>
            Foto da churrasqueira <small>(opcional)</small>
          </span>
          <input
            ref={photoRef}
            type="file"
            accept={acceptedPhotos}
            aria-describedby={
              photoError
                ? "foto-orcamento-instrucoes foto-orcamento-erro"
                : "foto-orcamento-instrucoes"
            }
            aria-invalid={photoError ? true : undefined}
            onChange={(event) => selectPhoto(event.currentTarget)}
          />
        </label>
        <p id="foto-orcamento-instrucoes" className="quote-form__hint">
          Selecione uma foto de frente com até 16 MB.
        </p>
        {photoSelected && (
          <button
            className="quote-form__photo-remove"
            type="button"
            onClick={() => {
              const input = photoRef.current;
              if (!input) return;
              input.value = "";
              selectPhoto(input);
              input.focus();
            }}
          >
            Remover foto
          </button>
        )}
        <div id="foto-orcamento-erro" role="status" className="quote-form__error">
          {photoError}
        </div>
      </div>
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
          {guide || mode === "photo" ? "Detalhes" : "Medidas e detalhes"} <small>(opcional)</small>
        </span>
        <textarea
          ref={detailsRef}
          rows={3}
          placeholder={
            guide || mode === "photo"
              ? "Ex. quero substituir a peça atual"
              : "Ex. abertura de 70 × 50 cm"
          }
          maxLength={600}
        />
      </label>
      {(service || reference || photoSelected) && (
        <div className="quote-summary" role="status" aria-label="Resumo do pedido">
          <span>Seu pedido até aqui</span>
          <strong>{service || "Ajuda para escolher a peça"}</strong>
          {reference && <p>Referência: {reference.title}</p>}
          {mode === "measure" && guide && formatMeasurements(guide, draft) && (
            <p>{formatMeasurements(guide, draft)}</p>
          )}
          {photoSelected && <p>Foto selecionada: {photo.name}</p>}
        </div>
      )}
      {canSharePhoto && (
        <>
          <button
            className="craft-button craft-button--ink"
            type="submit"
            value="share-photo"
            disabled={sharing}
          >
            <Paperclip aria-hidden="true" /> Compartilhar foto e orçamento
          </button>
          <p className="quote-form__hint">
            Escolha o WhatsApp e selecione a conversa da Churrasgril ({PRIMARY_WHATSAPP_LABEL}).
          </p>
          <div role="status" className="quote-form__error">
            {shareError}
          </div>
        </>
      )}
      <button
        className={canSharePhoto ? "quote-form__direct" : "craft-button craft-button--ink"}
        type="submit"
      >
        <MessageCircle aria-hidden="true" />
        {canSharePhoto ? "Abrir conversa com a mensagem" : "Continuar no WhatsApp"}
      </button>
      <p className="quote-form__hint">
        {canSharePhoto
          ? "Se preferir abrir a conversa direto com a mensagem, anexe a foto pelo WhatsApp."
          : mode === "photo"
            ? "A mensagem abre pronta no WhatsApp. Você pode anexar a foto na conversa."
            : "A mensagem abre pronta para você revisar e enviar."}
      </p>
    </form>
  );
}

export function ChurrasgrilPage() {
  const pageRef = useCraftScroll();
  useMouseWheelScroll();
  const [service, setService] = useState("");
  const [reference, setReference] = useState<QuoteReference | null>(null);
  const [quoteMode, setQuoteMode] = useState<QuoteMode>("measure");
  const [drafts, setDrafts] = useState<Record<string, MeasurementDraft>>({});
  const [category, setCategory] = useState<ProjectCategory>("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const artwork =
    category === "Todos" ? projects : projects.filter((project) => project.category === category);

  function startQuote(
    piece: string,
    projectReference: QuoteReference | null = null,
    mode: QuoteMode = "measure",
  ) {
    setService(piece);
    setReference(projectReference);
    setQuoteMode(mode);
  }

  function openRelatedProject(id: string) {
    const project = projects.find((entry) => entry.id === id);
    if (!project) return;
    flushSync(() => {
      setCategory("Todos");
      setSelectedProject(project);
    });
  }

  function updateDraft(piece: string, draft: MeasurementDraft) {
    setDrafts((current) => ({ ...current, [piece]: draft }));
  }

  return (
    <div className="craft-site" ref={pageRef}>
      <script type="application/ld+json">{JSON.stringify(businessSchema)}</script>
      <BrandIntro />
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
              <MotionHeading as="h1" lines={["Inox que", <em>encaixa.</em>]} />
              <p>Portas, grelhas e molduras sob medida para a sua churrasqueira.</p>
              <div className="forge-hero__actions">
                <a className="craft-button" href="#contato">
                  Pedir orçamento <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="craft-text-link" href="#servicos">
                  Escolher minha peça <ArrowDown aria-hidden="true" />
                </a>
              </div>
              <div className="hero-assurances" aria-label="Sobre as peças">
                <span>
                  <Ruler aria-hidden="true" /> Feitas sob medida
                </span>
                <span>
                  <Wrench aria-hidden="true" /> Peças para churrasqueiras
                </span>
              </div>
            </div>
            <figure className="forge-hero__photo" data-clear-floating-quote>
              <div className="forge-hero__stage">
                <div className="forge-hero__axes" aria-hidden="true" />
                <div className="forge-hero__frame">
                  <img
                    src={portaDuplaImage}
                    alt="Porta da churrasqueira fechada e nicho inferior aberto em uma varanda"
                    width={720}
                    height={1280}
                    fetchPriority="high"
                  />
                  <div className="forge-hero__reveal-window" aria-hidden="true">
                    <img
                      className="forge-hero__revealed"
                      src={conjuntoPortasImage}
                      alt=""
                      width={720}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                  </div>
                  <div className="forge-hero__shutters" aria-hidden="true" />
                </div>
                <div className="forge-hero__detail">
                  <img
                    src={portaSuperiorThumbnail}
                    srcSet={`${portaSuperiorThumbnail} 700w, ${portaSuperiorImage} 1280w`}
                    sizes="(max-width: 48rem) 32vw, 17vw"
                    alt="Detalhe da porta superior e do reflexo no inox espelhado"
                    width={1280}
                    height={720}
                    decoding="async"
                  />
                </div>
                <div className="forge-hero__sample">
                  <img
                    src={grelhaEspetosThumbnail}
                    alt="Conjunto de espetos e grelha em aço inox"
                    width={700}
                    height={700}
                    decoding="async"
                    loading="lazy"
                  />
                </div>
              </div>
              <figcaption>
                <span>Portas espelhadas e grelhas em inox</span>
                <a href="#destaque">Ver uma instalação</a>
              </figcaption>
            </figure>
          </div>
          <div className="forge-hero__threshold" aria-hidden="true" />
        </section>

        <section id="servicos" tabIndex={-1} className="forge-workbench craft-paper" data-craft>
          <div className="craft-shell">
            <div className="craft-section-head" data-craft>
              <div className="scene-intro">
                <p className="craft-kicker">Peças e acessórios</p>
                <MotionHeading lines={["Do seu jeito.", "Na sua medida."]} />
              </div>
              <p className="scene-copy" data-craft>
                Veja o conjunto se montar e escolha a sua peça. Explore o desenho, confira as fotos
                reais disponíveis e veja onde medir.
              </p>
            </div>
            <CatalogExplorer
              parts={services}
              examples={partExamples}
              guides={measurementGuides}
              drafts={drafts}
              onDraft={updateDraft}
              onQuote={(piece) => startQuote(piece)}
              onOpenProject={openRelatedProject}
            />
          </div>
        </section>

        <FeaturedProject
          project={featuredProject}
          onQuote={() =>
            startQuote(doorService.title, {
              title: featuredProject.title,
              thumbnail: portaSuperiorThumbnail,
            })
          }
        />

        <section id="projetos" tabIndex={-1} className="forge-gallery craft-dark" data-craft>
          <div className="craft-shell">
            <div className="craft-section-head" data-craft>
              <div className="scene-intro">
                <p className="craft-kicker">Projetos realizados</p>
                <MotionHeading lines={["O inox no", "seu lugar."]} />
              </div>
              <p className="scene-copy" data-craft>
                Abra um projeto para ver a foto e o vídeo da instalação. Você também pode usá-lo
                como referência no orçamento.
              </p>
            </div>
            <div
              id="videos"
              className="forge-gallery__filters"
              data-craft
              role="group"
              aria-label="Filtrar projetos"
            >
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
              onUseReference={(project) => startQuote(project.piece, project)}
            />
          </div>
        </section>

        <section
          id="sobre"
          tabIndex={-1}
          className="forge-process forge-installation craft-paper"
          data-craft
        >
          <div className="craft-shell forge-installation__layout">
            <div className="forge-installation__lead scene-intro">
              <p className="craft-kicker">Feito pela Churrasgril</p>
              <MotionHeading lines={["Do vão ao encaixe."]} />
              <p className="scene-copy" data-craft>
                Fabricamos peças em inox sob medida para churrasqueiras em Maringá e região. Cada
                churrasqueira começa com um espaço diferente. A foto e as medidas ajudam a definir
                onde a peça vai se encaixar.
              </p>
              <ul className="workmanship-facts">
                <li>
                  <Ruler aria-hidden="true" />
                  <span>Medidas e encaixe definidos para o seu espaço</span>
                </li>
                <li>
                  <Wrench aria-hidden="true" />
                  <span>Portas, grelhas, molduras e acessórios em inox</span>
                </li>
                <li>
                  <MessageCircle aria-hidden="true" />
                  <span>Conversa direta para confirmar cada detalhe</span>
                </li>
              </ul>
            </div>
            <ol className="forge-installation__steps">
              {steps.map(([title, description], index) => {
                const installed = index === 2;
                const measuring = index === 1;
                return (
                  <li key={title} data-craft>
                    <span aria-hidden="true">{index + 1}</span>
                    <div className="forge-installation__step-copy">
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                    <figure className="forge-installation__photo" data-craft>
                      <div className="forge-installation__image">
                        <img
                          src={
                            installed
                              ? grelhaEspetosThumbnail
                              : measuring
                                ? churrasqueiraLateralImage
                                : conjuntoPortasImage
                          }
                          alt={
                            installed
                              ? "Grelha e espetos em inox em uma instalação real"
                              : measuring
                                ? ""
                                : "Vista geral da churrasqueira e do nicho inferior na varanda"
                          }
                          width={installed ? 700 : 720}
                          height={installed ? 700 : 1280}
                          loading="lazy"
                          decoding="async"
                        />
                        {measuring && (
                          <svg
                            className="forge-installation__dimensions"
                            viewBox="0 0 400 300"
                            aria-hidden="true"
                          >
                            <path pathLength="1" d="M60 195v20m0-10h170m0-10v20" />
                            <path pathLength="1" d="M247 56h20m-10 0v149m-10 0h20" />
                            <text x="145" y="190" textAnchor="middle">
                              Largura
                            </text>
                            <text
                              x="248"
                              y="130"
                              textAnchor="middle"
                              transform="rotate(-90 248 130)"
                            >
                              Altura
                            </text>
                          </svg>
                        )}
                      </div>
                      <figcaption>
                        {installed
                          ? "Grelha e espetos em uma instalação real"
                          : measuring
                            ? "Largura e altura internas do vão"
                            : "O conjunto e o espaço disponível"}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ol>
            <a className="craft-text-link" href="#produtos">
              Ver as peças e onde medir <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="forge-faq craft-paper" data-craft>
          <div className="craft-shell forge-faq__layout">
            <div className="scene-intro">
              <p className="craft-kicker">Perguntas frequentes</p>
              <MotionHeading lines={["Antes de pedir."]} />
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
            <div className="scene-intro">
              <p className="craft-kicker">Orçamento sob medida</p>
              <MotionHeading lines={["Vamos fazer", "a sua peça?"]} />
              <p className="craft-intro scene-copy" data-craft>
                Conte o que você precisa. Informe as medidas ou escolha uma foto da churrasqueira
                para continuar pelo WhatsApp.
              </p>
              <ul className="forge-contact__links scene-copy" data-craft>
                <li>
                  <MessageCircle aria-hidden="true" />
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    {PRIMARY_WHATSAPP_LABEL}
                  </a>
                  <CopyContact number={PRIMARY_WHATSAPP_LABEL} />
                </li>
                <li>
                  <Phone aria-hidden="true" />
                  <a href={secondaryWhatsappUrl} target="_blank" rel="noreferrer">
                    +55 (44) 99701-3253
                  </a>
                  <CopyContact number="+55 (44) 99701-3253" />
                </li>
                <li>
                  <MapPin aria-hidden="true" />
                  <span>Maringá e região</span>
                </li>
              </ul>
              <p className="service-area">
                Atendimento em {SERVICE_CITIES.slice(0, -1).join(", ")} e {SERVICE_CITIES.at(-1)}.
                Para outras cidades, consulte a possibilidade de envio.
              </p>
            </div>
            <QuoteForm
              service={service}
              onService={setService}
              reference={reference}
              onClearReference={() => setReference(null)}
              mode={quoteMode}
              onMode={setQuoteMode}
              draft={drafts[service] ?? { values: {} }}
              onDraft={(draft) => updateDraft(service, draft)}
            />
          </div>
        </section>

        <FloatingQuote
          url={
            service || reference
              ? `${primaryContact}?text=${encodeURIComponent([WHATSAPP_MESSAGE, service && `Peça: ${service}`, reference && `Projeto de referência: ${reference.title}`].filter(Boolean).join("\n"))}`
              : whatsappUrl
          }
        />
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
            <div className="forge-footer__contact">
              <span>Maringá e região</span>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> WhatsApp da Churrasgril
              </a>
            </div>
          </div>
          <p>© 2026 {COMPANY_NAME}. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
