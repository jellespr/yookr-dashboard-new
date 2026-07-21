import {
  PUBLIC_AGGREGATION_API_BASE_URL,
  PUBLIC_AUTH_API_BASE_URL,
  PUBLIC_DASHBOARD_API_BASE_URL,
  PUBLIC_LOGIN_PAGE_URL,
  PUBLIC_MANAGEMENT_API_BASE_URL,
  PUBLIC_RULES_API_BASE_URL,
  PUBLIC_YOOKR_API_BASE_URL,
} from "$env/static/public";
import { listUserApplications } from "$lib/api/generated/auth";
import { getCurrentUser } from "$lib/api/generated/management";
import { error, redirect, type Handle, type HandleFetch } from "@sveltejs/kit";

export const handle: Handle = async ({ event, resolve }) => {
  const { data: user } = await getCurrentUser({
    fetch: event.fetch,
  });

  if (!user) {
    redirect(307, PUBLIC_LOGIN_PAGE_URL);
  }

  const { data: allowedApps } = await listUserApplications({
    fetch: event.fetch,
  });
  const isAllowed =
    allowedApps?.some(({ application_id }) => application_id === "YOOKR-DASHBOARD") ?? false;

  if (!isAllowed) {
    error(403, "Not allowed to access application");
  }

  event.locals.user = user;

  return resolve(event);
};

// SvelteKit does not automatically forward cookies to sibling or external API origins.
const credentialedApiOrigins = new Set(
  [
    PUBLIC_AUTH_API_BASE_URL,
    PUBLIC_MANAGEMENT_API_BASE_URL,
    PUBLIC_RULES_API_BASE_URL,
    PUBLIC_AGGREGATION_API_BASE_URL,
    PUBLIC_YOOKR_API_BASE_URL,
    PUBLIC_DASHBOARD_API_BASE_URL,
  ].map((url) => new URL(url).origin),
);

export const handleFetch: HandleFetch = async ({ event, request, fetch }) => {
  const cookie = event.request.headers.get("cookie");
  const targetOrigin = new URL(request.url).origin;

  if (cookie && credentialedApiOrigins.has(targetOrigin)) {
    request.headers.set("cookie", cookie);
  }

  return fetch(request);
};
