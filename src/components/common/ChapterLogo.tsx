import { Glyph } from "./BuilderArt";

export function ChapterLogo() {
  return (
    <span
      className="chapter-logo"
      role="img"
      aria-label="AWS Student Builder Groups, University of Sri Jayewardenepura (USJ)"
    >
      <img
        src="/icons/aws-mark.webp"
        alt=""
        className="size-[1em] object-contain bg-white p-[.12em] shrink-0"
      />
      <img src="/icons/builder-weave.svg" alt="" className="size-[1em]" />
      <span className="chapter-name">
        Student
        <br />
        Builder Groups
      </span>
      <span className="chapter-campus">USJ</span>
      <img src="/icons/usj-builder.svg" alt="" className="size-[1em]" />
      <Glyph index={4} className="size-[1em]" />
    </span>
  );
}
