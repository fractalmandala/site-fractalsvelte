<script lang="ts">
	import { AspectRatio } from "@fractaldesign/fractalsvelte-shadcn/aspect-ratio";
</script>

<div class="w-full max-w-sm">
	<AspectRatio ratio={16 / 9} class="rounded-lg bg-muted">
		<img
			src="https://avatar.vercel.sh/shadcn1"
			alt="Placeholder"
			class="size-full rounded-lg object-cover grayscale dark:brightness-20"
		/>
	</AspectRatio>
</div>
