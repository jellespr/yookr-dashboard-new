import { PUBLIC_RULES_API_BASE_URL } from "$env/static/public";
import type { CreateClientConfig } from "../generated/rules/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: PUBLIC_RULES_API_BASE_URL,
  credentials: "include",
});
