import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { PageTitle } from "@/components/common/BuilderArt";
import { SITE_CONFIG } from "@/lib/constants";
import { createSeoMeta } from "@/lib/seo";
export const Route = createFileRoute("/contact")({
  head: () =>
    createSeoMeta({
      title: "Join or contact AWS Student Builder Group USJ",
      description:
        "Join AWS Student Builder Group USJ on Meetup, get WhatsApp updates or email the team about workshops and projects.",
      path: "/contact",
    }),
  component: ContactPage,
});
function ContactPage() {
  const { links } = SITE_CONFIG;
  return (
    <Container className="py-14 md:py-20">
      <PageTitle
        title="Join the group"
        intro="Follow the WhatsApp channel for updates or sign up for a workshop on Meetup."
        index={0}
      />
      <div className="directory md:grid-cols-2">
        <a href={links.whatsapp}>
          <h2>Follow on WhatsApp ↗</h2>
          <p>Get group announcements.</p>
        </a>
        <a href={links.meetup}>
          <h2>Join on Meetup ↗</h2>
          <p>Reserve a place at an event.</p>
        </a>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Email the team</h2>
          <p className="mt-3 text-neutral-300">
            Ask a question, suggest a talk or share a project.
          </p>
          <a
            href={"mailto:" + links.email}
            className="inline-block mt-4 underline underline-offset-4 break-all"
          >
            {links.email}
          </a>
        </div>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            const fields = new FormData(event.currentTarget);
            window.location.href =
              "mailto:" +
              links.email +
              "?subject=" +
              encodeURIComponent(String(fields.get("subject"))) +
              "&body=" +
              encodeURIComponent(String(fields.get("message")));
          }}
        >
          <label>
            Subject
            <input
              className="block mt-2 w-full border border-neutral-500 bg-neutral-900 p-3"
              required
              name="subject"
              maxLength={100}
              pattern=".*\S.*"
            />
          </label>
          <label>
            Message
            <textarea
              className="block mt-2 w-full border border-neutral-500 bg-neutral-900 p-3"
              required
              rows={4}
              maxLength={600}
              name="message"
            />
          </label>
          <p className="text-neutral-300">
            Review and send the draft in your email app.
          </p>
          <button type="submit" className="action justify-self-start">
            Open email draft ↗
          </button>
        </form>
      </div>
    </Container>
  );
}
