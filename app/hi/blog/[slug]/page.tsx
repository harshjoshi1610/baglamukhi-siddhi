import { BlogPostView, blogParams, blogPostMetadata } from "../../../_views/BlogViews";

export const dynamicParams = false;
export const generateStaticParams = blogParams;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata((await params).slug, "hi");
}

export default async function HindiBlogPostPage({ params }: Props) {
  return <BlogPostView slug={(await params).slug} lang="hi" />;
}
