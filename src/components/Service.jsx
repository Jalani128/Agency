import React from 'react'
import { ArrowBigRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '../assets/assets';


const Service = () => {

  // Animation Variants
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, 
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }


  return (
    <div id='services' className='py-28 relative'>
      <div className='max-w-5xl mx-auto px-6'>
        <div className='text-center mb-20'>
            <span className='text-primary font-bold uppercase tracking-widest'>Our Expertise</span>
            <h2 className='text-4xl md:text-5xl font-extrabold mt-4 mb-6'>Permium Digital Services</h2>
            <p className='max-w-2xl mx-auto text-gray-400 text-xl'>Discover our premium digital services designed to elevate your brand and drive growth in the digital landscape.</p>
        </div> 

        <motion.div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
        >
          {services.map((service, index) => (
            <motion.div className='border-2 border-gray-800 p-8 rounded-2xl service-card transition duration-500 hover:border-primary hover:border-opacity-30 hover:translate-y-2 cursor-pointer'
            variants={itemVariants}
            > 
          <div className={`text-5xl mb-6 text-${service.color}`}>
              <service.icon />
          </div>
          <h3 className='text-2xl font-bold mb-4'>{service.title}</h3>
          <p className='text-gray-400 mb-6'>{service.description}</p>
          <a href="#" className={`${service.linkColor} font-bold flex items-center group `}>
            Explore services
            <ArrowBigRight className='ml-3 group-hover:ml-4 transition-all'/>
          </a>

        </motion.div>
          ))}
        </motion.div>
       </div>
    </div>
  )
}

export default Service