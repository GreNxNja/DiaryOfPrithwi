import { Link } from "react-router-dom";
import Doodle from "@/components/Doodle";
import { currently, currentlyUpdated } from "@/data/currently";

const CurrentlyStrip = () => {
  const items = currently.filter((item) => item.value.trim() !== "");
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="currently-title" className="container pt-8">
      <div className="border-y border-foreground/25 py-3 xl:flex xl:items-center xl:gap-10">
        <div className="mb-2 flex shrink-0 items-baseline justify-between gap-4 xl:mb-0 xl:block">
          <h2
            id="currently-title"
            className="-rotate-1 font-hand text-base leading-7 text-primary"
          >
            Currently
          </h2>
          <span className="block font-body text-[11px] italic leading-none text-muted-foreground">
            as of {currentlyUpdated}
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3 xl:flex xl:flex-1 xl:justify-between">
          {items.map(({ label, value, link, doodle }) => (
            <div key={label} className="group flex items-center gap-2.5">
              {doodle && (
                <Doodle
                  name={doodle}
                  className="h-8 w-8 shrink-0 text-foreground/75 transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110"
                />
              )}
              <div>
                <dt className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="font-heading text-sm leading-snug text-foreground xl:text-[15px]">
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
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default CurrentlyStrip;
