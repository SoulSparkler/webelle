import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getAllBlogPosts, type BlogPost } from "@/lib/blog"

export const metadata: Metadata = {
  title: "AI Agents & Automation Blog",
  description: "Practical AI agent and workflow guides for small businesses in the Netherlands, Belgium and France. Learn what to automate, what it costs and how to stay in control.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "WebElle Blog — AI Agents & Automation", description: "Practical AI and automation guides for small businesses.", url: "/blog" },
}

const regionLabels = { "nl-NL": "Nederland", "nl-BE": "Vlaanderen", "fr-FR": "France", "fr-BE": "Belgique francophone" }

function BlogCard({ post }: { post: BlogPost }) {
  const language = post.locale?.slice(0, 2) ?? "en"
  const read = language === "nl" ? "Lees artikel" : language === "fr" ? "Lire l’article" : "Read article"
  return (
    <Link href={`/blog/${post.slug}`} className="group" lang={language}>
      <Card className="h-full border-border/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <Badge variant="secondary">{post.category}</Badge>
            {post.locale && <span className="text-sm text-muted-foreground">{regionLabels[post.locale]}</span>}
          </div>
          <CardTitle className="text-xl leading-tight group-hover:text-[#FF6B6B] transition-colors">{post.title}</CardTitle>
          <CardDescription className="text-base line-clamp-3">{post.excerpt}</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
          <span>{post.readingTime} · {post.publishedAt}</span><span>{read}</span>
        </CardContent>
      </Card>
    </Link>
  )
}

export default function BlogPage() {
  const posts = getAllBlogPosts()
  const groups = [
    { id: "nl", title: "Nederland", lang: "nl-NL", locales: ["nl-NL"] },
    { id: "be", title: "België / Belgique", lang: "nl-BE", locales: ["nl-BE", "fr-BE"] },
    { id: "fr", title: "France", lang: "fr-FR", locales: ["fr-FR"] },
  ]
  const archive = posts.filter(post => !post.locale)
  return (
    <div className="min-h-screen bg-background">
      <Header currentView="blog" />
      <main className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h1 className="font-display uppercase text-4xl md:text-6xl mb-5">AI agents & automation for small businesses</h1>
          <p className="text-lg text-muted-foreground">Practical guides to following up enquiries, working with AI and reducing busywork. Written for business owners in the Netherlands, Belgium and France.</p>
          <div className="mt-6 flex justify-center flex-wrap gap-2">
            {groups.map(group => <a key={group.id} href={`#${group.id}`} className="rounded-full border px-4 py-2 hover:bg-muted text-sm font-medium">{group.title}</a>)}
            <a href="#archive" className="rounded-full border px-4 py-2 hover:bg-muted text-sm font-medium">Earlier guides</a>
          </div>
        </div>
        {groups.map(group => (
          <section key={group.id} id={group.id} className="scroll-mt-24 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-5" lang={group.lang}>{group.title}</h2>
            <div className="grid gap-6 md:grid-cols-2">{posts.filter(post => post.locale && group.locales.includes(post.locale)).map(post => <BlogCard key={post.slug} post={post} />)}</div>
          </section>
        ))}
        <section className="rounded-3xl border border-border bg-lavender-light p-8 text-center mb-16">
          <h2 className="text-2xl font-bold mb-3">Start with one task</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">Try the free follow-up generator or see real-world workflow examples before choosing an agent for your business.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full"><Link href="/tools/follow-up-generator">Try the free tool</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full"><Link href="/use-cases">Explore use cases</Link></Button>
          </div>
        </section>
        <section id="archive" className="scroll-mt-24">
          <h2 className="text-2xl font-bold mb-3">Earlier business guides</h2>
          <p className="text-muted-foreground mb-6">Our original guides for starting and growing a business, kept available as an archive.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{archive.map(post => <BlogCard key={post.slug} post={post} />)}</div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
