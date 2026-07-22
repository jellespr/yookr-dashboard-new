<script lang="ts">
  import { browser } from "$app/environment";
  import { QueryClient, QueryClientProvider } from "@tanstack/svelte-query";
  import "./layout.css";
  import favicon from "$lib/assets/favicon.svg";
  import AppSidebar from "$lib/components/app-sidebar.svelte";
  import * as Sidebar from "$lib/components/ui/sidebar/index.js";
  import { Toaster } from "$lib/components/ui/sonner/index.js";

  let { data, children } = $props();

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        enabled: browser,
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        retry: 1,
      },
    },
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<QueryClientProvider client={queryClient}>
  <Sidebar.Provider class="bg-background h-svh min-h-0 overflow-hidden">
    <AppSidebar user={data.user} />
    <main class="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
      <div class="min-h-0 flex-1 overflow-auto px-4 pb-4">
        {@render children()}
      </div>
    </main>
  </Sidebar.Provider>
  <Toaster richColors position="top-center" />
</QueryClientProvider>
