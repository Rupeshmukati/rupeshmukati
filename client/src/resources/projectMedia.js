const PROJECT_UPLOADS_PATH = "/uploads/projects/";

export function getProjectImageUrl(image) {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  return PROJECT_UPLOADS_PATH + image;
}

export function isProjectLogo(image) {
  return /logo|favicon|icon|32x32|apple-touch/i.test(image || "");
}
