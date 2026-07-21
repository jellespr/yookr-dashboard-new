<script lang="ts">
  import type { User } from "$lib/api/generated/management";
  import mark from "$lib/assets/favicon.svg";
  import * as Sidebar from "$lib/components/ui/sidebar/index.js";

  let { user }: { user: User } = $props();

  const initials = $derived(
    `${user.first_name?.charAt(0) ?? ""}${user.last_name?.charAt(0) ?? ""}`.toUpperCase() || "?",
  );
</script>

<Sidebar.Root collapsible="icon" variant="sidebar">
  <Sidebar.Header class="h-14 justify-center border-b border-sidebar-border px-2">
    <div class="flex w-full min-w-0 items-center gap-2.5 px-1">
      <img src={mark} alt="" class="h-7 w-5 shrink-0 object-contain" />
      <div class="min-w-0 group-data-[collapsible=icon]:hidden">
        <p
          class="text-sidebar-muted-foreground text-[0.625rem] leading-none font-semibold tracking-[0.12em] uppercase"
        >
          Yookr
        </p>
        <p class="mt-0.5 truncate text-xs leading-4 font-semibold">Dashboard</p>
      </div>
    </div>
  </Sidebar.Header>

  <Sidebar.Content />

  <Sidebar.Footer class="border-t border-sidebar-border p-2">
    <div class="flex min-w-0 items-center gap-2">
      <span
        class="bg-sidebar-accent text-sidebar-foreground flex size-7 shrink-0 items-center justify-center rounded-md text-[0.6875rem] font-semibold"
      >
        {initials}
      </span>
      <div class="min-w-0 group-data-[collapsible=icon]:hidden">
        <p class="truncate text-xs font-medium">{user.first_name} {user.last_name}</p>
        <p class="text-sidebar-muted-foreground truncate text-[0.6875rem]">{user.email}</p>
      </div>
    </div>
  </Sidebar.Footer>
</Sidebar.Root>
