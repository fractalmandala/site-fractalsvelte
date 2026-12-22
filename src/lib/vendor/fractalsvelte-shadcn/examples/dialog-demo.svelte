<script lang="ts">
	import * as Dialog from "@fractaldesign/fractalsvelte-shadcn/dialog";
	import * as Field from "@fractaldesign/fractalsvelte-shadcn/field";
	import { Button, buttonVariants } from "@fractaldesign/fractalsvelte-shadcn/button";
	import { Input } from "@fractaldesign/fractalsvelte-shadcn/input";
	import { Label } from "@fractaldesign/fractalsvelte-shadcn/label";
</script>

<Dialog.Root>
	<form>
		<Dialog.Trigger type="button" class={buttonVariants({ variant: "outline" })}>
			Open Dialog
		</Dialog.Trigger>
		<Dialog.Content class="sm:max-w-sm">
			<Dialog.Header>
				<Dialog.Title>Edit profile</Dialog.Title>
				<Dialog.Description>
					Make changes to your profile here. Click save when you&apos;re done.
				</Dialog.Description>
			</Dialog.Header>
			<Field.Group>
				<Field.Field>
					<Label for="name-1">Name</Label>
					<Input id="name-1" name="name" defaultValue="Pedro Duarte" />
				</Field.Field>
				<Field.Field>
					<Label for="username-1">Username</Label>
					<Input id="username-1" name="username" defaultValue="@peduarte" />
				</Field.Field>
			</Field.Group>
			<Dialog.Footer>
				<Dialog.Close type="button" class={buttonVariants({ variant: "outline" })}>
					Cancel
				</Dialog.Close>
				<Button type="submit">Save changes</Button>
			</Dialog.Footer>
		</Dialog.Content>
	</form>
</Dialog.Root>
