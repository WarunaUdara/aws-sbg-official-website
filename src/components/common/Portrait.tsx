import { useState } from "react";
import { Glyph } from "./BuilderArt";

export function Portrait({
  name,
  src,
  index,
  eager = false,
}: {
  name: string;
  src?: string;
  index: number;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative grid aspect-square place-items-center overflow-hidden bg-neutral-900">
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover grayscale group-hover:grayscale-0 group-focus-within:grayscale-0 motion-safe:transition-[filter,transform] motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <span aria-hidden className="text-4xl font-mono">
          {name
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </span>
      )}
      <Glyph
        index={index}
        className="absolute right-0 bottom-0 w-1/5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-90 motion-safe:group-focus-within:-rotate-90"
      />
    </div>
  );
}
