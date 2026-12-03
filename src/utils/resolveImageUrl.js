export const resolveImageUrl = (img) => {
  if (!img) return "";
  if (/^https?:\/\//i.test(img)) return img;

  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  const cleanPath = img.replace(/^\.\/+/, "").replace(/^\/+/, "");

  return `${cleanBase}${cleanPath}`;
};