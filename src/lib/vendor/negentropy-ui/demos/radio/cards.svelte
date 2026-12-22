<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"

  const plans = [
    { value: "hobby", label: "Hobby", description: "Free for personal projects." },
    { value: "pro", label: "Pro", description: "$20 per month for growing teams." },
    { value: "enterprise", label: "Enterprise", description: "Custom pricing and support." },
  ]
</script>

<div class="w-full max-w-md">
  <RadioGroup defaultValue="hobby" aria-label="Plan">
    {#each plans as plan (plan.value)}
      <label class="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-line bg-surface p-4 transition-colors has-[[data-checked]]:border-accent hover:bg-elevated">
        <span class="flex flex-col gap-1">
          <span class="text-sm font-medium text-fg">{plan.label}</span>
          <span class="text-sm text-muted">{plan.description}</span>
        </span>
        <Radio value={plan.value}><RadioIndicator /></Radio>
      </label>
    {/each}
  </RadioGroup>
</div>
