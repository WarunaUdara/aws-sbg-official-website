const marks = [
  "M16 6a10 10 0 1 0 0 20a10 10 0 1 0 0-20",
  "M5 26A21 21 0 0 1 26 5v9a12 12 0 0 0-12 12z",
  "M5 6a10 10 0 0 1 0 20zM27 6a10 10 0 0 0 0 20z",
  "M16 5a5 5 0 1 1 0 10a5 5 0 1 1 0-10M10 16a5 5 0 1 1 0 10a5 5 0 1 1 0-10M22 16a5 5 0 1 1 0 10a5 5 0 1 1 0-10",
  "M5 14Q14 14 14 5H9Q9 9 5 9ZM18 5Q18 14 27 14V9Q23 9 23 5ZM5 18Q14 18 14 27H9Q9 23 5 23ZM18 27Q18 18 27 18V23Q23 23 23 27Z",
  "M5 10a5 5 0 0 1 9-3q2 2 4 0a5 5 0 1 1 0 6q-2-2-4 0A5 5 0 0 1 5 10M5 22a5 5 0 0 1 9-3q2 2 4 0a5 5 0 1 1 0 6q-2-2-4 0A5 5 0 0 1 5 22",
  "M6 14A6 6 0 1 1 16 9Q16 16 23 16A6 6 0 1 1 17 23Q17 16 10 16Q8 16 6 14",
  "M16 6a10 10 0 0 0 0 20Z",
  "M10 9a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M29 9a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M10 23a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M29 23a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M21 16a5 5 0 1 1-10 0a5 5 0 1 1 10 0",
];
const colors = [
  "#ff6600",
  "#ab53ff",
  "#ff5088",
  "#71e353",
  "#ff6600",
  "#589aff",
  "#ffdc42",
  "#ca86e2",
  "#2485ff",
];
export function Glyph({
  index,
  className = "size-9 shrink-0",
}: {
  index: number;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" fill={colors[index]} />
      <path d={marks[index]} fill="#050505" />
    </svg>
  );
}

// Two mirrored bands keep the moving tiles clear of the chapter name.
export function GlyphWave() {
  return (
    <div aria-hidden="true" className="glyph-wave">
      {[0, 1].map((row) => (
        <div key={row}>
          {Array.from({ length: 24 }, (_, i) => {
            const step = row ? 23 - i : i;
            return (
              <span
                key={i}
                style={
                  {
                    "--start": step * 2.5 + "%",
                    "--delay": step * 45 + "ms",
                  } as React.CSSProperties
                }
              >
                <Glyph
                  index={(step * 5 + row * 2) % marks.length}
                  className="w-full"
                />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function BuilderCascade({ offset = 0 }: { offset?: number }) {
  return (
    <div aria-hidden="true" className="cascade grid grid-cols-5">
      {[
        [-1, -1, 5, -1, 1],
        [-1, 3, -1, 8, 2],
        [6, -1, 7, 4, -1],
      ]
        .flat()
        .map((mark, i) =>
          mark < 0 ? (
            <span key={i} />
          ) : (
            <Glyph
              key={i}
              index={(mark + offset) % marks.length}
              className="w-full"
            />
          ),
        )}
    </div>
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
    <div className="mb-12 flex justify-between items-center gap-6">
      <div>
        <div className="flex items-center gap-4">
          <h1 className="font-display text-4xl sm:text-6xl">{title}</h1>
        </div>
        <p className="mt-5 text-lg text-neutral-300 max-w-xl">{intro}</p>
      </div>
      <div className="shrink-0 w-1/4 max-w-56 hidden min-[480px]:block">
        <BuilderCascade offset={index} />
      </div>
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
