import PublicPageJsonLd from "../../components/PublicPageJsonLd";

export default function PageSchemaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicPageJsonLd path="/terms-and-conditions" lang="hi" pageType="WebPage" />
      {children}
    </>
  );
}
