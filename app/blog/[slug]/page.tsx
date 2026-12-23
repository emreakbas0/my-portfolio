import { notFound } from "next/navigation";
import { BlogArticle } from "../blog";
import { posts } from "../posts";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function getPost(params: PageProps<"/blog/[slug]">["params"]) {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost(params);
  return {
    title: post.en.title,
    description: post.en.summary,
    robots: post.published ? undefined : { index: false },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return <BlogArticle post={await getPost(params)} />;
}
