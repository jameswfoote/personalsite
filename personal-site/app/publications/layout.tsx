import type { Metadata } from "next";
import { SHOW_PUBLICATIONS } from "../siteConfig";
import { pageMetadata } from "../seo";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/publications/",
    description: "Research preprints by James Foote, with paper abstracts, PDFs, DOI records and research code.",
  }),
  ...(!SHOW_PUBLICATIONS && {
    robots: {
      index: false,
      follow: false,
    },
  }),
};

export default function PublicationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
