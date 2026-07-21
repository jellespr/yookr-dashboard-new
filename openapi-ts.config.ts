import { defineConfig, type UserConfig } from "@hey-api/openapi-ts";

const services = ["auth", "management", "rules", "aggregation", "yookr-api", "dashboard"] as const;

function serviceConfig(service: (typeof services)[number]): UserConfig {
  return {
    input: `./openapi/${service}-openapi.yaml`,
    output: {
      path: `./src/lib/api/generated/${service}`,
      postProcess: ["oxfmt"],
    },
    plugins: [
      "@hey-api/typescript",
      "@hey-api/sdk",
      {
        name: "@hey-api/client-fetch",
        runtimeConfigPath: `./src/lib/api/client-config/${service}.ts`,
      },
      "@tanstack/svelte-query",
    ],
  };
}

export default defineConfig(services.map(serviceConfig));
