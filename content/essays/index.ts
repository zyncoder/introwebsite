import type { ComponentType } from "react";
import EntrailsOfEarth from "./entrails-of-earth.mdx";
import VirtueOfACoward from "./virtue-of-a-coward.mdx";

export type Essay = {
  /** The address: /writing/<slug>/. Its pictures live in public/writing/<slug>/. */
  slug: string;
  title: string;
  description: string;
  /** Title typeface, chosen for the essay's mood. Defined in app/globals.css. */
  titleFont: "title-gothic" | "title-fell";
  /** Home page picture. `plate` prints it straight onto the newsprint. */
  cover: { src: string; width: number; height: number; plate?: boolean };
  Body: ComponentType;
};

/** In order. The number in front of each title comes from its place here. */
export const essays: Essay[] = [
  {
    slug: "virtue-of-a-coward",
    title: "Virtue of a Coward",
    description: "An essay on The Green Knight, being brave, and postponing life.",
    titleFont: "title-gothic",
    cover: { src: "/writing/virtue-of-a-coward/green-knight-halftone.webp", width: 1480, height: 800 },
    Body: VirtueOfACoward,
  },
  {
    slug: "entrails-of-earth",
    title: "Entrails of Earth",
    description: "An essay on eels, and the centuries spent finding out where they come from.",
    titleFont: "title-fell",
    cover: { src: "/writing/entrails-of-earth/eel.jpg", width: 645, height: 315, plate: true },
    Body: EntrailsOfEarth,
  },
];
