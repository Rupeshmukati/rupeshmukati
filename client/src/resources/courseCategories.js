export const courseCategories = [
  "Frontend Development",
  "Backend Development",
  "Web Foundations",
];

export function getCourseCategory(course) {
  if (course.category) return course.category;

  const title = course.title.toLowerCase();
  if (title.includes("html") || title.includes("css") || title.includes("bootstrap")) {
    return "Web Foundations";
  }
  if (title.includes("node")) return "Backend Development";
  if (title.includes("react")) return "Frontend Development";

  return "Web Foundations";
}

export function getCourseCover(category) {
  const covers = {
    "Frontend Development": "/courses/frontend-development.svg",
    "Backend Development": "/courses/backend-development.svg",
    "Web Foundations": "/courses/web-foundations.svg",
  };

  return covers[category] || covers["Web Foundations"];
}
