import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, LockOpen, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { about } from "@/content/about";
import { editorial } from "@/content/editorial";
import { home } from "@/content/home";
import { homeMetadata } from "@/content/seo";
import { siteName, siteTagline } from "@/content/site";

export const metadata: Metadata = homeMetadata;

const chief = editorial.leadership[0];

const highlights = [
  { icon: BookOpen, label: "ISSN", value: "XXXXXX" },
  { icon: ShieldCheck, label: "Peer-Reviewed", value: "Scholarly journal" },
  { icon: LockOpen, label: "Open Access", value: "Publication model" },
];

const timelines = [
  { value: "7 days", label: "Assign editorial" },
  { value: "15 days", label: "Editorial decision" },
  { value: "30 days", label: "Submission to decision after review" },
  { value: "15 days", label: "Submission to acceptance" },
  { value: "7 days", label: "Acceptance to online publication" },
];

const journalFacts = about.journalInfo.filter((row) => row.value);

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <Image
          src="/brand/home-banner.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f4fbe8]/90 via-[#f4fbe8]/55 to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[22rem] max-w-6xl items-center px-4 py-12 sm:min-h-[26rem] sm:px-6 sm:py-16 lg:min-h-[28rem]">
          <div className="max-w-xl">
            <h1 className="text-4xl font-semibold tracking-tight text-balance text-green-deep sm:text-5xl">
              {siteName}
            </h1>
            <p className="mt-3 max-w-lg text-lg text-foreground/80 italic sm:text-xl">
              {siteTagline}
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-foreground/75 sm:text-base">
              {home.intro}
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/articles">Explore Articles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-5 sm:grid-cols-3 sm:px-6">
          {highlights.map((item) => (
            <li key={item.label} className="flex items-center gap-3">
              <item.icon
                className="size-5 shrink-0 text-green-forest"
                aria-hidden
              />
              <p className="text-sm">
                <span className="font-semibold text-foreground">
                  {item.label}
                </span>
                <span className="text-muted-foreground"> {item.value}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[7fr_3fr] lg:py-12">
        <div>
          <div className="flex items-center justify-between gap-4 border-b border-green-forest/30 pb-2">
            <h2 className="text-2xl font-semibold text-green-deep">
              Latest Articles
            </h2>
            <Link
              href="/articles"
              className="text-sm text-green-forest hover:underline"
            >
              View All Articles
            </Link>
          </div>
          <p className="mt-8 text-base text-muted-foreground">Coming soon</p>
        </div>

        <aside
          id="journal-information"
          className="scroll-mt-28 rounded-xl bg-green-mist/70 p-5"
        >
          <h2 className="text-xl font-semibold text-green-deep">
            Journal Information
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            {home.intro}
          </p>
          <dl className="mt-4 space-y-2 text-sm">
            {journalFacts.map((row) => (
              <div key={row.label}>
                <dt className="font-medium text-foreground">{row.label}</dt>
                <dd className="text-muted-foreground">{row.value}</dd>
              </div>
            ))}
            <div>
              <dt className="font-medium text-foreground">ISSN</dt>
              <dd className="text-muted-foreground">XXXXXX</dd>
            </div>
          </dl>
          <Link
            href="/about"
            className="mt-4 inline-block text-sm font-medium text-green-forest hover:underline"
          >
            Read More
          </Link>
        </aside>
      </section>

      <section className="border-y border-border bg-card">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
          {timelines.map((item) => (
            <li
              key={item.label}
              className="border-l-2 border-green-forest pl-3"
            >
              <p className="text-lg font-semibold text-foreground">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#f3f7f1]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          <article>
            <h2 className="text-lg font-semibold text-green-deep">
              About the Journal
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {home.aboutTeaser}
            </p>
            <Link
              href="/about"
              className="mt-3 inline-block text-sm font-medium text-green-forest hover:underline"
            >
              Read More
            </Link>
          </article>

          <article className="flex gap-3">
            <Image
              src={chief.image}
              alt={chief.imageAlt}
              width={72}
              height={72}
              className="size-16 shrink-0 rounded-full object-cover object-top"
            />
            <div>
              <h2 className="text-lg font-semibold text-green-deep">
                Editorial Leadership
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{chief.role}</p>
              <p className="text-sm font-semibold text-foreground">
                {chief.name}
              </p>
              <Link
                href="/editorial-board"
                className="mt-2 inline-block text-sm font-medium text-green-forest hover:underline"
              >
                View Editorial Board
              </Link>
            </div>
          </article>

          <article>
            <h2 className="text-lg font-semibold text-green-deep">
              Announcements
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              Call for Papers: Special Issue on Herbal Drug Delivery
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
