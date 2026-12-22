import React from "react";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-950 via-teal-950 to-gray-950 px-4 py-3 text-white sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 sm:flex-row sm:gap-16">
        {/* LOGO */}
        <div className="text-center sm:text-left">
          <h2 className="text-lg font-bold text-teal-400 hover:text-emerald-300 transition duration-300">
            Pranita Ghatol
          </h2>
          <p className="text-[11px] text-gray-400">React Frontend Developer</p>
        </div>

        {/* COPYRIGHT */}
        <p className="text-center text-[11px] text-gray-400">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-teal-300">Pranita Ghatol</span>.
          All Rights Reserved.
        </p>

        {/* GO TO TOP */}
        <a
          href="#home"
          aria-label="Go to top"
          title="Go to top"
          className="group flex h-8 w-8 items-center justify-center rounded-full border border-teal-500/50 bg-teal-700 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-600"
        >
          <KeyboardArrowUpIcon fontSize="small" />
        </a>
      </div>

      {/* BOTTOM LINE */}
      <div className="mx-auto mt-3 max-w-6xl border-t border-teal-900/60 pt-2 text-center">
        <p className="text-[10px] text-gray-500">
          Designed & Developed with <span className="text-emerald-400">♥</span>{" "}
          using React.js
        </p>
      </div>
    </footer>
  );
};

export default Footer;
