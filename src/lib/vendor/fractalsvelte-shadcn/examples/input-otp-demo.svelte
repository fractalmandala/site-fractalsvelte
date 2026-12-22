<script lang="ts">
	import * as InputOTP from "@fractaldesign/fractalsvelte-shadcn/input-otp";

	let value = $state("123456");
</script>

<InputOTP.Root maxlength={6} bind:value>
	{#snippet children({ cells })}
		<InputOTP.Group>
			{#each cells as cell (cell)}
				<InputOTP.Slot {cell} />
			{/each}
		</InputOTP.Group>
	{/snippet}
</InputOTP.Root>
