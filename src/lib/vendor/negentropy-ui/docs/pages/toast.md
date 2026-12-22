<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ToastBasic from "../../demos/toast/basic.svelte"
  import toastBasicRaw from "../../demos/toast/basic.svelte?raw"
  import ToastTypes from "../../demos/toast/types.svelte"
  import toastTypesRaw from "../../demos/toast/types.svelte?raw"
  import ToastActionAndCancel from "../../demos/toast/action-and-cancel.svelte"
  import toastActionAndCancelRaw from "../../demos/toast/action-and-cancel.svelte?raw"
  import ToastPromise from "../../demos/toast/promise.svelte"
  import toastPromiseRaw from "../../demos/toast/promise.svelte?raw"
  import ToastStackingAndPosition from "../../demos/toast/stacking-and-position.svelte"
  import toastStackingAndPositionRaw from "../../demos/toast/stacking-and-position.svelte?raw"
  import ToastUpdateAndDismiss from "../../demos/toast/update-and-dismiss.svelte"
  import toastUpdateAndDismissRaw from "../../demos/toast/update-and-dismiss.svelte?raw"
  import {
    sideRows,
    alignRows,
    typeRows,
    toasterRows,
    optionsRows,
    regionRows,
    toastRows,
    textRows,
    actionRows,
    closeRows,
    stateRows,
  } from "../data/toast"

  const installCode = `import {
  ToastRegion,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
  toast,
  createToaster,
} from "@fractaldesign/negentropy-ui/toast"`

  const usageCode = `<script lang="ts">
  import {
    ToastRegion, Toast, ToastTitle, ToastDescription, ToastClose, toast,
  } from "@fractaldesign/negentropy-ui/toast"
  import { X } from "@lucide/svelte"
<\/script>

<ToastRegion aria-label="Notifications">
  {#snippet children(t)}
    <Toast>
      <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        <ToastTitle />
        <ToastDescription />
      </div>
      <ToastClose aria-label="Dismiss notification"><X /></ToastClose>
    </Toast>
  {/snippet}
</ToastRegion>

<button type="button" onclick={() => toast("Saved", { description: "Your changes are live." })}>
  Show toast
</button>`
</script>

<DemoShow
  title="Basic"
  description="A title, a description and a close button. The toast closes after five seconds."
  source={toastBasicRaw}
  component={ToastBasic}
/>

<Section id="installation" title="Installation">

Toast is part of Negentropy UI and wraps `@ui-sdk/svelte/toast`. Install and
import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

There is no `createToastController`: the manager is the shared `toast`
function, and `createToaster()` makes a second queue for a second region.
Both are re-exported from the barrel.

</Section>

<Section id="usage" title="Usage">

Place `ToastRegion` once, near the root of your app. Its `children` snippet
renders each toast, receiving the toast's data and its place in the stack.
Without a snippet, each toast renders its title, description, action and
cancel button for you.

<CodeBlock code={usageCode} />

Call `toast(message, options)` from anywhere — an event handler, a loader, a
store. It returns the toast's id. `ToastTitle` and `ToastDescription` fall
back to the toast's own `title` and `description`, and render nothing when
there is neither.

The region is portalled to the top layer and positioned by the ui-sdk, so it
appears at the viewport edge rather than inside the demo frame below. Each
demo on this page owns a separate `createToaster()` queue so they never mix.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Types"
  description="success, error, info, warning and loading set data-type, which the wrapper tints the border with. Errors are announced assertively."
  source={toastTypesRaw}
  component={ToastTypes}
/>

<DemoShow
  title="Action and cancel"
  description="ToastAction renders the toast's action label, or a link when the action has an href. A Promise from its handler keeps the toast open and the button pending."
  source={toastActionAndCancelRaw}
  component={ToastActionAndCancel}
/>

<DemoShow
  title="Promise"
  description="toast.promise shows a loading toast, then turns it into success or error when the Promise settles. A toast dismissed while loading stays closed."
  source={toastPromiseRaw}
  component={ToastPromise}
/>

<DemoShow
  title="Stacking and position"
  description="side and align move the region; maxVisible caps the stack; expanded keeps it open. Hover or focus expands it otherwise."
  source={toastStackingAndPositionRaw}
  component={ToastStackingAndPosition}
/>

<DemoShow
  title="Update and dismiss"
  description="Reusing an id updates the toast in place and restarts its timer. update returns whether it was still there; dismiss closes one or all."
  source={toastUpdateAndDismissRaw}
  component={ToastUpdateAndDismiss}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="ToastRegion side" rows={sideRows} />

<PropsTable caption="ToastRegion align" rows={alignRows} />

<PropsTable caption="toast type" rows={typeRows} />

State attributes for styling: `data-side`, `data-align`, `data-expanded` and
`data-keyboard` on the region; `data-type`, `data-front`, `data-expanded`,
`data-starting-style`, `data-ending-style`, `data-swiping` and
`data-swipe-direction` on each toast; `data-pending` on the action and close
buttons.

The stack geometry comes from CSS variables the ui-sdk measures and writes:
`--toast-front-height`, `--toast-stack-height` and `--toast-count` on the
region, and `--toast-index`, `--toast-offset`, `--toast-height`,
`--toast-swipe-x` and `--toast-swipe-y` on each toast. The wrappers turn those
into the collapsed peek, the expanded fan, the scale falloff and the swipe
translate, so a toast animates correctly whatever height its content
measures.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="toast / createToaster()" rows={toasterRows} />

<PropsTable caption="ToastOptions" rows={optionsRows} />

<PropsTable caption="ToastRegion" rows={regionRows} />

<PropsTable caption="Toast" rows={toastRows} />

<PropsTable caption="ToastTitle and ToastDescription" rows={textRows} />

<PropsTable caption="ToastAction" rows={actionRows} />

<PropsTable caption="ToastClose" rows={closeRows} />

<PropsTable caption="State" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Toasts are announced through shared live regions, once each, without making the visible region live: politely by default and assertively for errors. Nothing is read twice.
- While it has toasts, the region is a landmark named **Notifications**. Set `aria-label` to name it in the page's language. There is no empty landmark.
- **F6**, or the region's `shortcut`, moves focus to the newest toast and pressing it again returns focus to where it came from. It works from a text field and types nothing. With no toasts it does nothing, so the browser keeps the key.
- **Tab** moves through the toasts and their buttons; Tab past the last one goes back too. **Escape** dismisses the focused toast, and focus moves to the next one, or back where it came from after the last.
- The region stays reachable while a modal dialog is open, sits above it, and Escape on a toast closes the toast rather than the dialog beneath.
- Timers pause while the pointer or focus is in the region, while the page is hidden, and while the window loses focus. Pause reasons hold separately, so getting the window back does not resume while focus is still inside.
- Swiping toward the region's side, or toward the edge it is aligned to, dismisses; a short swipe snaps back and swiping away never dismisses. Dragging across a toast's text with a mouse selects it instead.
- A toast with `dismissible: false` ignores Escape, swiping and Close parts. Timers and `dismiss()` still close it.
- Keep messages short. Use `duration: Infinity` for one that has to stay available, and give it an action or a close button so it can be reached and dismissed.
- Name icon-only close buttons with `aria-label`, and mark decorative icons `aria-hidden="true"`. A pending action is announced after a second via `pendingAnnouncement`.
- Under `prefers-reduced-motion` the wrappers transition opacity only, so toasts fade rather than slide and scale.

</Section>
