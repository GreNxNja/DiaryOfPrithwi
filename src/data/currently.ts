export interface CurrentlyItem {
  label: string;
  value: string;
  link?: string;
}

// The "Currently" strip on the home page. Edit freely: an item with an empty
// value stays hidden, so "Reading" and "Listening to" appear once filled in.
export const currentlyUpdated = "Dec 2026";

export const currently: CurrentlyItem[] = [
  { label: "Reading", value: "" },
  { label: "Listening to", value: "" },
  { label: "Craving", value: "Biriyani and chaap, again" },
  {
    label: "Planning",
    value: "Adi Kailash and Tungnath",
    link: "/post/adi-kailash-tungnath-shivas-call-misty-treks-and-quiet-fire",
  },
  {
    label: "Dreaming of",
    value: "A Triumph Tiger",
    link: "/post/dehradun-fog-mountains-and-the-birth-of-a-dream",
  },
  {
    label: "Avoiding",
    value: "Fuchka",
    link: "/post/bolpur-shantiniketan-cold-noodles-and-a-full-heart",
  },
];
