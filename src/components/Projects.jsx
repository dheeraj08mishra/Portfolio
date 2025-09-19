import React from "react";
import BudgetWise from "../../src/utils/image/budgetwiseapp.png";

const Projects = () => {
  const projects = [
    {
      title: "BudgetWise",
      description:
        "An open-source app designed to help individuals manage their finances efficiently with insights, analytics, and recurring transactions.",
      image: BudgetWise,
      techStack: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Chart.js",
        "JWT",
        "RESTful API",
      ],
      liveLink: "https://www.budgetwiseapp.in/",
      githubLink: "https://github.com/dheeraj08mishra/budgetwise",
    },
  ];

  return (
    <div id="projects" className="py-12 bg-base-100">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">🚀 Featured Projects</h2>
        <p className="text-gray-500">
          A showcase of my recent work and experiments
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 place-items-center">
        {projects.map((project, index) => (
          <div
            key={index}
            className="card bg-base-200 w-96 shadow-md hover:shadow-xl transition"
          >
            {/* Image */}
            <figure className="px-6 pt-6">
              <img
                src={project.image}
                alt={project.title}
                className="rounded-xl object-cover h-48 w-full"
              />
            </figure>

            {/* Body */}
            <div className="card-body items-center text-center">
              <h2 className="card-title">{project.title}</h2>
              <p className="text-sm text-gray-600">{project.description}</p>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2 justify-center my-3">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="badge badge-info badge-outline badge-sm text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="card-actions mt-2">
                <button
                  onClick={() => window.open(project.liveLink, "_blank")}
                  className="btn btn-primary rounded-4xl btn-sm"
                >
                  Live Preview
                </button>
                <button
                  onClick={() => window.open(project.githubLink, "_blank")}
                  className="btn btn-secondary rounded-4xl  btn-sm"
                >
                  GitHub
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
