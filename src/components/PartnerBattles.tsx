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
      className="pressable flex items-center gap-3 whitespace-nowrap rounded-full bg-gray-800 py-2 pl-2 pr-4 transition-[background-color,transform] duration-150 ease-out hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
    >
      <Image
        src={logoSrc(partner)}
        alt=""
        width={40}
        height={40}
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

export const PartnerBattles = () => (
  <section aria-labelledby="parceiras-heading" className="mt-24 sm:mt-32">
    <h2
      id="parceiras-heading"
      className="px-6 text-center text-sm font-medium text-gray-400"
    >
      Usado por batalhas de rima de todo o Brasil
    </h2>

    {/* As bordas somem com mask-image (e não com uma camada por cima, que
        bloquearia o clique). Parar no hover ou no foco deixa clicar. */}
    <div className="group mt-8 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] motion-reduce:[mask-image:none]">
      <ul
        role="list"
        className="partner-marquee flex w-max group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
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
