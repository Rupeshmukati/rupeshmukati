const PROJECT_UPLOADS_PATH = "/uploads/projects/";
const LIGHT_LOGO_URLS = /civom\.co\.in|vkggroup\.in/i;
const LIGHT_LOGO_NAMES = /white|light|inverse|negative/i;

export function getProjectImageUrl(image) {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  return PROJECT_UPLOADS_PATH + image;
}

export function isProjectLogo(image) {
  return /logo|favicon|icon|32x32|apple-touch/i.test(image || "");
}

export function getProjectImageBackground(image, preference = "auto") {
  if (preference === "dark") return "bg-[#050b16]";
  if (preference === "light") return "bg-slate-50";
  if (!isProjectLogo(image)) {
    return "bg-gradient-to-br from-[#102b46] to-[#0A192F]";
  }
  if (LIGHT_LOGO_NAMES.test(image || "") || LIGHT_LOGO_URLS.test(image || "")) {
    return "bg-[#050b16]";
  }
  return "bg-slate-50";
}
