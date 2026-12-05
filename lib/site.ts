const base = process.env.GITHUB_PAGES === "1"
  ? "https://mkdev-max.github.io/emerald-textile"
  : "https://emeraldtextile.ru";

export function siteUrl(path: string) {
  const suffix = process.env.GITHUB_PAGES === "1" && path === "/catalog" ? "/" : "";
  return `${base}${path}${suffix}`;
}

export const CONTACTS: { email: string | null; phone: string | null; showroom: string | null } = {
  email: null,
  phone: null,
  showroom: null,
};

export function assetPath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
