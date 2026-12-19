import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getAllBlogPosts, getBlogPost, getRelatedBlogPosts, getBlogTranslations, blogLanguageAlternates } from "@/lib/blog"
import { markdownToHtml } from "@/lib/markdown"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

function CtaButton({
  href,
  label,
  external,
  variant = "default",
}: {
  href: string
  label: string
  external?: boolean
  variant?: "default" | "outline"
}) {
  if (external) {
    return (
      <Button asChild size="lg" variant={variant} className={variant === "default" ? "bg-[#FF6B6B] hover:bg-[#ff5555]" : ""}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      </Button>
    )
  }

  return (
    <Button asChild size="lg" variant={variant} className={variant === "default" ? "bg-[#FF6B6B] hover:bg-[#ff5555]" : ""}>
      <Link href={href}>{label}</Link>
    </Button>
  )
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return {
      title: "Post Not Found | WebElle Blog",
    }
  }

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: "/blog/" + post.slug, languages: blogLanguageAlternates(post) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: "/blog/" + post.slug,
      locale: post.locale?.replace("-", "_") ?? "en_US",
      ...(post.publishedAtISO ? { publishedTime: post.publishedAtISO } : {}),
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedBlogPosts(post).slice(0, 3)
  const translations = getBlogTranslations(post).filter(p => p.slug !== post.slug)
  const lang = post.locale?.slice(0, 2) ?? "en"
  const labels = lang === "nl" ? { back: "Terug naar de blog", next: "Een volgende stap", intro: "Probeer een praktische oplossing of vertel ons welke taak je wilt vereenvoudigen.", related: "Lees ook" }
    : lang === "fr" ? { back: "Retour au blog", next: "Et maintenant ?", intro: "Essayez une solution concrète ou décrivez-nous la tâche que vous souhaitez simplifier.", related: "À lire aussi" }
    : { back: "Back to blog", next: "Next step", intro: "If you want to keep exploring, jump into the wider WebElle blog or visit the linked resource.", related: "Related posts" }
  const ld = post.locale ? {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    inLanguage: post.locale,
    datePublished: post.publishedAtISO,
    dateModified: post.publishedAtISO,
    author: { "@type": "Organization", name: "WebElle", url: "https://webelle.store" },
    publisher: { "@type": "Organization", name: "WebElle", url: "https://webelle.store" },
    mainEntityOfPage: "https://webelle.store/blog/" + post.slug,
  } : null

  return (
    <div className="min-h-screen bg-background">
      <Header currentView="blog" />

      <main lang={lang} className="container mx-auto px-4 py-24">
        {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <Button asChild variant="ghost">
              <Link href="/blog">&larr; {labels.back}</Link>
            </Button>
          </div>

          <article>
            {translations.length > 0 && <div className="flex gap-2 mb-5">{translations.map(p => <Link key={p.slug} href={`/blog/${p.slug}`} hrefLang={p.locale} lang={p.locale} className="text-sm font-medium rounded-full border px-4 py-2 hover:bg-muted">{p.locale === "nl-BE" ? "Nederlands (BE)" : "Français (BE)"}</Link>)}</div>}
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#FF6B6B] to-[#4ECDC4] bg-clip-text text-transparent">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-10">
              <time dateTime={post.publishedAtISO}>{post.publishedAt}</time>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>

            <div className="blog-content" dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }} />

            <div className="mt-12 rounded-3xl border border-border bg-muted/40 p-8">
              <h2 className="text-2xl font-bold mb-3">{labels.next}</h2>
              <p className="text-muted-foreground mb-6">
                {post.businessType
                  ? "This article lines up with a specific WebElle kit, so you can move straight from reading into action."
                  : labels.intro}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <CtaButton href={post.primaryCta.href} label={post.primaryCta.label} external={post.primaryCta.external} />
                {post.secondaryCta ? (
                  <CtaButton
                    href={post.secondaryCta.href}
                    label={post.secondaryCta.label}
                    external={post.secondaryCta.external}
                    variant="outline"
                  />
                ) : null}
              </div>
            </div>

            {relatedPosts.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-2xl font-bold mb-6">{labels.related}</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`} className="group">
                      <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <CardHeader>
                          <CardTitle lang={relatedPost.locale ?? "en"} className="text-lg leading-tight group-hover:text-[#FF6B6B] transition-colors">
                            {relatedPost.title}
                          </CardTitle>
                          <CardDescription>{relatedPost.readingTime}</CardDescription>
                        </CardHeader>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        </div>
      </main>

      <Footer />
    </div>
  )
}
