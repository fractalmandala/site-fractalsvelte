<script lang="ts">
	import '@fractaldesign/machines-ui/style.css';
	import { Frame } from '@fractaldesign/machines-ui';
	import { Button } from '@fractaldesign/fractalsvelte-ui';
	import FrameBody from '#lib/machines-ui/demos/frame-body.svelte';

	let btnLoading = $state(false);
</script>

<div class="box gap-md wfull">
	<figure class="border-subtle py-sm box gap-bs">
		<div class="box xcenter gap-sm">
			<span class="ta-c text-xs text-muted weight-600 tt-u">Variants</span>
			<span class="text-md ta-c">Used via "data-variant" on Button component</span>
			<span class="text-md ta-c"
				>data-variant = 'primary' | 'secondary' | 'soft' | 'outline' | 'link' | 'destructive'</span
			>
		</div>
		<div class="row ycenter xcenter gap-bs wrap wfull py-lg">
			<Button data-size="md" data-shape="modern" data-variant="primary">Primary</Button>
			<Button data-size="md" data-shape="modern" data-variant="secondary">Secondary</Button>
			<Button data-size="md" data-shape="modern" data-variant="soft">Soft</Button>
			<Button data-size="md" data-shape="modern" data-variant="outline">Outline</Button>
			<Button data-size="md" data-shape="modern" data-variant="link" class="text-primary"
				>Link</Button
			>
			<Button data-size="bs" data-shape="modern" data-variant="destructive">Destructive</Button>
		</div>
	</figure>

	<figure class="border-subtle py-sm box gap-bs">
		<div class="box xcenter gap-sm">
			<span class="ta-c text-xs text-muted weight-600 tt-u">Size</span>
			<span class="text-md ta-c">Used via "data-size"</span>
			<span class="text-md ta-c"
				>data-size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'</span
			>
		</div>
		<div class="row ycenter xcenter gap-bs wrap wfull py-lg">
			<Button data-size="sm" data-shape="modern" data-variant="primary">Extra Small</Button>
			<Button data-size="md" data-shape="modern" data-variant="primary">Small</Button>
			<Button data-size="bs" data-shape="modern" data-variant="primary">Medium</Button>
			<Button data-size="lg" data-shape="modern" data-variant="primary">Large</Button>
		</div>
	</figure>



	<p class="fs-eyebrow text-body-sm weight-600 text-muted">Sizes & States</p>
	<div class="row ycenter xcenter gap-sm wrap wfull">
		<Button data-variant="primary">XS Size</Button>
		<Button data-variant="secondary">SM Size</Button>
		<Button data-variant="outline">MD Size</Button>
		<Button data-variant="ghost">LG Size</Button>
		<Button data-variant="link">XL Size</Button>
		<Button shape="pill" variant="primary">Pill Shape</Button>
		<Button disabled>Disabled</Button>
		<Button
			variant="primary"
			loading={btnLoading}
			onclick={() => {
				btnLoading = true;
				setTimeout(() => (btnLoading = false), 1500);
			}}
		>
			{btnLoading ? 'Saving...' : 'Click to Load'}
		</Button>
	</div>
</div>
