// V147 — L'immagine di Sitor, semplice: niente anelli, niente targhetta del polpo (scelta di Michele).
const PUB = process.env.PUBLIC_URL || "";
export const POLPO_X = 69;
export const POLPO_Y = 71;
export default function SitorPolpo({ className = "", testid = "sitor-polpo", alt = "" }) {
  return (
    <div data-testid={testid} className={`relative overflow-hidden aspect-square ${className}`}>
      <img src={`${PUB}/sitor_official.webp`} alt={alt} draggable="false" className="absolute inset-0 w-full h-full object-cover" />
    </div>
  );
}
