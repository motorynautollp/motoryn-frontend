import type { Metadata } from "next";
import Image from "@/components/ui/SafeImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { BLOG_POSTS, findPost, formatPostDate, readingMinutes, relatedPosts, type BlogBlock } from "@/lib/blog";

type Params = { slug: string };

// Only real posts get a page; anything else is a 404
export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Motoryn Blog`,
    description: post.excerpt,
    openGraph: { type: "article", images: [post.cover], publishedTime: post.publishedAt },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  const related = relatedPosts(post);

  return (
    <>
      <Header />
      <main className="pt-18">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-brand">
            <ArrowLeft className="h-4 w-4" /> All articles
          </Link>

          {/* Title */}
          <header className="mt-8 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">{post.category}</p>
            <h1 className="mt-3 font-display text-3xl font-black uppercase italic leading-[1.05] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-muted">
              {post.author} · {formatPostDate(post.publishedAt)} · {readingMinutes(post)} min read
            </p>
          </header>

          {/* Cover */}
          <div className="relative mt-8 aspect-[21/9] overflow-hidden border border-line">
            <Image src={post.cover} alt={post.title} fill priority sizes="(min-width:1280px) 1216px, 100vw" className="object-cover" />
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
            {/* Article */}
            <article className="min-w-0 max-w-3xl space-y-6">
              {post.body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </article>

            {/* Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              {related.length > 0 && (
                <div className="border border-line bg-surface p-5">
                  <p className="font-display text-sm font-bold uppercase italic tracking-widest">More articles</p>
                  <ul className="mt-4 divide-y divide-line">
                    {related.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`} className="group flex gap-3 py-3">
                          <div className="relative h-16 w-20 shrink-0 overflow-hidden">
                            <Image src={p.cover} alt="" fill sizes="80px" className="object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">{p.category}</p>
                            <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug transition-colors group-hover:text-brand">
                              {p.title}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t-2 border-brand bg-surface p-5">
                <p className="font-display text-lg font-bold uppercase italic">Looking for a vehicle?</p>
                <p className="mt-1 text-sm text-white/65">Browse verified used and premium cars and bikes.</p>
                <Link
                  href="/vehicles"
                  className="mt-4 inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-brand-hover"
                >
                  Browse Vehicles <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="!mt-10 font-display text-2xl font-bold uppercase italic">{block.text}</h2>;
    case "p":
      return <p className="leading-relaxed text-white/80">{block.text}</p>;
    case "list":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-white/80">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="!my-8 border-l-4 border-brand bg-surface px-6 py-5 text-lg italic text-white/90">
          {block.text}
        </blockquote>
      );
    case "image":
      return (
        <figure className="!my-8">
          <div className="relative aspect-[16/9] overflow-hidden border border-line">
            <Image src={block.src} alt={block.alt} fill sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
          </div>
          {block.caption && <figcaption className="mt-2 text-sm text-muted">{block.caption}</figcaption>}
        </figure>
      );
  }
}
