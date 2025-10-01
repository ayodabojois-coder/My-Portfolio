// import React, { useEffect, useState } from "react";
import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaBriefcase,
  FaTools,
  FaQuoteRight,
  FaEnvelope,
  FaLaptopCode,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <nav
      id="navbar"
      className="fixed top-0  left-0 w-full bg-white shadow-md z-10 justify-between px-10 py-4 flex items-center"
    >
      <a href className="flex item-center gap-2 font-semibold text-lg">
        <FaLaptopCode className="text-2xl text-gray-600" />
        My Portfolio
      </a>
      <div>
        <ul className=" hidden flex items-center gap-6  text-gray-900 font-medium md:flex ">
          <li>
            <a
              href="#home"
              className="flex  items-center gap-2 hover:text-white transition "
            >
              <FaHome />
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="flex  items-center gap-2 hover:text-white transition "
            >
              <FaUser />
              About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="flex  items-center gap-2 hover:text-white transition "
            >
              <FaTools />
              Project
            </a>
          </li>
          <li>
            <a
              href="#testimonia"
              className="flex  items-center gap-2 hover:text-white transition "
            >
              <FaQuoteRight />
              Testimonia
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="flex  items-center gap-2 hover:text-white transition "
            >
              <FaEnvelope />
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
