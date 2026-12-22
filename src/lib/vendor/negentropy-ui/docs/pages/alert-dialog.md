<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import AlertDialogBasic from "../../demos/alert-dialog/basic.svelte"
  import alertDialogBasicRaw from "../../demos/alert-dialog/basic.svelte?raw"
  import AlertDialogControlled from "../../demos/alert-dialog/controlled.svelte"
  import alertDialogControlledRaw from "../../demos/alert-dialog/controlled.svelte?raw"
  import AlertDialogAsyncAction from "../../demos/alert-dialog/async-action.svelte"
  import alertDialogAsyncActionRaw from "../../demos/alert-dialog/async-action.svelte?raw"
  import AlertDialogShortcutDemo from "../../demos/alert-dialog/shortcut.svelte"
  import alertDialogShortcutRaw from "../../demos/alert-dialog/shortcut.svelte?raw"
  import AlertDialogConfirm from "../../demos/alert-dialog/confirm.svelte"
  import alertDialogConfirmRaw from "../../demos/alert-dialog/confirm.svelte?raw"
  import {
    triggerToneRows,
    cancelToneRows,
    actionToneRows,
    closeToneRows,
    rootRows,
    triggerRows,
    backdropRows,
    contentRows,
    titleDescriptionRows,
    answerRows,
    shortcutRows,
    confirmOptionsRows,
  } from "../data/alert-dialog"

  const installCode = `import {
  AlertDialog, AlertDialogTrigger, AlertDialogBackdrop, AlertDialogContent,
  AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction,
  AlertDialogClose, AlertDialogShortcut,
} from "@fractaldesign/negentropy-ui/alert-dialog"`

  const usageCode = `<script lang="ts">
  import {
    AlertDialog, AlertDialogTrigger, AlertDialogBackdrop, AlertDialogContent,
    AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction,
  } from "@fractaldesign/negentropy-ui/alert-dialog"
<\/script>

<AlertDialog>
  <AlertDialogTrigger tone="danger">Delete project</AlertDialogTrigger>
  <AlertDialogBackdrop />
  <AlertDialogContent>
    <div class="flex flex-col gap-1.5">
      <AlertDialogTitle>Delete this project?</AlertDialogTitle>
      <AlertDialogDescription>
        This permanently deletes the project, its files and its deployment history
        for everyone on your team.
      </AlertDialogDescription>
    </div>
    <div class="flex justify-end gap-2">
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction tone="danger">Delete</AlertDialogAction>
    </div>
  </AlertDialogContent>
</AlertDialog>`
</script>

<DemoShow
  title="Basic"
  description="Enter opens it with focus on Cancel. Tab stays inside, a press outside leaves it open, and Escape closes it and returns focus to the trigger."
  source={alertDialogBasicRaw}
  component={AlertDialogBasic}
/>

<Section id="installation" title="Installation">

AlertDialog is part of Negentropy UI and wraps `@ui-sdk/svelte/alert-dialog`.
Import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Put the question in `AlertDialogTitle`, explain what happens in
`AlertDialogDescription`, and give one Close part per answer.
`AlertDialogCancel` and `AlertDialogAction` are presets over the same Close
primitive: Cancel is outlined and comes first, Action is filled and reports
`value="confirm"`.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:open keeps the state in the parent. onOpenChange reports details.returnValue — the value of the Close part that answered — or the reason when Escape closed it."
  source={alertDialogControlledRaw}
  component={AlertDialogControlled}
/>

<DemoShow
  title="Async action"
  description="An action that returns a Promise keeps the dialog open until it settles. The first attempt rejects, so the error shows and the button offers a retry. While pending, Cancel and Escape cannot close it."
  source={alertDialogAsyncActionRaw}
  component={AlertDialogAsyncAction}
/>

<DemoShow
  title="Keyboard shortcut"
  description="shortcut presses the trigger from anywhere on the page, and AlertDialogShortcut renders the keys for this platform. Cancel and Action are presets of AlertDialogClose, which is used here directly. Press Cmd+Shift+H (Ctrl+Shift+H elsewhere)."
  source={alertDialogShortcutRaw}
  component={AlertDialogShortcutDemo}
/>

<DemoShow
  title="One dialog, many rows"
  description="createConfirm asks from an event handler and resolves true only for value='confirm'. The content reads the row from state.payload. Calls queue, so two questions never overlap."
  source={alertDialogConfirmRaw}
  component={AlertDialogConfirm}
/>

</Section>

<Section id="variants" title="Variants">

Each answer part takes a tone; Trigger, Cancel, Action and Close have their own
defaults.

<PropsTable caption="AlertDialogTrigger tone" rows={triggerToneRows} />

<PropsTable caption="AlertDialogCancel tone" rows={cancelToneRows} />

<PropsTable caption="AlertDialogAction tone" rows={actionToneRows} />

<PropsTable caption="AlertDialogClose tone" rows={closeToneRows} />

State attributes: `data-open`, `data-closed`, `data-starting-style`,
`data-ending-style`, `data-nested-open`, `data-pending`, `data-disabled`,
`data-keyboard`. The content already animates from `data-starting-style` and
`data-ending-style`, and steps back when a nested dialog opens over it.

</Section>

<Section id="api" title="API reference">

The root is always modal and never dismissed by an outside press. The parts
forward everything to the ui-sdk AlertDialog.

<PropsTable caption="AlertDialog (root)" rows={rootRows} />

<PropsTable caption="AlertDialogTrigger" rows={triggerRows} />

<PropsTable caption="AlertDialogBackdrop" rows={backdropRows} />

<PropsTable caption="AlertDialogContent" rows={contentRows} />

<PropsTable caption="AlertDialogTitle / AlertDialogDescription" rows={titleDescriptionRows} />

<PropsTable caption="AlertDialogCancel / AlertDialogAction / AlertDialogClose" rows={answerRows} />

<PropsTable caption="AlertDialogShortcut" rows={shortcutRows} />

<PropsTable caption="ConfirmOptions (the shared confirm())" rows={confirmOptionsRows} />

The shared `confirm()` needs an `OverlayHost` from `@ui-sdk/svelte/overlays`
rendered once near the app root. `createConfirm<Payload>()` instead drives your
own markup, as in the last demo.

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA alert dialog pattern: `role="alertdialog"` with `aria-modal`, named by `AlertDialogTitle` and described by `AlertDialogDescription`.
- The rest of the page is inert while it's open, and focus is trapped inside. **Tab** cycles between the answers.
- Opening with the keyboard focuses the first Close part, so put the least destructive answer first — that is `AlertDialogCancel`. A touch open focuses the content instead, so no on-screen keyboard appears.
- **Escape** closes it and returns focus to the trigger. A press outside never closes an alert dialog.
- While an action runs the button stays focusable with `aria-busy` and `aria-disabled`, and `pendingAnnouncement` is announced after a second so a slow action doesn't pass in silence.
- Render an action's error with `role="alert"` so it's heard as soon as it appears.
- A trigger's `shortcut` sets `aria-keyshortcuts`; a modal dialog pauses the page's other shortcuts while it's open.
- When the action removes the button that opened the dialog, move focus somewhere useful with `finalFocus` or by focusing a neighbor after the await.

</Section>
