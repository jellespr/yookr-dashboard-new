<script lang="ts">
  import { goto } from "$app/navigation";
  import { resolve } from "$app/paths";
  import type { Organisation } from "$lib/api/generated/management";
  import { Button, buttonVariants } from "$lib/components/ui/button";
  import * as Dialog from "$lib/components/ui/dialog";
  import * as Field from "$lib/components/ui/field";
  import { Input } from "$lib/components/ui/input";
  import type { WithoutChildrenOrChild } from "$lib/utils.js";
  import { Plus } from "@lucide/svelte";
  import type { ComponentProps } from "svelte";

  type Props = {
    organisation: Pick<Organisation, "id" | "name">;
  } & WithoutChildrenOrChild<ComponentProps<typeof Dialog.Trigger>>;

  let { organisation, ...props }: Props = $props();
  let open = $state(false);

  async function handleSubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();

    const name = new FormData(event.currentTarget).get("name");
    if (typeof name !== "string") return;

    await goto(resolve("/dashboard/[id]?edit=1", { id: crypto.randomUUID() }));
    open = false;
  }
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger {...props}>
    <Plus />
    <span>Create dashboard</span>
  </Dialog.Trigger>
  <Dialog.Content>
    <form class="grid gap-4" onsubmit={handleSubmit}>
      <Dialog.Header>
        <Dialog.Title>Create dashboard</Dialog.Title>
        <Dialog.Description>
          Create a dashboard for {organisation.name}.
        </Dialog.Description>
      </Dialog.Header>

      <Field.Group>
        <Field.Field>
          <Field.Label for="dashboard-name">Dashboard name</Field.Label>
          <Input id="dashboard-name" name="name" pattern=".*\S.*" required />
        </Field.Field>
      </Field.Group>

      <Dialog.Footer>
        <Dialog.Close class={buttonVariants({ variant: "outline" })}>Cancel</Dialog.Close>
        <Button type="submit">Create dashboard</Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>
