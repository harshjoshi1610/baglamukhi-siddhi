import { BlogListView, blogListMetadata } from "../../_views/BlogViews";

export const metadata = blogListMetadata("hi");

export default function HindiBlogPage() {
  return <BlogListView lang="hi" />;
}
