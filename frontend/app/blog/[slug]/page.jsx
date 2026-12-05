import BlogDetailClient from "./BlogDetailClient";
import { serverurl, brandName } from "../../contants";

async function fetchBlogBySlug(slug) {
  try {
    const res = await fetch(`${serverurl}/blogs/slug/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.success ? data.blog : null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return {
      title: `Blog | ${brandName}`,
      description: `Read articles, career guides, and academic insights from ${brandName}.`,
    };
  }

  const plainDescription =
    blog.excerpt ||
    (blog.content ? blog.content.replace(/<[^>]*>/g, "").slice(0, 160) : "");

  return {
    title: `${blog.title} | ${brandName}`,
    description: plainDescription,
    openGraph: {
      title: blog.title,
      description: plainDescription,
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  return <BlogDetailClient slug={slug} initialBlog={blog} />;
}
