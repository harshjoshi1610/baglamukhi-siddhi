import { BlogListView, blogListMetadata } from "../_views/BlogViews";

export const metadata = blogListMetadata("en");

export default function BlogPage() {
  return <BlogListView lang="en" />;
}
