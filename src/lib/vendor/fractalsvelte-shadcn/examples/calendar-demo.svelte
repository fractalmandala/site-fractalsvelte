<script lang="ts">
	import { getLocalTimeZone, today, type CalendarDate } from "@internationalized/date";
	import { Calendar } from "@fractaldesign/fractalsvelte-shadcn/calendar";

	let value = $state<CalendarDate | undefined>(today(getLocalTimeZone()));
</script>

<Calendar type="single" bind:value class="rounded-lg border" captionLayout="dropdown" />
