<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import FileInputDropzoneDemo from "../../demos/file-input/dropzone.svelte"
  import fileInputDropzoneRaw from "../../demos/file-input/dropzone.svelte?raw"
  import FileInputButton from "../../demos/file-input/button.svelte"
  import fileInputButtonRaw from "../../demos/file-input/button.svelte?raw"
  import FileInputValidation from "../../demos/file-input/validation.svelte"
  import fileInputValidationRaw from "../../demos/file-input/validation.svelte?raw"
  import FileInputPreviews from "../../demos/file-input/previews.svelte"
  import fileInputPreviewsRaw from "../../demos/file-input/previews.svelte?raw"
  import FileInputControlled from "../../demos/file-input/controlled.svelte"
  import fileInputControlledRaw from "../../demos/file-input/controlled.svelte?raw"
  import FileInputPage from "../../demos/file-input/page.svelte"
  import fileInputPageRaw from "../../demos/file-input/page.svelte?raw"
  import FileInputFolder from "../../demos/file-input/folder.svelte"
  import fileInputFolderRaw from "../../demos/file-input/folder.svelte?raw"
  import FileInputDisabled from "../../demos/file-input/disabled.svelte"
  import fileInputDisabledRaw from "../../demos/file-input/disabled.svelte?raw"
  import { triggerToneRows, triggerSizeRows, dropzoneVariantRows, stateAttrRows, rootRows, triggerNegentropyRows, dropzoneRows, listRows, helperRows, rejectionRows } from "../data/file-input"

  const installCode = `import {
  FileInput, FileInputTrigger, FileInputDropzone,
  FileInputList, FileInputItem, FileInputItemRemove,
  formatFileSize,
} from "@fractaldesign/negentropy-ui/file-input"`

  const usageCode = `<script lang="ts">
  import { File as FileIcon, Upload, X } from "@lucide/svelte"
  import {
    FileInput, FileInputTrigger, FileInputDropzone,
    FileInputList, FileInputItem, FileInputItemRemove, formatFileSize,
  } from "@fractaldesign/negentropy-ui/file-input"
<\/script>

<FileInput name="attachments" multiple>
  <FileInputDropzone>
    <Upload aria-hidden="true" />
    <p>Drag and drop files here</p>
    <FileInputTrigger>Browse files</FileInputTrigger>
  </FileInputDropzone>
  <FileInputList aria-label="Files">
    <FileInputItem>
      {#snippet children({ file })}
        <FileIcon aria-hidden="true" />
        <span>{file.name}</span>
        <span data-slot="hint">{formatFileSize(file.size)}</span>
        <FileInputItemRemove><X aria-hidden="true" /></FileInputItemRemove>
      {/snippet}
    </FileInputItem>
  </FileInputList>
</FileInput>`
</script>

<DemoShow
  title="Dropzone and list"
  description="Browse or drop a few files, then remove one. Tab to the list to move between files with the arrow keys; Delete or Backspace removes the focused one."
  source={fileInputDropzoneRaw}
  component={FileInputDropzoneDemo}
/>

<Section id="installation" title="Installation">

