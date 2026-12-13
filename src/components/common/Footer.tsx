import { ChapterLogo } from "./ChapterLogo";
import { Link } from "@tanstack/react-router";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { Container } from "./Container";

export function Footer() {
  const { links } = SITE_CONFIG;
  return (
    <footer className="border-t border-rule text-neutral-300">
      <Container className="py-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-block mb-5">
            <ChapterLogo />
          </Link>
          <p className="text-sm mb-2">{SITE_CONFIG.university}</p>
          <p className="text-sm">
            © {new Date().getFullYear()} {SITE_CONFIG.shortName}
          </p>
        </div>
        <nav aria-label="Footer" className="grid justify-items-start gap-3">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-3">
          <a href={links.meetup}>Meetup ↗</a>
          <a href={links.whatsapp}>WhatsApp ↗</a>
          <a href={links.linkedin}>LinkedIn ↗</a>
          <a href={links.github}>GitHub ↗</a>
        </div>
        <div className="flex flex-col items-start gap-3">
          <a href="https://builder.aws.com/learn/students">
            AWS for students ↗
          </a>
          <a href={links.awsAcademy}>AWS Academy ↗</a>
          <a href={links.usj}>University portal ↗</a>
        </div>
      </Container>
    </footer>
  );
}
