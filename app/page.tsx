import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { about } from "@/content/about";
import { editorial } from "@/content/editorial";
import { home } from "@/content/home";
import { homeMetadata } from "@/content/seo";
import { siteName, siteTagline } from "@/content/site";

export const metadata: Metadata = homeMetadata;

export default function HomePage() {
  return (
    <div>
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.05]">
            {siteName}
          </h1>
          <p className="mt-5 max-w-2xl font-display text-xl text-foreground/75 italic sm:text-2xl">
            {siteTagline}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
            {home.intro}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {home.platform}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" variant="default" className="w-full sm:w-auto">
              <Link href="/about">Explore JHT</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="/for-authors">Submit Manuscript</Link>
            </Button>
            <Button asChild size="lg" variant="soft" className="w-full sm:w-auto">
              <Link href="/articles">Explore Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-green-deep text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/25 pb-3">
            <p className="text-base font-semibold sm:text-lg">
              {editorial.leadership[0].role}
            </p>
            <Link
              href="/editorial-board"
              className="text-sm underline-offset-4 hover:underline"
            >
              View full editorial board
            </Link>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <Image
              src={editorial.leadership[0].image}
              alt={editorial.leadership[0].imageAlt}
              width={72}
              height={72}
              className="size-16 shrink-0 rounded-full object-cover object-top sm:size-[4.5rem]"
            />
            <div>
              <p className="text-base font-semibold sm:text-lg">
                {editorial.leadership[0].name}, {editorial.leadership[0].details[0]}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-primary-foreground/90">
                {editorial.leadership[0].details[1]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              About the Journal
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {home.aboutTeaser}
            </p>
          </div>
          <Button asChild variant="forest" size="lg" className="w-full shrink-0 sm:w-auto">
            <Link href="/about">Read About JHT</Link>
          </Button>
        </div>
      </section>

      <section id="journal-information" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          Journal Information
        </h2>
        <dl className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {about.journalInfo.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4"
            >
              <dt className="text-sm font-medium text-muted-foreground">
                {row.label}
              </dt>
              <dd className="text-sm text-foreground">{row.value || ""}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