File Input is part of Negentropy UI and wraps `@ui-sdk/svelte/file-input`. Install and
import the parts from the npm package. The package also ships `formatFileSize`,
`relativePath` and `createFileInputController`:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside `@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

The trigger opens the system file picker. The drop zone takes files dropped on it or
pasted while focus is inside it — keep a trigger beside it for people using a
keyboard. The list renders its item once per file, and an item's state has its `file`
and `index`. With `name`, the files submit through a native file input, even before
hydration.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Upload button"
  description="A trigger alone is enough when you only need the picker. The root's children snippet receives its state, so you can show the chosen file's name."
  source={fileInputButtonRaw}
  component={FileInputButton}
/>

<DemoShow
  title="Accepted types and limits"
  description="accept checks the picker, drops and pastes. maxFiles and maxSize reject the rest with a reason. A rejected file never joins the value, and onReject reports every reason."
  source={fileInputValidationRaw}
  component={FileInputValidation}
/>

<DemoShow
  title="Image previews"
  description="Create an object URL for the file and revoke it when the item goes away, using a Svelte attachment. The seeded preview is a local SVG file, so nothing is fetched."
  source={fileInputPreviewsRaw}
  component={FileInputPreviews}
/>

<DemoShow
  title="Controlled, with a controller"
  description="bind:value holds the files in the parent. A controller opens the picker from a button outside the file input, and clears the value. Open it from a user action so the browser allows it."
  source={fileInputControlledRaw}
  component={FileInputControlled}
/>

<DemoShow
  title="Page-wide drop"
  description="target='document' takes files dropped anywhere on the page. variant='overlay' shows the zone only while files are over the window. Drag a file over this page to see it."
  source={fileInputPageRaw}
  component={FileInputPage}
/>

<DemoShow
  title="Pick a folder"
  description="directory turns on multiple and reads the folder recursively, up to 1,000 files, skipping system files such as .DS_Store. relativePath shows where each file sat inside the folder."
  source={fileInputFolderRaw}
  component={FileInputFolder}
/>

</Section>

<Section id="variants" title="Variants">

The trigger takes `tone` and `size`; the drop zone takes `variant`. Everything else is
state, exposed as data attributes.

<PropsTable caption="FileInputTrigger tone" rows={triggerToneRows} />

<PropsTable caption="FileInputTrigger size" rows={triggerSizeRows} />

<PropsTable caption="FileInputDropzone variant" rows={dropzoneVariantRows} />

<PropsTable caption="State attributes" rows={stateAttrRows} />

<DemoShow
  title="Disabled and required"
  description="disabled stops picks, drops and pastes and leaves the value out of the submission. required blocks submission until it holds a file."
  source={fileInputDisabledRaw}
  component={FileInputDisabled}
/>

</Section>

<Section id="api" title="API reference">

Every part forwards all HTML attributes plus the ui-sdk `render` and `children`
snippets. The root's, the drop zone's and an item's `children` receive that part's
state.

<PropsTable caption="FileInput (root)" rows={rootRows} />

<PropsTable caption="FileInputTrigger — Negentropy props" rows={triggerNegentropyRows} />

<PropsTable caption="FileInputDropzone" rows={dropzoneRows} />

<PropsTable caption="FileInputList / FileInputItem / FileInputItemRemove" rows={listRows} />

<PropsTable caption="Helpers and controller" rows={helperRows} />

<PropsTable caption="Rejection reasons" rows={rejectionRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Keep a trigger available alongside a drop zone: the zone isn't a control, so the trigger inside it is the one tab stop. The hidden native input stays out of the tab order and the accessibility tree.
- Accepted, removed and rejected files are announced through a polite live region. Change the message with `announcement`, or return `null` to skip it.
- The file list is one tab stop. **Arrow keys**, **Home** and **End** move between files; **Delete** or **Backspace** removes the focused one and focuses the next.
- Remove buttons are named `Remove <file name>` and stay out of the tab order, so the list's arrow keys reach every file.
- While files are over a zone it sets `data-dragging` and `data-drag-accept`, or `data-drag-reject` when their types or count won't be accepted. Text drags and drags that started in the page are ignored.
- Pasting files while focus is inside the zone adds them; pasting text keeps its normal behavior. `pasteTarget` extends this to a textarea.
- With `name` the files submit with the form, and a form reset returns to `defaultValue`. Rejected files never submit; `required` blocks submission with no file.
- Inside a Field, the field's label names the trigger and pressing the label opens the picker. A disabled file input disables its trigger, and a disabled `<fieldset>` disables it too.
- Give an icon-only trigger an `aria-label`, and give the list an `aria-label`. Validate uploads on your server as well.

</Section>
