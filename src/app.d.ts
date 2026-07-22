import type { User } from "$lib/api/generated/management";

declare module "svelte/elements" {
  interface HTMLAttributes<T extends EventTarget> {
    "gs-id"?: string;
    "gs-x"?: number;
    "gs-y"?: number;
    "gs-w"?: number;
    "gs-h"?: number;
    "gs-min-h"?: number;
  }
}

declare global {
  namespace App {
    interface Locals {
      user: User;
    }
  }
}

export {};
