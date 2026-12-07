import type { ReactNode } from "react";
import { MAX_CONTEXTUAL_LINKS } from "@/lib/contextual-links";

export const standardInlineLinkClass = "text-nav hover:underline";

export type InlineLinkBudget = {
  max: number;
  used: number;
  anchors: Set<string>;
  hrefs: Set<string>;
};

export function createInlineLinkBudget(max = MAX_CONTEXTUAL_LINKS): InlineLinkBudget {
  return { max, used: 0, anchors: new Set(), hrefs: new Set() };
}

/** In-content links are off. Callers still pass phrases; the words stay plain text. */
export function applyInlineLinks(
  text: string,
  _links?: readonly { phrase: string; href: string }[],
  _budget?: InlineLinkBudget
): ReactNode {
  return text;
}
