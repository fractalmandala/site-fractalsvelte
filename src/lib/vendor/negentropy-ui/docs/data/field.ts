import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const stateAttributeRows: PropRow[] = [
  { name: "data-disabled", type: "present", description: "The field is disabled, by its own prop or a fieldset around it." },
  { name: "data-invalid", type: "present", description: "The field shows as invalid: invalid you passed, or a submit found the control invalid." },
  { name: "data-valid", type: "present", description: "The browser's validation passes, once shown." },
  { name: "data-required", type: "present", description: "The control is required, read from required or aria-required." },
  { name: "data-focused", type: "present", description: "Focus is inside the control." },
  { name: "data-slot", type: "string", description: "field, field-label, field-description, field-error, field-control, field-set, field-legend, field-group." },
]

export const compositionRows: PropRow[] = [
  { name: "Field", type: "div", description: "One control with its label, description and errors. Stacks as a column." },
  { name: "FieldSet", type: "fieldset", description: "Groups related fields under a legend and disables them together." },
  { name: "FieldLegend", type: "legend", description: "Names the set. Keep it the set's first child." },
  { name: "FieldGroup", type: "div", description: "Stacks fields inside a set. No role and no state: the set is what names and disables." },
]

export const rootRows: PropRow[] = [
  { name: "name", type: "string", description: "The name the control submits under, when the control doesn't set its own." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the control and marks every part." },
  { name: "invalid", type: "boolean", description: "true shows errors now, false shows none whatever the browser thinks. Leave it out for the browser's own validation after a submit." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
  { name: "class", type: "string", description: "Extra classes merged onto the element (user wins)." },
]

export const fieldLabelRows: PropRow[] = [
  { name: "id", type: "string", description: "Its own id. The field generates one when you leave it out." },
  { name: "children", type: "Snippet<[FieldState]>", description: "The label text. Receives the field's state." },
  { name: "render", type: "Snippet", description: "Render another element. Outside a Field it is a plain label that names the control it wraps." },
  { name: "class", type: "string", description: "Extra classes merged onto the label." },
]

export const fieldDescriptionRows: PropRow[] = [
  { name: "children", type: "Snippet<[FieldDescriptionState]>", description: "The description. Receives the field's state, or only disabled when it describes a field set." },
  { name: "render", type: "Snippet", description: "Render another element, such as a span." },
  { name: "class", type: "string", description: "Extra classes merged onto the paragraph." },
]

export const fieldErrorRows: PropRow[] = [
  { name: "match", type: "boolean | ValidityKey", description: "When it shows. true always, false never, a validity flag like \"valueMissing\" only for that problem. Without it, any problem shows it." },
  { name: "children", type: "Snippet<[FieldErrorState]>", description: "Your message. Without content it shows state.message, the browser's message for the current problem." },
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
]

export const fieldControlRows: PropRow[] = [
  { name: "type", type: "string", default: '"text"', description: "The native input type, like email, url or tel." },
  { name: "name", type: "string", description: "Overrides the field's name for submission." },
  { name: "required", type: "boolean", default: "false", description: "Native constraint. Marks every part with data-required." },
  { name: "render", type: "Snippet", description: "Render another element, such as a native select, and spread props onto it." },
  { name: "class", type: "string", description: "Extra classes merged onto the control." },
]

export const fieldSetRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "FieldSet: disables every control inside it, except those in its legend, and leaves them out of the form." },
  { name: "debug", type: "boolean", default: "false", description: "FieldSet: logs every state change with its reason in development." },
  { name: "class", type: "string", description: "Extra classes merged onto the fieldset, legend or group." },
]

export const stateRows: PropRow[] = [
  { name: "disabled", type: "boolean", description: "Disabled by itself or by a fieldset." },
  { name: "required", type: "boolean", description: "The control is required." },
  { name: "focused", type: "boolean", description: "Focus is inside the control." },
  { name: "invalid", type: "boolean", description: "The field shows as invalid." },
  { name: "valid", type: "boolean", description: "The browser's validation passes, once shown. Always false while you pass invalid." },
  { name: "message", type: "string", description: "FieldError only: the browser's message for the current problem." },
]
