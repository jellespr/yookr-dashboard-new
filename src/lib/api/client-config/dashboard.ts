import { PUBLIC_DASHBOARD_API_BASE_URL } from "$env/static/public";
import type { CreateClientConfig } from "../generated/dashboard/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: PUBLIC_DASHBOARD_API_BASE_URL,
  credentials: "include",
});
