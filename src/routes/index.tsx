import { BuilderCascade } from "@/components/common/BuilderArt";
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
          <div className="relative bg-neutral-900 flex justify-center">
            <div className="absolute top-0 right-0 w-[30%]">
              <BuilderCascade />
            </div>
            <div className="absolute bottom-0 left-0 w-[30%] rotate-180">
              <BuilderCascade offset={3} />
            </div>
            <img
              loading="lazy"
              src="/icons/sbg-icon-and-name.png"
              className="w-2/3 max-w-80 aspect-square object-contain"
              alt="AWS Student Builder Group USJ"
            />
          </div>
          <div>
            <h2 className="font-display text-4xl mb-5">Our group at USJ</h2>
            <p className="text-neutral-300 text-lg mb-6">
              Students at the University of Sri Jayewardenepura run workshops
              and build cloud projects together. All faculties are welcome, even
              if you’ve never written code.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link className="underline underline-offset-4" to="/team">
                Meet the team
              </Link>
              <a
                className="underline underline-offset-4"
                href="https://builder.aws.com/community/student-builder-groups"
              >
                About the AWS program ↗
              </a>
            </div>
          </div>
        </Container>
        <Container className="mt-10">
          <details className="border-t border-rule pt-5">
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
              <Link className="underline" to="/contact">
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
          <Link className="action" to="/contact">
            Join the group <ArrowRight size={18} />
          </Link>
        </Container>
        <FloatingCloudIcons reverse />
      </section>
    </>
  );
}
