import React from 'react'
import { FaEnvelope, FaFacebook, FaGithub, FaWhatsapp } from 'react-icons/fa'
import { FaAngleRight, FaLinkedin } from 'react-icons/fa6'

const Contact = () => {
  return (
    <section id='contact' className='mt-10 mx-auto max-w-6xl'>
        <h1 className='font-bold text-3xl text-center '>contact Me </h1>
        <p className='text-center font-semibold text-sm text-gray-600'>Reach out via forms,social media ,or support platform </p>
        <button className='text-center text-white  flex gap-2 items-center rounded-md py-2 mx-auto mt-5 font-semibold bg-gray-900 px-3 mb-5'><FaEnvelope />Contact Me</button>
        <div className='grid md:grid-cols-2 gap-8'>
            <div className='space-y-4'>
                <div className='flex items-center gap-4 mb-2 bg-white p-4 rounded-md shadow-md'>
                    <a href="https://wa.me/2348125543774"><FaWhatsapp size={30}/></a>
                    <div className='flex-1 min-w-0'>
                        <h1 className='truncate'>Whatapp</h1>
                        <p className="text-sm text-gray-600 truncate">Explore my code & projects</p>
                    </div>
                    <a href="https://wa.me/2348125543774"><FaAngleRight className='text-gray-400' /></a>
                </div>
                <div className='flex items-center gap-4 bg-white  mb-2 p-4 rounded-md shadow-md'>
                    <a href="https://github.com/ayodabojois-coder"><FaGithub size={30} /></a>
                    <div className='flex-1 min-w-0'>
                        <h1 className='truncate'>GitHub</h1>
                        <p className="text-sm text-gray-600 truncate">Explore my code & projects</p>
                    </div>
                    <a href="https://github.com/ayodabojois-coder"><FaAngleRight className='text-gray-400' /></a>
                </div>
                <div className='flex items-center gap-4 bg-white p-4 mb-2 rounded-md shadow-md'>
                   <a href="https://www.linkedin.com/in/john-ayodabo-9866332b1"><FaLinkedin size={30} className='text-gray-400' /> </a>
                    <div className='flex-1 min-w-0'>
                        <h1 className='truncate'>LinkedIn</h1>
                        <p className="text-sm text-gray-600 truncate">Explore my code & projects</p>
                    </div>
                    <a href="https://www.linkedin.com/in/john-ayodabo-9866332b1"><FaAngleRight className='text-gray-400' /> </a>
                </div>
                
            </div>
            <div className='bg-white p-2 rounded-md shadow-md'>
                <h1 className='flex items-center gap-2 text-gray-900 font-semibold mb-5'> <FaEnvelope />send me a Message</h1>

                <form className='space-y-4'>
                    <div className='grid sm:grid-cols-2 gap-4'>
                        <input type="text" placeholder='Your Name' className='w-full p-2 placeholder:text-sm rounded-md border border-gray-200' />
                        <input type="email" placeholder='Your Email' className='w-full p-2 placeholder:text-sm rounded-md border border-gray-200' />
                    </div>
                    <textarea placeholder='Your Message' rows={5} className='w-full p-2 mb-2 placeholder:text-sm rounded-md border border-gray-200' />
                    <button className="w-full  bg-gray-900 text-white py-2 rounded-lg shadow">send</button>
                </form>
            </div>
        </div>
    </section>
  )
  
}

export default Contact