import { PUBLIC_YOOKR_API_BASE_URL } from "$env/static/public";
import type { CreateClientConfig } from "../generated/yookr-api/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: PUBLIC_YOOKR_API_BASE_URL,
  credentials: "include",
});
