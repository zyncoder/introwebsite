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
  /** Paper colour of its magazine cover on the home page. The picture is public/writing/<slug>/cover.webp. */
  stock: string;
  /** Colour the title is printed in. */
  ink: string;
  Body: ComponentType;
};

/** In order. The number in front of each title comes from its place here. */
export const essays: Essay[] = [
  {
    slug: "virtue-of-a-coward",
    title: "Virtue of a Coward",
    description: "An essay on The Green Knight, being brave, and postponing life.",
    titleFont: "title-gothic",
    stock: "#c9381f",
    ink: "#f9f2dc",
    Body: VirtueOfACoward,
  },
  {
    slug: "entrails-of-earth",
    title: "Entrails of Earth",
    description: "An essay on eels, and the centuries spent finding out where they come from.",
    titleFont: "title-fell",
    stock: "#6fa79c",
    ink: "#1d1a12",
    Body: EntrailsOfEarth,
  },
];
