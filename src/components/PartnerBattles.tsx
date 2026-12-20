import { STATES, flagSrc, logoSrc, partners, youtubeUrl } from "@/lib/partners";
import Image from "next/image";

export const PartnerBattles = () => (
  <section
    aria-labelledby="parceiras-heading"
    className="mx-auto mt-24 max-w-5xl px-6 sm:mt-32 lg:px-8"
  >
    <div className="mx-auto max-w-2xl text-center">
      <h2
        id="parceiras-heading"
        className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
      >
        Batalhas parceiras
      </h2>
      <p className="mt-3 text-base leading-7 text-gray-400">
        Canais que já usam o site nas miniaturas dos vídeos.
      </p>
    </div>

    {/* flex-wrap centralizado (em vez de grid) para a última linha ficar no
        meio, seja qual for o número de batalhas */}
    <ul role="list" className="mt-10 flex flex-wrap justify-center gap-2">
      {partners.map((partner) => (
        <li key={partner.youtube} className="w-36 sm:w-40">
          <a
            href={youtubeUrl(partner)}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable group flex h-full flex-col items-center rounded-2xl px-3 py-5 text-center transition-[background-color,transform] duration-150 ease-out hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <Image
              src={logoSrc(partner)}
              alt=""
              width={72}
              height={72}
              className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full bg-gray-800 ring-1 ring-white/10 transition-[box-shadow] duration-150 ease-out group-hover:ring-white/25"
            />
            <span className="mt-4 text-sm font-semibold leading-5 text-white [text-wrap:balance]">
              {partner.name}
            </span>
            <span className="mt-auto flex items-center pt-2" title={STATES[partner.uf]}>
              <Image
                src={flagSrc(partner.uf)}
                alt=""
                width={21}
                height={14}
                unoptimized
                className="ring-white/15 h-3.5 w-[1.3125rem] rounded-[2px] object-cover ring-1"
              />
              <span className="sr-only">
                {STATES[partner.uf]}. Abre o canal no YouTube
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);
