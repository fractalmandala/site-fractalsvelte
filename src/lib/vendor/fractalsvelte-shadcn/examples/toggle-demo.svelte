<script lang="ts">
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import { Toggle } from "@fractaldesign/fractalsvelte-shadcn/toggle";
</script>

<Toggle aria-label="Toggle bookmark" size="sm" variant="outline">
	<BookmarkIcon class="group-aria-pressed/toggle:fill-foreground" />
	Bookmark
</Toggle>
