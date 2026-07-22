<script lang="ts">
  import * as Empty from "$lib/components/ui/empty/index.js";
  import { LayoutDashboard } from "@lucide/svelte";
  import type { PageProps } from "./$types";

  let { params }: PageProps = $props();
</script>

<svelte:head>
  <title>Dashboard | Yookr</title>
</svelte:head>

<section class="flex min-h-full items-center justify-center py-16">
  <Empty.Root class="max-w-xl border">
    <Empty.Header>
      <Empty.Media variant="icon">
        <LayoutDashboard />
      </Empty.Media>
      <Empty.Title>{params.id}</Empty.Title>
      <Empty.Description>Dashboard content will be added here.</Empty.Description>
    </Empty.Header>
  </Empty.Root>
</section>
