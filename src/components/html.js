export const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const siteBaseUrl = import.meta.env?.BASE_URL || "/";

export function prefixRootUrls(markup) {
  if (siteBaseUrl === "/") return markup;

  const basePath = siteBaseUrl.replace(/\/+$/, "");
  const basePrefix = `${basePath}/`;

  return markup.replace(
    /\b(href|src|poster|action)=(["'])\/(?!\/)([^"']*)\2/gi,
    (attribute, name, quote, path) => {
      const rootPath = `/${path}`;
      const alreadyPrefixed =
        rootPath === basePath ||
        rootPath.startsWith(basePrefix) ||
        rootPath.startsWith(`${basePath}?`) ||
        rootPath.startsWith(`${basePath}#`);

      return alreadyPrefixed
        ? attribute
        : `${name}=${quote}${basePath}${rootPath}${quote}`;
    },
  );
}

export function stripSiteBase(pathname) {
  if (siteBaseUrl === "/") return pathname;

  const basePath = siteBaseUrl.replace(/\/$/, "");
  if (pathname === basePath) return "/";
  return pathname.startsWith(basePath + "/") ? pathname.slice(basePath.length) : pathname;
}
