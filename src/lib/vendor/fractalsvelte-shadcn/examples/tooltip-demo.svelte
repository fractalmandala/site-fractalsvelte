<script lang="ts">
	import * as Tooltip from "@fractaldesign/fractalsvelte-shadcn/tooltip";
	import { buttonVariants } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Tooltip.Provider>
	<Tooltip.Root>
		<Tooltip.Trigger class={buttonVariants({ variant: "outline" })}>Hover</Tooltip.Trigger>
		<Tooltip.Content>
			<p>Add to library</p>
		</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>
