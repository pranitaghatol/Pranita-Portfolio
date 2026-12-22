import React from "react";
import { Button } from "@mui/material";
import profile from "../assets/profile.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-teal-50 px-4 sm:px-6 lg:px-8 pt-24 pb-10"
    >
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-center">
        {/* LEFT CONTENT */}
        <div className="text-center md:text-left order-2 md:order-1">
          <p className="text-blue-600 font-semibold text-xs sm:text-sm mb-2 tracking-wider">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
            Hi, <br />
            I'm Pranita Ghatol
          </h1>

          <h2 className="text-lg sm:text-xl lg:text-2xl text-blue-600 font-semibold mt-3">
            React Frontend Developer
          </h2>

          <p className="text-gray-600 text-sm sm:text-sm lg:text-base mt-4 leading-6 max-w-lg mx-auto md:mx-0">
            I create responsive, interactive and user-friendly web applications
            using React.js, JavaScript, HTML, CSS, Bootstrap, Tailwind CSS and
            Material UI.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-6">
            {/* VIEW MY WORK - BLUE TO PINK */}
            <Button
              variant="contained"
              href="#projects"
              sx={{
                textTransform: "none",
                padding: "10px 24px",
                borderRadius: "30px",
                fontWeight: 700,
                fontSize: "14px",
                color: "#ffffff",
                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                boxShadow: "0 5px 15px rgba(37, 99, 235, 0.25)",
                transition: "all 0.35s ease",
                "&:hover": {
                  background: "linear-gradient(135deg, #ec4899, #f97316)",
                  transform: "translateY(-5px)",
                  boxShadow: "0 10px 25px rgba(236, 72, 153, 0.4)",
                },
              }}
            >
              View My Work →
            </Button>

            {/* CONTACT ME - GREEN TO CYAN */}
            <Button
              variant="outlined"
              href="#contact"
              sx={{
                textTransform: "none",
                padding: "10px 24px",
                borderRadius: "30px",
                fontWeight: 700,
                fontSize: "14px",
                color: "#0891b2",
                border: "2px solid #06b6d4",
                background: "#ffffff",
                transition: "all 0.35s ease",
                "&:hover": {
                  color: "#ffffff",
                  borderColor: "#10b981",
                  background: "linear-gradient(135deg, #10b981, #06b6d4)",
                  transform: "translateY(-5px) scale(1.04)",
                  boxShadow: "0 10px 25px rgba(16, 185, 129, 0.4)",
                },
              }}
            >
              Contact Me ✉
            </Button>
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="flex justify-center items-center order-1 md:order-2">
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-60 md:h-60 lg:w-72 lg:h-72">
            <div className="absolute inset-0 rounded-full bg-blue-200 blur-2xl opacity-40"></div>

            <img
              src={profile}
              alt="Pranita Ghatol - React Frontend Developer"
              className="relative w-full h-full rounded-full object-cover border-4 sm:border-6 border-white shadow-2xl"
              style={{ objectPosition: "center 35%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
