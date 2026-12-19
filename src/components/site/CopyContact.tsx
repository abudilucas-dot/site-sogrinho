import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyContact({ number }: { number: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <span className="copy-contact">
      <button
        type="button"
        aria-label={`Copiar telefone ${number}`}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(number);
            setStatus("Telefone copiado");
          } catch {
            setStatus(`Copie o telefone: ${number}`);
          }
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setStatus(""), 3000);
        }}
      >
        {status === "Telefone copiado" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <span role="status">{status}</span>
    </span>
  );
}
