import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const spaceRows: PropRow[] = [
  { name: "hsv", type: "default", description: "Area: saturation across, brightness up. Slider: hue. Value written as hex." },
  { name: "hsl", type: "string", description: "Area: saturation across, lightness up. Slider: hue. Value written as hsl()." },
  { name: "srgb", type: "string", description: "Area: red across, green up. Slider: blue. Value written as rgb()." },
  { name: "oklch", type: "string", description: "Area: chroma across, lightness up. Slider: hue. Needs ColorPickerAreaCanvas; value written as oklch()." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-disabled", type: "attribute", description: "The picker is disabled, by its own prop or a fieldset." },
  { name: "data-readonly", type: "attribute", description: "The color shows but can't change." },
  { name: "data-required", type: "attribute", description: "Marked required. A picker always has a value, so it never blocks a form." },
  { name: "data-out-of-gamut", type: "attribute", description: "A drag or key holds a color outside the gamut; the value is the closest one inside." },
  { name: "data-selected", type: "attribute", description: "On a swatch item whose color is the value, however either is written." },
  { name: "data-unsupported", type: "attribute", description: "On the eye dropper, when the browser can't pick from the screen." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "string", description: "The value as a CSS color, like \"#0ea5e9\". Bind with bind:value to control." },
  { name: "defaultValue", type: "string", default: '"#000000"', description: "The value at first, when uncontrolled. A form reset returns to it." },
  { name: "space", type: '"hsv" | "hsl" | "srgb" | "oklch"', default: '"hsv"', description: "The space the parts edit in, which decides their channels." },
  { name: "format", type: '"hex" | ColorPickerSpace', description: "How the value is written. Defaults to hex for hsv, and the space otherwise." },
  { name: "gamut", type: '"srgb" | "p3" | false', default: '"srgb"', description: "The colors the value can hold. false allows any color." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables every part: no focus, no changes, nothing submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Parts stay focusable and the value submits, but nothing changes it." },
  { name: "required", type: "boolean", default: "false", description: "Adds data-required. Never blocks a form." },
  { name: "name", type: "string", description: "The name the hidden input submits the value under. Without one, nothing submits." },
  { name: "form", type: "string", description: "The id of a form to belong to, when it isn't inside that form." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs on every step of a drag or key. details.color is the color; details.cancel() stops it." },
  { name: "onValueCommit", type: "(value, details) => void", description: "Runs once an interaction ends. For saving." },
  { name: "controller", type: "ColorPickerController", description: "getValue(), setValue(color, options?) and focus() from anywhere." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const areaRows: PropRow[] = [
  { name: "x", type: "ColorChannel", description: "The channel across, left to right. Defaults to saturation, red or chroma, by space." },
  { name: "y", type: "ColorChannel", description: "The channel up, bottom to top. Defaults to brightness, lightness or green, by space." },
  { name: "class", type: "string", description: "Extra classes. The area is 10rem tall; the canvas fills it and paints the gamut." },
]

export const sliderRows: PropRow[] = [
  { name: "channel", type: "ColorChannel", description: "The channel it edits: hue, saturation, brightness, lightness, chroma, red, green, blue or alpha." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "The slider's axis. Vertical sliders grow upward." },
]

export const inputRows: PropRow[] = [
  { name: "channel", type: "ColorChannel", description: "ChannelInput only: the channel it edits as a number, in the units people read it in." },
  { name: "aria-label", type: "string", description: "Accessible name. Both are named in English by default." },
  { name: "class", type: "string", description: "Extra classes merged onto the input." },
]

export const swatchRows: PropRow[] = [
  { name: "value", type: "string", description: "SwatchItem only, required: the color it picks, as any CSS color." },
  { name: "aria-label", type: "string", description: "Swatches names the preset list; the eye dropper names its button." },
  { name: "children", type: "Snippet<[state]>", description: "Receives the part's state: color, space, disabled, readOnly, required, outOfGamut. A preset adds selected; a slider adds channel, channelValue and orientation." },
  { name: "render", type: "Snippet", description: "Renders your own element with the part's props and state." },
]

export const reexportRows: PropRow[] = [
  { name: "createColorPickerController", type: "() => ColorPickerController", description: "Sets the color from anywhere. setValue returns false for text that isn't a color, or a canceled change." },
  { name: "parseColor / formatColor", type: "from @ui-sdk/svelte/color", description: "Read a CSS color into a Color, and write it back in another format." },
  { name: "ColorPickerValueChangeReason", type: "type", description: "track-press, drag, step-key, input-commit, item-press, eye-dropper-pick, reset, restore, imperative." },
]
