import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SHOW_PUBLICATIONS } from '../../siteConfig';
import { absoluteUrl, ORCID_URL, pageMetadata } from '../../seo';
import { publications, formatPublicationDate, publicationPath } from '../data';
import { scholarlyArticle } from '../structuredData';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publications.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

async function findPublication(params: Props['params']) {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  if (!SHOW_PUBLICATIONS || !publication) notFound();
  return publication;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const publication = await findPublication(params);
  const metadata = pageMetadata({
    path: publicationPath(publication),
    description: publication.summary,
  });
  const pdf = publication.links.find((link) => link.href.endsWith('.pdf'));
  return {
    ...metadata,
    title: { absolute: publication.title },
    openGraph: { ...metadata.openGraph, title: publication.title, type: 'article' },
    twitter: { ...metadata.twitter, title: publication.title },
    other: {
      citation_title: publication.title,
      citation_author: 'James Foote',
      citation_author_institution: 'University of British Columbia',
      citation_publication_date: publication.published.replaceAll('-', '/'),
      citation_language: 'en',
      ...(publication.doi && { citation_doi: publication.doi }),
      ...(pdf && { citation_pdf_url: absoluteUrl(pdf.href) }),
    },
  };
}

export default async function PublicationPage({ params }: Props) {
  const publication = await findPublication(params);
  const jsonLd = { '@context': 'https://schema.org', ...scholarlyArticle(publication) };
  return (
    <div className="min-h-screen bg-white" style={{ color: '#333' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }} />
      <header style={{ padding: '20px 30px', textAlign: 'center', borderBottom: '1px solid #e5e5e5' }}>
        <Link href="/" style={{ color: '#000', fontSize: '24px', fontWeight: 600 }}>James Foote</Link>
        <nav aria-label="Publications navigation" style={{ marginTop: '15px', fontSize: '14px' }}>
          <Link href="/publications/" style={{ textDecoration: 'underline' }}>All publications</Link>
        </nav>
      </header>
      <main style={{ maxWidth: '600px', margin: '0 auto', padding: '60px 30px', lineHeight: 1.7 }}>
        <article>
          <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
            Preprint · <time dateTime={publication.published}>{formatPublicationDate(publication.published)}</time>
          </p>
          <h1 style={{ fontSize: '26px', fontWeight: 500, lineHeight: 1.35, color: '#000', marginBottom: '16px' }}>{publication.title}</h1>
          <p style={{ fontSize: '15px', marginBottom: '6px' }}><a href={ORCID_URL} style={{ textDecoration: 'underline' }}>James Foote</a> · University of British Columbia</p>
          {publication.doi && <p style={{ fontSize: '14px', overflowWrap: 'anywhere', marginBottom: '20px' }}>DOI: <a href={`https://doi.org/${publication.doi}`} style={{ textDecoration: 'underline' }}>{publication.doi}</a></p>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '14px', marginBottom: '28px' }}>
            {publication.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>{link.label}</a>
            ))}
          </div>
          <h2 style={{ fontSize: '17px', fontWeight: 500, marginBottom: '8px' }}>Abstract</h2>
          <p style={{ fontSize: '15px' }}>{publication.abstract}</p>
        </article>
      </main>
    </div>
  );
}
