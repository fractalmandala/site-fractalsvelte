---
title: "Input OTP"
description: "Accessible one-time password component with copy-paste functionality."
source: "packages/fractalsvelte-shadcn/docs/content/components/input-otp.md"
---
## About

Input OTP is built on top of Bits UI's [PinInput](https://bits-ui.com/docs/components/pin-input) which is inspired by [@guilherme_rodz](https://twitter.com/guilherme_rodz)'s Input OTP component.

## Installation

Install `bits-ui`:

```sh
pnpm add bits-ui -D
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as InputOTP from "@fractaldesign/fractalsvelte-shadcn/input-otp";
</script>
```

```svelte showLineNumbers
<InputOTP.Root maxlength={6}>
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 3) as cell}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(3, 6) as cell}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Pattern

Use the `pattern` prop to define a custom pattern for the OTP input.

```svelte showLineNumbers {3,6}
<script lang="ts">
  import * as InputOTP from "@fractaldesign/fractalsvelte-shadcn/input-otp";
  import { REGEXP_ONLY_DIGITS_AND_CHARS } from "bits-ui";
</script>

<InputOTP.Root maxlength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
  <!-- ... -->
</InputOTP.Root>
```


## Separator

Use the `<InputOTP.Separator />` component to add a separator between input groups.

## Disabled

Use the `disabled` prop to disable the input.

## Controlled

Use `bind:value` to control the input value.

## Invalid

Use `aria-invalid` on the slots to show an error state.

## Four Digits

A common pattern for PIN codes. This uses the `pattern={REGEXP_ONLY_DIGITS}` prop.

## Alphanumeric

Use `REGEXP_ONLY_DIGITS_AND_CHARS` to accept both letters and numbers.

## Form
