"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePortfolio } from "../shell";
import { posts, readingTime, topics, type Post } from "./posts";
import "./blog.css";

function Byline({ post }: { post: Post }) {
  const { lang, tr } = usePortfolio();
  return (
    <div className="byline">
      <span className="tag">{topics[post.topic][lang]}</span>
      <span>{readingTime(post[lang])} {tr ? "dk okuma" : "min read"}</span>
      {post.published
        ? <time dateTime={post.published}>{new Intl.DateTimeFormat(lang, {
            dateStyle: "medium", timeZone: "UTC",
          }).format(new Date(post.published))}</time>
        : <span>{tr ? "Taslak" : "Draft"}</span>}
    </div>
  );
}

export function BlogIndex() {
  const { t, lang, tr } = usePortfolio();
  const [filter, setFilter] = useState<Post["topic"] | "all">("all");
  const categories = Array.from(new Set(posts.map(post => post.topic)));
  const visible = posts.filter(post => filter === "all" || post.topic === filter);
  return (
    <main className="inside blog">
      <Link href="/" className="back">←　{t.home}</Link>
      <h1>{t.blog}<span>.</span></h1>
      <div className="filters">
        <button aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          {tr ? "Tümü" : "All"}
        </button>
        {categories.map(topic => (
          <button key={topic} aria-pressed={filter === topic} onClick={() => setFilter(topic)}>
            {topics[topic][lang]}
          </button>
        ))}
      </div>
      <div className="collection" aria-live="polite">
        {visible.map(post => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="box post-preview">
            <Image src={post.cover} alt="" width={1000} height={560} unoptimized />
            <div className="preview-copy">
              <Byline post={post} />
              <h2>{post[lang].title}</h2>
              <p>{post[lang].summary}</p>
              <span>{tr ? "Yazıyı oku" : "Read article"} ↗</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

export function BlogArticle({ post }: { post: Post }) {
  const { t, lang, tr } = usePortfolio();
  const article = post[lang];
  const index = posts.findIndex(item => item.slug === post.slug);
  const next = posts[(index + 1) % posts.length];
  return (
    <main className="inside reader">
      <Link href="/blog" className="back">←　{t.blog}</Link>
      <article>
        <Byline post={post} />
        <h1>{article.title}<span>.</span></h1>
        <p>{article.summary}</p>
        <Image src={post.cover} alt="" width={1000} height={560} unoptimized />
        {article.sections.map(section => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <Link className="primary" href={post.related}>{article.action} ↗</Link>
      </article>
      {posts.length > 1 && (
        <Link className="next-project" href={`/blog/${next.slug}`}>
          <span className="tag">{tr ? "Sonraki yazı" : "Next article"}</span>
          <strong>{next[lang].title} →</strong>
        </Link>
      )}
    </main>
  );
}
