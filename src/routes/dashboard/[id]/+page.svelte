<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import DashboardGrid from "$lib/components/dashboard/dashboard-grid.svelte";
  import TextWidgetCard from "$lib/components/dashboard/text-widget-card.svelte";
  import TextWidgetEditor from "$lib/components/dashboard/text-widget-editor.svelte";
  import type {
    DashboardWidget,
    TextWidget,
    WidgetLayoutChange,
  } from "$lib/components/dashboard/types.js";
  import { Button } from "$lib/components/ui/button";
  import { Check, Pencil, Plus } from "@lucide/svelte";
  import type { PageProps } from "./$types";

  let { params }: PageProps = $props();

  let widgets = $state<DashboardWidget[]>([]);
  let editorWidgetId = $state<string>();
  let gridReady = $state(false);

  const isEditing = $derived(page.url.searchParams.get("edit") === "1");
  const editorWidget = $derived(
    widgets.find(
      (widget): widget is TextWidget => widget.kind === "text" && widget.id === editorWidgetId,
    ),
  );

  async function toggleEditMode() {
    const url = new URL(page.url);

    if (isEditing) url.searchParams.delete("edit");
    else url.searchParams.set("edit", "1");

    await goto(url, {
      keepFocus: true,
      noScroll: true,
      replaceState: true,
    });
  }

  function addTextWidget() {
    widgets.push({
      id: crypto.randomUUID(),
      kind: "text",
      text: "Text widget",
      layout: {
        width: 4,
        height: 2,
        minHeight: 2,
      },
    });
  }

  function removeWidget(id: string) {
    widgets = widgets.filter((widget) => widget.id !== id);

    if (editorWidgetId === id) editorWidgetId = undefined;
  }

  function saveTextWidget(id: string, text: string) {
    widgets = widgets.map((widget) =>
      widget.id === id && widget.kind === "text" ? { ...widget, text } : widget,
    );
    editorWidgetId = undefined;
  }

  function updateWidgetLayouts(changes: WidgetLayoutChange[]) {
    const layouts = new Map(changes.map(({ id, layout }) => [id, layout]));

    widgets = widgets.map((widget) => {
      const layout = layouts.get(widget.id);
      return layout ? { ...widget, layout } : widget;
    });
  }
</script>

<svelte:head>
  <title>{params.id} | Yookr</title>
</svelte:head>

<section class="flex min-h-full flex-col gap-4 py-4">
  <header class="flex flex-wrap items-center justify-between gap-3">
    <div class="min-w-0">
      <p class="text-muted-foreground text-xs">Dashboard</p>
      <h1 class="truncate text-lg font-semibold">{params.id}</h1>
    </div>

    <div class="flex items-center gap-2">
      {#if isEditing}
        <Button onclick={addTextWidget} disabled={!gridReady}>
          <Plus data-icon="inline-start" />
          Add text
        </Button>
        <Button variant="outline" onclick={toggleEditMode}>
          <Check data-icon="inline-start" />
          Done
        </Button>
      {:else}
        <Button onclick={toggleEditMode}>
          <Pencil data-icon="inline-start" />
          Edit
        </Button>
      {/if}
    </div>
  </header>

  <DashboardGrid
    {widgets}
    bind:ready={gridReady}
    editing={isEditing}
    onlayoutchange={updateWidgetLayouts}
  >
    {#snippet children(widget)}
      {#if widget.kind === "text"}
        <TextWidgetCard
          {widget}
          editing={isEditing}
          onedit={(id) => (editorWidgetId = id)}
          onremove={removeWidget}
        />
      {/if}
    {/snippet}
  </DashboardGrid>
</section>

{#if editorWidget}
  {#key editorWidget.id}
    <TextWidgetEditor
      widget={editorWidget}
      onsave={saveTextWidget}
      onclose={() => (editorWidgetId = undefined)}
    />
  {/key}
{/if}
