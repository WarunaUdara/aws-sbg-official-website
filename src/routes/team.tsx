import { Portrait } from "@/components/common/Portrait";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { MOCK_TEAM } from "@/features/team/data";
import { createSeoMeta } from "@/lib/seo";
import { PageTitle } from "@/components/common/BuilderArt";

export const Route = createFileRoute("/team")({
  head: () =>
    createSeoMeta({
      title: "Team | AWS Student Builder Group USJ",
      description: "Meet the students who run AWS Student Builder Group USJ.",
      path: "/team",
    }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <Container className="py-14 md:py-20">
      <PageTitle
        title="Our team"
        intro="Meet the students behind AWS workshops and community events at the University of Sri Jayewardenepura."
        index={3}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MOCK_TEAM.map((member, i) => {
          const leader = member.role === "Student Builder Group Leader";
          return (
            <article
              key={member.id}
              className={
                leader
                  ? "group col-span-full grid items-center border border-rule sm:grid-cols-[1fr_2fr]"
                  : "group flex flex-col border border-rule"
              }
            >
              <Portrait
                name={member.name}
                src={member.avatarUrl}
                index={i + 1}
                eager={leader}
              />
              <div
                className={
                  leader ? "p-5 md:px-10" : "flex flex-1 flex-col p-5 lg:p-6"
                }
              >
                <p className="font-mono text-sm text-accent">{member.role}</p>
                <h2
                  className={
                    leader
                      ? "mt-2 font-display text-3xl lg:text-5xl"
                      : "mt-2 font-display text-2xl"
                  }
                >
                  {member.name}
                </h2>
                <p className="mt-1 text-sm text-neutral-400">
                  {member.faculty}
                </p>
                <p className="my-5 text-neutral-200">{member.bio}</p>
                {member.certifications && (
                  <ul
                    aria-label="Certifications"
                    className="mb-5 space-y-2 border-l-2 border-rule pl-4 text-sm text-neutral-300"
                  >
                    {member.certifications.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex gap-5 font-mono text-sm">
                  {[
                    ["LinkedIn", member.linkedin],
                    ["GitHub", member.github],
                  ].map(
                    ([label, url]) =>
                      url && (
                        <a
                          key={label}
                          className="inline-flex min-h-11 items-center hover:text-accent"
                          href={url}
                          aria-label={member.name + " on " + label}
                        >
                          {label} ↗
                        </a>
                      ),
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-rule pt-8">
        <h2 className="font-display text-2xl">Want to help run a workshop?</h2>
        <Link className="action" to="/contact/">
          Contact us →
        </Link>
      </div>
    </Container>
  );
}
