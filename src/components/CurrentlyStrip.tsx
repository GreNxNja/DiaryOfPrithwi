import { Link } from "react-router-dom";
import { currently, currentlyUpdated } from "@/data/currently";

const CurrentlyStrip = () => {
  const items = currently.filter((item) => item.value.trim() !== "");
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="currently-title" className="container pt-12 md:pt-16">
      <div className="border-y border-foreground/25 py-6">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2
            id="currently-title"
            className="-rotate-1 font-hand text-xl text-primary"
          >
            Currently
          </h2>
          <span className="font-body text-xs italic text-muted-foreground">
            as of {currentlyUpdated}
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
          {items.map(({ label, value, link }) => (
            <div key={label} className="border-l border-border pl-4">
              <dt className="mb-1 font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </dt>
              <dd className="font-heading text-base leading-snug text-foreground md:text-lg">
                {link ? (
                  <Link
                    to={link}
                    className="underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                  >
                    {value}
                  </Link>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default CurrentlyStrip;
