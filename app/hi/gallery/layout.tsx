import PublicPageJsonLd from "../../components/PublicPageJsonLd";

export default function PageSchemaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicPageJsonLd path="/gallery" lang="hi" pageType="CollectionPage" />
      {children}
    </>
  );
}
