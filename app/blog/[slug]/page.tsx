import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { posts, postSlugs, getPost } from "@/lib/blog"
import { site } from "@/lib/site"
import { CtaButton } from "@/components/cta-button"
import { CtaBanner } from "@/components/sections"

export const dynamicParams = false

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const url = `${site.url}/blog/${post.slug}`
  return {
    title: `${post.title} | Blog ${site.name}`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
    },
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al blog
        </Link>

        <div className="mb-3 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="rounded-full bg-accent px-3 py-1 font-medium text-accent-foreground">
            {post.category}
          </span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime} de lectura</span>
        </div>

        <h1 className="text-pretty text-3xl font-bold tracking-tight md:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="mt-8 space-y-5 leading-relaxed">
          {post.content.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2 key={i} className="pt-2 text-xl font-semibold tracking-tight md:text-2xl">
                  {block.text}
                </h2>
              )
            }
            if (block.type === "ul") {
              return (
                <ul key={i} className="list-inside list-disc space-y-2 text-muted-foreground">
                  {block.items?.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={i} className="text-foreground/90">
                {block.text}
              </p>
            )
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-secondary/50 p-6 text-center">
          <p className="text-pretty text-lg font-semibold">
            ¿Quieres valorar tu caso con un endocrino?
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Primera consulta por {site.consultationPrice} · sin listas de espera
          </p>
          <div className="mt-4 flex justify-center">
            <CtaButton label="Reservar consulta" location={`blog_${post.slug}`} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-secondary/30">
          <div className="mx-auto max-w-5xl px-4 py-12">
            <h2 className="text-xl font-semibold tracking-tight">Sigue leyendo</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <span className="text-xs font-medium text-primary">{p.category}</span>
                  <h3 className="mt-2 text-pretty font-semibold leading-snug group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner location={`blog_post_${post.slug}`} />
    </main>
  )
}
