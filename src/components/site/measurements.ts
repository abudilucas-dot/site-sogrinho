export const labels = { width: "Largura", height: "Altura", depth: "Profundidade" } as const;
type Axis = keyof typeof labels;
export const axesByView: Record<MeasurementGuideSpec["view"], readonly Axis[]> = {
  front: ["width", "height"],
  top: ["width", "depth"],
  perspective: ["width", "height", "depth"],
};
export const measurementPattern = "(?=[0-9,.]*[1-9])[0-9]+([,.][0-9]{1,2})?";
const validMeasurement = new RegExp(`^${measurementPattern}$`);

export type MeasurementGuideSpec = {
  view: "front" | "top" | "perspective";
  part: string;
  instructions: string;
};

export type MeasurementDraft = {
  values: Partial<Record<Axis, string>>;
  photo: boolean;
};

export function formatMeasure(value: string | undefined) {
  return value && validMeasurement.test(value) ? `${value.replace(".", ",")} cm` : "";
}

export function formatMeasurements(guide: MeasurementGuideSpec, draft: MeasurementDraft) {
  if (draft.photo)
    return "Posso enviar uma foto da churrasqueira na conversa para ajudar na avaliação.";

  const measurements = axesByView[guide.view].flatMap((axis) => {
    const measure = formatMeasure(draft.values[axis]);
    return measure ? [`${labels[axis]} ${measure}`] : [];
  });
  return measurements.length ? `Medidas aproximadas: ${measurements.join(" · ")}` : "";
}
