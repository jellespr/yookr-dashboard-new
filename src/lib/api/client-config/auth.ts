import { PUBLIC_AUTH_API_BASE_URL } from "$env/static/public";
import type { CreateClientConfig } from "../generated/auth/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: PUBLIC_AUTH_API_BASE_URL,
  credentials: "include",
});
