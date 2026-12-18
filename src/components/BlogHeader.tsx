import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import { allPosts } from "@/data/posts";
import { navCategories } from "@/data/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const taglines = [
  "probably overthinking this",
  "best read with chai, slightly too hot",
  "written between trains and bad WiFi",
  "still figuring most of it out",
  "for people who read the footnotes",
];

const todayLabel = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
});

const BlogHeader = () => {
  const tagline = useMemo(
    () => taglines[Math.floor(Math.random() * taglines.length)],
    []
  );
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const issue = `Vol. I · Nº ${String(allPosts.length).padStart(2, "0")}`;
  const ear =
    "hidden w-40 border-y border-foreground/40 py-2 font-body text-[10px] font-semibold uppercase leading-4 tracking-[0.18em] text-muted-foreground lg:block";

  return (
    // A newspaper front page, folded small: an ear on each side of the nameplate,
    // a double rule, then the section line.
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      <div className="container relative grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-4 md:grid-cols-[1fr_auto_1fr] md:px-6 md:py-5">
        <div className={`${ear} justify-self-start text-left`}>
          <span className="block text-foreground/70">{issue}</span>
          <span className="block">Late edition</span>
        </div>

        <motion.div whileHover={{ opacity: 0.75 }} className="min-w-0 text-left md:text-center">
          <Link to="/" className="block leading-none">
            <span className="block font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl md:text-[2.5rem]">
              The Quiet Journal
            </span>
            <span className="mt-2 block truncate font-body text-xs italic text-muted-foreground">
              {tagline}
            </span>
          </Link>
        </motion.div>

        <div className="flex items-center justify-end gap-4 lg:gap-6">
          <div className={`${ear} text-right`}>
            <span className="block text-foreground/70">{todayLabel}</span>
            <span className="block">Price: one chai</span>
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="md:hidden group relative flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-foreground py-1"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" />
                Index
                <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-full bg-primary scale-x-0 origin-left group-hover:scale-x-100 group-active:scale-x-100 transition-transform duration-300" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-64 border-l-2 border-double border-foreground/70 p-0 sm:max-w-[280px]"
            >
              <div className="flex h-full flex-col">
                <div className="border-b-4 border-double border-foreground/70 px-6 py-6 text-center">
                  <SheetTitle className="font-heading text-xl font-black tracking-tight text-foreground block">
                    The Quiet Journal
                  </SheetTitle>
                  <span className="mt-1 block font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    Index
                  </span>
                </div>

                <nav className="flex-1 overflow-y-auto px-6">
                  {navCategories.map((item, i) => (
                    <SheetClose asChild key={item.label}>
                      <Link
                        to={item.path}
                        className="group flex items-center justify-between gap-2 border-b border-border py-4 font-body text-base font-medium uppercase tracking-wide text-foreground transition-colors first:pt-5 hover:text-primary"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-heading text-2xl font-bold text-foreground/15 transition-colors group-hover:text-primary/30">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <div className="border-t border-border/70 px-6 py-3 text-center font-body text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Vol. I · Nº {String(allPosts.length).padStart(2, "0")}
                </div>
              </div>
            </SheetContent>
          </Sheet>
          {/* The cord hangs from the top edge and swings a little below the masthead. */}
          <div className="relative -mt-4 self-start md:-mt-5">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <nav
        aria-label="Sections"
        className="hidden border-y-[3px] border-double border-foreground/60 md:block"
      >
        <div className="container flex items-center justify-center py-2">
          {navCategories.map((item, i) => {
            const isActive = location.pathname === item.path;
            return (
              <span key={item.label} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="mx-2 text-[8px] text-primary/50">
                    ◆
                  </span>
                )}
                <Link
                  to={item.path}
                  className={`group relative flex items-baseline gap-1.5 px-2 py-0.5 font-body text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className={`font-heading text-[10px] italic ${isActive ? "text-primary" : "text-primary/50"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                  <span
                    className={`absolute inset-x-2 -bottom-px h-px origin-left bg-primary transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </span>
            );
          })}
        </div>
      </nav>
      <div aria-hidden="true" className="border-b-[3px] border-double border-foreground/60 md:hidden" />
    </header>
  );
};

export default BlogHeader;
