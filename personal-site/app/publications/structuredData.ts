import { absoluteUrl, PERSON_ID, ORCID_URL, SITE_URL } from '../seo';
import { type Publication, publicationPath } from './data';

export function scholarlyArticle(publication: Publication) {
  const pdf = publication.links.find((link) => link.href.endsWith('.pdf'));
  const url = absoluteUrl(publicationPath(publication));
  return {
    '@type': 'ScholarlyArticle',
    '@id': `${url}#article`,
    headline: publication.title,
    name: publication.title,
    abstract: publication.abstract,
    datePublished: publication.published,
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'James Foote',
      url: SITE_URL,
      sameAs: ORCID_URL,
    },
    url,
    mainEntityOfPage: url,
    creativeWorkStatus: 'Preprint',
    isAccessibleForFree: true,
    inLanguage: 'en',
    ...(publication.doi && {
      identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: publication.doi },
      sameAs: `https://doi.org/${publication.doi}`,
    }),
    ...(pdf && {
      encoding: { '@type': 'MediaObject', encodingFormat: 'application/pdf', contentUrl: absoluteUrl(pdf.href) },
    }),
  };
}
