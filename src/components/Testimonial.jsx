import React from 'react'
import { testimonialsData,assets } from "../assets/assets"
export const Testimonial = () => {
    return (
        <div className='flex flex-col items-center justify-center container mx-auto p-14 w-full overflow-hidden md:px-20 lg:px-32'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2'>Customer  <span className='underline underline-offset-4 decoration-1 under font-light'>Testimonials</span></h1>

            <p className='text-gray-500 max-w-80 text-center mb-8'>Real Stories from Those Who Found Home with Us</p>

            <div className='flex flex-wrap justify-center gap-8'>
                {testimonialsData.map((test, i) => (
                    <div key={i} className='max-w-[340px] border shadow-lg rounded text-center px-8 py-12'>
                        <img className='w-20 h-20 rounded-full mx-auto mb-4' src={test.image} alt={test.title} />
                        <h2 className='text-xl font-medium text-gray-700'>{test.name}</h2>
                        <p className='text-sm  mb-4 text-gray-500'>{test.title}</p>

                        <div className='flex justify-center gap-1 text-red-500 mb-4'>
                            {Array.from({length:test.rating},(item,i)=>(
                                <img key={i} src={assets.star_icon}/>
                                ))}
                        </div>

                        <p>{test.text}</p>
                    </div>
                ))}
            </div>

        </div>
    )
}
