import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const variantRows: PropRow[] = [
  { name: "soft", type: "default", description: "The current page sits on a tinted accent-soft background." },
  { name: "solid", type: "string", description: "The current page is a solid accent chip." },
  { name: "outline", type: "string", description: "Every page has a border; the current one's border turns accent." },
]

export const rootRows: PropRow[] = [
  { name: "page", type: "number", description: "The current page, from 1. Bind with bind:page to control." },
  { name: "defaultPage", type: "number", default: "1", description: "The page it starts on, when uncontrolled." },
  { name: "pageCount", type: "number", description: "How many pages there are. Or pass total and pageSize." },
  { name: "total", type: "number", description: "How many items there are; pageCount is computed from pageSize, minimum one." },
  { name: "pageSize", type: "number", default: "10", description: "How many items fit on a page, with total." },
  { name: "siblings", type: "number", default: "1", description: "Pages shown on each side of the current one. The window slides near an end instead of shrinking." },
  { name: "boundaries", type: "number", default: "1", description: "Pages always shown at each end." },
  { name: "getHref", type: "(page) => string", description: "Maps a page to a URL; parts render as anchors. Modifier and middle clicks leave state alone." },
  { name: "onPageChange", type: "(page, details) => void", description: "Runs when the page wants to change. details.cancel() keeps the page and stops a link from navigating." },
  { name: "controller", type: "PaginationController", description: "Page from anywhere via createPaginationController(): setPage, next, previous, first, last." },
  { name: "aria-label", type: "string", description: "Names the navigation landmark." },
]

export const linkRows: PropRow[] = [
  { name: "page", type: "number", description: "The page the link goes to, from 1. Required." },
  { name: "variant", type: '"soft" | "solid" | "outline"', default: '"soft"', description: "How the current page is highlighted." },
  { name: "children", type: "Snippet<[PaginationLinkState]>", description: "Custom content; state carries page and current. Shows the page number by default." },
  { name: "render", type: "Snippet", description: "Replace the link element, e.g. with a router link; receives props (href included), state and children." },
]

export const stepRows: PropRow[] = [
  { name: "aria-label", type: "string", description: "Names the step when its content is only an icon." },
  { name: "children", type: "Snippet<[PaginationStepState]>", description: "Content; state carries the page it goes to and whether it's disabled." },
  { name: "render", type: "Snippet", description: "Replace the step element; receives props, state and children." },
]

export const listRows: PropRow[] = [
  { name: "children", type: "Snippet<[PaginationState]>", description: "On the list: receives page, pageCount and items. Render a link or ellipsis per item, keyed by the item." },
  { name: "class", type: "string", description: "Merged with the wrapper classes; user classes win." },
  { name: "render", type: "Snippet", description: "Replace the part's element; receives props, state and children." },
]
