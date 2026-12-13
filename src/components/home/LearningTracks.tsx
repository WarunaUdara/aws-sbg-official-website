import { Container } from "../common/Container";
import { CornerTiles, Glyph } from "../common/BuilderArt";

const paths = [
  ["Cloud basics", "Host a website on Amazon S3 and decide who can access it."],
  [
    "Serverless apps",
    "Run a function with AWS Lambda when someone uploads a file.",
  ],
  ["Generative AI", "Use Amazon Bedrock to summarize a set of lecture notes."],
  ["Monitoring", "Set up a CloudWatch alarm to catch errors in your app."],
];
export function LearningTracks() {
  return (
    <section className="relative py-16 md:py-24">
      <CornerTiles />
      <Container>
        <h2 className="font-display text-4xl sm:text-5xl mb-10 md:mb-16 w-2/3">
          Learning paths
        </h2>
        <div className="directory sm:grid-cols-2 lg:grid-cols-4">
          {paths.map(([title, body], i) => (
            <article key={title}>
              <Glyph index={i} />
              <h3 className="mt-7">{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="flex gap-6 mt-7 flex-wrap underline-offset-4">
          <a
            className="underline"
            href="https://builder.aws.com/learn/students"
          >
            Student courses and benefits ↗
          </a>
          <a className="underline" href="https://skillbuilder.aws/">
            AWS Skill Builder ↗
          </a>
        </div>
      </Container>
    </section>
  );
}
