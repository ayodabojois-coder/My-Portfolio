import { FaComment,FaPlus, FaQuoteLeft,FaEnvelope ,FaAddressCard,FaBriefcase ,FaEdit,FaPaperPlane ,FaMousePointer, FaRegListAlt} from "react-icons/fa"
import { useState, useEffect } from "react"
import { BiTargetLock } from "react-icons/bi"


const Testimonial = () => {


     const [showForm,setShowForm] = useState(false)
    const [fullName,setFullName] = useState("")
    const [position,setPosition] = useState("")
    const [email,setEmail] = useState("")
    const [testimony,setTestimony] = useState("")    
       


     const submitTestimony = (e) =>{
        e.preventDefault();
        addTestimonial({fullName,position,email,testimony})
        setFullName("")
        setPosition("")
        setEmail("")
        setTestimony("")
     }

     const addTestimonial = (data) =>{
        setTestimonials(prev => [data, ...prev] )
        setShowForm(false)
        
     }

    

    const [testimonials,setTestimonials] = useState ([

        {fullName:"Alice Johnson",
            position:"Product Designer",
            testimony:"John delivered a polished portfolio and communicated clearly throughout the project. Highly recommended."
        },{
            fullName:"Michael Lee",
            position:"Frontend Engineer",
            testimony:"Worked with John on a tight deadline — the result was impressive and well documented."
        },
        {fullName:"Sara Connors",
            position:"Project Manager",
            testimony:"Reliable, detail-oriented, and a pleasure to collaborate with."
        },{fullName:"Alice Johnson",
            position:"Product Designer",
            testimony:"John delivered a polished portfolio and communicated clearly throughout the project. Highly recommended."
        },{
            fullName:"Michael Lee",
            position:"Frontend Engineer",
            testimony:"Worked with John on a tight deadline — the result was impressive and well documented."
        },
        {fullName:"Sara Connors",
            position:"Project Manager",
            testimony:"Reliable, detail-oriented, and a pleasure to collaborate with."
        }
    ])

    // load saved testimonials from localStorage on mount
    useEffect(()=>{
        try{
            const raw = localStorage.getItem('testimonials')
            if(raw){
                const parsed = JSON.parse(raw)
                if(Array.isArray(parsed)) setTestimonials(parsed)
            }
        }catch{
            // ignore
        }
    },[])

    // persist testimonials to localStorage whenever they change
    useEffect(()=>{
        try{
            localStorage.setItem('testimonials', JSON.stringify(testimonials))
        }catch{
            // ignore
        }
    },[testimonials])

  return (
    <section className='relative py-20 bg-gray-50' id='testimonials'>
        <div className="mb-10" >
                <h1 className='text-center text-4xl font-bold text-gray-900 mb-2'>what People say</h1>
            <p className='text-center text-sm text-gray-600'>voices From client,collaborators and friends who have experience my work</p>
        </div>

        <div className="max-w-200 mx-auto py-5 my-5 bg-white-50 shadow-md px-5 h-150 overflow-scroll">
            
                <div className=' flex justify-between mb-5 border-b-1 p-3'>
                    <p className="flex gap-2 items-center font-semibold"><span><FaRegListAlt /></span>Testimonials</p>
                    <p 
                    onClick={()=>setShowForm(true)}
                    className="flex gap-2 items-center  font-semibold text-white p-2 rounded-xl bg-gray-900"><span className="text-white"><FaPlus /></span>Add Testimonials</p>
            
            </div>

            {testimonials.map ((t,idx)=>(

                
            <div key={idx} className="bg-white shadow  rounded-lg mb-5  p-4">
                <FaQuoteLeft className="text-gray-200" />
                <p className="mt-2 text-gray-800">{t.testimony}</p>
                <div className="flex items-center gap-3 mt-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-800">{(t.fullName || "").slice(0,2).toUpperCase()}</div>
                    <div>
                        <p className="font-semibold text-gray-900">{t.fullName}</p>
                        <p className="text-sm text-gray-600">{t.position}</p>
                    </div>
                </div>
            </div>

            ))}
            
        </div>

            {showForm && (
        <form onSubmit={submitTestimony} className=" fixed z-50 left-0 right-0 top-20 mx-auto bg-white h-auto w-150 shadow-md rounded-lg p-5 ">
                <FaRegListAlt className="mx-auto mb-5" />
                <h1 className="font-bold  text-xl text-center">Share Your Testimony</h1>
                <p className="text-sm text-gray-600 text-center ">Tell us about your experience working with us</p>

                <div className="relative  mb-5">
                    <label className="block font-semibold text-sm" htmlFor="name">Full Name</label>
                    <FaAddressCard className="absolute left-4  top-8.5 opacity-60"/>
                    <input required className="w-full pl-10 p-2 placeholder:text-sm rounded-md border  border-gray-200 " type="text" placeholder="Enter Your full name" value={fullName} onChange={e => setFullName (e.target.value)} />
                </div>
                <div className="relative  mb-5">
                    <label className="block  text-sm  font-semibold" htmlFor="name">Email</label>
                    <FaEnvelope className="absolute left-4  top-8.5 opacity-60"/>
                    <input required className="w-full pl-10  p-2 placeholder:text-sm rounded-md border   border-gray-200 " type="text" placeholder="name@gmail.com"  value={email} onChange={e => setEmail(e.target.value)}/>
                </div>
                <div className="relative  mb-5">
                    <label className="block font-bold" htmlFor="name">Position</label>
                    <FaBriefcase className="absolute left-4  top-8.5  opacity-60"/>
                    <input  required className="w-full pl-10 p-2  placeholder:text-sm rounded-md border border-gray-200 " type="text" placeholder="CEO, Developer,Designer.etc" value={position} onChange={e => setPosition (e.target.value)} />
                </div>
                <div className="relative  mb-8">
                    <label className="block font-bold" htmlFor="name">Testimony</label>
                    <FaEdit className="absolute left-4  top-8.5  opacity-60"/>
                    <textarea  required className="w-full pl-10 p-2  placeholder:text-sm rounded-md border border-gray-200 " type="text" placeholder="CEO, Developer,Designer.etc" value={testimony} onChange={e => setTestimony (e.target.value)} />
                </div>

                <div className="flex justify-between mt-5" >
                    <button type="button" onClick={()=>setShowForm(false)} className="border-gray-200 font-semibold px-10 rounded-md text-sm border  ">cancel</button>
                    <button type="submit" className=" flex gap-2 text-white  bg-gray-900 px-10 font-semibold p-1 rounded-md  text-sm"> <span><FaPaperPlane className="transform rotate-60" /></span>submit</button>
                </div>
        </form>
            )}
    </section>
  )
}

export default Testimonial