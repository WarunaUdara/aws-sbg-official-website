import { useEffect, useRef, useState } from "react";
const lower = [
  "amazon-rds",
  "amazon-bedrock",
  "amazon-api-gateway",
  "amazon-sqs",
  "amazon-ecs",
  "amazon-sns",
];
const upper = [
  "amazon-s3",
  "aws-lambda",
  "amazon-dynamodb",
  "amazon-cloudfront",
  "amazon-ec2",
  "amazon-cloudwatch",
];
export function FloatingCloudIcons({ reverse = false }: { reverse?: boolean }) {
  const [near, setNear] = useState(false);
  const services = reverse ? lower : upper;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("in-view", entry.isIntersecting);
      },
      { threshold: 0 },
    );
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          preload.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    preload.observe(el);
    observer.observe(el);
    return () => {
      observer.disconnect();
      preload.disconnect();
    };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="flex justify-center">
      <svg viewBox="0 0 960 108" className="w-full max-w-[1250px] shrink-0">
        <g transform={reverse ? "rotate(180 480 54)" : undefined}>
          {[false, true].map((pulse) => (
            <path
              key={String(pulse)}
              d="M0 72H140L180 32H300L340 72H460L500 32H620L660 72H780L820 32H960"
              stroke={pulse ? "var(--iris)" : "var(--rule)"}
              pathLength="1000"
              strokeWidth="2"
              fill="none"
              className={pulse ? "signal" : ""}
            />
          ))}
          {services.map((slug, i) => {
            const x = 80 + 160 * i,
              y = i % 2 ? 32 : 72;
            return (
              <g
                key={slug}
                transform={`translate(${x} ${y}) rotate(${reverse ? 180 : 0})`}
              >
                <g
                  className="service"
                  style={{ animationDelay: `${i * 0.6 + 0.1}s` }}
                >
                  <rect
                    x="-26"
                    y="-26"
                    width="52"
                    height="52"
                    fill="#191919"
                    stroke="currentColor"
                  />
                  {near && (
                    <image
                      href={`/icons/aws-services/${slug}.svg`}
                      x="-21"
                      y="-21"
                      width="42"
                      height="42"
                      style={{ filter: "grayscale(1)" }}
                    />
                  )}
                </g>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
