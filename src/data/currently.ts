import type { DoodleName } from "@/components/Doodle";

export interface CurrentlyItem {
  label: string;
  value: string;
  link?: string;
  /** Little sketch beside the item. The drawings live in components/Doodle.tsx. */
  doodle?: DoodleName;
}

// The "Currently" strip on the home page. Edit freely: an item with an empty
// value stays hidden.
export const currentlyUpdated = "Dec 2026";

export const currently: CurrentlyItem[] = [
  { label: "Reading", value: "People, not books", doodle: "chat" },
  { label: "Listening to", value: "Humraah by Sachet Tandon", doodle: "headphones" },
  { label: "Craving", value: "Biriyani and chaap, again", doodle: "biriyani" },
  {
    label: "Planning",
    value: "Adi Kailash and Tungnath",
    doodle: "peaks",
    link: "/post/adi-kailash-tungnath-shivas-call-misty-treks-and-quiet-fire",
  },
  {
    label: "Dreaming of",
    value: "A Triumph Tiger",
    doodle: "motorbike",
    link: "/post/dehradun-fog-mountains-and-the-birth-of-a-dream",
  },
  {
    label: "Avoiding",
    value: "Fuchka",
    doodle: "noFuchka",
    link: "/post/bolpur-shantiniketan-cold-noodles-and-a-full-heart",
  },
];
