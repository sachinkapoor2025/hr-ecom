import type { Metadata } from "next";
import Link from "next/link";
import { BlogCoverImage } from "@/components/BlogCoverImage";
import { loadBlogPostsWithImages } from "@/lib/blog-images";
import { sheetPage } from "@/lib/content/seo-sheet";
import { pageMetadata } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

/** Keep blog list fresh when admin updates hero images. */
export const revalidate = 60;

export function generateMetadata(): Metadata {
  return pageMetadata({
    ...sheetPage("/blog"),
    path: "/blog",
    absoluteTitle: true,
  });
}

export default async function BlogPage() {
  const posts = await loadBlogPostsWithImages();
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 overflow-x-hidden">
      <PageBreadcrumb current="Blog" />
      <h1 className="text-3xl font-bold text-primary mb-2">Gift guides for the USA</h1>
      <p className="mb-8 max-w-3xl text-slate-600">
        Christmas and New Year guides for sending flowers, cakes, hampers, and gift combos to a United States address — plus ordering tips from India.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition bg-white flex flex-col"
          >
            <Link href={`/blog/${post.slug}`} className="block bg-slate-100">
              {post.image ? (
                <BlogCoverImage src={post.image} alt={post.title} variant="card" />
              ) : (
                <div className="flex aspect-[16/9] w-full items-center justify-center bg-slate-50 text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Blog image placeholder
                </div>
              )}
            </Link>
            <div className="p-5 flex flex-col flex-1 min-w-0">
              <time dateTime={post.publishedAt} className="text-xs text-slate-400">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <h2 className="text-lg font-bold text-primary mt-1 mb-2 leading-snug">
                <Link href={`/blog/${post.slug}`} className="hover:text-nav break-words">
                  {post.title}
                </Link>
              </h2>
              <p className="text-slate-600 text-sm flex-1 break-words">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
}
