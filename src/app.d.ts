import type { User } from "$lib/api/generated/management";

declare global {
  namespace App {
    interface Locals {
      user: User;
    }
  }
}

export {};
