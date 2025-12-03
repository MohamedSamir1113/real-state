import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'

export const Projects = () => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardToShow, setCardToShow] = useState(1);
    const nextProject = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length)
    }

    const prevProject = () => {
        setCurrentIndex((prevIndex) => prevIndex===0?projectsData.length -1:(prevIndex - 1))
    }

useEffect(()=>{
    const updateCardsToShow=()=>{
        if(window.innerWidth>=1024)
        {
            setCardToShow(projectsData.length)
        }
        else
        {
            setCardToShow(1)
        }
    }

    updateCardsToShow()
    window.addEventListener('resize',updateCardsToShow)
    return ()=>window.removeEventListener('resize',updateCardsToShow)
},[])

    return (
        <div className='container w-full py-4  md:pt-20 px-6 md:px-20 lg:px-32 my-20 overflow-hidden mx-auto'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className='font-light underline underline-offset-4 decoration-1 under'>Completed</span></h1>
            <p className='text-gray-500 text-center mx-auto max-w-80'>Crafting Spaces, Building Legacies—Explore Our Portfolio</p>

            <div className='flex justify-end items-center mb-8'>
                <button onClick={prevProject} className='p-3 bg-gray-200 rounded mr-2' aria-label='Previous Project'>
                    <img src={assets.left_arrow} alt="" />
                </button>

                <button onClick={nextProject} className='p-3 bg-gray-200 rounded mr-2' aria-label='Next Project'>
                    <img src={assets.right_arrow} alt="" />
                </button>

            </div>

            <div className='overflow-hidden'>
                <div style={{transform:`translateX(-${(currentIndex *100)/cardToShow}%)`}} className='flex gap-8 transition-transform duration-500 ease-in-out'>
                    {projectsData.map((proj, i) => (
                        <div key={i} className='relative flex-shrink-0 w-full sm:w-1/4'>
                            <img src={proj.image} alt={proj.title} className='w-full h-auto mb-14' />
                            <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                                <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                                    <h2 className='text-xl font-semibold text-gray-800'>{proj.title}</h2>
                                    <p className='text-gray-500 text-sm'>
                                        {proj.price} <span>|</span> {proj.location}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
