import { PUBLIC_MANAGEMENT_API_BASE_URL } from "$env/static/public";
import type { CreateClientConfig } from "../generated/management/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: PUBLIC_MANAGEMENT_API_BASE_URL,
  credentials: "include",
});
