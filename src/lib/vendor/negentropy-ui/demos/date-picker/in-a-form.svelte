<script lang="ts">
  import {
    DatePicker,
    DatePickerInput,
    DatePickerTrigger,
    DatePickerContent,
  } from "@fractaldesign/negentropy-ui/date-picker"
  import {
    CalendarPrevious,
    CalendarHeading,
    CalendarNext,
    CalendarGrid,
    CalendarWeekdays,
    CalendarWeekday,
    CalendarWeeks,
    CalendarDay,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { Field, FieldLabel, FieldDescription, FieldError } from "@fractaldesign/negentropy-ui/field"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Calendar, ChevronLeft, ChevronRight } from "@lucide/svelte"

  let submitted = $state("")

  function onSubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault()
    submitted = String(new FormData(event.currentTarget).get("due") ?? "")
  }
</script>

<div class="flex flex-col items-start gap-3">
  <form class="flex w-full max-w-xs flex-col gap-3" onsubmit={onSubmit}>
    <Field name="due">
      <FieldLabel>Due date</FieldLabel>
      <DatePicker required>
        <div>
          <DatePickerInput />
          <DatePickerTrigger><Calendar aria-hidden="true" /></DatePickerTrigger>
        </div>
        <DatePickerContent>
          <div>
            <CalendarPrevious><ChevronLeft aria-hidden="true" /></CalendarPrevious>
            <CalendarHeading />
            <CalendarNext><ChevronRight aria-hidden="true" /></CalendarNext>
          </div>
          <CalendarGrid>
            <CalendarWeekdays>
              {#snippet children(index)}
                <CalendarWeekday {index} />
              {/snippet}
            </CalendarWeekdays>
            <CalendarWeeks>
              {#snippet children(cell)}
                <CalendarDay value={cell.date} />
              {/snippet}
            </CalendarWeeks>
          </CalendarGrid>
        </DatePickerContent>
      </DatePicker>
      <FieldDescription>When the invoice is due.</FieldDescription>
      <FieldError match="valueMissing">Choose a due date.</FieldError>
    </Field>
    <div><Button type="submit" size="sm">Submit</Button></div>
  </form>
  {#if submitted}
    <p class="text-sm text-muted">Submitted due={submitted}</p>
  {/if}
</div>
