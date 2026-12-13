import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { PageTitle } from "@/components/common/BuilderArt";
import { SITE_CONFIG } from "@/lib/constants";
import { createSeoMeta } from "@/lib/seo";
import { Portrait } from "@/components/common/Portrait";

const workshops = [
  {
    title: "Shipping Your First Cloud Application on AWS",
    speaker: "Krishnamohan Ramachandran",
    role: "Associate Tech Lead",
    photo: "/events/krishnamohan.webp",
    date: "2026-12-04",
    month: "Dec",
    time: "7–9 PM",
    platform: "Zoom",
    glyph: 4,
  },
  {
    title: "Getting Started with DevOps",
    speaker: "Kalana Wijenayake",
    role: "Lead DevOps Engineer",
    photo: "/events/kalana.webp",
    date: "2026-10-27",
    month: "Oct",
    time: "7 PM onwards",
    platform: "Zoom",
    glyph: 5,
  },
];

export const Route = createFileRoute("/events")({
  head: () =>
    createSeoMeta({
      title: "AWS workshops and events | USJ",
      description:
        "Explore past AWS Student Builder Group USJ workshops on DevOps and deploying cloud applications. Find upcoming events on Meetup.",
      path: "/events",
    }),
  component: EventsPage,
});
function EventsPage() {
  const { links } = SITE_CONFIG;
  return (
    <Container className="py-14 md:py-20">
      <PageTitle
        title="Workshops & events"
        intro="Explore workshops from the AWS Student Builder Group at the University of Sri Jayewardenepura."
        index={1}
      />
      <h2 className="mb-5 font-display text-3xl">Past workshops</h2>
      <div className="mb-12 grid gap-5 md:grid-cols-2">
        {workshops.map((w) => (
          <article
            key={w.date}
            className="group flex flex-col border border-rule"
          >
            <div className="grid grid-cols-2 border-b border-rule">
              <div
                className="flex flex-col justify-center px-[12%] font-mono"
                style={{
                  backgroundImage: "radial-gradient(#333 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              >
                <time
                  dateTime={w.date}
                  className="text-base uppercase tracking-wide sm:text-xl"
                >
                  <span className="block text-6xl leading-none tracking-tight lg:text-8xl">
                    {w.date.slice(-2)}
                  </span>{" "}
                  {w.month} {w.date.slice(0, 4)}
                </time>
                <p className="mt-2 text-xs text-neutral-300 sm:text-sm">
                  {w.time}
                </p>
                {w.platform && (
                  <p className="text-xs text-neutral-300 sm:text-sm">
                    {w.platform}
                  </p>
                )}
              </div>
              <Portrait name={w.speaker} src={w.photo} index={w.glyph} eager />
            </div>
            <div className="flex flex-1 flex-col p-5 lg:p-8">
              <h3 className="mb-6 text-balance font-display text-2xl lg:text-3xl">
                {w.title}
              </h3>
              <p className="mt-auto font-medium">{w.speaker}</p>
              <p className="text-sm text-neutral-300">{w.role} at Insighture</p>
            </div>
          </article>
        ))}
      </div>
      <div className="directory md:grid-cols-2">
        <a href={links.meetup}>
          <h2>See events on Meetup ↗</h2>
          <p>Check the schedule, RSVP or browse past sessions.</p>
        </a>
        <a href={links.whatsapp}>
          <h2>Follow on WhatsApp ↗</h2>
          <p>Get announcements when a workshop opens.</p>
        </a>
      </div>
      <Link className="action mt-8" to="/contact/">
        Suggest a workshop →
      </Link>
    </Container>
  );
}
