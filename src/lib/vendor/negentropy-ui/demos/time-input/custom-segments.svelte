<script lang="ts">
  import { TimeInput, TimeInputSegment } from "@fractaldesign/negentropy-ui/time-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
</script>

<div class="w-full max-w-xs">
  <Field>
    <FieldLabel>Meeting time</FieldLabel>
    <TimeInput defaultValue="09:30" hourCycle={24}>
      {#snippet children(state)}
        {#each state.segments as segment (segment.key)}
          {#if segment.editable}
            <TimeInputSegment {segment} />
          {:else}
            <TimeInputSegment {segment}>h</TimeInputSegment>
          {/if}
        {/each}
      {/snippet}
    </TimeInput>
  </Field>
</div>
