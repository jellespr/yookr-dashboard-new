<script lang="ts">
  import * as Empty from "$lib/components/ui/empty";
  import { cn } from "$lib/utils.js";
  import { FileText } from "@lucide/svelte";
  import type { GridStack, GridStackNode, GridStackNodesHandler } from "gridstack";
  import "gridstack/dist/gridstack.min.css";
  import type { Snippet } from "svelte";
  import type { Attachment } from "svelte/attachments";
  import type { DashboardWidget, WidgetLayout, WidgetLayoutChange } from "./types.js";

  type Props = {
    widgets: DashboardWidget[];
    editing: boolean;
    children: Snippet<[DashboardWidget]>;
    onlayoutchange: (changes: WidgetLayoutChange[]) => void;
    ready?: boolean;
  };

  let { widgets, editing, children, onlayoutchange, ready = $bindable(false) }: Props = $props();

  let grid = $state.raw<GridStack>();
  let initializationFailed = $state(false);

  function layoutsEqual(left: WidgetLayout, right: WidgetLayout) {
    return (
      left.x === right.x &&
      left.y === right.y &&
      left.width === right.width &&
      left.height === right.height &&
      left.minHeight === right.minHeight
    );
  }

  function emitLayoutChanges(nodes: GridStackNode[]) {
    const changes = nodes.flatMap<WidgetLayoutChange>((node) => {
      if (!node.id) return [];

      const widget = widgets.find(({ id }) => id === node.id);
      if (!widget) return [];

      const layout: WidgetLayout = {
        x: node.x,
        y: node.y,
        width: node.w ?? widget.layout.width,
        height: node.h ?? widget.layout.height,
        minHeight: node.minH ?? widget.layout.minHeight,
      };

      return layoutsEqual(layout, widget.layout) ? [] : [{ id: node.id, layout }];
    });

    if (changes.length > 0) onlayoutchange(changes);
  }

  const handleLayoutChange: GridStackNodesHandler = (_event, nodes) => {
    emitLayoutChanges(nodes);
  };

  const initializeGrid: Attachment<HTMLDivElement> = (element) => {
    let cancelled = false;
    let instance: GridStack | undefined;

    ready = false;
    initializationFailed = false;

    void import("gridstack")
      .then(({ GridStack }) => {
        if (cancelled) return;

        instance =
          GridStack.init(
            {
              cellHeight: 80,
              columnOpts: {
                breakpoints: [{ w: 700, c: 1 }],
              },
              draggable: { handle: ".widget-drag-handle" },
              margin: 8,
              resizable: { handles: "e, se, s, sw, w" },
              staticGrid: !editing,
            },
            element,
          ) ?? undefined;
        if (!instance) throw new Error("GridStack did not find the dashboard grid element.");

        instance.on("added change", handleLayoutChange);
        grid = instance;
        emitLayoutChanges(instance.engine.nodes);
        ready = true;
      })
      .catch((error: unknown) => {
        if (cancelled) return;

        console.error("Could not initialize the dashboard grid.", error);
        initializationFailed = true;
      });

    return () => {
      cancelled = true;
      instance?.destroy(false);

      if (grid === instance) grid = undefined;
    };
  };

  const initializeWidget: Attachment<HTMLDivElement> = (element) => {
    const instance = grid;
    if (!instance) return;

    instance.makeWidget(element);

    return () => {
      if (grid === instance) {
        instance.removeWidget(element, false, false);
      }
    };
  };

  $effect(() => {
    grid?.setStatic(!editing);
  });
</script>

<div class={cn("relative rounded-lg border transition-colors", editing && "bg-muted/30")}>
  <div {@attach initializeGrid} class="dashboard-grid grid-stack min-h-120">
    {#each widgets as widget (widget.id)}
      <div
        {@attach initializeWidget}
        class="grid-stack-item"
        gs-id={widget.id}
        gs-x={widget.layout.x}
        gs-y={widget.layout.y}
        gs-w={widget.layout.width}
        gs-h={widget.layout.height}
        gs-min-h={widget.layout.minHeight}
      >
        <div class="grid-stack-item-content">
          {@render children(widget)}
        </div>
      </div>
    {/each}
  </div>

  {#if widgets.length === 0}
    <div class="pointer-events-none absolute inset-0 flex">
      <Empty.Root>
        <Empty.Header>
          <Empty.Media variant="icon">
            <FileText />
          </Empty.Media>
          <Empty.Title
            >{initializationFailed ? "Dashboard unavailable" : "No widgets yet"}</Empty.Title
          >
          <Empty.Description>
            {#if initializationFailed}
              The dashboard editor could not be initialized.
            {:else if editing}
              Add a text widget to start building this dashboard.
            {:else}
              Enter edit mode to add a text widget.
            {/if}
          </Empty.Description>
        </Empty.Header>
      </Empty.Root>
    </div>
  {/if}
</div>

<style>
  :global(.dashboard-grid .grid-stack-placeholder > .placeholder-content) {
    border: 1px dashed var(--primary);
    border-radius: var(--radius);
    background: color-mix(in oklab, var(--primary) 18%, transparent);
  }
</style>
