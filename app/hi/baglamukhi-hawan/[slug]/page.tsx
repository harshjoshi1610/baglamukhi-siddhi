import HawanTypeView, { hawanTypeMetadata, hawanTypeParams } from "../../../_views/HawanTypeView";

export const dynamicParams = false;
export const generateStaticParams = hawanTypeParams;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return hawanTypeMetadata((await params).slug, "hi");
}

export default async function HindiHawanTypePage({ params }: Props) {
  return <HawanTypeView slug={(await params).slug} lang="hi" />;
}
