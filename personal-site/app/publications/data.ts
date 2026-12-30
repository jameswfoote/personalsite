export type Publication = {
  slug: string;
  title: string;
  abstract: string;
  // ISO date (YYYY-MM-DD).
  published: string;
  summary: string;
  doi?: string;
  // The first link is the one the title points to.
  links: { label: string; href: string }[];
};

// Newest first. The Publications page, sitemap, and llms.txt all read from this list.
export const publications: Publication[] = [
  {
    slug: 'rna-inverse-folding',
    abstract: 'We prove that it is NP-complete to decide whether a pseudoknot-free target is the unique maximum-pair fold of some RNA sequence. Only Watson–Crick pairs are allowed, adjacent sites may pair, and the target specifies no bases. The reduction encodes a hypergraph coloring in the relative letters of three arms. An integral flow transfers any competing clause fold at the lengths used by the reduction to one of six finite instances. A counting argument then keeps independently designed clauses from interfering.',
    title: 'RNA inverse folding without prescribed bases is NP-complete in the Watson–Crick maximum-pair model',
    published: '2026-11-28',
    summary:
      'A proof that deciding whether a pseudoknot-free RNA secondary structure is the unique maximum-pair fold of some sequence is NP-complete, with only Watson–Crick pairs and no prescribed bases. This addresses a formulation of an open problem posed by Condon in 2003. The reduction is from hypergraph coloring, and supporting lemmas are formally verified in Lean 4.',
    doi: '10.5281/zenodo.24676173',
    links: [
      { label: 'PDF', href: '/papers/rna-inverse-folding.pdf' },
      { label: 'Preprint', href: 'https://doi.org/10.5281/zenodo.24676173' },
      { label: 'Code', href: 'https://github.com/jameswfoote/rna-inverse-folding' },
    ],
  },
  {
    slug: 'erk-conjecture-4-6',
    abstract: 'In a model of dual-site ERK phosphorylation, processivity is the probability that a bound enzyme completes a second modification before releasing its substrate. We prove Conjecture 4.6 of Conradi, Obatake, Shiu and Tang. For every prescribed pair of kinase and phosphatase processivities in the open unit square, we construct a family of positive rate constants and conserved totals for which two distinct positive equilibria are exponentially stable in the same nine-dimensional stoichiometric class. A scalar reduction has a cubic numerator with four alternating signs at finite saturation. Its two attracting roots persist as the singly modified substrates and then the six enzyme complexes are restored. Both continuations use common positive parameter values for the two equilibria. A Lean 4 formalization verifies the argument against the twelve mass-action equations.',
    title: 'A proof of bistability at all processivity levels in a model of ERK regulation',
    published: '2026-11-26',
    summary:
      'A proof of Conjecture 4.6 of Conradi, Obatake, Shiu and Tang. For every prescribed pair of kinase and phosphatase processivities, a single choice of rate constants and conserved totals gives two distinct positive equilibria, both exponentially stable on the same stoichiometric class. The main theorem is formally verified in Lean 4.',
    doi: '10.5281/zenodo.24556874',
    links: [
      { label: 'PDF', href: '/papers/ERK-Conjecture-4.6.pdf' },
      { label: 'Preprint', href: 'https://doi.org/10.5281/zenodo.24556874' },
      { label: 'Code', href: 'https://github.com/jameswfoote/erk-conjecture-4.6' },
    ],
  },
];

export function formatPublicationDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function publicationPath(publication: Publication): string {
  return `/publications/${publication.slug}/`;
}
