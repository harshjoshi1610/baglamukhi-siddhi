import { BlogPostView, blogParams, blogPostMetadata } from "../../_views/BlogViews";

export const dynamicParams = false;
export const generateStaticParams = blogParams;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata((await params).slug, "en");
}

export default async function BlogPostPage({ params }: Props) {
  return <BlogPostView slug={(await params).slug} lang="en" />;
}
