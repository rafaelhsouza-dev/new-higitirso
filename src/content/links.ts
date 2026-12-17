import { sectors, type Sector } from "./sectors";
import { solutions } from "./solutions";

/**
 * Liga cada item de um setor (ex.: «Desengordurantes») à solução ou ao serviço
 * onde o cliente encontra mais informação. É isto que dá ligação entre os conteúdos.
 */
const rules: [RegExp, string][] = [
  [/dosead|doseament|instalação e manutenção|otimização dos consumos/i, "/servicos#doseamento"],
  [/dispensador/i, "/solucoes/dispensadores"],
  [/aromatiza|odores/i, "/solucoes/aromatizacao"],
  [/luvas|vestuário/i, "/solucoes/protecao-individual"],
  [/sacos|embalage|película|alumínio|copos/i, "/solucoes/descartaveis"],
  [/papel|toalhas de m|guardanapo|rolos|marquesa|toalhas de mesa/i, "/solucoes/papel"],
  [/materia|panos|equipamentos de limpeza/i, "/solucoes/material-de-limpeza"],
  [/detergent|desinfet|desengord|abrilhant|amaciad|branquead|tira-nódoas|nódoas|limpa-vidros|multiusos|sabonete|gel das mãos|hidroalco|higiene (das mãos|pessoal)|anticalc|ultraconcentr/i, "/solucoes/quimica-profissional"],
];

export function linkForItem(item: string): string | undefined {
  return rules.find(([re]) => re.test(item))?.[1];
}

export function solutionsForSector(sector: Sector) {
  const slugs = new Set<string>();
  for (const area of sector.areas)
    for (const item of area.items) {
      const href = linkForItem(item);
      if (href?.startsWith("/solucoes/")) slugs.add(href.replace("/solucoes/", ""));
    }
  return solutions.filter((s) => slugs.has(s.slug));
}

export function sectorsForSolution(slug: string) {
  return sectors.filter((sector) => solutionsForSector(sector).some((s) => s.slug === slug));
}
