import React from "react";
import { Button } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

// Import project images from src/assets/images
import adminDashboard from "../assets/images/admin-dashboard.png";
import travelYari from "../assets/images/travel-yari.png";
import reactPortfolio from "../assets/images/react-portfolio.png";

const Projects = () => {
  const projects = [
    {
      title: "Admin Dashboard",
      description:
        "Responsive dashboard with users, products, orders, search and pagination.",
      tech: "React.js, Tailwind CSS, REST API",
      image: adminDashboard,
      hoverColor: "hover:bg-purple-50 hover:border-purple-300",
      numberColor: "group-hover:text-purple-600",
      accentColor: "group-hover:text-purple-700",
      buttonColor: "#9333ea",
      demoLink: "https://pranitaghatol.github.io/Admin_Dashboard/",
      githubLink: "https://github.com/pranitaghatol/Admin_Dashboard",
    },
    {
      title: "Travel Yari",
      description:
        "Responsive travel website featuring beautiful destinations, image carousel and an attractive user interface.",
      tech: "HTML, CSS, JavaScript, Bootstrap",
      image: travelYari,
      hoverColor: "hover:bg-pink-50 hover:border-pink-300",
      numberColor: "group-hover:text-pink-600",
      accentColor: "group-hover:text-pink-700",
      buttonColor: "#db2777",
      demoLink: "https://pranitaghatol.github.io/Travel_Yari/",
      githubLink: "https://github.com/pranitaghatol/Travel_Yari",
    },
    {
      title: "React Developer Portfolio",
      description:
        "Personal portfolio to showcase frontend skills, projects and experience.",
      tech: "React.js, Tailwind CSS, Material UI",
      image: reactPortfolio,
      hoverColor: "hover:bg-emerald-50 hover:border-emerald-300",
      numberColor: "group-hover:text-emerald-600",
      accentColor: "group-hover:text-emerald-700",
      buttonColor: "#059669",
      demoLink: "https://pranitaghatol.github.io/Pranita-Portfolio/",
      githubLink: "https://github.com/pranitaghatol/Pranita-Portfolio",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-emerald-50/40 py-14 sm:py-14 px-4 sm:px-6 "
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 pt-3">
          My Projects
        </h2>

        <div className="w-35 h-1 bg-blue-600 mx-auto mt-3 rounded-full" />

        <p className="text-gray-500 text-sm text-center mt-3">
          Some of my recent development works
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group flex flex-col h-full
                bg-white border border-gray-200
                rounded-xl p-3 sm:p-4
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-2
                ${project.hoverColor}
                transition-all duration-500 ease-in-out`}
            >
              {/* Project Image / Number */}
              <div
                className="h-28 sm:h-32
                  bg-gray-50 rounded-lg
                  overflow-hidden
                  flex items-center justify-center"
              >
                {project.image ? (
                  // <img
                  //   src={project.image}
                  //   alt={`${project.title} project screenshot`}
                  //   className="w-full h-full
                  //     group-hover:scale-110
                  //     transition-transform duration-500"
                  // />
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover object-center
    group-hover:scale-110
    transition-transform duration-500"
                    onError={(e) => {
                      console.error("Image not found:", e.target.src);
                      e.target.style.display = "none";
                    }}
                  />
                ) : (
                  <span
                    className={`text-4xl font-bold text-gray-400
                      ${project.numberColor}
                      transition-colors duration-300`}
                  >
                    0{index + 1}
                  </span>
                )}
              </div>

              {/* Project Title */}
              <h3
                className={`text-base sm:text-lg font-bold mt-3
                  text-gray-900
                  ${project.accentColor}
                  transition-colors duration-300`}
              >
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-6 flex-grow">
                {project.description}
              </p>

              {/* Technologies */}
              <p
                className={`text-xs sm:text-sm font-semibold text-blue-600 mt-3
                  ${project.accentColor}
                  transition-colors duration-300`}
              >
                {project.tech}
              </p>

              {/* Buttons */}
              <div className="flex gap-2 mt-4">
                <Button
                  fullWidth
                  component="a"
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  variant="outlined"
                  startIcon={<GitHubIcon />}
                  sx={{
                    textTransform: "none",
                    borderRadius: "7px",
                    fontWeight: 600,
                    fontSize: "12px",
                    minWidth: 0,
                    borderColor: "#d1d5db",
                    color: "#374151",
                    "&:hover": {
                      borderColor: project.buttonColor,
                      color: project.buttonColor,
                      backgroundColor: "#ffffff",
                    },
                  }}
                >
                  GitHub
                </Button>

                <Button
                  fullWidth
                  component="a"
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  variant="contained"
                  startIcon={<OpenInNewIcon />}
                  sx={{
                    textTransform: "none",
                    borderRadius: "7px",
                    fontWeight: 600,
                    fontSize: "12px",
                    minWidth: 0,
                    backgroundColor: project.buttonColor,
                    color: "#ffffff",
                    boxShadow: "none",
                    "&:hover": {
                      filter: "brightness(0.9)",
                      backgroundColor: project.buttonColor,
                    },
                  }}
                >
                  View Project
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
