import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { PageTitle } from "@/components/common/BuilderArt";
import { SITE_CONFIG } from "@/lib/constants";
import { createSeoMeta } from "@/lib/seo";
export const Route = createFileRoute("/projects")({
  head: () =>
    createSeoMeta({
      title: "Cloud project ideas | AWS Student Builder Group USJ",
      description:
        "Explore three AWS project ideas for students, from a campus guide to a weather station and an event check-in app.",
      path: "/projects",
    }),
  component: ProjectsPage,
});
function ProjectsPage() {
  const { links } = SITE_CONFIG;
  return (
    <Container className="py-14 md:py-20">
      <PageTitle
        title="Student projects"
        intro="Looking for a first project? Try one of these ideas with a classmate."
        index={2}
      />
      <div className="directory md:grid-cols-3">
        <article>
          <h2>Campus guide</h2>
          <p>Build a search tool for campus buildings using public maps.</p>
        </article>
        <article>
          <h2>Weather station</h2>
          <p>
            Send readings from a sensor to AWS IoT Core and chart the
            temperature over time.
          </p>
        </article>
        <article>
          <h2>Event check-in</h2>
          <p>
            Use Lambda and DynamoDB to count check-ins and flag duplicate
            tickets.
          </p>
        </article>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Link className="action" to="/contact/">
          Share your project →
        </Link>
        <a className="underline underline-offset-4" href={links.github}>
          Explore university repositories ↗
        </a>
      </div>
    </Container>
  );
}
