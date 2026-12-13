import type { Metadata } from "next";
import Image from "next/image";

import { ContentPage, PageHeader } from "@/components/layout/PageChrome";
import { contact } from "@/content/contact";
import { contactMetadata } from "@/content/seo";

export const metadata: Metadata = contactMetadata;

function Email({ address }: { address: string }) {
  return (
    <a
      href={`mailto:${address}`}
      className="font-medium text-green-forest hover:underline"
    >
      {address}
    </a>
  );
}

export default function ContactPage() {
  return (
    <ContentPage>
      <PageHeader title="Contact the Journal" />

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-2xl font-semibold">
            {contact.editorialOffice.title}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            For questions concerning:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {contact.editorialOffice.for.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-green-forest" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            Email: <Email address={contact.editorialOffice.email} />
          </p>
        </article>

        <article className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-2xl font-semibold">
            {contact.general.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {contact.general.body}
          </p>
          <p className="mt-6 text-sm">
            Email: <Email address={contact.general.email} />
          </p>
        </article>

        <article className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-2xl font-semibold">
            {contact.publisher.title}
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            {contact.publisher.body}
          </p>
          <p className="mt-1 text-base font-medium text-foreground">
            {contact.publisher.name}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            {contact.publisher.addressLabel}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            {contact.publisher.address}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            {contact.publisher.address2}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            {contact.publisher.name2}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            {contact.publisher.address2}
          </p>
        </article>
      </div>

      <section className="mt-10">
        <article className="flex flex-col items-center rounded-2xl border border-border bg-card px-6 py-8 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left">
          <Image
            src={contact.developer.image}
            alt={contact.developer.name}
            width={160}
            height={160}
            className="size-36 shrink-0 rounded-full object-cover object-top"
          />
          <div>
            <h2 className="text-2xl font-semibold">{contact.developer.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {contact.developer.role}
            </p>
            <p className="mt-3 text-sm">
              <Email address={contact.developer.email} />
            </p>
            <p className="mt-2 text-sm">
              <a
                href={contact.developer.portfolio}
                className="font-medium text-green-forest hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                {contact.developer.portfolio}
              </a>
            </p>
          </div>
        </article>
      </section>
    </ContentPage>
  );
}
