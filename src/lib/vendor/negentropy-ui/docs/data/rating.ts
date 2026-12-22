import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", description: "16px stars for dense rows." },
  { name: "md", type: "default", description: "24px stars." },
  { name: "lg", type: "string", description: "32px stars for emphasis." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "number | null", description: "The score; null means no score yet. Bind with bind:value to control." },
  { name: "defaultValue", type: "number | null", description: "Initial score when uncontrolled. A form reset returns to it." },
  { name: "max", type: "number", default: "5", description: "How many stars there are." },
  { name: "step", type: "number", default: "1", description: "The smallest change as a fraction of a star; 0.5 makes half stars." },
  { name: "deselectable", type: "boolean", default: "false", description: "A press on the checked star, or Space on it, clears the score to null." },
  { name: "disabled", type: "boolean", default: "false", description: "No star can be focused or changed, and nothing is submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Shows the score as an image named by getValueLabel; any score shows, like 4.2." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until there's a score." },
  { name: "name", type: "string", description: "The name the score submits under. Without one, nothing submits." },
  { name: "form", type: "string", description: "Id of a form to belong to, when outside it." },
  { name: "loop", type: "boolean", default: "false", description: "Arrow keys wrap from the last star to the first." },
  { name: "getValueLabel", type: "(value, max) => string", description: "Names a score for each radio and for a read-only rating. Defaults to \"N stars\"." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when the score wants to change. details.reason says why; details.cancel() stops it." },
  { name: "controller", type: "RatingController", description: "Set the score from anywhere via createRatingController()." },
  { name: "aria-label", type: "string", description: "Names the radio group when no Field label names it." },
]

export const itemRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Icon size; the fill mask scales with it." },
  { name: "children", type: "Snippet<[RatingItemState]>", description: "The icon. State carries index (from 1), fill, checked, highlighted, disabled and readOnly." },
  { name: "render", type: "Snippet", description: "Replace the star element; receives props, state and children. The radios that pick the score sit over it." },
]
