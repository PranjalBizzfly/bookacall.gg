import { SALESFORGE_ROUTES } from "./forms.ts";

// The one place Salesforge settings are read. This site has no admin area and no settings store,
// so the values come from environment variables only (never hardcode them, never log them).

export interface Listener { url?: string; secret?: string; token?: string }
export interface SalesforgeSettings {
  listeners: Record<string, Listener>; // "default" and each route name
  defaultCountryCode?: string;
}

type Env = Record<string, string | undefined>;
const val = (env: Env, key: string) => env[key]?.trim() || undefined;

export function getSalesforgeSettings(env: Env = process.env, routes: string[] = SALESFORGE_ROUTES): SalesforgeSettings {
  const listener = (suffix: string): Listener => ({
    url: val(env, `SALESFORGE_INBOUND_URL${suffix}`),
    secret: val(env, `SALESFORGE_INBOUND_SECRET${suffix}`),
    token: val(env, `SALESFORGE_INBOUND_TOKEN${suffix}`),
  });
  const listeners: Record<string, Listener> = { default: listener("") };
  for (const route of routes) listeners[route] = listener(`_${route}`);
  return { listeners, defaultCountryCode: val(env, "SALESFORGE_DEFAULT_COUNTRY_CODE") };
}
