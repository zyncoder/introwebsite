import type { ReactNode } from "react";

type Props = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Sits beside the text instead of filling the column. */
  aside?: boolean;
  /** For the picture at the top of an essay, which should load straight away. */
  eager?: boolean;
  children: ReactNode;
};

export function Figure({ src, width, height, alt, aside, eager, children }: Props) {
  return (
    <figure className={aside ? "essay-figure essay-aside" : "essay-figure"}>
      <img src={src} width={width} height={height} loading={eager ? undefined : "lazy"} alt={alt} />
      <figcaption>{children}</figcaption>
    </figure>
  );
}
