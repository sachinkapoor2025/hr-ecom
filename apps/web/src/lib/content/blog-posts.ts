import { applyHandwrittenEndMatter } from "./blog-end-matter";
import { christmasBlogPosts } from "./christmas-blogs";
import { seasonalGuideBlogPosts } from "./seasonal-guide-blogs";

export interface BlogFaqItem {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  image?: string;
  publishedAt: string;
  updatedAt: string;
  /** HTML-safe markdown-ish paragraphs */
  sections: { heading?: string; paragraphs: string[] }[];
  faqs?: BlogFaqItem[];
  closing?: { heading: string; paragraphs: string[] };
  relatedCategory?: string;
  /** Comma-separated SEO keywords. Falls back to site defaults when omitted. */
  keywords?: string;
}

/** New Christmas and New Year guides first, then the existing Christmas gift list. */
export const blogPosts: BlogPost[] = [...seasonalGuideBlogPosts, ...christmasBlogPosts];

export function getBlogPost(slug: string): BlogPost | undefined {
  const post = blogPosts.find((item) => item.slug === slug);
  return post ? applyHandwrittenEndMatter(post) : undefined;
}

export function listAllBlogPosts(): BlogPost[] {
  return blogPosts.map((post) => applyHandwrittenEndMatter(post));
}
