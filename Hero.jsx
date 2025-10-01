import React from "react";
import {
  FaEnvelope,
  FaDownload,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaLaptopCode,
  FaChartBar,
  FaWhatsapp
} from "react-icons/fa";
// import { SiReact, SiCss3, SiJavascript, siHtml5 } from "react-icons/si";
import heroIMG from "../assets/IMG_3839.PNG";
import { FaWhiskeyGlass } from "react-icons/fa6";
// import { useState } from "react";

const Hero = () => {

 


  
  return (
    <section id="home" className="py-20 bg-white">
      <div className="justify-center max-w-7xl mx-auto px-6 grid grid-cols-1  mb-20 md:grid-cols-2   gap-30">
        <div className=" max-w-xl sapce-y-4 ">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900  mb-2   ">
            hi i'm Ayodabo <br /> John
          </h1>
          <h2 className="text-xl md:text-2xl font-mediium mb-5 ">
            frontend developer
          </h2>

          <p className="text-gray-600 leading-relaxed  mb-5  text-sm ">
            i build modern responsive web apps with clean ui and smooth ux
            blending design and code to create smooth,engaging websites.Whether
            it's buildimg interactive UIs or optimizing performance,i aim to
            dekiver digital experience that feels effortless to use
          </p>

          <div className="flex items-center gap-4 mb-5 ">
            <p>follow me on</p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/john-ayodabo-9866332b1" target="_blank" rel="noreferrer" className="text-white bg-gray-900 p-2 rounded-full">
                <FaLinkedin />
              </a>
              <a href="https://github.com/ayodabojois-coder" target="_blank" rel="noreferrer" className="text-white bg-gray-900 p-2 rounded-full">
                <FaGithub />
              </a>
              <a href="https://wa.me/2348125543774" target="_blank" rel="noreferrer" className="text-white  bg-gray-900 p-2 rounded-full">
                <FaWhatsapp />
              </a>
            </div>
          </div>
          <div className="flex gap-4 ">
            <a
              href="#"
              className="px-6 py-3 bg-gray-900 text-white rounded-lg shadow flex items-center gap-2 "
            >
              <FaEnvelope />
              Explore Projects
            </a>
            <a
              href="#"
              className="px-6 py-3 border-gray-900 text- rounded-lg shadow  flex items-center gap-2 "
            >
              <FaDownload />
              Download My Cv
            </a>
          </div>
        </div>
        <div className="md: mt-0 relative py-15 w-64 h-64 flex justify-center md:mx-auto ">
          <img
            src={heroIMG}
            alt="hero"
            className="rounded-full border-8 border-white object-cover w-64 h-64 shadow-lg ml-o"
          />
          <div className="block sm:hidden lg:block">
            <span className="absolute top-0 left-0 -translate-x-5  text-white bg-gray-900 translate-y-10 shadow-md p-5 rounded-full ">
              <FaHtml5 />
            </span>
            <span className="absolute top-1/2 text-white bg-gray-900 left-0 -translate-x-10 translate-y-35 p-5 rounded-full shadow-md">
              <FaCss3Alt />
            </span>
            <span className="absolute top-1/2 text-white right-0 translate-x-10 -translate-y-20 shadow-md p-5 rounded-full bg-gray-900">
              <FaJs />
            </span>
            <span className="absolute -bottom-5  text-white bg-gray-900 left-1/2 translate-x-30 translate-y-6 shadow-md rounded-full p-5">
              <FaReact />
            </span>
          </div>
        </div>
       </div>
      <div className="px-6 max-w-7xl mx-auto mt-10">
        <p className="text-lg font-semibold text-gray-900 flex gap-2 items-center"> <span><FaChartBar /></span>Quick Stats</p>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6 max-w-4xl mx-auto">
          <div className="bg-white border rounded-lg p-4 flex flex-col items-center gap-2">
            <div className="bg-gray-800/60 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">3+</div>
            <p className="text-xl font-bold">Years</p>
            <p className="text-sm text-gray-300">Experience</p>
          </div>

          <div className="bg-white border rounded-lg p-4 flex flex-col items-center gap-2">
            <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl"><FaJs /></div>
            <p className="text-xl font-bold">JavaScript</p>
            <p className="text-sm text-gray-600">Main Language</p>
          </div>

          <div className="bg-white border rounded-lg p-4 flex flex-col items-center gap-2">
            <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl"><FaLaptopCode /></div>
            <p className="text-xl font-bold">2</p>
            <p className="text-sm text-gray-600">Projects</p>
          </div>

          <div className="bg-white border rounded-lg p-4 flex flex-col items-center gap-2">
            <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl">GPA</div>
            <p className="text-xl font-bold">3.2/4.0</p>
            <p className="text-sm text-gray-600">GPA</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
