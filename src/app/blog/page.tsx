import type { Metadata } from "next";
import Image from "@/components/ui/SafeImage";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Reveal from "@/components/Reveal";
import CallToAction from "@/components/CallToAction";
import BlogBrowser from "@/components/blog/BlogBrowser";
import { BLOG_CATEGORIES, formatPostDate, readingMinutes, sortedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Motoryn",
  description:
    "Buying guides, selling tips and maintenance advice for used cars, used bikes and premium vehicles from the Motoryn team.",
};

export default function BlogPage() {
  const [featured, ...rest] = sortedPosts();

  return (
    <>
      <Header />
      <main className="pt-18">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Heading */}
          <Reveal className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">Motoryn Blog</p>
            <h1 className="font-display text-4xl font-black uppercase italic leading-none sm:text-5xl">
              Guides &amp; <span className="text-brand">Insights</span>
            </h1>
            <div className="speed-line mt-5" />
            <p className="mt-5 text-white/70">
              Practical advice on buying, selling and looking after your car or bike, from the Motoryn team.
            </p>
          </Reveal>

          {/* Featured (latest) post */}
          {featured && (
            <Reveal from="zoom" className="mt-10">
              <Link
                href={`/blog/${featured.slug}`}
                className="group grid overflow-hidden border border-line bg-surface transition-colors hover:border-brand/60 lg:grid-cols-[1.4fr_1fr]"
              >
                <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
                  <Image
                    src={featured.cover}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(min-width:1024px) 60vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-0 top-5 bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    Latest
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{featured.category}</p>
                  <h2 className="mt-3 font-display text-3xl font-black uppercase italic leading-tight transition-colors group-hover:text-brand sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-white/70">{featured.excerpt}</p>
                  <p className="mt-6 flex items-center gap-2 text-xs text-muted">
                    {featured.author}
                    <span className="h-1 w-1 bg-brand" />
                    {formatPostDate(featured.publishedAt)}
                    <span className="h-1 w-1 bg-brand" />
                    <Clock className="h-3.5 w-3.5" /> {readingMinutes(featured)} min read
                  </p>
                  <span className="mt-8 inline-flex w-fit items-center gap-2 bg-brand px-6 py-3 font-display font-bold uppercase italic tracking-wider transition-colors group-hover:bg-brand-hover">
                    Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* All other posts */}
          <section className="mt-16">
            <h2 className="mb-6 font-display text-2xl font-extrabold uppercase italic sm:text-3xl">
              More <span className="text-brand">Articles</span>
            </h2>
            <BlogBrowser posts={rest} categories={BLOG_CATEGORIES} />
          </section>
        </div>

        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
