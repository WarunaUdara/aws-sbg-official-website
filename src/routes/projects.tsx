import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { useState } from "react";
import { projects } from "@/features/projects/data";
import { Glyph, PageTitle } from "@/components/common/BuilderArt";
import { createSeoMeta } from "@/lib/seo";
export const Route = createFileRoute("/projects")({
  head: () =>
    createSeoMeta({
      title: "Student cloud projects | AWS Student Builder Group USJ",
      description:
        "Explore AWS projects built by University of Sri Jayewardenepura students, including GitOps pipelines, security automation and Kubernetes applications.",
      path: "/projects",
    }),
  component: ProjectsPage,
});
const topics = ["All", ...new Set(projects.map((p) => p.topic))];

function ProjectsPage() {
  const [topic, setTopic] = useState("All");
  const visible = projects.filter((p) => topic === "All" || p.topic === topic);
  return (
    <Container className="py-14 md:py-20">
      <PageTitle
        title="Student projects"
        intro="Explore what USJ students built on AWS. Browse the code or read how each system came together."
        index={2}
      />

      <div
        role="group"
        aria-label="Filter projects by topic"
        className="flex flex-wrap gap-2"
      >
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
            className="cursor-pointer border border-rule px-4 min-h-11 text-sm font-mono hover:border-accent aria-pressed:bg-accent aria-pressed:text-black"
          >
            {t}
          </button>
        ))}
      </div>
      <p role="status" className="my-5 text-sm text-neutral-300 font-mono">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <article
            key={project.url}
            className="group flex flex-col border border-rule p-5 lg:p-7 focus-within:border-accent hover:border-neutral-500"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-sm text-neutral-300">
                {project.topic}
              </span>
              <Glyph
                index={topics.indexOf(project.topic)}
                className="size-12 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-90 motion-safe:group-focus-within:rotate-90"
              />
            </div>
            <h2 className="mt-5 text-2xl font-display text-balance">
              {project.title}
            </h2>
            <p className="mt-2 text-sm font-mono text-accent">
              By {project.author}
            </p>
            <p className="my-5 leading-relaxed text-neutral-300">
              {project.summary}
            </p>
            <ul
              className="mt-auto flex flex-wrap gap-2"
              aria-label="Technologies"
            >
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="bg-neutral-900 px-2 py-1 text-xs font-mono text-neutral-200"
                >
                  {item}
                </li>
              ))}
            </ul>
            <a
              className="mt-6 border-t border-rule pt-5 font-mono text-sm hover:text-accent flex justify-between"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.label ?? "View source"}
              <span className="sr-only">
                {" "}
                for {project.title} (opens in a new tab)
              </span>
              <span aria-hidden>↗</span>
            </a>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Link className="action" to="/contact/">
          Share your project →
        </Link>
        <a
          className="underline underline-offset-4"
          href="https://github.com/universitysjp"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore university repositories ↗
        </a>
      </div>
    </Container>
  );
}
