<script lang="ts">
  import { Button, buttonVariants } from "$lib/components/ui/button";
  import * as Dialog from "$lib/components/ui/dialog";
  import * as Field from "$lib/components/ui/field";
  import { Textarea } from "$lib/components/ui/textarea";
  import type { TextWidget } from "./types.js";

  type Props = {
    widget: TextWidget;
    onsave: (id: string, text: string) => void;
    onclose: () => void;
  };

  let { widget, onsave, onclose }: Props = $props();

  let textInvalid = $state(false);

  function handleOpenChange(open: boolean) {
    if (!open) onclose();
  }

  function handleInput(event: Event & { currentTarget: HTMLTextAreaElement }) {
    if (textInvalid) textInvalid = !event.currentTarget.value.trim();
  }

  function handleSubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();

    const text = new FormData(event.currentTarget).get("text");
    const value = typeof text === "string" ? text.trim() : "";
    textInvalid = !value;

    if (textInvalid) return;

    onsave(widget.id, value);
  }
</script>

<Dialog.Root open onOpenChange={handleOpenChange}>
  <Dialog.Content>
    <form class="grid gap-4" onsubmit={handleSubmit}>
      <Dialog.Header>
        <Dialog.Title>Edit text widget</Dialog.Title>
        <Dialog.Description>Update the text shown on this dashboard.</Dialog.Description>
      </Dialog.Header>

      <Field.FieldGroup>
        <Field.Field data-invalid={textInvalid}>
          <Field.FieldLabel for="widget-text">Text</Field.FieldLabel>
          <Textarea
            id="widget-text"
            name="text"
            value={widget.text}
            rows={6}
            aria-invalid={textInvalid}
            oninput={handleInput}
          />
          {#if textInvalid}
            <Field.FieldError>Enter at least one visible character.</Field.FieldError>
          {/if}
        </Field.Field>
      </Field.FieldGroup>

      <Dialog.Footer>
        <Dialog.Close class={buttonVariants({ variant: "outline" })}>Cancel</Dialog.Close>
        <Button type="submit">Apply</Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>
