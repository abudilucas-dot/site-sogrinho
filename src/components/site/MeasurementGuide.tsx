import { useId } from "react";
import {
  axesByView,
  formatMeasure,
  labels,
  measurementPattern,
  type MeasurementGuideSpec,
  type MeasurementDraft,
} from "./measurements";
import "./measurement-guide.css";

const viewLabels = {
  front: "Vista de frente",
  top: "Vista de cima",
  perspective: "Vista em perspectiva",
};

export function MeasurementGuide({
  guide,
  draft,
  onChange,
}: {
  guide: MeasurementGuideSpec;
  draft: MeasurementDraft;
  onChange: (draft: MeasurementDraft) => void;
}) {
  const id = useId();
  const axes = axesByView[guide.view];

  return (
    <fieldset className="measurement-guide">
      <legend>
        Onde medir <small>(opcional)</small>
      </legend>
      <p className="measurement-guide__instructions" id={`${id}-instructions`}>
        {guide.instructions}
      </p>
      <div className="measurement-guide__board" data-view={guide.view} data-part={guide.part}>
        <span className="measurement-guide__view">{viewLabels[guide.view]}</span>
        <div className="measurement-guide__diagram">
          <div className="measurement-guide__shape" aria-hidden="true" />
          {axes.map((axis) => {
            const measure = formatMeasure(draft.values[axis]);
            return (
              <div key={axis} className="measurement-guide__axis" data-axis={axis}>
                <span className="measurement-guide__line" aria-hidden="true" />
                <button
                  type="button"
                  aria-controls={`${id}-${axis}`}
                  data-filled={Boolean(measure)}
                  onClick={() => document.getElementById(`${id}-${axis}`)?.focus()}
                >
                  <span>{labels[axis]}</span>
                  <strong key={measure} data-measured={Boolean(measure)}>
                    {measure || "— cm"}
                  </strong>
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <div className="measurement-guide__fields">
        {axes.map((axis) => (
          <label key={axis} htmlFor={`${id}-${axis}`}>
            {labels[axis]} (cm)
            <input
              id={`${id}-${axis}`}
              data-axis={axis}
              type="text"
              inputMode="decimal"
              maxLength={9}
              pattern={measurementPattern}
              title="Digite um valor maior que zero, como 75 ou 75,5."
              placeholder="Ex. 75,5"
              aria-describedby={`${id}-instructions`}
              value={draft.values[axis] ?? ""}
              onChange={(event) =>
                onChange({
                  ...draft,
                  values: { ...draft.values, [axis]: event.target.value },
                })
              }
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
