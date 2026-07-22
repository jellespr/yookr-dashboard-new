<script lang="ts">
  import { resolve } from "$app/paths";
  import { page } from "$app/state";
  import type { DashboardInfo } from "$lib/api/generated/dashboard";
  import { listDashboardsQuickOptions } from "$lib/api/generated/dashboard/@tanstack/svelte-query.gen";
  import type { User } from "$lib/api/generated/management";
  import { listOrganisationsOptions } from "$lib/api/generated/management/@tanstack/svelte-query.gen";
  import mark from "$lib/assets/favicon.svg";
  import * as Avatar from "$lib/components/ui/avatar/index.js";
  import * as Collapsible from "$lib/components/ui/collapsible/index.js";
  import * as Sidebar from "$lib/components/ui/sidebar/index.js";
  import { createQuery } from "@tanstack/svelte-query";
  import { Building2, ChevronRight, LayoutDashboard, Plus, RefreshCw } from "@lucide/svelte";

  let { user }: { user: User } = $props();
  let searchQuery = $state("");

  const initials = $derived(
    `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase() || "?",
  );

  // Prepare stable, alphabetized navigation data.
  const orgsQuery = createQuery(() => listOrganisationsOptions());
  const dashboardsQuery = createQuery(() => listDashboardsQuickOptions());

  const organisations = $derived((orgsQuery.data ?? []).toSorted(compareByName));
  const normalizedSearchQuery = $derived(searchQuery.trim().toLocaleLowerCase());
  const filteredOrganisations = $derived(
    organisations.filter((organisation) =>
      organisation.name.toLocaleLowerCase().includes(normalizedSearchQuery),
    ),
  );
  const dashboardsByOrganisation = $derived.by(() => {
    const groupedDashboards = new Map<string, DashboardInfo[]>();

    for (const dashboard of (dashboardsQuery.data ?? []).toSorted(compareByName)) {
      const dashboards = groupedDashboards.get(dashboard.organisation_id);

      if (dashboards) dashboards.push(dashboard);
      else groupedDashboards.set(dashboard.organisation_id, [dashboard]);
    }

    return groupedDashboards;
  });
  const activeDashboardId = $derived(
    page.route.id === "/dashboard/[id]" ? page.params.id : undefined,
  );
  const isRetrying = $derived(orgsQuery.isFetching || dashboardsQuery.isFetching);

  function compareByName(left: { name: string }, right: { name: string }) {
    return left.name.localeCompare(right.name);
  }

  async function retryNavigationQueries() {
    await Promise.all([orgsQuery.refetch(), dashboardsQuery.refetch()]);
  }
</script>

<Sidebar.Root collapsible="offcanvas">
  <Sidebar.Header class="border-b border-sidebar-border p-2">
    <div class="flex h-10 w-full min-w-0 items-center gap-2.5 px-1">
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

  <!-- Organisation navigation -->
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.GroupLabel>Organisations</Sidebar.GroupLabel>
      <Sidebar.Input
        bind:value={searchQuery}
        type="search"
        placeholder="Search organisations..."
        aria-label="Search organisations"
        autocomplete="off"
        class="mb-1 group-data-[collapsible=icon]:hidden"
      />
      <Sidebar.GroupContent>
        <Sidebar.Menu>
          {#if orgsQuery.isPending || dashboardsQuery.isPending}
            {#each Array(4) as _}
              <Sidebar.MenuItem>
                <Sidebar.MenuSkeleton showIcon />
              </Sidebar.MenuItem>
            {/each}
          {:else if orgsQuery.isError || dashboardsQuery.isError}
            <Sidebar.MenuItem>
              <p
                class="text-sidebar-muted-foreground px-2 py-1.5 text-xs group-data-[collapsible=icon]:hidden"
              >
                Unable to load dashboards.
              </p>
              <Sidebar.MenuButton onclick={retryNavigationQueries} tooltipContent="Retry">
                {#snippet child({ props })}
                  <button {...props} type="button" disabled={isRetrying}>
                    <RefreshCw class={isRetrying ? "animate-spin" : undefined} />
                    <span>Retry</span>
                  </button>
                {/snippet}
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
          {:else if filteredOrganisations.length === 0}
            <Sidebar.MenuItem>
              <p
                class="text-sidebar-muted-foreground px-2 py-1.5 text-xs group-data-[collapsible=icon]:hidden"
              >
                {organisations.length === 0 ? "No organisations" : "No organisations match"}
              </p>
            </Sidebar.MenuItem>
          {:else}
            {#each filteredOrganisations as organisation (organisation.id)}
              {@const dashboards = dashboardsByOrganisation.get(organisation.id) ?? []}
              <Sidebar.MenuItem>
                <Collapsible.Root class="group/collapsible">
                  <Collapsible.Trigger>
                    {#snippet child({ props })}
                      <Sidebar.MenuButton tooltipContent={organisation.name} {...props}>
                        <ChevronRight
                          class="transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 group-data-[collapsible=icon]:hidden"
                        />
                        <Building2 />
                        <span>{organisation.name}</span>
                      </Sidebar.MenuButton>
                    {/snippet}
                  </Collapsible.Trigger>
                  <Collapsible.Content>
                    <Sidebar.MenuSub>
                      {#if dashboards.length === 0}
                        <Sidebar.MenuSubItem>
                          <span
                            class="text-sidebar-muted-foreground flex h-7 items-center px-2 text-xs"
                          >
                            No dashboards
                          </span>
                        </Sidebar.MenuSubItem>
                      {:else}
                        {#each dashboards as dashboard (dashboard._id)}
                          <Sidebar.MenuSubItem>
                            <Sidebar.MenuSubButton isActive={activeDashboardId === dashboard._id}>
                              {#snippet child({ props })}
                                <a
                                  href={resolve("/dashboard/[id]", { id: dashboard._id })}
                                  {...props}
                                >
                                  <LayoutDashboard />
                                  <span>{dashboard.name}</span>
                                </a>
                              {/snippet}
                            </Sidebar.MenuSubButton>
                          </Sidebar.MenuSubItem>
                        {/each}
                      {/if}
                      <Sidebar.MenuSubItem>
                        <Sidebar.MenuSubButton>
                          {#snippet child({ props })}
                            <button {...props} type="button">
                              <Plus />
                              <span>Create dashboard</span>
                            </button>
                          {/snippet}
                        </Sidebar.MenuSubButton>
                      </Sidebar.MenuSubItem>
                    </Sidebar.MenuSub>
                  </Collapsible.Content>
                </Collapsible.Root>
              </Sidebar.MenuItem>
            {/each}
          {/if}
        </Sidebar.Menu>
      </Sidebar.GroupContent>
    </Sidebar.Group>
  </Sidebar.Content>

  <Sidebar.Footer class="border-t border-sidebar-border p-2">
    <div class="flex min-w-0 items-center gap-2">
      <Avatar.Root size="sm">
        <Avatar.Fallback>{initials}</Avatar.Fallback>
      </Avatar.Root>
      <div class="min-w-0 group-data-[collapsible=icon]:hidden">
        <p class="truncate text-xs font-medium">{user.first_name} {user.last_name}</p>
        <p class="text-sidebar-muted-foreground truncate text-[0.6875rem]">{user.email}</p>
      </div>
    </div>
  </Sidebar.Footer>
</Sidebar.Root>
