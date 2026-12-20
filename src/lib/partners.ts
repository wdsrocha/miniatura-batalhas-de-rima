// Batalhas parceiras: canais que usam o site nas miniaturas. Aparecem na home
// e na página "Sobre".
//
// Para adicionar uma batalha:
//   1. Salve a foto de perfil do canal (quadrada, ~176 × 176) em
//      public/images/batalhas/<slug>.jpg
//   2. Acrescente uma entrada no fim da lista abaixo. O link do YouTube é
//      montado a partir do @ do canal, então confira o @ abrindo
//      https://www.youtube.com/@<youtube> antes de salvar.
//
// A bandeira vem da sigla do estado (public/images/bandeiras/<uf>.png); todas
// as 27 unidades da federação já estão lá.

export const STATES = {
  AC: "Acre",
  AL: "Alagoas",
  AM: "Amazonas",
  AP: "Amapá",
  BA: "Bahia",
  CE: "Ceará",
  DF: "Distrito Federal",
  ES: "Espírito Santo",
  GO: "Goiás",
  MA: "Maranhão",
  MG: "Minas Gerais",
  MS: "Mato Grosso do Sul",
  MT: "Mato Grosso",
  PA: "Pará",
  PB: "Paraíba",
  PE: "Pernambuco",
  PI: "Piauí",
  PR: "Paraná",
  RJ: "Rio de Janeiro",
  RN: "Rio Grande do Norte",
  RO: "Rondônia",
  RR: "Roraima",
  RS: "Rio Grande do Sul",
  SC: "Santa Catarina",
  SE: "Sergipe",
  SP: "São Paulo",
  TO: "Tocantins",
} as const;

export type UF = keyof typeof STATES;

export interface Partner {
  /** Nome como aparece no card */
  name: string;
  /** Sigla do estado */
  uf: UF;
  /** Cidade, só usada no texto da página "Sobre" */
  city?: string;
  /** @ do canal no YouTube, sem o @ */
  youtube: string;
  /** Nome do arquivo em public/images/batalhas */
  logo: string;
  /** Observação curta na página "Sobre", ex.: nome antigo */
  note?: string;
}

export const partners: Partner[] = [
  {
    name: "Batalha da Malta",
    note: "antiga La Prata",
    uf: "AM",
    city: "Manaus",
    youtube: "batalhadamalta",
    logo: "batalha-da-malta.jpg",
  },
  {
    name: "Batalha da Nova",
    uf: "AM",
    city: "Manaus",
    youtube: "batalhadanova",
    logo: "batalha-da-nova.jpg",
  },
  {
    name: "Batalha da Diversidade",
    uf: "AM",
    city: "Manaus",
    youtube: "batalhadadiversidade_am",
    logo: "batalha-da-diversidade.jpg",
  },
  {
    name: "Batalha do Vale",
    uf: "AM",
    city: "Manaus",
    youtube: "batalhadovale2023",
    logo: "batalha-do-vale.jpg",
  },
  {
    name: "Batalha da Dimas",
    uf: "DF",
    city: "Brasília",
    youtube: "BatalhadaDimas-oy7pr",
    logo: "batalha-da-dimas.jpg",
  },
  {
    name: "Batalha Terminal",
    uf: "RJ",
    city: "Niterói",
    youtube: "batalhaterminal",
    logo: "batalha-terminal.jpg",
  },
  {
    name: "Batalha da 7",
    uf: "RO",
    youtube: "batalhada7oficial",
    logo: "batalha-da-7.jpg",
  },
];

export const youtubeUrl = (partner: Partner) =>
  `https://www.youtube.com/@${partner.youtube}`;

export const logoSrc = (partner: Partner) => `/images/batalhas/${partner.logo}`;

export const flagSrc = (uf: UF) => `/images/bandeiras/${uf.toLowerCase()}.png`;

/**
 * Reordena a lista para não juntar batalhas do mesmo estado: a cada passo
 * pega a próxima batalha do estado que mais tem batalhas sobrando, sem
 * repetir o estado da anterior. Com 4 do AM e 3 de outros estados sai
 * AM, DF, AM, RJ, AM, RO, AM. Dentro de cada estado a ordem da lista é
 * mantida.
 */
export const interleaveByState = (list: Partner[]): Partner[] => {
  const groups = new Map<UF, Partner[]>();
  for (const partner of list) {
    groups.set(partner.uf, [...(groups.get(partner.uf) ?? []), partner]);
  }

  const result: Partner[] = [];
  let previous: UF | undefined;
  while (result.length < list.length) {
    const candidates = Array.from(groups.entries()).filter(
      ([, rest]) => rest.length > 0
    );
    // Maior grupo primeiro; em empate, o estado que aparece antes na lista
    const sorted = candidates.sort((a, b) => b[1].length - a[1].length);
    const [uf, rest] =
      sorted.find(([state]) => state !== previous) ?? sorted[0];
    result.push(rest.shift()!);
    previous = uf;
  }
  return result;
};
