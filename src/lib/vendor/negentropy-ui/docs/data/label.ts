import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const connectionRows: PropRow[] = [
  { name: "for", type: "id reference", description: "Names the control with that id, even one that renders after the label or isn't labelable." },
  { name: "wrapping", type: "composition", description: "Put the control inside the label. No id needed; native label behavior applies." },
  { name: "render", type: "snippet", description: "Render a span or another element. Naming and press still work." },
]

export const pressRows: PropRow[] = [
  { name: "input, select, textarea", type: "native", description: "Focuses the control, as a native label does." },
  { name: "checkbox, switch, radio", type: "activate", description: "Checks or toggles it." },
  { name: "radio group", type: "activate", description: "Reaches the group; a ui-sdk RadioGroup focuses its checked radio." },
  { name: "slider", type: "focus", description: "Focuses the thumb, which takes the label as its name." },
  { name: "disabled control", type: "none", description: "Nothing happens and no focus moves." },
]

export const labelNegentropyRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element (user wins)." },
]

export const labelSdkRows: PropRow[] = [
  { name: "for", type: "string", description: "The id of the control it names. Omit it when the label wraps the control." },
  { name: "id", type: "string", description: "Its own id, generated when you leave it out. The control's aria-labelledby points at it." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
  { name: "children", type: "Snippet", description: "The label text, and any control it wraps." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Render your own element and spread props onto it." },
]

export const stylingRows: PropRow[] = [
  { name: "data-slot", type: '"label"', description: "Always present. The label carries no state attributes." },
  { name: "user-select", type: "built in", description: "A double click doesn't select the label's text, so you don't need user-select: none." },
]
