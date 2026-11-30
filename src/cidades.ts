// Páginas por cidade (usadas nos anúncios do Google). Mesmo site, com título e topo da cidade.
// Sem preços, sem promessas de resultado e sem depoimentos (regras do CFP).

export type CidadeKey = "brasilia" | "sorocaba";

export interface Cidade {
  caminho: string; // ex.: /psicologo/brasilia
  titulo: string; // <title> e títulos sociais
  descricao: string; // meta description
  hero: { srTitle: string; badge: string; support: string };
}

export const cidades: Record<CidadeKey, Cidade> = {
  brasilia: {
    caminho: "/psicologo/brasilia",
    titulo: "Psicólogo em Brasília (Asa Norte) | Lucio Costa | CRP 01/20083",
    descricao:
      "Lucio Costa, psicólogo (CRP 01/20083), clínica psicanalítica na Asa Norte, em Brasília (DF). Atendimento de adultos e casais, presencial e online.",
    hero: {
      srTitle: "Lucio Costa — Psicólogo em Brasília (Asa Norte), clínica psicanalítica, presencial e online",
      badge: "Psicólogo em Brasília · CRP 01/20083",
      support: "Atendimento de adultos e casais na Asa Norte, em Brasília, e online.",
    },
  },
  sorocaba: {
    caminho: "/psicologo/sorocaba",
    titulo: "Psicólogo em Sorocaba (Campolim) | Lucio Costa | CRP 01/20083",
    descricao:
      "Lucio Costa, psicólogo (CRP 01/20083), clínica psicanalítica no Campolim, em Sorocaba (SP). Atendimento de adultos e casais, presencial e online.",
    hero: {
      srTitle: "Lucio Costa — Psicólogo em Sorocaba (Campolim), clínica psicanalítica, presencial e online",
      badge: "Psicólogo em Sorocaba · CRP 01/20083",
      support: "Atendimento de adultos e casais no Campolim, em Sorocaba, e online.",
    },
  },
};

// Descobre a cidade pela URL (ex.: /psicologo/sorocaba ou /psicologo/sorocaba/)
export function cidadeDoCaminho(caminho: string): CidadeKey | undefined {
  const limpo = caminho.replace(/\/+$/, "");
  return (Object.keys(cidades) as CidadeKey[]).find((k) => cidades[k].caminho === limpo);
}
