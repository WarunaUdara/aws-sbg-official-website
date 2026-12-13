import { GlyphWave } from "@/components/common/BuilderArt";
import { ChapterLogo } from "@/components/common/ChapterLogo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { LearningTracks } from "@/components/home/LearningTracks";
import { FloatingCloudIcons } from "@/components/home/FloatingCloudIcons";
import { Container } from "@/components/common/Container";
import { SITE_CONFIG } from "@/lib/constants";
import { createSeoMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => createSeoMeta({ path: "/" }),
  component: HomePage,
});
function HomePage() {
  return (
    <>
      <Hero />
      <section aria-label="Group activity" className="border-y border-rule">
        <Container>
          <dl className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {SITE_CONFIG.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-row-reverse items-center justify-between gap-3 py-5 sm:flex-col-reverse sm:items-start sm:px-6 sm:py-9"
              >
                <dt className="text-neutral-300">{stat.label}</dt>
                <dd className="text-3xl sm:text-5xl font-mono text-accent">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <LearningTracks />
      <section className="border-y border-rule py-16">
        <Container className="grid md:grid-cols-2 items-center gap-10">
          <div className="chapter-panel">
            <GlyphWave />
            <ChapterLogo />
          </div>
          <div>
            <h2 className="font-display text-4xl mb-5">
              What are AWS Builder Groups?
            </h2>
            <p className="text-neutral-300 text-lg mb-6">
              AWS Student Builder Groups are campus communities where students
              learn cloud computing together. At the University of Sri
              Jayewardenepura (USJ) in Sri Lanka, we run hands-on workshops and
              build projects with AWS.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link className="underline underline-offset-4" to="/team/">
                Meet the team
              </Link>
              <a
                className="underline underline-offset-4"
                href="https://builder.aws.com/community/student-builder-groups"
              >
                AWS Student Builder Groups ↗
              </a>
            </div>
          </div>
        </Container>
        <Container id="faq" className="mt-10">
          <details className="border-t border-rule pt-5">
            <summary className="cursor-pointer text-lg">
              Who can join AWS SBG USJ?
            </summary>
            <p className="mt-3 text-neutral-300">
              Students from every faculty at USJ are welcome. You can join
              without prior coding or cloud experience.
            </p>
          </details>
          <details className="border-t border-rule mt-5 pt-5">
            <summary className="cursor-pointer text-lg">How do I join?</summary>
            <p className="mt-3 text-neutral-300">
              Follow our{" "}
              <a className="underline" href={SITE_CONFIG.links.whatsapp}>
                WhatsApp channel
              </a>{" "}
              for announcements and sign up for sessions on{" "}
              <a className="underline" href={SITE_CONFIG.links.meetup}>
                Meetup
              </a>
              .
            </p>
          </details>
          <details className="border-t border-rule mt-5 pt-5">
            <summary className="cursor-pointer text-lg">
              Can I lead a workshop?
            </summary>
            <p className="mt-3 text-neutral-300">
              <Link className="underline" to="/contact/">
                Email the team
              </Link>{" "}
              with your topic and what students would build.
            </p>
          </details>
        </Container>
      </section>
      <section className="relative overflow-hidden py-16 text-center">
        <FloatingCloudIcons />
        <Container className="py-12">
          <h2 className="font-display text-4xl sm:text-6xl mb-6">
            Build with us
          </h2>
          <Link className="action" to="/contact/">
            Join the group <ArrowRight size={18} />
          </Link>
        </Container>
        <FloatingCloudIcons reverse />
      </section>
    </>
  );
}
