import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  Copyright,
  LockOpen,
  ShieldCheck,
  Megaphone,
  ArrowRight,
  Upload,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { about } from "@/content/about";
import { editorial } from "@/content/editorial";
import { home } from "@/content/home";
import { homeMetadata } from "@/content/seo";
import { siteName, siteTagline } from "@/content/site";

export const metadata: Metadata = homeMetadata;

const chief = editorial.leadership[0];

const highlights = [
  // { icon: BookOpen, label: "ISSN: ", value: "XXXX-XXXX" },
  { icon: CalendarDays, label: "Published: ", value: "Semiannual" },
  { icon: ShieldCheck, label: "Peer-Reviewed", value: "" },
  { icon: LockOpen, label: "Open Access", value: "" },
  { icon: Copyright, label: "No Publication Charges", value: "" },
];

const timelines = [
  // { value: "7 days", label: "Assign editorial" },
  { value: "7 days", label: "Submission to first decision" },
  { value: "30 days", label: "Submission to peer-review decision" },
  { value: "45 days", label: "Submission to acceptance" },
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
            <div className="flex flex-wrap items-center gap-4 mt-6">
              {/* Existing Explore Articles Button */}
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 rounded-md bg-green-800 px-5 py-3 text-sm font-semibold text-white hover:bg-green-900 transition"
              >
                Explore Latest Articles
              </Link>

              {/* Submit Manuscript Button */}
              <Link
                href="/for-authors/submission"
                className="inline-flex items-center gap-2 rounded-md border border-green-800 px-5 py-3 text-sm font-semibold text-green-900 hover:bg-green-50 transition"
              >
                Submit Manuscript
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-x-4 gap-y-4 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:gap-6">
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
            A peer-reviewed, open-access journal dedicated to advancing research
            in herbal sciences and technology.
          </p>
          <dl className="mt-4 space-y-2 text-sm">
            {journalFacts.map((row) => (
              <div key={row.label}>
                <dt className="font-medium text-foreground">{row.label}</dt>
                <dd className="text-muted-foreground">{row.value}</dd>
              </div>
            ))}
            {/* <div>
              <dt className="font-medium text-foreground">Frequency</dt>
              <dd className="text-muted-foreground">Semiannual</dd>
            </div> */}
            <div>
              <dt className="font-medium text-foreground">Starting Year</dt>
              <dd className="text-muted-foreground">2027</dd>
            </div>

            <div>
              <dt className="font-medium text-foreground">Subject</dt>
              <dd className="text-muted-foreground">
                Herbal Sciences and Technology
              </dd>
            </div>

            <div>
              <dt className="font-medium text-foreground">Language</dt>
              <dd className="text-muted-foreground">English</dd>
            </div>

            <div>
              <dt className="font-medium text-foreground">
                Publication Format
              </dt>
              <dd className="text-muted-foreground">Online</dd>
            </div>

            <div>
              <dt className="font-medium text-foreground">Mobile No.</dt>
              <dd className="text-muted-foreground">
                <a href="tel:+918097240282" className="hover:text-green-forest">
                  +91 80972 40282
                </a>
                {" / "}
                <a href="tel:+918652672073" className="hover:text-green-forest">
                  +91 86526 72073
                </a>
              </dd>
            </div>
          </dl>
          <Link
            href="/contact"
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

      <section className="relative overflow-hidden bg-[#f3f7f1]">
        {/* Decorative herbal leaves - left */}
        <div
          className="pointer-events-none absolute -left-8 bottom-0 z-0 h-32 w-32 opacity-70 sm:h-40 sm:w-40 lg:h-48 lg:w-48"
          aria-hidden="true"
        >
          <Image
            src="/brand/herbal-leaves.png"
            alt=""
            fill
            sizes="(max-width: 640px) 128px, (max-width: 1024px) 160px, 192px"
            className="object-contain object-left-bottom"
          />
        </div>

        {/* Decorative herbal leaves - right */}
        <div
          className="pointer-events-none absolute -right-8 bottom-0 z-0 h-32 w-32 rotate-180 opacity-70 sm:h-40 sm:w-40 lg:h-48 lg:w-48"
          aria-hidden="true"
        >
          <Image
            src="/brand/herbal-leaves.png"
            alt=""
            fill
            sizes="(max-width: 640px) 128px, (max-width: 1024px) 160px, 192px"
            className="object-contain object-left-bottom"
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 md:grid-cols-3 md:gap-0">
          {/* About the Journal */}
          <article className="min-w-0 md:pr-6">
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
              Read More →
            </Link>
          </article>

          {/* Editorial Leadership */}
          <article className="flex min-w-0 gap-4 border-t border-green-forest/30 pt-6 md:border-l md:border-t-0 md:px-6 md:pt-0">
            {/* <Image
              src={chief.image}
              alt={chief.imageAlt}
              width={72}
              height={80}
              sizes="72px"
              className="h-20 w-[4.5rem] shrink-0 rounded-sm object-cover object-top"
            /> */}

            <div className="min-w-0">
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
                View Editorial Board →
              </Link>
            </div>
          </article>

          {/* Announcements */}
          <article className="min-w-0 border-t border-green-forest/30 pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <div className="flex items-start gap-3">
              <Megaphone
                className="mt-1 size-6 shrink-0 text-green-forest"
                aria-hidden="true"
              />

              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-green-deep">
                  Announcements
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  Call for Papers: Special Issue on Herbal Drug Delivery
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
