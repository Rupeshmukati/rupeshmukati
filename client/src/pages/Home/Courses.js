import React, { useState } from "react";
import SectionTitle from "../../components/SectionTitle";
import { completedCourses } from "../../resources/completedCourses";

function Courses() {
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const selectedCourse = completedCourses[selectedItemIndex];

  const CourseImage = (
    <img
      src={selectedCourse.image}
      alt={selectedCourse.title}
      className="w-full max-w-[300px] rounded object-cover"
    />
  );

  return (
    <section
      className="course_section"
      id="courses"
      aria-labelledby="courses-title"
    >
      <SectionTitle title="Courses I’ve Completed" id="courses-title" />
      <p className="mb-6 max-w-3xl text-sm leading-6 text-white/70 sm:text-base">
        A selection of courses I’ve completed in AI engineering, workflow
        automation, and AI-powered application development.
      </p>

      <div className="flex flex-col md:flex-row sm:pb-10 gap-6 md:gap-10">
        <nav
          className="flex md:flex-col gap-2 md:gap-3 w-full md:w-1/4 sm:border-l sm:border-[#135e4c82] flex-wrap"
          aria-label="Course list"
        >
          {completedCourses.map((course, index) => (
            <button
              key={course.tabTitle}
              onClick={() => setSelectedItemIndex(index)}
              className={`text-base sm:text-lg px-4 py-1 mb-0 sm:py-2 transition
                  ${
                    selectedItemIndex === index
                      ? "text-tertiary border-l-4 border-tertiary bg-[#1a7f5a5f] sm:-ml-[2px] -ml-[0px] text-left"
                      : "text-white sm:border-0 border-l-4 border-white sm:bg-[transparent] bg-[#000] text-left"
                  }`}
              aria-current={selectedItemIndex === index ? "true" : "false"}
            >
                  {course.tabTitle}
            </button>
          ))}
        </nav>

        <div className="flex flex-col md:flex-row sm:pb-10 sm:pt-0 pt-0 pb-10 gap-3 md:gap-10 md:items-center justify-center w-full md:w-3/4">
          {CourseImage}

          <div className="flex flex-col gap-1 md:gap-2 w-full mt-2 md:mt-0 sm:w-2/2 px-2 sm:px-0">
            <h2 className="text-xl sm:text-2xl text-secondary font-semibold mb-0">
              {selectedCourse.title}
            </h2>
            <p className="mb-1 text-sm font-medium text-tertiary">
                  {selectedCourse.category}
            </p>

            {selectedCourse.description && (
              <p className="max-w-[600px] text-white text-sm sm:text-base leading-relaxed mb-0">
                {selectedCourse.description}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Courses;
