<script lang="ts">
	import * as Field from "@fractaldesign/fractalsvelte-shadcn/field";
	import { Input } from "@fractaldesign/fractalsvelte-shadcn/input";
</script>

<Field.Field>
	<Field.Label for="input-demo-api-key">API Key</Field.Label>
	<Input id="input-demo-api-key" type="password" placeholder="sk-..." />
	<Field.Description>Your API key is encrypted and stored securely.</Field.Description>
</Field.Field>
