<script lang="ts">
  import * as Empty from "$lib/components/ui/empty/index.js";
  import { LayoutDashboard } from "@lucide/svelte";
</script>

<section class="flex min-h-full items-center justify-center py-16">
  <Empty.Root class="max-w-xl border">
    <Empty.Header>
      <Empty.Media variant="icon">
        <LayoutDashboard />
      </Empty.Media>
      <Empty.Title>No dashboard selected</Empty.Title>
      <Empty.Description>Select a dashboard in the sidebar.</Empty.Description>
    </Empty.Header>
  </Empty.Root>
</section>
