---
title: Parent-Controlled Animation
id: 20
group: guides-and-advanced
description: "Tie an icon's animation to your own state with trigger=controlled: toggles, selection, async status, and one signal driving several icons."
---

`trigger="controlled"` separates the animation from mouse events and ties it to a boolean you own. Use it whenever the animation shows state rather than responding to the pointer.

## The shape

```svelte
<SomeIcon trigger="controlled" active={someBoolean} />
```

When `someBoolean` becomes `true`, the animation starts. When it becomes `false`, the animation stops and the icon returns to rest. You change the boolean, and nothing else.

## Toggle

```svelte
<script>
	import { ArrowRight } from '@fractaldesign/icons-animated/phosphor';

	let isOpen = $state(false);
</script>

<button onclick={() => (isOpen = !isOpen)}>
	{isOpen ? 'Close' : 'Open'}
	<ArrowRight template="flip" trigger="controlled" active={isOpen} />
</button>
```

Each click turns the arrow over in 3D. `flip` is a single turn, so the arrow lands back in its normal position when it finishes.

## Selection

```svelte
<script>
	import { Gear, Bell, User } from '@fractaldesign/icons-animated/phosphor';

	let activeTab = $state('settings');

	const tabs = [
		{ id: 'settings', icon: Gear, label: 'Settings' },
		{ id: 'notifications', icon: Bell, label: 'Notifications' },
		{ id: 'profile', icon: User, label: 'Profile' }
	];
</script>

<nav>
	{#each tabs as t (t.id)}
		<button onclick={() => (activeTab = t.id)}>
			<t.icon template="jelly" trigger="controlled" active={activeTab === t.id} />
			{t.label}
		</button>
	{/each}
</nav>
```

The icon of the selected tab jellies. Nothing animates on hover, so the only feedback is the selection.

## Async status

```svelte
<script>
	import { Gear, Check, X } from '@fractaldesign/icons-animated/phosphor';

	let status = $state('idle');

	async function save() {
		status = 'loading';
		try {
			await api.save();
			status = 'success';
		} catch {
			status = 'error';
		}
	}
</script>

<button onclick={save} disabled={status === 'loading'}>
	{#if status === 'loading'}
		<Gear template="spin" trigger="controlled" active loop size={20} />
	{:else if status === 'success'}
		<Check template="pop" trigger="controlled" active size={20} />
	{:else if status === 'error'}
		<X template="stamp" trigger="controlled" active size={20} />
	{:else}
		Save
	{/if}
</button>
```

One `status` value drives all three icons. Only the loader loops. The other two play once and stay put.

## Changing the boolean quickly

If `active` goes `true`, then `false`, then `true` again within one animation, the current animation stops and a new one starts. Only the latest state wins, so you don't get a queue of overlapping plays.

## One signal, several icons

```svelte
<script>
	import { Gear, Bell, User, Heart } from '@fractaldesign/icons-animated/phosphor';

	let hasUpdate = $state(true);
</script>

<Bell template="wave" trigger="controlled" active={hasUpdate} />
<Gear template="spin" trigger="controlled" active={hasUpdate} />
<User template="jelly" trigger="controlled" active={hasUpdate} />
<Heart template="pop" trigger="controlled" active={hasUpdate} />
```

One boolean starts a coordinated animation across the page. Set it to `false` when the user has seen the update.