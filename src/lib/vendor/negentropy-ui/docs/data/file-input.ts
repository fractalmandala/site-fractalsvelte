import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const triggerToneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent — the primary upload action." },
  { name: "outline", type: "string", description: "Bordered — a secondary action beside a drop zone." },
  { name: "ghost", type: "string", description: "Quiet — for a toolbar or an icon-only attach button." },
]

export const triggerSizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-8", description: "Compact, inside a drop zone." },
  { name: "md", type: "default", default: "h-9", description: "Default." },
  { name: "lg", type: "string", default: "h-11", description: "Prominent." },
  { name: "icon", type: "string", default: "h-9 w-9", description: "Square, for a single icon. Add aria-label." },
]

export const dropzoneVariantRows: PropRow[] = [
  { name: "inline", type: "default", description: "A bordered zone in the flow, with room for a trigger." },
  { name: "overlay", type: "string", description: "Fixed over the page, shown only while dragging. Pair with target='document'." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-dragging", type: "dropzone", description: "Files are over the zone (or the window, for a page-wide zone)." },
  { name: "data-drag-accept", type: "dropzone", description: "The dragged files look acceptable, from their types and count." },
  { name: "data-drag-reject", type: "dropzone", description: "A dragged file's type is ruled out, or there are too many." },
  { name: "data-disabled", type: "all parts", description: "Disabled by its own prop or a <fieldset>." },
  { name: "data-required", type: "root / trigger / list", description: "A form won't submit while it holds no files." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "File[]", description: "The files. Bind with bind:value to control." },
  { name: "defaultValue", type: "File[]", default: "[]", description: "The files at first, when uncontrolled. A form reset returns to them." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when files are added or removed. details has reason, added, removed, rejected; details.cancel() stops it." },
  { name: "onReject", type: "(rejected, details) => void", description: "Runs after onValueChange when files fail the checks, with every reason each failed." },
  { name: "accept", type: "string | readonly string[]", description: "MIME types, wildcards and extensions, e.g. 'image/*' and '.pdf'. Checks picker, drops and pastes." },
  { name: "multiple", type: "boolean", default: "false", description: "Hold more than one file. Without it, a new file replaces the current one." },
  { name: "maxFiles", type: "number", description: "The most files accepted in all. The rest are rejected with too-many-files." },
  { name: "maxSize", type: "number", description: "The largest size accepted, in bytes." },
  { name: "minSize", type: "number", description: "The smallest size accepted, in bytes." },
  { name: "validate", type: "(file) => string | null | undefined | void", description: "Your own check, after the built-in ones. Return a reason to reject, e.g. 'duplicate'." },
  { name: "directory", type: "boolean", default: "false", description: "Pick a whole folder, read recursively up to 1,000 files. Turns on multiple." },
  { name: "capture", type: '"user" | "environment" | boolean', description: "Open the camera on phones instead of the picker." },
  { name: "name", type: "string", description: "The name the files submit under. Without one, nothing is submitted." },
  { name: "form", type: "string", description: "The id of a form to belong to, when it isn't inside that form." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until it holds a file." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops picks, drops and pastes, and leaves the value out of the submission." },
  { name: "announcement", type: "(change) => string | null | undefined", description: "What screen readers hear after a change. Return null for nothing." },
  { name: "controller", type: "FileInputController", description: "Add/remove files and open the picker from anywhere via createFileInputController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every change with its reason in development." },
]

export const triggerNegentropyRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"solid"', description: "Visual style." },
  { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', description: "Height and padding. icon is square for a single icon." },
  { name: "controller", type: "FileInputController", description: "Connects a trigger outside the file input to it." },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
]

export const dropzoneRows: PropRow[] = [
  { name: "variant", type: '"inline" | "overlay"', default: '"inline"', description: "Negentropy prop: in the flow, or fixed over the page while dragging." },
  { name: "target", type: '"element" | "document"', default: '"element"', description: "Where it takes drops. 'document' takes files dropped anywhere on the page." },
  { name: "pasteTarget", type: '"document" | string | Element | (() => Element | null)', description: "Somewhere else to take pasted files from, like a message textarea. Text pastes are left alone." },
  { name: "class", type: "string", description: "Extra classes merged onto the zone." },
]

export const listRows: PropRow[] = [
  { name: "aria-label", type: "string", description: "List: the accessible name for the files, e.g. 'Attachments'." },
  { name: "file", type: "File", description: "Item and remove: the file it shows or removes. The list passes it to the items it renders." },
  { name: "children", type: "Snippet<[state]>", description: "Item state has file, index and disabled. Remove is named 'Remove <file name>' unless you name it." },
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
]

export const helperRows: PropRow[] = [
  { name: "formatFileSize(bytes)", type: "(number) => string", description: "A readable size, e.g. '1.2 MB'." },
  { name: "relativePath(file)", type: "(File) => string", description: "The path inside a picked or dropped folder." },
  { name: "getValue() / setValue(files)", type: "() => readonly File[] / (files) => boolean", description: "Read the files, or replace them without checking." },
  { name: "addFiles(files) / removeFile(file) / clear()", type: "(files) => boolean", description: "Run files through the checks and add them, remove one, or remove all." },
  { name: "open() / focus() / isDragging()", type: "() => boolean / () => void", description: "Open the picker (during a user action), focus the trigger, or read the drag state." },
]

export const rejectionRows: PropRow[] = [
  { name: "file-type", type: "string", description: "It matches nothing in accept." },
  { name: "file-too-large", type: "string", description: "It's bigger than maxSize." },
  { name: "file-too-small", type: "string", description: "It's smaller than minSize." },
  { name: "too-many-files", type: "string", description: "More files came than maxFiles allows, or more than one without multiple." },
  { name: "your own", type: "string", description: "Whatever validate returned, e.g. 'duplicate'." },
]
