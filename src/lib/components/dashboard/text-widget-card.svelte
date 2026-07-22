<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import * as Card from "$lib/components/ui/card";
  import * as Tooltip from "$lib/components/ui/tooltip";
  import { cn } from "$lib/utils.js";
  import { GripVertical, Settings, Trash2, type LucideIcon } from "@lucide/svelte";
  import type { TextWidget } from "./types.js";

  type Props = {
    widget: TextWidget;
    editing: boolean;
    onedit: (id: string) => void;
    onremove: (id: string) => void;
  };

  let { widget, editing, onedit, onremove }: Props = $props();
</script>

{#snippet widgetAction(label: string, Icon: LucideIcon, onclick: () => void)}
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button {...props} variant="ghost" size="icon-sm" aria-label={label} {onclick}>
          <Icon />
        </Button>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>{label}</Tooltip.Content>
  </Tooltip.Root>
{/snippet}

<Card.Root class="h-full">
  <Card.Header class={cn("border-b", !editing && "hidden")}>
    <Card.Title class="flex items-center gap-1">
      <span
        class="widget-drag-handle text-muted-foreground cursor-grab touch-none active:cursor-grabbing"
        aria-hidden="true"
      >
        <GripVertical size={16} />
      </span>
      Text
    </Card.Title>
    <Card.Action class="flex items-center gap-1">
      {@render widgetAction("Edit text", Settings, () => onedit(widget.id))}
      {@render widgetAction("Delete widget", Trash2, () => onremove(widget.id))}
    </Card.Action>
  </Card.Header>

  <Card.Content class="min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words">
    {widget.text}
  </Card.Content>
</Card.Root>
