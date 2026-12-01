import PublicPageJsonLd from "../../components/PublicPageJsonLd";

export default function PageSchemaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicPageJsonLd path="/privacy-policy" lang="hi" pageType="WebPage" />
      {children}
    </>
  );
}
