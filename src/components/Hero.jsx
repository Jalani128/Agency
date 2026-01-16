import React from 'react'
import { motion } from 'framer-motion';
import { assets } from '../assets/assets'
import { FaTrophy } from 'react-icons/fa';

const Hero = () => {

    //Variants for animations can be defined here if needed
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.3,
                duration: 0.6,
                ease: "easeOut",
                delayChildren: 0.2
        }
    }
};


const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1, y: 0,
        transition: { duration: 0.6, ease: "easeOut",
    }
  }
};


  return (
    <div className='mt-20 pt-10 pb-20 md:pt-20 md:pb-32 overflow-hidden'>
        <div className='max-w-5xl mx-auto px-6 flex flex-col items-center relative z-10'>

            {/* Text Section */}
            <motion.div className='w-full text-center mb-16'
            initial={{opacity:0, y:40}}
            whileInView={{opacity:1, y:0}}
            viewport={{once:false, amount:0.3}}
            transition={{duration:0.6, ease:"easeOut"}}>
                
                {/* Title */}
                <motion.h1 className='text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6'
                initial={{opacity:0, y:30}}
                whileInView={{opacity:1, y:0}}
                viewport={{once:false, amount:0.3}}
                transition={{duration:0.6, delay:0.2, ease:"easeOut"}}>
                    <span className="text-stroke">WE BUILD</span><br />
                    <span className='gradient-text'>DOGITAL FUTURE</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p className='text-lx text-gray-300 md:text-xl text-muted mb-10 max-w-3xl mx-auto items-center'
                initial={{opacity:0, y:20}}
                whileInView={{opacity:1, y:0}}
                viewport={{once:false, amount:0.3}}
                transition={{duration:0.6, delay:0.3, ease:"easeOut"}}>
                    We are a cutting-edge digital agency dedicated to crafting innovative solutions that propel businesses into the future.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div className='flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6'
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{once:false, amount:0.3}}
                >
                    <motion.a 
                    href='#content'
                    className='bg-primary text-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-80 transition-all hover:scale-105 duration-300'
                    variants={buttonVariants}
                    >
                        Start Your Project
                    </motion.a>

                     <motion.a 
                     href='#work'
                     className='border-2 border-primary text-primary px-8 py-4 rounded-full font-bold text-lg hover:text-primary/80 transition-all hover:scale-105 duration-300' 
                     variants={buttonVariants}>
                        View Our Work
                    </motion.a>
                </motion.div> 
            </motion.div>

            {/* Hero Image Section */}
            <div className='w-full flex justify-center'>
                <div className='relative w-full max-w-5xl'>
                    <motion.img 
                    src={assets.heroImg}
                    alt='Hero Image'
                    className='rounded-2xl shadow-2xl w-full'
                    initial={{opacity:0, y:40}}
                    whileInView={{opacity:1, y:0}}
                    transition={{duration:0.8, delay:0.7}}
                    />
                    {/* Floating awar box */}
                    <motion.div 
                    className='absolute -bottom-6 -right-6 bg-dark p-6 rounded-2xl shadow-xl border border-gray-800 w-3/4'
                     initial={{opacity:0, y:60}}
                    whileInView={{opacity:1, y:0}}
                    transition={{duration:0.8, delay:0.9}}
                    >
                        <div className='flex items-center'>
                            <div className='bg-primary/60 bg-opacity-20 p-3 rounded-lg mr-4'
                            >
                                <FaTrophy />
                            </div>
                            <div>
                                <h3 className='text-xl font-bold'>Award Winning</h3>
                                <p className='text-gray-400'>Recognized for excellence in digital innovation and creativity.</p>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>

        </div>
    </div>
  )

}

export default Hero