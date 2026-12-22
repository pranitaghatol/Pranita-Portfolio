import React, { useState } from "react";
import { Button, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = ["Home", "About", "Skills", "Projects", "Contact"];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      {/* NAVBAR CONTAINER */}
      <div className="max-w-[1080px] mx-auto w-full px-4 sm:px-5 py-3 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* LOGO */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl sm:text-2xl font-bold text-teal-700 hover:text-emerald-600 transition-all duration-300 md:justify-self-start"
        >
          Pranita Ghatol
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center justify-center gap-5 lg:gap-7">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-gray-700 font-medium hover:text-teal-600 transition-all duration-300 group"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* HIRE ME BUTTON */}
        <div className="hidden md:block md:justify-self-end md:ml-5">
          <Button
            variant="contained"
            href="#contact"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              px: 3,
              fontWeight: 600,
              backgroundColor: "#0f766e",
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "#059669",
                transform: "translateY(-2px)",
                boxShadow: "0 6px 15px rgba(15, 118, 110, 0.3)",
              },
            }}
          >
            Hire Me
          </Button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <IconButton
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            sx={{ color: "#0f766e" }}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-96 opacity-100 border-t border-gray-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4 py-6 bg-white">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
              className="text-gray-700 font-medium px-6 py-2 rounded-lg hover:text-teal-600 hover:bg-teal-50 transition-all duration-300"
            >
              {item}
            </a>
          ))}

          <Button
            variant="contained"
            href="#contact"
            onClick={closeMenu}
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              px: 4,
              fontWeight: 600,
              backgroundColor: "#0f766e",
              "&:hover": {
                backgroundColor: "#059669",
              },
            }}
          >
            Hire Me
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
