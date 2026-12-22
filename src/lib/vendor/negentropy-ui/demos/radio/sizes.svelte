<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
</script>

<RadioGroup defaultValue="md" aria-label="Size" class="row gap-lg">
  <label class="row ycenter gap-sm pointer text-sm text-primary">
    <Radio size="sm" value="sm"><RadioIndicator /></Radio>
    Small
  </label>
  <label class="row ycenter gap-sm pointer text-sm text-primary">
    <Radio size="md" value="md"><RadioIndicator /></Radio>
    Medium
  </label>
  <label class="row ycenter gap-sm pointer text-sm text-primary">
    <Radio size="lg" value="lg"><RadioIndicator /></Radio>
    Large
  </label>
</RadioGroup>
