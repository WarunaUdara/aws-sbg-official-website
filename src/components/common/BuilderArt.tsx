const marks = [
  "M16 6a10 10 0 1 0 0 20a10 10 0 1 0 0-20",
  "M5 26A21 21 0 0 1 26 5v9a12 12 0 0 0-12 12z",
  "M5 6a10 10 0 0 1 0 20zM27 6a10 10 0 0 0 0 20z",
  "M16 5a5 5 0 1 1 0 10a5 5 0 1 1 0-10M10 16a5 5 0 1 1 0 10a5 5 0 1 1 0-10M22 16a5 5 0 1 1 0 10a5 5 0 1 1 0-10",
];
export function Glyph({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-9 shrink-0">
      <rect
        width="32"
        height="32"
        fill={
          [
            "var(--builder-orange)",
            "var(--iris)",
            "var(--paper)",
            "var(--iris)",
          ][index % 4]
        }
      />
      <path d={marks[index % 4]} fill="var(--builder-dark)" />
    </svg>
  );
}

export function PageTitle({
  title,
  intro,
  index,
}: {
  title: string;
  intro: string;
  index: number;
}) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-4">
        <Glyph index={index} />
        <h1 className="font-display text-4xl sm:text-6xl">{title}</h1>
      </div>
      <p className="mt-5 text-lg text-neutral-300 max-w-xl">{intro}</p>
    </div>
  );
}

// One stroke per shared edge. The preceding section supplies the top rule.
export function CornerTiles() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 321 193"
      shapeRendering="crispEdges"
      className="pointer-events-none absolute right-0 top-0 w-[min(32%,321px)]"
    >
      <path
        stroke="var(--rule)"
        fill="none"
        vectorEffect="non-scaling-stroke"
        d="M.5 0V64.5H320.5M64.5 0V128.5H320.5M128.5 0V128.5M192.5 0V192.5H320.5V0M256.5 0V192.5"
      />
    </svg>
  );
}
