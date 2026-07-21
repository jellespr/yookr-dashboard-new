import { PUBLIC_AGGREGATION_API_BASE_URL } from "$env/static/public";
import type { CreateClientConfig } from "../generated/aggregation/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: PUBLIC_AGGREGATION_API_BASE_URL,
  credentials: "include",
});
