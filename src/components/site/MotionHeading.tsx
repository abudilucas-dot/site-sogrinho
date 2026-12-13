import type { ReactNode } from "react";

export function MotionHeading({
  as: Heading = "h2",
  id,
  lines,
}: {
  as?: "h1" | "h2";
  id?: string;
  lines: readonly ReactNode[];
}) {
  return (
    <Heading id={id} className="motion-heading" data-craft>
      {lines.map((line, index) => (
        <span className="motion-heading__line" key={index}>
          <span>{line}</span>{" "}
        </span>
      ))}
    </Heading>
  );
}
