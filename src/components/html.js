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

  return markup.replace(/\b(?:href|src|poster|action)=["']\/(?!\/)/gi, (attribute) => {
    return attribute.slice(0, -1) + siteBaseUrl;
  });
}

export function stripSiteBase(pathname) {
  if (siteBaseUrl === "/") return pathname;

  const basePath = siteBaseUrl.replace(/\/$/, "");
  if (pathname === basePath) return "/";
  return pathname.startsWith(basePath + "/") ? pathname.slice(basePath.length) : pathname;
}
