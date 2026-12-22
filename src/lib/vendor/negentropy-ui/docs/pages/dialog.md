<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import DialogBasic from "../../demos/dialog/basic.svelte"
  import dialogBasicRaw from "../../demos/dialog/basic.svelte?raw"
  import DialogControlled from "../../demos/dialog/controlled.svelte"
  import dialogControlledRaw from "../../demos/dialog/controlled.svelte?raw"
  import DialogSheet from "../../demos/dialog/sheet.svelte"
  import dialogSheetRaw from "../../demos/dialog/sheet.svelte?raw"
  import { closeToneRows, presentationRows, rootRows, contentRows, closeRows } from "../data/dialog"

  const installCode = `import {
  Dialog, DialogTrigger, DialogBackdrop, DialogContent,
  DialogTitle, DialogDescription, DialogClose,
} from "@fractaldesign/negentropy-ui/dialog"`

  const usageCode = `<script lang="ts">
  import {
    Dialog, DialogTrigger, DialogBackdrop, DialogContent,
    DialogTitle, DialogDescription, DialogClose,
  } from "@fractaldesign/negentropy-ui/dialog"
<\/script>

<Dialog>
  <DialogTrigger>Share</DialogTrigger>
  <DialogBackdrop />
  <DialogContent>
    <DialogTitle>Share link</DialogTitle>
    <DialogDescription>Anyone with this link can view this.</DialogDescription>
    <div class="flex justify-end">
      <DialogClose>Done</DialogClose>
    </div>
    <DialogClose tone="ghost" aria-label="Close" class="absolute right-3 top-3 h-7 w-7 p-0">
      <X aria-hidden="true" />
    </DialogClose>
  </DialogContent>
</Dialog>`
</script>

<DemoShow
  title="Basic"
  description="Open it, then close with Done, the X, Escape, or a press outside. Focus returns to the trigger."
  source={dialogBasicRaw}
  component={DialogBasic}
/>

<Section id="installation" title="Installation">

Dialog is part of Negentropy UI and wraps `@ui-sdk/svelte/dialog`. Import the
parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior — focus trapping, Escape, outside presses, scroll
locking and focus return — comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Put the trigger, backdrop and content inside the root. The title names the
dialog; the description gives it context. A dialog can have several Close parts.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:open lets a parent open and close the dialog."
  source={dialogControlledRaw}
  component={DialogControlled}
/>

<DemoShow
  title="Sheet presentation"
  description="presentation='sheet' slides up from the bottom on small touch screens."
  source={dialogSheetRaw}
  component={DialogSheet}
/>

</Section>

<Section id="variants" title="Variants">

`DialogClose` takes a tone, and the root picks how the dialog presents.

<PropsTable caption="DialogClose tone" rows={closeToneRows} />

<PropsTable caption="Dialog presentation" rows={presentationRows} />

State attributes: `data-open`, `data-closed`, `data-presentation`,
`data-nested-open`.

</Section>

<Section id="api" title="API reference">

The root holds the open state and the parts forward everything else to the
ui-sdk Dialog.

<PropsTable caption="Dialog (root)" rows={rootRows} />

<PropsTable caption="DialogContent / DialogTitle / DialogDescription" rows={contentRows} />

<PropsTable caption="DialogClose" rows={closeRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Uses `role="dialog"` with `aria-modal`, named by `DialogTitle` and described by `DialogDescription` via `aria-labelledby`/`aria-describedby`.
- Focus moves into the dialog on open and is trapped while modal; **Tab** cycles within it.
- **Escape** closes it (when dismissible) and focus returns to the trigger.
- A modal dialog makes the rest of the page inert and locks scroll; live regions stay live.
- Give an icon-only Close button an `aria-label`.

</Section>
