import { Link } from "react-router-dom";

// Drop a photo named Prithwijit.jpg (or .jpeg/.png/.webp) into src/assets and it
// appears here by itself. Until then the frame shows a monogram.
const photos = import.meta.glob<string>("../assets/Prithwijit.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const photo: string | undefined = Object.values(photos)[0];

const linkClass =
  "text-foreground underline decoration-primary/40 decoration-2 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary";

const AboutAuthor = () => (
  <section
    id="about"
    aria-labelledby="about-title"
    className="container scroll-mt-20 pt-4"
  >
    <div className="grid items-center gap-10 border-t border-border pt-16 md:grid-cols-12 md:gap-14">
      <figure className="mx-auto w-60 -rotate-3 bg-[hsl(36_40%_98%)] p-3 pb-4 shadow-lg ring-1 ring-black/5 transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none md:col-span-4 md:w-72">
        <div className="flex aspect-square items-center justify-center overflow-hidden bg-[hsl(30_20%_86%)]">
          {photo ? (
            <img
              src={photo}
              alt="Prithwijit"
              loading="lazy"
              className="h-full w-full object-cover sepia-[.15]"
            />
          ) : (
            <span
              aria-hidden="true"
              className="select-none font-heading text-[9rem] font-bold italic leading-none text-primary opacity-50"
            >
              P
            </span>
          )}
        </div>
        <figcaption className="pt-3 text-center font-hand text-sm text-[hsl(20_10%_25%)]">
          probably lost, definitely hungry
        </figcaption>
      </figure>

      <div className="md:col-span-8">
        <span className="mb-1 block font-body text-xs font-semibold uppercase tracking-[0.24em] text-primary">
          The person behind the journal
        </span>
        <h2
          id="about-title"
          className="mb-6 font-heading text-3xl font-bold text-foreground md:text-4xl"
        >
          Who’s writing this?
        </h2>
        <div className="max-w-2xl space-y-4 text-pretty font-body text-lg leading-[1.8] text-foreground/85">
          <p>
            Hi, I’m Prithwijit. I travel slowly, write it all down, and finish
            whatever biriyani is left on the table.
          </p>
          <p>
            In 2019, on a foggy road near Dehradun,{" "}
            <Link
              to="/post/dehradun-fog-mountains-and-the-birth-of-a-dream"
              className={linkClass}
            >
              a Triumph Tiger rode past me
            </Link>
            . The bike left. The dream didn’t.
          </p>
          <p>
            Also, for the record: I am{" "}
            <Link
              to="/post/bolpur-shantiniketan-cold-noodles-and-a-full-heart"
              className={linkClass}
            >
              not a fan of fuchka
            </Link>
            . I have heard the arguments. My position is final.
          </p>
        </div>
        <p className="mt-8 inline-block -rotate-2 font-hand text-3xl text-primary">
          Prithwijit
        </p>
      </div>
    </div>
  </section>
);

export default AboutAuthor;
