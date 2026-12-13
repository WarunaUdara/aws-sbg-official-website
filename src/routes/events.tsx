import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { PageTitle } from "@/components/common/BuilderArt";
import { SITE_CONFIG } from "@/lib/constants";
import { createSeoMeta } from "@/lib/seo";
export const Route = createFileRoute("/events")({
  head: () =>
    createSeoMeta({
      title: "AWS workshops and events | USJ",
      description:
        "Find AWS Student Builder Group USJ workshops, check dates and venues, and register on Meetup.",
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
        intro="Find AWS workshops at the University of Sri Jayewardenepura. Check the venue and register on Meetup."
        index={1}
      />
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
