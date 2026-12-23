import type { MDXComponents } from "mdx/types";
import { Figure } from "@/components/figure";
import { Text } from "@/components/text";

export function useMDXComponents(): MDXComponents {
  return { Figure, Text };
}
