import PublicPageJsonLd from "../../components/PublicPageJsonLd";

export default function PageSchemaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicPageJsonLd path="/contact" lang="hi" pageType="ContactPage" />
      {children}
    </>
  );
}
