import Image from "@/components/ui/SafeImage";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { formatPostDate, readingMinutes, type BlogPost } from "@/lib/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-lift group flex h-full flex-col overflow-hidden border border-line bg-surface hover:border-brand/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-0 top-4 bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-xs text-muted">
          {formatPostDate(post.publishedAt)}
          <span className="h-1 w-1 bg-brand" />
          <Clock className="h-3.5 w-3.5" /> {readingMinutes(post)} min read
        </p>
        <h3 className="mt-3 font-display text-xl font-bold italic leading-tight transition-colors group-hover:text-brand">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-white/65">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand group-hover:text-white">
          Read article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
