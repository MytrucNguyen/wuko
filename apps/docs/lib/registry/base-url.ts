// Production origin. Local dev can point at a local build by setting
// NEXT_PUBLIC_REGISTRY_BASE_URL=http://localhost:3000.
export const REGISTRY_BASE_URL_FALLBACK = "https://www.wuko.dev";

export function getRegistryBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_REGISTRY_BASE_URL;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv.replace(/\/$/, "");
  }
  return REGISTRY_BASE_URL_FALLBACK;
}

export function getRegistryItemUrl(name: string): string {
  return `${getRegistryBaseUrl()}/r/${name}.json`;
}
