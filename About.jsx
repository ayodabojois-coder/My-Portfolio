
import {
  FaUser,
  FaLightbulb,
  FaPhone,
  FaGraduationCap,
  FaInfoCircle,
  FaEnvelope,
  FaBullseye,
  FaMapMarkerAlt,
  FaPhoneAlt,
  
  FaUniversity,
  FaCalendar
} from "react-icons/fa";
import aboutIMG from "../assets/IMG_3839.PNG";
import { FaDownload } from "react-icons/fa6";
import { useState} from "react"

const About = () => {

 const [showModal ,setShowModal] = useState (false)


  return (
    <section id="about" className="max-w-7xl relative mx-auto px-16 py-16">
      <div className="mb-10">
        <h2 className="mx-auto text-center max-w-4xl px-6 text-3xl text-gray-900 font-bold">
          About Me
        </h2>
        <p className="text-gray-600 mx-auto mt-3  text-sm text-center mb-10">
          Discover My Journey passion and the story behind my work
        </p>
      </div>
      <div className="grid  md:grid-cols-2 ">
        <div>
          <img
            src={aboutIMG}
            alt="about me"
            className="rounded-lg shadow-lg w-100"
          />
        </div>
        <div className="">
          <div className="grid sm:grid-cols-2 py-5">
            <div className=" items-center bg-white p-6 rounded-lg">
              <h1 className="flex gap-2 text-lg font-semibold text-gray-900 items-center">
                <span className="text-white bg-gray-900 p-2 rounded-full">
                  <FaInfoCircle />
                </span>
                Who Am i
              </h1>
              <p className="text-gray-600 text-sm mt-2 ">
                i'm a frontend developer with 3+ years of experience building
                modern responsive web applications with a background in
                information technology and a passion for creating engaging user
                experiences
              </p>
            </div>
            <div className=" items-center bg-white p-6 rounded-lg">
              <h1 className="flex gap-2 text-lg font-semibold text-gray-900 items-center">
                <span className="text-white bg-gray-900 p-2 rounded-full">
                  <FaInfoCircle />
                </span>
                My Apporach
              </h1>
              <p className="text-gray-600 text-sm mt-2 ">
                i'm a frontend developer with 3+ years of experience building
                modern responsive web applications with a background in
                information technology and a passion for creating engaging user
                experiences
              </p>
            </div>
          </div>

          <div>
            <h1 className="text-gray-900 text-lg items-center gap-2 font-semibold mb-4 flex pl-5 ">
              <span className=" ">
                <FaInfoCircle />
              </span>
              Personal info
            </h1>
            <div className="grid sm:grid-cols-2">
              <div className="pl-5 ">
                <ul>
                  <li className="flex items-center gap-2 py-2 text-bold"><span className="text-white bg-gray-900 p-2 rounded-full "><FaUser /></span> Name : <span className="text-sm text-gray-600">Ayodabo John</span></li>
                  <li className="flex items-center gap-2 py-2"><span className="text-white bg-gray-900 p-2 rounded-full "><FaMapMarkerAlt /></span> Place of Birth : <span className="text-sm text-gray-600">Ilorin Nigeria</span> </li>
                  <li className="flex items-center gap-2 py-2"><span className="text-white bg-gray-900 p-2 rounded-full "><FaPhone /></span> Phone : <span className="text-sm text-gray-600 ">+234 81 255 43 774</span> </li>
                  <li className="flex items-center gap-2  py-2"><span className="text-white bg-gray-900 p-2 rounded-full "><FaEnvelope /></span> Email : <span className="text-sm text-gray-600">ayodabojois@gmail.com</span> </li>
                </ul>
              </div>

             
            </div>
          </div>
          <button
           onClick={()=> setShowModal(true)}
          className="flex gap-2 items-center  text-gray-900 px-2 rounded-md  ml-5 hover:bg-gray-900 hover:text-white mt-10 bg-white border border-gray-900 py-2 font-semibold"> <FaDownload />Download My Resume</button>
          </div>
      </div>


      {showModal && (
        <div className="absolute inset-20 top-150 z-50  flex items-center  justify-center">
          <div className="absolute inset-0" onClick={()=>setShowModal(false)}></div>
          <div className="relative z-50 bg-white rounded-xl shadow-2xl w-full max-w-lg md:max-w-2xl p-10 mx-4">
            <h3 className="text-2xl font-bold mb-2 text-center">Not Available Yet</h3>
            <p className="text-sm text-center mb-4">My resume is still in progress — contact me for details.</p>
            <div className="flex justify-center">
              <button onClick={()=>setShowModal(false)} className="px-4 py-2 bg-gray-900 text-white rounded-md">Alright</button>
            </div>
          </div>
        </div>
      )}


      
    </section>
  );
};

export default About;
