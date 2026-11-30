import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "../components/JsonLd";
import { BookingPanel, Breadcrumbs, PageHeader, RelatedLinks, homeLabel } from "./shared";
import { POSTS, getPost } from "../../lib/blog";
import { formatIndianDate } from "../../lib/dates";
import { localePath, type Lang } from "../../lib/i18n";
import { BLOG_PATH } from "../../lib/site";
import { pageMetadata } from "../../lib/site-url";
import { blogPosting, breadcrumb, graph, siteGraph, webPage } from "../../lib/structured-data";

const LIST_COPY = {
  en: {
    metaTitle: "Baglamukhi Hawan, Puja & Nalkheda Guides | Blog",
    metaDescription: "Articles on Maa Baglamukhi Hawan, Baglamukhi Jayanti, Nalkheda mandir and how to reach, by Acharya Aashutosh Joshi.",
    crumb: "Articles",
    h1: "Articles on Maa Baglamukhi and Nalkheda",
    intro: "Simple guides on Baglamukhi Hawan, festivals and visiting Nalkheda, written for devotees by the practice of Acharya Aashutosh Joshi.",
    read: "Read article",
    updated: "Updated",
    book: "Enquire about Baglamukhi Hawan",
    related: "Related",
  },
  hi: {
    metaTitle: "बगलामुखी हवन, पूजा और नलखेड़ा की जानकारी | लेख",
    metaDescription: "माँ बगलामुखी हवन, बगलामुखी जयंती, नलखेड़ा मंदिर और वहाँ कैसे पहुँचें, इन विषयों पर आचार्य आशुतोष जोशी के लेख।",
    crumb: "लेख",
    h1: "माँ बगलामुखी और नलखेड़ा पर लेख",
    intro: "बगलामुखी हवन, पर्वों और नलखेड़ा यात्रा पर भक्तों के लिए सरल जानकारी, आचार्य आशुतोष जोशी की ओर से।",
    read: "लेख पढ़ें",
    updated: "अद्यतन",
    book: "बगलामुखी हवन के लिए पूछताछ करें",
    related: "संबंधित",
  },
};

const sortedPosts = () => [...POSTS].sort((a, b) => b.published.localeCompare(a.published));

export function blogListMetadata(lang: Lang): Metadata {
  const copy = LIST_COPY[lang];
  return pageMetadata({ path: BLOG_PATH, lang, title: copy.metaTitle, description: copy.metaDescription });
}

export function BlogListView({ lang }: { lang: Lang }) {
  const copy = LIST_COPY[lang];
  const posts = sortedPosts();
  const jsonLd = graph(
    ...siteGraph(lang),
    { ...webPage({ path: BLOG_PATH, lang, name: copy.metaTitle, description: copy.metaDescription }), "@type": "CollectionPage" },
    breadcrumb([{ name: homeLabel(lang), path: "/" }, { name: copy.crumb, path: BLOG_PATH }], lang),
  );

  return (
    <div>
      <JsonLd data={jsonLd} />
      <PageHeader>
        <Breadcrumbs lang={lang} items={[{ name: homeLabel(lang), path: "/" }, { name: copy.crumb }]} />
        <h1 className="mt-6 text-3xl text-kumkum-deep sm:text-5xl">{copy.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink sm:text-xl">{copy.intro}</p>
      </PageHeader>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <article className="flex h-full flex-col rounded-2xl border-2 border-haldi-deep/40 bg-white p-6">
                <h2 className="text-2xl">
                  <Link href={localePath(`${BLOG_PATH}/${post.slug}`, lang)} className="hover:underline">{post[lang].title}</Link>
                </h2>
                <p className="mt-2 text-base text-ink-soft">{copy.updated}: <time dateTime={post.updated}>{formatIndianDate(post.updated, lang)}</time></p>
                <p className="mt-3 flex-1 text-lg text-ink-soft">{post[lang].description}</p>
                <Link href={localePath(`${BLOG_PATH}/${post.slug}`, lang)} className="mt-4 font-semibold text-kumkum underline">{copy.read}</Link>
              </article>
            </li>
          ))}
        </ul>
        <BookingPanel lang={lang} title={copy.book} bookHref="/contact?puja=hawan" bookLabel={copy.book} />
      </div>
    </div>
  );
}

export const blogParams = () => POSTS.map((post) => ({ slug: post.slug }));

export function blogPostMetadata(slug: string, lang: Lang): Metadata {
  const post = getPost(slug);
  if (!post) return {};
  const text = post[lang];
  return pageMetadata({
    path: `${BLOG_PATH}/${slug}`,
    lang,
    title: text.metaTitle,
    description: text.description,
    keywords: text.keywords,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
  });
}

export function BlogPostView({ slug, lang }: { slug: string; lang: Lang }) {
  const post = getPost(slug);
  if (!post) notFound();
  const text = post[lang];
  const copy = LIST_COPY[lang];
  const path = `${BLOG_PATH}/${slug}`;

  const jsonLd = graph(
    ...siteGraph(lang),
    blogPosting({ path, lang, title: text.title, description: text.description, published: post.published, updated: post.updated }),
    breadcrumb([
      { name: homeLabel(lang), path: "/" },
      { name: copy.crumb, path: BLOG_PATH },
      { name: text.title, path },
    ], lang),
  );

  return (
    <article>
      <JsonLd data={jsonLd} />
      <PageHeader>
        <Breadcrumbs lang={lang} items={[{ name: homeLabel(lang), path: "/" }, { name: copy.crumb, path: BLOG_PATH }, { name: text.title }]} />
        <h1 className="mt-6 max-w-4xl text-3xl text-kumkum-deep sm:text-5xl">{text.title}</h1>
        <p className="mt-4 text-base text-ink-soft">
          {lang === "hi" ? "आचार्य आशुतोष जोशी" : "Acharya Aashutosh Joshi"} · {copy.updated}: <time dateTime={post.updated}>{formatIndianDate(post.updated, lang)}</time>
        </p>
      </PageHeader>
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <p className="text-xl leading-[1.8]">{text.intro}</p>
        {text.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-3xl">{section.heading}</h2>
            <div className="toran mt-3 w-32" aria-hidden="true" />
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-[1.8]">{paragraph}</p>
            ))}
            {section.list && (
              <ul className="mt-4 list-disc space-y-2 ps-6 text-lg text-ink-soft">
                {section.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
        <RelatedLinks lang={lang} title={copy.related} links={text.related} />
        <BookingPanel lang={lang} title={copy.book} bookHref="/contact?puja=hawan" bookLabel={copy.book} />
      </div>
    </article>
  );
}
