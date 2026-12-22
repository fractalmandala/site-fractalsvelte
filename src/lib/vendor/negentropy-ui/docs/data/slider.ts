import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "The thumb moves left to right; ArrowLeft/ArrowRight step the value." },
  { name: "vertical", type: "string", description: "The thumb moves bottom to top; ArrowUp/ArrowDown step the value. Give the slider a height." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "number | number[]", description: "The value: a number for one thumb, an array for a range. Bind with bind:value to control." },
  { name: "defaultValue", type: "number | number[]", description: "Initial value when uncontrolled. A form reset returns to it." },
  { name: "min", type: "number", default: "0", description: "The lowest value." },
  { name: "max", type: "number", default: "100", description: "The highest value. Steps are counted from min." },
  { name: "step", type: "number", default: "1", description: "How far one step moves." },
  { name: "largeStep", type: "number", default: "10 steps", description: "How far PageUp/PageDown and Shift+arrow move." },
  { name: "minStepsBetweenThumbs", type: "number", default: "0", description: "Minimum steps between neighbouring thumbs; they never pass each other." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "The slider's axis. Vertical sliders grow upward." },
  { name: "disabled", type: "boolean", default: "false", description: "Thumbs can't be focused or moved, and nothing is submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Focusable and submitted, but drags and keys don't change the value." },
  { name: "required", type: "boolean", default: "false", description: "Marks it required with data-required; a slider always has a value." },
  { name: "name", type: "string", description: 'Form field name. A range submits as "start/end".' },
  { name: "form", type: "string", description: "Id of a form to belong to, when outside it." },
  { name: "format", type: "NumberFormat", description: "Intl.NumberFormat options or a function of the value, for SliderValue and screen readers." },
  { name: "locale", type: "string", description: "Locale for formatting. Defaults to the page lang, then the browser language." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs on every step of a drag or key. details.thumb says which thumb moved; details.cancel() stops it." },
  { name: "onValueCommit", type: "(value, details) => void", description: "Runs once when an interaction that changed the value ends. For saving." },
  { name: "controller", type: "SliderController", description: "Move the slider from anywhere via createSliderController()." },
]

export const thumbRows: PropRow[] = [
  { name: "index", type: "number", default: "0", description: "Which value the thumb shows, from 0. Give each thumb of a range its own." },
  { name: "aria-label", type: "string", description: "Names the thumb's hidden range input. Required for each thumb of a range without a FieldLabel." },
  { name: "render", type: "Snippet", description: "Replace the thumb element; receives props, state and children." },
  { name: "children", type: "Snippet<[SliderThumbState]>", description: "Content inside the thumb; state adds index, thumbValue and percent." },
]

export const valueRows: PropRow[] = [
  { name: "children", type: "Snippet<[SliderValueState]>", description: "Custom content; state.text is the formatted value, a range joined with an en dash. Renders state.text by default." },
  { name: "render", type: "Snippet", description: "Replace the output element; receives props, state and children." },
]

export const partRows: PropRow[] = [
  { name: "class", type: "string", description: "Merged with the wrapper classes; user classes win." },
  { name: "render", type: "Snippet", description: "Replace the part's element; receives props, state and children." },
  { name: "children", type: "Snippet<[SliderState]>", description: "Content inside the part; every part receives the slider's state." },
]
