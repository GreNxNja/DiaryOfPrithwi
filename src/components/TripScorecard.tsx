import type { ScorecardRow } from "@/data/posts";

const TripScorecard = ({ rows }: { rows: ScorecardRow[] }) => (
  <section
    aria-labelledby="scorecard-title"
    className="mb-8 mt-12 max-w-xl rounded-lg border border-border bg-card px-5 py-5 sm:px-7 sm:py-6"
  >
    <h2
      id="scorecard-title"
      className="mb-4 border-b-4 border-double border-foreground/30 pb-3 font-heading text-xl font-bold text-foreground"
    >
      Trip scorecard
    </h2>
    <dl className="space-y-3">
      {rows.map(({ label, score }) => (
        <div key={label} className="flex items-baseline gap-3">
          <dt className="shrink-0 font-body text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {label}
          </dt>
          <span
            aria-hidden="true"
            className="min-w-4 flex-1 border-b border-dotted border-foreground/30"
          />
          <dd className="text-right font-heading text-base italic lining-nums text-primary sm:text-lg">
            {score}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default TripScorecard;
