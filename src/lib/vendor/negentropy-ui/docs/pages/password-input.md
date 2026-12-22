<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import PasswordInputBasic from "../../demos/password-input/basic.svelte"
  import passwordInputBasicRaw from "../../demos/password-input/basic.svelte?raw"
  import PasswordInputControlled from "../../demos/password-input/controlled.svelte"
  import passwordInputControlledRaw from "../../demos/password-input/controlled.svelte?raw"
  import PasswordInputRules from "../../demos/password-input/rules.svelte"
  import passwordInputRulesRaw from "../../demos/password-input/rules.svelte?raw"
  import PasswordInputVisible from "../../demos/password-input/visible.svelte"
  import passwordInputVisibleRaw from "../../demos/password-input/visible.svelte?raw"
  import PasswordInputCapsLock from "../../demos/password-input/caps-lock.svelte"
  import passwordInputCapsLockRaw from "../../demos/password-input/caps-lock.svelte?raw"
  import PasswordInputStates from "../../demos/password-input/states.svelte"
  import passwordInputStatesRaw from "../../demos/password-input/states.svelte?raw"
  import PasswordInputControllerDemo from "../../demos/password-input/controller.svelte"
  import passwordInputControllerRaw from "../../demos/password-input/controller.svelte?raw"
  import {
    sizeRows,
    stateAttributeRows,
    autoCompleteRows,
    rootNegentropyRows,
    rootSdkRows,
    controlRows,
    toggleRows,
    stateRows,
    valueChangeReasonRows,
    visibilityChangeReasonRows,
    keyboardRows,
    controllerRows,
  } from "../data/password-input"

  const installCode = `import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@fractaldesign/negentropy-ui/password-input"`

  const usageCode = `<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Eye, EyeOff } from "@lucide/svelte"
<\/script>

<div class="flex w-72 flex-col gap-1.5">
  <label for="basic-password" class="text-sm font-medium text-fg">Password</label>
  <PasswordInput name="password">
    <PasswordInputControl id="basic-password" />
    <PasswordInputToggle aria-label="Show password">
      {#snippet children(state)}
        {#if state.visible}
          <EyeOff aria-hidden="true" />
        {:else}
          <Eye aria-hidden="true" />
        {/if}
      {/snippet}
    </PasswordInputToggle>
  </PasswordInput>
  <p class="text-sm text-muted">Use at least 8 characters.</p>
</div>`
</script>

<DemoShow
  title="Basic"
  description="Type a password, then press the toggle to reveal or hide it. A pointer press keeps the caret in the field; Tab to the toggle and press Space or Enter to use it from the keyboard."
  source={passwordInputBasicRaw}
  component={PasswordInputBasic}
/>

<Section id="installation" title="Installation">

Password Input is part of Negentropy UI and wraps
`@ui-sdk/svelte/password-input`. Import the three parts:

<CodeBlock code={installCode} lang="ts" />

Put form options such as `name`, `form`, `required`, `disabled` and `readOnly`
on the root. Put other native input attributes such as `id` on the control.

</Section>

<Section id="usage" title="Usage">

Composition: the root holds the value and visibility, the control renders the
native input, and the toggle shows and hides it.

<CodeBlock code={usageCode} />

The toggle switches the input between `password` and `text`, and is a
`type="button"`, so pressing **Enter** in the input still submits the form.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled value and visibility"
  description="bind:value and bind:visible chain through the wrapper, so a button outside the field can toggle it too."
  source={passwordInputControlledRaw}
  component={PasswordInputControlled}
/>

<DemoShow
  title="New password with a checklist"
  description="autoComplete=new-password tells managers to offer a new one. The checklist is derived from the value — the component imposes no password policy of its own."
  source={passwordInputRulesRaw}
  component={PasswordInputRules}
/>

<DemoShow
  title="Shown at first"
  description="defaultVisible starts with the text shown, useful for a Wi-Fi password someone needs to read or copy."
  source={passwordInputVisibleRaw}
  component={PasswordInputVisible}
/>

<DemoShow
  title="Caps Lock warning"
  description="The root's children snippet receives capsLock, which updates from key events while the field has focus. Reserve space for the icon so the layout doesn't shift."
  source={passwordInputCapsLockRaw}
  component={PasswordInputCapsLock}
/>

<DemoShow
  title="Disabled and read-only"
  description="Disabled turns off both the field and the toggle and skips them in the tab order. Read-only keeps the field focusable and submitted, and the toggle still works."
  source={passwordInputStatesRaw}
  component={PasswordInputStates}
/>

<DemoShow
  title="Controller"
  description="createPasswordInputController() reads, writes, shows and hides the field from anywhere. Writes report the imperative reason."
  source={passwordInputControllerRaw}
  component={PasswordInputControllerDemo}
/>

</Section>

<Section id="variants" title="Variants">

`size` on the root sets the box height; the control and toggle fill it. Every
part exposes `data-visible`, `data-filled`, `data-disabled`, `data-readonly`,
`data-required` and `data-capslock`.

<PropsTable caption="size" rows={sizeRows} />

<PropsTable caption="State attributes" rows={stateAttributeRows} />

<PropsTable caption="autoComplete" rows={autoCompleteRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards its attributes plus `render` and `children` snippets, which
receive the same state.

<PropsTable caption="PasswordInput (root) — Negentropy props" rows={rootNegentropyRows} />

<PropsTable caption="PasswordInput (root) — ui-sdk options" rows={rootSdkRows} />

<PropsTable caption="PasswordInputControl" rows={controlRows} />

<PropsTable caption="PasswordInputToggle" rows={toggleRows} />

<PropsTable caption="PasswordInputState (every part)" rows={stateRows} />

<PropsTable caption="Value change reasons" rows={valueChangeReasonRows} />

<PropsTable caption="Visibility change reasons" rows={visibilityChangeReasonRows} />

<PropsTable caption="createPasswordInputController()" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

There is no WAI-ARIA pattern for a password field. The input stays a native
password field named by its label or an `aria-label`, and the toggle follows
the WAI-ARIA button pattern as a toggle button.

<PropsTable caption="Keyboard" rows={keyboardRows} />

- Name the toggle by what it does, such as **Show password**, and keep that name the same when the password shows. Its `aria-pressed` state tells screen readers whether the password is shown, and `aria-controls` points to the input.
- A pointer press on the toggle keeps focus in the input, with the caret and selection where they were. A press from elsewhere brings focus back to the input. A keyboard press keeps focus on the toggle.
- Submitting hides a shown password before the page's own submit handler runs, so the browser offers to save it. It hides even when the change callback cancels, while the browser reads the form.
- Resetting the form hides the password and restores its default value. Hiding the page also hides it, so the browser never keeps it as text.
- A shown password is never spellchecked, autocorrected or capitalized. The wrapper renders it with slashed zeros so `0` and `O` stay distinguishable.
- Use `autoComplete="new-password"` when creating or changing a password, and `current-password` for signing in, so managers offer the right one.
- Caps Lock marks the input while the field has focus, including on a click into the field before any key is pressed. Reserve space for the warning so the layout doesn't shift.
- A disabled fieldset disables the toggle too. A click with no pointer behind it, like a screen reader's, still shows the password.

</Section>
