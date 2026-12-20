"use client";

import {
  Partner,
  STATES,
  flagSrc,
  interleaveByState,
  logoSrc,
  partners,
  youtubeUrl,
} from "@/lib/partners";
import Image from "next/image";
import { useEffect, useRef } from "react";

// Estados intercalados (AM, DF, AM, RJ...) para a faixa não mostrar um bloco
// de batalhas do mesmo estado seguido do resto
const ordered = interleaveByState(partners);

// A faixa anda metade da própria largura e recomeça; cada metade precisa ser
// mais larga que a tela, senão aparece um buraco no fim. Com poucas batalhas,
// a lista é repetida dentro de cada metade. O espaço entre os itens é
// padding (e não gap) para as duas metades terem exatamente a mesma largura.
const MIN_PER_HALF = 12;
const half: Partner[] = Array.from(
  { length: Math.max(1, Math.ceil(MIN_PER_HALF / ordered.length)) },
  () => ordered
).flat();

const Pill = ({ partner, hidden }: { partner: Partner; hidden: boolean }) => (
  <li className="shrink-0 pr-3" aria-hidden={hidden || undefined}>
    <a
      href={youtubeUrl(partner)}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      draggable={false}
      className="pressable flex items-center gap-3 whitespace-nowrap rounded-full bg-gray-800 py-2 pl-2 pr-4 transition-[background-color,transform] duration-150 ease-out hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
    >
      <Image
        src={logoSrc(partner)}
        alt=""
        width={40}
        height={40}
        draggable={false}
        className="h-10 w-10 shrink-0 rounded-full"
      />
      <span className="text-sm font-semibold text-white">{partner.name}</span>
      <Image
        src={flagSrc(partner.uf)}
        alt=""
        width={18}
        height={12}
        unoptimized
        title={STATES[partner.uf]}
        className="h-3 w-[1.125rem] rounded-[2px] object-cover"
      />
      <span className="sr-only">
        ({STATES[partner.uf]}), abre o canal no YouTube
      </span>
    </a>
  </li>
);

// Velocidade do giro automático, em px por segundo
const SPEED = 40;
// Quanto o dedo/mouse precisa andar para virar arrasto (e não clique)
const DRAG_THRESHOLD = 6;

/**
 * Move a faixa com JavaScript (e não com animação CSS) para que dê para
 * arrastar: ela anda sozinha, para com o mouse em cima ou com o foco do
 * teclado, segue o dedo/mouse/trackpad quando a pessoa arrasta e, ao soltar,
 * desliza um pouco com o embalo antes de voltar ao ritmo normal. Um clique
 * sem arrastar abre o link normalmente; um arrasto não abre.
 */
function useMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let offset = 0; // quanto a faixa já andou para a esquerda, em px
    let width = track.scrollWidth / 2; // largura de uma volta da lista
    let hovering = false;
    let focused = false;
    let velocity = 0; // embalo depois de soltar, em px/ms
    let frame = 0;
    let last = performance.now();

    // Arrasto em andamento (ou só um toque que ainda pode virar clique)
    let pointerId: number | null = null;
    let startX = 0;
    let startOffset = 0;
    let dragging = false;
    let suppressClick = false;
    let samples: { x: number; t: number }[] = [];

    const wrap = (value: number) => ((value % width) + width) % width;
    const paint = () => {
      track.style.transform = reduceMotion.matches
        ? ""
        : `translate3d(${-offset}px, 0, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!dragging && !reduceMotion.matches) {
        if (Math.abs(velocity) > 0.01) {
          offset += velocity * dt;
          velocity *= Math.pow(0.95, dt / 16);
        } else if (!hovering && !focused) {
          velocity = 0;
          offset += (SPEED * dt) / 1000;
        }
        offset = wrap(offset);
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const resize = new ResizeObserver(() => {
      width = track.scrollWidth / 2;
      offset = wrap(offset);
      paint();
    });
    resize.observe(track);

    const onPointerDown = (e: PointerEvent) => {
      if (reduceMotion.matches || e.button !== 0) return;
      suppressClick = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startOffset = offset;
      dragging = false;
      velocity = 0;
      samples = [{ x: e.clientX, t: e.timeStamp }];
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD) return;
        dragging = true;
        viewport.setPointerCapture(e.pointerId);
        viewport.dataset.dragging = "";
      }
      offset = wrap(startOffset - dx);
      paint();
      samples.push({ x: e.clientX, t: e.timeStamp });
      if (samples.length > 5) samples.shift();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (!dragging) return;
      dragging = false;
      delete viewport.dataset.dragging;
      // O clique que o navegador dispara logo depois de soltar não deve
      // abrir o link. A trava cai no próximo toque ou logo depois, para não
      // engolir um clique de verdade.
      suppressClick = true;
      setTimeout(() => (suppressClick = false), 300);
      const first = samples[0];
      const lastSample = samples[samples.length - 1];
      const elapsed = lastSample.t - first.t;
      velocity =
        elapsed > 0 && e.timeStamp - lastSample.t < 100
          ? -(lastSample.x - first.x) / elapsed
          : 0;
    };

    const onPointerCancel = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      dragging = false;
      delete viewport.dataset.dragging;
    };

    const onClick = (e: MouseEvent) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
    };

    // Trackpad ou roda do mouse na horizontal (shift + roda) movem a faixa;
    // rolagem vertical continua rolando a página
    const onWheel = (e: WheelEvent) => {
      if (reduceMotion.matches) return;
      const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0);
      if (Math.abs(dx) <= Math.abs(e.deltaY) && !e.shiftKey) return;
      e.preventDefault();
      velocity = 0;
      offset = wrap(offset + dx);
      paint();
    };

    // Ao chegar num item pelo Tab, o navegador rola a área escondida para
    // mostrá-lo; essa rolagem vira deslocamento da faixa
    const onScroll = () => {
      if (viewport.scrollLeft === 0) return;
      offset = wrap(offset + viewport.scrollLeft);
      viewport.scrollLeft = 0;
      paint();
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => (hovering = false);
    // Item focado pelo teclado vai para o meio da faixa (e não fica cortado
    // na borda, onde o navegador o deixaria)
    const onFocusIn = (e: FocusEvent) => {
      focused = true;
      velocity = 0;
      onScroll();
      const target = e.target as HTMLElement;
      const box = viewport.getBoundingClientRect();
      const item = target.getBoundingClientRect();
      offset = wrap(
        offset + item.left + item.width / 2 - (box.left + box.width / 2)
      );
      paint();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!viewport.contains(e.relatedTarget as Node)) focused = false;
    };
    const onMotionChange = () => {
      offset = 0;
      paint();
    };

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerCancel);
    viewport.addEventListener("click", onClick, true);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("scroll", onScroll);
    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    viewport.addEventListener("focusin", onFocusIn);
    viewport.addEventListener("focusout", onFocusOut);
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerCancel);
      viewport.removeEventListener("click", onClick, true);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("scroll", onScroll);
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
      viewport.removeEventListener("focusin", onFocusIn);
      viewport.removeEventListener("focusout", onFocusOut);
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return { viewportRef, trackRef };
}

export const PartnerBattles = () => {
  const { viewportRef, trackRef } = useMarquee();

  return (
    <section aria-labelledby="parceiras-heading" className="mt-24 sm:mt-32">
      <h2
        id="parceiras-heading"
        className="px-6 text-center text-sm font-medium text-gray-400"
      >
        Usado por batalhas de rima de todo o Brasil
      </h2>

      {/* As bordas somem com mask-image (e não com uma camada por cima, que
          bloquearia o clique). touch-action: pan-y deixa o dedo rolar a
          página na vertical e entrega o movimento horizontal para o arrasto. */}
      <div
        ref={viewportRef}
        className="partner-marquee-viewport mt-8 cursor-grab touch-pan-y select-none overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] data-[dragging]:cursor-grabbing motion-reduce:cursor-auto motion-reduce:[mask-image:none]"
      >
        <ul
          ref={trackRef}
          role="list"
          className="partner-marquee flex w-max will-change-transform"
        >
          {/* Só a primeira volta da lista é lida pelo leitor de tela e
              alcançada pelo Tab; as repetições são decorativas */}
          {[...half, ...half].map((partner, i) => (
            <Pill
              key={`${partner.youtube}-${i}`}
              partner={partner}
              hidden={i >= ordered.length}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
