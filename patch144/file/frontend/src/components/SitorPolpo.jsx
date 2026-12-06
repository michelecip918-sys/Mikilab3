// V144 — L'AVATAR DI MICHELE CON IL SUO POLPO. Il volto di MikiLab: l'immagine ufficiale di Sitor (l'avatar IA di
// Michele) intera, quadrata, così si vede anche l'avambraccio sinistro col polpo, la firma di Michele. Sul tatuaggio
// un anello di brace che respira e una targhetta. L'immagine si muove piano (zoom lento verso il polpo).
// Chi ha chiesto al telefono «riduci il movimento» la vede ferma. Solo CSS, nessun dato.

const PUB = process.env.PUBLIC_URL || "";
// Posizione del polpo nell'immagine sitor_official.webp (800 × 800): centro del tatuaggio
export const POLPO_X = 69;
export const POLPO_Y = 71;

const CSS = `
.mk-sp{position:relative;overflow:hidden;isolation:isolate}
.mk-sp-img{position:absolute;inset:0;transform-origin:${POLPO_X}% ${POLPO_Y}%;animation:mkSpZoom 14s ease-in-out infinite alternate}
.mk-sp-img img{width:100%;height:100%;object-fit:cover;display:block}
.mk-sp-ring{position:absolute;left:${POLPO_X}%;top:${POLPO_Y}%;width:26%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none}
.mk-sp-ring::before,.mk-sp-ring::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(233,162,59,.95);box-shadow:0 0 18px rgba(217,130,43,.85),inset 0 0 14px rgba(217,130,43,.45);animation:mkSpRing 2.6s ease-out infinite}
.mk-sp-ring::after{animation-delay:1.3s}
.mk-sp-glow{position:absolute;left:${POLPO_X}%;top:${POLPO_Y}%;width:20%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(240,180,90,.42),rgba(217,130,43,0) 70%);mix-blend-mode:screen;animation:mkSpGlow 2.6s ease-in-out infinite alternate;pointer-events:none}
.mk-sp-tag{position:absolute;right:3%;top:calc(${POLPO_Y}% + 13%);max-width:58%;display:flex;align-items:center;gap:6px;padding:5px 10px 5px 6px;border-radius:999px;background:rgba(21,17,12,.82);color:#f6e6cc;border:1px solid rgba(233,162,59,.7);font-weight:800;font-size:12px;line-height:1.15;backdrop-filter:blur(4px);box-shadow:0 6px 18px rgba(0,0,0,.35)}
.mk-sp-tag img{width:22px;height:22px;border-radius:50%;flex:none}
.mk-sp-fade{position:absolute;inset:auto 0 0 0;height:36%;background:linear-gradient(180deg,rgba(21,17,12,0) 0%,rgba(21,17,12,.55) 55%,rgba(21,17,12,.97) 100%);pointer-events:none}
@keyframes mkSpZoom{0%{transform:scale(1)}100%{transform:scale(1.07)}}
@keyframes mkSpRing{0%{transform:scale(.55);opacity:1}100%{transform:scale(1.35);opacity:0}}
@keyframes mkSpGlow{0%{opacity:.55}100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.mk-sp-img,.mk-sp-ring::before,.mk-sp-ring::after,.mk-sp-glow{animation:none!important}}
`;

export default function SitorPolpo({ etichetta, className = "", fade = true, testid = "sitor-polpo", alt = "" }) {
  return (
    <div data-testid={testid} className={`mk-sp aspect-square ${className}`}>
      <style>{CSS}</style>
      <div className="mk-sp-img"><img src={`${PUB}/sitor_official.webp`} alt={alt} draggable="false" /></div>
      <span className="mk-sp-glow" aria-hidden />
      <span className="mk-sp-ring" aria-hidden />
      {fade && <span className="mk-sp-fade" aria-hidden />}
      {etichetta && (
        <span className="mk-sp-tag" data-testid={`${testid}-tag`}>
          <img src={`${PUB}/polpo-firma.svg`} alt="" aria-hidden />
          <span>{etichetta}</span>
        </span>
      )}
    </div>
  );
}
