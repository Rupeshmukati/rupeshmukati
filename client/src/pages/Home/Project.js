import React, { useMemo, useState } from "react";
import SectionTitle from "../../components/SectionTitle";
import { useSelector } from "react-redux";
import {
  DEFAULT_PROJECT_CATEGORY,
  projectCategories,
} from "../../resources/projectCategories";
import {
  getProjectImageBackground,
  getProjectImageUrl,
  isProjectLogo,
} from "../../resources/projectMedia";

const PROJECTS_PER_PAGE = 9;
const ALL_CATEGORIES = "All";

const categoryIcons = {
  "Real Estate": "ri-building-2-line",
  Education: "ri-graduation-cap-line",
  Healthcare: "ri-heart-pulse-line",
  "E-commerce & Retail": "ri-shopping-bag-3-line",
  "Hospitality & Food": "ri-restaurant-line",
  "Technology & Digital": "ri-cpu-line",
  "Industrial & Manufacturing": "ri-settings-3-line",
  "Sports & Fitness": "ri-football-line",
  "Professional Services": "ri-briefcase-3-line",
  "Creative & Media": "ri-palette-line",
  "Government & Community": "ri-community-line",
  "Business & Services": "ri-building-line",
};

function ProjectThumbnail({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = getProjectImageUrl(project.image);
  const isLogo = isProjectLogo(project.image);
  const imageClassName = isLogo
    ? "h-full w-full object-contain p-8"
    : "h-full w-full object-contain p-3";
  const thumbnailBackground = getProjectImageBackground(
    project.image,
    project.imageBackground,
  );

  return (
    <div
      className={`flex h-40 items-center justify-center overflow-hidden border-b border-white/10 ${thumbnailBackground}`}
    >
      {imageUrl && !imageFailed ? (
        <img
          src={imageUrl}
          alt={`${project.title} website`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className={imageClassName}
        />
      ) : (
        <div className="flex flex-col items-center gap-2 text-tertiary">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-tertiary/40 bg-tertiary/10 text-2xl">
            <i
              className={categoryIcons[project.category] || "ri-global-line"}
              aria-hidden="true"
            ></i>
          </span>
          <span className="text-xs font-medium">
            {project.category || "Project"}
          </span>
        </div>
      )}
    </div>
  );
}

function Project() {
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
  const [currentPage, setCurrentPage] = useState(1);
  const { portfolioData } = useSelector((state) => state.root);
  const { project = [] } = portfolioData || {};

  const categoriesWithProjects = useMemo(
    () =>
      projectCategories.filter((category) =>
        project.some(
          (item) =>
            (item.category || DEFAULT_PROJECT_CATEGORY) === category,
        ),
      ),
    [project],
  );
  const filteredProjects = useMemo(
    () =>
      selectedCategory === ALL_CATEGORIES
        ? project
        : project.filter(
            (item) =>
              (item.category || DEFAULT_PROJECT_CATEGORY) === selectedCategory,
          ),
    [project, selectedCategory],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const firstIndex = (safeCurrentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = filteredProjects.slice(
    firstIndex,
    firstIndex + PROJECTS_PER_PAGE,
  );

  const changePage = (page) => {
    setCurrentPage(page);
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!project.length) return null;

  return (
    <section
      className="project_section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <SectionTitle title="My Projects" id="projects-title" />

      <div className="pb-10 sm:pb-14">
        <div className="mb-6">
          <div
            role="group"
            aria-label="Filter projects by industry"
            className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {[ALL_CATEGORIES, ...categoriesWithProjects].map((category) => {
              const isSelected = selectedCategory === category;
              const categoryCount =
                category === ALL_CATEGORIES
                  ? project.length
                  : project.filter(
                      (item) =>
                        (item.category || DEFAULT_PROJECT_CATEGORY) === category,
                    ).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex min-h-10 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-sm transition ${
                    isSelected
                      ? "border-tertiary bg-tertiary text-primary"
                      : "border-white/15 bg-white/[0.04] text-white hover:border-tertiary/60 hover:text-tertiary"
                  }`}
                >
                  {category}
                  <span
                    className={`text-xs ${
                      isSelected ? "text-primary/70" : "text-white/50"
                    }`}
                  >
                    {categoryCount}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-sm text-white/70" aria-live="polite">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
            {selectedCategory !== ALL_CATEGORIES
              ? ` in ${selectedCategory}`
              : ""}
          </p>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((item) => (
              <article
                key={item._id || item.title}
                className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-tertiary/50 hover:bg-white/[0.07] hover:shadow-[0_16px_40px_rgba(0,0,0,0.22)]"
              >
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    aria-label={`Visit ${item.title} (opens in a new tab)`}
                  >
                    <ProjectThumbnail project={item} />
                  </a>
                ) : (
                  <ProjectThumbnail project={item} />
                )}

                <div className="flex min-h-[220px] flex-col p-5">
                  <span className="mb-2 inline-flex w-fit rounded-full border border-tertiary/25 px-2.5 py-1 text-[11px] text-tertiary">
                    {item.category || DEFAULT_PROJECT_CATEGORY}
                  </span>
                  <h3 className="mb-2 text-base font-semibold leading-snug text-secondary">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mb-4 line-clamp-3 text-sm leading-6 text-white/75">
                      {item.description}
                    </p>
                  )}
                  {item.technologies?.some((technology) => technology.trim()) ? (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {item.technologies
                        .filter((technology) => technology.trim())
                        .map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-tertiary/25 px-2.5 py-1 text-[11px] text-tertiary"
                          >
                            {technology}
                          </span>
                        ))}
                    </div>
                  ) : (
                    <p className="mb-4 text-xs text-white/50">
                      Technology stack not specified
                    </p>
                  )}
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 self-start text-sm font-semibold text-tertiary transition hover:text-white"
                    >
                      View project
                      <i className="ri-arrow-right-up-line" aria-hidden="true"></i>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-white/20 py-12 text-center text-white/70">
            No projects in this category yet.
          </div>
        )}

        {filteredProjects.length > PROJECTS_PER_PAGE && (
          <nav
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
            aria-label="Project pagination"
          >
            <button
              type="button"
              onClick={() => changePage(Math.max(1, safeCurrentPage - 1))}
              disabled={safeCurrentPage === 1}
              className="h-10 rounded-lg border border-white/15 px-3 text-sm text-white transition hover:border-tertiary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1)
              .filter(
                (page) =>
                  page === 1 ||
                  page === totalPages ||
                  Math.abs(page - safeCurrentPage) <= 1,
              )
              .map((page, index, pages) => (
                <React.Fragment key={page}>
                  {index > 0 && page - pages[index - 1] > 1 && (
                    <span className="px-1 text-white/50">…</span>
                  )}
                  <button
                    type="button"
                    onClick={() => changePage(page)}
                    aria-current={page === safeCurrentPage ? "page" : undefined}
                    className={`h-10 min-w-10 rounded-lg border px-3 text-sm transition ${
                      page === safeCurrentPage
                        ? "border-tertiary bg-tertiary text-primary"
                        : "border-white/15 text-white hover:border-tertiary"
                    }`}
                  >
                    {page}
                  </button>
                </React.Fragment>
              ))}

            <button
              type="button"
              onClick={() =>
                changePage(Math.min(totalPages, safeCurrentPage + 1))
              }
              disabled={safeCurrentPage === totalPages}
              className="h-10 rounded-lg border border-white/15 px-3 text-sm text-white transition hover:border-tertiary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}

export default Project;
