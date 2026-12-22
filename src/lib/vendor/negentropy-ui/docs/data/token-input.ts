import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const tokenDeletionRows: PropRow[] = [
  { name: "whole", type: "default", description: "Backspace removes the token in one press." },
  { name: "select", type: "string", description: "The first press selects the token, the second removes it." },
  { name: "revert", type: "string", description: "Turns the token back into editable text, so a trigger menu opens on it again." },
]

export const submitShortcutRows: PropRow[] = [
  { name: "enter", type: "default", description: "Enter submits; Shift+Enter starts a new line." },
  { name: "mod+enter", type: "string", description: "Command or Control+Enter submits; Enter starts a new line." },
]

export const copyRows: PropRow[] = [
  { name: "codec", type: "default", description: "Copying writes [@label](type:value), so pasting into another app and back restores the tokens." },
  { name: "label", type: "string", description: "Copying writes what people read; pasting back into a token input still restores the tokens." },
]

export const stateAttributeRows: PropRow[] = [
  { name: "data-empty", type: "editor", description: "The input holds nothing. The wrapper shows its hint text through this attribute." },
  { name: "data-disabled", type: "editor, token, remove", description: "Disabled by its own prop, a field or a fieldset." },
  { name: "data-readonly", type: "editor, token, remove", description: "Read-only. The remove button hides." },
  { name: "data-token-type", type: "token", description: "The token's type, like file or mention. Also on its host." },
  { name: "data-selected", type: "token", description: "In the selection, or selected for removal." },
  { name: "data-pending", type: "token", description: "The token is loading." },
  { name: "data-unresolved", type: "token", description: "The token needs the user, like an ambiguous mention." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "TokenInputValue", description: "The value: text and tokens. Bind with bind:value to control." },
  { name: "defaultValue", type: "TokenInputValue", description: "The value at first, when uncontrolled. A form reset returns to it." },
  { name: "token", type: "Snippet<[Token]>", description: "Renders each token's content, usually a TokenInputToken. Without it, tokens show their label." },
  { name: "onValueChange", type: "(value, details) => void", description: "details.reason says why, details.inputType is the browser's input type, details.removed lists removed tokens, and details.cancel() stops the change." },
  { name: "onSubmit", type: "(value, details) => void", description: "Runs on the submit shortcut. Without it, the shortcut submits the form the input is in." },
  { name: "submitShortcut", type: '"enter" | "mod+enter"', default: '"enter"', description: "Which keys submit." },
  { name: "tokenDeletion", type: "TokenDeletion", default: '"whole"', description: "How Backspace and Delete treat a token next to the caret." },
  { name: "copy", type: '"codec" | "label"', default: '"codec"', description: "What copying writes as plain text." },
  { name: "codec", type: "TokenCodec", default: "[@label](type:value)", description: "How tokens become text and back, for the clipboard and forms." },
  { name: "getTokenDescription", type: "(token: Token) => string", description: "What a token says to screen readers besides its label. Defaults to the type, and loading while pending." },
  { name: "history", type: "UndoStackOptions", description: "How many undo steps it keeps, and how long a typing pause starts a new step." },
  { name: "disabled", type: "boolean", default: "false", description: "Can't be focused or changed, and isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Focusable and submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission while the input is empty." },
  { name: "name", type: "string", description: "The name the codec text submits under. Without one, the input submits nothing. Falls back to the field's name." },
  { name: "form", type: "string", description: "The id of a form to belong to, when the input isn't inside it." },
  { name: "controller", type: "TokenInputController", description: "Read, edit and focus from anywhere via createTokenInputController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const editorRows: PropRow[] = [
  { name: "aria-label", type: "string", description: "Names the editor when it isn't inside a Field with a FieldLabel." },
  { name: "class", type: "string", description: "Extra classes merged onto the editor (user wins)." },
  { name: "render", type: "Snippet", description: "Render your own element and spread props onto it." },
  { name: "children", type: "ignored", description: "The core owns the editor's content, so it takes no children." },
]

export const tokenChipRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the chip." },
  { name: "children", type: "Snippet<[TokenInputTokenState]>", description: "The chip's content: an icon, the label and a remove part." },
  { name: "render", type: "Snippet", description: "Render your own element. Must stay inside the token snippet." },
]

export const tokenRemoveRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the remove part." },
  { name: "children", type: "Snippet", description: "Usually an X icon. Renders a span, hidden from assistive technology, since keyboard users remove tokens with Backspace." },
]

export const tokenRows: PropRow[] = [
  { name: "type", type: "string", description: "Kind, like mention, file or skill." },
  { name: "value", type: "string", description: "The id it stands for." },
  { name: "label", type: "string", description: "The text it shows, reads as and falls back to." },
  { name: "id", type: "string", description: "Stable identity, generated when missing." },
  { name: "status", type: '"pending" | "unresolved"', description: "pending while it loads, unresolved when it needs the user." },
  { name: "data", type: "Record<string, unknown>", description: "What the chip renders from, like an icon or a run state. Never serialized." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => TokenInputValue", description: "The value: text and tokens." },
  { name: "setValue(value, options?)", type: "=> boolean", description: "Replaces the value as one undoable step." },
  { name: "getText(codec?)", type: "(TokenCodec?) => string", description: "The value as codec text." },
  { name: "getLabel()", type: "() => string", description: "The value as people read it." },
  { name: "insert(content, options?)", type: "=> boolean", description: "Inserts text, a token or a value at the caret, the end or a range. With resolve, a token stays pending until it settles and is removed if it rejects." },
  { name: "updateToken(id, patch)", type: "=> boolean", description: "Changes a token's status, data or label without an undo step or a caret move." },
  { name: "removeToken(id, options?)", type: "=> boolean", description: "Removes a token as one undoable step." },
  { name: "undo() / redo()", type: "() => boolean", description: "Steps through the editing history." },
  { name: "canUndo() / canRedo()", type: "() => boolean", description: "Whether there is a step to take." },
  { name: "clear(options?)", type: "=> boolean", description: "Empties the input as one undoable step." },
  { name: "focus(options?)", type: '({ at?: "start" | "end" }) => void', description: "Focuses the editor with the caret at its start or end." },
  { name: "editor", type: "TextEditorAdapter", description: "The editor a Trigger Menu outside the token input reads and writes." },
]

export const codecRows: PropRow[] = [
  { name: "format", type: "(token: Token) => string", description: "The text a token is written as." },
  { name: "parse", type: "(text: string) => TokenInputValue", description: "Text back into a value, with tokens wherever their text appears." },
  { name: "escape", type: "(text, next) => string", description: "How plain text is written so parse reads it back as text. Defaults to the text as is." },
]
