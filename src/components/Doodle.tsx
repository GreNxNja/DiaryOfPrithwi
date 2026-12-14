import type { ReactNode } from "react";

const accent = "stroke-primary";

/** Hand-drawn ink sketches, all on a 32x32 grid. */
const sketches = {
  chat: (
    <>
      <path d="M4 6.5c4-2 10-2 13 .3 2 2 1.6 6.4-.6 7.9-2 1.2-5 1.4-7.4 1L5.5 19l.4-4.2C2.6 13 2 8.5 4 6.5z" />
      <path className={accent} d="M20.5 12.5c3 0 6 .6 7.3 2.4 1.6 2.4 1 5.8-1.3 7.2l.6 4-3.8-2.9c-3.4.6-7.6.2-9-2.6" />
      <path d="M6.9 10.9h.1M10.4 10.7h.1M13.9 10.9h.1" strokeWidth="2.2" />
    </>
  ),
  headphones: (
    <>
      <path d="M5.2 19v-3C5.2 9 10 5 16 5s10.8 4 10.8 11v3" />
      <path d="M5.2 18.6c2.4-.8 4.1.3 4.2 2.2l.2 3.4c0 1.8-1.4 2.6-2.7 2.3-2.1-.4-2.6-2.6-1.7-7.9zM26.8 18.6c-2.4-.8-4.1.3-4.2 2.2l-.2 3.4c0 1.8 1.4 2.6 2.7 2.3 2.1-.4 2.6-2.6 1.7-7.9z" />
      <path className={`${accent} doodle-beat`} d="M13 24v-5" />
      <path className={`${accent} doodle-beat [animation-delay:-0.5s]`} d="M16 24v-9" />
      <path className={`${accent} doodle-beat [animation-delay:-0.9s]`} d="M19 24v-6" />
    </>
  ),
  biriyani: (
    <>
      <path d="M4 17h24c-.3 6-4.5 10-12 10S4.3 23 4 17z" />
      <path d="M6.6 16.6c1-3.8 4.7-5.6 9.4-5.6s8.4 1.8 9.4 5.6" />
      <path d="M11.5 14.6l1.3-.6M16 13.6l1.4.5M20.2 15l1-.4" />
      <path className={`${accent} doodle-steam`} d="M12.5 8c-1.5-1.6 1.3-2.8 0-5" />
      <path className={`${accent} doodle-steam [animation-delay:-1.2s]`} d="M18.5 8c-1.5-1.6 1.3-2.8 0-5" />
    </>
  ),
  peaks: (
    <>
      <path d="M2.5 26.5 12 9.5l4.6 8 3-4.8 9.9 13.8c-8.6.5-18.4.5-27 0z" />
      <path d="M8.8 15.4l2.2 1.5 1.5-1.5 2.4 1" />
      <path className={accent} d="M24.6 4.2a3.7 3.7 0 1 0 3.2 5.5 3.1 3.1 0 0 1-3.2-5.5z" />
    </>
  ),
  motorbike: (
    <>
      <circle cx="7" cy="22.5" r="4.4" />
      <circle cx="25" cy="22.5" r="4.4" />
      <path d="M7 22.5l4.3-6.5h8.4l-3.7 6.5H7zM25 22.5l-4-10.7h-2.8M4.8 15.2c2.2.9 4.5 1 6.7.6" />
      <path className={accent} d="M11.8 15.7c1.2-3 5.8-3.6 8.9-1.3M21.4 11.6l2-3.6" />
    </>
  ),
  noFuchka: (
    <>
      <path d="M16 7c6 0 10 4 10 9.5s-4.2 10-10 10-10-4.5-10-10S10 7 16 7z" />
      <path d="M11 10.6c2-1.7 8-1.7 10 0-1 2.6-8.6 2.8-10 0zM11 18.5h.1M15.5 21.5h.1M20.5 17.5h.1" />
      <path className={accent} strokeWidth="2.2" d="M4 27.5C12 20 20 12.5 28 4.8" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type DoodleName = keyof typeof sketches;

const Doodle = ({ name, className = "" }: { name: DoodleName; className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {sketches[name]}
  </svg>
);

export default Doodle;
