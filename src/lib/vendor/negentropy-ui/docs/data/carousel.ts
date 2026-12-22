import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const stepVariantRows: PropRow[] = [
  { name: "outline", type: "default", description: "Bordered surface button, for controls beside the slides." },
  { name: "ghost", type: "string", description: "No fill or border, for controls over the slides." },
  { name: "solid", type: "string", description: "Filled accent, for a prominent next action." },
]

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "Left/Right page the slides; the content is a row." },
  { name: "vertical", type: "string", description: "Up/Down page the slides; the content is a column and the viewport is h-48." },
  { name: 'align="start"', type: "default", description: "Pages line up at the viewport's start." },
  { name: 'align="center"', type: "string", description: "Centered slides narrower than the viewport let their neighbors peek in." },
  { name: 'align="end"', type: "string", description: "Pages line up at the viewport's end." },
]

export const cssVarRows: PropRow[] = [
  { name: "--carousel-progress", type: "number", description: "How far the slides have scrolled, 0 at the first page to 1 at the last, on every frame. Drives a progress bar in CSS." },
  { name: "--carousel-interval", type: "duration", description: "How long each page shows while rotating, for timing a CSS animation." },
]

export const rootRows: PropRow[] = [
  { name: "page", type: "number", description: "The current page, from 1. Bind with bind:page to control." },
  { name: "defaultPage", type: "number", default: "1", description: "The page it starts on when uncontrolled." },
  { name: "onPageChange", type: "(page, details) => void", description: "Runs when the page wants to change. details.reason says why; details.cancel() stays put and a drag springs back." },
  { name: "onPageChangeComplete", type: "(page) => void", description: "Runs once the slides come to rest, after a spring, drag or scroll. Start stutter-prone work here." },
  { name: "playing", type: "boolean", description: "Whether it rotates on its own. Bind with bind:playing to control." },
  { name: "defaultPlaying", type: "boolean", default: "false", description: "Starts rotating when uncontrolled. Never starts under prefers-reduced-motion." },
  { name: "onPlayingChange", type: "(playing, details) => void", description: "Runs when rotation wants to start or stop." },
  { name: "interval", type: "number", default: "5000", description: "Milliseconds each page shows while rotating." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which way the slides scroll and which arrow keys page." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Where a page lines up in the viewport." },
  { name: "slidesPerPage", type: 'number | "auto"', default: "1", description: "How many slides a page holds. auto fits as many as the viewport shows." },
  { name: "loop", type: "boolean", default: "false", description: "Next on the last page goes to the first, which comes in after the last." },
  { name: "skipSnaps", type: "boolean", default: "false", description: "Lets a fast swipe pass over pages. Without it one swipe moves one page." },
  { name: "dragFree", type: "boolean", default: "false", description: "Swipes coast to wherever they stop; the nearest page becomes current." },
  { name: "drag", type: "boolean", default: "true", description: "Whether swiping, dragging and scrolling move the slides." },
  { name: "controller", type: "CarouselController", description: "Pages it from anywhere via createCarouselController(), and connects parts placed outside it." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const trackRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element. The viewport writes overflow, scroll-snap-type and overscroll-behavior inline; slides get flex-shrink and snap alignment inline." },
  { name: "children", type: "Snippet<[state]>", description: "Viewport state: orientation, dragging. Content state: orientation. Item state: index, active, inView." },
  { name: "aria-label (item)", type: "string", description: 'Overrides the slide\'s position name, like "2 of 6". Also how you translate it.' },
]

export const stepRows: PropRow[] = [
  { name: "variant", type: '"outline" | "ghost" | "solid"', default: '"outline"', description: "Negentropy prop: the button's visual style." },
  { name: "controller", type: "CarouselController", description: "The carousel this part drives when it sits outside one, like buttons in a page header." },
  { name: "aria-label", type: "string", description: "Names an icon-only control, e.g. Previous slide." },
  { name: "children", type: "Snippet<[CarouselStepState]>", description: "Receives disabled: true at the end without loop, where the button stays focusable." },
]

export const indicatorRows: PropRow[] = [
  { name: "controller (group)", type: "CarouselController", description: "Connects a group placed outside its carousel." },
  { name: "aria-label (group)", type: "string", description: "Names the tablist, e.g. Choose a photo." },
  { name: "children (group)", type: "Snippet<[CarouselIndicatorGroupState]>", description: "Receives page and pageCount, null until the slides are measured." },
  { name: "page (indicator)", type: "number", description: "The page it shows and selects, from 1. Inferred from order when left out; pass it to render the selected one on the server." },
]

export const playToggleRows: PropRow[] = [
  { name: "controller", type: "CarouselController", description: "Connects a toggle placed outside its carousel." },
  { name: "children", type: "Snippet<[CarouselPlayToggleState]>", description: "Receives playing and paused. Label the control from playing, as the carousel pattern asks." },
]
