import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const modeRows: PropRow[] = [
  { name: "box", type: "default", description: "The whole image shows; a selection moves and resizes over it. Handles resize it." },
  { name: "frame", type: "string", description: "The selection stays still and as large as it fits; a drag pans the image and the wheel zooms it. Handles don't show." },
]

export const shapeRows: PropRow[] = [
  { name: "rectangle", type: "default", description: "A square-cornered selection." },
  { name: "circle", type: "string", description: "A round selection. The crop is still its box, so pass shape: \"circle\" to cropImage too." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-mode", type: '"box" | "frame"', description: "How the crop changes." },
  { name: "data-shape", type: '"rectangle" | "circle"', description: "The selection's shape." },
  { name: "data-loading", type: "attribute", description: "Until the image loads, while nothing can change." },
  { name: "data-error", type: "attribute", description: "The image failed to load." },
  { name: "data-dragging", type: "attribute", description: "A pointer drags the selection, the image or a handle. The grid shows with it." },
  { name: "data-disabled", type: "attribute", description: "The cropper is disabled." },
  { name: "data-position", type: "n | e | s | w | ne | nw | se | sw", description: "On a handle: the edge or corner it resizes." },
]

export const rootRows: PropRow[] = [
  { name: "src", type: "string", description: "The image's URL, like an object URL for a picked file or a data URI." },
  { name: "crop", type: "ImageCrop", description: "The crop in the image's own pixels. Bind with bind:crop to control." },
  { name: "defaultCrop", type: "ImageCrop", description: "The crop at first, when uncontrolled. Otherwise four fifths of the largest at aspectRatio in a box, the largest in a frame." },
  { name: "mode", type: '"box" | "frame"', default: '"box"', description: "Whether the selection moves over the image, or the image pans under a still selection." },
  { name: "aspectRatio", type: "number", description: "Keeps the crop's width over its height, like 1 or 16 / 9. Changing it fits the crop to the new ratio." },
  { name: "shape", type: '"rectangle" | "circle"', default: '"rectangle"', description: "The selection's shape, as data-shape." },
  { name: "minWidth", type: "number", description: "The narrowest the crop gets, in image pixels." },
  { name: "minHeight", type: "number", description: "The shortest the crop gets, in image pixels." },
  { name: "maxZoom", type: "number", description: "How far the crop magnifies the image, where 1 is the largest crop." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops every change: no focus on the selection, and the buttons and zoom are disabled." },
  { name: "onCropChange", type: "(crop, details) => void", description: "Runs on every step of a drag, key or wheel, and once the image loads. details.cancel() keeps the crop." },
  { name: "onCropCommit", type: "(crop, details) => void", description: "Runs once an interaction ends. For saving." },
  { name: "controller", type: "ImageCropperController", description: "getCrop, setCrop, rotate, flip, getZoom, setZoom and focus from anywhere." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every crop change with its reason in development." },
]

export const cropRows: PropRow[] = [
  { name: "x", type: "number", description: "Pixels from the left edge of the turned image." },
  { name: "y", type: "number", description: "Pixels from the top edge of the turned image." },
  { name: "width", type: "number", description: "The region's width, in the image's own pixels." },
  { name: "height", type: "number", description: "The region's height, in the image's own pixels." },
  { name: "rotation", type: "0 | 90 | 180 | 270", default: "0", description: "Turns the image clockwise before the region is taken." },
  { name: "flipX", type: "boolean", default: "false", description: "Mirrors the turned image left to right." },
  { name: "flipY", type: "boolean", default: "false", description: "Mirrors the turned image top to bottom." },
]

export const partRows: PropRow[] = [
  { name: "alt", type: "string", description: "Image only: the image's text alternative. Required for a meaningful photo." },
  { name: "class", type: "string", description: "Extra classes. The viewport fits the image with aspect-ratio: var(--image-cropper-aspect-ratio); the selection dims everything outside it." },
  { name: "children", type: "Snippet<[state]>", description: "Receives crop, zoom, loading, error, dragging, mode, shape and disabled." },
  { name: "render", type: "Snippet", description: "Renders your own element with the part's props and state." },
]

export const handleRows: PropRow[] = [
  { name: "position", type: '"n" | "e" | "s" | "w" | "ne" | "nw" | "se" | "sw"', description: "Required: the edge or corner it resizes, like \"se\" for the bottom right." },
]

export const controlRows: PropRow[] = [
  { name: "direction", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Flip only: which way it mirrors the image." },
  { name: "aria-label", type: "string", description: "The zoom is a native range input from 1 to maxZoom, named in English by default." },
  { name: "children", type: "Snippet", description: "The rotate and flip buttons' content, like an icon and a label." },
]

export const reExportRows: PropRow[] = [
  { name: "createImageCropperController", type: "() => ImageCropperController", description: "Each write method takes { reason, event } and returns false when nothing changed or the change was canceled." },
  { name: "cropImage", type: "(src, crop, options?) => Promise<File>", description: "Cuts the crop out of the image. options takes width, height and shape, so a circle stays round." },
  { name: "ImageCropperCropChangeReason", type: "type", description: "image-load, drag, pinch, wheel, step-key, zoom-key, zoom-input, rotate-key, rotate-press, flip-press, aspect-ratio-change, imperative." },
]
