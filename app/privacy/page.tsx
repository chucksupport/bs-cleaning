import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and Texts",
  description: `What ${siteConfig.name} does with what you tell us, and how our texts work.`,
  alternates: { canonical: "/privacy" },
};

const phoneLink = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
        Privacy and <span className="text-primary">Texts</span>
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last updated December 27, 2026
      </p>

      <div className="mt-10 flex flex-col gap-10 leading-relaxed text-foreground/90">
        <Part title="What we collect">
          <p>
            When you ask for a quote, we get what you type into the form: your
            name, email, phone number, address, and what you need. We use it to
            answer you, give you a price, and do the work.
          </p>
        </Part>

        <Part title="Who sees it">
          <p>
            It reaches us by email and goes on our list in Lead Collie, the app
            we use to follow up. We do not sell it. We do not share your phone
            number, or your okay to get texts, with anyone for their own
            marketing.
          </p>
        </Part>

        <Part title="Texts" id="texts">
          <p>
            We only send automatic texts if you tick the box on the form. You
            don&apos;t have to tick it to get a quote. The texts are about your
            request: an answer, a follow-up, or a reminder before we come. How
            many you get depends on your request.
          </p>
          <p>
            Message and data rates may apply. Reply STOP to end the texts, or
            HELP for help. You can also call us at{" "}
            <a href={phoneLink} className="text-primary hover:underline">
              {siteConfig.phone}
            </a>
            . Phone companies are not responsible for texts that come late or
            not at all.
          </p>
        </Part>

        <Part title="Visits to this website">
          <p>
            We count visits with Umami, which uses no cookies and does not
            collect personal details. If you came from one of our ads, your
            browser remembers which one until you close the tab, and the form
            sends it along so we know which ads work.
          </p>
        </Part>

        <Part title="Seeing or deleting it">
          <p>
            Want to know what we have about you, or want it gone? Write to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-primary hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            or call us.
          </p>
        </Part>
      </div>
    </section>
  );
}

function Part({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-3">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
