import React from 'react'
import { FaEnvelope, FaProjectDiagram, FaTools, FaWhatsapp } from 'react-icons/fa'
import { FaLaptopCode, FaPaperPlane,FaGithub,FaInstagram,FaLinkedin,FaFacebook } from 'react-icons/fa6'

const Footer = () => {
  return (
    <section className=' mt-20'>
        <div className='grid md:grid-cols-4 gap-8 w-full  mx-auto max-w-7xl px-16 py-10 '>
            <div>
                <h1 className='flex items-center gap-2 font-bold '><span><FaLaptopCode /></span>Ayodabo John</h1>
                <p className='"text-gray-600 leading-relaxed  mb-5  text-sm '>
                    i build modern responsive web apps with clean ui and smooth ux
                blending design and code to create smooth,engaging websites.Whether
                it's buildimg interactive UIs or optimizing performance,i aim to
                dekiver digital experience that feels effortless to use
                </p>
            </div>
            <div>
                <h1 className='font-bold  flex items-center gap-2'> <FaPaperPlane size={12} />Navigation</h1>
                <ul>
                    <li className='text-sm  hover:text-blue-500 text-gray-600 my-2'>Home</li>
                    <li className='text-sm hover:text-blue-500 text-gray-600 my-2'>About</li>
                    <li className='text-sm  hover:text-blue-500 text-gray-600 my-2'>Portfolio</li>
                    <li className='text-sm  hover:text-blue-500 text-gray-600 my-2'>Testimonial</li>
                    <li className='text-sm  hover:text-blue-500 text-gray-600 my-2'>Contact</li>
                </ul>
            </div>
            <div>
                <h1 className='flex items-center gap-2 font-bold mb-2 '><span><FaProjectDiagram  size={12}/></span> Find Me Online </h1>
                <div className='flex gap-4' >
                    <a href="https://www.linkedin.com/in/john-ayodabo-9866332b1" className="text-white bg-gray-900 p-2 rounded-full">
                    <FaLinkedin />
                    </a>
                    <a href="https://github.com/ayodabojois-coder" className="text-white bg-gray-900 p-2 rounded-full">
                    <FaGithub />
                    </a>
                    <a href="#" className="text-white bg-gray-900 p-2 rounded-full">
                    <FaInstagram />
                    </a>
                    <a href="https://wa.me/2348125543774" className="text-white bg-gray-900 p-2 rounded-full">
                    <FaWhatsapp />
                    </a>
                </div>
            </div>
            <div className=''>
                <h1 className='font-bold  flex items-center gap-2'> <FaEnvelope size={12} />Subscribe to Newletter</h1>
                <p>stay updated with my latest projects and articles</p>
                <input type="text" placeholder='Enter Your Email' className='w-full p-2 placeholder:text-sm rounded-md border border-gray-200' />
                <button className=" flex gap-2 text-white  bg-gray-900 px-10 font-semibold p-1 rounded-md  text-sm w-full mt-5"> <span><FaPaperPlane className="transform rotate-60" /></span>Subscribe</button>
            </div>
        </div>

        <div className='border-t-2  border-gray-200'>
            <div className='text-center text-sm text-gray-600 py-5'>&copy; 2024 Ayodabo John. All rights reserved.</div>
        </div>
    </section>
  )
}

export default Footer